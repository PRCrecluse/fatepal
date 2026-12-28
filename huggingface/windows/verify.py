#!/usr/bin/env python3
"""Check the complete local dataset with Hugging Face Datasets in offline mode."""
import argparse
import csv
import hashlib
import json
import os
import sys
from collections import Counter, defaultdict
from datetime import datetime, timedelta, timezone
from pathlib import Path
from tempfile import TemporaryDirectory

NAMES = ("windows", "observations")
DATA = {"raw/observations.csv", "raw/summary.json", "raw/changes.jsonl"}
FILES = DATA | {
    "raw/check.py", "raw/SHA256SUMS", "README.md", "FIELDS.md", "attribution.txt",
    "LICENSE-MIT", "provenance.json", "verify.py", "windows.parquet", "observations.parquet",
}
INTEGERS = {"row", "occurrence", "candidates", "daySplit", "hourSplit", "clockDeltaSeconds"}
DEGREES = {"ascendant", "midheaven", "sun", "moon"}
CYCLES = ["onsetStatus", "onsetReason", "cycleStart", "cycleDirection", "firstCycle"]


def ensure(ok, message):
    if not ok:
        raise ValueError(message)


def strict(expected, actual, location):
    """Reject dropped keys, reordered items, changed types and null substitutions."""
    ensure(type(actual) is type(expected), "Type changed at " + location)
    if isinstance(expected, dict):
        ensure(expected.keys() == actual.keys(), "Keys changed at " + location)
        for k, v in expected.items():
            strict(v, actual[k], location + "." + k)
    elif isinstance(expected, list):
        ensure(len(expected) == len(actual), "Length changed at " + location)
        for i, v in enumerate(expected):
            strict(v, actual[i], location + "[" + str(i) + "]")
    else:
        ensure(expected == actual, "Value changed at " + location)


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def integrity(root):
    ensure(root.is_dir() and not root.is_symlink(), "Expected a local dataset directory")
    entries = set()
    for file in root.rglob("*"):
        rel = file.relative_to(root).as_posix()
        ensure(not file.is_symlink(), "Symlink in package")
        if file.is_dir():
            ensure(rel == "raw", "Unexpected subdirectory")
        else:
            entries.add(rel)
    ensure(entries == FILES | {"SHA256SUMS"}, "Unexpected file list")
    for folder, targets in [(root, FILES), (root / "raw", {Path(k).name for k in DATA})]:
        manifest = (folder / "SHA256SUMS").read_text(encoding="utf-8").splitlines()
        expected = {digest(folder / key) + "  " + key for key in targets}
        ensure(len(manifest) == len(targets) and set(manifest) == expected, "Checksum mismatch")
    provenance = json.loads((root / "provenance.json").read_bytes())
    for file in (root / "raw").iterdir():
        key = "experiments/window/" + file.name
        ensure(digest(file) == provenance["sourceSHA256"][key], "Provenance mismatch for " + key)
    ensure(digest(root / "LICENSE-MIT") == provenance["sourceSHA256"]["LICENSE"], "License differs")
    return provenance


def forbid_network(event, args):
    if event in {"socket.connect", "socket.getaddrinfo", "socket.sendto", "socket.gethostbyname"}:
        raise RuntimeError("Network access disabled for the local verifier")


def load_local(root, tmp):
    # All Hub state is isolated from account settings and previously cached data.
    base = Path(tmp)
    os.environ.update({
        "HF_HOME": tmp, "HF_HUB_CACHE": str(base / "hub"), "HF_DATASETS_CACHE": str(base / "datasets"),
        "HF_MODULES_CACHE": str(base / "modules"), "HF_TOKEN_PATH": str(base / "unused"),
        "HF_HUB_OFFLINE": "1", "HF_DATASETS_OFFLINE": "1", "HF_HUB_DISABLE_TELEMETRY": "1",
        "HF_HUB_DISABLE_IMPLICIT_TOKEN": "1", "HF_HUB_DISABLE_XET": "1",
        "HF_TOKEN": "", "HUGGING_FACE_HUB_TOKEN": "", "DO_NOT_TRACK": "1",
    })
    sys.addaudithook(forbid_network)
    from datasets import disable_progress_bars, get_dataset_config_names, load_dataset
    from huggingface_hub import DatasetCard

    disable_progress_bars()
    card = DatasetCard((root / "README.md").read_text(encoding="utf-8")).data
    ensure(card.license == "cc-by-4.0" and set(card.language) == {"en", "zh"}, "Card metadata")
    ensure([c["config_name"] for c in card.configs] == list(NAMES), "Unexpected card configs")
    ensure([c["config_name"] for c in card.configs if c.get("default")] == ["windows"], "Default config")
    path = str(root.resolve())
    actual = get_dataset_config_names(path, token=False)
    ensure(len(actual) == len(NAMES) and set(actual) == set(NAMES), "Check configuration discovery")
    tables = {}
    for cfg in card.configs:
        key = cfg["config_name"]
        files = [{"split": "test", "path": key + ".parquet"}]
        strict(files, cfg["data_files"], key + " card files")
        dataset = load_dataset(path, name=key, cache_dir=tmp, token=False)
        ensure(list(dataset) == ["test"], "Only the test split is expected")
        tables[key] = list(dataset["test"])
    return tables


