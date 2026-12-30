# Which FatePal dataset answers my question?

Compare ten open datasets for BaZi, Zi Wei Dou Shu and Western astrology. Check a specific row before you download the full table.

Pick a calculation, inspect the source rows and run the example with Python or Hugging Face Datasets. Every example uses synthetic data.

[Dataset guide](https://prcrecluse.github.io/fatepal/datasets/) · [Source code](https://github.com/PRCrecluse/fatepal) · [Download all table references](https://prcrecluse.github.io/fatepal/datasets/catalog.json) · [Seven-dataset snapshot](https://github.com/PRCrecluse/fatepal/blob/repeated-time-v1.0.0/web/datasets/catalog.json) · [Six-dataset snapshot](https://github.com/PRCrecluse/fatepal/raw/timing-data-v1.0.0/web/datasets/catalog.json)

[English](https://prcrecluse.github.io/fatepal/datasets/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/datasets/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/datasets/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/datasets/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/datasets/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/datasets/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/datasets/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/datasets/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/datasets/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/datasets/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/datasets/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/datasets/index.md)

10 datasets · 31 test tables · 2,008,589 rows across all tables

[Why do 93 rows flagged for review correspond to just 61 instants?](https://prcrecluse.github.io/fatepal/late-zi/)

Some tables reuse the same charts. The total counts rows, with overlaps. These records test software and cannot establish predictive accuracy.

[How do I trace a chart to its source rows?](https://prcrecluse.github.io/fatepal/case-rows/) · FPX-025-B

FatePal Pillar Index · [Four Pillars reverse lookup, 1900–2099 · 120° E · UTC+08:00 · No daylight saving](https://prcrecluse.github.io/fatepal/pillar-index/) · [Check the five source rows](https://prcrecluse.github.io/fatepal/datasets/#intervals)

[Can the same hour pillar leave two placements or none?](https://prcrecluse.github.io/fatepal/datasets/#mcp_checks) · [Download all ten datasets · ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [dataset-guide-v1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/dataset-guide-v1.0.0)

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
- [Can another hour fit the same Life and Body positions?](https://prcrecluse.github.io/fatepal/datasets/#hours) · `hours`
- [What happens if I swap the hour pillars between the two charts?](https://prcrecluse.github.io/fatepal/datasets/#side_checks) · `side_checks`
- [When may an hour pillar rule out a Zi Wei placement?](https://prcrecluse.github.io/fatepal/datasets/#mcp_checks) · `mcp_checks`
- [Do BaZi and Zi Wei always use the same second?](https://prcrecluse.github.io/fatepal/datasets/#clock_settings) · `clock_settings`
- [How do I find the settings for one side of a pair?](https://prcrecluse.github.io/fatepal/datasets/#clock_references) · `clock_references`
- [Does a repeated hour change all three charts?](https://prcrecluse.github.io/fatepal/datasets/#repeat_comparisons) · `repeat_comparisons`
- [Which local minutes occur twice when clocks go back?](https://prcrecluse.github.io/fatepal/datasets/#repeat_windows) · `repeat_windows`
- [Which 01:00 did the chart use?](https://prcrecluse.github.io/fatepal/datasets/#repeat_readings) · `repeat_readings`
- [Why does the rising sign change if the clock reads the same time?](https://prcrecluse.github.io/fatepal/datasets/#repeat_reference) · `repeat_reference`
- [Where is Wen Chang for a given month and hour?](https://prcrecluse.github.io/fatepal/datasets/#placements) · `placements`
- [Can Life and Body identify the hour?](https://prcrecluse.github.io/fatepal/datasets/#life_body) · `life_body`
- [Which placement survives a Wen Chang clue?](https://prcrecluse.github.io/fatepal/datasets/#triplets) · `triplets`
- [Which two chart fields can distinguish all 144 placements?](https://prcrecluse.github.io/fatepal/datasets/#observation_pairs) · `observation_pairs`
- [When are all three clues necessary?](https://prcrecluse.github.io/fatepal/datasets/#minimal_triples) · `minimal_triples`
- [Can the placement month change while the hour stays the same?](https://prcrecluse.github.io/fatepal/datasets/#palace_reference) · `palace_reference`
- [Which changes move Wen Chang?](https://prcrecluse.github.io/fatepal/datasets/#palace_charts) · `palace_charts`

## FatePal Chart Pairs · Chart pairs

Version `1.2.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Read the field guide](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/HOURS.md) · [Source code](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[Download ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

Extract the complete archive first. Each dataset folder contains its own data card, license and file checksums.

[Original chart pairs · 1.0.0](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [Read the field guide](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-chart-pairs.md.in) · [Source code](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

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

### Can another hour fit the same Life and Body positions?

For Life at 丑 and Body at 卯, the branch 丑 retains ZW-01-01. The branch 未 instead selects ZW-07-07. Adding Wen Chang at 酉 rules out that alternative.

One known placement tested against one of 12 hour branches.

[hours](https://prcrecluse.github.io/fatepal/datasets/#hours) · [Open the matching program](https://prcrecluse.github.io/fatepal-mcp/#FPX-025-A) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb)

- File · `fatepal-chart-pairs/hours.parquet`
- Rows 1,728 · Split `test` · Configuration `hours`
- Lookup fields · `id`
- Column names · `id`, `placement`, `month`, `hour`, `life`, `body`, `wenchang`, `probePillar`, `probeBranch`, `offset`, `result`, `selected`, `withWenchang`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 14**

- `id` = `ZW-01-01-01`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `乙丑`
- `result` = `original`
- `selected` = `ZW-01-01`
- `withWenchang` = `ZW-01-01`

**Row 20**

- `id` = `ZW-01-01-07`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `辛未`
- `result` = `alternative`
- `selected` = `ZW-07-07`
- `withWenchang` = `null`

**Row 15**

- `id` = `ZW-01-01-02`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `丙寅`
- `result` = `none`
- `selected` = `null`
- `withWenchang` = `null`

**What to check** · The stem in each probe is illustrative. The test checks the branch. It cannot verify the day stem.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("hours.parquet").resolve(strict=True)
digest = "350d7654f1a91ea876c27063a058ec9659002e59ed9ae2a74960ff7dbe967b1a"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1728
fields = [
    "id",
    "life",
    "body",
    "wenchang",
    "probePillar",
    "result",
    "selected",
    "withWenchang",
]
for i in [13, 19, 14]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### What happens if I swap the hour pillars between the two charts?

Solar correction moves FPX-025 from 01:04 to 00:31:26. The hour changes from 癸丑 to 壬子. If we assume the same boundaries, neither chart accepts the other hour.

One side of a chart pair with two proposed hour pillars.

[side_checks](https://prcrecluse.github.io/fatepal/datasets/#side_checks) · [Open the matching program](https://prcrecluse.github.io/fatepal-mcp/#FPX-025-A) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb) · [FPX-025-B](https://prcrecluse.github.io/fatepal-mcp/#FPX-025-B)

- File · `fatepal-chart-pairs/side_checks.parquet`
- Rows 336 · Split `test` · Configuration `side_checks`
- Lookup fields · `id`
- Column names · `id`, `pair`, `side`, `topic`, `solar`, `dayBoundary`, `baziClock`, `ziweiClock`, `deltaSeconds`, `ziweiDate`, `pillars`, `hourPillar`, `printedOK`, `clockOK`, `placement`, `month`, `hour`, `life`, `body`, `wenchang`, `aligned`, `crossPillar`, `crossed`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 49**

- `id` = `FPX-025-A`
- `baziClock` = `2024-02-29T01:04:00`
- `ziweiClock` = `2024-02-29T01:04:00`
- `hourPillar` = `癸丑`
- `crossPillar` = `壬子`
- `aligned` = `ZW-01-01`
- `crossed` = `null`

**Row 50**

- `id` = `FPX-025-B`
- `baziClock` = `2024-02-29T00:31:26`
- `ziweiClock` = `2024-02-29T00:31:26`
- `hourPillar` = `壬子`
- `crossPillar` = `癸丑`
- `aligned` = `ZW-01-00`
- `crossed` = `null`

**What to check** · A blank crossed value means that the proposed branch fits no placement under that assumption. Both source charts still exist.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("side_checks.parquet").resolve(strict=True)
digest = "671d372eaba5f32389e9b7e7c18b8f650cec655afe7063ac1a13d958c26ca461"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 336
fields = [
    "id",
    "baziClock",
    "ziweiClock",
    "hourPillar",
    "crossPillar",
    "aligned",
    "crossed",
]
for i in [48, 49]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### When may an hour pillar rule out a Zi Wei placement?

Take Life at 丑, Body at 卯 and the pillar 壬子. Unknown hour boundaries (FPH-646) or different ones (FPH-074) leave two placements. If both charts share boundaries (FPH-360), neither placement fits.

One distinct set of arguments for the comparison tool, with its expected placements.

[mcp_checks](https://prcrecluse.github.io/fatepal/datasets/#mcp_checks) · [Open the matching program](https://prcrecluse.github.io/fatepal-mcp/#FPX-025-A) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb)

- File · `fatepal-chart-pairs/mcp_checks.parquet`
- Rows 858 · Split `test` · Configuration `mcp_checks`
- Lookup fields · `id`
- Column names · `id`, `group`, `pair_ids`, `source_calls`, `frequency`, `arguments_json`, `basis`, `life`, `body`, `wenchang`, `hour_pillar`, `status`, `applied`, `matches`, `same_branch`, `prior_count`, `count`

#### Can the same hour pillar leave two placements or none?

Life at 丑, Body at 卯, proposed hour pillar 壬子 · [丑 + 卯](https://prcrecluse.github.io/fatepal-ziwei-palaces/#pair)

Hour boundaries in both charts

- Unknown · [`FPH-646`](https://prcrecluse.github.io/fatepal/datasets/#FPH-646) · Placements retained 2 · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/#ZW-01-01), [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/#ZW-07-07)
- Different · [`FPH-074`](https://prcrecluse.github.io/fatepal/datasets/#FPH-074) · Placements retained 2 · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/#ZW-01-01), [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/#ZW-07-07)
- Shared · [`FPH-360`](https://prcrecluse.github.io/fatepal/datasets/#FPH-360) · Placements retained 0 · No placement fits

Keep both possibilities. The proposed hour cannot rule out a placement without a shared convention.

The two possible hour branches are 丑 and 未. Neither matches 子 under this assumption.

Across 858 different inputs, always applying the hour filter gives 382 incorrect sets. This compares rules on synthetic examples.

[Score 858 requests · ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-Clock-Scoring-1.0.0.zip) · [Python](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/experiments/hour-policy)

#### Trace a tool request back to the chart

Select one of 336 synthetic charts. Change the clues, the source of the hour pillar or the clock assumption. The result comes from a recorded test.

- [FPX-025-A](https://prcrecluse.github.io/fatepal/datasets/#trace=FPX-025-A-2-swap-shared)
- [FPX-009-B](https://prcrecluse.github.io/fatepal/datasets/#trace=FPX-009-B-2-swap-shared)
- [FPX-049-A](https://prcrecluse.github.io/fatepal/datasets/#trace=FPX-049-A-2-swap-shared)

Here the two charts share hour boundaries. The proposed branch must also match.

If the hour convention is unknown or different, keep every placement supported by the clues.

The numbers below start at 1. Each link opens the table guide. The JSON file identifies the exact rows.

[Download all 336 traces · JSON](https://prcrecluse.github.io/fatepal/datasets/case-traces.json) · [Read the field guide](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/TRACE.md)

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 646**

- `id` = `FPH-646`
- `basis` = `unknown`
- `life` = `丑`
- `body` = `卯`
- `hour_pillar` = `壬子`
- `prior_count` = `2`
- `matches` = `["ZW-01-01","ZW-07-07"]`
- `status` = `keep-separate`
- `group` = `FPX-001`
- `frequency` = `2`

**Row 74**

- `id` = `FPH-074`
- `basis` = `separate`
- `life` = `丑`
- `body` = `卯`
- `hour_pillar` = `壬子`
- `prior_count` = `2`
- `matches` = `["ZW-01-01","ZW-07-07"]`
- `status` = `keep-separate`
- `group` = `FPX-001`
- `frequency` = `2`

**Row 360**

- `id` = `FPH-360`
- `basis` = `shared`
- `life` = `丑`
- `body` = `卯`
- `hour_pillar` = `壬子`
- `prior_count` = `2`
- `matches` = `[]`
- `status` = `incompatible-hour`
- `group` = `FPX-001`
- `frequency` = `2`

**What to check** · Keep all entries from the same group together. The 4,032 original calls include repeated arguments.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("mcp_checks.parquet").resolve(strict=True)
digest = "153f69d732c29f6d6f55c81d0d9096bb0008e078c73a137ec34097d4a308a248"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 858
fields = [
    "id",
    "basis",
    "life",
    "body",
    "hour_pillar",
    "prior_count",
    "matches",
    "status",
    "group",
    "frequency",
]
for i in [645, 73, 359]:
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

## FatePal MCP Clock Settings for BaZi and Zi Wei · Clock profiles

Version `1.1.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Read the field guide](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/CLOCKS.md) · [Source code](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[Download ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

Extract the complete archive first. Each dataset folder contains its own data card, license and file checksums.

### Do BaZi and Zi Wei always use the same second?

For FPX-001-A, solar_23 gives 23:42:36 in BaZi and 23:42:37 in Zi Wei. Both remain in the 子 hour. Changing the day boundary changes the day pillar.

A fixed input calculated under one of four clock profiles.

[clock_settings](https://prcrecluse.github.io/fatepal/datasets/#clock_settings) · [Open the matching program](https://prcrecluse.github.io/fatepal-devkit/#FPX-001-A)

- File · `fatepal-mcp-clock-settings/settings.parquet`
- Rows 1,236 · Split `test` · Configuration `settings`
- Lookup fields · `input_id + profile`
- Column names · `input_id`, `example`, `profile`, `date`, `time`, `offset`, `longitude`, `latitude`, `gender`, `utc`, `bazi_clock`, `ziwei_clock`, `ziwei_date`, `pillars`, `life`, `body`, `onset_status`, `ziwei_sha256`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 1**

- `input_id` = `da9caf5ac504`
- `profile` = `civil_00`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:55:00`
- `ziwei_clock` = `2024-02-29T23:55:00`
- `pillars` = `甲辰 丙寅 癸亥 甲子`
- `life` = `寅`
- `body` = `寅`

**Row 2**

- `input_id` = `da9caf5ac504`
- `profile` = `civil_23`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:55:00`
- `ziwei_clock` = `2024-02-29T23:55:00`
- `pillars` = `甲辰 丙寅 甲子 甲子`
- `life` = `寅`
- `body` = `寅`

**Row 3**

- `input_id` = `da9caf5ac504`
- `profile` = `solar_00`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:42:36`
- `ziwei_clock` = `2024-02-29T23:42:37`
- `pillars` = `甲辰 丙寅 癸亥 甲子`
- `life` = `寅`
- `body` = `寅`

**Row 4**

- `input_id` = `da9caf5ac504`
- `profile` = `solar_23`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:42:36`
- `ziwei_clock` = `2024-02-29T23:42:37`
- `pillars` = `甲辰 丙寅 甲子 甲子`
- `life` = `寅`
- `body` = `寅`

**What to check** · Compare the full clocks before grouping by hour. The same hour branch can mask a difference in seconds.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("settings.parquet").resolve(strict=True)
digest = "d23f8fe9595b74c810854cf134e432a93c27b8a5e1c268bf8c11794d958eb0b8"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1236
fields = [
    "input_id",
    "profile",
    "example",
    "bazi_clock",
    "ziwei_clock",
    "pillars",
    "life",
    "body",
]
for i in [0, 1, 2, 3]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### How do I find the settings for one side of a pair?

FPX-001-A and FPX-001-B share the same input ID. A uses civil_00 and B uses civil_23. Join the settings table on both input_id and profile.

A case ID mapped to an input and clock profile.

[clock_references](https://prcrecluse.github.io/fatepal/datasets/#clock_references) · [Open the matching program](https://prcrecluse.github.io/fatepal-devkit/#FPX-001-A)

- File · `fatepal-mcp-clock-settings/references.parquet`
- Rows 371 · Split `test` · Configuration `references`
- Lookup fields · `case`
- Column names · `case`, `input_id`, `profile`, `zone`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 1**

- `case` = `FPX-001-A`
- `input_id` = `da9caf5ac504`
- `profile` = `civil_00`
- `zone` = `null`

**Row 2**

- `case` = `FPX-001-B`
- `input_id` = `da9caf5ac504`
- `profile` = `civil_23`
- `zone` = `null`

**What to check** · An empty zone field does not imply UTC. Read the numeric offset from the settings.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("references.parquet").resolve(strict=True)
digest = "fcd15f1b7a9b0ffbbe56650b8da0f867be9eba52bcae0ec0bb7fa45b19e2d8a2"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 371
fields = [
    "case",
    "input_id",
    "profile",
    "zone",
]
for i in [0, 1]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Repeated Birth Times for BaZi, Zi Wei and Western Astrology · Repeated local times

Version `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Read the field guide](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/REPEATED.md) · [Source code](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[Download ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

Extract the complete archive first. Each dataset folder contains its own data card, license and file checksums.

### Does a repeated hour change all three charts?

For FPX-049 at 01:00 on the civil clock, the Four Pillars, Life and Body agree. The rising sign changes. In both English and Chinese, 13 chapters change.

Two occurrences of one local minute under one profile.

[repeat_comparisons](https://prcrecluse.github.io/fatepal/datasets/#repeat_comparisons) · [Open the matching program](https://prcrecluse.github.io/fatepal/repeated-time/#repeat=FPX-049-0100-civil_00)

- File · `fatepal-repeated-birth-times/comparisons.parquet`
- Rows 2,640 · Split `test` · Configuration `comparisons`
- Lookup fields · `id + time + profile`
- Column names · `id`, `time`, `profile`, `sample`, `pillars`, `life`, `body`, `rising`, `placement`, `angle`, `meridian`, `en_text`, `en_cited`, `en_evidence_only`, `en_chapters`, `zh_text`, `zh_cited`, `zh_evidence_only`, `zh_chapters`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `pillars` = `false`
- `life` = `false`
- `body` = `false`
- `rising` = `true`
- `zh_text` = `13`
- `en_text` = `13`

**Row 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `solar_00`
- `pillars` = `true`
- `life` = `true`
- `body` = `true`
- `rising` = `true`
- `zh_text` = `39`
- `en_text` = `37`

**What to check** · The columns mark differences. A false value means the two values agree. Chapter counts refer to the selected language.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("comparisons.parquet").resolve(strict=True)
digest = "54bb6683d7a0605f989ef3baec4283191157718627a8a9ffa54cefe4b42a7f05"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 2640
fields = [
    "id",
    "time",
    "profile",
    "pillars",
    "life",
    "body",
    "rising",
    "zh_text",
    "en_text",
]
for i in [0, 1]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Which local minutes occur twice when clocks go back?

New York repeats 01:00 through 01:59 on 7 November 2021. Auckland repeats 02:00 through 02:59 on 7 April 2024. Each window contains 60 minute labels.

A repeated interval for one date and time zone.

[repeat_windows](https://prcrecluse.github.io/fatepal/datasets/#repeat_windows) · [Open the matching program](https://prcrecluse.github.io/fatepal/repeated-time/#repeat=FPX-049-0100-civil_00) · [FPX-072 · 02:53](https://prcrecluse.github.io/fatepal/repeated-time/#repeat=FPX-072-0253-solar_00)

- File · `fatepal-repeated-birth-times/windows.parquet`
- Rows 24 · Split `test` · Configuration `windows`
- Lookup fields · `id`
- Column names · `id`, `zone`, `date`, `latitude`, `longitude`, `gender`, `sample`, `first`, `last`, `minutes`, `earlier_offset`, `later_offset`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 1**

- `id` = `FPX-049`
- `zone` = `America/New_York`
- `date` = `2021-11-07`
- `first` = `01:00`
- `last` = `01:59`
- `minutes` = `60`
- `earlier_offset` = `-4`
- `later_offset` = `-5`

**Row 24**

- `id` = `FPX-072`
- `zone` = `Pacific/Auckland`
- `date` = `2024-04-07`
- `first` = `02:00`
- `last` = `02:59`
- `minutes` = `60`
- `earlier_offset` = `13`
- `later_offset` = `12`

**What to check** · Both endpoints are included. These windows use historical offsets for the stated date.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("windows.parquet").resolve(strict=True)
digest = "6ce67fb5ad6cd2d3975ca445c06c328defc5ad8d2df44a6e19898bd08f8ad8f9"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 24
fields = [
    "id",
    "zone",
    "date",
    "first",
    "last",
    "minutes",
    "earlier_offset",
    "later_offset",
]
for i in [0, 23]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Which 01:00 did the chart use?

In FPX-049, the first 01:00 is 05:00 UTC and has Leo rising. The second is 06:00 UTC and has Virgo rising. Both show 乙丑 for the hour.

One occurrence, clock profile and recorded chart result.

[repeat_readings](https://prcrecluse.github.io/fatepal/datasets/#repeat_readings) · [Open the matching program](https://prcrecluse.github.io/fatepal/repeated-time/#repeat=FPX-049-0100-civil_00)

- File · `fatepal-repeated-birth-times/readings.parquet`
- Rows 5,280 · Split `test` · Configuration `readings`
- Lookup fields · `id + time + profile + side`
- Column names · `id`, `time`, `profile`, `side`, `zone`, `date`, `offset`, `utc`, `bazi_clock`, `ziwei_clock`, `placement_date`, `pillars`, `life`, `body`, `ascendant`, `rising`, `midheaven`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `side` = `A`
- `offset` = `-4`
- `utc` = `2021-11-07T05:00:00Z`
- `rising` = `Leo`
- `pillars` = `辛丑 戊戌 己未 乙丑`

**Row 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `side` = `B`
- `offset` = `-5`
- `utc` = `2021-11-07T06:00:00Z`
- `rising` = `Virgo`
- `pillars` = `辛丑 戊戌 己未 乙丑`

**What to check** · Identify the occurrence with side A or B and keep the UTC offset. The local time alone identifies two rows.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("readings.parquet").resolve(strict=True)
digest = "0e1cd3dfe5f72475f271b6a03d5c45e2cf1d6ef643e2b34a5d51d1f652100467"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 5280
fields = [
    "id",
    "time",
    "profile",
    "side",
    "offset",
    "utc",
    "rising",
    "pillars",
]
for i in [0, 1]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Why does the rising sign change if the clock reads the same time?

The two 01:00 readings in FPX-049 correspond to ascendant longitudes of about 146.54° and 158.35°. They fall on opposite sides of the 150° sign boundary.

An independent reference calculation for one occurrence.

[repeat_reference](https://prcrecluse.github.io/fatepal/datasets/#repeat_reference) · [Open the matching program](https://prcrecluse.github.io/fatepal/repeated-time/#repeat=FPX-049-0100-civil_00)

- File · `fatepal-repeated-birth-times/reference.parquet`
- Rows 2,640 · Split `test` · Configuration `reference`
- Lookup fields · `id + time + side`
- Column names · `id`, `time`, `side`, `date`, `zone`, `offset`, `utc`, `solar_clock`, `sun_deg`, `asc_deg`, `mc_deg`, `rising`, `civil_pillars`, `solar_pillars`, `civil_date`, `solar_date`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `side` = `A`
- `utc` = `2021-11-07T05:00:00Z`
- `solar_clock` = `2021-11-07T00:20:18.497`
- `asc_deg` = `146.5379791`
- `rising` = `Leo`

**Row 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `side` = `B`
- `utc` = `2021-11-07T06:00:00Z`
- `solar_clock` = `2021-11-07T01:20:18.352`
- `asc_deg` = `158.3503945`
- `rising` = `Virgo`

**What to check** · Compare the two UTC instants before interpreting the rounded angles. The reference and chart results use separate calculations.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("reference.parquet").resolve(strict=True)
digest = "ba78bea97854b3b94cadf69f8599db39f4478542060f5877f02d440727bec825"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 2640
fields = [
    "id",
    "time",
    "side",
    "utc",
    "solar_clock",
    "asc_deg",
    "rising",
]
for i in [0, 1]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Zi Wei Dou Shu Palaces and Star Placements · Zi Wei palace placements

Version `1.1.0` · [MIT](https://opensource.org/license/mit) · [Read the field guide](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/PALACES.md) · [Source code](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[Download ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

Extract the complete archive first. Each dataset folder contains its own data card, license and file checksums.

### Where is Wen Chang for a given month and hour?

Month 1 at 丑 puts Wen Chang at 酉. Month 7 at 未 puts it at 卯. Both have the Wealth palace at 酉.

One placement month and hour branch in the 144-row model.

[placements](https://prcrecluse.github.io/fatepal/datasets/#placements) · [Open the matching program](https://prcrecluse.github.io/fatepal-ziwei-palaces/#ZW-01-01) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/#ZW-07-07)

- File · `fatepal-ziwei-palaces/placements.parquet`
- Rows 144 · Split `test` · Configuration `placements`
- Lookup fields · `id`
- Column names · `id`, `month`, `hour`, `life`, `siblings`, `spouse`, `children`, `wealth`, `health`, `travel`, `friends`, `career`, `home`, `fortune`, `parents`, `body`, `zuofu`, `youbi`, `wenchang`, `wenqu`, `dikong`, `dijie`, `bodyIn`, `zuofuIn`, `youbiIn`, `wenchangIn`, `wenquIn`, `dikongIn`, `dijieIn`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 2**

- `id` = `ZW-01-01`
- `month` = `1`
- `hour` = `丑`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `wealth` = `酉`

**Row 80**

- `id` = `ZW-07-07`
- `month` = `7`
- `hour` = `未`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `卯`
- `wealth` = `酉`

**What to check** · Use the placement month after applying the chart’s lunar convention. A civil month number alone is insufficient.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("placements.parquet").resolve(strict=True)
digest = "7625496e74de7d28b00a204f757407dd494a7718ced28af629c0b3e9dba65ca1"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 144
fields = [
    "id",
    "month",
    "hour",
    "life",
    "body",
    "wenchang",
    "wealth",
]
for i in [1, 79]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Can Life and Body identify the hour?

Life at 丑 and Body at 卯 leave two possibilities. Change Body to 辰 and no placement fits this model.

One ordered pair of Life and Body branch positions.

[life_body](https://prcrecluse.github.io/fatepal/datasets/#life_body) · [Open the matching program](https://prcrecluse.github.io/fatepal-ziwei-palaces/#pair) · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/#ZW-01-01) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/#ZW-07-07)

- File · `fatepal-ziwei-palaces/life_body.parquet`
- Rows 144 · Split `test` · Configuration `life_body`
- Lookup fields · `life + body`
- Column names · `life`, `body`, `count`, `first`, `second`, `firstWenchang`, `secondWenchang`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 16**

- `life` = `丑`
- `body` = `卯`
- `count` = `2`
- `first` = `ZW-01-01`
- `second` = `ZW-07-07`
- `firstWenchang` = `酉`
- `secondWenchang` = `卯`

**Row 17**

- `life` = `丑`
- `body` = `辰`
- `count` = `0`
- `first` = `null`
- `second` = `null`
- `firstWenchang` = `null`
- `secondWenchang` = `null`

**What to check** · A count of zero signals conflicting clues. Empty candidate fields have a different meaning from missing source data.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("life_body.parquet").resolve(strict=True)
digest = "fdb2e49fb1bbd6cf98b3b0741df87fa87dcb5ea51a44324ee9d472ce72e44311"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 144
fields = [
    "life",
    "body",
    "count",
    "first",
    "second",
    "firstWenchang",
    "secondWenchang",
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

### Which placement survives a Wen Chang clue?

With Life at 丑 and Body at 卯, Wen Chang at 酉 selects ZW-01-01. At 卯 it selects ZW-07-07. At 未 neither survives.

One Life, Body and Wen Chang combination.

[triplets](https://prcrecluse.github.io/fatepal/datasets/#triplets) · [Open the matching program](https://prcrecluse.github.io/fatepal-ziwei-palaces/#resolved) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/#ZW-07-07)

- File · `fatepal-ziwei-palaces/triplets.parquet`
- Rows 1,728 · Split `test` · Configuration `triplets`
- Lookup fields · `life + body + wenchang`
- Column names · `life`, `body`, `wenchang`, `status`, `id`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 190**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `status` = `unique`
- `id` = `ZW-01-01`

**Row 184**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `卯`
- `status` = `unique`
- `id` = `ZW-07-07`

**Row 188**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `未`
- `status` = `wenchang-conflict`
- `id` = `null`

**What to check** · Wen Chang is a star. Its branch position differs from the name of the palace containing it.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("triplets.parquet").resolve(strict=True)
digest = "dad19707b92e4fc224fd93081d24211add9b16448d0509feb2f63f10700743f3"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1728
fields = [
    "life",
    "body",
    "wenchang",
    "status",
    "id",
]
for i in [189, 183, 187]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Which two chart fields can distinguish all 144 placements?

Life and Siblings give 12 patterns with 12 candidates each. Life and Zuo Fu produce 144 patterns with one candidate each.

A pair of observable fields and the number of placements left per reading.

[observation_pairs](https://prcrecluse.github.io/fatepal/datasets/#observation_pairs) · [Open the matching program](https://prcrecluse.github.io/fatepal-ziwei-palaces/#pair)

- File · `fatepal-ziwei-palaces/observation_pairs.parquet`
- Rows 325 · Split `test` · Configuration `observation_pairs`
- Lookup fields · `a + b`
- Column names · `a`, `b`, `patterns`, `remaining`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 1**

- `a` = `life`
- `b` = `siblings`
- `patterns` = `12`
- `remaining` = `12`

**Row 13**

- `a` = `life`
- `b` = `zuofu`
- `patterns` = `144`
- `remaining` = `1`

**What to check** · The number of distinct patterns measures separation within this model. It says nothing about how common a pattern is.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("observation_pairs.parquet").resolve(strict=True)
digest = "7dce08e0846f2bbd7632047fe37ab8be7c753af372f804245a2de7818381fb7b"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 325
fields = [
    "a",
    "b",
    "patterns",
    "remaining",
]
for i in [0, 12]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### When are all three clues necessary?

For body, bodyIn and youbiIn, the three possible pairs leave 2, 3 or 4 candidates. All three together leave one.

A minimal set of three fields that distinguishes all placements.

[minimal_triples](https://prcrecluse.github.io/fatepal/datasets/#minimal_triples) · [Open the matching program](https://prcrecluse.github.io/fatepal-ziwei-palaces/#triple)

- File · `fatepal-ziwei-palaces/minimal_triples.parquet`
- Rows 5 · Split `test` · Configuration `minimal_triples`
- Lookup fields · `a + b + c`
- Column names · `a`, `b`, `c`, `ab`, `ac`, `bc`, `abc`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 1**

- `a` = `body`
- `b` = `bodyIn`
- `c` = `youbiIn`
- `ab` = `2`
- `ac` = `3`
- `bc` = `4`
- `abc` = `1`

**What to check** · body is a branch. bodyIn and youbiIn are palace names. Check how the source labels each clue.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("minimal_triples.parquet").resolve(strict=True)
digest = "b6d0aa3f4ef471e9820c4c29aa663b343f46d041c6f14db230d44d8079ca5786"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 5
fields = [
    "a",
    "b",
    "c",
    "ab",
    "ac",
    "bc",
    "abc",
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

### Can the placement month change while the hour stays the same?

Both sides of FPX-009 use the 子 hour. The placement date moves from 10 to 11 September 2007, and the placement month advances from 7 to 8.

A dated example joined to its placement row.

[palace_reference](https://prcrecluse.github.io/fatepal/datasets/#palace_reference) · [Open the matching program](https://prcrecluse.github.io/fatepal-mcp/#FPX-009-A)

- File · `fatepal-ziwei-palaces/reference.parquet`
- Rows 768 · Split `test` · Configuration `reference`
- Lookup fields · `sample`
- Column names · `sample`, `id`, `placementDate`, `hourIndex`, `rolledDate`, `lunarMonth`, `lunarDay`, `isLeap`, `leapRule`, `month`, `hour`, `life`, `body`, `wenchang`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 449**

- `sample` = `FPX-009-A`
- `id` = `ZW-07-00`
- `placementDate` = `2007-09-10`
- `month` = `7`
- `hour` = `子`
- `life` = `申`
- `body` = `申`
- `wenchang` = `戌`

**Row 450**

- `sample` = `FPX-009-B`
- `id` = `ZW-08-00`
- `placementDate` = `2007-09-11`
- `month` = `8`
- `hour` = `子`
- `life` = `酉`
- `body` = `酉`
- `wenchang` = `戌`

**What to check** · Check the day boundary before converting to a lunar month. The time printed on the clock stays the same in this pair.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("reference.parquet").resolve(strict=True)
digest = "bda7163e93a067f6c8dd9b7e73ede7d3ded6e2fcf3edb0d89e081d19d7a1207c"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 768
fields = [
    "sample",
    "id",
    "placementDate",
    "month",
    "hour",
    "life",
    "body",
    "wenchang",
]
for i in [448, 449]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Which changes move Wen Chang?

FPX-009 changes the month and moves Life and Body, while Wen Chang stays put. FPX-025 changes the hour and moves all three.

One source pair with both placement IDs and the fields that changed.

[palace_charts](https://prcrecluse.github.io/fatepal/datasets/#palace_charts) · [Open the matching program](https://prcrecluse.github.io/fatepal-mcp/#FPX-009-A) · [FPX-025-A](https://prcrecluse.github.io/fatepal-mcp/#FPX-025-A)

- File · `fatepal-ziwei-palaces/chart_pairs.parquet`
- Rows 168 · Split `test` · Configuration `chart_pairs`
- Lookup fields · `case`
- Column names · `case`, `a_ref`, `b_ref`, `a_id`, `b_id`, `change`, `life_changed`, `body_changed`, `wenchang_changed`

Selected fields only. Row numbers start at 1 in the archived Parquet file.

**Row 9**

- `case` = `FPX-009`
- `a_ref` = `449`
- `b_ref` = `450`
- `a_id` = `ZW-07-00`
- `b_id` = `ZW-08-00`
- `change` = `month`
- `life_changed` = `true`
- `body_changed` = `true`
- `wenchang_changed` = `false`

**Row 25**

- `case` = `FPX-025`
- `a_ref` = `481`
- `b_ref` = `482`
- `a_id` = `ZW-01-01`
- `b_id` = `ZW-01-00`
- `change` = `hour`
- `life_changed` = `true`
- `body_changed` = `true`
- `wenchang_changed` = `true`

**What to check** · a_ref and b_ref are one-based positions in the dated reference table. Subtract one for a Python index.

#### Reproduce the example

Extract the ZIP. Run this code in the directory containing the selected Parquet file with the Python datasets package installed. It reads the local file and counts from zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("chart_pairs.parquet").resolve(strict=True)
digest = "c8687f728f10500dc71b8dbed4d7f4ffa3945d912174e3983ca98be3a20376c7"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 168
fields = [
    "case",
    "a_ref",
    "b_ref",
    "a_id",
    "b_id",
    "change",
    "life_changed",
    "body_changed",
    "wenchang_changed",
]
for i in [8, 24]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## How to combine tables

The Rule Evidence dataset uses a lower-case side. Convert it to upper case to join the timing records. Expand the list of aliases in Chart Studies before joining. Time windows use a separate ID system.

## Source and reuse

Verify the archive using SHA256SUMS before running a script. Review notices for third-party material.

Cite the dataset name, version, configuration, row identifiers and original source. For any timing result, also give the time zone and calculation settings.

[NOTICE.md](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/NOTICE.md) · [Chart Lab](https://prcrecluse.github.io/fatepal/) · [Source code](https://github.com/PRCrecluse/fatepal)
