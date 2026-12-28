#!/usr/bin/env python3
"""Offline integrity, local lookup and cross-table verification for FatePal Rule Evidence."""
import argparse
from collections import Counter, defaultdict
import csv
from datetime import datetime, timedelta, timezone
import gzip
import hashlib
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import sys
from tempfile import TemporaryDirectory

COUNTS = {'evaluations': 49392, 'rules': 147, 'inputs': 336}
ROOTS = {'bazi': 'systems.bazi.chart', 'ziwei': 'openfate-ziwei-natal/1', 'western': 'openfate-western-natal/1'}
OUTCOMES = {'match': 'positive', 'matched': 'positive', 'outside': 'negative',
            'miss': 'negative', 'review': 'unresolved', 'needs-input': 'unresolved'}
MIRRORS = {k: k + '.jsonl' + ('.gz' if k == 'evaluations' else '') for k in COUNTS}
ORIGINAL = {'raw/pairs.jsonl': 'data/pairs.jsonl', 'raw/rules.json': 'data/rules.json',
            'raw/witnesses.csv': 'witnesses.csv', 'raw/verification.jsonl': 'verification/rows.jsonl',
            'LICENSE-MIT': 'LICENSE'}
FILES = {'README.md', 'verify.py', 'attribution.txt', 'FIELDS.md', 'provenance.json', 'raw/roots.jsonl.gz',
         *ORIGINAL.keys(), *MIRRORS.values(), *(k + '.parquet' for k in COUNTS)}
# Digests of the uncompressed streams are independent of gzip and Parquet encoders.
STREAMS = {
    'evaluations.jsonl.gz': '678e42150748bcaec4cd6f3571f821ac8bce832ea24748d5d97d27ed3e3137f8',
    'inputs.jsonl': '7daaf13d08e2ff6d392863ab559f4ff2ce406807ccaf274141b480406fb823b0',
    'rules.jsonl': '2dba17885c0ba2bf66656a809199b9801df406a7d94acf732948eb8f9b6ff2c3',
    'raw/roots.jsonl.gz': '027c205590578d71f482a23696ac91daca5cf328df929cde0fa3a3f3d0938692',
}
EXPECTED_STATUS = {'bazi': {'match': 219, 'outside': 8987, 'review': 202},
                   'ziwei': {'matched': 1887, 'miss': 25329, 'needs-input': 672},
                   'western': {'matched': 1868, 'miss': 10228}}


def ensure(ok, detail):
    if not ok:
        raise ValueError(detail)


def same(a, b):
    if type(a) is not type(b):
        return False
    if isinstance(a, dict):
        return a.keys() == b.keys() and all(same(a[k], b[k]) for k in a)
    if isinstance(a, list):
        return len(a) == len(b) and all(same(x, y) for x, y in zip(a, b))
    return a == b


def sha(data):
    return sha256(data).hexdigest()


def integrity(folder, pin):
    ensure(folder.is_dir() and not folder.is_symlink(), 'Expected a regular directory')
    paths = list(folder.rglob('*'))
    ensure(all(not p.is_symlink() and (p.is_file() or p == folder / 'raw') for p in paths),
           'Unexpected link or directory')
    ensure({str(p.relative_to(folder).as_posix()) for p in paths} == FILES | {'raw', 'SHA256SUMS'},
           'Check the dataset file inventory')
    manifest = (folder / 'SHA256SUMS').read_bytes()
    if pin:
        ensure(sha(manifest) == pin, 'Unexpected manifest digest')
    hashes = {name: sha((folder / name).read_bytes()) for name in FILES}
    ensure(manifest == ''.join(hashes[k] + '  ' + k + '\n' for k in sorted(FILES)).encode(),
           'File checksum or manifest mismatch')
    provenance = json.loads((folder / 'provenance.json').read_bytes())
    ensure(provenance['test_rows'] == COUNTS, 'Provenance count')
    for target, source in ORIGINAL.items():
        ensure(hashes[target] == provenance['source_sha256'][source], target)
    for target in ['verify.py', 'attribution.txt']:
        ensure(hashes[target] == provenance['builder_sha256'][target], target)
    # Earlier archives copied the source guide verbatim. New builds render local file links.
    original_guide = provenance['builder_sha256']['FIELDS.md']
    derived = provenance.get('derived_sha256', {'FIELDS.md': original_guide})
    ensure(isinstance(derived, dict) and set(derived) == {'FIELDS.md'}, 'Derived file list')
    ensure(hashes['FIELDS.md'] == derived['FIELDS.md'], 'FIELDS.md')
    for name, expected in STREAMS.items():
        with (gzip.open if name.endswith('.gz') else open)(folder / name, 'rb') as stream:
            ensure(hashlib.file_digest(stream, 'sha256').hexdigest() == expected, 'Frozen stream differs ' + name)
    return sha(manifest)


