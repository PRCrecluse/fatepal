# SPDX-License-Identifier: MIT
"""Optionally compare 48 published Hong Kong minute marks. No seconds inferred.

Use --directory with four locally saved files named terms-YYYY.xml, or explicitly
select --online to fetch the cited public almanac resources. No birth data needed.
"""
from pathlib import Path
from datetime import datetime, timedelta, timezone
from hashlib import sha256
from urllib.request import Request, urlopen
import argparse
import csv
import json
import re

HERE = Path(__file__).resolve().parent
FILES = {y:"https://www.hko.gov.hk/en/gts/" +
         ("astron2017/files/" if y == 2017 else "astronomy/data/files/") +
         f"24SolarTerms_{y}.xml" for y in (2017, 2026, 2027, 2028)}
PRINT = timezone(timedelta(hours=8))
CLOCKS = ["start_utc", "skyfield_utc"]


def rounded(utc):
    fmt = "%Y-%m-%dT%H:%M:%S" + (".%f" if "." in utc else "") + "Z"
    stamp = datetime.strptime(utc, fmt).replace(tzinfo=timezone.utc)
    return (stamp.astimezone(PRINT) + timedelta(seconds=30)).strftime("%Y-%m-%dT%H:%M")


def compare(year, data):
    xml = data.decode("utf-8-sig")
    items = re.findall(r"<Data>\s*<M>(\d{2})</M>\s*<D>(\d{2})</D>\s*<hm>(\d\d:\d\d)</hm>\s*</Data>", xml)
    assert len(items) == 24 and f"<SolarTerms_{year}>" in xml
    with (HERE / "boundaries.csv").open(encoding="utf-8", newline="") as f:
        firsts = [row for row in csv.DictReader(f) if row["table_time"].startswith(str(year) + "-")]
    assert len(firsts) == 12
    counts = {key:0 for key in CLOCKS}
    changed = []
    for i, ((month, day, hm), row) in enumerate(zip(items[::2], firsts)):
        assert int(month) == 1 + i
        assert int(row["month_number"]) == (i - 1) % 12 + 1
        observed = f"{year}-{month}-{day}T{hm}"
        display = {key: rounded(row[key]) for key in CLOCKS}
        for k in counts:
            counts[k] += int(observed == display[k])
        if any(v != observed for v in display.values()):
            changed.append(dict(term=row["term_id"], hko_hkt=observed, rounded_hkt=display))
    return dict(year=year, url=FILES[year], sha256=sha256(data).hexdigest(), count=12,
                nearestMinuteMatches=counts, differences=changed)


def main():
    tool = argparse.ArgumentParser(description=__doc__)
    mode = tool.add_mutually_exclusive_group(required=True)
    mode.add_argument("--online", action="store_true")
    mode.add_argument("--directory", type=Path)
    tool.add_argument("--write", action="store_true")
    args = tool.parse_args()
    audits = []
    for year, url in FILES.items():
        if args.online:
            with urlopen(Request(url, headers={"User-Agent":"FatePal-Solar-Months/1.0"}), timeout=30) as r:
                assert r.url == url
                payload = r.read(50000)
        else:
            payload = (args.directory / f"terms-{year}.xml").read_bytes()
        audits.append(compare(year, payload))
    total = {key:sum(row["nearestMinuteMatches"][key] for row in audits) for key in CLOCKS}
    result = dict(rows=sum(r["count"] for r in audits), matches=total, source="Hong Kong Observatory",
                  convention="Hong Kong Time. Round each model to the nearest minute, ties forward.",
                  files=audits)
    target = HERE / "observatory.json"
    if args.write:
        target.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(result["rows"], result["matches"])
    assert result == json.loads(target.read_bytes()), "A source or comparison changed. Review before updating."


if __name__ == "__main__":
    main()
