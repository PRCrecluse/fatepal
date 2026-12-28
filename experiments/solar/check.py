"""Check the 144 experiments with the independent reference already used by the project."""
import csv
import hashlib
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1]))
from verification import check as reference  # noqa: E402


def main():
    if not __debug__:
        raise RuntimeError("Run Python without -O to keep all checks enabled.")
    for path, wanted in reference.HASHES.items():
        assert hashlib.sha256(path.read_bytes()).hexdigest() == wanted
    for line in (HERE / "SHA256SUMS").read_text().splitlines():
        digest, name = line.split("  ")
        assert name in ("comparisons.jsonl", "clocks.csv", "summary.json")
        assert hashlib.sha256((HERE / name).read_bytes()).hexdigest() == digest
    reference.reset_tzpath([])
    reference.ZoneInfo.clear_cache()
    ts = reference.load.timescale(builtin=True)
    de = reference.load_file(str(reference.EPHEMERIS))
    original = [json.loads(s) for s in reference.PAIRS.read_text(encoding="utf-8").splitlines()]
    expected = [x for x in original if x["topic"] != "solar"]
    lines = (HERE / "comparisons.jsonl").read_text(encoding="utf-8").splitlines()
    with (HERE / "clocks.csv").open(encoding="utf-8", newline="") as source:
        table = list(csv.DictReader(source))
    assert len(expected) == len(lines) == 144 and len(table) == 576
    rows = []
    for text, source in zip(lines, expected, strict=True):
        experiment = json.loads(text)
        for name in ("id", "topic", "zone", "a", "b"):
            assert experiment[name] == source[name]
        assert [experiment["variable"]] == source["changedInputs"]
        for clock in ("civil", "solar"):
            solar = clock == "solar"
            pair = {**source, **experiment[clock]}
            for side, name, fold in [("a", "left", 0), ("b", "right", 1)]:
                record = table[len(rows)]
                pair[side] = {**source[side], "solar": solar}
                if not solar:
                    assert pair[name] == source[name]
                assert record["id"] == source["id"] and record["clock"] == clock
                assert record["side"] == side.upper()
                assert record["topic"] == source["topic"]
                assert record["zone"] == (source["zone"] or "")
                assert record["variable"] == experiment["variable"]
                for field, value in {**pair[side], **pair[name]}.items():
                    if isinstance(value, list):
                        value = " | ".join(value)
                    if isinstance(value, bool):
                        value = str(value).lower()
                    if isinstance(value, (float, int)):
                        assert float(record[field]) == value
                    else:
                        assert record[field] == str(value)
                check = reference.verify_side(ts, de, pair, side, name, fold)
                assert record["monthAtInstant"] == check["instantPillars"].split()[1]
                assert record["termDifference"] == check["differentPillars"]
                assert int(record["clockDeltaSeconds"]) == (check["ziweiMinusBaziSeconds"] or 0)
                rows.append({**check, "clock": clock})
    months = [(r["id"], r["clock"], r["side"]) for r in rows if r["differentPillars"]]
    assert months == [(case, clock, side) for case in ("FPX-049", "FPX-053")
                      for clock in ("civil", "solar") for side in ("A", "B")]
    solar_rows = [x for x in rows if x["clock"] == "solar"]
    assert len(solar_rows) == 288
    assert sum(bool(x["zone"]) for x in rows) == 96
    print("Verified 144 experiments across 576 rows, including 96 named-zone rows.")
    print("Month exceptions by ID, clock and side", months)
    from collections import Counter
    print("Zi Wei minus BaZi seconds", sorted(Counter(r["ziweiMinusBaziSeconds"] for r in solar_rows).items()))
    for field in ["baziDeltaSeconds", "ziweiDeltaSeconds"]:
        print(field, max(abs(row[field]) for row in solar_rows))
    for field in reference.ANGLES:
        print(field, max(abs(row[field + "DeltaArcsec"]) for row in rows))


if __name__ == "__main__":
    main()