def lines(path):
    with (gzip.open if path.suffix == '.gz' else open)(path, 'rb') as stream:
        for line in stream:
            yield json.loads(line)


def references(obj):
    if isinstance(obj, list):
        for child in obj:
            yield from references(child)
    elif isinstance(obj, dict):
        for name, child in obj.items():
            if name == 'refs':
                yield from child
            elif name == 'ref':
                yield child
            else:
                yield from references(child)


def resolve(document, pointer):
    ensure(pointer.startswith('/') and not re.search('~(?![01])', pointer), 'Invalid JSON Pointer')
    for p in pointer[1:].split('/'):
        k = p.replace('~1', '/').replace('~0', '~')
        if isinstance(document, list):
            ensure(re.fullmatch('0|[1-9][0-9]*', k), 'Invalid array index')
            document = document[int(k)]
        else:
            ensure(isinstance(document, dict) and k in document, 'Unresolved reference ' + pointer)
            document = document[k]
    return document


def get_row(folder, key, show_root):
    ident, side, system, rule = key
    row = next((r for r in lines(folder / MIRRORS['evaluations'])
                if [r[k] for k in ('id', 'side', 'system', 'rule')] == key), None)
    ensure(row is not None, 'Unknown row. Use FPX-001 a ziwei lights-together')
    entry = next(x for x in lines(folder / 'raw/roots.jsonl.gz') if x['sha256'] == row['root_sha256'])
    ensure(entry['system'] == system and sha(entry['raw'].encode()) == row['root_sha256'], 'Root integrity')
    if show_root:
        sys.stdout.buffer.write(entry['raw'].encode())
        return
    inputs = next(x for x in lines(folder / MIRRORS['inputs']) if (x['id'], x['side']) == (ident, side))
    document = json.loads(entry['raw'])
    resolved = [{'pointer': f['pointer'], 'value': resolve(document, f['pointer'])} for f in row['fields']]
    ensure(all(same(x['value'], json.loads(y['value_json'])) for x, y in zip(resolved, row['fields'])), 'Field values')
    result = json.loads(row.pop('result_json'))
    row['fields'] = resolved
    print(json.dumps(dict(input=inputs, evaluation=row, result=result), ensure_ascii=False, indent=2))


def deny_http(event, args):
    if event in {'socket.connect', 'socket.sendto', 'socket.getaddrinfo', 'socket.gethostbyname'}:
        raise RuntimeError('Network disabled for the local verifier')


def check_datasets(folder, tmp):
    base = Path(tmp)
    os.environ.update(HF_HOME=tmp, HF_HUB_CACHE=str(base/'hub'), HF_DATASETS_CACHE=str(base/'datasets'),
                      HF_TOKEN_PATH=str(base/'token'), HF_TOKEN='', HUGGING_FACE_HUB_TOKEN='',
                      HF_HUB_OFFLINE='1', HF_DATASETS_OFFLINE='1', HF_HUB_DISABLE_TELEMETRY='1',
                      HF_HUB_DISABLE_IMPLICIT_TOKEN='1', HF_HUB_DISABLE_XET='1', DO_NOT_TRACK='1')
    from datasets import get_dataset_config_names, load_dataset, disable_progress_bars
    from huggingface_hub import DatasetCard
    import pyarrow.parquet as pq

    disable_progress_bars()
    card = DatasetCard((folder / 'README.md').read_text(encoding='utf-8')).data
    ensure(card.license == 'cc-by-4.0' and set(card.language) == {'en', 'zh'}, 'Data card license or languages')
    ensure([v['config_name'] for v in card.configs] == list(COUNTS), 'Unexpected config order')
    ensure([v['config_name'] for v in card.configs if v.get('default')] == ['evaluations'], 'Default config')
    path = str(folder.resolve())
    ensure(sorted(get_dataset_config_names(path, token=False)) == sorted(COUNTS), 'Unexpected configurations')
    compared = 0
    for config in card.configs:
        name = config['config_name']
        ensure(config['data_files'] == [dict(split='test', path=name + '.parquet')], 'Split metadata')
        data = load_dataset(path, name=name, cache_dir=tmp, token=False)
        ensure(list(data) == ['test'] and len(data['test']) == COUNTS[name], 'Unexpected split or count')
        raw = lines(folder / MIRRORS[name])
        physical = pq.ParquetFile(folder / (name + '.parquet'))
        ensure(physical.metadata.num_rows == COUNTS[name], 'Physical row count')
        loaded = data['test']
        pos = 0
        for batch in physical.iter_batches(batch_size=256):
            a = batch.to_pylist()
            b = loaded[pos:pos + len(a)]
            ensure(len(next(iter(b.values()))) == len(a), 'Batch length')
            for index, arrow_row in enumerate(a):
                hf_row = {k: column[index] for k, column in b.items()}
                source = next(raw)
                ensure(same(arrow_row, source) and same(hf_row, source), f'{name} row {pos}')
                compared += len(source)
                pos += 1
        ensure(pos == COUNTS[name] and next(raw, None) is None, 'JSONL row count')
    return compared


