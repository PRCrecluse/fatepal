# SPDX-License-Identifier: MIT
"""Type and round-trip the four test tables. No Hub credentials or uploads."""
import argparse
import csv
import hashlib
import io
import json
from pathlib import Path

import pyarrow as pa
import pyarrow.parquet as pq

ROOT = Path(__file__).resolve().parents[2]
HERE = ROOT / "experiments" / "repeated-time"
DATA = HERE / "data"
COUNTS = {"comparisons": 2640, "windows": 24, "readings": 5280, "reference": 2640}
KEYS = {
    "comparisons": ("id", "time", "profile"),
    "windows": ("id",),
    "readings": ("id", "time", "profile", "side"),
    "reference": ("id", "time", "side"),
}
FLAGS = set("sample pillars life body rising placement angle meridian".split())
DECIMALS = set(("latitude longitude earlier_offset later_offset offset "
                "ascendant midheaven sun_deg asc_deg mc_deg").split())
INTEGERS = set("minutes en_text en_cited en_evidence_only zh_text zh_cited zh_evidence_only".split())
EXTRA = ("summary.json", "source.json", "checks.json", "comparison.csv", "devkit.json", "README.md")


def require(ok, label):
    if not ok:
        raise ValueError(label)


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def converter(name, column):
    if name == "comparisons" and column in FLAGS:
        return {"true": True, "false": False}.__getitem__, pa.bool_()
    if column in DECIMALS:
        return float, pa.float64()
    if column in INTEGERS:
        return int, pa.int32()
    return str, pa.string()


def rows(data, name):
    raw = data.joinpath(name + ".csv").read_text(encoding="utf-8")
    source = csv.DictReader(io.StringIO(raw))
    converters = {col: converter(name, col) for col in source.fieldnames}
    schema = pa.schema([(col, t[1]) for col, t in converters.items()])
    records = [{col: converters[col][0](s) for col, s in row.items()} for row in source]
    require(len(records) == COUNTS[name], name + " row count")
    require(len({tuple(r[k] for k in KEYS[name]) for r in records}) == len(records), name + " keys")
    require(not any(v is None or v == "" for r in records for v in r.values()), name + " missing value")
    if name != "reference":
        encoded = data.joinpath(name + ".jsonl").read_text(encoding="utf-8").splitlines()
        require([json.loads(s) for s in encoded] == records, name + " JSONL differs")
    return schema, records


def encode(data, name):
    schema, records = rows(data, name)
    table = pa.Table.from_pylist(records, schema=schema)
    sink = io.BytesIO()
    pq.write_table(table, sink, version="2.6", compression="zstd", compression_level=9,
                   row_group_size=512, use_dictionary=True, write_statistics=True)
    body = sink.getvalue()
    decoded = pq.read_table(io.BytesIO(body), use_threads=False)
    require(decoded.schema == schema and decoded.to_pylist() == records, name + " Parquet differs")
    return body


def generate(data=DATA):
    require(pa.__version__ == "27.0.0", "Use huggingface/requirements.txt with Python 3.12")
    audit = json.loads(data.joinpath("checks.json").read_bytes())
    for file, expected in audit["table_hashes"].items():
        require(Path(file).name == file and digest((data / file).read_bytes()) == expected, file)
    return {name + ".parquet": encode(data, name) for name in COUNTS}


def verify(folder=DATA):
    sizes = {}
    for name, body in generate(folder).items():
        require((folder / name).read_bytes() == body, name + " has changed")
        sizes[name] = {"bytes": len(body), "sha256": digest(body)}
    return sizes


def collect():
    verify()
    names = (list(EXTRA) + [n + ext for n in COUNTS for ext in (".csv", ".parquet")]
             + [n + ".jsonl" for n in COUNTS if n != "reference"])
    files = {n: (DATA / n).read_bytes() for n in names}
    files["NOTICE.md"] = (HERE / "NOTICE.md").read_bytes()
    files["SHA256SUMS"] = "".join(digest(files[k]) + "  " + k + "\n" for k in sorted(files)).encode()
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--new", type=Path, help="create a fresh directory with the four Parquet files")
    parser.add_argument("--bundle", type=Path, help="create an offline copy of the dataset directory")
    args = parser.parse_args()
    if args.new and args.bundle:
        parser.error("choose one output")
    target = args.new or args.bundle
    if target:
        files = generate() if args.new else collect()
        target.mkdir()
        for name, raw in files.items():
            (target / name).write_bytes(raw)
        print(json.dumps({name: digest(raw) for name, raw in files.items()}, indent=2))
    else:
        print(json.dumps(verify(), indent=2))


if __name__ == "__main__":
    main()
