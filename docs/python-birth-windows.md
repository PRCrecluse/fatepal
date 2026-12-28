# Can the same local minute have two UTC times?

In the synthetic New York window [FPW-003](https://prcrecluse.github.io/fatepal/birth-time/#FPW-003), 01:30 occurs twice on 7 November 2021. Both readings have the BaZi hour pillar 乙丑. The Midheaven changes signs between the two instants.

| Local date, time and offset | UTC instant | CSV row | MCP number | Midheaven |
| --- | --- | ---: | ---: | --- |
| 2021-11-07T01:30−04:00 | 2021-11-07T05:30:00Z | 10 | 11 | Taurus |
| 2021-11-07T01:30−05:00 | 2021-11-07T06:30:00Z | 31 | 32 | Gemini |

The [Python example](../examples/load_birth_windows.py) runs from a checkout with Python 3.12 and the packages in [huggingface/requirements.txt](../huggingface/requirements.txt). The default reads the two [local Parquet files](../experiments/window/parquet/). It needs no account, web build or running MCP server.

```sh
python3 -m pip install -r huggingface/requirements.txt
python3 examples/load_birth_windows.py --topic fold
python3 examples/load_birth_windows.py FPW-003 01:30
python3 examples/load_birth_windows.py FPW-005 02:30 --json
python3 examples/load_birth_windows.py FPW-011 00:00
```

A **fold** keeps both offsets, ordered by UTC. A **gap** is an in-range label that never occurred. FPW-005 at 02:30 has zero rows. Asking for 04:00 there raises an error because the window ends at 03:05. In FPW-011, midnight is 2024-03-01T00:00 in Taipei and 2024-02-29T16:00:00Z in UTC. Keep both dates.

## Query the two tables in Python

Run from the repository root. Each returned table stays in memory after the temporary cache closes.

```python
from examples.load_birth_windows import load_birth_windows

study = load_birth_windows()
assert (len(study.windows), len(study.observations)) == (17, 1841)
fold = study.inspect_birth_minute("FPW-003", "01:30")
for row in fold["rows"]:
    print(row["number"], row["local"], row["offset"], row["utc"], row["mcSign"])
assert fold["citation"]["pointers"] == ["/rows/10", "/rows/31"]
assert study.inspect_birth_minute("FPW-005", "02:30")["rows"] == []
assert study.compare_birth_window("FPW-012")["stats"]["stableFields"] is None
print([w["id"] for w in study.find_birth_windows("clock-split")["windows"]])
```

Join `windows.id` to `observations.case`. Preserve all windows, including FPW-006 and FPW-012 with no observations. The observation key is `(case, row)`. The 1,841 rows span 1,716 distinct UTC instants. Ninety instants recur in multiple windows. Random splits can place the same instant on both sides of an evaluation.

With an ID alone the CLI shows the window. Append a local `HH:MM` to inspect one label. Use `--json` for the structured content of `find_birth_windows`, `compare_birth_window` or `inspect_birth_minute`. Rows and JSON pointers start at zero. Use the one-based `number` for MCP chapter comparisons. The two Parquet tables contain chapter change positions. Replaying complete chapter text still requires the chart engine.

## Keep a verified offline copy

```sh
python3 examples/load_birth_windows.py --public --cache-dir ./window-cache FPW-003 01:30
python3 examples/load_birth_windows.py --data-dir ./window-cache FPW-003 01:30
```

Only `--public` permits the Python standard library to retrieve missing files from the fixed [windows](https://prcrecluse.github.io/fatepal/birth-time/parquet/windows.parquet) and [observations](https://prcrecluse.github.io/fatepal/birth-time/parquet/observations.parquet) URLs. Without a cache directory, public downloads are temporary. The script checks both pinned sizes and SHA-256 digests before loading either file through Hugging Face Datasets with local files only and `token=False`. A mismatched existing file stops the run and remains untouched.

The reader rebuilds the [case index](https://prcrecluse.github.io/fatepal/birth-time/cases/index.json) including all 17 case hashes, then checks the index digest. Use `study.case_json("FPW-003")` or `study.index_json()` for the corresponding JSON text. If a built site is available, `--index dist/site/birth-time/cases/index.json` adds a byte comparison with that local copy. See [data credits and scope](../experiments/window/NOTICE.md).

## Test the reader

Run `python3 -B test/test_load_birth_windows.py` from the project root. With Node.js 20 or later and the project dependencies installed, add `--mcp` to compare against the actual stdio server. If you built the static site, add `--index dist/site/birth-time/cases/index.json` to verify its index and all 17 case files.

[Interactive minute lookup](https://prcrecluse.github.io/fatepal/mcp/) · [MCP tools and chapter comparisons](agents.md#compare-birth-time-windows) · [How the examples were generated](../experiments/window/README.md) · [Credits and license](../experiments/window/NOTICE.md)

The inputs are synthetic. The tables document changes under specific calculation rules. They do not test the accuracy of personal predictions.
