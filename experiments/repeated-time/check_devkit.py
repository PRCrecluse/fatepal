# SPDX-License-Identifier: MIT
"""Compare the 24 original sample minutes with FatePal DevKit v1.1.0.

Run from any directory. Supply a checkout of its mcp-clocks/data directory.
This checks consistency across two releases that share chart engines.
It is separate from reference.py's independent ephemeris check.
"""
import argparse
import hashlib
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent


def read(path):
    return [json.loads(s) for s in path.read_text(encoding="utf-8").splitlines()]


def same(a, b, key):
    if a != b:
        raise ValueError(f"{key} differs ({a!r} vs {b!r})")


def check(devkit, data):
    windows = {row["id"]: row for row in read(data / "windows.jsonl")}
    same(len(windows), 24, "windows")
    cases = {row["case"]: row["input_id"] for row in read(devkit / "references.jsonl")}
    profiles = ("civil_00", "solar_00")
    settings = {(row["input_id"], row["profile"]): row for row in read(devkit / "settings.jsonl")}
    fields = [
        "date", "time", "latitude", "longitude", "gender", "offset", "utc", "bazi_clock",
        "ziwei_clock", "placement_date", "pillars", "life", "body",
    ]
    pending = {(f"{w}-{side}", p) for w in windows for side in "AB" for p in profiles}
    count = len(pending)
    for reading in read(data / "readings.jsonl"):
        item = windows[reading["id"]]
        if item["sample"] != reading["time"]:
            continue
        case = reading["id"] + "-" + reading["side"]
        profile = reading["profile"]
        pending.remove((case, profile))
        chart = settings[cases[case], profile]
        given = {**item, **reading}
        for field in fields:
            expected = chart["ziwei_date" if field == "placement_date" else field]
            if field == "utc":
                expected = expected.replace(".000Z", "Z")
            same(given[field], expected, (case, profile, field))
    same(pending, set(), "missing")
    return {
        "devkit": "https://github.com/PRCrecluse/fatepal-devkit/tree/v1.1.0/mcp-clocks/data",
        "files_sha256": {
            p.name: hashlib.sha256(p.read_bytes()).hexdigest()
            for p in (devkit / "settings.jsonl", devkit / "references.jsonl",
                      data / "windows.jsonl", data / "readings.jsonl")
        },
        "sample_minutes": len(windows),
        "profiles": list(profiles),
        "rows": count,
        "fields": fields,
        "comparisons": count * len(fields),
        "mismatches": 0,
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("devkit", type=Path)
    parser.add_argument("--data", type=Path, default=HERE / "data")
    args = parser.parse_args()
    print(json.dumps(check(args.devkit, args.data), indent=2))
