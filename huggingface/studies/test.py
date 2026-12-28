#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Test an unpacked local export, its Hub configuration, failure controls and original CLIs."""
import argparse
import copy
import json
import os
import re
import subprocess
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile

import build

v = build.v
require = v.require


def rejects(function, *args):
    try:
        function(*args)
    except ValueError:
        return
    raise AssertionError('Expected a failed control')


def negative_checks(files, data):
    rejects(v.verify, {**files, 'README.md': files['README.md'] + b'\n'})
    rejects(build.card, 'not/a/namespace')
    rejects(v.source_check, Path.cwd(), {})
    p, z, h = (data[k] for k in v.TABLES)
    q = copy.deepcopy(next(r for r in p if r['id'] == 'apparentFold'))
    q['probe_candidates'][0]['match'] = True
    rejects(v.observations, q)
    q = copy.deepcopy(next(r for r in p if r['id'] == 'mixedOffsets'))
    q['probe_candidates'][0]['match'] = False
    rejects(v.observations, q)
    z = copy.deepcopy(z)
    group = [r for r in z if 'FPX-018-B' in r['aliases']]
    group[8]['source_index'] = 8
    # Rehash the forged projection to make the check exercise the borrowing logic.
    payload = [{k: val for k, val in r.items() if k not in ('chart_sha256', 'aliases', 'chart_id')} for r in group]
    for r in group:
        r['chart_sha256'] = v.digest(v.compact(payload).encode())
    rejects(v.palaces, z)
    h = copy.deepcopy(h)
    saturn = next(r for r in h if r['chart_id'] == 'FPX-051-A' and r['body'] == 'Saturn')
    saturn['equal_house'], saturn['changed'] = saturn['whole_house'], False
    rejects(v.houses, h)


def hub_checks(dataset, files, data, cache):
    os.environ.update(HF_HOME=str(cache), HF_HUB_OFFLINE='1', HF_DATASETS_OFFLINE='1',
                      HF_HUB_DISABLE_TELEMETRY='1', HF_HUB_DISABLE_IMPLICIT_TOKEN='1',
                      HF_DATASETS_DISABLE_PROGRESS_BARS='1')
    from datasets import load_dataset
    from huggingface_hub import DatasetCard
    card = files['README.md'].decode()
    meta = DatasetCard(card).data.to_dict()
    require(meta['license'] == 'cc-by-4.0' and set(meta['language']) == {'en', 'zh'}, 'card metadata')
    require([c['config_name'] for c in meta['configs']] == list(v.TABLES), 'configuration order')
    require(meta['configs'][0].get('default') is True, 'default configuration')
    sections = [card.split('## ' + a + '\n', 1)[1].split('\n## ', 1)[0]
                for a in ('Three checks you can repeat', '简体中文', '繁體中文')]
    numerals = [re.findall(r'\d+(?:[,.:]\d+)*', s) for s in sections]
    require(numerals[0] == numerals[1] == numerals[2], 'numbers across all three summaries')
    for c in meta['configs']:
        k = c['config_name']
        require(c['data_files'] == [{'split': 'test', 'path': k + '.parquet'}], k + ' split metadata')
        t = load_dataset(str(dataset), k, split='test', cache_dir=str(cache / 'tables'))
        require(t.to_list() == data[k], k + ' datasets round trip')
    replacement = {**files, 'README.md': build.card('Example-Organisation')}
    replacement['SHA256SUMS'] = v.manifest(replacement)
    require({n for n in files if files[n] != replacement[n]} <= {'SHA256SUMS', 'README.md'}, 'namespace delta')


