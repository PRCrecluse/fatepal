#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Validate the Timing dataset offline. Python standard library unless --parquet is requested."""
import argparse
import calendar
import hashlib
import io
import itertools
import json
import math
import re
from collections import Counter
from datetime import datetime, timedelta
from pathlib import Path

NAME = 'fatepal-timing'
TAG = 'timing-v1.0.0'
PINS = '6b0defce9e5688ae90497f46ef4373fe85b62ba8f674e1ed2ed8df5e3e3429e2'
WIDTH = dict(endpoints=1, birth_seconds=60, ziwei_layers=20, transit_aspects=120)
COUNTS = {key: n * 336 for key, n in WIDTH.items()}
TABLES = tuple(WIDTH)
FILES = {'README.md', 'FIELDS.md', 'LICENSE', 'attribution.txt', 'verify.py', 'provenance.json'}
FILES.update(k + ext for k in TABLES for ext in ('.jsonl', '.parquet'))
STEMS, BRANCHES = '甲乙丙丁戊己庚辛壬癸', '子丑寅卯辰巳午未申酉戌亥'
SEATS = BRANCHES[2:] + BRANCHES[:2]
NAMES = '命宮 父母 福德 田宅 官祿 僕役 遷移 疾厄 財帛 子女 夫妻 兄弟'.split()
BODIES = 'Sun Moon Mercury Venus Mars Jupiter Saturn Uranus Neptune Pluto'.split()
ANGLES = dict(conjunction=0, sextile=60, square=90, trine=120, opposition=180)
TARGET = datetime(2025, 8, 9, 12)
MISSING = {'FPX-049-A', 'FPX-049-B', 'FPX-053-A', 'FPX-053-B'}


def require(ok, key):
    if not ok:
        raise ValueError('Check failed at ' + key)


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def compact(obj):
    return json.dumps(obj, ensure_ascii=False, sort_keys=True, allow_nan=False, separators=(',', ':'))


def local(root, name):
    f = root / name
    require(f.is_file() and f.resolve() == f and f.is_relative_to(root) and '..' not in f.parts, name)
    return f.read_bytes()


def manifest(files):
    return ''.join(f'{digest(files[k])}  {k}\n' for k in sorted(FILES)).encode()


def source_check(root, pins):
    require(digest(compact(pins).encode()) == PINS, 'source inventory')
    if root:
        for file, wanted in pins.items():
            require(digest(local(root, file)) == wanted, file)


def pointer(doc, ref):
    require(ref.startswith('/'), 'pointer syntax')
    for token in ref[1:].split('/'):
        key = token.replace('~1', '/').replace('~0', '~')
        if isinstance(doc, list):
            require(key.isdecimal() and str(int(key)) == key and int(key) < len(doc), 'pointer index')
            doc = doc[int(key)]
        else:
            require(key in doc, 'pointer field')
            doc = doc[key]
    return doc


def close(a, b):
    return type(a) in (float, int) and abs(a - b) < 1e-9


def pair(year):
    return STEMS[(year - 4) % 10] + BRANCHES[(year - 4) % 12]


def adjust(x, years=0, months=0):
    y, m = divmod(x.month - 1 + months, 12)
    y += x.year + years
    return x.replace(year=y, month=m+1, day=min(x.day, calendar.monthrange(y, m+1)[1]))


def stamp(x):
    return x.isoformat(' ')


def utc(x, offset):
    return (x - timedelta(minutes=offset)).isoformat() + 'Z'


def shift_month(pillar, step):
    return STEMS[(STEMS.index(pillar[0])+step) % 10] + BRANCHES[(BRANCHES.index(pillar[1])+step) % 12]


