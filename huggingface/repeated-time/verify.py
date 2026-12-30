# SPDX-License-Identifier: MIT
"""Validate an extracted dataset with Hugging Face Datasets, Arrow and Python."""
import argparse
from collections import Counter
import hashlib
import json
import os
from pathlib import Path
import sys
from tempfile import TemporaryDirectory

os.environ["HF_HUB_OFFLINE"] = "1"
os.environ["HF_DATASETS_OFFLINE"] = "1"
os.environ["HF_HUB_DISABLE_TELEMETRY"] = "1"
sys.path.insert(0, str(Path(__file__).resolve().parent))
from build import COUNTS, KEYS, collect, require, rows  # noqa: E402
from datasets import load_dataset, get_dataset_config_names, disable_progress_bars  # noqa: E402
from huggingface_hub import DatasetCard  # noqa: E402


def verify(folder):
    folder = folder.resolve()
    expected = collect()
    paths = list(folder.iterdir())
    require(all(p.is_file() and not p.is_symlink() for p in paths), "Expected regular files only")
    require({p.name: p.read_bytes() for p in paths} == expected, "Different from the repository sources")
    lines = (folder / "SHA256SUMS").read_text(encoding="utf-8").splitlines()
    for line in lines:
        digest, name = line.split("  ")
        require(hashlib.sha256((folder / name).read_bytes()).hexdigest() == digest, name)
    metadata = DatasetCard.load(folder / "README.md").data.to_dict()
    require(metadata["license"] == "cc-by-4.0", "Dataset license")
    require([q["config_name"] for q in metadata["configs"]] == list(COUNTS), "Configuration order")
    require([q["config_name"] for q in metadata["configs"] if q.get("default")] == ["comparisons"],
            "Default configuration")
    tables = {}
    disable_progress_bars()
    with TemporaryDirectory() as cache:
        require(set(get_dataset_config_names(str(folder))) == set(COUNTS), "Configuration discovery")
        for key, expected_count in COUNTS.items():
            result = load_dataset(str(folder), key, split="test", cache_dir=cache)
            schema, original = rows(folder, key)
            require(result.num_rows == expected_count, key)
            require(schema.equals(result.features.arrow_schema, check_metadata=False), key + " fields")
            require(list(result) == original, key + " row round trip")
            tables[key] = {tuple(r[q] for q in KEYS[key]): r for r in original}
        default = load_dataset(str(folder), split="test", cache_dir=cache)
        require(list(default) == list(tables["comparisons"].values()), "Default rows")
    selected = {k: v for k, v in tables["comparisons"].items() if v["profile"] == "solar_00"}
    combinations = Counter((v["pillars"], v["rising"]) for v in selected.values())
    require(combinations == {(True, True): 379, (True, False): 245, (False, True): 10, (False, False): 686},
            "Hour and sign cross-tab")
    monthly = Counter()
    unique = set()
    for key, pair in tables["comparisons"].items():
        identifier, time, profile = key
        original = tables["windows"][identifier,]
        pair_rows = [tables["readings"][key + (side,)] for side in ("A", "B")]
        require(pair["sample"] == (time == original["sample"]), "Original minute")
        for side, entry in zip(("A", "B"), pair_rows):
            ref = tables["reference"][identifier, time, side]
            require(entry["utc"] == ref["utc"] and entry["offset"] == ref["offset"], "UTC or offset")
            unique.add(entry["utc"])
            stored = entry["pillars"].split()
            reference = ref[profile.split("_")[0] + "_pillars"].split()
            if stored != reference:
                require((stored[1], reference[1]) == ("戊戌", "己亥"), "Month convention")
                require(stored[0:1] + stored[2:] == reference[0:1] + reference[2:], "Other pillars")
                monthly[identifier] += 1
        for flag, name in (("angle","ascendant"),("meridian","midheaven"),("placement","placement_date"),
                           ("rising","rising"),("pillars","pillars"),("life","life"),("body","body")):
            require(pair[flag] == (pair_rows[0][name] != pair_rows[1][name]), flag)
        for language in ("en", "zh"):
            flags = pair[language + "_chapters"]
            require(len(flags) == 39 and set(flags) <= set(".BET"), "Chapter list")
            for kind, codes in (("text","BT"),("cited","BE"),("evidence_only","E")):
                require(pair[language + "_" + kind] == sum(f in codes for f in flags), kind)
    require(monthly == {"FPX-049": 240, "FPX-053": 240} and len(unique) == 2040, "Reference results")
    return {"file_count": len(paths), "hashes": len(lines), "tables": COUNTS,
            "rows": sum(COUNTS.values()), "chapter_flags": len(tables["comparisons"]) * 78,
            "different_month": dict(monthly), "distinct_utc": len(unique)}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path)
    args = parser.parse_args()
    print(json.dumps(verify(args.folder), indent=2))
