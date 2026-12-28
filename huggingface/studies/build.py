#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Build the Chart Studies dataset locally from the studies-v1.0.0 sources."""
import argparse
import importlib.util
import json
import re
import shutil
import subprocess
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZIP_STORED, ZipFile, ZipInfo

import pyarrow as pa
import pyarrow.parquet as pq

HERE = Path(__file__).resolve().parent
NAME = 'fatepal-chart-studies'
ARCHIVE = 'FatePal-Chart-Studies.zip'
SPEC = importlib.util.spec_from_file_location('_studies_verify', HERE / 'verify.py')
v = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(v)
COUNTS = v.COUNTS
ENV = {'LANG': 'C', 'LC_ALL': 'C', 'TZ': 'UTC'}


def schemas():
    n, b, f, s = pa.int32(), pa.bool_(), pa.float64(), pa.string()
    texts, numbers = pa.list_(s), pa.list_(n)
    stars = pa.list_(pa.struct(dict(name=s, brightness=s, transformation=s)))
    candidates = pa.list_(pa.struct(dict(
        occurrence=n, offset_seconds=n, utc=s, match=b, clock=s, pillars=s, reason=s)))
    intervals = pa.list_(pa.struct(dict(
        occurrence=n, candidates=n, offset_seconds=n, minutes=n, first_local=s, last_local=s,
        first_utc=s, last_utc=s, first_clock=s, last_clock=s)))
    issues = pa.list_(pa.struct(dict(
        first_local=s, last_local=s, status=s, offsets_seconds=numbers, unsupported_seconds=numbers)))
    return {
        'pillar_reverse': pa.schema(dict(
            id=s, source=s, window_id=s, query_json=s, status=s, error_code=s, cli_exit=n,
            target=s, solar=b, midnight=b, wall_minutes=n, gap_minutes=n, fold_minutes=n,
            instants=n, checked=n, unsupported=n, matching_minutes=n, matching_instants=n,
            probe_status=s, probe_candidates=candidates, segments=intervals, anomalies=issues)),
        'ziwei_borrowing': pa.schema(dict(
            chart_id=s, aliases=texts, chart_sha256=s, palace_index=n, palace=s, native_name=s,
            stem=s, branch=s, is_life=b, is_body=b, empty=b, trines=numbers, opposite=n,
            major_stars=stars, minor_stars=stars, auxiliary_stars=stars, local_change_refs=texts,
            chapter=n, chapter_id=s, rule=s, mode=s, source_index=n, source_pointer=s, source_names=texts)),
        'house_placements': pa.schema(dict(
            chart_id=s, aliases=texts, utc=s, latitude=f, longitude=f, body=s, body_index=n, changed=b,
            asc_deg=f, body_deg=f, whole_house=n, equal_house=n, whole_margin_deg=f, equal_margin_deg=f,
            reference_asc_deg=f, reference_body_deg=f)),
    }


def card(owner=None):
    if owner is not None:
        v.require(re.fullmatch(r'[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?', owner), 'public namespace')
    template = v.local(HERE, 'card.md.in').decode()
    v.require(template.count('@@REPO_ID@@') == 1, 'repository marker')
    return template.replace('@@REPO_ID@@', (owner or 'YOUR_NAMESPACE') + '/' + NAME).encode()


def node_cmd(root):
    node = shutil.which('node')
    v.require(node, 'install Node.js 26 or later')
    raw = subprocess.check_output([node, '-p', 'JSON.stringify(process.versions)'], cwd=root, env=ENV)
    versions = json.loads(raw)
    v.require(int(versions['node'].split('.')[0]) >= 26, 'use Node.js 26+ for the network-denied export')
    paths = [root, (root / 'node_modules').resolve(), HERE / 'export.mjs']
    cmd = [node, '--permission', *('--allow-fs-read=' + str(path) for path in paths)]
    return cmd, {k: versions[k] for k in ('node', 'tz', 'icu', 'v8')}