def birth_check(e, seconds, stats):
    """Use only the interval endpoints and the published conversion convention."""
    key = e['endpoint_id']
    base = datetime.fromisoformat(e['birth_date'] + 'T' + e['birth_time'] + ':00')
    require(utc(base, e['offset_min']) == e['birth_utc'] and base < TARGET, key)
    if e['zone'] is None:
        require(e['candidate_offsets_min'] is e['fold_occurrence'] is None, key)
    else:
        offsets = e['candidate_offsets_min']
        which = 1 if e['side'] == 'A' else 2
        require(e['topic'] == 'fold' and offsets[0] > offsets[1] and len(offsets) == 2 and
                e['fold_occurrence'] == which and offsets[which-1] == e['offset_min'], key)
        stats['fold_endpoints'] += 1
    pillars = e['pillars'].split()
    require(len(pillars) == 4 and all(len(p) == 2 and p[0] in STEMS and p[1] in BRANCHES for p in pillars), key)
    forward = (STEMS.index(pillars[0][0]) % 2 == 0) == (e['gender'] == 'male')
    direction = 1 if forward else -1
    first = shift_month(pillars[1], direction)
    distinct = set()
    previous, run = None, -1
    missing = key in MISSING
    unavailable_fields = 'jie jie_utc interval_seconds remainder_seconds forward years months days hours onset first_cycle engine_start_age'.split()
    for i, s in enumerate(seconds):
        birth = base + timedelta(seconds=i)
        clock = e['pillar_clock'] if e['solar'] else birth.isoformat()
        require(s['second'] == i and s['local'] == birth.isoformat() and
                s['utc'] == utc(birth, e['offset_min']) and s['pillar_clock'] == clock and
                s['pillars'] == e['pillars'], key + ' civil second')
        if missing:
            require(s['status'] == 'UNAVAILABLE' and s['reason'] == 'PILLAR_TERM_BOUNDARY_MISMATCH'
                    and all(s[k] is None for k in unavailable_fields), key + ' missing receipt')
            stats['unavailable_seconds'] += 1
        else:
            require(s['status'] == 'CALCULATED' and s['reason'] is None and s['forward'] is forward
                    and s['first_cycle'] == first and s['jie'], key + ' receipt')
            end = datetime.strptime(s['jie_utc'], '%Y-%m-%dT%H:%M:%SZ')
            gap = (end - (birth - timedelta(minutes=e['offset_min']))).total_seconds() * direction
            require(gap >= 0 and gap.is_integer() and gap == s['interval_seconds'], key + ' interval')
            h, rem = divmod(int(gap), 30)
            years, h = divmod(h, 8640)
            months, h = divmod(h, 720)
            days, hours = divmod(h, 24)
            require([s[k] for k in ('years','months','days','hours','remainder_seconds')]
                    == [years,months,days,hours,rem], key + ' offset')
            start = adjust(adjust(birth, years), months=months) + timedelta(days=days, hours=hours)
            require(stamp(start) == s['onset'] and start.year - base.year == s['engine_start_age'], key + ' onset')
            distinct.add(s['onset'])
        state = tuple(s[k] for k in ('status','reason','pillars','jie','jie_utc','forward','first_cycle',
                                     'engine_start_age','years','months','days','hours'))
        if state != previous:
            run += 1
        require(s['run_index'] == run, key + ' group')
        previous = state
    require(e['seconds_calculated'] == e['distinct_onsets'] == len(distinct) == (0 if missing else 60)
            and e['runs'] == run+1 and all(e[a] == seconds[0][b] for a, b in (
                ('first_onset','onset'), ('cycle_status','status'), ('cycle_reason','reason'),
                ('pillar_clock','pillar_clock'))), key + ' minute')
    if missing:
        require(all(e[k] is None for k in ('annual_pair','cycle_table','cycle_phase','cycle_index',
                'active_cycle','year_cycle_index','year_label_matches','cycle_basis','branch_ids')), key)
        return
    onset = datetime.fromisoformat(e['first_onset'])
    table = [dict(index=i+1, pair=shift_month(pillars[1], direction*(i+1)),
                  start_year=onset.year+10*i, end_year=onset.year+10*i+9) for i in range(9)]
    require(e['cycle_table'] == table and e['annual_pair'] == pair(TARGET.year), key + ' nine cycles')
    by_year = next((r['index'] for r in table if r['start_year'] <= TARGET.year <= r['end_year']), None)
    current = sum(adjust(onset, i*10) <= TARGET for i in range(9)) or None
    match = None if by_year is current is None else by_year == current
    basis = 'BIRTH' if not current else 'ENGINE_FIRST_ONSET' if current == 1 else 'DERIVED_ANNIVERSARY'
    require(e['cycle_index'] == current and e['year_cycle_index'] == by_year and
            e['year_label_matches'] is match and e['cycle_basis'] == basis and
            e['cycle_phase'] == ('ACTIVE' if current else 'BEFORE_ONSET'), key + ' active cycle')
    stats[e['cycle_phase']] += 1
    stats['year_disagrees'] += match is False
    if not current:
        require(e['active_cycle'] is e['branch_ids'] is None, key)
        return
    require(e['active_cycle'] == table[current-1]['pair'], key)
    roles = dict(zip(('year','month','day','hour'), (p[1] for p in pillars)))
    roles.update(dayun=e['active_cycle'][1], annual=e['annual_pair'][1])
    require(len(set(e['branch_ids'])) == len(e['branch_ids']), key)
    for identity in e['branch_ids']:
        kind, body = identity.split(':', 1)
        require(kind in {'COMBINATION_2','DESTRUCTION','HARM','COMBINATION_HALF','CLASH',
                         'DIRECTIONAL','PUNISHMENT','TRINE'}, key)
        parts = [x.split(':') for x in body.split('|')]
        require(2 <= len(parts) <= 3 and len(set(k for k, _ in parts)) == len(parts) and
                all(roles[k] == value for k, value in parts), key + ' branch roles')


