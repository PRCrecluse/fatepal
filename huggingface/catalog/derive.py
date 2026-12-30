"""Rebuild the shared examples from published ZIPs, without unpacking or running them."""

from argparse import ArgumentParser
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

import pyarrow.compute as pc
import pyarrow.parquet as parquet

ROOT = Path(__file__).resolve().parents[2]
CATALOG = ROOT / "web/datasets/catalog.json"
REPO = "https://github.com/PRCrecluse/fatepal"
ZIP = {
    "HuggingFace": ("v1.5.0", "79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669"),
    "Birth-Time-Windows": ("v1.5.0", "a21f4aa55ce0dd7abe89c5ea7ec9344f22c7caf67e0c8c26bc57079867aed2ab"),
    "Rule-Evidence": ("v1.5.0", "9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640"),
    "Chart-Studies": ("reports-v1.0.0", "fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b"),
    "Timing": ("timing-data-v1.0.0", "f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684"),
    "Pillar-Index-1.0.0": ("pillar-index-v1.0.0", "2491052e252f5969feaa967e8392eb84410fab93c05b075841f6093d49490467"),
}
# The version describes the named data release or the versioned schema, not the app.
# Archives with no standalone release use their unambiguous GitHub release tag.
COLLECTIONS = {
    "pairs": ("Chart Pairs", "HuggingFace", "1.0.0", "cards/fatepal-chart-pairs.md.in"),
    "checks": ("Four Pillars Checks", "HuggingFace", "1.0.0", "cards/fatepal-four-pillars-checks.md.in"),
    "windows": ("Birth Time Windows", "Birth-Time-Windows", "1.0.0", "windows/fields.md.in"),
    "rules": ("Rule Evidence", "Rule-Evidence", "v1.5.0", "rule-evidence/FIELDS.md"),
    "studies": ("Chart Studies", "Chart-Studies", "reports-v1.0.0", "studies/FIELDS.md"),
    "timing": ("Timing", "Timing", "1.0.0", "timing/FIELDS.md"),
    "index": ("Pillar Index", "Pillar-Index-1.0.0", "1.0.0", "pillar-index/FIELDS.md"),
}
# Collection, topic, calculator, unique key, zero-based file indices, extra example fields.
TABLES = {
    "pairs": ("pairs", "settings", "compare", "id", [0],
              "a.time changedInputs left.day right.day left.ziweiDate right.ziweiDate"),
    "checks": ("checks", "bazi", "data/four-pillars", "id", [12],
               "input ok failed skipped expected_month expected_hour"),
    "windows": ("windows", "time", "birth-time", "id", [2],
                "input.date input.zone input.from input.to clock.wallMinutes stats.observations"),
    "observations": ("windows", "time", "birth-time", "case row", [72, 93],
                     "local offset utc occurrence candidates"),
    "inputs": ("rules", "time", "compare", "id side", [96, 97],
               "instant four_pillars instant_pillars onset_status onset_reason"),
    "rules": ("rules", "rules", "patterns", "system rule", [0],
              "name positive_sides negative_sides unresolved_sides"),
    "evaluations": ("rules", "rules", "patterns", "id side system rule", [7, 154],
                    "name status other_status status_changed"),
    "pillar_reverse": ("studies", "bazi", "reverse-bazi", "id", [15, 16],
                       "target wall_minutes instants matching_minutes matching_instants"),
    "ziwei_borrowing": ("studies", "ziwei", "palaces", "chart_id palace_index", [46, 471],
                        "palace native_name empty source_index source_names local_change_refs"),
    "house_placements": ("studies", "sky", "houses", "chart_id body", [526],
                         "asc_deg body_deg whole_house equal_house"),
    "endpoints": ("timing", "bazi", "luck-cycle", "endpoint_id", [204],
                  "first_onset cycle_phase year_cycle_index cycle_index active_cycle"),
    "birth_seconds": ("timing", "time", "birth-seconds", "endpoint_id second", [130, 131],
                      "interval_seconds remainder_seconds onset"),
    "ziwei_layers": ("timing", "ziwei", "ziwei-timing", "endpoint_id layer mark", [41, 58],
                     "target_date star natal_palace layer_palace"),
    "transit_aspects": ("timing", "sky", "transit-aspects", "endpoint_id transit natal", [19589, 7943],
                        "aspect deviation_deg in_orb phase"),
    "intervals": ("index", "bazi", "pillar-index", "start", [1159605, 1159606, 1719052, 1719053, 1719054],
                  "stop minutes civil_23 solar_23 civil_00 solar_00"),
}


