"""Replay this directory's trusted Chart Studies notebook as plain Python, without Jupyter."""
import argparse
import io
import json
from contextlib import redirect_stderr, redirect_stdout
from pathlib import Path


def require(ok, message):
    if not ok:
        raise ValueError(message)


def run(data, use_datasets):
    if not __debug__:
        raise ValueError("Enable Python assertions for this check.")
    notebook = Path(__file__).with_name("FatePal-Chart-Studies.ipynb")
    doc = json.loads(notebook.read_bytes())
    cells = [c for c in doc["cells"] if c["cell_type"] == "code"]
    require(doc["nbformat"] == 4 and len(cells) == 15, "Unexpected notebook layout.")
    require(len({c["id"] for c in cells}) == len(cells), "Duplicate cell ID.")

    # Only the two user settings vary. The path is a value, never Python source.
    env = {"__name__": "__main__"}
    for count, cell in enumerate(cells, 1):
        label = cell["id"]
        outputs = cell["outputs"]
        require(cell["execution_count"] == count and outputs, "Missing execution or output.")
        require(all(o["output_type"] == "stream" and o["name"] == "stdout" for o in outputs),
                "Expected plain text results.")
        expected = "".join("".join(o["text"]) for o in outputs)
        if label == "load-configs" and use_datasets:
            expected = "Parquet = JSONL · 逐字段一致\n"

        source = "".join(cell["source"])
        if count == 1:
            first, second, source = source.split("\n", 2)
            require(first.split("#")[0].strip() == "DATA_DIR = None" and
                    second.split("#")[0].strip() == "WITH_DATASETS = False",
                    "Use the published default settings for this check.")
            env.update(DATA_DIR=data, WITH_DATASETS=use_datasets)
        out, err = io.StringIO(), io.StringIO()
        try:
            with redirect_stdout(out), redirect_stderr(err):
                exec(compile(source, "<chart-studies>", "exec"), env)
        except ImportError:
            raise ValueError("Check that Datasets and PyArrow are installed for --datasets.") from None
        except Exception:
            raise ValueError(f"Cell {label} failed. Check the folder, files and versions.") from None
        require(not err.getvalue() and out.getvalue() == expected, f"Output differs in {label}.")

    if use_datasets:
        require(len(env["hf"]) == 3, "Expected three in-memory datasets.")
    print(f"PASS · {len(cells)} cells · {'JSONL + Datasets' if use_datasets else 'JSONL'}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", nargs="?", type=Path, help="Unpacked dataset folder")
    parser.add_argument("--datasets", action="store_true", help="Check all local Parquet fields too")
    args = parser.parse_args()
    run(args.directory, args.datasets)


if __name__ == "__main__":
    try:
        main()
    except ValueError as exc:
        raise SystemExit(str(exc)) from None
    except (KeyError, OSError, TypeError):
        raise SystemExit("Cannot read the bundled notebook or data folder.") from None
