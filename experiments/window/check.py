"""Audit every UTC candidate independently with the Python standard library.
Run using Python 3.10 or later with IANA tzdata installed, without -O.
No JS runtime or network access is used.
"""
from collections import Counter
import csv
import datetime as dt
import hashlib
import json
from pathlib import Path
from zoneinfo import ZoneInfo

if not __debug__:
    raise SystemExit("Please enable assertions by running Python without -O.")

ROOT = Path(__file__).resolve().parent
UTC = dt.timezone.utc
MINUTE = dt.timedelta(minutes=1)
KEYS = (
    'year', 'month', 'day', 'hour', 'ziweiDate', 'lifeBranch', 'lifeStars',
    'bodyBranch', 'ascendantSign', 'mcSign', 'sunSign', 'moonSign',
)


def schedule(data):
    """Check both folds with local → UTC → local, including skipped minutes."""
    date = data['date']
    start, end = [dt.datetime.fromisoformat(date + 'T' + data[k]) for k in ('from', 'to')]
    if end < start:
        end += dt.timedelta(days=1)
    zone = ZoneInfo(data['zone'])
    count = (end - start) // MINUTE + 1
    skipped, repeated = [], []
    times = []
    for i in range(count):
        local = start + MINUTE * i
        instants = {local.replace(tzinfo=zone, fold=fold).astimezone(UTC) for fold in (0, 1)}
        valid = sorted(
            t for t in instants if t.astimezone(zone).replace(tzinfo=None) == local
        )
        if not valid:
            skipped.append(local)
        if len(valid) > 1:
            repeated.append(local)
        for occurrence, t in enumerate(valid, 1):
            offset = t.astimezone(zone).strftime('%z')
            assert len(offset) == 5 and -720 <= (local - t.replace(tzinfo=None)) // MINUTE <= 840
            times.append((t.isoformat().replace('+00:00', 'Z'), local.isoformat(timespec='minutes'),
                          offset[:3] + ':' + offset[3:], occurrence, len(valid)))
    return count, skipped, repeated, sorted(times)


def expand(blocks, reason):
    out = []
    for b in blocks:
        t = dt.datetime.fromisoformat(b['first'])
        assert b['reason'] == reason and b['minutes'] > 0
        out.extend(t + i * MINUTE for i in range(b['minutes']))
        assert out[-1].isoformat(timespec='minutes') == b['last']
    return out


def boundaries(rows):
    spans = []
    for i, row in enumerate(rows):
        prev = rows[i-1] if i else {}
        changes = [k for k in KEYS if i and row[k] != prev[k]]
        same = i and all(row[k] == prev[k] for k in ('offset', 'occurrence', 'candidates'))
        if changes or not same or dt.datetime.fromisoformat(row['local']) - dt.datetime.fromisoformat(prev['local']) != MINUTE:
            spans.append({'first': i, 'last': i, 'changes': changes})
        else:
            spans[-1]['last'] += 1
    return spans


def audit():
    names = set()
    for line in (ROOT / 'SHA256SUMS').read_text().splitlines():
        digest, name = line.split('  ')
        assert name in ('observations.csv', 'summary.json', 'changes.jsonl')
        assert hashlib.sha256((ROOT / name).read_bytes()).hexdigest() == digest
        names.add(name)
    assert len(names) == 3
    with (ROOT / 'observations.csv').open(encoding='utf8', newline='') as f:
        all_rows = list(csv.DictReader(f))
    summary = json.loads((ROOT / 'summary.json').read_bytes())
    checked = [json.loads(v) for v in (ROOT / 'changes.jsonl').read_text(encoding='utf8').splitlines()]
    observed = Counter(examples=len(checked), unsupported=0)
    assert len({s['id'] for s in checked}) == len(checked)
    for doc, item in zip(checked, summary['examples'], strict=True):
        case = item['id']
        assert case == doc['id'] and item['input'] == doc['input']
        clock, stats = doc['clock'], doc['stats']
        count, gaps, folds, schedule_rows = schedule(item['input'])
        rows = [r for r in all_rows if r['case'] == case]
        assert clock['wallMinutes'] == count == item['wallMinutes']
        assert clock['skipped'] == len(gaps) == item['skipped']
        assert clock['repeated'] == len(folds) == item['repeated']
        assert expand(clock['gaps'], 'gap') == gaps and expand(clock['overlaps'], 'fold') == folds
        assert not clock['unsupported']
        assert len(rows) == stats['observations'] == len(schedule_rows) == item['observations']
        for i, row in enumerate(rows):
            assert i == int(row['row'])
            actual = (row['utc'], row['local'], row['offset'], int(row['occurrence']), int(row['candidates']))
            assert schedule_rows[i] == actual, (case, i, schedule_rows[i], actual)
            assert int(row['clockDeltaSeconds']) == (
                dt.datetime.fromisoformat(row['ziweiClock']) - dt.datetime.fromisoformat(row['baziClock'])
            ).total_seconds(), (case, i)
            early = dt.timedelta(hours=int(not item['input']['midnight']))
            a,b = (dt.datetime.fromisoformat(row[k]) for k in ('baziClock','ziweiClock'))
            assert bool(int(row['daySplit'])) == ((a+early).date() != (b+early).date())
            assert bool(int(row['hourSplit'])) == (((a.hour+1)//2)%12 != ((b.hour+1)//2)%12)
            changed = [k for k in ('year', 'month') if row[k] != row['instant'+k.title()]]
            assert '+'.join(changed) == row['termDifferences']
        spans = boundaries(rows)
        assert spans == doc['segments'] and len(spans) == item['segments']
        values = {k: list(dict.fromkeys(r[k] for r in rows)) for k in KEYS}
        assert item['values'] == values
        stable = sum(len(v) == 1 for v in values.values()) if len(rows) > 1 else None
        assert stats['stableFields'] == stable == item['stableFields']
        assert len(doc['chapters']) == (39 if rows else 0)
        if len(rows) > 1:
            for mode in ['english', 'reading', 'evidence', 'englishEvidence']:
                indexes = [c['firstChange'][mode] for c in doc['chapters']]
                assert all(x is None or 0 < x < len(rows) for x in indexes)
                assert indexes.count(None) == stats['stableChapters'][mode] == item['stableChapters'][mode]
        observed.update(labels=count, skipped=len(gaps), repeated=len(folds), observations=len(rows),
                        segments=len(spans), clockWarnings=sum(int(r['clockDeltaSeconds']) != 0 for r in rows),
                        boundaryWarnings=sum(bool(int(r['daySplit']) or int(r['hourSplit'])) for r in rows),
                        termWarnings=sum(bool(r['termDifferences']) for r in rows))
    assert dict(observed) == summary['total']
    assert len(all_rows) == observed['observations']
    print('Local/UTC round trips, adjacent intervals and field counts verified.', dict(observed))


if __name__ == '__main__':
    audit()
