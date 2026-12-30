"""Locate the ten source tables behind FatePal's 168 paired comparisons.

Use four local release archives or folders containing the original Parquet files.
All offsets are zero based. No downloads and no dynamic code from archives.
"""
# SPDX-License-Identifier: MIT
import argparse
from collections import Counter, defaultdict
from datetime import datetime, timedelta
from hashlib import sha256
from io import BytesIO
import json
from math import floor
from pathlib import Path
import sys
from zipfile import BadZipFile, ZipFile

HERE = Path(__file__).resolve().parent
CATALOG_SHA = "2ad6f5e11200a3f8ba6658b2a83ed127d7487d3a0463508670084a8fa729eef9"
VERSION = "fatepal-case-rows/1"
ORDER = ("pairs", "inputs", "rules", "evaluations", "endpoints", "birth_seconds",
         "ziwei_layers", "transit_aspects", "ziwei_borrowing", "house_placements")
WIDTH = (1, 1, 147, 147, 1, 60, 20, 120, 12, 10)
STATES = ("match", "matched", "miss", "outside", "needs-input", "review")
BODIES = ("Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto")
LAYERS = ("natal", "decadal", "age", "yearly", "monthly")
MARKS = ("祿", "權", "科", "忌")
# Read the audit fields only. A single requested raw row is read separately.
PROJECT = {
    "evaluations": "id side system rule status other_status status_changed",
    "rules": "system rule name",
    "birth_seconds": "endpoint_id pair_id side second utc onset status reason run_index",
    "ziwei_layers": "endpoint_id pair_id side layer target_date mark seat_index seat_branch state star",
    "transit_aspects": ("endpoint_id pair_id side row_index target_utc transit natal "
                        "aspect deviation_deg in_orb trend phase"),
}


def check(condition, label):
    if not condition:
        raise ValueError(label)


def digest(data):
    return sha256(data).hexdigest()


def encode(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(",", ":"), allow_nan=False)


def catalog():
    file = HERE / "catalog.json"  # The portable kit also works outside a Git checkout.
    if not file.exists():
        file = HERE.parent.parent / "web/datasets/catalog.json"
    content = file.read_bytes()
    check(digest(content) == CATALOG_SHA, "Use the catalog shipped with this version.")
    data = json.loads(content)
    check(data["split"] == "test", "Unexpected data split")
    return data


class Sources:
    """All rows come from exact, immutable files. No joins by position alone."""
    def __init__(self, root, zipped):
        import pyarrow.parquet as pq
        self.pq = pq
        data = catalog()
        self.files = {}
        self.tables = {}
        self.datasets = {}
        self.metas = {}
        for name in ORDER:
            table = data["tables"][name]
            group = table["collection"]
            item = data["datasets"][group]
            self.datasets[group] = item
            self.metas[name] = {key: table[key] for key in
                                ("file", "rows", "collection", "sha256", "config", "key")}
        for group, meta in self.datasets.items():
            archive = None
            if zipped:
                path = root / meta["url"].rsplit("/", 1)[-1]
                binary = path.read_bytes()
                check(len(binary) == meta["bytes"] and digest(binary) == meta["sha256"],
                      "Unexpected archive " + path.name)
                archive = ZipFile(BytesIO(binary))
            try:
                for name, row in self.metas.items():
                    if row["collection"] != group:
                        continue
                    member = meta["folder"] + "/" + row["file"]
                    buf = archive.read(member) if zipped else (root / member).read_bytes()
                    check(digest(buf) == row["sha256"], "Unexpected Parquet file " + member)
                    reader = pq.ParquetFile(BytesIO(buf))
                    check(reader.metadata.num_rows == row["rows"] and
                          reader.schema_arrow.names == data["tables"][name]["columns"], member)
                    self.files[name] = reader
                    cols = PROJECT[name].split() if name in PROJECT else None
                    self.tables[name] = reader.read(columns=cols).to_pylist()
            finally:
                if archive is not None:
                    archive.close()

    def raw(self, name, offset):
        """Read one zero-based row without assuming a single Parquet row group."""
        rd = self.files[name]
        check(0 <= offset < rd.metadata.num_rows, "Offset outside table")
        pos = offset
        for i in range(rd.metadata.num_row_groups):
            size = rd.metadata.row_group(i).num_rows
            if pos < size:
                return rd.read_row_group(i).slice(pos, 1).to_pylist()[0]
            pos -= size
        raise ValueError("Offset outside row groups")


