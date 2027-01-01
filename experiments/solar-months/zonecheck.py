# SPDX-License-Identifier: MIT
"""Compare JS local labels to the tzdata wheel pinned in verification/requirements.txt.
The two runtimes can have different time-zone rules. Report differences explicitly.
"""
import argparse
from collections import Counter
import csv
from datetime import datetime, timedelta, timezone
from importlib.metadata import version
import json
from pathlib import Path
import subprocess
from zoneinfo import ZoneInfo, reset_tzpath

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
UTC = timezone.utc
ZONES = """UTC Asia/Shanghai Asia/Hong_Kong Asia/Taipei Asia/Tokyo Asia/Seoul Asia/Ho_Chi_Minh
Asia/Jakarta Asia/Dhaka Asia/Kathmandu Asia/Kolkata Asia/Singapore Asia/Bangkok
Europe/London Europe/Paris Europe/Madrid Europe/Rome Europe/Berlin Europe/Lisbon
America/Mexico_City America/New_York America/Los_Angeles America/Sao_Paulo
America/Santiago America/Toronto Australia/Lord_Howe Pacific/Apia Pacific/Auckland""".split()
CASES = """America/New_York 2021-11-07 01:30
America/New_York 2024-03-10 02:30
Europe/Berlin 2025-10-26 02:55
Europe/Paris 2025-03-30 02:12
Europe/Rome 2025-10-26 02:00
Europe/Madrid 2024-10-27 02:35
America/Santiago 2018-05-12 23:24
America/Sao_Paulo 2018-11-04 00:18
Pacific/Apia 2011-12-30 12:00
Australia/Lord_Howe 2024-04-07 01:45
Australia/Lord_Howe 2024-10-06 02:10
Asia/Dhaka 2009-06-19 23:00
Asia/Kathmandu 1986-01-01 00:08
Asia/Hong_Kong 2017-08-07 15:40
Asia/Hong_Kong 2027-04-05 08:17
Asia/Shanghai 2000-02-29 23:30
Asia/Shanghai 1991-09-15 01:05
Asia/Taipei 2024-02-29 23:30
Asia/Ho_Chi_Minh 2024-02-04 15:27
Asia/Seoul 2024-02-04 17:27
Asia/Jakarta 2024-02-04 15:27
Asia/Tokyo 2024-02-04 17:27
America/Los_Angeles 2027-02-03 17:46
Europe/London 2027-02-04 01:46
Asia/Kathmandu 1901-02-10 08:10
UTC 2000-01-07 23:59""".splitlines()

SCRIPT = """
import { readFileSync } from 'node:fs'
import { birthDays,checkSolarMinute,monthsOfYear } from './src/solar-months.mjs'
const [zones,samples]=JSON.parse(readFileSync(0,'utf8'))
const output={node:process.versions.node,tz:process.versions.tz,zones:{},days:[]}
for (const timeZone of zones){
  const rows=[]
  for(let year=1973;year<=2052;year++){
    for(const {start} of monthsOfYear({year,timeZone}).months)
      rows.push([start.local,start.offsetSeconds])
  }
  output.zones[timeZone]=rows
}
for(const [timeZone,date,time]of samples){
  let day=null
  try {
    const x=birthDays({timeZone,date})
    day=[x.labels,x.instants,x.gaps,x.repeats,x.days.map(d=>[d.dayPillar,d.via.map(a=>[a.boundary,a.labels,a.instants])])]
  } catch(e){if(e.code!=='MISSING_DATE')throw e}
  const rows=Array.from({length:60},()=>[])
  for(const x of checkSolarMinute({timeZone,date,time}).occurrences)
    for(const r of x.runs)
      for(let s=r.from;s<=r.through;s++)rows[s].push(x.offsetSeconds)
  output.days.push([day,rows])
}
console.log(JSON.stringify(output))
"""


def offsets(wall, zone):
    options = set()
    for fold in [0, 1]:
        utc = wall.replace(tzinfo=zone, fold=fold).astimezone(UTC)
        back = utc.astimezone(zone)
        if back.replace(tzinfo=None) == wall:
            options.add(int(back.utcoffset().total_seconds()))
    return sorted(options, reverse=True)


def counted(name, date, minute):
    zone = ZoneInfo(name)
    start = datetime.fromisoformat(date)
    zero = (start - datetime(2000, 1, 7)).days
    minute = datetime.fromisoformat(date+"T"+minute)
    slots = [offsets(minute + timedelta(seconds=i), zone) for i in range(60)]
    days = {}
    count = Counter()
    for i in range(1440):
        size = len(offsets(start + timedelta(minutes=i), zone))
        count[size] += 1
        if size:
            for h in ("00", "23"):
                g = zero + int(h == "23" and i >= 1380)
                name = "甲乙丙丁戊己庚辛壬癸"[g % 10] + "子丑寅卯辰巳午未申酉戌亥"[g % 12]
                record = days.setdefault(name, {}).setdefault(h, [h, 0, 0])
                record[1] += 1
                record[2] += size
    day = None
    if days:
        day = [1440 - count[0], sum(k*v for k,v in count.items()), count[0], count[2],
               [[key, list(x.values())] for key, x in days.items()]]
    return [day, slots]


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--node",default="node")
    p.add_argument("--save",type=Path)
    args=p.parse_args()
    reset_tzpath([])
    assert version("tzdata") == "2026.6"
    points = [x.split() for x in CASES]
    payload = json.dumps([ZONES,points])
    raw = subprocess.check_output([args.node, "--input-type=module", "-e", SCRIPT],
                                  text=True, input=payload, cwd=ROOT)
    js = json.loads(raw)
    with (HERE / "boundaries.csv").open(encoding="utf-8",newline="") as f:
        edges = [datetime.fromisoformat(r["start_utc"].replace("Z","+00:00")) for r in csv.DictReader(f)
                 if 1973 <= int(r["solar_year"]) < 2053]
    assert len(edges)==960
    diff=[]
    assert list(js["zones"])==ZONES
    for name, stamps in js["zones"].items():
        zone = ZoneInfo(name)
        assert len(stamps)==len(edges)
        for t, shown in zip(edges,stamps):
            local = t.astimezone(zone)
            should = [local.replace(tzinfo=None).isoformat(),int(local.utcoffset().total_seconds())]
            if shown!=should:
                diff.append({"zone":name,"utc":t.isoformat(),"node":shown,"python":should})
    cases=[]
    assert len(js["days"])==len(points)
    for point, record in zip(points,js["days"]):
        check=counted(*point)
        cases.append(dict(zone=point[0],date=point[1],time=point[2],day=record[0],
                          wholeMinute=sum(map(len,record[1])),match=record==check))
    mismatches=[r for r in cases if not r["match"]]
    summary=dict(node=js["node"],jsZoneData=js["tz"],pythonZoneData=version("tzdata"),
                 zones=len(ZONES),points=len(edges)*len(ZONES),different=len(diff),
                 dates=len(points),dateMismatches=len(mismatches),
                 wallLabels=1440*len(cases),secondLabels=60*len(cases))
    print(summary)
    if args.save:
        data=dict(**summary,offsetDifferences=diff,samples=cases)
        args.save.write_text(json.dumps(data,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    if diff: print(diff[:2])
    if mismatches: print(mismatches[:1])
    assert not mismatches and not diff, "Zone rules differ. Preserve the evidence before evaluating."


if __name__=="__main__":
    main()
