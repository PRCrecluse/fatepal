#!/usr/bin/env python3
"""Offline verification using the Hugging Face Datasets library. See README.md."""
import os
from argparse import ArgumentParser
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile

os.environ["HF_HUB_OFFLINE"] = "1"
os.environ["HF_DATASETS_OFFLINE"] = "1"
os.environ["HF_HUB_DISABLE_TELEMETRY"] = "1"
os.environ["HF_HUB_DISABLE_IMPLICIT_TOKEN"] = "1"

import json
from datasets import load_dataset
from huggingface_hub import DatasetCard, SpaceCard
from build import ROOT, PAIRS, CHECKS, SPACE, collect, digest, namespace


def verify(directory, owner=None):
    expected = collect(owner)
    archive = directory / "FatePal-HuggingFace.zip"
    checksum = digest(archive.read_bytes()) + "  " + archive.name + "\n"
    if (directory / "SHA256SUMS").read_bytes() != checksum.encode():
        raise ValueError("Incorrect archive checksum.")
    with TemporaryDirectory() as tmp, ZipFile(archive) as z:
        if len(z.namelist()) != sum(len(g) for g in expected.values()) or z.testzip():
            raise ValueError("Unexpected or damaged ZIP entries.")
        for name, entries in expected.items():
            folder = directory / name
            if {p.name for p in folder.iterdir()} != set(entries):
                raise ValueError(f"Unexpected file list in {name}.")
            for key, raw in entries.items():
                file = folder / key
                if file.is_symlink() or file.read_bytes() != raw or z.read(name + "/" + key) != raw:
                    raise ValueError(f"Local source and ZIP differ for {name}/{key}.")
            if name == SPACE:
                meta = SpaceCard.load(folder / "README.md").data
                if (meta.sdk, meta.app_file) != ("static", "index.html"):
                    raise ValueError("Invalid Space metadata.")
                if owner and meta.datasets != [owner + "/" + PAIRS, owner + "/" + CHECKS]:
                    raise ValueError("Unexpected dataset associations.")
                print("Static Space entry and metadata verified")
                continue
            meta = DatasetCard.load(folder / "README.md").data
            if meta.configs[0]["data_files"] != [{"split": "test", "path": "test.parquet"}]:
                raise ValueError("Expected the test split to select only test.parquet.")
            table = load_dataset(str(folder.resolve()), split="test", cache_dir=tmp)
            key = "pairs.jsonl" if name == PAIRS else "cases.jsonl"
            records = [json.loads(line) for line in entries[key].splitlines()]
            if len(table) != len(records):
                raise ValueError("Unexpected row count.")
            for ix, record in enumerate(records):
                if table[ix] != record:
                    raise ValueError(f"Parquet differs from {key} at row {ix}.")
            print(f"{len(table)} rows match {key} field by field")


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=ROOT / "dist" / "huggingface")
    parser.add_argument("--namespace", type=namespace)
    args = parser.parse_args()
    verify(args.output, args.namespace)
