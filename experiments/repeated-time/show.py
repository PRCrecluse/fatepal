# SPDX-License-Identifier: MIT
"""Read one minute from the release tables using Python 3.9+ and the standard library."""
from collections import Counter
import argparse
import csv
from hashlib import sha256
import json
from pathlib import Path

DEFAULT = Path(__file__).resolve().parent / "data"
LANGUAGES = ("en", "zh")
CLOCKS = ("civil_00", "solar_00")
MEANING = {".": "unchanged", "B": "text and citations", "E": "citations only", "T": "text only"}


def rows(folder, name):
    with (folder / (name + ".jsonl")).open("r", encoding="utf-8") as stream:
        for line in stream:
            yield json.loads(line)


def single(items):
    row, = items
    return row


def verify(folder):
    hashes = json.loads((folder / "checks.json").read_bytes())["table_hashes"]
    for name, expected in hashes.items():
        if Path(name).name != name or sha256((folder / name).read_bytes()).hexdigest() != expected:
            raise ValueError("Unexpected file or table digest")
    for name, expected in json.loads((folder / "summary.json").read_bytes())["count"].items():
        if name != "minutes" and sum(1 for _ in rows(folder, name)) != expected:
            raise ValueError("Unexpected row count")
    counts = Counter((q["pillars"], q["rising"]) for q in rows(folder, "comparisons")
                     if q["profile"] == "solar_00")
    if counts != {(True, True): 379, (True, False): 245, (False, True): 10, (False, False): 686}:
        raise ValueError("Unexpected combinations")
    return {"matched_sha256": len(hashes), "solar_minutes": sum(counts.values()),
            "same_pillars_different_signs": counts[False, True]}


def lookup(case, time, profile="solar_00", language="en", folder=DEFAULT):
    if language not in LANGUAGES or profile not in CLOCKS:
        raise ValueError("Unknown language or clock")
    windows = {w["id"]: w for w in rows(folder, "windows")}
    if case not in windows:
        raise ValueError("Choose one of FPX-049 through FPX-072")
    window = windows[case]
    if not time:
        time = window["sample"]

    def matches(q):
        return q["id"] == case and q["time"] == time and q["profile"] == profile

    comparisons = [r for r in rows(folder, "comparisons") if matches(r)]
    if not comparisons:
        raise ValueError("Expected a local time from " + window["first"] + " through " + window["last"])
    item = single(comparisons)
    chart = [r for r in rows(folder, "readings") if matches(r)]
    with (folder / "reference.csv").open("r", encoding="utf-8", newline="") as stream:
        refs = {r["side"]: r for r in csv.DictReader(stream) if r["id"] == case and r["time"] == time}
    if [c["side"] for c in chart] != ["A", "B"] or set(refs) != {"A", "B"}:
        raise ValueError("Expected both sides")
    for c in chart:
        ref = refs[c["side"]]
        if ref["utc"] != c["utc"]:
            raise ValueError("Different UTC instants for the same side")
        expected = ref[profile.split("_")[0] + "_pillars"]
        c["reference_pillars"] = expected
        c["month_difference"] = expected.split()[1] != c["pillars"].split()[1]
    names = json.loads((folder / "summary.json").read_bytes())["chapters"]
    flags = item[language + "_chapters"]
    if len(names) != 39 or len(flags) != len(names):
        raise ValueError("Inconsistent chapter index")
    guide = "https://prcrecluse.github.io/fatepal/" + ("zh-cn/" if language == "zh" else "")
    fragment = "#repeat=" + case + "-" + time.replace(":", "") + "-" + profile
    return {
        "window": window, "time": time, "profile": profile, "sides": chart,
        "guide": guide + "repeated-time/" + fragment, "reports": guide + "compare/" + fragment,
        "reading_language": language, "text": item[language + "_text"],
        "citations": item[language + "_cited"], "only_citations": item[language + "_evidence_only"],
        "changes": [{"index": i + 1, "chapter": names[i], "type": MEANING[flag]}
                    for i, flag in enumerate(flags) if flag != "."],
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("case", nargs="?", default="FPX-050")
    parser.add_argument("time", nargs="?", help="HH:mm, default is the archived minute")
    parser.add_argument("--clock", choices=CLOCKS, default=CLOCKS[1])
    parser.add_argument("--language", choices=LANGUAGES, default=LANGUAGES[0])
    parser.add_argument("--data", type=Path, default=DEFAULT)
    parser.add_argument("--verify", action="store_true", help="check checksums and cross-tab counts")
    args = parser.parse_args()
    try:
        output = (verify(args.data) if args.verify else
                  lookup(args.case, args.time, args.clock, args.language, args.data))
    except (ValueError, OSError) as exc:
        parser.error(str(exc))
    print(json.dumps(output, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
