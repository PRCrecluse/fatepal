"""Follow a fixed Chart Pairs ID through four published datasets.

Python 3.12 and PyArrow. Local ZIP only. No extraction or remote code.
See TRACE.md for the differences between a source call and a distinct input.
"""
# SPDX-License-Identifier: MIT
from argparse import ArgumentParser
from collections import Counter
from datetime import datetime
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

import pyarrow.parquet as pq

ARCHIVE = "FatePal-HuggingFace-10-Datasets-and-Space.zip"
EXPECTED = "d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827"
PIN = "https://github.com/PRCrecluse/fatepal/releases/tag/dataset-guide-v1.0.0"
CATALOG = "https://prcrecluse.github.io/fatepal/datasets/catalog.json"
SPECS = {
    "pairs": ("chart-pairs", "test", "id"),
    "side_checks": ("chart-pairs", "side_checks", "id"),
    "hours": ("chart-pairs", "hours", "placement probeBranch"),
    "mcp_checks": ("chart-pairs", "mcp_checks", "id"),
    "clock_references": ("mcp-clock-settings", "references", "case"),
    "clock_settings": ("mcp-clock-settings", "settings", "input_id profile"),
    "palace_charts": ("ziwei-palaces", "chart_pairs", "case"),
    "palace_reference": ("ziwei-palaces", "reference", "sample"),
    "placements": ("ziwei-palaces", "placements", "id"),
    "life_body": ("ziwei-palaces", "life_body", "life body"),
    "triplets": ("ziwei-palaces", "triplets", "life body wenchang"),
    "repeat_windows": ("repeated-birth-times", "windows", "id"),
    "repeat_readings": ("repeated-birth-times", "readings", "id time profile side"),
    "repeat_comparisons": ("repeated-birth-times", "comparisons", "id time profile"),
    "repeat_reference": ("repeated-birth-times", "reference", "id time side"),
}


def require(condition, detail):
    if not condition:
        raise ValueError(detail)


def utc(value):
    return datetime.fromisoformat(value.replace("Z", "+00:00"))


def load(path):
    digest = sha256()
    tables, meta = {}, {}
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            digest.update(chunk)
        require(digest.hexdigest() == EXPECTED, "Use the unchanged ZIP from " + PIN)
        with ZipFile(f) as archive:
            for table, (ds, file, keys) in SPECS.items():
                member = f"fatepal-{ds}/{file}.parquet"
                raw = archive.read(member)
                lookup = {}
                for i, row in enumerate(pq.read_table(BytesIO(raw)).to_pylist(), 1):
                    key = tuple(row[k] for k in keys.split())
                    require(None not in key and key not in lookup, (member, key))
                    lookup[key] = i, row
                tables[table] = lookup
                meta[table] = dict(file=member, rows=len(lookup), sha256=sha256(raw).hexdigest())
    origins = {}
    for i, request in tables["mcp_checks"].values():
        require(request["frequency"] == len(request["source_calls"]), request["id"])
        for key in request["source_calls"]:
            require(key not in origins, key)
            origins[key] = request["id"]
    require(len(origins) == 4032, "unexpected source calls")
    return tables, meta, origins