def collect(owner=None, root=None):
    """Return {repository_name: {relative_filename: bytes}} for the Hub packager."""
    root = Path(root or HERE.parents[1]).resolve()
    files = {'README.md': card(owner)}
    pins = json.loads(v.local(HERE, 'inputs.json'))
    v.source_check(root, pins)
    package = json.loads(v.local(root, 'package.json'))
    modules = (root / 'node_modules').resolve()
    for name, version in package['dependencies'].items():
        found = json.loads(v.local(modules, name + '/package.json'))
        v.require(found['version'] == version, 'locked dependency ' + name)
    cmd, runtime = node_cmd(root)
    data = json.loads(subprocess.check_output(
        [*cmd, str(HERE / 'export.mjs'), str(root)], cwd=root, env=ENV, timeout=180))
    v.require(tuple(data) == v.TABLES, 'configuration order')
    for name, schema in schemas().items():
        rows = data[name]
        v.require(all(list(row) == schema.names for row in rows), name + ' columns')
        table = pa.Table.from_pylist(rows, schema=schema)
        table.validate(full=True)
        buf = pa.BufferOutputStream()
        pq.write_table(table, buf, compression='zstd', compression_level=8, version='2.6')
        files[name + '.parquet'] = buf.getvalue().to_pybytes()
        files[name + '.jsonl'] = b''.join(
            json.dumps(r, ensure_ascii=False, allow_nan=False, separators=(',', ':')).encode() + b'\n'
            for r in rows)
    for name in ('FIELDS.md', 'verify.py', 'attribution.txt'):
        files[name] = v.local(HERE, name)
    # The source checkout and the exported dataset store their receipts in different files.
    src_links = '[Build guide](README.md) · [Pinned source hashes](inputs.json) · [Credit](attribution.txt) · [Card template](card.md.in)'
    output_links = '[Card](README.md) · [Pinned sources](provenance.json) · [Credit](attribution.txt) · [Checksums](SHA256SUMS)'
    guide = files['FIELDS.md'].decode('utf-8')
    v.require(guide.count(src_links) == 1, 'Field guide links')
    files['FIELDS.md'] = guide.replace(src_links, output_links).encode('utf-8')
    files['LICENSE'] = v.local(root, 'LICENSE')
    generator = {n: v.digest(v.local(HERE, n)) for n in (
        'build.py', 'export.mjs', 'inputs.json', 'verify.py', 'card.md.in', 'FIELDS.md', 'attribution.txt')}
    meta = dict(
        name=NAME, schema_version='1.0', synthetic=True, data_license='CC-BY-4.0', code_license='MIT',
        source='https://github.com/PRCrecluse/fatepal', studies_tag='studies-v1.0.0', studies_commit=v.BASE,
        chart_lab_version=package['version'], chart_pairs_version='1.0.0', birth_time_windows_version='1.0.0',
        engines=dict(bazi='2.2.0', ziwei='0.3.0', western='0.3.0', iztro='2.5.8'),
        runtime={**runtime, 'pyarrow': pa.__version__}, node_dependencies=package['dependencies'],
        test_rows=COUNTS, source_sha256=pins, generator_sha256=generator)
    files['provenance.json'] = (json.dumps(meta, indent=2, ensure_ascii=False) + '\n').encode()
    files['SHA256SUMS'] = v.manifest(files)
    v.verify(files, root, parquet=True)
    return {NAME: files}


def package(dest, files):
    v.require(not dest.exists() and not dest.is_symlink(), 'choose a new output directory')
    dest.parent.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=dest.parent) as tmp:
        out = Path(tmp) / 'stage'
        (out / NAME).mkdir(parents=True)
        with ZipFile(out / ARCHIVE, 'x', compression=ZIP_STORED) as archive:
            for name, content in sorted(files.items()):
                (out / NAME / name).write_bytes(content)
                info = ZipInfo(NAME + '/' + name, (1980, 1, 1, 0, 0, 0))
                info.create_system, info.external_attr = 3, 0o100644 << 16
                archive.writestr(info, content)
        out.rename(dest)


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--root', type=Path, help='Local pinned FatePal checkout with node_modules installed')
    p.add_argument('--output', type=Path, default=Path('dist/studies-hub'))
    p.add_argument('--owner', help='Optional public Hub namespace to substitute in the example')
    p.add_argument('--check', action='store_true', help='Rebuild and compare an existing local package')
    args = p.parse_args()
    files = collect(args.owner, args.root)[NAME]
    if args.check:
        with TemporaryDirectory() as tmp:
            candidate = Path(tmp) / 'candidate'
            package(candidate, files)
            for name in [ARCHIVE, *(NAME + '/' + n for n in files)]:
                v.require(v.local(candidate, name) == v.local(args.output.resolve(), name), name)
    else:
        package(args.output, files)
    print('Verified' if args.check else 'Built and verified', NAME, COUNTS)


if __name__ == '__main__':
    main()
