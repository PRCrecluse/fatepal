#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Check a local FatePal Chart Studies export. No network access or installation needed."""
import argparse
import csv
import hashlib
import json
import math
from collections import Counter, defaultdict
from datetime import datetime, timedelta
from pathlib import Path

COUNTS = {'pillar_reverse': 73, 'ziwei_borrowing': 1500, 'house_placements': 2880}
TABLES = tuple(COUNTS)
ASSETS = ('README.md', 'FIELDS.md', 'LICENSE', 'attribution.txt', 'verify.py', 'provenance.json')
FILES = set(ASSETS) | {n + ext for n in TABLES for ext in ('.parquet', '.jsonl')}
ENDPOINTS = {f'FPX-{i:03}-{side}' for i in range(1, 169) for side in 'AB'}
BODIES = 'Sun Moon Mercury Venus Mars Jupiter Saturn Uranus Neptune Pluto'.split()
STEP = timedelta(minutes=1)
BASE = 'b8580eaa779272a4f7c72bfa2cb2d83906bee807'
PINS = '20db249058402cf7e4f5225d8c676566d5de0d66a379eb63e602ada7473e6299'


def require(ok, where):
    if not ok:
        raise ValueError(f'Check failed at {where}')


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def compact(obj):
    return json.dumps(obj, allow_nan=False, ensure_ascii=False, sort_keys=True, separators=(',', ':'))


def local(root, name):
    f = root / name
    require(f.is_file() and f.resolve() == f and f.is_relative_to(root) and '..' not in f.parts, name)
    return f.read_bytes()


def lines(raw):
    return [json.loads(s) for s in raw.splitlines()]


def manifest(files):
    return ''.join(f'{digest(files[k])}  {k}\n' for k in sorted(FILES)).encode()


def source_check(root, pins):
    require(digest(compact(pins).encode()) == PINS, 'source inventory')
    for name, wanted in pins.items():
        require(digest(local(root, name)) == wanted, name)


def instant(t, offset):
    return (t - timedelta(seconds=offset)).strftime('%Y-%m-%dT%H:%M:%SZ')


