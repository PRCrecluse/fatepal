# Which FatePal dataset answers my question?

Compare seven open datasets for BaZi, Zi Wei Dou Shu and Western astrology. Check a specific row before you download the full table.

Pick a calculation, inspect the source rows and run the example with Python or Hugging Face Datasets. Every example uses synthetic data.

[Dataset guide](https://prcrecluse.github.io/fatepal/datasets/) · [Source code](https://github.com/PRCrecluse/fatepal) · [Download all table references](https://prcrecluse.github.io/fatepal/datasets/catalog.json) · [Six-dataset snapshot](https://github.com/PRCrecluse/fatepal/raw/timing-data-v1.0.0/web/datasets/catalog.json)

[English](https://prcrecluse.github.io/fatepal/datasets/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/datasets/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/datasets/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/datasets/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/datasets/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/datasets/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/datasets/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/datasets/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/datasets/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/datasets/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/datasets/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/datasets/index.md)

7 datasets · 15 test tables · 1,990,194 rows across all tables

[Why do 93 rows flagged for review correspond to just 61 instants?](https://prcrecluse.github.io/fatepal/late-zi/)

Some tables reuse the same charts. The total counts rows, with overlaps. These records test software and cannot establish predictive accuracy.

[How do I trace a chart to its source rows?](https://prcrecluse.github.io/fatepal/case-rows/) · FPX-025-B

FatePal Pillar Index · [Four Pillars reverse lookup, 1900–2099 · 120° E · UTC+08:00 · No daylight saving](https://prcrecluse.github.io/fatepal/pillar-index/) · [Check the five source rows](https://prcrecluse.github.io/fatepal/datasets/#intervals)

## Browse by question

- [What changes when the day begins at 23:00?](https://prcrecluse.github.io/fatepal/datasets/#pairs) · `pairs`
- [Will the chart reader accept three pillars?](https://prcrecluse.github.io/fatepal/datasets/#checks) · `checks`
- [How many instants can one time window contain?](https://prcrecluse.github.io/fatepal/datasets/#windows) · `windows`
- [Which New York 01:30 does this record mean?](https://prcrecluse.github.io/fatepal/datasets/#observations) · `observations`
- [Why does a chart have no usable onset time?](https://prcrecluse.github.io/fatepal/datasets/#inputs) · `inputs`
- [How often is the Direct Officer pattern unresolved?](https://prcrecluse.github.io/fatepal/datasets/#rules) · `rules`
- [Did the rule change when the day boundary moved?](https://prcrecluse.github.io/fatepal/datasets/#evaluations) · `evaluations`
- [Why do two searches give 41 matches in a 21-minute window?](https://prcrecluse.github.io/fatepal/datasets/#pillar_reverse) · `pillar_reverse`
- [Can a palace without major stars still have a transformation?](https://prcrecluse.github.io/fatepal/datasets/#ziwei_borrowing) · `ziwei_borrowing`
- [Why is Saturn in house 7 in one system and house 6 in the other?](https://prcrecluse.github.io/fatepal/datasets/#house_placements) · `house_placements`
- [Can a year label select the wrong ten-year cycle?](https://prcrecluse.github.io/fatepal/datasets/#endpoints) · `endpoints`
- [Can one second move the nominal onset back almost an hour?](https://prcrecluse.github.io/fatepal/datasets/#birth_seconds) · `birth_seconds`
- [Does the same star carry the same transformation in every layer?](https://prcrecluse.github.io/fatepal/datasets/#ziwei_layers) · `ziwei_layers`
- [Which side of the 6° limit is Venus on?](https://prcrecluse.github.io/fatepal/datasets/#transit_aspects) · `transit_aspects`
- [Both clocks find 123 minutes. How many match on both?](https://prcrecluse.github.io/fatepal/datasets/#intervals) · `intervals`

## FatePal Chart Pairs · Chart pairs

Version `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Read the field guide](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-chart-pairs.md.in) · [Source code](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Download ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669`

### What changes when the day begins at 23:00?

FPX-001 keeps the birth time at 23:55. Switching the day boundary changes the day pillar and the calendar date used for Zi Wei.

One pair of charts with a controlled change.

[pairs](https://prcrecluse.github.io/fatepal/datasets/#pairs) · [Open the matching program](https://prcrecluse.github.io/fatepal/compare/)

- File · `fatepal-chart-pairs/test.parquet`
- Rows 168 · Split `test` · Configuration `default`
- Lookup fields · `id`
- Column names · `id`, `topic`, `a`, `b`, `zone`, `guide`, `version`, `changedInputs`, `left`, `right`, `changed`, `stable`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 1**

- `id` = `FPX-001`
- `a.time` = `23:55`
- `changedInputs` = `["midnight"]`
- `left.day` = `癸亥`
- `right.day` = `甲子`
- `left.ziweiDate` = `2024-02-29`
- `right.ziweiDate` = `2024-03-01`

**What to check** · Compare both sides of the pair before attributing a difference to the clock.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("test.parquet").resolve(strict=True)
digest = "3806248de9c9e48d10a5fe0d3d9f7309b5751c7500e4346aa7e6aadcbd0a9679"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 168
fields = [
    "id",
    "a.time",
    "changedInputs",
    "left.day",
    "right.day",
    "left.ziweiDate",
    "right.ziweiDate",
]
for i in [0]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Four Pillars Checks · Four Pillars checks

Version `1.0.0` · [MIT](https://opensource.org/license/mit) · [Read the field guide](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-four-pillars-checks.md.in) · [Source code](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Download ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669`

### Will the chart reader accept three pillars?

FP-013 contains three pillars. It fails the format check before month or hour checks can run.

One text input and its validation result.

[checks](https://prcrecluse.github.io/fatepal/datasets/#checks) · [Open the matching program](https://prcrecluse.github.io/fatepal/data/four-pillars/)

- File · `fatepal-four-pillars-checks/test.parquet`
- Rows 48 · Split `test` · Configuration `default`
- Lookup fields · `id`
- Column names · `id`, `synthetic`, `category`, `title`, `input`, `pillars`, `ok`, `exit_code`, `failed`, `skipped`, `expected_month`, `expected_hour`, `note`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 13**

- `id` = `FP-013`
- `input` = `壬午 庚戌 壬申`
- `ok` = `false`
- `failed` = `["format"]`
- `skipped` = `[]`
- `expected_month` = `null`
- `expected_hour` = `null`

**What to check** · A skipped check is different from a failed check.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("test.parquet").resolve(strict=True)
digest = "2c140bb7427b9d41c79316d2f1c57c6c268cab6649c114fb962595928a1d4c0d"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 48
fields = [
    "id",
    "input",
    "ok",
    "failed",
    "skipped",
    "expected_month",
    "expected_hour",
]
for i in [12]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Birth Time Windows · Birth time windows

Version `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Read the field guide](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/windows/fields.md.in) · [Source code](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Download ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Birth-Time-Windows.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `a21f4aa55ce0dd7abe89c5ea7ec9344f22c7caf67e0c8c26bc57079867aed2ab`

### How many instants can one time window contain?

FPW-003 covers 21 local minute labels in New York. The repeated hour gives 42 observations.

One local time interval with its calculation settings and summary.

[windows](https://prcrecluse.github.io/fatepal/datasets/#windows) · [Open the matching program](https://prcrecluse.github.io/fatepal/birth-time/)

- File · `fatepal-birth-time-windows/windows.parquet`
- Rows 17 · Split `test` · Configuration `windows`
- Lookup fields · `id`
- Column names · `id`, `version`, `input`, `clock`, `stats`, `segments`, `chapters`, `values`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 3**

- `id` = `FPW-003`
- `input.date` = `2021-11-07`
- `input.zone` = `America/New_York`
- `input.from` = `01:20`
- `input.to` = `01:40`
- `clock.wallMinutes` = `21`
- `stats.observations` = `42`

**What to check** · Count the minute labels separately from the UTC instants.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("windows.parquet").resolve(strict=True)
digest = "bc917719be998d408cb057ebd9f171f3938e6562129b5125385b6cf3d4aef51b"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 17
fields = [
    "id",
    "input.date",
    "input.zone",
    "input.from",
    "input.to",
    "clock.wallMinutes",
    "stats.observations",
]
for i in [2]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Which New York 01:30 does this record mean?

In FPW-003, the first 01:30 maps to 05:30 UTC and the second to 06:30 UTC.

One occurrence of a local minute with a known offset.

[observations](https://prcrecluse.github.io/fatepal/datasets/#observations) · [Open the matching program](https://prcrecluse.github.io/fatepal/birth-time/)

- File · `fatepal-birth-time-windows/observations.parquet`
- Rows 1,841 · Split `test` · Configuration `observations`
- Lookup fields · `case + row`
- Column names · `case`, `row`, `local`, `offset`, `utc`, `occurrence`, `candidates`, `year`, `month`, `day`, `hour`, `ziweiDate`, `lifeBranch`, `lifeStars`, `bodyBranch`, `ascendantSign`, `mcSign`, `sunSign`, `moonSign`, `ascendant`, `midheaven`, `sun`, `moon`, `baziClock`, `ziweiClock`, `clockDeltaSeconds`, `daySplit`, `hourSplit`, `termDifferences`, `instantYear`, `instantMonth`, `onsetStatus`, `onsetReason`, `cycleStart`, `cycleDirection`, `firstCycle`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 73**

- `case` = `FPW-003`
- `row` = `10`
- `local` = `2021-11-07T01:30`
- `offset` = `-04:00`
- `utc` = `2021-11-07T05:30:00Z`
- `occurrence` = `1`
- `candidates` = `2`

**Row 94**

- `case` = `FPW-003`
- `row` = `31`
- `local` = `2021-11-07T01:30`
- `offset` = `-05:00`
- `utc` = `2021-11-07T06:30:00Z`
- `occurrence` = `2`
- `candidates` = `2`

**What to check** · Keep the offset and occurrence number when you group records by local time.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("observations.parquet").resolve(strict=True)
digest = "d6f4722a1d761e41fb1d282821ecd6da2e2f38245282bc910bee4e1f323dfad5"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1841
fields = [
    "case",
    "row",
    "local",
    "offset",
    "utc",
    "occurrence",
    "candidates",
]
for i in [72, 93]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Rule Evidence · Pattern rules and evidence

Version `v1.5.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Read the field guide](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/rule-evidence/FIELDS.md) · [Source code](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Download ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640`

### Why does a chart have no usable onset time?

In FPX-049 the chart clock yields 戊戌 for the month. The instant falls after the solar term and gives 己亥. The engine withholds the onset.

One side of a chart pair with the two clock readings.

[inputs](https://prcrecluse.github.io/fatepal/datasets/#inputs) · [Open the matching program](https://prcrecluse.github.io/fatepal/compare/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- File · `fatepal-rule-evidence/inputs.parquet`
- Rows 336 · Split `test` · Configuration `inputs`
- Lookup fields · `id + side`
- Column names · `id`, `side`, `topic`, `changed_input`, `date`, `time`, `gender`, `longitude`, `latitude`, `offset`, `zone`, `fold`, `solar`, `midnight`, `instant`, `bazi_clock`, `ziwei_clock`, `ziwei_date`, `clock_delta_seconds`, `four_pillars`, `instant_pillars`, `term_differences`, `onset_status`, `onset_reason`, `onset_fallback`, `source_resource`, `input_pointer`, `case_url`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 97**

- `id` = `FPX-049`
- `side` = `a`
- `instant` = `2021-11-07T05:30:00.000Z`
- `four_pillars` = `辛丑 戊戌 己未 乙丑`
- `instant_pillars` = `辛丑 己亥 己未 乙丑`
- `onset_status` = `UNAVAILABLE`
- `onset_reason` = `PILLAR_TERM_BOUNDARY_MISMATCH`

**Row 98**

- `id` = `FPX-049`
- `side` = `b`
- `instant` = `2021-11-07T06:30:00.000Z`
- `four_pillars` = `辛丑 戊戌 己未 乙丑`
- `instant_pillars` = `辛丑 己亥 己未 乙丑`
- `onset_status` = `UNAVAILABLE`
- `onset_reason` = `PILLAR_TERM_BOUNDARY_MISMATCH`

**What to check** · Check the reason field before treating a missing time as an empty result.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("inputs.parquet").resolve(strict=True)
digest = "aa9331a0b837d7773029d90d643a0d1127d09f1064abef068deaad05a5b1618c"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 336
fields = [
    "id",
    "side",
    "instant",
    "four_pillars",
    "instant_pillars",
    "onset_status",
    "onset_reason",
]
for i in [96, 97]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### How often is the Direct Officer pattern unresolved?

The BaZi rule for 正官格 has 12 positive, 320 negative and 4 unresolved results.

One pattern rule with counts over all input charts.

[rules](https://prcrecluse.github.io/fatepal/datasets/#rules) · [Open the matching program](https://prcrecluse.github.io/fatepal/patterns/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- File · `fatepal-rule-evidence/rules.parquet`
- Rows 147 · Split `test` · Configuration `rules`
- Lookup fields · `system + rule`
- Column names · `system`, `rule`, `name`, `group`, `aliases`, `english`, `positive_sides`, `negative_sides`, `unresolved_sides`, `changed_pairs`, `observed_statuses`, `description`, `engine_source`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 1**

- `system` = `bazi`
- `rule` = `officer`
- `name` = `正官格`
- `positive_sides` = `12`
- `negative_sides` = `320`
- `unresolved_sides` = `4`

**What to check** · These counts describe a selected test collection. They do not estimate prevalence.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("rules.parquet").resolve(strict=True)
digest = "7689c1d5421e56f4f5d689fec5b084784c34ed73463a9f876b568ee6547628fe"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 147
fields = [
    "system",
    "rule",
    "name",
    "positive_sides",
    "negative_sides",
    "unresolved_sides",
]
for i in [0]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Did the rule change when the day boundary moved?

On FPX-001 the 傷官格 rule matches A and falls outside the conditions on B.

One rule evaluated on one side of a pair.

[evaluations](https://prcrecluse.github.io/fatepal/datasets/#evaluations) · [Open the matching program](https://prcrecluse.github.io/fatepal/patterns/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- File · `fatepal-rule-evidence/evaluations.parquet`
- Rows 49,392 · Split `test` · Configuration `evaluations`
- Lookup fields · `id + side + system + rule`
- Column names · `id`, `side`, `system`, `rule`, `name`, `status`, `outcome`, `basis`, `field_count`, `status_changed`, `other_status`, `is_witness`, `topic`, `date`, `time`, `offset`, `solar`, `midnight`, `instant`, `timing_warning`, `instance_count`, `has_closest`, `fields`, `scope`, `root_document`, `root_sha256`, `replay`, `result_json`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 8**

- `id` = `FPX-001`
- `side` = `a`
- `system` = `bazi`
- `rule` = `hurting`
- `name` = `傷官格`
- `status` = `match`
- `other_status` = `outside`
- `status_changed` = `true`

**Row 155**

- `id` = `FPX-001`
- `side` = `b`
- `system` = `bazi`
- `rule` = `hurting`
- `name` = `傷官格`
- `status` = `outside`
- `other_status` = `match`
- `status_changed` = `true`

**What to check** · A change appears on both sides. Count the pair and the rule once.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("evaluations.parquet").resolve(strict=True)
digest = "cabf42d37f626b44c61e96b2289784667e69baded66d8939e88adb13b8c4727f"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 49392
fields = [
    "id",
    "side",
    "system",
    "rule",
    "name",
    "status",
    "other_status",
    "status_changed",
]
for i in [7, 154]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Chart Studies · Reverse lookup, palaces and houses

Version `reports-v1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Read the field guide](https://github.com/PRCrecluse/fatepal/blob/reports-v1.0.0/huggingface/studies/FIELDS.md) · [Source code](https://github.com/PRCrecluse/fatepal/tree/reports-v1.0.0/huggingface)

[Download ZIP](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/SHA256SUMS)

SHA-256 · `fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b`

### Why do two searches give 41 matches in a 21-minute window?

FPW-004.1 and FPW-004.2 match 20 and 21 clock labels respectively. Together they cover 42 UTC instants.

One reverse search with a specified target and time window.

[pillar_reverse](https://prcrecluse.github.io/fatepal/datasets/#pillar_reverse) · [Open the matching program](https://prcrecluse.github.io/fatepal/reverse-bazi/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- File · `fatepal-chart-studies/pillar_reverse.parquet`
- Rows 73 · Split `test` · Configuration `pillar_reverse`
- Lookup fields · `id`
- Column names · `id`, `source`, `window_id`, `query_json`, `status`, `error_code`, `cli_exit`, `target`, `solar`, `midnight`, `wall_minutes`, `gap_minutes`, `fold_minutes`, `instants`, `checked`, `unsupported`, `matching_minutes`, `matching_instants`, `probe_status`, `probe_candidates`, `segments`, `anomalies`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 16**

- `id` = `FPW-004.1`
- `target` = `辛丑 戊戌 己未 甲子`
- `wall_minutes` = `21`
- `instants` = `42`
- `matching_minutes` = `20`
- `matching_instants` = `20`

**Row 17**

- `id` = `FPW-004.2`
- `target` = `辛丑 戊戌 己未 乙丑`
- `wall_minutes` = `21`
- `instants` = `42`
- `matching_minutes` = `21`
- `matching_instants` = `22`

**What to check** · One local label can match both targets. Adding the two counts does not give the number of unique minutes.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("pillar_reverse.parquet").resolve(strict=True)
digest = "bc1046e44fb243e7b9679b88b6fba19206b9e3d5e23b0e2f37c45c83afca8ddd"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 73
fields = [
    "id",
    "target",
    "wall_minutes",
    "instants",
    "matching_minutes",
    "matching_instants",
]
for i in [15, 16]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Can a palace without major stars still have a transformation?

The Partnership palaces of FPX-002-B and FPX-020-B both borrow major stars. Only the second has a local transformation.

One palace and the source of its reading.

[ziwei_borrowing](https://prcrecluse.github.io/fatepal/datasets/#ziwei_borrowing) · [Open the matching program](https://prcrecluse.github.io/fatepal/palaces/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- File · `fatepal-chart-studies/ziwei_borrowing.parquet`
- Rows 1,500 · Split `test` · Configuration `ziwei_borrowing`
- Lookup fields · `chart_id + palace_index`
- Column names · `chart_id`, `aliases`, `chart_sha256`, `palace_index`, `palace`, `native_name`, `stem`, `branch`, `is_life`, `is_body`, `empty`, `trines`, `opposite`, `major_stars`, `minor_stars`, `auxiliary_stars`, `local_change_refs`, `chapter`, `chapter_id`, `rule`, `mode`, `source_index`, `source_pointer`, `source_names`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 47**

- `chart_id` = `FPX-002-B`
- `palace_index` = `10`
- `palace` = `Partnership`
- `native_name` = `夫妻`
- `empty` = `true`
- `source_index` = `4`
- `source_names` = `["天同","太陰"]`
- `local_change_refs` = `[]`

**Row 472**

- `chart_id` = `FPX-020-B`
- `palace_index` = `3`
- `palace` = `Partnership`
- `native_name` = `夫妻`
- `empty` = `true`
- `source_index` = `9`
- `source_names` = `["廉貞","貪狼"]`
- `local_change_refs` = `["/palaces/3/minorStars/0/transformation"]`

**What to check** · Keep the original palace separate from the palace supplying the borrowed stars.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("ziwei_borrowing.parquet").resolve(strict=True)
digest = "4cd41e85b9869e7ef93d3b12046757aa7d7d6fc27ffb0cd1f7762018903bd02c"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1500
fields = [
    "chart_id",
    "palace_index",
    "palace",
    "native_name",
    "empty",
    "source_index",
    "source_names",
    "local_change_refs",
]
for i in [46, 471]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Why is Saturn in house 7 in one system and house 6 in the other?

In FPX-051-A, whole-sign houses put Saturn in house 7. Equal houses put it in house 6, just before the next cusp.

One body in one chart under two house systems.

[house_placements](https://prcrecluse.github.io/fatepal/datasets/#house_placements) · [Open the matching program](https://prcrecluse.github.io/fatepal/houses/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- File · `fatepal-chart-studies/house_placements.parquet`
- Rows 2,880 · Split `test` · Configuration `house_placements`
- Lookup fields · `chart_id + body`
- Column names · `chart_id`, `aliases`, `utc`, `latitude`, `longitude`, `body`, `body_index`, `changed`, `asc_deg`, `body_deg`, `whole_house`, `equal_house`, `whole_margin_deg`, `equal_margin_deg`, `reference_asc_deg`, `reference_body_deg`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 527**

- `chart_id` = `FPX-051-A`
- `body` = `Saturn`
- `asc_deg` = `150.51489059931964`
- `body_deg` = `330.51340970589524`
- `whole_house` = `7`
- `equal_house` = `6`

**What to check** · Use the unrounded longitude when testing whether a body has crossed a cusp.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("house_placements.parquet").resolve(strict=True)
digest = "a4b5769ffb96b3f0afcf6a8ad3ab46f85729998de67feca11e35c3f906ad5d91"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 2880
fields = [
    "chart_id",
    "body",
    "asc_deg",
    "body_deg",
    "whole_house",
    "equal_house",
]
for i in [526]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Timing · Luck cycles, time layers and transits

Version `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Read the field guide](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/huggingface/timing/FIELDS.md) · [Source code](https://github.com/PRCrecluse/fatepal/tree/timing-data-v1.0.0/huggingface)

[Download ZIP](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/SHA256SUMS)

SHA-256 · `f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684`

The timing tables share a target of 9 August 2025 at 12:00 UTC+08:00. Birth seconds vary only in the second-by-second table.

### Can a year label select the wrong ten-year cycle?

For FPX-103-A the year table points to cycle 2. On the target date the precise boundary still places it in cycle 1.

One birth record checked at the shared target date.

[endpoints](https://prcrecluse.github.io/fatepal/datasets/#endpoints) · [Open the matching program](https://prcrecluse.github.io/fatepal/luck-cycle/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- File · `fatepal-timing/endpoints.parquet`
- Rows 336 · Split `test` · Configuration `endpoints`
- Lookup fields · `endpoint_id`
- Column names · `endpoint_id`, `pair_id`, `side`, `topic`, `birth_date`, `birth_time`, `offset_min`, `zone`, `gender`, `longitude`, `latitude`, `solar`, `midnight`, `birth_utc`, `fold_occurrence`, `candidate_offsets_min`, `pillar_clock`, `pillars`, `seconds_calculated`, `distinct_onsets`, `runs`, `cycle_status`, `cycle_reason`, `first_onset`, `cycle_table`, `annual_pair`, `cycle_phase`, `cycle_index`, `active_cycle`, `year_cycle_index`, `year_label_matches`, `cycle_basis`, `branch_ids`, `ziwei_clock`, `placement_date`, `lunar_year`, `lunar_month`, `lunar_day`, `leap`, `hour_index`, `nominal_age`, `ziwei`, `natal`, `in_orb_count`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**[Row 205](https://prcrecluse.github.io/fatepal/timing-data/#FPX-103-A/cycle)**

- `endpoint_id` = `FPX-103-A`
- `first_onset` = `2015-09-05 16:22:00`
- `cycle_phase` = `ACTIVE`
- `year_cycle_index` = `2`
- `cycle_index` = `1`
- `active_cycle` = `甲申`

**What to check** · A start year does not specify the month, day and time of a transition.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("endpoints.parquet").resolve(strict=True)
digest = "efda68c553ce91f5dd04630c42b915bb10d03c76a84acabbc3f3f44a06192624"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 336
fields = [
    "endpoint_id",
    "first_onset",
    "cycle_phase",
    "year_cycle_index",
    "cycle_index",
    "active_cycle",
]
for i in [204]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Can one second move the nominal onset back almost an hour?

For FPX-002-A, changing the birth second from 10 to 11 moves the onset from 20:08:10 to 19:08:11 on the same date.

One candidate second within a recorded birth minute.

[birth_seconds](https://prcrecluse.github.io/fatepal/datasets/#birth_seconds) · [Open the matching program](https://prcrecluse.github.io/fatepal/birth-seconds/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- File · `fatepal-timing/birth_seconds.parquet`
- Rows 20,160 · Split `test` · Configuration `birth_seconds`
- Lookup fields · `endpoint_id + second`
- Column names · `endpoint_id`, `pair_id`, `side`, `second`, `run_index`, `local`, `utc`, `pillar_clock`, `pillars`, `status`, `reason`, `jie`, `jie_utc`, `interval_seconds`, `remainder_seconds`, `forward`, `years`, `months`, `days`, `hours`, `onset`, `first_cycle`, `engine_start_age`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**[Row 131](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/seconds/10)**

- `endpoint_id` = `FPX-002-A`
- `second` = `10`
- `interval_seconds` = `401670`
- `remainder_seconds` = `0`
- `onset` = `2001-09-15 20:08:10`

**[Row 132](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/seconds/11)**

- `endpoint_id` = `FPX-002-A`
- `second` = `11`
- `interval_seconds` = `401669`
- `remainder_seconds` = `29`
- `onset` = `2001-09-15 19:08:11`

**What to check** · The conversion drops any remainder below 30 seconds. The recorded birth clock also moves by one second.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("birth_seconds.parquet").resolve(strict=True)
digest = "949dc0d0489c5b0fbe1616c156cc2db89cba6170491e291ab225a4702e6ce3b1"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 20160
fields = [
    "endpoint_id",
    "second",
    "interval_seconds",
    "remainder_seconds",
    "onset",
]
for i in [130, 131]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Does the same star carry the same transformation in every layer?

In FPX-002-A, 武曲 carries 權 on the natal chart and 科 in the monthly layer.

One transformation in one Zi Wei time layer.

[ziwei_layers](https://prcrecluse.github.io/fatepal/datasets/#ziwei_layers) · [Open the matching program](https://prcrecluse.github.io/fatepal/ziwei-timing/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- File · `fatepal-timing/ziwei_layers.parquet`
- Rows 6,720 · Split `test` · Configuration `ziwei_layers`
- Lookup fields · `endpoint_id + layer + mark`
- Column names · `endpoint_id`, `pair_id`, `side`, `target_date`, `nominal_age`, `layer`, `state`, `layer_pair`, `seat_index`, `seat_name`, `seat_branch`, `seat_ref`, `proof_json`, `mark`, `star`, `star_key`, `star_index`, `natal_palace`, `layer_palace`, `natal_mark`, `star_ref`, `natal_mark_ref`, `rule_ref`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**[Row 42](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/ziwei/natal/quan)**

- `endpoint_id` = `FPX-002-A`
- `layer` = `natal`
- `mark` = `權`
- `target_date` = `2025-08-09`
- `star` = `武曲`
- `natal_palace` = `命宮`
- `layer_palace` = `命宮`

**[Row 59](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/ziwei/monthly/ke)**

- `endpoint_id` = `FPX-002-A`
- `layer` = `monthly`
- `mark` = `科`
- `target_date` = `2025-08-09`
- `star` = `武曲`
- `natal_palace` = `命宮`
- `layer_palace` = `田宅`

**What to check** · Keep both the star and its layer when comparing palace names.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("ziwei_layers.parquet").resolve(strict=True)
digest = "a85795aebdea695a8a7227d31d74f4d059a582fc2cc20266e1a5a0ce09e56180"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 6720
fields = [
    "endpoint_id",
    "layer",
    "mark",
    "target_date",
    "star",
    "natal_palace",
    "layer_palace",
]
for i in [41, 58]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Which side of the 6° limit is Venus on?

For Venus and natal Saturn, FPX-082-B is just inside the limit and FPX-034-A is just outside. Both deviations round to 6.000°.

One transiting body paired with a fixed natal point.

[transit_aspects](https://prcrecluse.github.io/fatepal/datasets/#transit_aspects) · [Open the matching program](https://prcrecluse.github.io/fatepal/transit-aspects/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- File · `fatepal-timing/transit_aspects.parquet`
- Rows 40,320 · Split `test` · Configuration `transit_aspects`
- Lookup fields · `endpoint_id + transit + natal`
- Column names · `endpoint_id`, `pair_id`, `side`, `row_index`, `target_utc`, `transit`, `natal`, `aspect`, `angle_deg`, `transit_deg`, `natal_deg`, `separation_deg`, `signed_error_deg`, `deviation_deg`, `margin_deg`, `in_orb`, `nearest_tie`, `motion`, `speed_deg_day`, `orb_rate_deg_day`, `trend`, `phase`, `refs`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**[Row 19,590](https://prcrecluse.github.io/fatepal/timing-data/#FPX-082-B/transit/Venus/Saturn)**

- `endpoint_id` = `FPX-082-B`
- `transit` = `Venus`
- `natal` = `Saturn`
- `aspect` = `sextile`
- `deviation_deg` = `5.999993658385904`
- `in_orb` = `true`
- `phase` = `applying`

**[Row 7,944](https://prcrecluse.github.io/fatepal/timing-data/#FPX-034-A/transit/Venus/Saturn)**

- `endpoint_id` = `FPX-034-A`
- `transit` = `Venus`
- `natal` = `Saturn`
- `aspect` = `sextile`
- `deviation_deg` = `6.000308333624105`
- `in_orb` = `false`
- `phase` = `null`

**What to check** · Test the full deviation against the inclusive limit before formatting it for display.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("transit_aspects.parquet").resolve(strict=True)
digest = "439fd5df15c9fc5b3d3b2734be22b47616302f8634f5e7ac4a25e4ff74b8a748"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 40320
fields = [
    "endpoint_id",
    "transit",
    "natal",
    "aspect",
    "deviation_deg",
    "in_orb",
    "phase",
]
for i in [19589, 7943]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Pillar Index · Four Pillars index, minute by minute

Version `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Read the field guide](https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/FIELDS.md) · [Source code](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0/huggingface)

[Download ZIP](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/SHA256SUMS)

SHA-256 · `2491052e252f5969feaa967e8392eb84410fab93c05b075841f6093d49490467`

### Both clocks find 123 minutes. How many match on both?

For 甲辰 丁卯 戊戌 庚申, civil time and apparent solar time each give 123 minutes. They share 112, so there are 134 distinct civil minutes across the two searches.

One continuous interval with unchanged Four Pillars under all four settings.

[intervals](https://prcrecluse.github.io/fatepal/datasets/#intervals) · [Open the matching program](https://prcrecluse.github.io/fatepal/pillar-index/#qingming) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/FatePal-Clock-Overlap.ipynb)

- File · `fatepal-pillar-index/intervals.parquet`
- Rows 1,866,256 · Split `test` · Configuration `intervals`
- Lookup fields · `start`
- Column names · `start`, `stop`, `minutes`, `solar_23`, `solar_00`, `civil_23`, `civil_00`

#### Compare the two clocks

1900–2099 · 120° E · UTC+08:00 · Day starts at 23:00 · No daylight saving time

All times below are civil clock readings. The last minute shown is included.

| Compare the two clocks | 2024-04-04 | 2084-03-20 | min |
| --- | --- | --- | ---: |
| Civil time | 15:00–15:02 | 15:00–16:59 | 123 |
| Apparent solar time | 15:03–15:05 | 15:08–17:07 | 123 |
| Both | — | 15:08–16:59 | 112 |
| Either or both | 15:00–15:05 | 15:00–17:07 | 134 |
| Only one | 15:00–15:05 | 15:00–15:07 · 17:00–17:07 | 22 |

On 4 April 2024 the two three-minute windows touch without overlapping. On 20 March 2084 they share the 112 minutes from 15:08 through 16:59.

[Compare the two clocks · JSON](https://prcrecluse.github.io/fatepal/datasets/overlap.json)

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 1,159,606**

- `start` = `2024-04-04T15:00`
- `stop` = `2024-04-04T15:03`
- `minutes` = `3`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 己未`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 己未`

**Row 1,159,607**

- `start` = `2024-04-04T15:03`
- `stop` = `2024-04-04T15:06`
- `minutes` = `3`
- `civil_23` = `甲辰 戊辰 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 戊辰 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**Row 1,719,053**

- `start` = `2084-03-20T15:00`
- `stop` = `2084-03-20T15:08`
- `minutes` = `8`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 己未`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 己未`

**Row 1,719,054**

- `start` = `2084-03-20T15:08`
- `stop` = `2084-03-20T17:00`
- `minutes` = `112`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**Row 1,719,055**

- `start` = `2084-03-20T17:00`
- `stop` = `2084-03-20T17:08`
- `minutes` = `8`
- `civil_23` = `甲辰 丁卯 戊戌 辛酉`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 丁卯 戊戌 辛酉`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**What to check** · Include start and exclude stop. At 17:00 on 20 March 2084 the civil hour pillar changes, but the solar match lasts through 17:07.

[Can two 14-minute matches have no minutes in common?](https://prcrecluse.github.io/fatepal/pillar-index/#apart) · [Method and data](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/README.md)

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("intervals.parquet").resolve(strict=True)
digest = "2355fde83d117c7036f718edc829cb9b79eb5b4fd15719c90bb5595c017f48e2"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1866256
fields = [
    "start",
    "stop",
    "minutes",
    "civil_23",
    "solar_23",
    "civil_00",
    "solar_00",
]
for i in [1159605, 1159606, 1719052, 1719053, 1719054]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)

import pyarrow.compute as pc

table = ds.with_format("arrow")[:]
target = "甲辰 丁卯 戊戌 庚申"
civil = pc.equal(table["civil_23"], target)
solar = pc.equal(table["solar_23"], target)
either = pc.or_(civil, solar)
both = pc.and_(civil, solar)
assert pc.indices_nonzero(either).to_pylist() == [
    1159605, 1159606, 1719052, 1719053, 1719054
]
def minutes(mask):
    return pc.sum(pc.filter(table["minutes"], mask)).as_py()

counts = [
    minutes(civil), minutes(solar), minutes(both),
    minutes(either), minutes(pc.xor(civil, solar))
]
assert counts == [123, 123, 112, 134, 22]
print(counts)
```

## How to combine tables

The Rule Evidence dataset uses a lower-case side. Convert it to upper case to join the timing records. Expand the list of aliases in Chart Studies before joining. Time windows use a separate ID system.

## Source and reuse

Verify the archive using SHA256SUMS before running a script. Review notices for third-party material.

Cite the dataset name, version, configuration, row identifiers and original source. For any timing result, also give the time zone and calculation settings.

[NOTICE.md](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/NOTICE.md) · [Chart Lab](https://prcrecluse.github.io/fatepal/) · [Source code](https://github.com/PRCrecluse/fatepal)
