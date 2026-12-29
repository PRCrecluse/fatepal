#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Rebuild FatePal Timing locally from a pinned, trusted calculation checkout."""
import argparse
import importlib.util
import io
import json
import os
import re
import shutil
import subprocess
from contextlib import ExitStack
from pathlib import Path
from tempfile import TemporaryDirectory, TemporaryFile
from zipfile import ZIP_STORED, ZipFile, ZipInfo

import pyarrow as pa
import pyarrow.parquet as pq

HERE = Path(__file__).resolve().parent
SPEC = importlib.util.spec_from_file_location('_timing_verify', HERE / 'verify.py')
v = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(v)
NAME, COUNTS = v.NAME, v.COUNTS
ARCHIVE = 'FatePal-Timing.zip'
ENV = {'LANG':'C', 'LC_ALL':'C', 'TZ':'UTC'}


def schemas():
    n, b, f, s = pa.int32(), pa.bool_(), pa.float64(), pa.string()
    group = dict(endpoint_id=s, pair_id=s, side=s)
    nums, texts = pa.list_(n), pa.list_(s)
    cycles = pa.list_(pa.struct(dict(index=n, pair=s, start_year=n, end_year=n)))
    stars = pa.list_(pa.struct(dict(name=s, transformation=s)))
    palaces = pa.list_(pa.struct(dict(index=n, name=s, branch=s, stem=s, decadeAges=nums,
                                     majorStars=stars, minorStars=stars)))
    z = pa.struct(dict(lifePalaceIndex=n, bodyPalaceIndex=n, palaces=palaces))
    w = pa.struct(dict(positions=pa.list_(pa.struct(dict(body=s, longitude=f))),
                       angles=pa.struct(dict(ascendant=f, midheaven=f))))
    return {
        'endpoints':pa.schema(dict(**group, topic=s, birth_date=s, birth_time=s, offset_min=n, zone=s,
            gender=s, longitude=f, latitude=f, solar=b, midnight=b, birth_utc=s, fold_occurrence=n,
            candidate_offsets_min=nums, pillar_clock=s, pillars=s, seconds_calculated=n, distinct_onsets=n,
            runs=n, cycle_status=s, cycle_reason=s, first_onset=s, cycle_table=cycles, annual_pair=s,
            cycle_phase=s, cycle_index=n, active_cycle=s, year_cycle_index=n, year_label_matches=b,
            cycle_basis=s, branch_ids=texts, ziwei_clock=s, placement_date=s, lunar_year=n, lunar_month=n,
            lunar_day=n, leap=b, hour_index=n, nominal_age=n, ziwei=z, natal=w, in_orb_count=n)),
        'birth_seconds':pa.schema(dict(**group, second=n, run_index=n, local=s, utc=s, pillar_clock=s,
            pillars=s, status=s, reason=s, jie=s, jie_utc=s, interval_seconds=n, remainder_seconds=n,
            forward=b, years=n, months=n, days=n, hours=n, onset=s, first_cycle=s, engine_start_age=n)),
        'ziwei_layers':pa.schema(dict(**group, target_date=s, nominal_age=n, layer=s, state=s, layer_pair=s,
            seat_index=n, seat_name=s, seat_branch=s, seat_ref=s, proof_json=s, mark=s, star=s, star_key=s,
            star_index=n, natal_palace=s, layer_palace=s, natal_mark=s, star_ref=s, natal_mark_ref=s, rule_ref=s)),
        'transit_aspects':pa.schema(dict(**group, row_index=n, target_utc=s, transit=s, natal=s, aspect=s,
            angle_deg=n, transit_deg=f, natal_deg=f, separation_deg=f, signed_error_deg=f, deviation_deg=f,
            margin_deg=f, in_orb=b, nearest_tie=b, motion=s, speed_deg_day=f, orb_rate_deg_day=f, trend=s,
            phase=s, refs=texts)),
    }


