#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Verify the 127 public files. This optional step needs no API key or local service."""
import argparse
import gzip
import hashlib
import io
import json
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.request import urlopen

HERE = Path(__file__).parent
BASE = 'https://github.com/openfate-ai/bazi-engine/releases/download/corpus-v2.1.0/'


def require(ok, message):
    if not ok:
        raise ValueError(message)


def verify(local=None):
    spec = json.loads((HERE / 'release-digests.json').read_text(encoding='utf8'))
    checked = total = 0
    for year, info in spec['years'].items():
        name = year + '.jsonl.gz'
        if local is None:
            with urlopen(BASE + name, timeout=150) as stream:
                data = stream.read(info['bytes'] + 1)
        else:
            data = (local / name).read_bytes()
        require(len(data) == info['bytes'], name + ' length')
        require(hashlib.sha256(data).hexdigest() == info['asset'], name + ' SHA-256')
        clock = datetime(int(year), 1, 1, 0, 30, tzinfo=timezone(timedelta(hours=8)))
        keys, n = hashlib.sha256(), 0
        with gzip.GzipFile(fileobj=io.BytesIO(data)) as stream:
            for line in stream:
                row = json.loads(line)
                gender = 'male' if n % 2 else 'female'
                expected = (clock + timedelta(hours=2 * (n // 2))).isoformat() + '/' + gender
                require(expected == row['id'], name + ' unexpected schedule')
                text = '\t'.join(row[k] for k in ('id', 'fourPillars', 'trueSolarDateTime'))
                keys.update((text + '\n').encode('utf8'))
                n += 1
        require(n == info['rows'] and keys.hexdigest() == info['keys'], name + ' selected fields')
        checked += n
        total += len(data)
        print(year, n, flush=True)
    require(checked == 1112328 and total == spec['bytes'], 'incomplete corpus')
    print('Checked', checked, 'rows in', len(spec['years']), 'files')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument('--files', type=Path, help='Directory containing yearly .jsonl.gz files')
    mode.add_argument('--fetch', action='store_true', help='Stream 588,120,978 bytes from GitHub')
    verify(parser.parse_args().files)