def spans(rows, key, width):
    by = {}
    for pos, item in enumerate(rows):
        name = key(item)
        if name not in by:
            by[name] = [pos, 0]
        start, n = by[name]
        check(pos == start + n, f"Disjoint rows for {name}")
        by[name][1] += 1
    check(all(n == width for _, n in by.values()), f"Expected {width} rows per key")
    return {k: pair[0] for k, pair in by.items()}


def aliases(rows, width, ids):
    """Two charts can be equivalent for one calculation and distinct for another."""
    out = {}
    representatives = spans(rows, lambda v: v["chart_id"], width)
    for chart, first in representatives.items():
        group = rows[first:first + width]
        names = group[0]["aliases"]
        check(names and chart == names[0], "Invalid representative " + chart)
        check(all(v["aliases"] == names for v in group), "Inconsistent aliases " + chart)
        for name in names:
            check(name not in out, "Duplicate alias " + name)
            out[name] = first
    check(set(out) == ids, "Chart aliases do not cover the fixed inputs")
    return out, set(representatives)


def moment(s):
    return datetime.fromisoformat(s.replace("Z", "+00:00"))


def identity(r):
    return r["id"] + "-" + r["side"].upper()


def star_fields(stars):
    return [(r["name"], r["transformation"]) for r in stars]


def palace_notes(endpoint, group, result):
    chart = endpoint["ziwei"]
    names = []
    for idx, r in enumerate(group):
        p = chart["palaces"][idx]
        check(idx == r["palace_index"] == p["index"] and r["branch"] == p["branch"]
              and r["native_name"] == p["name"] and r["stem"] == p["stem"], "Palace " + r["chart_id"])
        check(r["is_life"] == (idx == chart["lifePalaceIndex"]) and
              r["is_body"] == (idx == chart["bodyPalaceIndex"]), "Life and body indices")
        for a, b in (("majorStars", "major_stars"), ("minorStars", "minor_stars")):
            check(star_fields(p[a]) == star_fields(r[b]), "Star list " + r["chart_id"])
        check(r["opposite"] == (idx + 6) % 12 and r["empty"] == (not r["major_stars"]), "Empty palace")
        source = r["opposite"] if r["empty"] else idx
        source_names = [v["name"] for v in group[source]["major_stars"]]
        check(r["source_index"] == source and r["source_names"] == source_names,
              "Borrowing source " + r["chart_id"])
        names.append([r["native_name"], r["branch"], source, source_names,
                      [star["name"] for star in r["auxiliary_stars"]]])
    check(names[chart["lifePalaceIndex"]][1] == result["lifeBranch"]
          and names[chart["bodyPalaceIndex"]][1] == result["bodyBranch"], "Palace branch")
    return dict(id=group[0]["chart_id"], aliases=group[0]["aliases"],
                life=chart["lifePalaceIndex"], body=chart["bodyPalaceIndex"], palaces=names)


def house_notes(endpoint, group):
    birth = endpoint["natal"]
    asc = birth["angles"]["ascendant"]
    values = []
    for idx, r in enumerate(group):
        p = birth["positions"][idx]
        check(r["utc"] == endpoint["birth_utc"] and r["latitude"] == endpoint["latitude"]
              and r["longitude"] == endpoint["longitude"], "House coordinates")
        check(idx == r["body_index"] and r["body"] == BODIES[idx] == p["body"]
              and p["longitude"] == r["body_deg"] and asc == r["asc_deg"], "Natal coordinates")
        whole = (floor(r["body_deg"] / 30) - floor(asc / 30)) % 12 + 1
        equal = floor(((r["body_deg"] - asc) % 360) / 30) + 1
        check(whole == r["whole_house"] and equal == r["equal_house"]
              and r["changed"] == (whole != equal), "House calculation")
        values.append([whole, equal, r["body_deg"]])
    return dict(id=group[0]["chart_id"], aliases=group[0]["aliases"], asc=asc, houses=values)


