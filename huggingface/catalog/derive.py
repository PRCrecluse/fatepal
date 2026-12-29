"""Rebuild the shared examples from published ZIPs, without unpacking or running them."""

from argparse import ArgumentParser
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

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
}


def field(row, column):
    for key in column.split("."):
        row = row[key]
    return row


def table_info(archive, folder, name):
    collection, topic, tool, key, indices, extra = TABLES[name]
    default = collection in ("pairs", "checks")
    filename = ("test" if default else name) + ".parquet"
    data = archive.read(f"{folder}/{filename}")
    table = parquet.read_table(BytesIO(data), use_threads=False)
    ids = key.split()
    columns = ids + extra.split()
    keys = list(zip(*(table[k].to_pylist() for k in ids)))
    if len(set(keys)) != len(table) or any(None in k for k in keys):
        raise ValueError(f"Invalid lookup fields: {name}")
    samples = []
    for index in indices:
        row = table.slice(index, 1).to_pylist()[0]
        samples.append({"index": index, "fields": {k: field(row, k) for k in columns}})
    return dict(collection=collection, topic=topic, tool=tool, key=ids, config="default" if default else name,
                file=filename, sha256=sha256(data).hexdigest(), rows=len(table),
                columns=table.column_names, samples=samples)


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
    if list(tables) != list(TABLES) or sum(t["rows"] for t in tables.values()) != 123938:
        raise ValueError("Unexpected table or row inventory")
    return (json.dumps(dict(split="test", datasets=datasets, tables=tables), ensure_ascii=False,
                       allow_nan=False, indent=2) + "\n").encode()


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
    print(f"6 datasets, 14 unique lookup keys, 123,938 rows. catalog.json SHA-256 {sha256(output).hexdigest()}")


if __name__ == "__main__":
    main()
