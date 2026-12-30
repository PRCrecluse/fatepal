#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Run the pinned FatePal Clock Overlap notebook locally and match every saved output."""
import argparse
from contextlib import redirect_stderr, redirect_stdout
from hashlib import sha256
from io import StringIO
import json
import os
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
from struct import Struct
import subprocess

NOTEBOOK = "FatePal-Clock-Overlap.ipynb"
NOTEBOOK_SHA256 = "df062c89d237ac09668f559b5551988755434aab945d870529772e92312c33c3"
CELL_COUNT = 8
OPTIONAL_RESULT = "Datasets = PyArrow · 1,866,256 rows × 7 columns\n"


def require(condition, message):
    if not condition:
        raise ValueError(message)


def no_network(event, args):
    if event in {"socket.connect", "socket.getaddrinfo", "socket.gethostbyname",
                 "socket.gethostbyaddr", "socket.sendto", "socket.sendmsg",
                 "urllib.Request", "http.client.connect"}:
        raise RuntimeError("Offline check blocked a network request.")


def replay(path, use_datasets):
    raw = Path(__file__).with_name(NOTEBOOK).read_bytes()
    require(sha256(raw).hexdigest() == NOTEBOOK_SHA256,
            "Notebook SHA-256 differs. Use the unedited copy. 请使用未改动的笔记本。")
    doc = json.loads(raw)
    cells = [c for c in doc["cells"] if c["cell_type"] == "code"]
    require(doc["nbformat"] == 4 and len(cells) == CELL_COUNT, "Unexpected cell count.")
    env = {"__name__": "__main__", "DATA_FILE": path, "WITH_DATASETS": use_datasets}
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
            require(first.split("#")[0].strip() == "DATA_FILE = None" and
                    second.split("#")[0].strip() == "WITH_DATASETS = False",
                    "Unexpected settings.")
        out, err = StringIO(), StringIO()
        try:
            with redirect_stdout(out), redirect_stderr(err):
                exec(compile(source, "<" + label + ">", "exec"), env)
        except ImportError:
            raise ValueError("Install PyArrow. The optional data check also uses Datasets.") from None
        except Exception as exc:
            raise ValueError(f"{label} failed ({type(exc).__name__}). Check local inputs and versions. "
                             "请核对本地文件和版本。") from None
        require(not err.getvalue() and out.getvalue() == expected, f"Output differs in {label}.")
    expected = json.loads(Path(__file__).with_name("counts.json").read_bytes())
    require(env["summaries"] == expected, "Rebuilt counts differ from counts.json")
    mode = "PyArrow + Datasets" if use_datasets else "PyArrow"
    print(f"PASS · {len(cells)} cells · {len(env['table']):,} rows · {mode}", flush=True)
    return env["table"]


def emit(table, boundary, output):
    """Merge consecutive ranges for each key when its two membership flags stay constant."""
    packed = Struct(">IIB")
    found = {}

    def add(key, start, stop, mask):
        spans = found.get(key)
        if spans is None:
            found[key] = bytearray(packed.pack(start, stop, mask))
            return
        a, z, previous = packed.unpack_from(spans, len(spans) - packed.size)
        if z == start and mask == previous:
            packed.pack_into(spans, len(spans) - packed.size, a, stop, mask)
        else:
            spans.extend(packed.pack(start, stop, mask))

    # Continuity, order and all widths were proved in the second cell.
    start = 0
    columns = ["civil_" + boundary, "solar_" + boundary, "minutes"]
    for batch in table.select(columns).to_batches(max_chunksize=16384):
        for a, b, width in zip(*(col.to_pylist() for col in batch.columns)):
            stop = start + width
            if a == b:
                add(a, start, stop, 3)
            else:
                add(a, start, stop, 1)
                add(b, start, stop, 2)
            start = stop
    require(start == 105_190_560, "Unexpected last minute")
    for key in sorted(found):
        output.write(key + "\t" + found[key].hex() + "\n")


def compare_all(table):
    program = Path(__file__).with_name("cross-check.mjs")
    for boundary in ("23", "00"):
        with subprocess.Popen(["node", str(program), boundary], text=True, encoding="utf8",
                              stdin=subprocess.PIPE) as child:
            try:
                emit(table, boundary, child.stdin)
            finally:
                child.stdin.close()
            require(child.wait() == 0, f"Clock comparison failed at {boundary}:00")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("data", type=Path, help="intervals.parquet or the original Pillar Index ZIP")
    parser.add_argument("--datasets", action="store_true", help="Also check via local Datasets")
    parser.add_argument("--compare", action="store_true", help="Also compare every interval with the JS reader")
    args = parser.parse_args()
    require(sys.version_info >= (3, 10) and __debug__,
            "Use Python 3.10+ with assertions enabled. 请使用开启断言的 Python 3.10 以上版本。")
    sys.addaudithook(no_network)
    with TemporaryDirectory() as tmp:
        os.environ.update(HF_HUB_OFFLINE="1", HF_DATASETS_OFFLINE="1",
                          HF_HUB_DISABLE_TELEMETRY="1", HF_HUB_DISABLE_IMPLICIT_TOKEN="1",
                          HF_DATASETS_DISABLE_PROGRESS_BARS="1", HF_HOME=str(Path(tmp) / "hf"))
        table = replay(args.data.resolve(), args.datasets)
        if args.compare:
            compare_all(table)


if __name__ == "__main__":
    try:
        main()
    except ValueError as exc:
        raise SystemExit(str(exc)) from None
    except OSError:
        raise SystemExit("Check the local files, read permissions and Node.js path. 请核对本地文件、权限与 Node.js。") from None
