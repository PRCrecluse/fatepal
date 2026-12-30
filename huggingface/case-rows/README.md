# FatePal Case Rows

**Find an example in ten Parquet tables.** [Open FPX-025-B](https://prcrecluse.github.io/fatepal/case-rows/#FPX-025-B) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/case-rows/#FPX-025-B) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/case-rows/#FPX-025-B) · [Offline kit](https://github.com/PRCrecluse/fatepal/releases/download/case-rows-v1.0.0/FatePal-Case-Rows-1.0.0.zip) · [CSV](https://prcrecluse.github.io/fatepal/case-rows/rows.csv) · [JSON](https://prcrecluse.github.io/fatepal/case-rows/index.json)

**Why did a join lose 248 inputs?** Two tables use `chart_id` for different groups. An ID can stand for a set of inputs with the same Zi Wei calculation, a different set with the same Western chart, or both. The full list of inputs for each group is in `aliases`. Expand it independently in each table, keeping the original row number before joining.

| Match by representative ID alone | Inputs |
|---|---:|
| Both tables | 88 |
| Zi Wei only | 37 |
| Western houses only | 200 |
| Neither | 11 |
| Matched in both after resolving aliases | 336 |

Each of 168 pairs has an A side and a B side. Among these 336 inputs, the two tables use different representative IDs for 239. Within a pair, A and B share both representatives in 10 pairs, only the Zi Wei representative in 96, only the Western one in 38, and neither in 24. Sharing an ID for one calculation establishes nothing about the others.

## Read the evidence without installing anything

Download and verify the [release](https://github.com/PRCrecluse/fatepal/releases/tag/case-rows-v1.0.0). In the extracted folder, open `guide/en.html` or another language in `guide/`. Choose a pair and a side. Each row opens the exact filename, configuration, SHA-256 and a command to read the first record in that range. Save citations as JSON. A saved citation includes fixed synthetic inputs and source identifiers. The separate `attach.html` fragment adds links to the packaged Chart Lab and expects its document structure.

The reader uses no external scripts, remote model or user records. Its charts come from the four specified releases. Opening an external link leaves the offline file. The 12 translations share the same keys, numbers and source spelling for fields and status codes.

## Rebuild from four files

Keep these files intact in a folder named `archives`. You can also use `--data` with the parent of four extracted dataset folders. Both modes validate the original Parquet files by SHA-256. The archive mode additionally validates the enclosing ZIP. No script from any archive is run.

| Collection | Fixed file | Included configurations |
|---|---|---|
| [Chart Pairs](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) | FatePal-HuggingFace.zip | default |
| [Rule Evidence](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) | FatePal-Rule-Evidence.zip | inputs, rules, evaluations |
| [Chart Studies](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) | FatePal-Chart-Studies.zip | ziwei_borrowing, house_placements |
| [Timing](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) | FatePal-Timing.zip | endpoints, birth_seconds, ziwei_layers, transit_aspects |

From the extracted Case Rows folder, use Python 3.12, PyArrow 27 and SQLite with JSON support. The optional SQL check uses the standard `sqlite3` module.

```sh
python -m pip install pyarrow==27.0.0
python case_rows.py --archives archives --check index.json
python case_rows.py --archives archives --endpoint FPX-025-B
python case_rows.py --archives archives --endpoint FPX-025-B --table ziwei_borrowing --row 0
python audit_rows.py --archives archives index.json
python test_rows.py --archives archives
```

In a source checkout, run the same commands from `huggingface/case-rows` with `../../web/case-rows/index.json` in place of `index.json`. To create a fresh copy, run `python case_rows.py --archives archives --all > rebuilt.json`. From the repository root run `npm ci --ignore-scripts`, `node scripts/case-rows.mjs` and `python huggingface/case-rows/pack.py` for a fresh offline ZIP. The packing step refuses to replace an existing ZIP.

## Which rows belong to FPX-025-B?

[Chart Lab](https://prcrecluse.github.io/fatepal/#case=FPX-025&lang=en&side=B) records 01:04 on 29 February 2024 at UTC+08:00. B applies apparent solar time at 115° E. Its BaZi clock reads 00:31:26 and the hour pillar changes from 癸丑 to 壬子. Six rule statuses change. Both sides represent the same UTC instant, so they share their Western chart.

| Table | Zero-based offsets, inclusive | How to verify the match |
|---|---:|---|
| pairs | 24 | `id = FPX-025`, input `b` and output `right` |
| inputs | 49 | `id = FPX-025`, `side = b` |
| rules | 0–146 | Global definition dictionary, keyed by `system` and `rule` |
| evaluations | 7203–7349 | Same pair and side as inputs, one result per definition |
| endpoints | 49 | `endpoint_id = FPX-025-B` |
| birth_seconds | 2940–2999 | Same endpoint, seconds 00 through 59 |
| ziwei_layers | 980–999 | Five layers and four transformations per layer |
| transit_aspects | 5880–5999 | Ten transiting bodies against twelve natal points |
| ziwei_borrowing | 0–11 | `FPX-001-A`, Life at 0 borrows 天機 and 太陰 from Travel at 6 |
| house_placements | 240–249 | `FPX-025-A`, Sun at 240 is in house 4 under both systems |

Only the ten tables with the shared pairs, their rule dictionary or the related chart aliases are included. The format checks, birth windows, observations, independent reverse searches and fixed-longitude intervals have different keys. Combining them by a shared date, clock or pillar string can introduce unrelated records.

## Use the original rows with Hugging Face Datasets

Install `datasets==5.2.0` for this example. Set `root` to the parent of the extracted data folders. To read a Parquet file from a Hub snapshot, first verify the digest and configuration against the saved citation. A local snapshot can be in a different directory. File order can change after transformations.

```python
import json
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

root = Path("data")
citation = json.loads(Path("FPX-025-B.json").read_bytes())
for source in citation["sources"][-2:]:
    path = root / source["member"]
    assert sha256(path.read_bytes()).hexdigest() == source["sha256"]
    rows = load_dataset("parquet", data_files={"test": str(path)}, split="test")
    indexes = [i for i, a in enumerate(rows["aliases"]) if citation["endpoint"] in a]
    assert indexes == list(range(source["offset"], source["last"] + 1))
    assert all(rows[i]["chart_id"] == source["representative"] for i in indexes)
    print(source["config"], indexes[0], indexes[-1], source["representative"])
```

For a published snapshot, the [Hugging Face rows endpoint](https://huggingface.co/docs/dataset-viewer/rows) uses a zero-based `offset`. Use the confirmed dataset ID, configuration and `test` split. A request is limited to 100 rows. Split a 147-row range into 100 and 47, and a 120-row range into 100 and 20. Check the snapshot and original file order before reusing a local offset. Use the linked ZIPs when the hosted table cannot be verified.

## Three checks that change how to read a case

* **[FPX-022](https://prcrecluse.github.io/fatepal/case-rows/#FPX-022-B)**. Both `endpoints.ziwei` projections are identical. The full chart groups differ. In `ziwei_borrowing` four auxiliary stars move. 恩光 shifts from offset 504 to 517, 三台 from 506 to 519, 天貴 from 510 to 523, and 八座 from 512 to 523. Two land in the same palace. Seven palaces change. Deduplicating the reduced projections gives 124 groups instead of 125.
* **[FPX-026-B](https://prcrecluse.github.io/fatepal/case-rows/#FPX-026-B)**. `inputs.clock_delta_seconds` measures the Zi Wei clock minus the BaZi clock. At offset 51 the two readings are 02:57:16 and 02:57:15. Both differ from the recorded 03:04. Eleven inputs have a one-second difference.
* **[FPX-049](https://prcrecluse.github.io/fatepal/case-rows/#FPX-049-B)**. The repeated 01:30 in New York has two UTC instants. The chart and instant calculations disagree about the month pillar. Both sides in FPX-049 and FPX-053 retain `PILLAR_TERM_BOUNDARY_MISMATCH`. Leave the exact onset null for all 240 affected rows.

## Machine-readable contract

`rows.csv` has one citation per input and table. `index.json` stores `records[endpoint].offsets` in `order`. Pair each entry with `widths` in that same order. Offsets start at zero. In the CSV, `last = offset + length - 1`. The companion dataset guide numbers displayed rows from one.

Each input references 519 rows, including 147 shared definitions. The 3,360 ranges cover every one of the 121,959 physical rows. There are 174,384 references including reuse. The data contains 455 changes in rule status counted once per pair and rule. The examples test calculation choices and data handling. They cannot establish predictive accuracy.

- `states` in an input is a string. For each character at index `i`, look up `states[Number(character)]` in the top-level array. `rules[i]` is the matching system, rule ID and name.
- `palaces[record.ziwei].palaces[i]` holds the palace name, branch, source index, major star names after any borrowing, and auxiliary star names. Add `i` to the palace offset to locate the raw row. The full record includes further fields.
- `placements[record.houses].houses[i]` holds whole-sign house, equal house and longitude. `bodies[i]` identifies the body. The comparison counts differences in house numbers. The Sun, Moon and angles in the compact pair data truncate to four decimal places. The original longitudes have higher precision.
- The timing illustration uses 9 August 2025 at 04:00 UTC. The stored onset examples vary the second of the recorded birth minute. Each is a separate calculation.
- The browser displays the active input, its selected rows and some paired differences. Inspect the source rows for omitted details. The comparison does not test equality of every field, such as star brightness or transformations.

Cite **FatePal contributors, FatePal Case Rows 1.0.0**, the linked dataset releases, endpoint, table, split, offset, length and digest. Include the original credits, license and a description of any changes. See [NOTICE.md](NOTICE.md) and [CITATION.cff](CITATION.cff).