def clocks(pair, side, inp, e, result):
    key = identity(inp)
    fields = pair[side]
    check(fields == {k: inp[k] for k in fields} and inp["side"] == side, "Fixture " + key)
    check(e["side"] == side.upper() and pair["id"] == inp["id"] == e["pair_id"]
          and e["endpoint_id"] == key, "Input side " + key)
    check([inp["changed_input"]] == pair["changedInputs"]
          and pair["topic"] == inp["topic"] and pair["zone"] == inp["zone"], "Input topic " + key)
    check(all(e[k] == inp[k] for k in ("topic", "zone", "longitude", "latitude", "gender", "solar", "midnight")),
          "Input parameters " + key)
    check(e["birth_date"] == inp["date"] and e["birth_time"] == inp["time"]
          and e["offset_min"] == 60 * inp["offset"], "Local time " + key)
    occurrence = None if inp["fold"] is None else inp["fold"] + 1
    check(e["fold_occurrence"] == occurrence, "Occurrence " + key)
    wall = moment(inp["date"] + "T" + inp["time"])
    utc = moment(e["birth_utc"])
    check(utc == moment(result["instant"]) == moment(inp["instant"]) and
          utc.replace(tzinfo=None) == wall - timedelta(minutes=e["offset_min"]), "Instant " + key)
    check(result["baziClock"] == inp["bazi_clock"] == e["pillar_clock"]
          and result["ziweiClock"] == inp["ziwei_clock"] == e["ziwei_clock"]
          and result["ziweiDate"] == inp["ziwei_date"] == e["placement_date"]
          and result["pillars"] == inp["four_pillars"] == e["pillars"]
          and e["pillars"].split()[2:] == [result["day"], result["hour"]], "Chart clocks " + key)
    check(moment(e["pillar_clock"]) + timedelta(seconds=inp["clock_delta_seconds"]) == moment(e["ziwei_clock"]),
          "Clock shift " + key)
    check(inp["onset_status"] == e["cycle_status"] and inp["onset_reason"] == e["cycle_reason"],
          "Onset status " + key)
    return utc


def evaluations(rules, group, other, result):
    matches = defaultdict(set)
    values = []
    for definition, row, peer in zip(rules, group, other):
        system, rule, _ = definition
        state = row["status"]
        check([row["system"], row["rule"]] == [system, rule], "Definition " + rule)
        check(row["other_status"] == peer["status"] and
              row["status_changed"] == (state != peer["status"]), "Paired state " + rule)
        if state in ("match", "matched"):
            matches[system].add(rule)
        values.append(str(STATES.index(state)))
    for system in ("bazi", "ziwei", "western"):
        check(sorted(matches[system]) == sorted(result[system + "Matches"]), system + " match list")
    return "".join(values)


def timeline(e, utc, rows):
    key = e["endpoint_id"]
    for second, r in enumerate(rows):
        check(r["second"] == second and moment(r["utc"]) == utc + timedelta(seconds=second),
              "Second " + key)
        check(r["status"] == e["cycle_status"] and r["reason"] == e["cycle_reason"]
              and (r["onset"] is not None) == (r["status"] == "CALCULATED"), "Onset " + key)
    check(sum(r["onset"] is not None for r in rows) == e["seconds_calculated"]
          and len({r["onset"] for r in rows if r["onset"] is not None}) == e["distinct_onsets"]
          and rows[0]["onset"] == e["first_onset"]
          and {r["run_index"] for r in rows} == set(range(e["runs"])), "Onset summary " + key)
    return dict(status=e["cycle_status"], reason=e["cycle_reason"], first=e["first_onset"],
                last=rows[-1]["onset"], calculated=e["seconds_calculated"], runs=e["runs"])


