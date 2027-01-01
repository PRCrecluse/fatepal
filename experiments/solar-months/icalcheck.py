"""Read all 2,376 localized calendars with icalendar 7.3.3, offline.
Run with a separate Python environment. Node 20+ is required for the producer.
"""
# SPDX-License-Identifier: MIT
import argparse
import csv
from datetime import datetime, timezone
from importlib.metadata import version
import json
from pathlib import Path
import subprocess

from icalendar import Calendar

ROOT = Path(__file__).resolve().parents[2]
STAMP = "2026-12-31T00:00:00Z"
PRODUCER = r"""
import { locales, messages } from './src/solar-commands.mjs'
import { solarCalendarFile } from './src/solar-calendar-file.mjs'
for(const lang of locales){
  const labels=messages(lang).terms
  for(let year=1901;year<=2098;year++)
    console.log(JSON.stringify([lang,year,solarCalendarFile(year,labels,process.argv[1])]))
}
"""


def verify(node):
    data = subprocess.check_output(
        [node, "--input-type=module", "-e", PRODUCER, STAMP], cwd=ROOT)
    with (ROOT / "experiments/solar-months/boundaries.csv").open(encoding="utf-8") as src:
        edges = list(csv.DictReader(src))
    langs = {path.stem: json.loads(path.read_bytes())["terms"]
             for path in (ROOT / "web/solar-months/i18n").glob("*.json")}
    seen, unique = set(), set()
    assert len(langs) == 12 and len(edges) == 2377
    for raw in data.splitlines():
        lang, year, text = json.loads(raw)
        item = lang, year
        assert item not in seen and 1901 <= year <= 2098
        seen.add(item)
        assert text.endswith("\r\n") and "\n" not in text.replace("\r\n", "")
        assert max(len(line.encode()) for line in text.split("\r\n")) <= 75
        cal = Calendar.from_ical(text)
        assert not cal.errors
        assert set(cal) == {"PRODID", "VERSION", "CALSCALE"}
        assert len(cal.subcomponents) == 12
        for i, ev in enumerate(cal.subcomponents):
            edge = edges[12 * (year - 1901) + i]
            assert not ev.errors and not ev.subcomponents and ev.name == "VEVENT"
            assert set(ev) == {"SUMMARY", "DTSTART", "DTSTAMP", "UID", "TRANSP"}
            assert str(ev["TRANSP"]) == "TRANSPARENT"
            assert ev["DTSTAMP"].dt == datetime.fromisoformat(STAMP)
            t = ev["DTSTART"].dt
            assert t.utcoffset() == timezone.utc.utcoffset(t)
            assert t == datetime.fromisoformat(edge["start_utc"])
            expected = f"{langs[lang][i]} · {edge['month_pillar']} · FatePal"
            assert str(ev["SUMMARY"]) == expected
            uid = str(ev["UID"])
            assert uid == f"jie-{year}-{edge['term_id']}@fatepal.ai"
            assert (uid, lang) not in unique
            unique.add((uid, lang))
    assert len(seen) == 2376 and len(unique) == 28512
    print(json.dumps({"icalendar": version("icalendar"), "languages": len(langs),
                      "files": len(seen), "events": len(unique)}, indent=2))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--node", default="node")
    args = parser.parse_args()
    verify(args.node)
