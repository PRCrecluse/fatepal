# SPDX-License-Identifier: MIT
"""Look up one four-pair signature in a local FatePal Pillar Index Parquet file."""
import argparse
from datetime import datetime, timedelta
from pathlib import Path

import pyarrow.parquet as pq

POLICIES = ('solar_23', 'solar_00', 'civil_23', 'civil_00')
CYCLE = ['甲乙丙丁戊己庚辛壬癸'[i % 10] + '子丑寅卯辰巳午未申酉戌亥'[i % 12] for i in range(60)]


def canonical(pillars):
    text = ''.join(c for c in pillars if not c.isspace() and c not in ',，、/·')
    pairs = [text[i:i + 2] for i in range(0, len(text), 2)]
    if len(pairs) != 4 or not all(s in CYCLE for s in pairs):
        raise ValueError('Expected four valid stem-branch pairs in year/month/day/hour order')
    return ' '.join(pairs)


def find(file, policy, pillars):
    if policy not in POLICIES:
        raise ValueError('Unknown policy')
    table = pq.read_table(file, columns=['start', 'stop'], filters=[(policy, '=', canonical(pillars))])
    matches = []
    for row in table.sort_by([('start', 'ascending')]).to_pylist():
        if matches and matches[-1]['stop'] == row['start']:
            matches[-1]['stop'] = row['stop']
        else:
            matches.append(row)
    for row in matches:
        duration = datetime.fromisoformat(row['stop']) - datetime.fromisoformat(row['start'])
        row['minutes'] = duration // timedelta(minutes=1)
    return matches


if __name__ == '__main__':
    import json
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('file', type=Path)
    parser.add_argument('policy', choices=POLICIES)
    parser.add_argument('pillars')
    args = parser.parse_args()
    print(json.dumps(find(args.file, args.policy, args.pillars), indent=2))
