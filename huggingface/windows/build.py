#!/usr/bin/env python3
"""Build or check one local FatePal window dataset without touching other bundles."""
import argparse
import csv
import hashlib
import io
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZIP_STORED, ZipFile, ZipInfo

import pyarrow as pa
import pyarrow.parquet as pq

HERE = Path(__file__).resolve().parent
NAME = "fatepal-birth-time-windows"
ARCHIVE = "FatePal-Birth-Time-Windows.zip"
INPUTS = ("summary.json", "changes.jsonl", "observations.csv")
RAW = (*INPUTS, "SHA256SUMS", "check.py")
EXPERIMENT = "experiments/window/"
SOURCES = (
    *(EXPERIMENT + name for name in RAW),
    *(EXPERIMENT + name for name in ("examples.mjs", "scan.mjs", "run.mjs",
                                     "reference/check.py", "reference/calendars.cjs")),
    "src/index.mjs", "src/timing.mjs", "src/engines.mjs", "src/notes.mjs", "src/comparison-details.mjs",
    "package-lock.json", "huggingface/requirements.txt", "verification/requirements.txt", "LICENSE",
)
CATEGORIES = (
    "year", "month", "day", "hour", "ziweiDate", "lifeBranch", "lifeStars", "bodyBranch",
    "ascendantSign", "mcSign", "sunSign", "moonSign",
)
COUNTS = ("row", "occurrence", "candidates", "clockDeltaSeconds", "daySplit", "hourSplit")
ANGLES = ("ascendant", "midheaven", "sun", "moon")
FIELDS = (
    "case", "row", "local", "offset", "utc", "occurrence", "candidates", *CATEGORIES, *ANGLES,
    "baziClock", "ziweiClock", "clockDeltaSeconds", "daySplit", "hourSplit",
    "termDifferences", "instantYear", "instantMonth",
    "onsetStatus", "onsetReason", "cycleStart", "cycleDirection", "firstCycle",
)


def sha(data):
    return hashlib.sha256(data).hexdigest()


def text(data):
    return data.decode("utf-8")


def encoded(obj):
    return (json.dumps(obj, indent=2, ensure_ascii=False, allow_nan=False) + "\n").encode()


def require(ok, message):
    if not ok:
        raise ValueError(message)


def read(root, rel):
    path = root / rel
    require(path.resolve() == path and path.is_file(), "Expected a regular local file at " + rel)
    return path.read_bytes()


def raw_sources(root):
    inputs = {name: read(root, name) for name in SOURCES}
    lines = text(inputs[EXPERIMENT + "SHA256SUMS"]).splitlines()
    expected = {sha(inputs[EXPERIMENT + name]) + "  " + name for name in INPUTS}
    require(len(lines) == len(expected) and set(lines) == expected, "Window source checksums differ")
    return inputs


def schemas(modes):
    """Explicit types keep times as strings, empty lists typed and null chapter fields nullable."""
    s, i, f, b = pa.string(), pa.int64(), pa.float64(), pa.bool_()
    strings = pa.list_(s)
    block = pa.struct({"first": s, "last": s, "minutes": i, "reason": s})
    slot = pa.struct({"local": s, "offset": s, "utc": s, "occurrence": i, "candidates": i})
    by_mode = pa.struct({key: i for key in modes})
    window = pa.schema({
        "id": s, "version": s,
        "input": pa.struct({
            "date": s, "from": s, "to": s, "zone": s, "longitude": f, "latitude": f,
            "gender": s, "solar": b, "midnight": b,
        }),
        "clock": pa.struct({
            "wallMinutes": i, "skipped": i, "repeated": i, "extra": i,
            "gaps": pa.list_(block), "overlaps": pa.list_(block), "unsupported": pa.list_(slot),
        }),
        "stats": pa.struct({
            "observations": i, "quality": s, "canCompare": b, "matchedThroughout": strings,
            "changedRules": strings, "onsetWarnings": i, "boundaryWarnings": i, "clockWarnings": i,
            "termWarnings": i, "stableFields": i, "stableChapters": by_mode,
        }),
        "segments": pa.list_(pa.struct({"first": i, "last": i, "changes": strings})),
        "chapters": pa.list_(pa.struct({"system": s, "id": s, "firstChange": by_mode})),
        "values": pa.struct({key: strings for key in CATEGORIES}),
    })
    observation = pa.schema({k: i if k in COUNTS else f if k in ANGLES else s for k in FIELDS})
    return {"windows": window, "observations": observation}


