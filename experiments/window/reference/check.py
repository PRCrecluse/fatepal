"""Offline, observation-level checks for the published synthetic chart windows.

Run from the repository root. The default run only reads the fixtures.
See README.md for what is independent and what shares a chart dependency.
"""

import argparse
import csv
import hashlib
import json
import os
import subprocess
from collections import Counter, defaultdict
from datetime import date, datetime, timedelta, timezone
from importlib.metadata import distribution, version
from pathlib import Path

import numpy as np
from skyfield.api import load, load_file, wgs84
from skyfield.framelib import ecliptic_frame


HERE = Path(__file__).resolve().parent
UTC = timezone.utc
PLUS8 = timezone(timedelta(hours=8))
STEMS = "甲乙丙丁戊己庚辛壬癸"
BRANCHES = "子丑寅卯辰巳午未申酉戌亥"
SIGNS = (
    "Aries Taurus Gemini Cancer Leo Virgo Libra Scorpio Sagittarius "
    "Capricorn Aquarius Pisces"
).split()
ANGLES = {"ascendant": "ascendantSign", "midheaven": "mcSign", "sun": "sunSign", "moon": "moonSign"}
FIELDS = ["year", "month", "day", "hour", "ziweiDate", "lifeBranch", "lifeStars", "bodyBranch", *ANGLES.values()]
FILES = ["scan.mjs", "examples.mjs", "run.mjs", "summary.json", "observations.csv", "changes.jsonl"]
KERNEL = "a20a7139da04cbc462454634918e9a9ca69127044e2cc9d4f9c16e238d2deedc"


def iso(dt):
    return dt.isoformat().replace("+00:00", "Z")


def digest(file):
    with file.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def hashes(base):
    return {name: digest(base / name) for name in FILES}


def cyc(a, b=None):
    return STEMS[a % 10] + BRANCHES[(a if b is None else b) % 12]


