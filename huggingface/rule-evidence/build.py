#!/usr/bin/env python3
"""Build FatePal Rule Evidence locally from the original 168 paired fixtures."""
import argparse
from collections import Counter
import csv
import gzip
from hashlib import sha256
import io
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
from tempfile import TemporaryDirectory
from zipfile import ZIP_STORED, ZipFile, ZipInfo

import pyarrow as pa
import pyarrow.parquet as pq

HERE = Path(__file__).resolve().parent
NAME = 'fatepal-rule-evidence'
ARCHIVE = 'FatePal-Rule-Evidence.zip'
BASE = 'a734a6d5588e3c9cd2b35c0d5066e216b92196d1'
PINS = {
    'data/pairs.jsonl': 'a53318b5febfc01f37f97406bf299eb55457762cf7c7b1a2d6975d7fececacb5',
    'data/rules.json': '89284481b030849f8902c0b67897c4a05cb1e1c05b75f823fa0f457f49a0e992',
    'verification/rows.jsonl': 'a7402982ae87e20ef13696a7a0322f870bc3908bc2d4345b6ef841a22cb4a6e4',
    'src/pattern-evidence.mjs': '2fbae1539e5abd876b71aa1674e5608a16dce987ccd200efc7341bf02eca7855',
    'src/cases.mjs': '23af44acc6d48418229de16ea1393bc1d95d6861b47b5b47d0675e5d7547935a',
    'src/index.mjs': '41c3e5f073c6eb8211a6c7aa72a8005243d74617623edc3ee90ec0957c4c5b9a',
    'src/engines.mjs': '58bd965be3be6f2c8bc6bce28dfd3095014a19cbc5d8686c4a29bd6cf12f207d',
    'src/timing.mjs': '69ca0419cc5cd53155e1e76fe19e29f772fb93d3abd0bfe68c416ceccf787220',
    'src/ziwei-evidence.mjs': '497fa31a7dd66aa4e7d66d3d78331403ab70b966ef0b8b0f12adf7d9d3a96950',
    'package-lock.json': 'cceeb1c7311d302cc518e1509db8129555312cb620f1ee52e601d7221fed0bbc',
}
EXPORT_SHA = 'd03f020b037d0b6febb697a7601b3055ef2ddac372e2f3d0196b5983249b0271'
WITNESS_SHA = 'cf964376c65a208379212cde7065ea8ab68728806aaf8fc2f79a0ab11d8968d6'
OUTCOMES = {'match': 'positive', 'matched': 'positive', 'outside': 'negative',
            'miss': 'negative', 'review': 'unresolved', 'needs-input': 'unresolved'}
COUNTS = {'evaluations': 49392, 'rules': 147, 'inputs': 336}
SYSTEMS = ['bazi', 'ziwei', 'western']


def require(ok, label):
    if not ok:
        raise ValueError(label)


def output_digest(path):
    h = sha256()
    with path.open('rb') as source:
        while chunk := source.read(1024 * 1024):
            h.update(chunk)
    return h.hexdigest()


def digest(data):
    return sha256(data).hexdigest()


def dumps(obj):
    return json.dumps(obj, ensure_ascii=False, allow_nan=False, separators=(',', ':'))


def local(path):
    require(path.is_file() and path.resolve() == path, f'Expected regular file {path.name}')
    return path.read_bytes()


def read_inputs(root):
    files = {name: local(root / name) for name in [*PINS, 'LICENSE', 'package.json',
             'data/attribution.txt', 'huggingface/requirements.txt']}
    for name, want in PINS.items():
        require(digest(files[name]) == want, f'Review source pin for {name}')
    files['witnesses.csv'] = local(HERE / 'witnesses.csv')
    require(digest(files['witnesses.csv']) == WITNESS_SHA, 'Witness source has changed')
    package = json.loads(files['package.json'])
    require(package['version'] == '1.5.0', 'Review the application version')
    modules = (root / 'node_modules').resolve()
    for name, version in package['dependencies'].items():
        actual = json.loads(local(modules / name / 'package.json'))
        require(actual['version'] == version, f'Check the local version of {name}')
    return files