def observations(r):
    """Rebuild every UTC occurrence with its civil label and test the query arithmetic."""
    key = r['id']
    q = json.loads(r['query_json'])
    require(compact(q) == r['query_json'], key)
    if r['status'] == 'rejected':
        require(r['error_code'] and r['cli_exit'] == 2 and key.startswith('reject.'), key)
        require(not (r['segments'] or r['anomalies'] or r['probe_candidates']), key)
        require(all(r[k] is None for k in ('target', 'solar', 'midnight', 'wall_minutes', 'gap_minutes',
                'fold_minutes', 'instants', 'checked', 'unsupported', 'matching_minutes', 'matching_instants',
                'probe_status', 'window_id')), key)
        return []
    require((q['pillars'], q['solar'], q['midnight']) == (r['target'], r['solar'], r['midnight']), key)
    start, end = map(datetime.fromisoformat, (q['from'], q['to']))
    wall = (end - start) // STEP + 1
    require(0 < wall <= 527040 and wall == r['wall_minutes'], key)
    issues = {}
    gap = fold = unsupported = 0
    for a in r['anomalies']:
        t, last = map(datetime.fromisoformat, (a['first_local'], a['last_local']))
        offsets, unknown = a['offsets_seconds'], a['unsupported_seconds']
        require(start <= t <= last <= end and offsets == sorted(set(offsets), reverse=True), key)
        require(a['status'] == ('gap', 'unique', 'fold')[len(offsets)], key)
        require(unknown == [o for o in offsets if o % 60], key)  # second offsets in these fixtures
        while t <= last:
            require(t not in issues, key)
            issues[t] = offsets
            gap += int(not offsets)
            fold += int(len(offsets) == 2)
            unsupported += len(unknown)
            t += STEP
    require((gap, fold, unsupported) == (r['gap_minutes'], r['fold_minutes'], r['unsupported']), key)
    require(wall - gap + fold == r['instants'] == r['checked'] + unsupported, key)
    result = []
    for segment in r['segments']:
        t = datetime.fromisoformat(segment['first_local'])
        n, offset = segment['minutes'], segment['offset_seconds']
        occurrence, count = segment['occurrence'], segment['candidates']
        require(0 < n <= wall and offset % 60 == 0, key)
        if 'offset' in q:
            require(round(q['offset'] * 3600) == offset, key)
        for i in range(n):
            u = t + i * STEP
            available = issues.get(u, [offset])
            require(start <= u <= end and 1 <= occurrence <= count == len(available), key)
            require(available[occurrence - 1] == offset, key)
            result.append((u.isoformat(timespec='minutes'), instant(u, offset), occurrence, count))
        for part, row in (('first', result[-n]), ('last', result[-1])):
            require((segment[part + '_local'], segment[part + '_utc']) == row[:2], key)
            if not q['solar']:
                require(segment[part + '_clock'] == row[0] + ':00', key)
    times = [x[1] for x in result]
    require(times == sorted(set(times)) and len(times) == r['matching_instants'], key)
    require(len(set(x[0] for x in result)) == r['matching_minutes'], key)
    expected = 'incomplete' if unsupported else 'no-instants' if not r['instants'] else 'matched' if times else 'none'
    require(r['status'] == expected and r['cli_exit'] == (3 if unsupported else 0) and r['error_code'] is None, key)
    candidates = r['probe_candidates']
    if 'probe' not in q:
        require(not candidates and r['probe_status'] is None, key)
        return result
    t = datetime.fromisoformat(q['probe'])
    require(start <= t <= end and len(candidates) == len(issues.get(t, [0])), key)
    require(r['probe_status'] == ('gap', 'unique', 'fold')[len(candidates)], key)
    for i, c in enumerate(candidates):
        off = c['offset_seconds']
        require(c['occurrence'] == i + 1 and c['utc'] == instant(t, off), key)
        if t in issues:
            require(off == issues[t][i], key)
        if 'offset' in q:
            require(off == round(q['offset'] * 3600), key)
        if off % 60:
            require(c['match'] is c['pillars'] is c['clock'] is None and c['reason'] == 'second-offset', key)
        else:
            require(c['match'] is (c['utc'] in times) and c['match'] is (c['pillars'] == r['target']), key)
            require(c['reason'] is None and (q['solar'] or c['clock'] == q['probe'] + ':00'), key)
    return result


def pillars(rows, root=None):
    require(Counter(x['status'] for x in rows) == {
        'matched': 47, 'none': 1, 'no-instants': 2, 'incomplete': 2, 'rejected': 21}, 'search statuses')
    require(len({r['id'] for r in rows}) == len(rows) == len({r['query_json'] for r in rows}), 'search keys')
    by_window = defaultdict(list)
    known = defaultdict(list)
    if root:
        windows = {x['id']: x for x in json.loads(local(root, 'experiments/window/summary.json'))['examples']}
        for x in csv.DictReader(local(root, 'experiments/window/observations.csv').decode().splitlines()):
            target = ' '.join(x[f] for f in ('year', 'month', 'day', 'hour'))
            known[x['case'], target].append((x['local'], x['utc'], int(x['occurrence']), int(x['candidates'])))
    for row in rows:
        found = observations(row)
        wid = row['window_id']
        if wid:
            by_window[wid].append(row)
            if root:
                require(known.pop((wid, row['target']), []) == found, row['id'])
    require(not known and len(by_window) == 17, 'source windows')
    totals = Counter()
    for wid, group in by_window.items():
        first = group[0]
        if root:
            summary = windows[wid]
            source = summary['input']
            require((first['wall_minutes'], first['gap_minutes'], first['fold_minutes'], first['instants']) ==
                    (summary['wallMinutes'], summary['skipped'], summary['repeated'], summary['observations']), wid)
            start = source['date'] + 'T' + source['from']
            end = (datetime.fromisoformat(start) + STEP * (summary['wallMinutes'] - 1)).isoformat(timespec='minutes')
            for i, row in enumerate(group, 1):
                q = json.loads(row['query_json'])
                require(row['id'] == f'{wid}.{i}' and (q['from'], q['to'], q['timeZone']) ==
                        (start, end, source['zone']) and end[-5:] == source['to'], wid)
                require(all(q[k] == source[k] for k in ('longitude', 'midnight', 'solar')), wid)
        for k in ('wall_minutes', 'gap_minutes', 'fold_minutes', 'instants'):
            require(all(r[k] == first[k] for r in group), wid)
            totals[k] += first[k]
        require(sum(r['matching_instants'] for r in group) == first['instants'], wid)
    require(totals == dict(wall_minutes=3320, gap_minutes=1551, fold_minutes=72, instants=1841), 'FPW totals')


