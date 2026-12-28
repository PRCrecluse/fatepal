#!/usr/bin/env python3
"""Build two dataset directories and one static Space from the local release.

No network access, account or publishing step. See README.md in this directory.
"""
from argparse import ArgumentParser
from hashlib import sha256
import json
from pathlib import Path
import re
from tempfile import TemporaryDirectory
from zipfile import ZIP_STORED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
PAIRS = "fatepal-chart-pairs"
CHECKS = "fatepal-four-pillars-checks"
SPACE = "fatepal-chart-lab"
LAB = "https://prcrecluse.github.io/fatepal/"
REPO = "https://github.com/PRCrecluse/fatepal"
HUB = "https://huggingface.co/"
TAG = "v1.0.0"  # Both test splits use the same data release.
# Each dictionary is an allowlist. An application build cannot include other local files.
FILES = {
    PAIRS: {
        "chart_comparisons.ipynb": "examples/chart_comparisons.ipynb",
        "field-changes.png": "docs/assets/field-changes.png",
        "pairs.jsonl": "data/pairs.jsonl",
        "test.parquet": "data/pairs.parquet",
        "attribution.txt": "data/attribution.txt",
        "schema.json": "data/schema.json",
        "CITATION.cff": "data/CITATION.cff",
    },
    CHECKS: {
        "cases.jsonl": "data/checks/cases.jsonl",
        "test.parquet": "data/checks/cases.parquet",
        "CITATION.cff": "data/checks/CITATION.cff",
        "LICENSE": "data/checks/LICENSE",
        "verify.py": "data/checks/verify.py",
    },
    SPACE: {"index.html": "dist/index.html", "LICENSE": "LICENSE"},
}


def namespace(value):
    """Accept a single username or organization, never a URL or credential."""
    if not re.fullmatch(r"[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?", value):
        raise ValueError("Expected a public Hub username or organization.")
    return value


def card(name, owner=None):
    template = ROOT / "huggingface" / "cards" / (name + ".md.in")
    text = template.read_text(encoding="utf-8")
    if owner:
        prefix = namespace(owner) + "/"
        dataset = HUB + "datasets/" + prefix
        assets = dataset + PAIRS + "/resolve/" + TAG + "/"
        refs = {
            "PAIRS": dataset + PAIRS,
            "CHECKS": dataset + CHECKS,
            "SPACE": HUB + "spaces/" + prefix + SPACE,
            "CHART": assets + "field-changes.png",
            "NB": assets + "chart_comparisons.ipynb",
            "DATASETS": "datasets:\n- " + prefix + PAIRS + "\n- " + prefix + CHECKS,
            "PAIRS_ID": prefix + PAIRS,
            "CHECKS_ID": prefix + CHECKS,
        }
    else:
        refs = {
            "PAIRS": LAB + "data/",
            "CHECKS": LAB + "data/four-pillars/",
            "SPACE": LAB,
            "CHART": "https://raw.githubusercontent.com/PRCrecluse/fatepal/main/docs/assets/field-changes.png",
            "NB": REPO + "/blob/main/examples/chart_comparisons.ipynb",
            "DATASETS": "",
        }
        for key, source in [("PAIRS", "pairs"), ("CHECKS", "checks/cases")]:
            marker = "@@" + key + "_ID@@"
            raw = HUB + "datasets/" + marker + "/resolve/" + TAG + "/" + Path(source).name
            text = text.replace(raw + ".jsonl", LAB + source + ".jsonl")
            lookup = f'load_dataset("{marker}", split="test", revision="{TAG}")'
            if lookup in text:
                # A preview is a local package. Do not assume fsspec HTTP extras
                # are installed or that the user wants a network connection.
                sha = digest((ROOT / FILES[name]["test.parquet"]).read_bytes())
                text = text.replace(
                    '```python\nfrom datasets import load_dataset',
                    'Run this block from the dataset directory beside `test.parquet`. '
                    'For a fresh download, [verify the public copies](' + REPO +
                    '/blob/main/docs/huggingface.md).\n\n'
                    '```python\nfrom hashlib import sha256\nfrom pathlib import Path\n'
                    'from datasets import load_dataset\n\n'
                    'local = Path("test.parquet")\n'
                    f'if sha256(local.read_bytes()).hexdigest() != "{sha}":\n'
                    '    raise ValueError("Unexpected test.parquet contents")',
                )
                text = text.replace(
                    lookup,
                    'load_dataset("parquet", data_files={"test": str(local.resolve())}, '
                    'split="test", token=False)',
                )
                if 'local = Path("test.parquet")' not in text:
                    raise ValueError("The preview example needs its local integrity check.")
    for key, value in refs.items():
        text = text.replace("@@" + key + "@@", value)
    if "@@" in text or not text.startswith("---\n") or "\n---\n" not in text:
        raise ValueError(f"Review unresolved fields in {template.name}.")
    return text.encode("utf-8")


