# FatePal MCP Clock Settings 1.1.0

## Why can two programs disagree on the same birth time?

The same clock reading can stand for civil time or apparent solar time, and the next day can start at 00:00 or 23:00. In [FPX-001-A](https://prcrecluse.github.io/fatepal-devkit/#FPX-001-A) the local reading is 23:55 on 29 February 2024, at longitude 120° E and offset UTC+08:00. Keeping the UTC instant fixed gives four rows.

| Profile | BaZi clock | Zi Wei clock | Day pillar | Hour pillar |
| --- | --- | --- | --- | --- |
| `civil_00` | 23:55:00 | 23:55:00 | 癸亥 | 甲子 |
| `civil_23` | 23:55:00 | 23:55:00 | 甲子 | 甲子 |
| `solar_00` | 23:42:36 | 23:42:37 | 癸亥 | 甲子 |
| `solar_23` | 23:42:36 | 23:42:37 | 甲子 | 甲子 |

The chart dates reflect the selected day convention. The one-second discrepancy on the solar clock leaves both calculations in the same double hour. The unchanged hour pillar is insufficient evidence to identify a day boundary.

[Open the four source rows](https://prcrecluse.github.io/fatepal/datasets/#clock_settings) · [Read the recorded settings](https://prcrecluse.github.io/fatepal/datasets/#clock_references) · [Data and checksums](https://github.com/PRCrecluse/fatepal/releases/tag/dataset-guide-v1.0.0) · [Source](https://github.com/PRCrecluse/fatepal-devkit/tree/v1.1.0/mcp-clocks)

## Which key should I use?

In `fatepal-mcp-clock-settings`, each file is one `test` split. `references.parquet` has 371 unique `case` labels. Each points to one `input_id` and one recorded `profile`. `settings.parquet` contains 309 input records × 4 profiles = 1,236 rows. Those inputs represent 252 UTC instants. The `example` on the settings side is a representative label. To recover all named cases, start with the references.

The optional zone in an FPX reference is blank. The numeric offset remains available in settings. For the 48 repeated-hour sides, the source pair and [repetition windows](REPEATED.md) also retain the IANA zone. Keep A and B separate when two occurrences share a local time. The [case trace](TRACE.md) checks the UTC instant after joining.

With the [pinned packages](../requirements.txt), run this from the extracted directory.

```python
import pyarrow.parquet as pq

refs = {r["case"]: r for r in pq.read_table("references.parquet").to_pylist()}
rows = pq.read_table("settings.parquet").to_pylist()
index = {(r["input_id"], r["profile"]): r for r in rows}
assert len(index) == len(rows) == 1236
keys = [(r["input_id"], r["profile"]) for r in refs.values()]
assert len(keys) == 371 and len(set(keys)) == 369
assert all(k in index for k in keys)
r = refs["FPX-001-A"]
assert r["profile"] == "civil_00"
solar = index[r["input_id"], "solar_23"]
assert solar["bazi_clock"][-8:] == "23:42:36"
assert solar["ziwei_clock"][-8:] == "23:42:37"
```

## How much do defaults matter?

The checked fields of FatePal Local 1.5.0 and OpenFate MCP 0.8.0 agreed on all 1,236 matched configurations. Both use related calculation engines. The test measures agreement on those fields and versions.

For the omission behavior observed in that OpenFate version, use `solar_23` for BaZi and `civil_23` for Zi Wei. Compared with the **369 distinct recorded input/profile pairs**, this changes BaZi alone in 68, Zi Wei alone in 18 and both in 45. The other 238 agree. Counting all 371 labels gives 69, 18, 45 and 239 respectively. Two labels repeat effective settings.

The BaZi test compares the four pillar strings. The Zi Wei digest in `ziwei_sha256` covers the Life and Body indices, element class, palaces and transformations. The digest changed in 42 of the 371 named cases while Life and Body stayed in place. Neither a clock shift by itself nor a different input label counts as a chart difference.

Credit FatePal contributors, OpenFate Engineering, OpenFate, SylarLong and iztro contributors, 6tail and Don Cross. Retain the [original notices](https://github.com/PRCrecluse/fatepal-devkit/blob/v1.1.0/mcp-clocks/NOTICE.md) and [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) attribution. These synthetic inputs test reproducibility. They cannot establish which settings a person intended.
