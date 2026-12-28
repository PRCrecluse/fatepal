"""Re-run the independent comparison on the exact FatePal Chart Pairs 1.0.0 input.

This program does not call JavaScript, OpenFate, a web service or the OS zone
database. See README.md for definitions, reference sources and limitations.
"""
import argparse
import csv
import hashlib
import io
import json
from datetime import date, datetime, timedelta, timezone
from importlib.metadata import distribution
from pathlib import Path
from zoneinfo import ZoneInfo, reset_tzpath

import numpy as np
from skyfield.api import load, load_file, wgs84
from skyfield.framelib import ecliptic_frame

HERE = Path(__file__).resolve().parent
PAIRS = HERE.parent / "data" / "pairs.jsonl"
EPHEMERIS = distribution("skyfield-data").locate_file("skyfield_data/data/de421.bsp")
HASHES = {
    PAIRS: "a53318b5febfc01f37f97406bf299eb55457762cf7c7b1a2d6975d7fececacb5",
    EPHEMERIS: "a20a7139da04cbc462454634918e9a9ca69127044e2cc9d4f9c16e238d2deedc",
}
SIGNS = ("Aries Taurus Gemini Cancer Leo Virgo Libra Scorpio Sagittarius "
         "Capricorn Aquarius Pisces").split()
ANGLES = ("sun", "moon", "ascendant", "midheaven")


def pillar(stem, branch=None):
    branch = stem if branch is None else branch
    return "甲乙丙丁戊己庚辛壬癸"[stem % 10] + "子丑寅卯辰巳午未申酉戌亥"[branch % 12]


