# SPDX-License-Identifier: MIT
"""Build four offline Datasets configurations with Node.js and PyArrow 27."""
import argparse
import csv
from datetime import datetime, timedelta
from decimal import Decimal
import hashlib
import io
import json
from pathlib import Path
import subprocess

import pyarrow as pa
import pyarrow.parquet as pq

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
STUDY = ROOT / "experiments" / "solar-months"
PRIOR = ROOT / "experiments" / "repeated-time" / "data"
STORE = STUDY / "data"
COUNTS = {"boundaries": 2377, "seconds": 58920, "pillar_pairs": 3600, "clock_replay": 5280}
KEYS = {
    "boundaries": ("solar_year", "month_number"),
    "seconds": ("utc",),
    "pillar_pairs": ("day_pillar", "month_pillar"),
    "clock_replay": ("case_id", "local_minute", "occurrence", "profile"),
}
SOURCE = ("boundaries.csv", "skyfield.csv", "minute-changes.csv", "recheck.csv",
          "audit.json", "summary.json", "observatory.json", "recheck.json",
          "NOTICE.md", "CITATION.cff")
INTEGER = set("solar_year month_number longitude_deg sky_minus_table_cs second "
              "table_delta_s sky_delta_cs reading_row reference_row offset_s".split())
BOOLEAN = set("label_changes rounded_changes terminal month_changed same_polarity".split())
ARRAY = {"hidden_stems", "hidden_roles", "branch_tests"}


def require(ok, message):
    if not ok:
        raise ValueError(message)


def digest(data):
    return hashlib.sha256(data).hexdigest()


def read(file):
    with file.open(encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))


def edge_rows():
    for i, raw in enumerate(read(STUDY / "boundaries.csv")):
        a, b = raw["start_utc"], raw["skyfield_utc"]
        diff = raw.pop("skyfield_minus_table_s")
        for k in INTEGER & raw.keys():
            raw[k] = int(raw[k])
        sky = datetime.fromisoformat(b) if b else None
        at = datetime.fromisoformat(a)
        label = rounded = delta = None
        if sky:
            lo, hi = sorted((at, sky))
            first = lo.replace(second=0, microsecond=0)
            if first < lo:
                first += timedelta(minutes=1)
            label = first < hi
            rounded = ((lo + timedelta(seconds=30)).replace(second=0, microsecond=0)
                       != (hi + timedelta(seconds=30)).replace(second=0, microsecond=0))
            delta = int(Decimal(diff) * 100)
            require(at + timedelta(milliseconds=delta * 10) == sky, "source precision")
        raw["skyfield_utc"] = b or None
        yield dict(**raw, sky_minus_table_cs=delta, label_changes=label,
                   rounded_changes=rounded, terminal=i == COUNTS["boundaries"] - 1)


def replay_rows():
    info = json.loads((STUDY / "recheck.json").read_bytes())
    for name, expected in info["inputs"].items():
        require(Path(name).name == name and digest((PRIOR / name).read_bytes()) == expected, name)
    archived = read(PRIOR / "readings.csv")
    for i, raw in enumerate(read(STUDY / "recheck.csv")):
        for k in INTEGER & raw.keys():
            raw[k] = int(raw[k])
        raw["month_changed"] = {"true": True, "false": False}[raw["month_changed"]]
        original = archived[i]
        require(raw["reading_row"] == i + 1 and raw["utc"] == original["utc"], "replay join")
        yield {**raw, "local_date": original["date"], "time_zone": original["zone"],
               "offset_s": int(Decimal(original["offset"]) * 3600)}


def rows(name, node="node"):
    if name == "boundaries":
        data = list(edge_rows())
    elif name == "clock_replay":
        data = list(replay_rows())
    else:
        require(name in ("pillar_pairs", "seconds"), "unknown table")
        proc = subprocess.run([node, str(HERE / "sample.mjs"), name], cwd=ROOT,
                              check=True, stdout=subprocess.PIPE)
        data = [json.loads(line) for line in proc.stdout.splitlines()]
    require(len(data) == COUNTS[name], "row count " + name)
    require(len({tuple(v[q] for q in KEYS[name]) for v in data}) == len(data), "duplicate key")
    require(all(v.keys() == data[0].keys() for v in data), "columns " + name)
    def dtype(k):
        if k in INTEGER:
            return pa.int32()
        if k in BOOLEAN:
            return pa.bool_()
        if k in ARRAY:
            return pa.list_(pa.string())
        return pa.string()
    return pa.schema([(k, dtype(k)) for k in data[0]]), data


def encode(schema, records):
    table = pa.Table.from_pylist(records, schema=schema)
    output = io.BytesIO()
    pq.write_table(table, output, compression="zstd", compression_level=9, version="2.6",
                   row_group_size=2048, use_dictionary=True, write_statistics=True)
    result = output.getvalue()
    back = pq.read_table(io.BytesIO(result), use_threads=False)
    require(back.schema.equals(schema) and back.to_pylist() == records, "Parquet round trip")
    return result


def generate(node="node"):
    require(pa.__version__ == "27.0.0", "Use huggingface/requirements.txt with Python 3.12")
    return {k + ".parquet": encode(*rows(k, node)) for k in COUNTS}


def verify(node="node"):
    parts = generate(node)
    for name, raw in parts.items():
        require(raw == (STORE / name).read_bytes(), "changed " + name)
    return parts


def collect(node="node"):
    parts = verify(node)
    parts.update({n: (STUDY / n).read_bytes() for n in SOURCE})
    parts["README.md"] = (STORE / "README.md").read_bytes()
    parts["SHA256SUMS"] = "".join(digest(v) + "  " + n + "\n"
                                   for n, v in sorted(parts.items())).encode()
    return parts


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--node", default="node")
    out = parser.add_mutually_exclusive_group()
    out.add_argument("--new", type=Path, help="write the four Parquet tables to a new folder")
    out.add_argument("--bundle", type=Path, help="create a complete local dataset")
    args = parser.parse_args()
    dest = args.new or args.bundle
    if dest:
        files = generate(args.node) if args.new else collect(args.node)
        dest.mkdir()
        for name, raw in files.items():
            (dest / name).write_bytes(raw)
    else:
        files = verify(args.node)
    print(json.dumps({k: {"sha256": digest(v), "bytes": len(v)}
                      for k, v in sorted(files.items())}, indent=2))


if __name__ == "__main__":
    main()