def schemas():
    s, b, f, n = pa.string(), pa.bool_(), pa.float64(), pa.int32()
    texts = pa.list_(s)
    fields = pa.list_(pa.struct(dict(pointer=s, value_type=s, value_json=s)))
    return {
        'evaluations': pa.schema(dict(
            id=s, side=s, system=s, rule=s, name=s, status=s, outcome=s, basis=s,
            field_count=n, status_changed=b, other_status=s, is_witness=b, topic=s,
            date=s, time=s, offset=f, solar=b, midnight=b, instant=s, timing_warning=b,
            instance_count=n, has_closest=b, fields=fields, scope=s, root_document=s,
            root_sha256=s, replay=s, result_json=s)),
        'rules': pa.schema(dict(
            system=s, rule=s, name=s, group=s, aliases=texts, english=s,
            positive_sides=n, negative_sides=n, unresolved_sides=n, changed_pairs=n,
            observed_statuses=texts, description=s, engine_source=s)),
        'inputs': pa.schema(dict(
            id=s, side=s, topic=s, changed_input=s, date=s, time=s, gender=s, longitude=f,
            latitude=f, offset=f, zone=s, fold=n, solar=b, midnight=b, instant=s,
            bazi_clock=s, ziwei_clock=s, ziwei_date=s, clock_delta_seconds=n,
            four_pillars=s, instant_pillars=s, term_differences=texts, onset_status=s,
            onset_reason=s, onset_fallback=s, source_resource=s, input_pointer=s, case_url=s)),
    }


def compressed(path):
    return gzip.GzipFile(filename='', mode='wb', compresslevel=6, mtime=0, fileobj=path)


def table(folder, name, records):
    schema = schemas()[name]
    count = 0
    path = folder / (name + '.jsonl' + ('.gz' if name == 'evaluations' else ''))
    with pq.ParquetWriter(folder / (name + '.parquet'), schema, compression='zstd',
                          compression_level=8, use_dictionary=True, write_statistics=True) as output:
        with path.open('xb') as raw:
            stream = compressed(raw) if name == 'evaluations' else raw
            batch = []
            for row in records:
                require(list(row) == schema.names, f'Columns in {name}')
                stream.write((dumps(row) + '\n').encode())
                count += 1
                batch.append(row)
                if len(batch) == 2058:  # Seven complete pairs.
                    output.write_table(pa.Table.from_pylist(batch, schema=schema))
                    batch.clear()
            if batch:
                output.write_table(pa.Table.from_pylist(batch, schema=schema))
            if stream is not raw:
                stream.close()
    require(count == COUNTS[name], f'Unexpected {name} row count')


def export(root, output):
    node = shutil.which('node')
    require(node, 'Install the locked Node dependencies before the offline build')
    env = {'LANG': 'C', 'LC_ALL': 'C', 'TZ': 'UTC'}
    version = subprocess.check_output([node, '--version'], env=env, text=True).strip()
    require(int(version[1:].split('.')[0]) >= 26, 'Use Node 26+ for the network-denied export')
    script = HERE / 'export.mjs'
    cmd = [node, '--permission', '--allow-fs-read=' + str(root),
           '--allow-fs-read=' + str((root / 'node_modules').resolve()),
           '--allow-fs-read=' + str(script), str(script), str(root)]
    with output.open('xb') as stream:
        subprocess.run(cmd, env=env, cwd=root, check=True, stdout=stream, timeout=600)
    return version


def field(item):
    value = item['value']
    tag = {str: 'string', list: 'array', float: 'number', int: 'number'}[type(value)]
    return dict(pointer=item['pointer'], value_type=tag, value_json=dumps(value))