def read_inputs(folder, pairs):
    inputs = {}
    audit = {(r['id'], r['side'].lower()): r for r in lines(folder / 'raw/verification.jsonl')}
    for v in lines(folder / MIRRORS['inputs']):
        cid, side = v['id'], v['side']
        key = cid, side
        ensure(key not in inputs and side in ('a', 'b'), 'Duplicate input')
        pair, a = pairs[cid], audit[key]
        view = pair['left' if side == 'a' else 'right']
        inputs[key] = v
        source = pair[side]
        for k in ('longitude', 'latitude', 'offset', 'midnight', 'solar', 'date', 'time', 'gender'):
            expected = float(source[k]) if k in ('longitude', 'latitude', 'offset') else source[k]
            ensure(same(v[k], expected), f'Input mismatch {cid} {side} {k}')
        t = datetime.fromisoformat(v['date'] + 'T' + v['time']).replace(tzinfo=timezone(timedelta(hours=v['offset'])))
        ensure(t.astimezone(timezone.utc) == datetime.fromisoformat(v['instant']) == datetime.fromisoformat(a['utc']),
               'UTC offset')
        ensure(v['topic'] == pair['topic'] and pair['changedInputs'] == [v['changed_input']]
               and v['zone'] == pair['zone'] and v['fold'] == (None if a['fold'] == '' else a['fold']), 'Pair context')
        ensure(v['source_resource'] == 'fatepal://pairs/' + cid and v['input_pointer'] == '/fixture/' + side
               and v['case_url'] == 'https://prcrecluse.github.io/fatepal/data/#' + cid, 'Source locator')
        ensure(v['four_pillars'] == view['pillars'] == a['publishedPillars'] and v['instant_pillars'] == a['instantPillars']
               and v['instant'] == view['instant'] and v['ziwei_date'] == view['ziweiDate'] == a['placementDate']
               and v['bazi_clock'] == view['baziClock'] and v['ziwei_clock'] == view['ziweiClock'], 'Archived fields')
        delta = datetime.fromisoformat(v['ziwei_clock']) - datetime.fromisoformat(v['bazi_clock'])
        ensure(v['clock_delta_seconds'] == delta.total_seconds(), 'Clock delta')
        difference = cid in {'FPX-049', 'FPX-053'}
        ensure(v['term_differences'] == (['month'] if difference else []) ==
               ([a['differentPillars']] if a['differentPillars'] else []), 'Term audit')
        onset = (v['onset_status'], v['onset_reason'], v['onset_fallback'])
        expected = ('UNAVAILABLE', 'PILLAR_TERM_BOUNDARY_MISMATCH', 'LEGACY_SHICHEN_V1')
        ensure(onset == (expected if difference else ('CALCULATED', None, None)), 'Cycle timing status')
    ensure(len(inputs) == len(audit) == 336 and len({x['instant'] for x in inputs.values()}) == 232, 'Input counts')
    return inputs