def pillars(clock, midnight, solar_longitude):
    # 2024 after Spring Commences is 甲辰, zero-based cycle index 40.
    before_spring = clock.month == 1 or (clock.month == 2 and solar_longitude < 315)
    year = clock.year - 2024 + 40 - int(before_spring)
    month = int(((solar_longitude - 315) % 360) // 30)
    # The Hong Kong Observatory 2024 Almanac labels 28 August 甲子.
    day = (clock.date() - date(2024, 8, 28)).days
    hour_branch = (clock.hour + 1) // 2 % 12
    hour_day = day + int(clock.hour == 23)
    # In this edition, the hour stem uses the next day at 23:xx in both modes.
    day_index = day if midnight else hour_day
    placement = clock.date() + timedelta(days=day_index - day)
    return [
        pillar(year), pillar(2 * year + 2 + month, 2 + month),
        pillar(day_index), pillar(2 * hour_day + hour_branch, hour_branch),
    ], placement.isoformat()


def intersections(t, lat, lon):
    """Cross planes in the true ecliptic frame of date, choosing the intended half."""
    local = wgs84.latlon(lat, lon).rotation_at(t)
    _, east, up = local @ ecliptic_frame.rotation_at(t).T

    def longitude(normal, facing):
        ray = np.cross(normal, [0, 0, 1])
        if abs(ray @ facing) < 1e-12:
            raise ValueError("Degenerate intersection")
        if ray @ facing < 0:
            ray = -ray
        return float(np.degrees(np.arctan2(ray[1], ray[0])) % 360)

    return longitude(up, east), longitude(east, up)


def winter_crossing(ts, de):
    """UTC at which apparent geocentric solar longitude reaches 225° in Nov 2021."""
    def longitude(second):
        t = ts.utc(2021, 11, 7, 4, 0, second)
        sun = de["earth"].at(t).observe(de["sun"]).apparent()
        return sun.frame_latlon(ecliptic_frame)[1].degrees

    low, high = 0.0, 3600.0
    assert longitude(low) < 225 < longitude(high)
    for _ in range(26):
        mid = (low + high) / 2
        if longitude(mid) < 225:
            low = mid
        else:
            high = mid
    return ts.utc(2021, 11, 7, 4, 0, high).utc_iso(places=0)


def verify_side(ts, de, pair, side, key, fold):
    x, published = pair[side], pair[key]
    wall = datetime.fromisoformat(x["date"] + "T" + x["time"])
    instant = wall.replace(tzinfo=timezone(timedelta(hours=x["offset"]))).astimezone(timezone.utc)
    assert datetime.fromisoformat(published["instant"]) == instant
    if pair["zone"]:
        zone = ZoneInfo(pair["zone"])
        local = wall.replace(tzinfo=zone, fold=fold)
        assert local.astimezone(timezone.utc) == instant
        assert instant.astimezone(zone).replace(tzinfo=None) == wall
        assert instant.astimezone(zone).fold == fold
    t = ts.from_datetime(instant)
    earth, moon = de["earth"], de["moon"]
    sun = earth.at(t).observe(de["sun"]).apparent()
    slon = float(sun.frame_latlon(ecliptic_frame)[1].degrees)
    # EclipticGeoMoon supplies a geometric direction. Do not mix in light time.
    mlon = float((moon - earth).at(t).frame_latlon(ecliptic_frame)[1].degrees)
    asc, mc = intersections(t, x["latitude"], x["longitude"])
    clock = wall
    if x["solar"]:
        ra = sun.radec(epoch="date")[0].hours
        hours = (12 + t.gast + x["longitude"] / 15 - ra) % 24
        # All corrections in these fixtures are less than twelve hours.
        delta = (hours - wall.hour - wall.minute / 60 + 12) % 24 - 12
        clock += timedelta(hours=delta)
    clocks = [datetime.fromisoformat(published[k]) for k in ("baziClock", "ziweiClock")]
    if not x["solar"]:
        assert clocks == [clock, clock]
    expected, placement = pillars(clock, x["midnight"], slon)
    discrepancies = [name for name, a, b in zip(
        ["year", "month", "day", "hour"], published["pillars"].split(), expected, strict=True
    ) if a != b]
    assert published["day"] == expected[2] and published["hour"] == expected[3]
    assert published["ziweiDate"] == placement
    assert published["ascendantSign"] == SIGNS[int(asc // 30)]
    row = {
        "id": pair["id"], "side": side.upper(), "topic": pair["topic"],
        "utc": instant.isoformat().replace("+00:00", "Z"),
        "zone": pair["zone"] or "", "fold": fold if pair["zone"] else "",
        "publishedPillars": published["pillars"], "instantPillars": " ".join(expected),
        "differentPillars": ",".join(discrepancies), "placementDate": placement,
        "ascendantSign": published["ascendantSign"],
    }
    for name, degree in zip(ANGLES, [slon, mlon, asc, mc], strict=True):
        row[name + "RefDeg"] = round(degree, 7)
        delta = (published[name] - degree + 180) % 360 - 180
        row[name + "DeltaArcsec"] = round(delta * 3600, 5)
    for name, value in zip(["bazi", "ziwei"], clocks, strict=True):
        row[name + "DeltaSeconds"] = round((value - clock).total_seconds(), 5) if x["solar"] else ""
    row["ziweiMinusBaziSeconds"] = int((clocks[1] - clocks[0]).total_seconds()) if x["solar"] else ""
    return row


def summary(rows, crossing):
    def errors(column):
        values = [abs(row[column]) for row in rows if row[column] != ""]
        percentiles = np.percentile(values, [50, 95, 100], method="linear")
        return dict(n=len(values), **dict(zip(
            ["median", "p95", "max"], [round(float(n), 3) for n in percentiles], strict=True
        )))

    def ids(column):
        return [row["id"] + "-" + row["side"] for row in rows if row[column]]

    return {
        "pairs": len(rows) // 2, "sides": len(rows),
        "zoneSides": sum(bool(row["zone"]) for row in rows),
        "solarClockSides": sum(row["baziDeltaSeconds"] != "" for row in rows),
        "winter225UTC": crossing, "differentPillars": ids("differentPillars"),
        "differentClocks": ids("ziweiMinusBaziSeconds"),
        "absoluteArcseconds": {name: errors(name + "DeltaArcsec") for name in ANGLES},
        "absoluteSeconds": {name: errors(name + "DeltaSeconds") for name in ["bazi", "ziwei"]},
    }


def main():
    if not __debug__:
        raise RuntimeError("Run Python without -O to keep the validation checks enabled.")
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true", help="replace the three published outputs")
    args = parser.parse_args()
    for path, wanted in HASHES.items():
        if hashlib.sha256(path.read_bytes()).hexdigest() != wanted:
            raise ValueError(f"Unexpected input digest for {path.name}")
    # Force the pinned tzdata wheel. Skyfield supplies its own built-in timescale.
    reset_tzpath([])
    ZoneInfo.clear_cache()
    ts = load.timescale(builtin=True)
    de = load_file(str(EPHEMERIS))
    pairs = [json.loads(line) for line in PAIRS.read_text(encoding="utf-8").splitlines()]
    assert len(pairs) == 168
    rows = [verify_side(ts, de, pair, *args) for pair in pairs
            for args in [("a", "left", 0), ("b", "right", 1)]]
    results = summary(rows, winter_crossing(ts, de))
    assert results["differentPillars"] == [f"FPX-{n}-{s}" for n in ("049", "053") for s in "AB"]
    assert all(row["differentPillars"] in ("", "month") for row in rows)
    assert all(row["ziweiMinusBaziSeconds"] in ("", 0, 1) for row in rows)
    assert len(results["differentClocks"]) == 11
    assert results["zoneSides"] == 48 and results["solarClockSides"] == 24
    buffer = io.StringIO()
    writer = csv.DictWriter(buffer, fieldnames=list(rows[0]), lineterminator="\n")
    writer.writeheader()
    writer.writerows(rows)
    files = {"rows.csv": buffer.getvalue(), "results.json": json.dumps(results, indent=2) + "\n"}
    files["rows.jsonl"] = "".join(json.dumps(row, ensure_ascii=False) + "\n" for row in rows)
    for name, value in files.items():
        path = HERE / name
        if args.write:
            path.write_bytes(value.encode("utf-8"))
        elif path.read_text(encoding="utf-8") != value:
            raise ValueError(f"Difference in {name}. Compare numeric precision and library versions.")
    print(files["results.json"], end="")
    print("Updated" if args.write else "Matched", "336 rows and the published summary.")


if __name__ == "__main__":
    main()