def records(source):
    summary = json.loads(source[EXPERIMENT + "summary.json"])
    examples = summary["examples"]
    changes = [json.loads(line) for line in source[EXPERIMENT + "changes.jsonl"].splitlines()]
    require(len(examples) == len(changes) == 17, "Expected 17 windows")
    modes = list(next(e["stableChapters"] for e in examples if e["stableChapters"] is not None))
    require(bool(modes) and all(k.isidentifier() for k in modes), "Check chapter comparison modes")
    windows = []
    for n, (case, stats) in enumerate(zip(changes, examples, strict=True), 1):
        cid = f"FPW-{n:03d}"
        require(case["id"] == stats["id"] == cid and case["version"] == summary["version"], cid)
        require(case["input"] == stats["input"] and len(case["segments"]) == stats["segments"], cid)
        require(case["stats"]["stableChapters"] == stats["stableChapters"], cid)
        if stats["stableChapters"] is not None:
            require(set(stats["stableChapters"]) == set(modes), "Inconsistent stable modes in " + cid)
        for chapter in case["chapters"]:
            require(set(chapter["firstChange"]) == set(modes), "Inconsistent chapter modes in " + cid)
        windows.append({**case, "values": stats["values"]})
    reader = csv.DictReader(io.StringIO(text(source[EXPERIMENT + "observations.csv"]), newline=""))
    require(reader.fieldnames == list(FIELDS), "Review the CSV columns before building")
    observations = []
    for row in reader:
        require(len(row) == len(FIELDS) and None not in row.values(), "Malformed observation")
        observations.append({k: int(v) if k in COUNTS else float(v) if k in ANGLES else v
                             for k, v in row.items()})
    require(len(observations) == summary["total"]["observations"] == 1841, "Expected 1,841 rows")
    return summary, modes, {"windows": windows, "observations": observations}


def parquet(schema, data):
    table = pa.Table.from_pylist(data, schema=schema)
    table.validate(full=True)
    require(table.to_pylist() == data, "Arrow conversion changed or omitted a source value")
    sink = io.BytesIO()
    pq.write_table(table, sink, compression="zstd", compression_level=3, row_group_size=2048,
                   version="2.6", write_statistics=True, use_dictionary=True)
    raw = sink.getvalue()
    require(pq.read_table(pa.BufferReader(raw), use_threads=False).to_pylist() == data,
            "A Parquet value differs from the source")
    return raw


def manifest(files):
    return "".join(sha(data) + "  " + name + "\n" for name, data in sorted(files.items())).encode()


def collect(root):
    source = raw_sources(root)
    summary, modes, tables = records(source)
    schema = schemas(modes)
    files = {"raw/" + key: source[EXPERIMENT + key] for key in RAW}
    files.update({key: read(HERE, key) for key in ("verify.py", "attribution.txt")})
    files["LICENSE-MIT"] = source["LICENSE"]
    for name, data in tables.items():
        files[name + ".parquet"] = parquet(schema[name], data)
    for template, dest in [("card.md.in", "README.md"), ("fields.md.in", "FIELDS.md")]:
        rendered = text(read(HERE, template))
        rendered = rendered.replace("@@VERSION@@", summary["version"])
        rendered = rendered.replace("@@MODES@@", ", ".join(chr(96) + k + chr(96) for k in modes))
        require("@@" not in rendered, "Unresolved marker in " + template)
        files[dest] = rendered.encode()
    files["provenance.json"] = encoded({
        "experimentVersion": summary["version"],
        "project": "https://github.com/PRCrecluse/fatepal",
        "parquetWriter": "pyarrow " + pa.__version__,
        "chapterModes": modes,
        "totals": summary["total"],
        "sourceSHA256": {k: sha(v) for k, v in source.items()},
    })
    require(source == raw_sources(root), "Source changed during packaging")
    files["SHA256SUMS"] = manifest(files)
    return files


def package(files):
    buf = io.BytesIO()
    with ZipFile(buf, "w", compression=ZIP_STORED) as z:
        for key, data in sorted(files.items()):
            info = ZipInfo(NAME + "/" + key, (2026, 12, 28, 0, 0, 0))
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            z.writestr(info, data)
    archive = buf.getvalue()
    out = {NAME + "/" + name: data for name, data in files.items()}
    out.update({ARCHIVE: archive, "SHA256SUMS": manifest({ARCHIVE: archive})})
    return out


def compare(target, expected):
    require(target.is_dir() and not target.is_symlink(), "Choose an ordinary output directory")
    expected_dirs = {str(parent) for name in expected for parent in Path(name).parents if str(parent) != "."}
    for path in target.rglob("*"):
        key = path.relative_to(target).as_posix()
        require(not path.is_symlink(), "Symlink in output")
        require(key in (expected_dirs if path.is_dir() else expected), "Unexpected output " + key)
    for key, data in expected.items():
        require(read(target.resolve(), key) == data, "Packaged bytes changed for " + key)


def write(target, files):
    if target.exists() or target.is_symlink():
        raise FileExistsError("Use a new directory or pass --check")
    target.parent.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=target.parent) as tmp:
        staging = Path(tmp) / "stage"
        for key, data in files.items():
            path = staging / key
            path.parent.mkdir(parents=True, exist_ok=True)
            with path.open("xb") as f:
                f.write(data)
        compare(staging, files)
        if target.exists() or target.is_symlink():
            raise FileExistsError("Another build created this destination")
        staging.rename(target)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--root", type=Path, default=Path.cwd(), help="FatePal source checkout")
    cli.add_argument("--output", required=True, type=Path, help="a new bundle directory")
    cli.add_argument("--check", action="store_true", help="compare a previous local bundle")
    args = cli.parse_args()
    files = package(collect(args.root.resolve()))
    if not args.check:
        write(args.output, files)
    compare(args.output, files)
    print("Matched all source files and deterministic archive bytes." if args.check else
          "Built one independent local dataset.")
    print(sha(files[ARCHIVE]), ARCHIVE)


if __name__ == "__main__":
    main()
