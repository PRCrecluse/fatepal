# SPDX-License-Identifier: MIT
"""Trace a printed-day check through six FatePal collections, without fitting a model."""
import argparse
import csv
from datetime import datetime, timedelta
from hashlib import sha256
import io
import json
from pathlib import Path
from urllib.request import urlopen
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[2]
HERE = ROOT / 'experiments/late-zi'
# The directory of all FatePal datasets can grow independently of this study.
CATALOG = HERE / 'catalog.json'
CATALOG_SHA = '18d217837e2475668c5a69ff1be9e0bef807b53c91122e0b78308405e2dcc7d6'
CHECKER_SHA = '12259c255f08830300f4ec55a94e981d0541483c9fa70d24fe1ab8b089ac4f4c'
STEMS = '甲乙丙丁戊己庚辛壬癸'
BRANCHES = '子丑寅卯辰巳午未申酉戌亥'
NAMES = ('checks', 'windows', 'observations', 'pillar_reverse', 'pairs', 'inputs', 'endpoints', 'birth_seconds')


def require(condition, message):
    if not condition:
        raise ValueError(message)


def verified(raw, expected, label):
    require(sha256(raw).hexdigest() == expected, 'Unexpected SHA-256 for ' + label)
    return raw


def load_tables(args):
    """Only the eight signed-off Parquet files are read. No archive is extracted."""
    import pyarrow.parquet as pq

    catalog = json.loads(verified(CATALOG.read_bytes(), CATALOG_SHA, CATALOG.name))
    datasets = catalog['datasets']
    if args.fetch:
        args.fetch.mkdir(parents=True, exist_ok=True)
    archives = args.archives or args.fetch
    result = {}
    for name in NAMES:
        spec = catalog['tables'][name]
        dataset = datasets[spec['collection']]
        entry = dataset['folder'] + '/' + spec['file']
        if args.tables:
            raw = (args.tables / entry).read_bytes()
        else:
            url = dataset['url']
            require(url.startswith('https://github.com/PRCrecluse/fatepal/releases/download/'), 'Unknown host')
            path = archives / url.rsplit('/', 1)[-1]
            if not path.exists() and args.fetch:
                with urlopen(url, timeout=90) as response:
                    body = verified(response.read(), dataset['sha256'], path.name)
                with path.open('xb') as dest:
                    dest.write(body)
            with ZipFile(io.BytesIO(verified(path.read_bytes(), dataset['sha256'], path.name))) as z:
                raw = z.read(entry)
        data = pq.read_table(io.BytesIO(verified(raw, spec['sha256'], entry)), use_threads=False).to_pylist()
        require(len(data) == spec['rows'], 'Unexpected length in ' + entry)
        require(len({tuple(x[k] for k in spec['key']) for x in data}) == len(data), 'Duplicate key in ' + name)
        result[name] = data
    return result


def external_checker(path):
    # Optional local cross-check. Do not import code from the downloaded data archives.
    from importlib.util import module_from_spec, spec_from_file_location
    verified(path.read_bytes(), CHECKER_SHA, 'fatepal_bazi_check.py')
    spec = spec_from_file_location('fatepal_bazi_check', path)
    module = module_from_spec(spec)
    spec.loader.exec_module(module)
    return module.check


def printed_hour(parts):
    """The Zi stem starts at Jia, Bing, Wu, Geng or Ren, depending on the day stem."""
    _, _, day, hour = parts
    anchor = '甲丙戊庚壬'[STEMS.index(day[0]) % 5]
    return STEMS[(STEMS.index(anchor) + BRANCHES.index(hour[1])) % 10] + hour[1]


def compare(text, clock, midnight, check):
    expected = printed_hour(text.split())
    review = text.split()[3] != expected
    # This equality is an observation on the frozen samples, never a repair rule.
    require(review == (midnight and clock[11:13] == '23'), 'Unexpected relationship at ' + clock)
    if check:
        v = check(text)
        failed = [t['rule'] for t in v['checks'] if t['status'] == 'fail']
        require(failed == (['day_hour'] if review else []), 'Different check for ' + text)
        require(v['checks'][-1]['expected'] == expected, 'Expected pillar mismatch')
    return expected, review