def cli_checks(root, data, all_queries):
    node, _ = build.node_cmd(root)

    def run(script, *args, raw=None, code=0):
        proc = subprocess.run([*node, str(root / script), *args], cwd=root, env=build.ENV,
                              input=raw, capture_output=True, timeout=60)
        require(proc.returncode == code, script + ' exit')
        if code == 2:
            require(not proc.stdout and b'private-marker' not in proc.stderr, 'error output')
            return json.loads(proc.stderr)
        require(not proc.stderr, script + ' stderr')
        return json.loads(proc.stdout)

    chosen = {'year', 'apparentFold', 'gap', 'FPW-012.1', 'miss', 'mixedOffsets', 'reject.extraField'}
    calls = 0
    for r in data['pillar_reverse']:
        if not all_queries and r['id'] not in chosen:
            continue
        q = run('experiments/pillar-reverse/run.mjs', raw=r['query_json'].encode(), code=r['cli_exit'])
        calls += 1
        key = r['id']
        if r['status'] == 'rejected':
            require(q['error'] == r['error_code'], key)
            continue
        require(v.compact(q['query']) == r['query_json'] and q['status'] == r['status'], key)
        for k, val in q['coverage'].items():
            require(r[re.sub(r'([A-Z])', r'_\1', k).lower()] == val, key)
        require(len(q['matches']) == len(r['segments']), key)
        for m, s in zip(q['matches'], r['segments']):
            require(all(m[k] == s[k] for k in ('minutes', 'occurrence', 'candidates')), key)
            require(round(m['offset'] * 3600) == s['offset_seconds'], key)
            for edge in ('first', 'last'):
                require(m[edge]['pillars'] == r['target'] and m[edge]['baziClock'] == s[edge + '_clock'], key)
                require(all(m[edge][k] == s[edge + '_' + k] for k in ('local', 'utc')), key)
        probe = q.get('probe') or {}
        require(probe.get('status') == r['probe_status'], key)
        require(len(probe.get('candidates', [])) == len(r['probe_candidates']), key)
        for c, saved in zip(probe.get('candidates', []), r['probe_candidates']):
            require(all(c.get(k) == saved[k] for k in ('occurrence', 'utc', 'match', 'pillars', 'reason')), key)
            require((c.get('baziClock'), c['offsetSeconds']) == (saved['clock'], saved['offset_seconds']), key)
        require(len(q['anomalies']) == len(r['anomalies']), key)
        for a, saved in zip(q['anomalies'], r['anomalies']):
            require((a['from'], a['to'], a['status']) ==
                    (saved['first_local'], saved['last_local'], saved['status']), key)
            require([o['seconds'] for o in a['offsets']] == saved['offsets_seconds'], key)
            require([o['seconds'] for o in a['offsets'] if o['chartOffset'] is None] ==
                    saved['unsupported_seconds'], key)
    for case, index in [('FPX-018-B', 8), ('FPX-002-B', 10), ('FPX-018-B', 2)]:
        row = next(r for r in data['ziwei_borrowing'] if case in r['aliases'] and r['palace_index'] == index)
        q = run('examples/ziwei-palace.mjs', '--full', str(index), case[:-2], case[-1].lower())
        require(q['reading']['sourcePointer'] == row['source_pointer'] and q['reading']['rule'] == row['rule'], case)
        require(q['reading']['names'] == row['source_names'] and q['base']['empty'] == row['empty'], case)
        for native, col in [('majorStars', 'major_stars'), ('minorStars', 'minor_stars'), ('auxiliaryStars', 'auxiliary_stars')]:
            require(q['base'][native] == row[col], case + ' stars')
        require([t['ref'] for t in q['transformations'] if t['palaceIndex'] == index] == row['local_change_refs'], case)
    for case, body in [('FPX-051-A', 'Saturn'), ('FPX-001-B', 'Sun'), ('FPX-007-A', 'Moon')]:
        row = next(r for r in data['house_placements'] if case in r['aliases'] and r['body'] == body)
        t = run('experiments/house-comparison/run.mjs', '--case', case, '--trace', body)['trace']
        require(t['body'] == body and t['changed'] == row['changed'], case)
        for name, col in [('wholeSign', 'whole'), ('equal', 'equal')]:
            require(t[name]['house'] == row[col + '_house'], case)
            require(abs(t[name]['nearestCuspDegrees'] - row[col + '_margin_deg']) < 1e-9, case)
    return calls


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--root', type=Path, default=build.HERE.parents[1])
    p.add_argument('--output', type=Path, default=Path('dist/studies-hub'))
    p.add_argument('--all-cli', action='store_true', help='Replay all 73 pillar_reverse requests instead of seven')
    args = p.parse_args()
    root = args.root.resolve()
    folder = args.output.resolve() / build.NAME
    files = {n: v.local(folder, n) for n in v.FILES | {'SHA256SUMS'}}
    data = v.verify(files, root, parquet=True)
    with ZipFile(args.output / build.ARCHIVE) as archive:
        require(archive.namelist() == sorted(build.NAME + '/' + n for n in files), 'archive paths')
        require(all(archive.read(build.NAME + '/' + n) == b for n, b in files.items()), 'archive bytes')
    negative_checks(files, data)
    with TemporaryDirectory() as tmp:
        hub_checks(folder, files, data, Path(tmp))
    count = cli_checks(root, data, args.all_cli)
    print(json.dumps({'test_rows': v.COUNTS, 'negative_controls': 7, 'local_dataset_configs': 3,
                      'cli_calls': {'pillar_reverse': count, 'ziwei_borrowing': 3, 'house_placements': 3}}))


if __name__ == '__main__':
    main()