def field(row, column):
    for key in column.split("."):
        row = row[key]
    return row


def validate_intervals(table, indices):
    """Validate the entire clock axis and select every matching record, including shared ones."""
    if len(table) != 1866256 or any(c.null_count for c in table.columns):
        raise ValueError("Invalid interval coverage")
    start, stop, size = table["start"], table["stop"], table["minutes"]
    if (start[0].as_py() != "1900-01-01T00:00" or stop[-1].as_py() != "2100-01-01T00:00"
            or not pc.all(pc.equal(start[1:], stop[:-1])).as_py()
            or not pc.all(pc.less(start, stop)).as_py()):
        raise ValueError("Check the sorted start key and the exclusive end of each interval")
    minutes = lambda a: pc.cast(pc.strptime(a, format="%Y-%m-%dT%H:%M", unit="s"), "int64")
    if (pc.sum(size).as_py() != 105190560
            or not pc.all(pc.equal(pc.subtract(minutes(stop), minutes(start)), pc.multiply(size, 60))).as_py()):
        raise ValueError("Invalid minute counts")
    target = "甲辰 丁卯 戊戌 庚申"
    a, b = (pc.equal(table[key], target) for key in ["civil_23", "solar_23"])
    union = pc.or_(a, b)
    if pc.indices_nonzero(union).to_pylist() != indices:
        raise ValueError("These five rows must cover both searches over all 200 years")
    counts = [pc.sum(pc.filter(size, test)).as_py() for test in (a, b, pc.and_(a, b), union)]
    if counts != [123, 123, 112, 134]:
        raise ValueError("Counting a matching row twice would overstate coverage")


def table_info(archive, folder, name, spec=None):
    collection, topic, tool, key, indices, extra = spec or TABLES[name]
    config = "default" if name in ("pairs", "checks") else CONFIG.get(name, name)
    filename = ("test" if config == "default" else config) + ".parquet"
    data = archive.read(f"{folder}/{filename}")
    table = parquet.read_table(BytesIO(data), use_threads=False)
    ids = key.split()
    columns = ids + extra.split()
    if name == "intervals":
        validate_intervals(table, indices)
    else:
        keys = list(zip(*(table[k].to_pylist() for k in ids)))
        if len(set(keys)) != len(table) or any(None in k for k in keys):
            raise ValueError(f"Invalid lookup fields: {name}")
    samples = []
    for index in indices:
        row = table.slice(index, 1).to_pylist()[0]
        samples.append({"index": index, "fields": {k: field(row, k) for k in columns}})
    return dict(collection=collection, topic=topic, tool=tool, key=ids, config=config,
                file=filename, sha256=sha256(data).hexdigest(), rows=len(table),
                columns=table.column_names, samples=samples)