def ziwei_check(e, rows, ref, stats):
    key, z = e['endpoint_id'], e['ziwei']
    seat, body, palaces = z['lifePalaceIndex'], z['bodyPalaceIndex'], z['palaces']
    clock = datetime.fromisoformat(e['ziwei_clock'])
    place = clock.date() + timedelta(days=int(not e['midnight'] and clock.hour == 23))
    require(place.isoformat() == e['placement_date'] and (clock.hour + 1)//2 % 12 == e['hour_index'], key)
    birth_shift = int(e['leap'] and e['lunar_day'] > 15)
    bm, hour = e['lunar_month'] + birth_shift, e['hour_index']
    require((seat,body) == ((bm-1-hour) % 12, (bm-1+hour) % 12), key + ' Life and Body')
    birth = pair(e['lunar_year'])
    age = ref['lunar']['year'] - e['lunar_year'] + 1
    require(age == e['nominal_age'] and len(palaces) == 12, key + ' lunar age')
    first_age = palaces[seat]['decadeAges'][0]
    step = 1 if (e['gender'] == 'male') == (BRANCHES.index(birth[1]) % 2 == 0) else -1
    require(2 <= first_age <= 6, key + ' first decade')
    slots = {}
    for i,p in enumerate(palaces):
        start = first_age + 10 * ((i-seat)*step % 12)
        stem = STEMS[(2*STEMS.index(birth[0])+2+i) % 10]
        require((p['index'],p['name'],p['stem'],p['branch'],p['decadeAges']) ==
                (i,NAMES[(i-seat)%12],stem,SEATS[i],[start,start+9]), key + ' chart')
        for group in ('majorStars','minorStars'):
            for j,s in enumerate(p[group]):
                require(s['name'] not in slots, key + ' unique natal star')
                slots[s['name']] = (i, f'/palaces/{i}/{group}/{j}', s['transformation'])
    require(sum(x[2] is not None for x in slots.values()) == 4, key + ' natal marks')
    child = age < first_age
    if child:
        names = ['命宮','財帛','疾厄','夫妻','福德','官祿']
        decade = (seat + NAMES.index(names[age-1])) % 12
        proof = dict(firstDecadeAge=first_age, nominalAge=age)
        stats['childhood_endpoints'] += 1
    else:
        decade = (seat + step*((age-first_age)//10)) % 12
        proof = dict(range=palaces[decade]['decadeAges'], rangeRef=f'/palaces/{decade}/decadeAges')
        require(pointer(z, proof['rangeRef'])[0] <= age <= proof['range'][1], key)
    first = next(SEATS.index(start) for group,start in [('寅午戌','辰'),('申子辰','戌'),('巳酉丑','未'),('亥卯未','丑')]
                 if birth[1] in group)
    step = 1 if e['gender'] == 'male' else -1
    small = (first + step*(age-1)) % 12
    year = pair(ref['lunar']['year'])
    annual = SEATS.index(year[1])
    leap = int(ref['lunar']['isLeap'] and ref['lunar']['day'] > 15)
    month = ref['lunar']['month'] + leap
    monthly = (annual - bm + hour + month) % 12
    marker = STEMS[(2*STEMS.index(year[0])+1+month) % 10] + SEATS[month-1]
    palace_pair = lambda n: palaces[n]['stem'] + palaces[n]['branch']
    layers = [
        ('natal', seat, birth, dict(lifeRef='/lifePalaceIndex')),
        ('decadal', decade, palace_pair(decade), proof),
        ('age', small, palace_pair(small), dict(birthBranch=birth[1],firstIndex=first,step=step,nominalAge=age,limit=120)),
        ('yearly', annual, year, dict(lunarYear=ref['lunar']['year'])),
        ('monthly', monthly, marker, dict(yearlyIndex=annual,birthMonth=bm,birthHourIndex=hour,
                                         targetMonth=month,birthLeapShift=birth_shift,targetLeapShift=leap)),
    ]
    for i,r in enumerate(rows):
        (name,idx,label,proof), j = layers[i//4], i%4
        state = 'childhood' if child and name == 'decadal' else 'available'
        require((r['layer'],r['state'],r['seat_index'],r['layer_pair'],r['proof_json'],r['nominal_age'],
                 r['target_date']) == (name,state,idx,label,compact(proof),age,TARGET.date().isoformat()), key + ' layer')
        p = pointer(z, r['seat_ref'])
        require(r['seat_ref'] == f'/palaces/{idx}' and p['name'] == r['seat_name'] and
                p['branch'] == r['seat_branch'], key + ' seat')
        star, mark = r['star'], '祿權科忌'[j]
        rule = next(k for k,v in ref['heavenlyStems'].items() if v['stem'] == label[0])
        require(r['rule_ref'] == f'/heavenlyStems/{rule}/mutagen/{j}' and r['mark'] == mark and
                pointer(ref,r['rule_ref']) == r['star_key'] and ref['stars'][r['star_key']] == star,
                key + ' stem table')
        pos, path, natal = slots[star]
        require((pos,path+'/name',path+'/transformation',natal) ==
                (r['star_index'],r['star_ref'],r['natal_mark_ref'],r['natal_mark']), key + ' star pointers')
        require(pointer(z,r['star_ref']) == star and pointer(z,r['natal_mark_ref']) == natal and
                (name != 'natal' or mark == natal) and r['natal_palace'] == palaces[pos]['name'] and
                r['layer_palace'] == NAMES[(pos-idx)%12], key + ' natal and layer marks')


def transit_check(e, rows, ref, stats):
    key, doc = e['endpoint_id'], {'natal':e['natal'], 'transit':ref['transit']}
    require([x['body'] for x in doc['natal']['positions']] == BODIES, key + ' natal order')
    fixed = BODIES + ['Ascendant','Midheaven']
    found, used, last = 0, set(), -1
    for i,r in enumerate(rows):
        a, b = r['transit'], r['natal']
        n = BODIES.index(a)
        m = fixed.index(b)
        pair_key = (a,b)
        require(r['row_index'] == i and pair_key not in used and
                r['target_utc'] == '2025-08-09T04:00:00Z', key + ' cross-chart matrix')
        used.add(pair_key)
        base = f'/transit/positions/{n}'
        natal = f'/natal/positions/{m}/longitude' if m < 10 else '/natal/angles/' + b.lower()
        require(r['refs'] == [base+'/longitude',natal,base+'/speedDegPerDay'], key + ' coordinate refs')
        lon, fixed_lon, speed = (pointer(doc,p) for p in r['refs'])
        motion = doc['transit']['positions'][n]['motion']
        require(0 <= lon < 360 and 0 <= fixed_lon < 360 and
                [lon,fixed_lon,speed,motion] == [r['transit_deg'],r['natal_deg'],r['speed_deg_day'],r['motion']],
                key + ' degrees')
        signed = (lon - fixed_lon + 180) % 360 - 180
        separation = abs(signed)
        angles = sorted(ANGLES, key=lambda a: abs(ANGLES[a] - separation))
        aspect = angles[0]
        angle = ANGLES[aspect]
        err = signed - math.copysign(angle, signed)
        dev = abs(err)
        require(not r['nearest_tie'] and dev < abs(ANGLES[angles[1]] - separation) and
                r['aspect'] == aspect and r['angle_deg'] == angle, key + ' nearest aspect')
        require(close(r['deviation_deg'],dev) and close(r['margin_deg'],6-dev) and close(r['signed_error_deg'],err)
                and close(r['separation_deg'],separation) and r['deviation_deg'] >= last, key + ' angles')
        last = r['deviation_deg']
        require(motion == ('direct' if speed > 0 else 'retrograde') and dev > 0, key + ' fixture motion')
        rate = speed if err > 0 else -speed
        trend = 'closing' if rate < 0 else 'opening'
        phase = ('applying' if rate < 0 else 'separating') if dev <= 6 else None
        require(r['in_orb'] is (dev <= 6) and r['trend'] == trend and r['phase'] == phase and
                close(r['orb_rate_deg_day'],rate), key + ' phase')
        found += int(dev <= 6)
        stats[phase or 'outside'] += 1
    require(found == e['in_orb_count'] and len(used) == 120, key + ' contacts')


def against_source(e, pair_row):
    key, side = e['endpoint_id'], e['side']
    birth = pair_row[side.lower()]
    original = pair_row['left' if side == 'A' else 'right']
    require((pair_row['id'],pair_row['topic'],pair_row['zone']) == (e['pair_id'],e['topic'],e['zone']), key)
    require(birth == dict(date=e['birth_date'],time=e['birth_time'],offset=e['offset_min']/60,gender=e['gender'],
                         longitude=e['longitude'],latitude=e['latitude'],solar=e['solar'],midnight=e['midnight']), key)
    require(original['instant'].replace('.000Z','Z') == e['birth_utc'] and
            original['pillars'] == e['pillars'] and original['baziClock'] == e['pillar_clock'] and
            original['ziweiClock'] == e['ziwei_clock'] and original['ziweiDate'] == e['placement_date'], key)
    z = e['ziwei']
    require(SEATS[z['lifePalaceIndex']] == original['lifeBranch'] and
            SEATS[z['bodyPalaceIndex']] == original['bodyBranch'], key)
    p = e['natal']['positions']
    for name, n in [('sun',p[0]['longitude']),('moon',p[1]['longitude']),*e['natal']['angles'].items()]:
        require(math.floor(n*10000)/10000 == original[name], key + ' published angles')


def groups(files, name, parquet):
    """Stream by endpoint. One record batch need not contain an integer number of groups."""
    if parquet:
        import pyarrow as pa
        import pyarrow.parquet as pq
        chunks = pq.ParquetFile(pa.BufferReader(files[name+'.parquet'])).iter_batches(batch_size=2048, use_threads=False)
        mirror = (r for batch in chunks for r in batch.to_pylist())
    raw = io.BytesIO(files[name+'.jsonl'])
    for _ in range(COUNTS['endpoints']):
        rows = [json.loads(line) for line in itertools.islice(raw, WIDTH[name])]
        require(len(rows) == WIDTH[name], name + ' group size')
        if parquet:
            require(rows == list(itertools.islice(mirror, WIDTH[name])), name + ' Parquet')
        yield rows
    require(not raw.readline() and (not parquet or next(mirror,None) is None), name + ' length')


def example(e, seconds, layers, aspects):
    runs = []
    for _, rows in itertools.groupby(seconds, lambda x: x['run_index']):
        group = list(rows)
        runs.append(dict(from_second=group[0]['second'], through_second=group[-1]['second'],
                         first_onset=group[0]['onset'], last_onset=group[-1]['onset']))
    return dict(endpoint=e['endpoint_id'], target=stamp(TARGET), target_offset_min=480,
                birth_utc=e['birth_utc'], receipt=e['cycle_reason'] or e['cycle_status'],
                second_groups=runs, year_cycle_index=e['year_cycle_index'], cycle_index=e['cycle_index'],
                phase=e['cycle_phase'], layer_seats={r['layer']:r['seat_index'] for r in layers},
                monthly=[{k:r[k] for k in ('star','mark','natal_mark','star_ref','rule_ref')}
                         for r in layers if r['layer']=='monthly'],
                nearest={k:aspects[0][k] for k in ('transit','natal','aspect','deviation_deg','phase')})


def verify(files, root=None, parquet=False, endpoint=None):
    require(set(files) == FILES | {'SHA256SUMS'} and files['SHA256SUMS'] == manifest(files), 'SHA256SUMS')
    meta = json.loads(files['provenance.json'])
    require((meta['name'],meta['version'],meta['timing_tag'],meta['test_rows']) ==
            (NAME,'1.0.0',TAG,COUNTS), 'metadata')
    commit = meta['timing_commit']
    require(commit is None or re.fullmatch('[0-9a-f]{40}',commit), 'source commit')
    require(meta['source_status'] == ('pinned-checkout' if commit else 'local-snapshot'), 'source status')
    require(meta['generator_sha256']['verify.py'] == digest(files['verify.py']), 'verifier checksum')
    source_check(root,meta['source_sha256'])
    ref = meta['reference']
    # Fingerprint the common calendar and lookup values. Round only this cross-platform check.
    fixed = json.loads(compact(ref))
    for r in fixed['transit']['positions']:
        for k in ('longitude','speedDegPerDay'):
            r[k] = round(r[k],7)
    require(digest(compact(fixed).encode()) == '57a2bdfe542b7ccab3c3ea256841bf6e12143d93320fdf478ceafe03afda8477',
            'shared references')
    pairs = [json.loads(line) for line in local(root,'data/pairs.jsonl').splitlines()] if root else []
    tables = {n:groups(files,n,parquet) for n in TABLES}
    stats = Counter()
    utc_set, western_set, topics = set(), set(), Counter()
    selected = None
    for i in range(336):
        side, pair_id = 'AB'[i%2], f'FPX-{i//2+1:03d}'
        key = pair_id+'-'+side
        group = {k:next(v) for k,v in tables.items()}
        for rows in group.values():
            require(all((r['endpoint_id'],r['pair_id'],r['side']) == (key,pair_id,side) for r in rows), key + ' join')
        e = group['endpoints'][0]
        if root:
            against_source(e,pairs[i//2])
        utc_set.add(e['birth_utc'])
        western_set.add((e['birth_utc'],e['longitude'],e['latitude']))
        topics[e['topic']] += 1
        stats['solar_endpoints'] += e['solar']
        birth_check(e,group['birth_seconds'],stats)
        ziwei_check(e,group['ziwei_layers'],ref,stats)
        transit_check(e,group['transit_aspects'],ref,stats)
        if key == endpoint:
            selected = example(e,group['birth_seconds'],group['ziwei_layers'],group['transit_aspects'])
    for it in tables.values():
        require(next(it,None) is None, 'record count')
    require(len(utc_set)==232 and len(western_set)==288 and
            topics == Counter(dict.fromkeys('rollover solar fold hour minutes latitude longitude'.split(),48)), 'cohort')
    require(stats == Counter(fold_endpoints=48,solar_endpoints=24,unavailable_seconds=240,ACTIVE=300,
            BEFORE_ONSET=32,year_disagrees=10,childhood_endpoints=26,applying=5062,separating=4980,outside=30278),
            'outcomes')
    if endpoint is not None:
        require(selected is not None, 'unknown endpoint')
        return selected
    return dict(stats)


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('folder', nargs='?', type=Path, default=Path(__file__).parent)
    p.add_argument('--source', type=Path, help='Also compare a trusted, unpacked calculation checkout')
    p.add_argument('--parquet', action='store_true', help='Compare every Parquet row using installed PyArrow')
    p.add_argument('--endpoint', help='After validation print a compact example, such as FPX-002-A')
    args = p.parse_args()
    files = {n:local(args.folder.resolve(),n) for n in FILES | {'SHA256SUMS'}}
    result = verify(files, args.source and args.source.resolve(), args.parquet, args.endpoint)
    if args.endpoint:
        print(json.dumps(result,indent=2,ensure_ascii=False))
    else:
        print('Verified checksums and JSONL calculations', COUNTS)
        if args.source:
            print('Pinned source files and 336 original endpoints agree.')
        if args.parquet:
            print('Every Parquet row matches the JSONL mirror.')


if __name__ == '__main__':
    main()

