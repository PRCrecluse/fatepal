# SPDX-License-Identifier: MIT
"""Compare the 33 synthetic schedules with Python zoneinfo. Run from a trusted checkout."""
from collections import Counter
from datetime import datetime, timedelta, timezone
import json
from pathlib import Path
import subprocess
from zoneinfo import ZoneInfo

HERE = Path(__file__).resolve().parent
UTC = timezone.utc
PROGRAM = """
import { cases } from './cases.mjs'
import { timeline } from '../window/scan.mjs'
for (const { id, input } of cases) {
  const settings = { from: '00:00', to: '23:59', ...input }
  console.log(JSON.stringify({ id, settings, ...timeline(settings) }))
}
"""


def wall_clock(settings):
    zone = (ZoneInfo(settings['zone']) if 'zone' in settings else
            timezone(timedelta(hours=settings['offset'])))
    start = datetime.fromisoformat(settings['date'] + 'T' + settings['from'])
    end = datetime.fromisoformat(settings['date'] + 'T' + settings['to'])
    if end < start:
        end += timedelta(days=1)
    labels = (end - start) // timedelta(minutes=1) + 1
    candidates = []
    for step in range(labels):
        label = start + timedelta(minutes=step)
        for fold in (0, 1):
            time = label.replace(tzinfo=zone, fold=fold)
            instant = time.astimezone(UTC)
            back = instant.astimezone(zone)
            # The second occurrence is valid only in a fold. Neither round-trips in a gap.
            if back.fold != fold or back.replace(tzinfo=None) != label:
                continue
            seconds = int(time.utcoffset().total_seconds())
            supported = seconds % 60 == 0 and -43200 <= seconds <= 50400
            candidates.append((instant.strftime('%Y-%m-%dT%H:%M:%SZ'),
                               label.isoformat(timespec='minutes'), seconds, fold + 1, supported))
    return labels, sorted(candidates)


def actual(row, supported):
    offset = row['offset']
    hour, minute, second, *_ = [int(k) for k in offset[1:].split(':')] + [0]
    seconds = (hour * 3600 + minute * 60 + second) * (-1 if offset[0] == '-' else 1)
    return row['utc'], row['local'], seconds, row['occurrence'], supported


def verify(case):
    labels, expected = wall_clock(case['settings'])
    counts = Counter(row[1] for row in expected)
    rows = [actual(x, True) for x in case['schedule']]
    extra = [actual(x, False) for x in case['unsupported']]
    totals = dict(wallMinutes=labels, skipped=labels - len(counts),
                  repeated=sum(n > 1 for n in counts.values()), extra=len(expected) - len(counts))
    if (sorted(rows + extra) != expected or rows != sorted(rows) or
            any(case[k] != v for k, v in totals.items()) or
            any(counts[x['local']] != x['candidates'] for x in case['schedule'] + case['unsupported'])):
        raise ValueError('Schedule differs for ' + case['id'] + '. Compare the runtime time-zone data.')
    return dict(**totals, instants=len(expected), unsupported=len(extra), calculated=len(rows))


if __name__ == '__main__':
    output = subprocess.check_output(['node', '--input-type=module', '-e', PROGRAM], cwd=HERE)
    results = {}
    for line in output.splitlines():
        case = json.loads(line)
        if case['id'] in results:
            raise ValueError('Duplicate fixture.')
        results[case['id']] = verify(case)
    if len(results) != 33:
        raise ValueError('Expected the full set of 33 fixtures.')
    totals = sum((Counter(v) for v in results.values()), Counter())
    print(json.dumps(dict(totals=totals, cases=results), indent=2))