def timing(e, layers, aspects):
    key = e["endpoint_id"]
    for n, r in enumerate(layers):
        check(r["target_date"] == "2025-08-09" and r["mark"] == MARKS[n % 4]
              and r["layer"] == LAYERS[n // 4], "Transformation " + key)
        check(e["ziwei"]["palaces"][r["seat_index"]]["branch"] == r["seat_branch"],
              "Transformation branch " + key)
    natal = BODIES + ("Ascendant", "Midheaven")
    check({(x["transit"], x["natal"]) for x in aspects} ==
          {(a, b) for a in BODIES for b in natal}, "Aspect coverage " + key)
    check(all(n == r["row_index"] and r["target_utc"] == "2025-08-09T04:00:00Z"
              for n, r in enumerate(aspects)), "Aspect target " + key)
    check(sum(r["in_orb"] for r in aspects) == e["in_orb_count"], "Aspect count " + key)
    closest = min(aspects, key=lambda x: abs(x["deviation_deg"]))
    return dict(decadal=layers[4]["state"], in_orb=e["in_orb_count"],
                closest={k: closest[k] for k in ("row_index", "transit", "natal", "aspect",
                                                  "deviation_deg", "in_orb", "trend", "phase")})


def metrics(records, z, h, endpoints):
    both = len(z & h)
    shared = Counter()
    simplified = defaultdict(set)
    for k, entry in records.items():
        simplified[encode(endpoints[k]["ziwei"])].add(entry["ziwei"])
        if k.endswith("A"):
            peer = records[k[:-1] + "B"]
            same_z = entry["ziwei"] == peer["ziwei"]
            same_h = entry["houses"] == peer["houses"]
            shared[("both" if same_h else "ziwei") if same_z else ("houses" if same_h else "neither")] += 1
    return dict(direct_both=both, lost_if_direct=len(records)-both, ziwei_only=len(z-h), houses_only=len(h-z),
                neither=len(records)-len(z|h), resolved=len(records),
                different_ids=sum(r["ziwei"] != r["houses"] for r in records.values()),
                shared_within_pair=dict(shared), projected_ziwei=len(simplified),
                merged_by_projection=[sorted(v) for v in simplified.values() if len(v) > 1],
                unavailable=[k for k, r in records.items() if r["onset"]["status"] == "UNAVAILABLE"],
                changed_rules=sum(r["changes"] for k, r in records.items() if k.endswith("A")))


def build(src):
    t = src.tables
    by = {"pairs": spans(t["pairs"], lambda r: r["id"], 1),
          "inputs": spans(t["inputs"], identity, 1),
          "evaluations": spans(t["evaluations"], identity, 147)}
    rules = [[r["system"], r["rule"], r["name"]] for r in t["rules"]]
    check(len(rules) == len({tuple(r[:2]) for r in rules}) == 147, "Rule dictionary")
    pairs = sorted(by["pairs"])
    check(pairs == [f"FPX-{n:03}" for n in range(1, 169)], "Pair keys")
    keys = [p + "-" + side for p in pairs for side in ("A", "B")]
    ids = set(keys)
    for i in range(4, 8):
        by[ORDER[i]] = spans(t[ORDER[i]], lambda r: r["endpoint_id"], WIDTH[i])
    by["ziwei_borrowing"], z = aliases(t["ziwei_borrowing"], 12, ids)
    by["house_placements"], h = aliases(t["house_placements"], 10, ids)
    check(all(set(by[k]) == ids for k in ORDER[1:] if k != "rules"), "Different endpoint keys")

    records, charts, houses, endpoints = {}, {}, {}, {}
    for key in keys:
        pair_id, side = key[:-2], key[-1].lower()
        other = pair_id + ("-B" if side == "a" else "-A")
        offsets = [by["pairs"][pair_id] if k == "pairs" else 0 if k == "rules" else by[k][key]
                   for k in ORDER]
        groups = {k: t[k][n:n+w] for k, n, w in zip(ORDER, offsets, WIDTH)}
        for table in ORDER[4:8]:
            check(all(r["side"] == key[-1] and r["pair_id"] == pair_id for r in groups[table]),
                  table + " side " + key)
        pair = groups["pairs"][0]
        check([k for k in pair["a"] if pair["a"][k] != pair["b"][k]] == pair["changedInputs"],
              "One input difference " + key)
        result = pair["left" if side == "a" else "right"]
        inp, e = groups["inputs"][0], groups["endpoints"][0]
        endpoints[key] = e
        utc = clocks(pair, side, inp, e, result)
        n = by["evaluations"][other]
        states = evaluations(rules, groups["evaluations"], t["evaluations"][n:n+147], result)
        onset = timeline(e, utc, groups["birth_seconds"])
        sample = timing(e, groups["ziwei_layers"], groups["transit_aspects"])
        palace = palace_notes(e, groups["ziwei_borrowing"], result)
        placement = house_notes(e, groups["house_placements"])
        for field, angle in (("sun", placement["houses"][0][2]), ("moon", placement["houses"][1][2]),
                             ("ascendant", placement["asc"]), ("midheaven", e["natal"]["angles"]["midheaven"])):
            check(result[field] == floor(angle * 10000) / 10000, field + " " + key)
        check(palace == charts.setdefault(palace["id"], palace)
              and placement == houses.setdefault(placement["id"], placement), "Alias detail " + key)
        records[key] = dict(
            offsets=offsets, topic=pair["topic"], changed=inp["changed_input"], input=pair[side],
            zone=e["zone"], occurrence=e["fold_occurrence"], utc=e["birth_utc"],
            clock=e["pillar_clock"], pillars=e["pillars"], instant_pillars=inp["instant_pillars"],
            ziwei_clock=e["ziwei_clock"], placement_date=e["placement_date"],
            states=states, changes=sum(x["status_changed"] for x in groups["evaluations"]),
            onset=onset, timing=sample, ziwei=palace["id"], houses=placement["id"])
    stats = metrics(records, z, h, endpoints)
    stats.update(pairs=len(pairs), ziwei_charts=len(charts), natal_charts=len(houses),
                 rows=sum(len(t[k]) for k in ORDER), references=sum(WIDTH)*len(records))
    return dict(schema=VERSION, split="test", offset_base=0, catalog_sha256=CATALOG_SHA,
                order=ORDER, widths=WIDTH, datasets=src.datasets, tables=src.metas,
                stats=stats, bodies=BODIES, states=STATES, rules=rules, records=records,
                palaces=charts, placements=houses)


def citation(data, key):
    check(key in data["records"], "Unknown endpoint. Use FPX-001-A through FPX-168-B.")
    item = data["records"][key]
    sources = []
    for k, start, size in zip(data["order"], item["offsets"], data["widths"]):
        tab = data["tables"][k]
        group = data["datasets"][tab["collection"]]
        representative = item.get({"ziwei_borrowing": "ziwei", "house_placements": "houses"}.get(k))
        sources.append(dict(
            table=k, dataset=group["name"], version=group["version"], config=tab["config"],
            split=data["split"], offset=start, length=size, last=start+size-1,
            representative=representative, tag=group["tag"], archive=group["url"],
            archive_sha256=group["sha256"], member=group["folder"] + "/" + tab["file"],
            sha256=tab["sha256"]))
    return dict(schema=data["schema"], endpoint=key, synthetic=True, offset_base=0,
                catalog_sha256=data["catalog_sha256"], license="CC-BY-4.0",
                attribution="FatePal contributors, OpenFate Engineering, OpenFate, SylarLong and iztro contributors, 6tail and Donald Cross",
                guide="https://prcrecluse.github.io/fatepal/case-rows/#" + key,
                code="https://github.com/PRCrecluse/fatepal/tree/case-rows-v1.0.0/huggingface/case-rows",
                input=item["input"], zone=item["zone"], occurrence=item["occurrence"],
                utc=item["utc"], clock=item["clock"], pillars=item["pillars"],
                placement_date=item["placement_date"], onset=item["onset"], sources=sources)


def select_row(src, cite, table, n):
    entry = next(v for v in cite["sources"] if v["table"] == table)
    check(entry["offset"] <= n <= entry["last"], f"Row {n} outside {cite['endpoint']} in {table}")
    return dict(endpoint=cite["endpoint"], source=entry, offset=n, row=src.raw(table, n))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    base = parser.add_mutually_exclusive_group(required=True)
    base.add_argument("--archives", type=Path, help="Directory of the four original ZIPs")
    base.add_argument("--data", type=Path, help="Parent of the four dataset directories")
    action = parser.add_mutually_exclusive_group()
    action.add_argument("--endpoint", type=str.upper, help="Print a source record, e.g. FPX-025-B")
    action.add_argument("--all", action="store_true", help="Write the full compact JSON index to stdout")
    action.add_argument("--check", type=Path, help="Compare an index byte for byte")
    parser.add_argument("--table", choices=ORDER, help="With --endpoint and --row, return a raw row")
    parser.add_argument("--row", type=int, help="Absolute zero-based offset within the named table")
    args = parser.parse_args()
    if (args.table is not None or args.row is not None) and (
            not args.endpoint or args.table is None or args.row is None):
        parser.error("Use --endpoint, --table and --row together to read one row")
    try:
        src = Sources(args.archives or args.data, args.archives is not None)
        data = build(src)
        if args.all:
            sys.stdout.buffer.write((encode(data) + "\n").encode())
            return
        if args.check:
            check(args.check.read_bytes() == (encode(data) + "\n").encode(), "Index mismatch")
        answer = data["stats"]
        if args.endpoint:
            answer = citation(data, args.endpoint)
            if args.table is not None:
                answer = select_row(src, answer, args.table, args.row)
        print(json.dumps(answer, indent=2, ensure_ascii=False, allow_nan=False))
    except (ValueError, OSError, KeyError, BadZipFile, ImportError) as exc:
        parser.exit(1, f"{parser.prog}: {exc}\n")


if __name__ == "__main__":
    main()
