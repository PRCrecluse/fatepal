#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Run the pinned FatePal Timing notebook locally and match every saved output."""
import argparse
from contextlib import redirect_stderr, redirect_stdout
from hashlib import sha256
from io import BytesIO, StringIO
import json
import os
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
from zipfile import ZipFile

NOTEBOOK = "FatePal-Timing.ipynb"
NOTEBOOK_SHA256 = "ffa5046d1356e7b7f2f2660cc01d4a785d9bc00369a698b1f1b0078a978c3b5c"
ARCHIVE_SHA256 = "f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684"
CELL_COUNT = 20
OPTIONAL_RESULT = "Parquet = JSONL · 逐字段一致   4 test splits · 67,536 rows\n"


def require(condition, message):
    if not condition:
        raise ValueError(message)


def no_network(event, args):
    if event in {"socket.connect", "socket.getaddrinfo", "socket.gethostbyname",
                 "socket.gethostbyaddr", "socket.sendto", "socket.sendmsg",
                 "urllib.Request", "http.client.connect"}:
        raise RuntimeError("Offline check blocked a network request.")


def data_directory(source, tmp):
    if source is None or source.is_dir():
        return source
    require(source.is_file(), "Folder or ZIP missing · 找不到数据目录或 ZIP")
    raw = source.read_bytes()
    require(sha256(raw).hexdigest() == ARCHIVE_SHA256, "Unexpected ZIP SHA-256 · 数据包校验失败")
    # Use only the 15 known member paths in the exact release, in a fresh directory.
    tables = ("endpoints", "birth_seconds", "ziwei_layers", "transit_aspects")
    names = {"README.md", "FIELDS.md", "LICENSE", "attribution.txt",
             "provenance.json", "verify.py", "SHA256SUMS"}
    names.update(f"{key}.{ext}" for key in tables for ext in ("jsonl", "parquet"))
    expected = {f"fatepal-timing/{name}" for name in names}
    target = tmp / "fatepal-timing"
    target.mkdir()
    with ZipFile(BytesIO(raw)) as archive:
        require(sorted(archive.namelist()) == sorted(expected), "Unexpected ZIP layout.")
        for name in names:
            (target / name).write_bytes(archive.read("fatepal-timing/" + name))
    return target


def replay(directory, use_datasets):
    raw = Path(__file__).with_name(NOTEBOOK).read_bytes()
    require(sha256(raw).hexdigest() == NOTEBOOK_SHA256,
            "Notebook SHA-256 differs. Use the unedited copy. 请使用未改动的笔记本。")
    doc = json.loads(raw)
    cells = [c for c in doc["cells"] if c["cell_type"] == "code"]
    require(doc["nbformat"] == 4 and len(cells) == CELL_COUNT, "Unexpected cell count.")
    env = {"__name__": "__main__", "DATA_DIR": directory, "WITH_DATASETS": use_datasets}
    for count, cell in enumerate(cells, 1):
        label, outputs = cell["id"], cell["outputs"]
        require(outputs and cell["execution_count"] == count, f"Missing saved output in {label}.")
        require(all(o["output_type"] == "stream" and o["name"] == "stdout" for o in outputs),
                f"Unexpected output type in {label}.")
        expected = "".join("".join(o["text"]) for o in outputs)
        if label == "local-datasets" and use_datasets:
            expected = OPTIONAL_RESULT
        source = "".join(cell["source"])
        if count == 1:
            # Pass settings as values. Never interpolate a path into Python code.
            first, second, source = source.split("\n", 2)
            require(first.split("#")[0].strip() == "DATA_DIR = None" and
                    second.split("#")[0].strip() == "WITH_DATASETS = False",
                    "Unexpected settings.")
        out, err = StringIO(), StringIO()
        try:
            with redirect_stdout(out), redirect_stderr(err):
                exec(compile(source, "<" + label + ">", "exec"), env)
        except ImportError:
            raise ValueError("The optional check requires local Datasets and PyArrow.") from None
        except Exception as exc:
            raise ValueError(f"{label} failed ({type(exc).__name__}). Check local inputs and versions. "
                             "请核对本地文件和版本。") from None
        require(not err.getvalue() and out.getvalue() == expected, f"Output differs in {label}.")
    if use_datasets:
        require(env["checked"] == env["sizes"], "Missing local test split.")
    mode = "JSONL + Datasets (4 test splits)" if use_datasets else "JSONL"
    print(f"PASS · {len(cells)} cells · {sum(env['sizes'].values()):,} rows · {mode}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("data", nargs="?", type=Path, help="Unpacked folder or original FatePal-Timing.zip")
    parser.add_argument("--datasets", action="store_true", help="Compare all four local Parquet tables too")
    args = parser.parse_args()
    require(sys.version_info >= (3, 10) and __debug__,
            "Use Python 3.10+ with assertions enabled. 请使用开启断言的 Python 3.10 以上版本。")
    sys.addaudithook(no_network)
    with TemporaryDirectory() as tmp:
        os.environ.update(HF_HUB_OFFLINE="1", HF_DATASETS_OFFLINE="1",
                          HF_HUB_DISABLE_TELEMETRY="1", HF_HUB_DISABLE_IMPLICIT_TOKEN="1",
                          HF_HOME=str(Path(tmp) / "hf"))
        replay(data_directory(args.data, Path(tmp)), args.datasets)


if __name__ == "__main__":
    try:
        main()
    except ValueError as exc:
        raise SystemExit(str(exc)) from None
    except OSError:
        raise SystemExit("Cannot read local files. 请核对文件位置与权限。") from None