def groups(rows, n):
    seen = set()
    for start in range(0, len(rows), n):
        group = rows[start:start + n]
        ids = group[0]['aliases']
        require(ids and not seen.intersection(ids) and ids == sorted(set(ids)), 'endpoint aliases')
        seen.update(ids)
        require(len(group) == n and all(r['chart_id'] == ids[0] and r['aliases'] == ids for r in group), ids[0])
        yield ids, group
    require(seen == ENDPOINTS, 'all 336 endpoints')


def palaces(rows):
    seen = set()
    empty, weighted = Counter(), Counter()
    for ids, group in groups(rows, 12):
        projection = [{k: v for k, v in r.items() if k not in ('chart_sha256', 'chart_id', 'aliases')} for r in group]
        fp = digest(compact(projection).encode())
        require(fp not in seen and all(r['chart_sha256'] == fp for r in group), ids[0] + ' projection')
        seen.add(fp)
        require(sorted(r['chapter'] for r in group) == list(range(1, 13)), ids[0])
        require(sum(r['is_life'] for r in group) == sum(r['is_body'] for r in group) == 1, ids[0])
        require(sum(len(r['major_stars']) for r in group) == 14, ids[0])
        changes = []
        for i, r in enumerate(group):
            key = ids[0] + '/' + str(i)
            require(r['palace_index'] == i and r['opposite'] == (i + 6) % 12, key)
            require(r['trines'] == [(i + k) % 12 for k in (4, 8)], key)
            blank = not r['major_stars']
            index = r['opposite'] if blank else i
            names = [s['name'] for s in group[index]['major_stars']]
            mode = 'borrow' if blank else 'seat'
            require(r['empty'] is blank and r['mode'] == mode and r['source_index'] == index, key)
            require(names and names == r['source_names'] and r['source_pointer'] == f'/palaces/{index}/majorStars', key)
            refs = []
            for col, path in (('major_stars', 'majorStars'), ('minor_stars', 'minorStars'),
                              ('auxiliary_stars', 'auxiliaryStars')):
                for j, star in enumerate(r[col]):
                    if star['transformation'] is not None:
                        changes.append(star['transformation'])
                        refs.append(f'/palaces/{i}/{path}/{j}/transformation')
            require(sorted(refs) == sorted(r['local_change_refs']), key)
            rule = '.'.join(('zw', r['chapter_id'], mode, '+'.join(names))) + ('.change' if refs else '')
            require(rule == r['rule'], key)
            if blank:
                for k, flag in [('empty', True), ('other', r['minor_stars'] or r['auxiliary_stars']), ('local', refs)]:
                    if flag:
                        empty[k] += 1
                        weighted[k] += len(ids)
        require(Counter(changes) == Counter('祿權科忌'), ids[0] + ' transformations')
    require(empty == dict(empty=256, other=255, local=6), 'distinct empty palaces')
    require(weighted == dict(empty=670, other=669, local=15), 'original empty palaces')


