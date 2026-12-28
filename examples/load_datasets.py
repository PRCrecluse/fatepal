"""Load the two synthetic test splits with Hugging Face Datasets.

Use the checked-out Parquet files by default. Pass --public to try the anonymous
Pages downloads. No token is needed. Run in an environment with datasets==5.2.0.
"""
import argparse
from hashlib import sha256
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.request import urlopen

from datasets import load_dataset

root = Path(__file__).resolve().parents[1] / "data"
origin = "https://prcrecluse.github.io/fatepal/"
files = [
    ("pairs", 168, "3806248de9c9e48d10a5fe0d3d9f7309b5751c7500e4346aa7e6aadcbd0a9679"),
    ("checks/cases", 48, "2c140bb7427b9d41c79316d2f1c57c6c268cab6649c114fb962595928a1d4c0d"),
]


def load_split(name, count, expected, public, temp):
    filename = name + ".parquet"
    path = root / filename
    if public:
        path = temp / filename
        path.parent.mkdir(parents=True, exist_ok=True)
        with urlopen(origin + filename, timeout=45) as reply:
            path.write_bytes(reply.read())
    if sha256(path.read_bytes()).hexdigest() != expected:
        raise ValueError("Unexpected file contents for " + filename)
    split = load_dataset("parquet", data_files={"test": str(path)}, split="test", cache_dir=str(temp / "cache"))
    records = [json.loads(s) for s in (root / (name + ".jsonl")).read_text(encoding="utf-8").splitlines()]
    if len(split) != count or list(split) != records:
        raise ValueError("Round-trip mismatch in " + filename)
    return split


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--public", action="store_true", help="download from the public project site")
    args = parser.parse_args()
    with TemporaryDirectory() as folder:
        pairs, checks = [load_split(*entry, args.public, Path(folder)) for entry in files]
        shifted = [r["id"] for r in pairs if r["topic"] == "minutes" and "ascendantSign" in r["changed"]]
        print(len(pairs), "pairs,", len(checks), "input tests,", sum(r["ok"] for r in checks), "valid")
        print("Rising sign changes after 15 minutes", shifted)
        row = next(r for r in checks if r["id"] == "FP-044")
        print(row["id"], row["pillars"], "failed", row["failed"], "skipped", row["skipped"])


if __name__ == "__main__":
    main()
