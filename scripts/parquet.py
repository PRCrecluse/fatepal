"""Optional build step for maintainers. From the project root, install pyarrow==27.0.0."""
import argparse
from hashlib import sha256
import json
from pathlib import Path
import pyarrow as pa
import pyarrow.parquet as pq

parser = argparse.ArgumentParser(description="Check every Parquet value against its source JSON line")
parser.add_argument("--write", action="store_true", help="regenerate both files before verifying")
args = parser.parse_args()
for stem, size, digest in [
    ("data/pairs", 168, "a53318b5febfc01f37f97406bf299eb55457762cf7c7b1a2d6975d7fececacb5"),
    ("data/checks/cases", 48, "97b59247c2037ad60b3b13ada74f7dc0099d03fc3446363344241f42212ef920"),
]:
    source = Path(stem + ".jsonl").read_bytes()
    out = Path(stem + ".parquet")
    if sha256(source).hexdigest() != digest:
        raise ValueError(f"Unexpected source revision for {stem}")
    rows = [json.loads(s) for s in source.decode("utf-8").splitlines()]
    if len(rows) != size or len({r["id"] for r in rows}) != size:
        raise ValueError(f"Incorrect row count or duplicate ID for {stem}")
    # Python strings keep the original civil times, ISO offsets, and Unicode separators.
    # JSON readers that infer date types can silently change them.
    if args.write:
        table = pa.Table.from_pylist(rows)
        pq.write_table(table, out, compression="zstd", version="2.6")
    if pq.read_table(out).to_pylist() != rows:
        raise ValueError(f"Parquet values differ from {stem}.jsonl")
    print(stem, size, "rows verified", sha256(out.read_bytes()).hexdigest())