TAG = "dataset-guide-v1.0.0"
BUNDLE = "FatePal-HuggingFace-10-Datasets-and-Space.zip"
DIGEST = "d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827"
SNAPSHOT = "2ad6f5e11200a3f8ba6658b2a83ed127d7487d3a0463508670084a8fa729eef9"
CURRENT = {
    "pairs": ("fatepal-chart-pairs", "1.2.0", "HOURS.md"),
    "clocks": ("fatepal-mcp-clock-settings", "1.1.0", "CLOCKS.md"),
    "repeat": ("fatepal-repeated-birth-times", "1.0.0", "REPEATED.md"),
    "palace": ("fatepal-ziwei-palaces", "1.1.0", "PALACES.md"),
}
# The page ID is stable and unique across this guide. The physical config is scoped to a dataset.
MORE = {
    "hours": ("pairs", "time", "mcp-hours", "id", [13, 19, 14],
              "life body wenchang probePillar result selected withWenchang"),
    "side_checks": ("pairs", "time", "mcp-hours", "id", [48, 49],
                    "baziClock ziweiClock hourPillar crossPillar aligned crossed"),
    "mcp_checks": ("pairs", "settings", "mcp-hours", "id", [645, 73, 359],
                   "basis life body hour_pillar prior_count matches status group frequency"),
    "clock_settings": ("clocks", "settings", "devkit", "input_id profile", [0, 1, 2, 3],
                       "example bazi_clock ziwei_clock pillars life body"),
    "clock_references": ("clocks", "settings", "devkit", "case", [0, 1], "input_id profile zone"),
    "repeat_comparisons": ("repeat", "time", "repeated-time", "id time profile", [0, 1],
                           "pillars life body rising zh_text en_text"),
    "repeat_windows": ("repeat", "time", "repeated-time", "id", [0, 23],
                       "zone date first last minutes earlier_offset later_offset"),
    "repeat_readings": ("repeat", "sky", "repeated-time", "id time profile side", [0, 1],
                        "offset utc rising pillars"),
    "repeat_reference": ("repeat", "sky", "repeated-time", "id time side", [0, 1],
                         "utc solar_clock asc_deg rising"),
    "placements": ("palace", "ziwei", "ziwei-palaces", "id", [1, 79], "month hour life body wenchang wealth"),
    "life_body": ("palace", "ziwei", "ziwei-palaces", "life body", [15, 16],
                  "count first second firstWenchang secondWenchang"),
    "triplets": ("palace", "ziwei", "ziwei-palaces", "life body wenchang", [189, 183, 187], "status id"),
    "observation_pairs": ("palace", "ziwei", "ziwei-palaces", "a b", [0, 12], "patterns remaining"),
    "minimal_triples": ("palace", "ziwei", "ziwei-palaces", "a b c", [0], "ab ac bc abc"),
    "palace_reference": ("palace", "ziwei", "mcp-hours", "sample", [448, 449],
                         "id placementDate month hour life body wenchang"),
    "palace_charts": ("palace", "ziwei", "mcp-hours", "case", [8, 24],
                      "a_ref b_ref a_id b_id change life_changed body_changed wenchang_changed"),
}
CONFIG = {key: key.split("_", 1)[1] for key in MORE if key.startswith(("clock_", "repeat_", "palace_"))}
CONFIG["palace_charts"] = "chart_pairs"


def encode(data):
    return (json.dumps(data, ensure_ascii=False, allow_nan=False, indent=2) + "\n").encode()