def geometry(asc, body):
    """For these rows every body is clear of a cusp. Check both origins independently."""
    for origin in (math.floor(asc / 30) * 30, asc):
        arc = (body - origin) % 360
        yield int(arc // 30) + 1, min(arc % 30, 30 - arc % 30)


def houses(rows, root=None):
    seen, times = set(), set()
    changed = weighted = reference = 0
    if root:
        csv_path = 'experiments/house-comparison/placements.csv'
        saved = {x['endpoint']: x for x in csv.DictReader(local(root, csv_path).decode().splitlines())}
        references = {x['id'] + '-' + x['side']: x for x in lines(local(root, 'verification/rows.jsonl'))}
        inputs = {}
        for p in lines(local(root, 'data/pairs.jsonl')):
            for side, reported in (('a', 'left'), ('b', 'right')):
                t = p[reported]['instant'].replace('.000Z', 'Z')
                inputs[p['id'] + '-' + side.upper()] = t, p[side]['latitude'], p[side]['longitude']
    for ids, group in groups(rows, 10):
        base = group[0]
        key = tuple(base[k] for k in ('utc', 'latitude', 'longitude'))
        require(key not in seen, ids[0] + ' house key')
        seen.add(key)
        times.add(key[0])
        for i, r in enumerate(group):
            context = ids[0] + '/' + BODIES[i]
            require(r['body_index'] == i and r['body'] == BODIES[i], context)
            require(all(base[k] == r[k] for k in ('utc', 'latitude', 'longitude', 'asc_deg', 'reference_asc_deg')), context)
            w, e = r['whole_house'], r['equal_house']
            require(r['changed'] is (w != e) and e in (w, (w - 2) % 12 + 1), context)
            for method, (house, margin) in zip(('whole', 'equal'), geometry(r['asc_deg'], r['body_deg'])):
                require(house == r[method + '_house'] and margin > 0.0001, context)
                require(abs(margin - r[method + '_margin_deg']) < 1e-9, context)
            changed += int(r['changed'])
            weighted += int(r['changed']) * len(ids)
            require((r['reference_body_deg'] is not None) == (i < 2), context)
            if i < 2:
                result = [h for h, _ in geometry(r['reference_asc_deg'], r['reference_body_deg'])]
                require(result == [w, e], context + ' reference')
                reference += 2 * len(ids)
            if root:
                for a in ids:
                    require(inputs[a] == key and saved[a]['firstEquivalent'] == ids[0], context)
                    ref = references[a]
                    require(ref['utc'] == key[0] and ref['ascendantRefDeg'] == r['reference_asc_deg'], context)
                    require(ref.get(r['body'].lower() + 'RefDeg') == r['reference_body_deg'], context)
                    require([int(saved[a][r['body'] + s]) for s in ('Whole', 'Equal')] == [w, e], context)
    require((len(seen), len(times), changed, weighted, reference) == (288, 232, 1375, 1659, 1344), 'house totals')


def verify(files, root=None, parquet=False):
    require(set(files) == FILES | {'SHA256SUMS'} and manifest(files) == files['SHA256SUMS'], 'SHA256SUMS')
    meta = json.loads(files['provenance.json'])
    require(meta['studies_commit'] == BASE and meta['test_rows'] == COUNTS, 'provenance')
    if root:
        source_check(root, meta['source_sha256'])
    data = {k: lines(files[k + '.jsonl']) for k in TABLES}
    for k, rows in data.items():
        require(len(rows) == COUNTS[k], k)
        if parquet:
            import pyarrow as pa
            import pyarrow.parquet as pq
            table = pq.read_table(pa.BufferReader(files[k + '.parquet']), use_threads=False)
            require(table.to_pylist() == rows, k + ' Parquet')
    pillars(data[TABLES[0]], root)
    palaces(data[TABLES[1]])
    houses(data[TABLES[2]], root)
    return data


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('folder', nargs='?', type=Path, default=Path(__file__).parent)
    p.add_argument('--source', type=Path, help='Also check an unpacked studies-v1.0.0 tree')
    p.add_argument('--parquet', action='store_true', help='Also compare every value using installed PyArrow')
    p.add_argument('--request', help='Print only the original stdin JSON for this pillar_reverse ID')
    args = p.parse_args()
    files = {n: local(args.folder.resolve(), n) for n in FILES | {'SHA256SUMS'}}
    data = verify(files, args.source and args.source.resolve(), args.parquet)
    if args.request:
        hits = [r['query_json'] for r in data['pillar_reverse'] if r['id'] == args.request]
        if not hits:
            p.error('Unknown request ID')
        print(hits[0])
    else:
        print('Verified checksums and JSONL invariants', COUNTS)
        if args.source:
            print('Source pins, 1,841 FPW occurrences and 3,360 FPX house pairs agree.')
        if args.parquet:
            print('Every Parquet row matches the JSONL mirror.')


if __name__ == '__main__':
    main()