def analyze(data, check=None):
    # Do not mix deliberately invalid test inputs with clock-derived rows.
    controls = data['checks']
    for c in controls:
        if c['expected_hour'] is not None:
            require(printed_hour(c['pillars']) == c['expected_hour'], c['id'])
        if check:
            result = check(c['input'])
            require(result['ok'] == c['ok'] and result['pillars'] == c['pillars'], c['id'])
            for status, field in [('fail', 'failed'), ('skip', 'skipped')]:
                require([t['rule'] for t in result['checks'] if t['status'] == status] == c[field], c['id'])
    summaries = []
    for w in data['windows']:
        key, params, meta = w['id'], w['input'], w['clock']
        grid = [r for r in data['observations'] if r['case'] == key]
        require(len(grid) == w['stats']['observations'] == meta['wallMinutes'] - meta['skipped'] + meta['extra'], key)
        summaries.append(dict(id=key, **params, wall=meta['wallMinutes'], skipped=meta['skipped'],
                              repeated=meta['repeated'], count=len(grid), flagged=0))
    index = {s['id']: s for s in summaries}
    results = []
    positions = dict.fromkeys(index, 0)
    flagged = set()
    for i, r in enumerate(data['observations']):
        w = index[r['case']]
        key = w['id'], r['row']
        pillars = ' '.join(r[t] for t in ('year', 'month', 'day', 'hour'))
        expect, review = compare(pillars, r['baziClock'], w['midnight'], check)
        require(r['row'] == positions[key[0]], 'Unordered row in ' + w['id'])
        positions[key[0]] += 1
        local = datetime.fromisoformat(r['local'] + r['offset'])
        utc = datetime.fromisoformat(r['utc'].replace('Z', '+00:00'))
        require(local == utc, 'UTC mismatch')
        if review:
            w['flagged'] += 1
            flagged.add(key)
        results.append(dict(source_index=i, case=r['case'], row=r['row'], local=r['local'],
                            utc=r['utc'], offset=r['offset'], occurrence=r['occurrence'], candidates=r['candidates'],
                            solar=int(w['solar']), midnight=int(w['midnight']), clock=r['baziClock'],
                            pillars=pillars, from_day=expect, review=int(review)))
    alerts = [t for t in results if t['review']]
    # Count the same instant once when it appears in several different windows.
    def distinct(rows, field):
        return len({x[field] for x in rows})
    paired = {(v['id'], k): v[lr] for v in data['pairs'] for k, lr in [('a', 'left'), ('b', 'right')]}
    inputs = {(m['id'], m['side']): m for m in data['inputs']}
    endpoints = {(v['pair_id'], v['side'].lower()): v for v in data['endpoints']}
    require(inputs.keys() == endpoints.keys() == paired.keys(), 'Side join is incomplete')
    ids, sides, text_set, wall_only = set(), set(), set(), []
    for k, v in inputs.items():
        e, p = endpoints[k], paired[k]
        require(v['four_pillars'] == e['pillars'] == p['pillars'], str(k))
        require(v['bazi_clock'] == e['pillar_clock'] == p['baziClock'], str(k))
        instants = (v['instant'], e['birth_utc'], p['instant'])
        require(len({datetime.fromisoformat(t.replace('Z', '+00:00')) for t in instants}) == 1, str(k))
        require(v['midnight'] == e['midnight'], str(k))
        _, review = compare(e['pillars'], e['pillar_clock'], e['midnight'], check)
        if review:
            ids.add(k[0])
            sides.add(e['endpoint_id'])
            text_set.add(e['pillars'])
        elif v['time'].startswith('23:') and v['midnight']:
            wall_only.append(e['endpoint_id'])
    seconds = data['birth_seconds']
    by_id = {e['endpoint_id']: e for e in endpoints.values()}
    require({(t['endpoint_id'], t['second']) for t in seconds} ==
            {(e, i) for e in by_id for i in range(60)}, 'Incomplete second grid')
    second_flags = 0
    for r in seconds:
        ep = by_id[r['endpoint_id']]
        _, review = compare(r['pillars'], r['pillar_clock'], ep['midnight'], check)
        require(review == (ep['endpoint_id'] in sides), 'A second changed the verdict')
        second_flags += int(review)

    # Match the four windows with a warning against their reverse-search queries.
    reverse = []
    covered = set()
    for r in data['pillar_reverse']:
        wid = r['window_id']
        if not wid or not index[wid]['flagged'] or r['status'] != 'matched':
            continue
        hits = [x for x in alerts if x['case'] == wid and x['pillars'] == r['target']]
        if not hits:
            continue
        w = index[wid]
        q = json.loads(r['query_json'])
        first = datetime.fromisoformat(w['date'] + 'T' + w['from'])
        last = datetime.fromisoformat(w['date'] + 'T' + w['to'])
        if last < first:
            last += timedelta(days=1)
        require(q == dict(pillars=r['target'], longitude=w['longitude'], timeZone=w['zone'],
                          solar=w['solar'], midnight=w['midnight'], to=last.isoformat(timespec='minutes'),
                          **{'from': first.isoformat(timespec='minutes')}), r['id'])
        require(len(hits) == r['matching_instants'] and r['matching_minutes'] == distinct(hits, 'local'), r['id'])
        require(len(hits) == w['flagged'], wid)
        covered.update((wid, x['row']) for x in hits)
        reverse.append(dict(case=wid, query=r['id'], hits=len(hits), first=hits[0]['row'], last=hits[-1]['row']))
    require(covered == flagged and len(reverse) == 4, 'Missing independent reverse lookup')
    report = {
        'version': 1,
        'catalog': CATALOG_SHA,
        'controls': {'cases': len(controls), 'expectedHour': sum(x['expected_hour'] is not None for x in controls)},
        'windows': summaries,
        'observations': {'rows': len(results), 'review': len(alerts), 'utc': distinct(results, 'utc'),
                         'reviewUtc': distinct(alerts, 'utc'), 'strings': distinct(results, 'pillars'),
                         'reviewStrings': sorted({x['pillars'] for x in alerts}),
                         'outsideCivil23': [[x['case'], x['row']] for x in alerts if x['local'][11:13] != '23']},
        'reverse': reverse,
        'sides': {'pairs': len(data['pairs']), 'rows': len(inputs), 'review': len(sides),
                  'reviewPairs': len(ids), 'reviewStrings': len(text_set), 'ids': sorted(sides), 'wallOnly': wall_only},
        'seconds': {'rows': len(seconds), 'review': second_flags,
                    'onsetUnavailable': sum(x['status'] == 'UNAVAILABLE' for x in seconds)},
    }
    stream = io.StringIO()
    w = csv.DictWriter(stream, fieldnames=list(results[0]), lineterminator='\n')
    w.writeheader()
    w.writerows(results)
    return {'summary.json': (json.dumps(report, ensure_ascii=False, indent=2) + '\n').encode(),
            'observations.csv': stream.getvalue().encode()}


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    p = cli.add_mutually_exclusive_group(required=True)
    p.add_argument('--archives', type=Path, help='Directory with the five public release archives')
    p.add_argument('--tables', type=Path, help='Parent of the six unpacked dataset directories')
    p.add_argument('--fetch', type=Path, help='Download missing release archives to a local cache')
    cli.add_argument('--checker', type=Path, help='Optional pinned fatepal_bazi_check.py for a second verification')
    cli.add_argument('--write-to', type=Path, help='Write to an empty output directory instead of comparing')
    args = cli.parse_args()
    outputs = analyze(load_tables(args), external_checker(args.checker) if args.checker else None)
    if args.write_to:
        args.write_to.mkdir(parents=True, exist_ok=True)
        require(not any(args.write_to.iterdir()), 'Use an empty output directory')
    for file, raw in outputs.items():
        if args.write_to:
            (args.write_to / file).write_bytes(raw)
        else:
            require((HERE / file).read_bytes() == raw, 'Results changed in ' + file)
        print(file, sha256(raw).hexdigest())
    print(json.loads(outputs['summary.json'])['observations'])


if __name__ == '__main__':
    main()
