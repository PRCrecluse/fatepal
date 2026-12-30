#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Build the public calendar table deterministically. No remote data or access key needed."""
import argparse
from datetime import datetime, timedelta
from functools import lru_cache
import hashlib
import json
from pathlib import Path
import re
import shutil
from struct import Struct
import subprocess
import sys
from tempfile import TemporaryDirectory
from zipfile import ZIP_STORED, ZipFile, ZipInfo

import pyarrow as pa
import pyarrow.parquet as pq

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
STUDY = ROOT / 'experiments' / 'pillar-index'
NAME = 'fatepal-pillar-index'
PARQUET = 'intervals.parquet'
VERSION = '1.0.0'
TAG = 'pillar-index-v' + VERSION
KIT = 'FatePal-Pillar-Index-' + VERSION + '.zip'
EPOCH = datetime(1900, 1, 1)
RECORD = Struct('<6I')
POLICIES = ('solar_23', 'solar_00', 'civil_23', 'civil_00')
SCHEMA = pa.schema([
    ('start', pa.string()), ('stop', pa.string()), ('minutes', pa.int16()),
    *((p, pa.string()) for p in POLICIES),
])
CYCLE = ['甲乙丙丁戊己庚辛壬癸'[i % 10] + '子丑寅卯辰巳午未申酉戌亥'[i % 12] for i in range(60)]


def check(test, message):
    if not test:
        raise ValueError(message)


def digest(path):
    with path.open('rb') as stream:
        return hashlib.file_digest(stream, 'sha256').hexdigest()


def read(path):
    return path.read_text(encoding='utf-8')


def text(path, body):
    path.write_bytes(body.encode('utf-8'))


def label(t):
    return (EPOCH + timedelta(minutes=t)).isoformat(timespec='minutes')


@lru_cache(maxsize=32768)
def signature(n):
    if n >= 60 ** 4:
        raise ValueError('Unknown pillar code')
    return ' '.join(CYCLE[(n // v) % 60] for v in (216000, 3600, 60, 1))


def export(target, summary, temp):
    binary = temp / 'rows.bin'
    with binary.open('xb') as stream:
        subprocess.run(['node', HERE / 'export.mjs'], stdout=stream, check=True)
    check(binary.stat().st_size == RECORD.size * summary['rows'], 'record count')
    check(digest(binary) == summary['sha256'], 'unexpected stream')
    cursor, prior, current = 0, None, label(0)
    with binary.open('rb') as stream, pq.ParquetWriter(
        target, SCHEMA, version='2.6', compression='zstd', compression_level=8,
        use_dictionary=list(POLICIES), write_page_checksum=True,
    ) as writer:
        while data := stream.read(32768 * RECORD.size):
            columns = [[] for _ in SCHEMA]
            for start, stop, *values in RECORD.iter_unpack(data):
                check(start == cursor and start < stop <= start + 120, 'interval')
                check(prior != values, 'unnecessary cut')
                prior, cursor = values, stop
                columns[0].append(current)
                current = label(stop)
                columns[1].append(current)
                columns[2].append(stop - start)
                for column, code in zip(columns[3:], values, strict=True):
                    column.append(signature(code))
            writer.write_table(pa.Table.from_arrays(columns, schema=SCHEMA))
    check(cursor == summary['scan']['samples'], 'coverage')


def pack(dest, temp, owner=None):
    check(pa.__version__ == '27.0.0', 'Use the version in huggingface/requirements.txt')
    if owner is not None:
        check(bool(re.fullmatch('[A-Za-z0-9][A-Za-z0-9._-]{0,95}', owner)), 'invalid Hub owner')
    folder = dest / NAME
    folder.mkdir(parents=True)
    summary = json.loads(read(STUDY / 'summary.json'))
    check(summary['version'] == VERSION and summary['rows'] == 1866256, 'edition')
    export(folder / PARQUET, summary, temp)
    for name in ('summary.json', 'additional.csv', 'release-digests.json'):
        shutil.copyfile(STUDY / name, folder / name)
    for name in ('FIELDS.md', 'attribution.txt', 'find.py'):
        shutil.copyfile(HERE / name, folder / name)
    shutil.copyfile(ROOT / 'LICENSE', folder / 'CODE-LICENSE.txt')
    location = ('Local file `intervals.parquet`. The queries below also work offline.' if owner is None else
                'Hub ID `' + owner + '/' + NAME + '`. The queries below also work offline.')
    card = read(HERE / 'card.md.in')
    check(card.count('@@LOCATION@@') == 1, 'card')
    text(folder / 'README.md', card.replace('@@LOCATION@@', location))
    source = [ROOT / 'package-lock.json', *[STUDY / f for f in (
        'boundaries.json', 'generate.mjs', 'index.mjs', 'search.mjs', 'verify.mjs',
        'study.mjs', 'published.py', 'roundtrip.mjs', 'additional.csv', 'summary.json', 'release-digests.json',
    )], *[HERE / f for f in ('build.py', 'export.mjs', 'verify.py', 'find.py', 'card.md.in')]]
    meta = {
        'name': NAME, 'version': VERSION, 'tag': TAG,
        'source': 'https://github.com/PRCrecluse/fatepal/tree/' + TAG + '/experiments/pillar-index',
        'inputs': {str(p.relative_to(ROOT).as_posix()): digest(p) for p in source},
        'data_license': 'CC-BY-4.0', 'code_license': 'MIT',
        'engines': {'@openfate/bazi-engine': '2.2.0', '@openfate/true-solar-time': '4.0.2',
                    'lunar-javascript': '1.7.7', 'pyarrow': pa.__version__},
        'examples': summary['rows'], 'split': 'test', 'columns': SCHEMA.names,
        'parquet_bytes': (folder / PARQUET).stat().st_size, 'parquet_sha256': digest(folder / PARQUET),
        'row_stream_sha256': summary['sha256'],
    }
    text(folder / 'provenance.json', json.dumps(meta, ensure_ascii=False, indent=2) + '\n')
    checksums = ''.join(digest(p) + '  ' + p.name + '\n' for p in sorted(folder.iterdir()))
    text(folder / 'SHA256SUMS', checksums)
    with ZipFile(dest / KIT, 'x', compression=ZIP_STORED) as z:
        for file in sorted(folder.iterdir()):
            entry = ZipInfo(NAME + '/' + file.name, date_time=(2026, 12, 1, 0, 0, 0))
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            z.writestr(entry, file.read_bytes())
    return meta


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output', type=Path)
    parser.add_argument('--check', action='store_true', help='Rebuild in a temporary directory and compare')
    parser.add_argument('--owner', help='Set the Hub ID on a dataset card')
    args = parser.parse_args()
    dest = args.output.resolve()
    if not args.check:
        check(not dest.exists(), 'Choose an unused output directory')
        dest.parent.mkdir(exist_ok=True, parents=True)
    with TemporaryDirectory(dir=dest.parent) as work:
        temp = Path(work)
        build = temp / 'out'
        meta = pack(build, temp, args.owner)
        subprocess.run([sys.executable, '-B', HERE / 'verify.py', build], check=True)
        if args.check:
            for path in [build / KIT, *(build / NAME).iterdir()]:
                check(digest(path) == digest(dest / path.relative_to(build)), path.name)
            check({p.name for p in (build / NAME).iterdir()} == {p.name for p in (dest / NAME).iterdir()}, 'file set')
        else:
            build.rename(dest)
    print(json.dumps({k: meta[k] for k in ['examples', 'parquet_bytes', 'parquet_sha256']}))


if __name__ == '__main__':
    main()