def check_minutes(root, rows):
    by_case = defaultdict(list)
    utc = Counter()
    with (root / "raw" / "observations.csv").open(encoding="utf-8", newline="") as stream:
        reader = csv.DictReader(stream)
        headers = reader.fieldnames
        ensure(len(headers) == 36 and headers[-5:] == CYCLES, "Review observation schema")
        for n, (original, loaded) in enumerate(zip(reader, rows, strict=True)):
            ensure(list(loaded) == headers, "Header order or fields differ")
            for field in headers:
                value = loaded[field]
                expected_type = int if field in INTEGERS else float if field in DEGREES else str
                location = f"observations[{n}].{field}"
                ensure(type(value) is expected_type, "Incorrect type at " + location)
                # Recreate the CSV cell including an empty string or a signed UTC offset.
                cell = format(value, ".4f").rstrip("0").rstrip(".") if field in DEGREES else str(value)
                ensure(cell == original[field], "CSV value differs at " + location)
                if field in DEGREES:
                    ensure(value == float(original[field]), "Extra precision at " + location)
            if loaded["onsetStatus"] == "CALCULATED":
                ensure(loaded["onsetReason"] == "" and all(loaded[k] for k in CYCLES[2:]), "Missing onset")
                ensure(loaded["cycleDirection"] in {"forward", "reverse"}, "Unknown cycle direction")
            else:
                ensure(loaded["onsetStatus"] == "UNAVAILABLE" and
                       loaded["onsetReason"] == "PILLAR_TERM_BOUNDARY_MISMATCH" and
                       loaded["termDifferences"] == "month" and
                       all(loaded[k] == "" for k in CYCLES[2:]), "Unavailable onset must stay blank")
            group = by_case[loaded["case"]]
            ensure(loaded["row"] == len(group), "Nonconsecutive row key")
            instant = datetime.fromisoformat(loaded["local"] + ":00" + loaded["offset"]).astimezone(timezone.utc)
            ensure(instant == datetime.fromisoformat(loaded["utc"]), "Instant differs from civil label")
            ensure(not group or group[-1]["utc"] < loaded["utc"], "Observations out of UTC order")
            group.append(loaded)
            utc[loaded["utc"]] += 1
    ensure(len(rows) == 1841 and len(utc) == 1716, "Unexpected UTC sample size")
    ensure(sum(v > 1 for v in utc.values()) == 90, "Shared-instant count changed")
    ensure(Counter(r["clockDeltaSeconds"] for r in rows) == {0: 1768, 1: 70, -86400: 3}, "Clock residuals")
    ensure(sum(r["daySplit"] for r in rows) == 5 and sum(r["hourSplit"] for r in rows) == 1,
           "Clock boundary exceptions")
    return by_case, utc


def segment_rows(rows, keys):
    segments = []
    for j, row in enumerate(rows):
        changes = []
        continuous = False
        if j:
            prev = rows[j - 1]
            changes = [k for k in keys if row[k] != prev[k]]
            delta = datetime.fromisoformat(row["utc"]) - datetime.fromisoformat(prev["utc"])
            continuous = delta == timedelta(minutes=1) and all(
                prev[k] == row[k] for k in ("occurrence", "offset", "candidates")
            )
        if changes or not continuous:
            segments.append({"first": j, "last": j, "changes": changes})
        else:
            segments[-1]["last"] = j
    return segments


