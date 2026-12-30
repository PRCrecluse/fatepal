# SPDX-License-Identifier: MIT
"""Independent time-zone, solar-clock, term and angle checks on 24 local dates.

Run in the repository with verification/requirements.txt installed. This script uses
the archived observations only to select locations, years and dates. No JS bundle,
JavaScript results, network request or system time-zone rules are used.
"""
from __future__ import annotations

import csv
from datetime import datetime, timedelta, timezone
from hashlib import sha256
from importlib.metadata import version
import json
from pathlib import Path
import sys

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(ROOT))
from verification import check as reference

UTC = timezone.utc
ONE = timedelta(minutes=1)


def local_day(day: str, zone: str):
    """Test both fold values, requiring an actual round trip to this wall minute."""
    name = reference.ZoneInfo(zone)
    zero = datetime.fromisoformat(day)
    for minute in range(1440):
        wall = zero + minute * ONE
        instants = []
        for fold in (0, 1):
            point = wall.replace(tzinfo=name, fold=fold).astimezone(UTC)
            back = point.astimezone(name)
            if back.replace(tzinfo=None) == wall and back.fold == fold:
                instants.append(point)
        assert instants == sorted(set(instants))
        yield wall, instants


def angles(ts, de, utc, wall, latitude, longitude):
    t = ts.from_datetime(utc)
    sun = de["earth"].at(t).observe(de["sun"]).apparent()
    slon = float(sun.frame_latlon(reference.ecliptic_frame)[1].degrees)
    ra = float(sun.radec(epoch="date")[0].hours)
    hours = (12 + t.gast + longitude / 15 - ra) % 24
    diff = (hours - wall.hour - wall.minute / 60 + 12) % 24 - 12
    solar = wall + timedelta(hours=float(diff))
    asc, mc = reference.intersections(t, latitude, longitude)
    return slon, solar, asc, mc


def rows(ts, de, cases):
    for entry in cases:
        zone, x = entry["zone"], entry["a"]
        count = 0
        for wall, points in local_day(x["date"], zone):
            assert points  # the dates in this suite are rollbacks
            if len(points) == 1:
                continue
            count += 1
            for side, point in zip("AB", points, strict=True):
                slon, solar, asc, mc = angles(ts, de, point, wall, x["latitude"], x["longitude"])
                utc_offset = (wall - point.replace(tzinfo=None)).total_seconds() / 3600
                civil_pillars, civil_day = reference.pillars(wall, True, slon)
                solar_pillars, solar_day = reference.pillars(solar, True, slon)
                yield dict(
                    id=entry["id"], time=wall.strftime("%H:%M"), side=side, date=x["date"],
                    zone=zone, offset=utc_offset, utc=point.isoformat().replace("+00:00", "Z"),
                    solar_clock=solar.isoformat(timespec="milliseconds"),
                    sun_deg=round(slon, 7), asc_deg=round(asc, 7), mc_deg=round(mc, 7),
                    rising=reference.SIGNS[int(asc // 30)],
                    civil_pillars=" ".join(civil_pillars), solar_pillars=" ".join(solar_pillars),
                    civil_date=civil_day, solar_date=solar_day,
                )
        print(entry["id"], count, flush=True)
        assert count == (30 if zone == "Australia/Lord_Howe" else 60)


def main(out):
    if not __debug__:
        raise RuntimeError("Run without -O")
    req = ROOT / "verification/requirements.txt"
    packages = dict(line.split("==") for line in req.read_text().splitlines() if "==" in line)
    assert all(version(k) == v for k, v in packages.items())
    for path, digest in reference.HASHES.items():
        assert sha256(path.read_bytes()).hexdigest() == digest
    reference.reset_tzpath([])
    reference.ZoneInfo.clear_cache()
    ts = reference.load.timescale(builtin=True)
    de = reference.load_file(str(reference.EPHEMERIS))
    cases = [json.loads(s) for s in reference.PAIRS.read_text(encoding="utf-8").splitlines()]
    chosen = [c for c in cases if c["topic"] == "fold"]
    assert len(chosen) == 24
    table = list(rows(ts, de, chosen))
    assert len(table) == len({(r["id"], r["time"], r["side"]) for r in table}) == 2640
    evidence = dict(
        packages=packages, pairs_sha256=reference.HASHES[reference.PAIRS],
        ephemeris_sha256=reference.HASHES[reference.EPHEMERIS],
        winter_2021_utc=reference.winter_crossing(ts, de),
        local_minutes_scanned=len(chosen)*1440,
        repeated_minutes=len(table)//2,
        distinct_utc=len({r["utc"] for r in table}),
        candidates=len(table),
    )
    out.mkdir()
    with (out / "reference.csv").open("x", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(table[0]), lineterminator="\n")
        w.writeheader()
        w.writerows(table)
    (out / "source.json").write_text(json.dumps(evidence, indent=2)+"\n", encoding="utf-8")
    print(evidence)


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Supply a new output directory.")
    main(Path(sys.argv[1]))