def chart_input(pair, record, audit):
    side = record['side']
    data = pair[side]
    view = pair['left' if side == 'a' else 'right']
    t = record['timing']
    onset = t['onset']
    require(t['instant'] == view['instant'] and audit['publishedPillars'] == view['pillars'], 'Chart clock')
    require(t['different'] == ([audit['differentPillars']] if audit['differentPillars'] else []), 'Terms')
    require(len(pair['changedInputs']) == 1, 'Expected one controlled setting')
    return dict(id=pair['id'], side=side, topic=pair['topic'], changed_input=pair['changedInputs'][0],
                date=data['date'], time=data['time'], gender=data['gender'], longitude=float(data['longitude']),
                latitude=float(data['latitude']), offset=float(data['offset']), zone=pair['zone'],
                fold=audit['fold'] if audit['fold'] != '' else None, solar=data['solar'], midnight=data['midnight'],
                instant=t['instant'], bazi_clock=t['baziClock'], ziwei_clock=t['ziweiClock'],
                ziwei_date=view['ziweiDate'], clock_delta_seconds=t['clockDeltaSeconds'],
                four_pillars=view['pillars'], instant_pillars=audit['instantPillars'],
                term_differences=t['different'], onset_status=onset['status'], onset_reason=onset.get('reason'),
                onset_fallback=onset.get('fallback'), source_resource='fatepal://pairs/' + pair['id'],
                input_pointer='/fixture/' + side, case_url='https://prcrecluse.github.io/fatepal/data/#' + pair['id'])


def transform(files, exported, folder):
    pairs = [json.loads(s) for s in files['data/pairs.jsonl'].splitlines()]
    audit = {(r['id'], r['side'].lower()): r for r in map(json.loads, files['verification/rows.jsonl'].splitlines())}
    catalog = {(r['system'], r['id']): r for r in json.loads(files['data/rules.json'])}
    witnesses = {(r['system'], r['rule'], r['status']): r
                 for r in csv.DictReader(io.StringIO(files['witnesses.csv'].decode()))}
    require([len(pairs), len(audit), len(catalog), len(witnesses)] == [168, 336, 147, 273], 'Source counts')
    inputs, metadata, roots = [], {}, {}
    counts, changes = Counter(), Counter()
    seen = set()

    def evaluations():
        with exported.open('rb') as stream:
            for pair in pairs:
                sides = [json.loads(next(stream)) for _ in range(2)]
                for index, r in enumerate(sides):
                    side, cid = 'ab'[index], pair['id']
                    require([r['id'], r['side']] == [cid, side], 'Pair order')
                    row = chart_input(pair, r, audit[cid, side])
                    inputs.append(row)
                    for system, root in r['roots'].items():
                        key = root['sha256']
                        require(digest(root['raw'].encode()) == key, 'Root digest')
                        require(roots.setdefault(key, dict(system=system, **root))['raw'] == root['raw'], 'Root collision')
                    for x, y in zip(r['rows'], sides[1 - index]['rows'], strict=True):
                        system, rule = x['system'], x['rule']
                        require([system, rule] == [y['system'], y['rule']], 'Inconsistent rule order')
                        key = system, rule
                        result = json.loads(x['result_json'])
                        info = dict(english=result.get('english'), description=result.get('reading', result.get('description')),
                                    engine_source=result.get('source'))
                        require(metadata.setdefault(key, info) == info, 'Changed definition')
                        status, other = result['status'], json.loads(y['result_json'])['status']
                        bucket = system, rule, status
                        witness = witnesses[bucket]
                        first = bucket not in seen
                        seen.add(bucket)
                        is_witness = (cid, side) == (witness['id'], witness['side'])
                        require(first == is_witness, 'Representative differs from the archived witness')
                        root_hash = r['roots'][system]['sha256']
                        if is_witness:
                            require([x['basis'], len(x['fields']), x['replay'], root_hash] ==
                                    [witness['basis'], int(witness['fields']), witness['replay'], witness['rootSHA256']],
                                    'Witness evidence mismatch')
                        counts[bucket] += 1
                        changes[key] += int(index == 0 and status != other)
                        western = system == 'western'
                        yield dict(id=cid, side=side, system=system, rule=rule, name=catalog[key]['name'],
                                   status=status, outcome=OUTCOMES[status], basis=x['basis'], field_count=len(x['fields']),
                                   status_changed=status != other, other_status=other, is_witness=is_witness,
                                   topic=row['topic'], date=row['date'], time=row['time'], offset=row['offset'],
                                   solar=row['solar'], midnight=row['midnight'], instant=row['instant'],
                                   timing_warning=bool(row['term_differences']) or row['onset_status'] != 'CALCULATED',
                                   instance_count=len(result['instances']) if western else None,
                                   has_closest='closest' in result if western else None, fields=list(map(field, x['fields'])),
                                   scope=x['scope'], root_document=x['document'], root_sha256=root_hash, replay=x['replay'],
                                   result_json=x['result_json'])
            require(not stream.read(1), 'Unexpected extra chart')

    table(folder, 'evaluations', evaluations())
    table(folder, 'inputs', inputs)
    require(counts == {k: int(v['observedSides']) for k, v in witnesses.items()}, 'Rule/status totals')
    require(len(roots) == 888 and sum(changes.values()) == 455, 'Review document or pair counts')
    rules = []
    for key, item in catalog.items():
        observed = {s: counts[(*key, s)] for s in OUTCOMES if counts[(*key, s)]}
        totals = Counter()
        for s, n in observed.items():
            totals[OUTCOMES[s]] += n
        require(sum(totals.values()) == 336, 'Incomplete rule denominator')
        info = metadata[key]
        rules.append(dict(system=key[0], rule=key[1], name=item['name'], group=item['group'],
                          aliases=item['aliases'], english=info['english'], positive_sides=totals['positive'],
                          negative_sides=totals['negative'], unresolved_sides=totals['unresolved'],
                          changed_pairs=changes[key], observed_statuses=sorted(observed),
                          description=info['description'], engine_source=info['engine_source']))
    table(folder, 'rules', rules)
    with (folder / 'raw/roots.jsonl.gz').open('xb') as raw, compressed(raw) as stream:
        for key in sorted(roots):
            stream.write((dumps(roots[key]) + '\n').encode())