def year_month(t, longitude):
    """甲辰 starts at 315° in 2024. The first branch of the year is 寅."""
    before_lichun = t.month == 1 or (t.month == 2 and longitude < 315)
    y = t.year - 2024 + 40 - int(before_lichun)
    month = int(((longitude - 315) % 360) // 30)
    return cyc(y), cyc(2 * y + 2 + month, 2 + month)


def civil_fields(t, midnight):
    """Count from the 甲子 date cited by the project's verification notes."""
    d = (t.date() - date(2024, 8, 28)).days
    h = ((t.hour + 1) // 2) % 12
    roll = int(t.hour == 23 and not midnight)
    day = cyc(d + roll)
    # Both day-label choices use the next stem for the hour at 23:xx.
    hour = cyc(2 * (d + int(t.hour == 23)) + h, h)
    placement = (t.date() + timedelta(days=roll)).isoformat()
    return day, hour, placement, h


def ziwei(lunar, h):
    """Apply the local iztro ordinary-month rule, with palace 0 at 寅."""
    year, month, day = lunar
    assert 1 <= month <= 12 and 1 <= day <= 30
    life = (month - 1 - h) % 12
    body = (month - 1 + h) % 12
    stem = (2 * (year - 2024) + 2 + life) % 10
    branch = (life + 2) % 12
    bureau = (3, 4, 2, 6, 5)[(stem // 2 + (branch % 6) // 2 + 1) % 5]
    k = (-day) % bureau
    zi = ((day + k) // bureau - 1 + (-k if k % 2 else k)) % 12
    fu = (-zi) % 12
    first = {0: "紫微", 1: "天機", 3: "太陽", 4: "武曲", 5: "天同", 8: "廉貞"}
    second = {0: "天府", 1: "太陰", 2: "貪狼", 3: "巨門", 4: "天相", 5: "天梁", 6: "七殺", 10: "破軍"}
    stars = [first.get((zi - life) % 12), second.get((life - fu) % 12)]
    return dict(lifeBranch=BRANCHES[branch], bodyBranch=BRANCHES[(body + 2) % 12],
                lifeStars=" · ".join(filter(None, stars)) or "—")


def intersections(t, latitude, longitude):
    """Intersect the true ecliptic with the eastern horizon and upper meridian."""
    horizon = wgs84.latlon(latitude, longitude).rotation_at(t)
    plane = ecliptic_frame.rotation_at(t)
    # Rows of the first rotation give north, east, up. Project their normals
    # into the ecliptic and take the perpendicular with the desired direction.
    axes = np.einsum("ijk,ljk->ilk", horizon, plane)

    def directed(normal, facing):
        x = axes[normal, 1]
        y = -axes[normal, 0]
        dot = x * axes[facing, 0] + y * axes[facing, 1]
        assert np.min(np.abs(dot)) > 1e-12
        return (np.degrees(np.arctan2(y, x)) + np.where(dot < 0, 180, 0)) % 360

    return directed(2, 1), directed(1, 2)


class Reference:
    def __init__(self):
        kernel = distribution("skyfield-data").locate_file("skyfield_data/data/de421.bsp")
        assert digest(kernel) == KERNEL, "Check the local DE421 file"
        self.ts = load.timescale(builtin=True)
        self.de = load_file(str(kernel))
        self.earth = self.de["earth"]

    def sun(self, t):
        return self.earth.at(t).observe(self.de["sun"]).apparent()

    def longitude(self, t):
        return self.sun(t).frame_latlon(ecliptic_frame)[1].degrees

    def crossing(self, day, degrees):
        # The two fixtures bracket 225° and 315°, away from the 360° wrap.
        a = datetime.fromisoformat(day + "T00:00:00+00:00")
        b = a + timedelta(days=1)
        assert self.longitude(self.ts.from_datetime(a)) < degrees < self.longitude(self.ts.from_datetime(b))
        for _ in range(31):
            mid = a + (b - a) / 2
            if self.longitude(self.ts.from_datetime(mid)) < degrees:
                a = mid
            else:
                b = mid
        return a + (b - a) / 2

    def observe(self, rows):
        times = [r["instant"] for r in rows]
        t = self.ts.from_datetimes(times)
        app = self.sun(t)
        sun = app.frame_latlon(ecliptic_frame)[1].degrees
        moon = (self.de["moon"] - self.earth).at(t).frame_latlon(ecliptic_frame)[1].degrees
        ra = app.radec(epoch="date")[0].hours
        gast = t.gast
        sites = defaultdict(list)
        for i, r in enumerate(rows):
            cfg = r["cfg"]
            lon = cfg["longitude"]
            sites[cfg["latitude"], lon].append(i)
            clock = r["wall"]
            if cfg["solar"]:
                hour = (12 + gast[i] + lon / 15 - ra[i]) % 24
                # Unwrap onto the nearest civil day, explicitly including Apia.
                delta = (hour - clock.hour - clock.minute / 60 + 12) % 24 - 12
                assert abs(delta) < 2, "Review the nearest-day rule for new cases"
                clock += timedelta(hours=float(delta))
            r["reference"] = clock
            r["angles"] = dict(sun=float(sun[i]), moon=float(moon[i]))
        for (lat, lon), group in sites.items():
            group_t = self.ts.from_datetimes([times[i] for i in group])
            asc, mc = intersections(group_t, lat, lon)
            for i, a, b in zip(group, asc, mc, strict=True):
                rows[i]["angles"].update(ascendant=float(a), midheaven=float(b))

    def wall_terms(self, rows, key):
        # Interpret the numerical chart clock on a term scale labelled UTC+08.
        # These synthetic instants must never replace the physical ones above.
        t = self.ts.from_datetimes([r[key].replace(tzinfo=PLUS8) for r in rows])
        for r, longitude in zip(rows, self.longitude(t), strict=True):
            r[key + "Terms"] = year_month(r[key], longitude)


def read_rows(base, inputs):
    with (base / "observations.csv").open(encoding="utf-8", newline="") as f:
        rows = list(csv.DictReader(f))
    grouped = {cid: [] for cid in inputs}
    for r in rows:
        local = datetime.fromisoformat(r["local"] + ":00" + r["offset"])
        instant = local.astimezone(UTC)
        assert iso(instant) == r["utc"], (r["case"], r["row"], "civil to UTC")
        group = grouped[r["case"]]
        assert int(r["row"]) == len(group) and (not group or instant > group[-1]["instant"])
        group.append(r)
        r.update(instant=instant, wall=local.replace(tzinfo=None), cfg=inputs[r["case"]],
                 offsetMinutes=int(local.utcoffset().total_seconds() / 60))
    return rows, grouped


def calendars(root, rows):
    dates = {civil_fields(r["reference"], r["cfg"]["midnight"])[2] for r in rows}
    solar = [
        dict(id=r["case"], row=int(r["row"]), iso=r["local"], utc=r["utc"],
             offsetMinutes=r["offsetMinutes"], lon=r["cfg"]["longitude"],
             midnight=r["cfg"]["midnight"])
        for r in rows if r["cfg"]["solar"]
    ]
    payload = json.dumps(dict(dates=sorted(dates), solarRows=solar)).encode()
    raw = subprocess.check_output(
        ["node", str(HERE / "calendars.cjs"), str(root)], input=payload,
        env={"PATH": os.environ.get("PATH", os.defpath), "TZ": "UTC"}
    )
    data = json.loads(raw)
    index = {(s["id"], s["row"]): s for s in data.pop("solar")}
    assert len(index) == len(solar)
    for r in rows:
        s = index.get((r["case"], int(r["row"])))
        assert (s is not None) == r["cfg"]["solar"]
        r["correction"] = s
        for key in ("bazi", "ziwei"):
            r[key] = datetime.fromisoformat(s[key]) if s else r["wall"]
    return data


def term_times(ref, entries):
    out = {}
    for name, day, degree in [("立冬", "2021-11-07", 225), ("立春", "2024-02-04", 315)]:
        entry = entries[name]
        crossing = ref.crossing(day, degree)
        table = datetime.fromisoformat(entry["utc"])
        out[name] = dict(**entry, degrees=degree, referenceUtc=iso(crossing),
                         tableMinusReferenceSeconds=round((table - crossing).total_seconds(), 4))
    return out


def categorical(r, calendar, reference):
    midnight = r["cfg"]["midnight"]
    bz = "reference" if reference else "bazi"
    zw = "reference" if reference else "ziwei"
    year, month = r[bz + "Terms"]
    day, hour, _, _ = civil_fields(r[bz], midnight)
    _, _, date_label, h = civil_fields(r[zw], midnight)
    values = dict(year=year, month=month, day=day, hour=hour, ziweiDate=date_label,
                  **ziwei(calendar[date_label], h))
    for name, field in ANGLES.items():
        values[field] = SIGNS[int((r["angles"][name] % 360) // 30)]
    return values


def inspect(r, calendar, extended):
    """Check the original rules first. A common solar clock is a separate control."""
    calc = categorical(r, calendar, False)
    reference = categorical(r, calendar, True)
    year, month = year_month(r["instant"].astimezone(PLUS8), r["angles"]["sun"])
    diffs = [key for key, value in [("year", year), ("month", month)] if calc[key] != value]
    midnight = r["cfg"]["midnight"]
    bz = civil_fields(r["bazi"], midnight)
    zw = civil_fields(r["ziwei"], midnight)
    ds, hs = int(bz[2] != zw[2]), int(bz[3] != zw[3])
    delta = int((r["ziwei"] - r["bazi"]).total_seconds())
    checks = dict(**calc, instantYear=year, instantMonth=month, termDifferences="+".join(diffs),
                  baziClock=iso(r["bazi"]), ziweiClock=iso(r["ziwei"]), clockDeltaSeconds=str(delta))
    if extended:
        checks.update(daySplit=str(ds), hourSplit=str(hs))
    for field, expected in checks.items():
        assert r[field] == expected, (r["case"], r["row"], field, r[field], expected)
    different = [k for k in FIELDS if calc[k] != reference[k]]
    r.update(calc=calc, control=reference, different=different, delta=delta, ds=ds, hs=hs, terms=diffs)
    record = dict(case=r["case"], row=int(r["row"]), utc=r["utc"], referenceClock=iso(r["reference"]),
                  baziResidualSeconds=(r["bazi"] - r["reference"]).total_seconds(),
                  ziweiResidualSeconds=(r["ziwei"] - r["reference"]).total_seconds(),
                  commonClockDifferences="+".join(different))
    for name, deg in r["angles"].items():
        observed = float(r[name])
        assert 0 <= observed < 360, (name, observed)
        record[name + "Arcsec"] = round(((observed - deg + 180) % 360 - 180) * 3600, 6)
        record[name + "NearestSignEdgeArcsec"] = round(abs((deg + 15) % 30 - 15) * 3600, 6)
    r["residual"] = record


def segments(group, kind):
    """Reconstruct runs in UTC order from twelve categorical columns."""
    result, events = [], []
    for i, r in enumerate(group):
        changed, breaks = [], []
        if i:
            prev = group[i - 1]
            changed = [k for k in FIELDS if r[kind][k] != prev[kind][k]]
            breaks = [k for k in ["offset", "occurrence", "candidates"] if r[k] != prev[k]]
            if r["instant"] - prev["instant"] != timedelta(minutes=1):
                breaks.append("utc")
        if not i or breaks or changed:
            result.append(dict(first=i, last=i, changes=changed))
            events.append(dict(case=r["case"], row=i, local=r["local"], offset=r["offset"], utc=r["utc"],
                               changed="+".join(changed), breaks="+".join(breaks),
                               clockDaySplit=r["ds"], clockHourSplit=r["hs"],
                               instantYear=r["instantYear"], instantMonth=r["instantMonth"],
                               **{k: r[kind][k] for k in FIELDS}))
        else:
            result[-1]["last"] = i
    for event, interval in zip(events, result, strict=True):
        event["lastRow"] = interval["last"]
        event["lastUtc"] = group[interval["last"]]["utc"]
    return result, events


def audit_cases(grouped, summaries, changes, extended):
    cases, events = [], []
    for cid, group in grouped.items():
        info = summaries[cid]
        previous = changes[cid]
        assert info["input"] == previous["input"]
        assert previous["clock"]["unsupported"] == []
        values = {k: list(dict.fromkeys(r["calc"][k] for r in group)) for k in FIELDS}
        stable = sum(len(v) == 1 for v in values.values()) if len(group) >= 2 else None
        assert info["values"] == values, (cid, "values")
        groups, edges = segments(group, "calc")
        alt, _ = segments(group, "control")
        events.extend(edges)
        assert previous["segments"] == groups, (cid, "segments")
        assert info["segments"] == len(groups)
        assert len(group) == info["wallMinutes"] - info["skipped"] + previous["clock"]["extra"]
        stats = dict(observations=len(group), stableFields=stable,
                     clockWarnings=sum(r["delta"] != 0 for r in group),
                     termWarnings=sum(bool(r["terms"]) for r in group),
                     quality="compared" if len(group) > 1 else "one" if group else "gap")
        day = sum(r["ds"] for r in group)
        hour = sum(r["hs"] for r in group)
        if extended:
            stats["boundaryWarnings"] = sum(r["ds"] or r["hs"] for r in group)
        for k, v in stats.items():
            assert info[k] == previous["stats"][k] == v, (cid, k)
        cases.append(dict(case=cid, **stats, daySplits=day, hourSplits=hour,
                          segments=len(groups), commonClockSegments=len(alt),
                          referenceChanges=sum(bool(r["different"]) for r in group),
                          segmentsSame=groups == alt))
    return cases, events


def statistics(rows, key):
    """Residuals retain the sign of published minus reference. Summaries use absolute values."""
    worst = max(rows, key=lambda r: abs(r["residual"][key]))
    values = [abs(r["residual"][key]) for r in rows]
    return dict(n=len(rows), median=round(float(np.median(values)), 6),
                p95=round(float(np.percentile(values, 95)), 6), maximum=max(values),
                worstCase=worst["case"], row=int(worst["row"]))


def comparison(rows):
    stats = {}
    for name in ANGLES:
        key = name + "Arcsec"
        stats[key] = statistics(rows, key)
        dist = name + "NearestSignEdgeArcsec"
        closest = min(rows, key=lambda r: r["residual"][dist])
        stats[key].update(minDistance=closest["residual"][dist],
                          nearestCase=closest["case"], nearestRow=int(closest["row"]))
        assert stats[key]["maximum"] < stats[key]["minDistance"], (name, "review sign sensitivity")
    solar = [r for r in rows if r["cfg"]["solar"]]
    ordinary = [r for r in solar if r["case"] != "FPW-015"]
    stats["solarBaziSeconds"] = statistics(solar, "baziResidualSeconds")
    stats["solarZiweiSeconds"] = statistics(solar, "ziweiResidualSeconds")
    stats["solarZiweiSecondsExcludingApia"] = statistics(ordinary, "ziweiResidualSeconds")
    return stats


def exceptions(rows):
    result = []
    for r in rows:
        if not (r["ds"] or r["hs"] or r["different"]):
            continue
        result.append(dict(
            case=r["case"], row=int(r["row"]), utc=r["utc"], civil=r["local"] + r["offset"],
            baziClock=r["baziClock"], ziweiClock=r["ziweiClock"], clockDeltaSeconds=r["delta"],
            daySplit=r["ds"], hourSplit=r["hs"], referenceClock=iso(r["reference"]),
            correctionInputs={k: round(r["correction"][k], 9)
                              for k in ("rawDegrees", "wrappedDegrees", "equationMinutes")},
            commonClockChanges={k: [r["calc"][k], r["control"][k]] for k in r["different"]}
        ))
    return result


def check_boundaries(rows, grouped, terms, extended):
    """Keep the known exceptions explicit so a change cannot pass as a silent fix."""
    november = datetime.fromisoformat(terms["立冬"]["referenceUtc"])
    winter = [r for r in rows if r["terms"]]
    assert Counter(r["case"] for r in winter) == {"FPW-003": 42, "FPW-004": 42}
    assert len({r["instant"] for r in winter}) == 42
    for r in winter:
        assert r["instant"] > november
        assert (r["terms"], r["month"], r["instantMonth"]) == (["month"], "戊戌", "己亥")
        assert r["bazi"] < datetime.fromisoformat(terms["立冬"]["clock"])
    spring = datetime.fromisoformat(terms["立春"]["referenceUtc"])
    a, b = grouped["FPW-010"][17:19]
    assert a["instant"] < spring < b["instant"]
    assert a["instant"] < datetime.fromisoformat(terms["立春"]["utc"]) < b["instant"]
    assert (a["month"], b["month"], a["year"], b["year"]) == ("乙丑", "丙寅", "癸卯", "甲辰")
    assert {cid for cid, group in grouped.items() if not group} == {"FPW-006", "FPW-012"}
    assert [grouped[cid][15]["day"] for cid in ["FPW-001", "FPW-002"]] == ["甲子", "癸亥"]
    assert all(grouped[cid][15]["hour"] == "甲子" for cid in ["FPW-001", "FPW-002", "FPW-011"])
    split = [(r["case"], int(r["row"]), r["ds"], r["hs"]) for r in rows if r["ds"] or r["hs"]]
    expected = [("FPW-015", n, 1, 0) for n in range(3)] + [("FPW-016", 1, 1, 1), ("FPW-017", 1, 1, 0)]
    assert split == (expected if extended else [])
    expected_changes = {
        ("FPW-015", 0): ["ziweiDate", "lifeStars"],
        ("FPW-015", 1): ["ziweiDate", "lifeStars"],
        ("FPW-015", 2): ["ziweiDate", "lifeStars"],
        ("FPW-016", 1): ["day", "hour"],
        ("FPW-017", 1): ["day"],
    }
    different = {(r["case"], int(r["row"])): r["different"] for r in rows if r["different"]}
    assert different == (expected_changes if extended else {})
    return dict(
        winterRows=len(winter), winterUniqueUtc=len({r["utc"] for r in winter}),
        firstWinterUtc=min(r["utc"] for r in winter), lastWinterUtc=max(r["utc"] for r in winter),
        firstWinterOffsetSeconds=round((min(r["instant"] for r in winter) - november).total_seconds(), 3),
        springBracket=[dict(row=int(r["row"]), local=r["local"], utc=r["utc"],
                            year=r["year"], month=r["month"]) for r in (a, b)]
    )


def run(root, base):
    initial = hashes(base)
    summary = json.loads((base / "summary.json").read_text(encoding="utf-8"))
    summaries = {e["id"]: e for e in summary["examples"]}
    inputs = {key: e["input"] for key, e in summaries.items()}
    lines = (base / "changes.jsonl").read_text(encoding="utf-8").splitlines()
    changes = {e["id"]: e for e in map(json.loads, lines)}
    assert len(inputs) == len(summary["examples"]) == len(lines)
    assert len(inputs) in (14, 17) and set(inputs) == set(changes)
    extended = len(inputs) == 17
    rows, grouped = read_rows(base, inputs)
    assert len(rows) == (1841 if extended else 1832)
    assert len({r["instant"] for r in rows}) == (1716 if extended else 1713)

    ref = Reference()
    ref.observe(rows)
    data = calendars(root, rows)
    terms = term_times(ref, data.pop("terms"))
    for key in ["bazi", "reference"]:
        ref.wall_terms(rows, key)
    for r in rows:
        inspect(r, data["gregorian"], extended)

    cases, events = audit_cases(grouped, summaries, changes, extended)
    details = check_boundaries(rows, grouped, terms, extended)
    stats = comparison(rows)
    # Observed maxima rounded up to a whole arcsecond for these fixtures only.
    for key, limit in [("sun", 2), ("moon", 3), ("ascendant", 7), ("midheaven", 6)]:
        assert stats[key + "Arcsec"]["maximum"] < limit, (key, "angular residual")
    totals = dict(
        examples=len(inputs), labels=sum(e["wallMinutes"] for e in summaries.values()),
        skipped=sum(e["skipped"] for e in summaries.values()),
        repeated=sum(e["repeated"] for e in summaries.values()), observations=len(rows),
        unsupported=0, segments=len(events), clockWarnings=sum(r["delta"] != 0 for r in rows),
        termWarnings=sum(bool(r["terms"]) for r in rows)
    )
    if extended:
        totals["boundaryWarnings"] = sum(r["ds"] or r["hs"] for r in rows)
    assert totals == summary["total"]
    counts = Counter(r["delta"] for r in rows)
    assert counts == ({0: 1768, 1: 70, -86400: 3} if extended else {0: 1768, 1: 64})
    assert len(events) == (71 if extended else 64)
    alternate_segments = sum(c["commonClockSegments"] for c in cases)
    assert alternate_segments == (69 if extended else 64)
    totals.update(
        distinctUtc=len({r["utc"] for r in rows}),
        nonEmptyCases=sum(bool(group) for group in grouped.values()),
        distinctZiweiDates=len({r["ziweiDate"] for r in rows}),
        solarRows=sum(r["cfg"]["solar"] for r in rows),
        daySplits=sum(r["ds"] for r in rows), hourSplits=sum(r["hs"] for r in rows),
        clockDeltaSeconds=dict(sorted(counts.items())), commonClockSegments=alternate_segments,
        firstRows=sum(not e["row"] for e in events),
        categoriesOnly=sum(bool(e["changed"]) and not e["breaks"] for e in events),
        clockBreakOnly=sum(bool(e["breaks"]) and not e["changed"] for e in events),
        categoriesAndBreak=sum(bool(e["changed"] and e["breaks"]) for e in events),
        commonClockDifferences=dict(Counter(k for r in rows for k in r["different"]))
    )
    deps = {name: version(name) for name in ("numpy", "skyfield", "skyfield-data", "jplephem", "sgp4")}
    assert hashes(base) == initial, "Window fixtures changed during verification"
    report = dict(
        version=summary["version"], sourceSha256=initial, de421Sha256=KERNEL,
        checkerSha256={name: digest(HERE / name) for name in ["check.py", "calendars.cjs"]},
        pythonPackages=deps, node=data["node"], icu=data["icu"], nodePackages=data["versions"],
        totals=totals, terms=terms, termExamples=details, calendarDates=data["gregorian"],
        absoluteResiduals=stats, exceptions=exceptions(rows), cases=cases
    )
    return report, events, [r["residual"] for r in rows]


def write_csv(file, records):
    with file.open("x", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=list(records[0]), lineterminator="\n")
        writer.writeheader()
        writer.writerows(records)


def main():
    if not __debug__:
        raise RuntimeError("Do not run verification with Python optimization enabled")
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path.cwd(), help="repository root")
    parser.add_argument("--source", type=Path, help="optional archived experiments/window folder")
    parser.add_argument("--write", type=Path, help="new results directory, must not already exist")
    args = parser.parse_args()
    root = args.root.resolve()
    base = (args.source or root / "experiments/window").resolve()
    report, events, residuals = run(root, base)
    if args.write:
        args.write.mkdir(parents=True, exist_ok=False)
        with (args.write / "report.json").open("x", encoding="utf-8") as f:
            json.dump(report, f, ensure_ascii=False, indent=2, allow_nan=False)
            f.write("\n")
        write_csv(args.write / "boundaries.csv", events)
        write_csv(args.write / "residuals.csv", residuals)
    print(json.dumps(report["totals"], ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
