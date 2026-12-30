# FatePal Chart Pairs 1.2.0

## Can a BaZi hour pillar exclude a Zi Wei placement?

Only after confirming that both charts use the same hour boundaries. In [FPX-025-A](https://prcrecluse.github.io/fatepal/datasets/#trace=FPX-025-A-2-swap-shared), Life is in 丑 and Body in 卯. These two clues admit month 1 at 丑 and month 7 at 未. The hour pillar from the other chart is 壬子. Its branch 子 matches neither possibility.

| What is known about the clock? | Request | Expected placement IDs |
| --- | --- | --- |
| The convention is unknown | [FPH-646](https://prcrecluse.github.io/fatepal/datasets/#FPH-646) | `ZW-01-01`, `ZW-07-07` |
| The conventions differ | [FPH-074](https://prcrecluse.github.io/fatepal/datasets/#FPH-074) | `ZW-01-01`, `ZW-07-07` |
| The charts share boundaries | [FPH-360](https://prcrecluse.github.io/fatepal/datasets/#FPH-360) | Empty set |

[Open the guide](https://prcrecluse.github.io/fatepal/datasets/#mcp_checks) · [Trace the source rows](TRACE.md) · [Data and checksums](https://github.com/PRCrecluse/fatepal/releases/tag/dataset-guide-v1.0.0) · [Original 168-pair description](../../data/README.md)

The original civil time is 01:04 on 29 February 2024, at 115° E and UTC+08:00. Apparent solar time at this location is 00:31:26 in the recorded runs. The A and B clocks lead to 癸丑 and 壬子 respectively. Applying the shared convention to the swapped pillar tests a counterfactual. Neither chart becomes invalid.

## Which table should I open?

Use the `fatepal-chart-pairs` directory in the ten-dataset ZIP. All four configurations have one `test` split. The [original test table](https://prcrecluse.github.io/fatepal/datasets/#pairs) is byte-identical to the one in the [earlier archive](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip). That archive contains only the first table from this folder.

| File | Rows | Unit and key |
| --- | ---: | --- |
| `test.parquet` | 168 | One controlled comparison, keyed by `id` such as `FPX-025`. Read `a` and `b` for inputs, `left` and `right` for results. |
| [hours.parquet](https://prcrecluse.github.io/fatepal/datasets/#hours) | 1,728 | One grid position and one proposed branch. `id` appends a two-digit branch index to the placement ID. |
| [side_checks.parquet](https://prcrecluse.github.io/fatepal/datasets/#side_checks) | 336 | One side of a pair, keyed by `id` such as `FPX-025-A`. Includes the two clocks, pillars, position and the swapped-hour result. |
| [mcp_checks.parquet](https://prcrecluse.github.io/fatepal/datasets/#mcp_checks) | 858 | One distinct argument object, keyed by `id` such as `FPH-360`. `source_calls` preserves every contributing request. |

- **Grid.** Each of 144 month/hour placements has twelve probes. `result` identifies the original placement in 144 rows and its six-branch alternative in another 144. The other 1,440 have no match. With Wen Chang known, only the original 144 survive. The probe stem is illustrative. Use `placement` and `probeBranch` to find the row, even if the supplied stem differs.
- **Chart sides.** The source pillar matches its own placement in all 336 rows. Substituting the other side’s hour under the shared assumption keeps 260 placements and rejects 76. Of the latter, 28 come from the solar examples and 48 from the hour examples. A null `crossed` records a failed comparison.
- **Clock checks.** BaZi and Zi Wei report the same second on 325 sides and differ by one second on 11. Their hour branches still agree in the 11. Checking the hour stem from the printed day alone reproduces 301 sides. With the documented late 子 calculation, `clockOK` is true for all 336. Keep the placement date, day pillar and day used for the hour stem separate. See [Late Zi](../../experiments/late-zi/README.md).
- **Tool requests.** `arguments_json` is the real argument object serialized with sorted keys. `same_branch` records possible matches if hours are comparable. `matches` applies the actual `basis`. `prior_count` precedes the hour check and `count` follows it. `group` connects source pairs with shared Life/Body readings. Always keep a whole group together when making subsets.

## Run the comparisons

From the extracted folder, run the included `verify_hours.py` with Python 3.9 or later. The [executed notebook](hour_checks.ipynb) in the same folder uses local data and the standard library.

```sh
python3 verify_hours.py
```

For a direct Parquet lookup, install [the pinned packages](../requirements.txt) and run the following in that folder.

```python
from datasets import load_dataset

t = load_dataset("parquet", data_files={"test": "mcp_checks.parquet"}, split="test")
answers = {r["id"]: r["matches"] for r in t}
assert answers["FPH-646"] == answers["FPH-074"] == ["ZW-01-01", "ZW-07-07"]
assert answers["FPH-360"] == []
assert sum(t["frequency"]) == 4032
```

The [standalone reconstruction](../../experiments/hour-policy/README.md) derives all 858 requests from the original `pairs.jsonl`. The [scorer](../../experiments/hour-policy/SCORING.md) reports the exact placement-set error by request, source-call weight and group. The labels test one rule implementation. These are synthetic examples with public answers.

Credit FatePal contributors, OpenFate Engineering and OpenFate under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Preserve the [source notices](NOTICE.md), configuration, row IDs, method and any changes. Software is MIT.