def inventory(directory):
    require(directory.is_dir() and not directory.is_symlink(), 'Missing regular directory')
    result = {}
    for p in sorted(directory.rglob('*')):
        require(not p.is_symlink(), 'Unexpected symlink')
        if not p.is_dir():
            result[p.relative_to(directory).as_posix()] = digest(local(p))
    return result


def confirm_commit(root, revision):
    if revision is None:
        return
    require(re.fullmatch('[0-9a-f]{40}', revision), 'Provide a full Git SHA')
    env = dict(GIT_OPTIONAL_LOCKS='0', GIT_ALLOW_PROTOCOL='', GIT_NO_LAZY_FETCH='1',
               GIT_CONFIG_GLOBAL=os.devnull, GIT_CONFIG_NOSYSTEM='1')
    git = shutil.which('git')
    for name in [*PINS, 'src/cli.mjs']:
        data = subprocess.check_output([git, 'show', revision + ':' + name], cwd=root, env=env)
        require(data == local(root / name), 'Commit differs from ' + name)
        if name == 'src/cli.mjs':
            require(b'case-rule' in data and b'--root' in data, 'Check the replay command')


def package(root, dest, revision):
    files = read_inputs(root)
    confirm_commit(root, revision)
    dataset = dest / NAME
    (dataset / 'raw').mkdir(parents=True)
    with TemporaryDirectory(dir=dest) as work:
        raw = Path(work) / 'records.jsonl'
        node = export(root, raw)
        require(output_digest(raw) == EXPORT_SHA, 'Full evaluator stream differs from the reviewed baseline')
        transform(files, raw, dataset)
    for name, src in {'raw/pairs.jsonl': 'data/pairs.jsonl', 'raw/rules.json': 'data/rules.json',
                      'raw/verification.jsonl': 'verification/rows.jsonl',
                      'raw/witnesses.csv': 'witnesses.csv', 'LICENSE-MIT': 'LICENSE'}.items():
        (dataset / name).write_bytes(files[src])
    # Paths are code literals in the repository. Make them clickable only
    # when the generated files actually exist beside the field guide.
    guide = local(HERE / 'FIELDS.md').decode('utf-8')
    for entry in sorted(dataset.rglob('*')):
        if entry.is_file():
            rel = entry.relative_to(dataset).as_posix()
            guide = guide.replace(f'`{rel}`', f'[`{rel}`]({rel})')
    (dataset / 'FIELDS.md').write_text(guide, encoding='utf-8', newline='\n')
    for name in ['verify.py', 'attribution.txt']:
        (dataset / name).write_bytes(local(HERE / name))
    reference = ('https://github.com/PRCrecluse/fatepal/tree/' + revision) if revision else None
    replay = ('[Replay source](' + reference + ')') if reference else (
        'The optional replay CLI is a local integration candidate. See `provenance.json` for the resolver digest. '
        '扩展命令尚待合并，离线查看和复核可直接使用包内的 `verify.py`。')
    card = local(HERE / 'card.md.in').decode().replace('@@REPLAY@@', replay)
    require('@@' not in card, 'Unresolved data card token')
    (dataset / 'README.md').write_text(card, encoding='utf-8', newline='\n')
    provenance = dict(name=NAME, schema_version='1.0', chart_pairs_version='1.0.0', chart_lab_version='1.5.0',
                      original_source_commit=BASE, replay_source_commit=revision,
                      evaluator_stream_sha256=EXPORT_SHA,
                      source_sha256={k: digest(v) for k, v in files.items()},
                      derived_sha256={'FIELDS.md': digest(local(dataset / 'FIELDS.md'))},
                      builder_sha256={k: digest(local(HERE / k)) for k in
                                      ['export.mjs', 'build.py', 'card.md.in', 'FIELDS.md', 'verify.py', 'attribution.txt']},
                      node=node, pyarrow=pa.__version__, test_rows=COUNTS, unique_roots=888,
                      unique_utc=232, witness_groups=273, changed_pair_rules=455,
                      engines={'bazi': '2.2.0', 'ziwei': '0.3.0', 'western': '0.3.0'},
                      field_evidence='Raw root SHA-256 covers the CLI JSON with indentation and final LF.')
    (dataset / 'provenance.json').write_text(json.dumps(provenance, indent=2) + '\n', encoding='utf-8')
    filesums = ''.join(h + '  ' + n + '\n' for n, h in inventory(dataset).items())
    (dataset / 'SHA256SUMS').write_bytes(filesums.encode())
    with ZipFile(dest / ARCHIVE, 'x') as archive:
        for name in inventory(dataset):
            info = ZipInfo(NAME + '/' + name, date_time=(1980, 1, 1, 0, 0, 0))
            info.create_system, info.external_attr = 3, 0o100644 << 16
            archive.writestr(info, local(dataset / name), compress_type=ZIP_STORED)
    require(read_inputs(root) == files, 'Source changed while building')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=HERE.parents[1])
    parser.add_argument('--output', type=Path, default=Path('dist/rule-evidence-hub'))
    parser.add_argument('--code-commit', help='Integrated, locally available commit containing case-rule and the resolver')
    parser.add_argument('--check', action='store_true', help='Rebuild and compare all bytes without changing existing files')
    args = parser.parse_args()
    root = args.root.resolve()
    target = args.output.absolute()
    require(target.resolve() == target, 'Use an output path without symlinks or parent references')
    if not args.check:
        require(not target.exists(), 'Choose a fresh output directory')
    else:
        require(target.is_dir(), 'Missing existing dataset directory')
    target.parent.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=target.parent, prefix='.rule-evidence-') as tmp:
        dest = Path(tmp) / 'build'
        package(root, dest, args.code_commit)
        expected = inventory(dest)
        if args.check:
            require(expected == inventory(target), 'Output differs from the fresh build')
        else:
            require(not target.exists(), 'Target appeared during build')
            dest.rename(target)
    print(json.dumps(dict(mode='checked' if args.check else 'created', counts=COUNTS, files=len(expected)-1,
                          archive_sha256=expected[ARCHIVE], sums_sha256=expected[NAME + '/SHA256SUMS'])))


if __name__ == '__main__':
    main()