def check_windows(root, windows, by_case, provenance):
    summary = json.loads((root / "raw" / "summary.json").read_bytes())
    changes = [json.loads(line) for line in (root / "raw" / "changes.jsonl").read_bytes().splitlines()]
    modes = provenance["chapterModes"]
    ids = [f"FPW-{i:03d}" for i in range(1, 18)]
    ensure([e["id"] for e in windows] == ids, "Window IDs or order changed")
    ensure(set(ids) - set(by_case) == {"FPW-006", "FPW-012"}, "Empty windows changed")
    ensure(not set(by_case) - set(ids), "Missing parent window")
    totals = Counter(examples=len(ids), unsupported=0)
    for item, case, report in zip(windows, changes, summary["examples"], strict=True):
        cid, clock, stats = item["id"], item["clock"], item["stats"]
        for coord in ("longitude", "latitude"):
            case["input"][coord] = float(case["input"][coord])
            report["input"][coord] = float(report["input"][coord])
        strict({**case, "values": report["values"]}, item, cid)
        rows = by_case.get(cid, [])
        keys = list(report["values"])
        ensure(len(keys) == 12, "Category count")
        values = {k: list(dict.fromkeys(row[k] for row in rows)) for k in keys}
        strict(values, item["values"], cid + ".values")
        spans = segment_rows(rows, keys)
        strict(spans, item["segments"], cid + ".segments")
        ensure(len(rows) == clock["wallMinutes"] - clock["skipped"] + clock["extra"]
               - len(clock["unsupported"]), "Clock balance at " + cid)
        ensure(item["version"] == summary["version"] == provenance["experimentVersion"], "Version mismatch")
        ensure(stats["onsetWarnings"] == sum(r["onsetStatus"] != "CALCULATED" for r in rows),
               "Onset warning count at " + cid)
        stable = None
        if rows:
            ensure(len(item["chapters"]) == 39 and stats["canCompare"], "Chapter count at " + cid)
            for chapter in item["chapters"]:
                indexes = chapter["firstChange"]
                ensure(set(indexes) == set(modes), "Missing chapter mode")
                ensure(all(x is None or 0 < x < len(rows) for x in indexes.values()), "Chapter index")
            stable = {mode: sum(c["firstChange"][mode] is None for c in item["chapters"]) for mode in modes}
        else:
            ensure(not item["chapters"] and not stats["canCompare"], "Unexpected gap readings")
        recomputed = {
            "id": cid, "input": item["input"], "quality": "compared" if rows else "gap",
            "wallMinutes": clock["wallMinutes"], "skipped": clock["skipped"], "repeated": clock["repeated"],
            "observations": len(rows), "segments": len(spans), "values": values,
            "stableFields": sum(len(v) == 1 for v in values.values()) if rows else None,
            "stableChapters": stable, "clockWarnings": sum(r["clockDeltaSeconds"] != 0 for r in rows),
            "boundaryWarnings": sum(bool(r["daySplit"] or r["hourSplit"]) for r in rows),
            "termWarnings": sum(bool(r["termDifferences"]) for r in rows),
        }
        strict(report, recomputed, cid + ".summary")
        for k in set(stats) & set(recomputed):
            strict(recomputed[k], stats[k], cid + ".stats." + k)
        totals.update(labels=clock["wallMinutes"], unsupported=len(clock["unsupported"]))
        for k in ["skipped", "repeated", "observations", "segments", "clockWarnings",
                  "boundaryWarnings", "termWarnings"]:
            totals[k] += recomputed[k]
    strict(summary["total"], dict(totals), "summary.total")
    strict(summary["total"], provenance["totals"], "provenance.totals")
    return dict(totals)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--dataset", type=Path, default=Path(__file__).resolve().parent,
                     help="local folder containing this dataset card and both Parquet files")
    root = cli.parse_args().dataset
    provenance = integrity(root)
    with TemporaryDirectory(prefix="fatepal-windows-") as temp:
        tables = load_local(root, temp)
    rows = tables["observations"]
    by_case, utc = check_minutes(root, rows)
    totals = check_windows(root, tables["windows"], by_case, provenance)
    totals.update(distinctUtc=len(utc), sharedUtc=sum(v > 1 for v in utc.values()),
                  chapterModes=provenance["chapterModes"], checkedObservationCells=len(rows) * len(rows[0]),
                  onsetStatuses=dict(Counter(row["onsetStatus"] for row in rows)))
    print(json.dumps(totals, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