def update(archives, datasets, tables):
    prior = encode(dict(split="test", datasets=datasets, tables=tables))
    if sha256(prior).hexdigest() != SNAPSHOT:
        raise ValueError("The 7-collection snapshot changed")
    history = {"catalog": REPO + "/blob/repeated-time-v1.0.0/web/datasets/catalog.json",
               "sha256": SNAPSHOT, "pairs": datasets["pairs"]}
    raw = (archives / BUNDLE).read_bytes()
    if sha256(raw).hexdigest() != DIGEST:
        raise ValueError("Unexpected ten-dataset archive digest")
    with ZipFile(BytesIO(raw)) as archive:
        names = archive.namelist()
        if len(names) != len(set(names)) or len(names) != 167 or archive.testzip() is not None:
            raise ValueError("Unexpected ZIP inventory or CRC")
        for code, (folder, version, guide) in CURRENT.items():
            lines = archive.read(folder + "/README.md").decode().splitlines()
            title, = (v[13:] for v in lines if v.startswith("pretty_name: "))
            license_id = "mit" if code == "palace" else "cc-by-4.0"
            if not title.startswith("FatePal ") or f"license: {license_id}" not in lines:
                raise ValueError("Unrecognized dataset card")
            datasets[code] = dict(name=title, version=version, folder=folder, license=license_id,
                                  tag=TAG, url=f"{REPO}/releases/download/{TAG}/{BUNDLE}",
                                  sha256=DIGEST, bytes=len(raw),
                                  guide=f"{REPO}/blob/{TAG}/huggingface/catalog/{guide}",
                                  source=f"{REPO}/tree/{TAG}/huggingface/catalog")
        for name, spec in MORE.items():
            tables[name] = table_info(archive, datasets[spec[0]]["folder"], name, spec)
        # Check the original 15 tables and all additions against the independently generated Space guide.
        guide = json.loads(archive.read("fatepal-chart-lab/catalog.json"))
        lookup = {(r["dataset"], r["config"]): r for r in guide["tables"]}
        files = set()
        for name, table in tables.items():
            ds = datasets[table["collection"]]
            src = lookup.pop((ds["folder"], table["config"]))
            path = ds["folder"] + "/" + table["file"]
            files.add(path)
            if (any(src[k] != table[k] for k in ("file", "sha256", "rows", "columns"))
                    or sha256(archive.read(path)).hexdigest() != table["sha256"]
                    or src["license"] != ds["license"]):
                raise ValueError("Expected an identical Parquet table in both archives: " + name)
        if lookup or {k for k in names if k.endswith(".parquet")} != files:
            raise ValueError("Incomplete coverage of the release")
    if len(datasets) != 10 or len(tables) != 31 or sum(t["rows"] for t in tables.values()) != 2008589:
        raise ValueError("Unexpected row inventory")
    return encode(dict(split="test", datasets=datasets, tables=tables, previous=history))


def derive(archives):
    datasets, tables = {}, {}
    for code, (short, source, version, guide) in COLLECTIONS.items():
        tag, digest = ZIP[source]
        filename = f"FatePal-{source}.zip"
        raw = (archives / filename).read_bytes()
        if sha256(raw).hexdigest() != digest:
            raise ValueError(f"Unexpected archive digest: {filename}")
        with ZipFile(BytesIO(raw)) as archive:
            folder = "fatepal-" + short.lower().replace(" ", "-")
            lines = archive.read(f"{folder}/README.md").decode().splitlines()
            title = "FatePal " + short
            license_id = "mit" if code == "checks" else "cc-by-4.0"
            if f"pretty_name: {title}" not in lines or f"license: {license_id}" not in lines:
                raise ValueError(f"Unexpected card for {folder}")
            covered = set()
            for name, meta in TABLES.items():
                if meta[0] == code:
                    table = tables[name] = table_info(archive, folder, name)
                    covered.add(f"{folder}/{table['file']}")
            if covered != {k for k in archive.namelist() if k.startswith(folder + "/") and k.endswith(".parquet")}:
                raise ValueError(f"Missing or extra tables in {folder}")
            datasets[code] = dict(
                name=title, version=version, folder=folder, license=license_id, tag=tag,
                url=f"{REPO}/releases/download/{tag}/{filename}", sha256=digest, bytes=len(raw),
                guide=f"{REPO}/blob/{tag}/huggingface/{guide}",
                source=f"{REPO}/tree/{tag}/huggingface",
            )
    if list(tables) != list(TABLES) or sum(t["rows"] for t in tables.values()) != 1990194:
        raise ValueError("Unexpected table or row inventory")
    return update(archives, datasets, tables)


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--archives", type=Path, required=True)
    parser.add_argument("--write", action="store_true", help="replace the checked-in catalog")
    args = parser.parse_args()
    output = derive(args.archives)
    if args.write:
        CATALOG.write_bytes(output)
    elif CATALOG.read_bytes() != output:
        raise SystemExit("catalog.json differs from the release files")
    print(f"10 datasets, 31 tables with unique lookup keys, 2,008,589 rows. catalog.json SHA-256 {sha256(output).hexdigest()}")


if __name__ == "__main__":
    main()