def trace(tables, origins, case):
    refs = {}

    def take(name, *key):
        pos, row = tables[name][key]
        refs.setdefault(name, []).append(pos)
        return row

    s = take("side_checks", case)
    pair, side = s["pair"], s["side"]
    src = take("pairs", pair)
    birth = src[side.lower()]
    chart = src["left" if side == "A" else "right"]
    other = src["right" if side == "A" else "left"]
    ref = take("clock_references", case)
    setup = take("clock_settings", ref["input_id"], ref["profile"])
    profile = ("solar_" if birth["solar"] else "civil_") + ("00" if birth["midnight"] else "23")
    require(ref["profile"] == profile and s["dayBoundary"] == profile[-2:] + ":00", case)
    # The 336 FPX clock references omit the optional zone, including all 48
    # repeated-hour sides. Retain the zone from the source pair, when present.
    require(ref["zone"] is None and s["solar"] == birth["solar"], case)
    require(utc(chart["instant"]) == utc(setup["utc"]), case)
    for key in ("date", "time", "offset", "longitude", "latitude", "gender"):
        require(birth[key] == setup[key], (case, key))
    for k, name in (("pillars", "pillars"), ("baziClock", "bazi_clock"),
                    ("ziweiClock", "ziwei_clock"), ("ziweiDate", "ziwei_date")):
        require(chart[k] == s[k] == setup[name], (case, name))
    for key in ("life", "body"):
        require(chart[key + "Branch"] == s[key] == setup[key], (case, key))
    dated = take("palace_reference", case)
    link = take("palace_charts", pair)
    require(link[side.lower() + "_ref"] == refs["palace_reference"][0], case)
    require(link[side.lower() + "_id"] == dated["id"] == s["placement"] == s["aligned"], case)
    require(s["ziweiDate"] == dated["placementDate"], case)
    placement = take("placements", dated["id"])
    for key in ("life", "body", "wenchang", "month", "hour"):
        require(placement[key] == s[key] == dated[key], (case, key))
    clues = (s["life"], s["body"])
    two = take("life_body", *clues)
    three = take("triplets", *clues, s["wenchang"])
    pool = [two["first"], two["second"]]
    require(two["count"] == 2 and s["placement"] in pool and three["id"] == s["placement"], case)
    requests = []
    for origin, pillar in (("own", chart["hour"]), ("swap", other["hour"])):
        require(pillar == s["hourPillar" if origin == "own" else "crossPillar"], case)
        probe = take("hours", s["placement"], pillar[1])
        require(probe["selected"] == s["aligned" if origin == "own" else "crossed"], case)
        for count in (2, 3):
            prior = pool if count == 2 else [three["id"]]
            match = probe["selected" if count == 2 else "withWenchang"]
            for basis in ("unknown", "separate", "shared"):
                source = f"{case}-{count}-{origin}-{basis}"
                r = take("mcp_checks", origins[source])
                require((r["life"], r["body"]) == clues, source)
                require(r["wenchang"] == (s["wenchang"] if count == 3 else None), source)
                require(r["basis"] == basis and r["hour_pillar"] == pillar, source)
                expected = [match] if match else []
                require(r["same_branch"] == expected and r["prior_count"] == len(prior), source)
                require(r["matches"] == (expected if basis == "shared" else prior), source)
                requests.append(dict(call=source, request=r["id"], retained=r["matches"]))
    repeated = None
    if src["topic"] == "fold":
        t = birth["time"]
        window = take("repeat_windows", pair)
        reading = take("repeat_readings", pair, t, profile, side)
        compare = take("repeat_comparisons", pair, t, profile)
        independent = take("repeat_reference", pair, t, side)
        require(window["zone"] == src["zone"] == reading["zone"] == independent["zone"], case)
        require(window["sample"] == t and compare["sample"] and profile == "civil_00", case)
        require(utc(reading["utc"]) == utc(independent["utc"]) == utc(chart["instant"]), case)
        require(reading["offset"] == independent["offset"] == birth["offset"], case)
        require(reading["rising"] == chart["ascendantSign"], case)
        for k in ("life", "body", "pillars", "bazi_clock", "ziwei_clock"):
            require(reading[k] == setup[k], (case, k))
        repeated = dict(zone=window["zone"], offset=reading["offset"], utc=reading["utc"],
                        rising=reading["rising"], reference=independent["civil_pillars"],
                        same_pillars=reading["pillars"] == independent["civil_pillars"])
    return dict(case=case, input_id=ref["input_id"], profile=profile,
                bazi_clock=s["baziClock"], ziwei_clock=s["ziweiClock"], pillars=s["pillars"],
                proposed=other["hour"], life=s["life"], body=s["body"], wenchang=s["wenchang"],
                candidates=pool, placement=s["placement"], repeated=repeated,
                requests=requests, rows=refs)


def build(path):
    tables, meta, origins = load(path)
    cases = [trace(tables, origins, key) for key, in tables["side_checks"]]
    calls = [r for c in cases for r in c["requests"]]
    require(len(cases) == 336 and len(calls) == len(origins), "incomplete trace")
    require(set(origins) == {r["call"] for r in calls}, "source coverage")
    counts = Counter(r["request"] for r in calls)
    require(counts == {k: r["frequency"] for (k,), (_, r) in tables["mcp_checks"].items()},
            "frequency mismatch")
    folds = [r["repeated"] for r in cases if r["repeated"]]
    summary = dict(sides=len(cases), inputs=len({c["input_id"] for c in cases}),
                   placements=len({c["placement"] for c in cases}), calls=len(calls),
                   distinct=len(counts), repeated_sides=len(folds),
                   repeat_reference_disagreements=sum(not c["same_pillars"] for c in folds))
    return dict(schema="fatepal/case-traces/1", release=PIN, archive=ARCHIVE, sha256=EXPECTED,
                catalog=CATALOG, row_base=1, summary=summary, sources=meta, cases=cases,
                license="https://creativecommons.org/licenses/by/4.0/",
                credit=("FatePal contributors. Adapted and joined from Chart Pairs, MCP Clock "
                        "Settings, Repeated Birth Times and Zi Wei Palaces. Credit OpenFate "
                        "Engineering, OpenFate, SylarLong and iztro contributors, 6tail and Don Cross."),
                notice=PIN.replace("/releases/tag/", "/blob/") + "/huggingface/catalog/NOTICE.md")


def main():
    args = ArgumentParser(description=__doc__)
    args.add_argument("--archive", type=Path, default=Path(ARCHIVE))
    mode = args.add_mutually_exclusive_group()
    mode.add_argument("--case", default="FPX-025-A", metavar="FPX-001-A")
    mode.add_argument("--summary", action="store_true")
    mode.add_argument("--all", action="store_true", help="emit the complete reproducible JSON")
    opts = args.parse_args()
    result = build(opts.archive)
    if opts.summary:
        result = result["summary"]
    elif not opts.all:
        hits = [c for c in result["cases"] if c["case"] == opts.case]
        if not hits:
            args.error("Use one of FPX-001-A through FPX-168-B")
        result["cases"] = hits
    print(json.dumps(result, ensure_ascii=False, sort_keys=True, allow_nan=False,
                     **({"separators": (",", ":")} if opts.all else {"indent": 2})))


if __name__ == "__main__":
    main()
