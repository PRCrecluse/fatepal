#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Validate the file or the complete distribution. Python 3.11+ and PyArrow only."""
import argparse
import csv
from datetime import datetime, timedelta
from functools import lru_cache
import hashlib
import json
from pathlib import Path
from struct import Struct
from zipfile import ZipFile

import pyarrow as pa
import pyarrow.parquet as pq

NAME = 'fatepal-pillar-index'
KIT = 'FatePal-Pillar-Index-1.0.0.zip'
ROW_SHA = '0b8aa2a45e13aed2423bcf723e007d36e9ca7283bad409b661852b4431bdb11a'
COLS = ['solar_23', 'solar_00', 'civil_23', 'civil_00']
COUNTS = [(515287, 878976), (558202, 952024), (515289, 878977), (558204, 952025)]
FIELDS = ['start', 'stop', 'minutes', *COLS]
FILES = {
    'README.md', 'FIELDS.md', 'CODE-LICENSE.txt', 'attribution.txt', 'find.py',
    'summary.json', 'provenance.json', 'intervals.parquet', 'SHA256SUMS', 'release-digests.json',
    'additional.csv',
}
EPOCH = datetime(1900, 1, 1)
STEP = timedelta(minutes=1)
PAIR = {'甲乙丙丁戊己庚辛壬癸'[i % 10] + '子丑寅卯辰巳午未申酉戌亥'[i % 12]: i for i in range(60)}
BIN = Struct('<6I')


def require(ok, message):
    if not ok:
        raise ValueError(message)


def sha(path):
    with path.open('rb') as stream:
        return hashlib.file_digest(stream, 'sha256').hexdigest()


@lru_cache(maxsize=65536)
def number(s):
    parts = s.split(' ')
    require(len(parts) == 4, 'signature length')
    n = 0
    for pair in parts:
        n = n * 60 + PAIR[pair]
    return n


def verify_table(file):
    content = pq.ParquetFile(file, page_checksum_verification=True)
    require(content.schema_arrow.names == FIELDS, 'columns')
    require(content.metadata.num_rows == 1866256, 'count')
    types = [pa.string(), pa.string(), pa.int16(), *([pa.string()] * 4)]
    require(content.schema_arrow.types == types, 'types')
    stream, n, start = hashlib.sha256(), 0, 0
    expected, previous = '1900-01-01T00:00', None
    seen, windows = [set() for _ in COLS], [0] * 4
    for block in content.iter_batches(batch_size=32768):
        require(all(col.null_count == 0 for col in block.columns), 'null')
        for left, right, width, *values in zip(*(c.to_pylist() for c in block.columns), strict=True):
            require(left == expected and 1 <= width <= 120, 'gap, overlap or empty interval')
            stop = start + width
            require(right == (EPOCH + stop * STEP).isoformat(timespec='minutes'), 'invalid stop')
            codes = tuple(map(number, values))
            require(codes != previous, 'split with no change')
            for i, code in enumerate(codes):
                seen[i].add(code)
                if previous is None or code != previous[i]:
                    windows[i] += 1
            stream.update(BIN.pack(start, stop, *codes))
            n, previous, start, expected = n + 1, codes, stop, right
    require((n, start, expected) == (1866256, 105190560, '2100-01-01T00:00'), 'incomplete')
    require(stream.hexdigest() == ROW_SHA, 'row hash')
    require(list(zip(map(len, seen), windows)) == COUNTS, 'distinct signatures or merged windows')
    return dict(rows=n, minutes=start, sha256=stream.hexdigest())


def verify(path):
    if path.is_file():
        return verify_table(path)
    root = path / NAME if (path / NAME).is_dir() else path
    require({p.name for p in root.iterdir()} == FILES, 'unexpected files')
    require(all(p.is_file() and not p.is_symlink() for p in root.iterdir()), 'expected regular files')
    sums = ''.join(sha(p) + '  ' + p.name + '\n' for p in sorted(root.iterdir()) if p.name != 'SHA256SUMS')
    require((root / 'SHA256SUMS').read_text(encoding='utf-8') == sums, 'file hashes')
    if root != path:
        with ZipFile(path / KIT) as archive:
            require(archive.namelist() == [NAME + '/' + n for n in sorted(FILES)], 'ZIP entries')
            for n in FILES:
                require(archive.read(NAME + '/' + n) == (root / n).read_bytes(), 'ZIP ' + n)
    summary = json.loads((root / 'summary.json').read_bytes())
    meta = json.loads((root / 'provenance.json').read_bytes())
    require(meta['parquet_sha256'] == sha(root / 'intervals.parquet'), 'Parquet file')
    require(meta['row_stream_sha256'] == summary['sha256'] == ROW_SHA, 'row hash')
    require(meta['columns'] == FIELDS and meta['examples'] == summary['rows'] == 1866256, 'metadata')
    require(meta['parquet_bytes'] == (root / 'intervals.parquet').stat().st_size, 'Parquet size')
    require('@@' not in (root / 'README.md').read_text(encoding='utf-8'), 'card marker')
    for key, (distinct, windows) in zip(COLS, COUNTS, strict=True):
        require(summary['policies'][key] == dict(distinct=distinct, windows=windows), key)
    with (root / 'additional.csv').open(encoding='utf8', newline='') as f:
        extra = list(csv.DictReader(f))
    require(len({number(r['pillars']) for r in extra}) == len(extra) == 693, 'additional signatures')
    require(sum(int(r['minutes']) for r in extra) == 26406, 'additional minutes')
    for r in extra:
        span = datetime.fromisoformat(r['stop']) - datetime.fromisoformat(r['start'])
        require(span == int(r['minutes']) * STEP, 'additional interval')
    return verify_table(root / 'intervals.parquet')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('path', type=Path, help='Parquet file, data folder or entire output directory')
    print(json.dumps(verify(parser.parse_args().path)))