def source_info(root):
    inputs = json.loads(v.local(HERE,'inputs.json'))
    pins, commit = inputs['sha256'], inputs['source_commit']
    v.require(inputs['source_tag'] == v.TAG, 'release tag')
    v.require(commit is None or (isinstance(commit,str) and re.fullmatch('[0-9a-f]{40}',commit)), 'source commit')
    v.source_check(root,pins)
    package = json.loads(v.local(root,'package.json'))
    deps = package['dependencies']
    modules = (root/'node_modules').resolve()
    lock = json.loads(v.local(root,'package-lock.json'))['packages']
    for name, version in deps.items():
        actual = json.loads(v.local(modules,name+'/package.json'))
        v.require(actual['version'] == version == lock['node_modules/'+name]['version'], name)
    return package, pins, commit


def node_cmd(root):
    node = shutil.which('node')
    v.require(node, 'Node.js 26+ is required')
    detail = 'JSON.stringify({v:process.versions,locked:process.allowedNodeEnvironmentFlags.has("--allow-net")})'
    status = json.loads(subprocess.check_output([node,'-p',detail], env=ENV, cwd=root))
    versions = status['v']
    v.require(status['locked'] and int(versions['node'].split('.')[0]) >= 26, 'Node.js network permission controls')
    paths = [root, (root/'node_modules').resolve(), HERE/'export.mjs']
    cmd = [node,'--permission',*('--allow-fs-read='+str(p) for p in paths)]
    return cmd, {k:versions[k] for k in ('node','tz','icu','v8')}


def encode(obj):
    return json.dumps(obj,ensure_ascii=False,allow_nan=False,separators=(',',':')).encode()


def tables(stream, files):
    """Consume one endpoint at a time. A row group covers 48 public endpoints."""
    schema = schemas()
    buffers = {n:io.BytesIO() for n in v.TABLES}
    mirrors = {n:io.BytesIO() for n in v.TABLES}
    pending = {n:[] for n in v.TABLES}
    with ExitStack() as stack:
        writers = {n:stack.enter_context(pq.ParquetWriter(
            buffers[n],schema[n],compression='zstd',compression_level=8,version='2.6')) for n in v.TABLES}
        for i in range(336):
            entry = json.loads(stream.readline())
            v.require(tuple(entry) == v.TABLES, 'table names')
            for name, rows in entry.items():
                v.require(len(rows) == v.WIDTH[name] and all(list(r)==schema[name].names for r in rows),name)
                pending[name].extend(rows)
                for r in rows:
                    mirrors[name].write(encode(r)+b'\n')
                if (i+1) % 48 == 0:
                    table = pa.Table.from_pylist(pending[name],schema=schema[name])
                    table.validate(full=True)
                    writers[name].write_table(table)
                    pending[name].clear()
    for name in v.TABLES:
        files[name+'.jsonl'] = mirrors[name].getvalue()
        files[name+'.parquet'] = buffers[name].getvalue()
    last = json.loads(stream.readline())
    v.require(list(last)==['shared'] and not stream.read(1), 'one shared reference')
    return last['shared']


def card(owner, commit):
    if owner is not None:
        v.require(isinstance(owner,str) and re.fullmatch(r'[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?',owner),
                  'public namespace')
    state = ('[Pinned calculation revision](https://github.com/PRCrecluse/fatepal/tree/'+commit+') · '
             '固定复算版本 · 固定重算版本') if commit else (
             'Local source snapshot for `timing-v1.0.0`. Release commit pending. '
             '本地快照，尚待确认发布提交。 本機快照，發行版本的提交識別碼尚待確認。')
    template = v.local(HERE,'card.md.in').decode()
    v.require(template.count('@@LOCATION@@') == template.count('@@SOURCE@@') == 1, 'card markers')
    location = ('The local example works without a Hub account.' if owner is None else
                'The repository ID for Hub access is `'+owner+'/'+NAME+'`.')
    return template.replace('@@LOCATION@@',location).replace('@@SOURCE@@',state).encode()