def check_rows(folder):
    pairs = {p['id']: p for p in lines(folder / 'raw/pairs.jsonl')}
    ensure(list(pairs) == [f'FPX-{i:03d}' for i in range(1, 169)], 'Pair set')
    inputs = read_inputs(folder, pairs)
    catalog = {(r['system'], r['id']): r for r in json.loads((folder / 'raw/rules.json').read_bytes())}
    rules = {(r['system'], r['rule']): r for r in lines(folder / MIRRORS['rules'])}
    ensure(catalog.keys() == rules.keys() and len(rules) == 147, 'Rule catalog')
    with (folder / 'raw/witnesses.csv').open(encoding='utf-8', newline='') as stream:
        witnesses = {(r['system'], r['rule'], r['status']): r for r in csv.DictReader(stream)}
    roots = {}
    for r in lines(folder / 'raw/roots.jsonl.gz'):
        h = r['sha256']
        ensure(h not in roots and sha(r['raw'].encode()) == h and r['raw'].endswith('\n'), 'Root SHA-256')
        roots[h] = r['system'], json.loads(r['raw'])
    ensure(Counter(system for system, _ in roots.values()) == {'bazi': 288, 'ziwei': 312, 'western': 288},
           'Root inventory')
    rows, fields, changes = Counter(), Counter(), Counter()
    changed_ids, warning_rows = set(), 0
    totals = defaultdict(Counter)
    root_map = {}
    typed, seen, status, examples = Counter(), set(), {}, set()
    closest = instances = 0
    for row in lines(folder / MIRRORS['evaluations']):
        cid, side, system, rule, native = (row[k] for k in ('id', 'side', 'system', 'rule', 'status'))
        label = f'{cid} {side} {system} {rule}'
        key, rid, bucket = (cid, side), (system, rule), (system, rule, native)
        ensure((key, rid) not in seen and native in EXPECTED_STATUS[system], label)
        seen.add((key, rid))
        chart = inputs[key]
        ensure(all(same(row[k], chart[k]) for k in ('date', 'time', 'offset', 'instant', 'solar', 'midnight', 'topic'))
               and row['timing_warning'] is bool(chart['term_differences']), 'Input join ' + label)
        warning_rows += row['timing_warning']
        status[key, rid] = (native, row['other_status'], row['status_changed'])
        src = pairs[cid]['left' if side == 'a' else 'right']
        ensure(row['outcome'] == OUTCOMES[native] and
               (row['outcome'] == 'positive') == (rule in src[system + 'Matches']), 'Positive set ' + label)
        result, info, original = json.loads(row['result_json']), rules[rid], catalog[rid]
        ensure(result['name'] == row['name'] == original['name'] == info['name'] and result['id'] == rule
               and result['status'] == native and original['aliases'] == info['aliases']
               and original['group'] == info['group'] and result.get('source') == info['engine_source']
               and result.get('english') == info['english']
               and result.get('description', result.get('reading')) == info['description'], 'Rule join ' + label)
        ensure(row['replay'] == 'node src/cli.mjs case-rule ' + label, 'Replay locator ' + label)
        h = row['root_sha256']
        origin, doc = roots[h]
        ensure(system == origin and ROOTS[system] == row['root_document'] == doc.get('profile', ROOTS[system])
               and root_map.setdefault((key, system), h) == h, 'Wrong chart document ' + label)
        pointers = [f['pointer'] for f in row['fields']]
        cited = set(references(result))
        if system == 'bazi':
            ensure(not cited and doc['fourPillars'] == chart['four_pillars'], 'BaZi input ' + label)
            cited = {'/fourPillars'}
        ensure(set(pointers) == cited and len(cited) == len(pointers) == row['field_count'], 'Pointer set ' + label)
        basis = 'input' if system == 'bazi' else 'references' if cited else 'none'
        ensure(row['basis'] == basis and bool(row['scope']), 'Basis ' + label)
        for item in row['fields']:
            value = resolve(doc, item['pointer'])
            expected = {str: 'string', float: 'number', int: 'number', list: 'array'}[type(value)]
            ensure(item['value_type'] == expected and same(value, json.loads(item['value_json'])), 'Value ' + label)
            fields[system] += 1
        if system == 'western':
            ensure(row['has_closest'] is ('closest' in result)
                   and row['instance_count'] == len(result['instances']), 'Western detail ' + label)
            instances += row['instance_count']
            closest += row['has_closest']
        else:
            ensure(row['has_closest'] is None and row['instance_count'] is None, 'Nullable fields')
        archived = witnesses[bucket]
        representative = (cid, side) == (archived['id'], archived['side'])
        ensure(row['is_witness'] is representative and representative == (rows[bucket] == 0), 'Witness ' + label)
        if representative:
            examples.add(bucket)
            ensure((archived['rootSHA256'], archived['basis'], int(archived['fields']), archived['replay']) ==
                   (h, basis, len(pointers), row['replay']), 'Witness fields ' + label)
        rows[bucket] += 1
        totals[rid][row['outcome']] += 1
        typed[system, native] += 1
        if side == 'a' and row['status_changed']:
            changed_ids.add(cid)
            changes[rid] += 1
    ensure(len(seen) == len(inputs) * len(rules) == 49392, 'Cartesian coverage')
    ensure(len(root_map) == 1008 and set(root_map.values()) == set(roots), 'Unreferenced or missing document')
    ensure(rows == {k: int(v['observedSides']) for k, v in witnesses.items()}
           and len(examples) == len(witnesses) == 273, 'Witness counts')
    ensure(typed == {(k, s): n for k, v in EXPECTED_STATUS.items() for s, n in v.items()}, 'Status counts')
    ensure(fields == {'bazi': 9408, 'ziwei': 195762, 'western': 58491}, 'Evidence counts')
    ensure((closest, instances) == (8068, 2799), 'Western counts')
    for (key, rid), (native, other, changed) in status.items():
        cid, side = key
        counterpart = status[(cid, 'b' if side == 'a' else 'a'), rid]
        ensure(counterpart == (other, native, changed) and changed is (other != native), 'Paired state')
    for rid, r in rules.items():
        buckets = sorted(s for s in OUTCOMES if rows[(*rid, s)])
        ensure(r['observed_statuses'] == buckets and r['changed_pairs'] == changes[rid], 'Rule support')
        for outcome in set(OUTCOMES.values()):
            ensure(totals[rid][outcome] == r[outcome + '_sides'], 'Outcome count')
    changed = {s: sum(v for (system, _), v in changes.items() if s == system) for s in ROOTS}
    ensure(changed == {'bazi': 90, 'ziwei': 363, 'western': 2} and len(changes) == 79, 'Pair differences')
    ensure(len(changed_ids) == 63 and warning_rows == 588, 'Affected pairs and warning rows')
    ensure(Counter(x['clock_delta_seconds'] for x in inputs.values()) == {0: 325, 1: 11}, 'Clock deltas')
    return dict(test_rows=COUNTS, distinct_utc=232, affected_pairs=len(changed_ids),
                timing_warning_rows=warning_rows, root_documents=len(roots), witness_groups=len(examples),
                status_counts=EXPECTED_STATUS, fields=dict(fields), verified_values=sum(fields.values()),
                changed_pairs_by_system=changed, rules_with_a_change=len(changes),
                rules_without_a_positive_side=sum(n['positive'] == 0 for n in totals.values()),
                western_instances=instances, western_closest_failures=closest)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--dataset', type=Path, default=Path(__file__).resolve().parent)
    cli.add_argument('--manifest-sha256', help='Expected SHA-256 of SHA256SUMS, supplied independently')
    mode = cli.add_mutually_exclusive_group()
    mode.add_argument('--datasets', action='store_true', help='Compare every Arrow and Hugging Face Datasets field')
    mode.add_argument('--row', nargs=4, metavar=('ID', 'SIDE', 'SYSTEM', 'RULE'))
    mode.add_argument('--hashes-only', action='store_true')
    cli.add_argument('--root', action='store_true', help='With --row, print the exact root document bytes')
    args = cli.parse_args()
    sys.addaudithook(deny_http)
    if args.root and not args.row:
        cli.error('--root requires --row')
    folder = args.dataset.absolute()
    manifest = integrity(folder, args.manifest_sha256)
    if args.row:
        return get_row(folder, args.row, args.root)
    receipt = dict(manifest_sha256=manifest, files=len(FILES) + 1)
    if not args.hashes_only:
        receipt.update(check_rows(folder))
    if args.datasets:
        with TemporaryDirectory(prefix='fatepal-rule-evidence-') as temp:
            receipt['top_level_values_compared'] = check_datasets(folder, temp)
    print(json.dumps(receipt, indent=2, ensure_ascii=False))


if __name__ == '__main__':
    main()