def digest(raw):
    return sha256(raw).hexdigest()


def validate(files, name):
    if name == SPACE:
        page = files["index.html"]
        required = (b"FatePal Chart Lab", b'id="reader"', b'id="enContext"',
                    b'id="viewLab"', b'http-equiv="Content-Security-Policy"')
        if not all(item in page for item in required) or b"__APP__" in page:
            raise ValueError("Rebuild dist/index.html with npm run build.")
        return
    key, total, prefix = (("pairs.jsonl", 168, "FPX") if name == PAIRS else
                          ("cases.jsonl", 48, "FP"))
    rows = [json.loads(line) for line in files[key].splitlines()]
    if [r["id"] for r in rows] != [f"{prefix}-{i:03d}" for i in range(1, total + 1)]:
        raise ValueError(f"Check the IDs and order in {key}.")
    parquet = files["test.parquet"]
    if parquet[:4] != b"PAR1" or parquet[-4:] != b"PAR1":
        raise ValueError("Check the Parquet input with verify.py.")
    if name == CHECKS and sum(r["ok"] for r in rows) != 12:
        raise ValueError("Unexpected Four Pillars result count.")
    if name == PAIRS and any(len(r["left"]) != 18 or len(r["right"]) != 18 for r in rows):
        raise ValueError("Unexpected count of chart summary fields.")


def collect(owner=None):
    grouped = {}
    for name, inputs in FILES.items():
        files = {"README.md": card(name, owner)}
        for dest, source in inputs.items():
            file = ROOT / source
            if file.is_symlink() or ROOT not in file.resolve().parents:
                raise ValueError(f"Expected an ordinary project file at {source}.")
            if not file.is_file():
                raise FileNotFoundError(f"Missing {source}. Run npm run build before packaging.")
            files[dest] = file.read_bytes()
        validate(files, name)
        lines = [digest(raw) + "  " + key + "\n" for key, raw in files.items()]
        files["SHA256SUMS"] = "".join(lines).encode()
        grouped[name] = files
    return grouped


def package(dest, owner=None):
    dest = Path(dest)
    if dest.exists() or dest.is_symlink():
        raise FileExistsError("Choose a new output directory.")
    groups = collect(owner)
    dest.parent.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=dest.parent) as tmp:
        root = Path(tmp) / "staging"
        root.mkdir()
        archive = root / "FatePal-HuggingFace.zip"
        with ZipFile(archive, "w", compression=ZIP_STORED) as z:
            for name, files in sorted(groups.items()):
                (root / name).mkdir()
                for key, raw in sorted(files.items()):
                    (root / name / key).write_bytes(raw)
                    # Fixed timestamp, file mode and order for reproducible ZIP output.
                    item = ZipInfo(name + "/" + key, (2026, 12, 28, 0, 0, 0))
                    item.create_system = 3
                    item.external_attr = 0o100644 << 16
                    z.writestr(item, raw)
        (root / "SHA256SUMS").write_bytes(
            (digest(archive.read_bytes()) + "  " + archive.name + "\n").encode()
        )
        root.rename(dest)
    return dest / archive.name


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--namespace", type=namespace, help="Format links for a public Hub namespace.")
    parser.add_argument("--output", type=Path, default=ROOT / "dist" / "huggingface")
    args = parser.parse_args()
    try:
        target = package(args.output, args.namespace)
    except (OSError, ValueError) as error:
        parser.exit(1, str(error) + "\n")
    print("Built 20 files for two datasets and a static Space. Nothing uploaded.")
    print(digest(target.read_bytes()), target.name)


if __name__ == "__main__":
    main()
