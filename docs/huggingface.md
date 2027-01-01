# Read FatePal test cases with Hugging Face Datasets

[Start with a disagreement at 15:40:00](../experiments/solar-months/data/README.md). The [Solar Months supplement](../huggingface/solar-months/README.md) adds four configurations. Read the 2,377 calendar boundaries, 58,920 integer seconds, 3,600 pillar pairs or 5,280 clock replays locally. The earlier ten-dataset release below retains its original file list.

[Download ten datasets and a static Space](https://github.com/PRCrecluse/fatepal/releases/tag/dataset-guide-v1.0.0) · [Browse 31 tables](https://prcrecluse.github.io/fatepal/datasets/) · [Trace a tool request](../huggingface/catalog/TRACE.md)

## How many hour checks are different?

[FPH-646 and FPH-360](https://prcrecluse.github.io/fatepal/datasets/#mcp_checks) use the same two palace positions and the pillar 壬子. The first keeps two possible placements because the hour convention is unknown. The second assumes identical hour boundaries, ruling out both.

Extract the current archive. From `fatepal-chart-pairs`, verify the published checksums and use the [pinned dependencies](../huggingface/requirements.txt).

```python
from datasets import load_dataset

rows = load_dataset("parquet", data_files={"test": "mcp_checks.parquet"}, split="test")
assert len(rows) == len(set(rows["arguments_json"])) == 858
assert sum(rows["frequency"]) == 4032
assert len(set(rows["group"])) == 29
assert sum(r["matches"] != r["same_branch"] for r in rows) == 382
```

Each `source_calls` element identifies a concrete comparison. [FPX-025-A](https://prcrecluse.github.io/fatepal/datasets/#trace=FPX-025-A-2-swap-shared) contributes one of the two calls behind FPH-360. The [executed notebook](../huggingface/catalog/hour_checks.ipynb) checks the branch, the day convention and both clocks. The [standalone scorer](../experiments/hour-policy/SCORING.md) counts exact placement sets. This synthetic test says nothing about predictive accuracy.

## Can the rising sign change while the hour pillar stays the same?

[Try 02:53 in Auckland](https://prcrecluse.github.io/fatepal/repeated-time/#repeat=FPX-072-0253-solar_00). On 7 April 2024, both apparent solar hours give 己丑. The ascending signs are Aquarius and Pisces. At 02:52 both are Aquarius. Across 1,320 repeated minutes, there are ten cases where the solar-time pillars agree and the rising signs differ.

To inspect the ten cases locally, run this in the repository root with [the pinned packages](../huggingface/requirements.txt).

```python
from datasets import load_dataset

pairs = load_dataset("parquet", data_files={"test": "experiments/repeated-time/data/comparisons.parquet"}, split="test")
rows = [(p["id"], p["time"]) for p in pairs if p["profile"] == "solar_00" and p["rising"] and not p["pillars"]]
assert len(rows) == 10
print(rows)
```

See the [four schemas and join keys](../experiments/repeated-time/data/README.md) and [rebuild the local dataset](../huggingface/repeated-time/README.md).

## Why is FPX-025-B missing when I filter by chart_id?

The palace and house tables choose their representatives independently. In each table, look for the input in `aliases`. Its Zi Wei palaces use `FPX-001-A` at offsets 0–11 and its Western houses use `FPX-025-A` at 240–249. The [twelve-language reader](https://prcrecluse.github.io/fatepal/case-rows/#FPX-025-B) and [offline check](../huggingface/case-rows/README.md) map all 336 inputs to ten test tables. Download the four pinned archives described there, then run this example beside the extracted chart studies folder.

```python
from datasets import load_dataset

for name in ("ziwei_borrowing", "house_placements"):
    records = load_dataset(
        "parquet", data_files={"test": f"fatepal-chart-studies/{name}.parquet"}, split="test"
    )
    offsets = [i for i, aliases in enumerate(records["aliases"]) if "FPX-025-B" in aliases]
    print(name, offsets[0], offsets[-1], records[offsets[0]]["chart_id"])
```

Read the full list before filtering or reordering rows. The offset belongs to the original Parquet file. On a Hub copy, verify the same file digest and configuration before citing the offset.

## How do I find all dates matching one set of Four Pillars?

Use the [Pillar Index test split](../huggingface/pillar-index/README.md) at fixed UTC+08:00, 120° E. The 1,866,256 intervals cover all 105,190,560 whole minutes from 1900 through 2099. Filter on `solar_23` for 甲辰 丁卯 戊戌 庚申 and merge adjacent rows. The first match spans three minutes in 2024. The second lasts two hours in 2084. [Check both in the browser](https://prcrecluse.github.io/fatepal/pillar-index/#qingming).

### When two searches each give 14 minutes, do their times overlap?

For [辛酉 己亥 乙亥 己卯](https://prcrecluse.github.io/fatepal/pillar-index/#apart) they have no common minute. The solar rule matches 06:30–06:43 and the civil rule 06:46–06:59 on 8 November 1921. Use a fixed offset of +08:00, longitude 120° E and a 23:00 day boundary. Both intervals are shown in civil time with inclusive endpoints.

[Read five rows for a different key](https://prcrecluse.github.io/fatepal/datasets/#intervals) or [run the executed notebook](../notebooks/pillar-index/FatePal-Clock-Overlap.ipynb). In this case each search finds 123 minutes, including 112 shared minutes. Use the `minutes` column for durations. Count each shared minute once to obtain the combined 134 minutes.

## Can the same sentence cite different chart fields?

[Compare 225 questions](../experiments/time-report/decisions.csv) across 15 synthetic birth windows. Of 110 with identical wording, 26 have changing evidence. [Use Datasets and PyArrow locally](../experiments/time-report/METHOD.md#check-the-hugging-face-tables-offline) to follow a decision back to its first differing minute and compare the eligible rows with the Pillar Index. Two additional windows were skipped entirely by the local clock.

## Which file answers my question?

Start with the [data guide](https://prcrecluse.github.io/fatepal/datasets/). The [catalog and build instructions](../huggingface/catalog/README.md) cover ten collections with 31 Parquet tables totaling 2,008,589 rows. In each HTML or Markdown example the Python code verifies the selected file before reading the `test` split. Code uses a local path. Archives and individual datasets have different names.

### Can I join tables without double-counting a chart?

[Follow FPW-017 at midnight](https://prcrecluse.github.io/fatepal/late-zi/). A one-second solar correction leaves the printed day on 29 February. A clock-aware chart and a check of the printed pillars disagree on the hour stem. The [reproducible study](../experiments/late-zi/README.md) uses eight tables from the first six collections. It keeps separate counts for observations, UTC instants, printed pillar strings, pair sides and repeated seconds.

### Why do two values of 6.000° yield opposite results?

[Compare the original transit rows](https://prcrecluse.github.io/fatepal/datasets/#transit_aspects). Venus against natal Saturn is just inside the inclusive 6° limit in FPX-082-B and just outside it in FPX-034-A. The stored deviations are 5.999993658385904° and 6.000308333624105°. Rounding before the comparison loses the distinction.

[Download FatePal Timing](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · [Inspect the raw record](https://prcrecluse.github.io/fatepal/timing-data/#FPX-034-A/transit/Venus/Saturn) · [Check the executed notebook](../notebooks/timing/README.md)

## How do I compare two house systems?

For reverse searches, native and borrowed Zi Wei stars or two house systems, [build Chart Studies](../huggingface/studies/README.md). Its three test splits have different units. Use the [field guide](../huggingface/studies/FIELDS.md) to select and join rows.

[Open the executed Chart Studies notebook](../notebooks/chart-studies/FatePal-Chart-Studies.ipynb) to compare reverse pillar matches, Zi Wei reading sources and house systems on one synthetic evidence set. [Verify the saved outputs](../notebooks/chart-studies/README.md) offline using the source release.

## Which rules change within a pair?

Open the [executed bilingual lesson](../notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb). It groups 49,392 outcomes into 24,696 comparisons, finds 455 status changes and checks a Western aspect using raw longitudes. Download the [Rule Evidence ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) beside the notebook, then follow the [local verification steps](../notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.md). The [builder](../huggingface/rule-evidence/README.md) provides three Parquet configurations and a verifier for use with Hugging Face Datasets.

The same calculation is available as an [interactive chart index](https://prcrecluse.github.io/fatepal/patterns/) and a compact [JSON matrix](https://prcrecluse.github.io/fatepal/patterns/outcomes.json). The 81 [supplemental times](../experiments/pattern-coverage/README.md) do not enter this dataset.

For **birth time ranges**, see the [separate dataset builder and loader](../huggingface/windows/README.md). It produces two named configurations from the [17-window study](../experiments/window/README.md). The [windows table](https://prcrecluse.github.io/fatepal/birth-time/parquet/windows.parquet) includes two ranges with no valid UTC instant. The [observations table](https://prcrecluse.github.io/fatepal/birth-time/parquet/observations.parquet) preserves all 1,841 calculable rows. The original three-project archive below is unchanged.

[Build the two cards and a static Space](../huggingface/README.md) to inspect all 20 Hub files locally. Use the current main branch for these scripts. The data and the chart reader retain their separate release versions.

Use Hugging Face’s [Parquet loader](https://huggingface.co/docs/datasets/loading#parquet) to inspect the two version 1.0.0 test splits. The files are available from the GitHub checkout and the project site. Both workflows work without an account.

| Question | Test split | Download |
| --- | --- | --- |
| Which clock or coordinate change moved the chart? | [168 Chart Pairs](https://prcrecluse.github.io/fatepal/data/) | [Parquet](https://prcrecluse.github.io/fatepal/pairs.parquet) · [JSONL](https://prcrecluse.github.io/fatepal/pairs.jsonl) |
| Did a parser preserve missing columns and skip the right checks? | [48 Four Pillars Checks](https://prcrecluse.github.io/fatepal/data/four-pillars/) | [Parquet](https://prcrecluse.github.io/fatepal/checks/cases.parquet) · [JSONL](https://prcrecluse.github.io/fatepal/checks/cases.jsonl) |

## Run a notebook without a Hub account

[Open the executed comparison notebook](../examples/chart_comparisons.ipynb) · [View the chart](assets/field-changes.png)

In a clean Python 3.12 environment, install the tested data and plotting libraries and a Jupyter kernel. Use the resulting interpreter in your preferred notebook client. All tables and chart outputs are included for readers who want to inspect the results before running the code.

```sh
python3 -m pip install datasets==5.2.0 pyarrow==27.0.0 matplotlib==3.11.2 ipykernel==7.4.0 ipywidgets==8.1.9
```

Run the cells in order. From the repository root or `examples/` the notebook reads the two Parquet files and `verification/rows.jsonl` locally. A standalone copy in a clean directory downloads those three files from the project site. It checks their SHA-256 hashes before reading them.

The notebook compares two results without trusting the precomputed change labels. It checks 168 pairs × 18 fields, recreates the seven-group chart, lists the five rising-sign crossings and checks four differences in the month pillar. It also tests the empty month in FP-044. Run the [separate ephemeris program](../verification/README.md) to generate the reference values from the inputs.

## Which UTC instants correspond to 01:30?

[Look up a birth time in Python](python-birth-windows.md) to explore a repeated minute, a missing minute or a date that crosses midnight. The [Python reader](../examples/load_birth_windows.py) verifies the same two Parquet files as [the birth time dataset](../huggingface/windows/README.md) and can recreate each case JSON and its SHA-256. Use `--public` only when you want to retrieve public data.

## First query

From the current main branch in a Python environment with `datasets` installed, run the following. We tested with Python 3.12 and `datasets==5.2.0`. No Node.js setup is needed for this example.

```python
from datasets import load_dataset

pairs = load_dataset("parquet", data_files={"test": "data/pairs.parquet"}, split="test")
updates = [r["id"] for r in pairs if r["topic"] == "minutes" and "ascendantSign" in r["changed"]]
print(updates)
```

Expected IDs are FPX-099, FPX-101, FPX-110, FPX-113 and FPX-117. In [FPX-099](https://prcrecluse.github.io/fatepal/data/#FPX-099-note), the degree crosses 270°. In this collection, 19 other quarter-hour shifts move the degree without changing the sign.

## Verify every value

The [example script](../examples/load_datasets.py) verifies the Parquet hashes, reads both test splits and compares every row to the corresponding JSONL. The first command reads local files. The second downloads the public copies from GitHub Pages using the Python standard library.

```sh
python3 -m pip install datasets==5.2.0
python3 examples/load_datasets.py
python3 examples/load_datasets.py --public
```

Both commands report 168 pairs, 48 input tests and 12 valid inputs. In [FP-044](https://prcrecluse.github.io/fatepal/data/four-pillars/#FP-044-note), the empty month leads to a skipped year–month check. The day–hour check still runs and fails. Keep the empty string in the pillars list.

## Dates and licenses

Use the typed export when an importer might infer timestamps. A local clock value, an offset and an absolute instant have separate meanings. The files preserve the original strings. Both datasets are entirely synthetic. Chart Pairs carries [CC BY 4.0 attribution](../data/attribution.txt) for the adapted outputs. The input checks use [MIT](../data/checks/LICENSE). See [reproduction steps](data-pages.md) for the export process.
