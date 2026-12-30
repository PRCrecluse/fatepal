# From a BaZi signature to all matching civil minutes

[FatePal Pillar Index](https://prcrecluse.github.io/fatepal/pillar-index/) is the seventh dataset in the [FatePal data guide](../catalog/README.md). It adds a single Parquet file with 1,866,256 intervals. The chart examples and their IDs stay in [the original six collections](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/web/datasets/catalog.json). The index covers a continuous synthetic grid at UTC+08:00 and 120° E. There are no observed birth records or reading chapters.

[Get the ZIP with documentation](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip) · [Get just the Parquet file](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/intervals.parquet) · [Fields](FIELDS.md) · [Calendar method](../../experiments/pillar-index/README.md) · [License and provenance](attribution.txt)

[Compare the personal report over three minutes](https://prcrecluse.github.io/fatepal/birth-time-report/#three) within a single Four Pillars match. All five questions keep their wording, but the Midheaven longitude changes. [Check the overlap with Birth Time Windows offline](../../experiments/time-report/METHOD.md#check-the-hugging-face-tables-offline).

## What if I want both clocks?

[Compare five original rows](https://prcrecluse.github.io/fatepal/datasets/#intervals) for 甲辰 丁卯 戊戌 庚申, then [inspect two disjoint windows](https://prcrecluse.github.io/fatepal/pillar-index/#apart) for 辛酉 己亥 乙亥 己卯. Both examples use a 23:00 day boundary. The [executed notebook](../../notebooks/pillar-index/FatePal-Clock-Overlap.ipynb) checks every civil minute in the table. Use the [offline verifier](../../notebooks/pillar-index/README.md) to compare the raw rows with all reverse searches.

## Run the lookup

With Python 3.11 or later and PyArrow installed, run these commands from the directory containing the extracted `fatepal-pillar-index` folder. The included `find.py` reads only the specified local file.

```sh
python3 fatepal-pillar-index/find.py fatepal-pillar-index/intervals.parquet solar_23 '甲辰 丁卯 戊戌 庚申'
python3 fatepal-pillar-index/find.py fatepal-pillar-index/intervals.parquet civil_23 '乙亥 壬午 丁丑 乙巳'
```

The first query returns one three-minute window starting on 4 April 2024 at 15:03 and another 120-minute window on 20 March 2084 at 15:08. Both are civil times. The second query shows why a single-column filter needs a merge. One uninterrupted 120-minute match on 15 June 1995 occupies two rows because the other clock changes at 09:01.

## Load the test split

The prepared [dataset card](card.md.in) declares one configuration named `intervals`, with [explicit data files](https://huggingface.co/docs/hub/datasets-manual-configuration). The supplementary CSV is a sampling comparison and has a different schema. Load only the Parquet table for calendar searches.

```python
from datasets import load_dataset

ds = load_dataset(
    "parquet",
    data_files={"test": "fatepal-pillar-index/intervals.parquet"},
    split="test",
)
assert len(ds) == 1_866_256
assert ds[0]["solar_00"] == "己亥 丙子 癸酉 甲子"
assert ds[0]["civil_00"] == "己亥 丙子 甲戌 甲子"
```

## Build and verify

Use a fresh Python environment and Node.js 20 or newer. The builder reads the committed boundary data and does not need npm packages or network access after Python dependencies are installed. These commands run from the source repository root.

```sh
python3 -m pip install -r huggingface/requirements.txt
python3 huggingface/pillar-index/build.py dist/pillar-index
python3 huggingface/pillar-index/verify.py dist/pillar-index
python3 huggingface/pillar-index/build.py dist/pillar-index --check
```

Choose a new output path for the first command that builds the files. It writes the dataset directory and a byte-reproducible ZIP. Use `--check` to compare an existing edition with a fresh rebuild. Use `--owner` with your actual Hub namespace when preparing a card for that namespace. The script never uploads files.

The [verifier](verify.py) accepts the full output directory, the extracted dataset directory or the Parquet file alone. It checks coverage, ordering, adjacency, all four per-column counts and the binary digest of every row. For the complete package it checks the manifest, references and ZIP contents as well. [Recompute the clock grid and compare the source records](../../experiments/pillar-index/README.md#rebuild-or-verify) for independent checks upstream of the Parquet serialization.

## Use and cite

Credit FatePal contributors, OpenFate and 6tail. Specify the calendar version, date range and policy. See [attribution](attribution.txt) and [citation metadata](../../experiments/pillar-index/CITATION.cff). The fixed offset omits historical civil-time changes and daylight saving. This dataset tests calendar implementations. A match cannot establish the identity or actual birth time of a person.
