# SPDX-License-Identifier: MIT
"""Join the 225 reading checks to the public Birth Time Windows tables, locally."""
from collections import Counter
import argparse
import csv
import json
import os
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory

os.environ.update(HF_HUB_OFFLINE='1', HF_DATASETS_OFFLINE='1',
                  HF_HUB_DISABLE_TELEMETRY='1', HF_HUB_DISABLE_IMPLICIT_TOKEN='1',
                  HF_HUB_DISABLE_PROGRESS_BARS='1')
from datasets import load_dataset
import pyarrow.parquet as pq

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
COLUMNS = ['case', 'row', 'local', 'offset', 'utc', 'occurrence', 'candidates',
           'year', 'month', 'day', 'hour', 'ziweiDate', 'baziClock', 'ziweiClock', 'midheaven']


def require(test, problem):
    if not test:
        raise ValueError(problem)


def check_index(file, queries):
    policies = ('civil_00', 'civil_23', 'solar_00', 'solar_23')
    queries.sort()
    i = 0
    source = pq.ParquetFile(file)
    require(source.metadata.num_rows == 1866256, 'Check the Pillar Index version.')
    for batch in source.iter_batches(columns=['start', 'stop', *policies], batch_size=8192):
        if i == len(queries):
            break
        if batch.column(1)[-1].as_py() <= queries[i][0]:
            continue
        for interval in batch.to_pylist():
            while i < len(queries) and queries[i][0] < interval['stop']:
                wall, policy, text = queries[i]
                require(wall >= interval['start'] and interval[policy] == text,
                        'Check the clock policy for ' + wall)
                i += 1
    require(i == len(queries), 'Missing index intervals.')
    return i


def check(windows, index):
    with TemporaryDirectory(prefix='fatepal-window-') as cache:
        def rows(name):
            return list(load_dataset('parquet', data_files={'test': str(windows / (name + '.parquet'))},
                                     split='test', cache_dir=cache, token=False))
        descriptions, minutes = rows('windows'), rows('observations')
    require(len(descriptions) == 17 and len(minutes) == 1841, 'Check both Birth Time Windows configurations.')
    inputs = {r['id']: r['input'] for r in descriptions}
    fixtures = json.loads((HERE.parent / 'window/summary.json').read_text(encoding='utf-8'))
    require(inputs == {r['id']: r['input'] for r in fixtures['examples']}, 'Inputs changed.')
    run = subprocess.run(['node', 'experiments/time-report/evaluate.mjs', '--observations'],
                         cwd=ROOT, check=True, stdout=subprocess.PIPE, text=True, encoding='utf-8')
    samples = [json.loads(line) for line in run.stdout.splitlines()]
    by_id = {}
    queries = []
    require(len(samples) == len(minutes), 'Minute count changed.')
    for row in minutes:
        key = (row['case'], row['row'])
        require(key not in by_id, 'Repeated minute key.')
        by_id[key] = row
    seen = set()
    for observation in samples:
        ident, row = observation[:2]
        key = (ident, row)
        reference = by_id[key]
        require(key not in seen and observation == [reference[k] for k in COLUMNS],
                'Original minute differs at ' + ident + ' row ' + str(row))
        seen.add(key)
        cfg = inputs[ident]
        if cfg['longitude'] == 120 and reference['offset'] == '+08:00':
            policy = ('solar' if cfg['solar'] else 'civil') + ('_00' if cfg['midnight'] else '_23')
            queries.append((reference['local'], policy, ' '.join(observation[7:11])))
    counts = Counter()
    with (HERE / 'decisions.csv').open(encoding='utf-8', newline='') as stream:
        for decision in csv.DictReader(stream):
            counts[decision['status']] += 1
            for col in ['first_other_text', 'first_other_basis']:
                v = decision[col]
                if v:
                    require((decision['case'], int(v)) in by_id, 'Missing witness.')
    require(counts == {'stable': 84, 'sources': 26, 'conditional': 115}, 'Decision totals changed.')
    return dict(windows=len(inputs), observations=len(by_id), checkedCells=len(by_id) * len(COLUMNS),
                decisions=counts, eligibleForIndex=len(queries),
                checkedIndex=check_index(index, queries) if index else None)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--windows', type=Path, default=HERE.parent / 'window/parquet',
                        help='Folder containing windows.parquet and observations.parquet')
    parser.add_argument('--index', type=Path, help='Optional local intervals.parquet from FatePal Pillar Index')
    args = parser.parse_args()
    print(json.dumps(check(args.windows.resolve(), args.index), sort_keys=True))
