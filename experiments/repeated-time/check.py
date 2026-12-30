# SPDX-License-Identifier: MIT
"""Compare the two runs using Python 3.9+ and the standard library. Run without -O."""
import csv
from collections import Counter
from datetime import datetime
from hashlib import sha256
import json
from pathlib import Path
import re
import sys


def read_csv(path):
    with path.open(newline="", encoding="utf-8") as file:
        return list(csv.DictReader(file))


def scalar(value):
    return str(value).lower() if isinstance(value, bool) else str(value)


def table(path, key):
    rows = read_csv(path / (key+".csv"))
    lines = (path / (key+".jsonl")).read_text(encoding="utf-8").splitlines()
    decoded = [json.loads(line) for line in lines]
    assert [{k: scalar(v) for k,v in r.items()} for r in decoded] == rows, key
    return decoded


def unsigned(a, b):
    return abs((float(a)-float(b)+180) % 360-180) * 3600


def seconds(a,b):
    return (datetime.fromisoformat(a)-datetime.fromisoformat(b)).total_seconds()


def analyze(study, check):
    summary = json.loads((study/"summary.json").read_text(encoding="utf-8"))
    source = json.loads((check/"source.json").read_text(encoding="utf-8"))
    assert source["pairs_sha256"] == summary["input_sha256"]
    assert summary["count"] == {"windows":24,"minutes":1320,"comparisons":2640,"readings":5280}
    windows = table(study,"windows")
    readings = table(study,"readings")
    comparisons = table(study,"comparisons")
    ref = read_csv(check/"reference.csv")
    groups = {r["id"]:r for r in windows}
    keys = [(r["id"], r["time"], r["side"]) for r in ref]
    assert len(groups)==len(windows)==24 and len(set(keys))==len(keys)==len(comparisons)==2640
    assert len({r["utc"] for r in ref})==source["distinct_utc"]==2040
    assert len(readings)==5280
    stats = Counter()
    peaks = Counter()
    detail = []
    classes = summary["legend"]
    assert len(summary["chapters"])==len(set(summary["chapters"]))==39
    for m in range(1320):
        ra,rb=ref[2*m:2*m+2]
        group=groups[ra["id"]]
        assert group["first"]<=ra["time"]==rb["time"]<=group["last"]
        assert group["earlier_offset"]==float(ra["offset"])
        assert group["later_offset"]==float(rb["offset"])
        assert group["minutes"]==60*(group["earlier_offset"]-group["later_offset"])
        assert seconds(rb["utc"][:-1],ra["utc"][:-1])==60*group["minutes"]
        for i, clock in enumerate(("civil","solar")):
            k=2*m+i
            pair=comparisons[k]
            a,b=readings[2*k:2*k+2]
            assert pair["id"]==ra["id"]==rb["id"] and pair["time"]==ra["time"]
            assert pair["profile"]==clock+"_00"
            assert pair["sample"]==(pair["time"]==group["sample"])
            assert (a["side"],b["side"])==("A","B")
            for field,key in (("life","life"),("body","body"),("pillars","pillars"),("rising","rising"),
                              ("placement","placement_date"),("angle","ascendant"),("meridian","midheaven")):
                assert pair[field] == (a[key]!=b[key])
                stats[clock+"_"+field] += pair[field]
            assert a["pillars"].split()[:3] == b["pillars"].split()[:3]
            assert pair["pillars"] == pair["life"] == pair["body"]
            for lang in ["zh","en"]:
                flags=pair[lang+"_chapters"]
                assert len(flags)==39 and set(flags)<=set(classes.values())
                assert pair[lang+"_text"]==flags.count("T")+flags.count("B")
                assert pair[lang+"_cited"]==flags.count("E")+flags.count("B")
                assert pair[lang+"_evidence_only"]==flags.count("E")
            for row,r in ((a,ra),(b,rb)):
                assert all(row[v]==r[v] for v in ("id","side","date","time","zone","utc"))
                assert row["offset"]==float(r["offset"]) and row["profile"]==pair["profile"]
                base=r["solar_clock"] if i else r["date"]+"T"+r["time"]+":00"
                delta = {name+"_seconds":seconds(row[name+"_clock"],base) for name in ("bazi","ziwei")}
                angles = {name+"_arcseconds":round(unsigned(row[field],r[name+"_deg"]),5)
                          for name,field in (("asc","ascendant"),("mc","midheaven"))}
                for key,value in {**delta,**angles}.items():
                    peaks[key]=max(peaks[key],abs(value))
                assert max(angles.values()) < 120
                assert max(map(abs,delta.values())) < (120 if i else 1)
                names=["year","month","day","hour"]
                actual=row["pillars"].split()
                expected=r[clock+"_pillars"].split()
                assert len(actual)==len(expected)==4
                different=[name for name,x,y in zip(names,actual,expected) if x!=y]
                if row["rising"]!=r["rising"]:different.append("rising")
                if row["placement_date"]!=r[clock+"_date"]:different.append("placement")
                if row["id"] in ("FPX-049", "FPX-053"):
                    assert different == ["month"] and (actual[1], expected[1]) == ("戊戌", "己亥")
                else:
                    assert not different, (row["id"], row["time"], row["side"], clock, different)
                for field in different:
                    stats[clock+"_reference_"+field]+=1
                stats[clock+"_any_difference"]+=bool(different)
                detail.append(dict(id=row["id"], time=row["time"], profile=row["profile"], side=row["side"],
                                   fields="|".join(different), **delta, **angles))
    for name in ("civil","solar"):
        stats[name+"_any_difference"]+=0
        total=summary["totals"][name+"_00"]
        for field in ("pillars","life","body","placement","rising","angle","meridian"):
            assert total[field]==stats[name+"_"+field]
        for lang in ("zh","en"):
            x=[r[lang+"_chapters"]for r in comparisons if r["profile"]==name+"_00"]
            assert total[lang]["textChanges"]==sum(len(re.sub(r"[.E]","",v))for v in x)
            assert total[lang]["citedChanges"]==sum(len(re.sub(r"[.T]","",v))for v in x)
    assert len(detail) == 5280
    for profile, count in (("civil", 0), ("solar", 624)):
        assert stats[profile + "_pillars"] == count
        assert stats[profile + "_rising"] == 389
        assert stats[profile + "_reference_month"] == 240
    receipt=dict(totals=dict(sorted(stats.items())),max_absolute=dict(sorted(peaks.items())),
                 clocks=len(detail),candidates=len(ref),chapter_languages=len(comparisons)*39*2,
                 source=source, table_hashes={
                     f.name:sha256(f.read_bytes()).hexdigest() for f in
                     sorted({study/(k+"."+ext) for k in ("windows","readings","comparisons")
                             for ext in ("csv","jsonl")} | {study/"summary.json",check/"reference.csv",check/"source.json"}, key=lambda p: p.name)})
    return detail,receipt


if __name__=="__main__":
    if not __debug__ or len(sys.argv)!=4:
        raise SystemExit("Use python check.py RUN_FOLDER REFERENCE_FOLDER NEW_RESULT_FOLDER without -O")
    data,receipt=analyze(Path(sys.argv[1]),Path(sys.argv[2]))
    out=Path(sys.argv[3])
    out.mkdir()
    with (out/"comparison.csv").open("x",newline="",encoding="utf-8") as stream:
        w=csv.DictWriter(stream,fieldnames=list(data[0]),lineterminator="\n")
        w.writeheader()
        w.writerows(data)
    (out/"checks.json").write_text(json.dumps(receipt,indent=2)+"\n",encoding="utf-8")
    print(receipt["totals"])
    print(receipt["max_absolute"])