def collect(owner=None, root=None):
    """Return a single extra repository in the same byte mapping used by the other Hub packages."""
    root = Path(root or HERE.parents[1]).resolve()
    package, pins, commit = source_info(root)
    files = {'README.md':card(owner,commit)}
    cmd, runtime = node_cmd(root)
    with TemporaryFile('w+b') as stream:
        subprocess.run([*cmd,str(HERE/'export.mjs'),str(root)], check=True, cwd=root,
                       stdout=stream, stdin=subprocess.DEVNULL, env=ENV, timeout=300)
        stream.seek(0)
        reference = tables(stream,files)
    for name in ('verify.py','FIELDS.md'):
        files[name] = v.local(HERE,name)
    files['LICENSE'] = v.local(root,'LICENSE')
    files['attribution.txt'] = (v.local(HERE,'attribution.txt').rstrip()+b'\n\n' +
        v.local(root,'vendor/openfate/ziwei-engine/vendor/iztro/LICENSE'))
    generator = {n:v.digest(v.local(HERE,n)) for n in
                 ('build.py','export.mjs','inputs.json','verify.py','card.md.in','FIELDS.md','attribution.txt')}
    meta = dict(
        name=NAME, version='1.0.0', schema_version='1.0', synthetic=True,
        code_license='MIT', data_license='CC-BY-4.0', source='https://github.com/PRCrecluse/fatepal',
        timing_tag=v.TAG, timing_commit=commit, source_status='pinned-checkout' if commit else 'local-snapshot',
        chart_lab_version=package['version'], chart_pairs_version='1.0.0',
        engines=dict(bazi='2.2.0', ziwei='0.3.0', western='0.3.0', iztro='2.5.8'),
        runtime={**runtime,'pyarrow':pa.__version__}, node_dependencies=package['dependencies'],
        test_rows=COUNTS, reference=reference, source_sha256=pins, generator_sha256=generator)
    files['provenance.json'] = (json.dumps(meta,ensure_ascii=False,indent=2)+'\n').encode()
    files['SHA256SUMS'] = v.manifest(files)
    v.verify(files,root,parquet=True)
    return {NAME:files}


def package(dest, files):
    v.require(not dest.exists() and not dest.is_symlink(), 'choose a new output directory')
    dest.parent.mkdir(exist_ok=True,parents=True)
    with TemporaryDirectory(dir=dest.parent) as tmp:
        stage = Path(tmp)/'stage'
        (stage/NAME).mkdir(parents=True)
        with ZipFile(stage/ARCHIVE,'x',compression=ZIP_STORED) as archive:
            for name,raw in sorted(files.items()):
                (stage/NAME/name).write_bytes(raw)
                info = ZipInfo(NAME+'/'+name,(1980,1,1,0,0,0))
                info.create_system, info.external_attr = 3, 0o100644 << 16
                archive.writestr(info,raw)
        stage.rename(dest)


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--root',type=Path,help='Trusted pinned calculation tree with installed dependencies')
    p.add_argument('--output',type=Path,default=Path('dist/timing-hub'))
    p.add_argument('--owner',help='Optional public Hub namespace for the card')
    p.add_argument('--check',action='store_true',help='Rebuild locally and compare all bytes')
    args=p.parse_args()
    files=collect(args.owner,args.root)[NAME]
    if args.check:
        with TemporaryDirectory() as tmp:
            candidate=Path(tmp)/'candidate'
            package(candidate,files)
            for name in [ARCHIVE,*(NAME+'/'+n for n in files)]:
                v.require(v.local(candidate,name)==v.local(args.output.resolve(),name),name)
    else:
        package(args.output,files)
    print('Verified' if args.check else 'Built and verified',NAME,COUNTS)


if __name__ == '__main__':
    main()

