# Build the FatePal Solar Months dataset and offline reader

[What is a solar month?](../../experiments/solar-months/README.md) · [Four schemas and an offline Python example](../../experiments/solar-months/data/README.md) · [Attribution](../../experiments/solar-months/NOTICE.md) · [Check a repeated minute](https://prcrecluse.github.io/fatepal/solar-months/#ny)

The four `test` splits contain 70,177 regression records. The [tool ZIP](https://github.com/PRCrecluse/fatepal/releases/download/solar-months-v1.0.0/FatePal-Solar-Months-1.0.0.zip) includes the twelve self-contained readers and a local CLI. The smaller [data ZIP](https://github.com/PRCrecluse/fatepal/releases/download/solar-months-v1.0.0/FatePal-Solar-Months-Data-1.0.0.zip) contains one directory ready to load with Hugging Face Datasets. Each archive includes a SHA-256 manifest. Neither requires a Hub account.

## Reproduce the files

Start from a clean source checkout. Use Python 3.12 and Node.js 20 or later. After the dependencies are installed the build runs locally. The commands below create new output directories and will stop if those directories already exist.

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r huggingface/requirements.txt
.venv/bin/python huggingface/solar-months/build.py
npm ci --ignore-scripts
node scripts/solar-months-kit.mjs
.venv/bin/python huggingface/solar-months/build.py --bundle dist/FatePal-Solar-Months-Data-1.0.0
.venv/bin/python huggingface/solar-months/verify.py dist/FatePal-Solar-Months-Data-1.0.0
.venv/bin/python huggingface/solar-months/pack.py
```

`build.py` verifies the checked-in Parquet bytes, keys, source digests and column types. Use `--new` with a new empty path to generate just the Parquet files. `sample.mjs` reads the public UTC grid and generates the seconds and pillar pairs. No birth input or system time zone participates.

`verify.py` uses the card to discover each configuration in the local directory. It compares the decoded rows with the original columns, including list order and nulls. It searches both sorted crossing sequences independently in Python, then checks all 58,920 second probes against those intervals. The 3,600 pillar pairs must agree with the existing role table, lookup identifiers and an explicit enumeration of branch matches. The 5,280 clock rows must join to the original synthetic readings and reference values. A selected apparent solar clock is read from the archive.

## Inspect a disagreement

Read `seconds.parquet` and select `2017-08-07T07:40:00Z`. The row has `table_delta_s = -1` and `sky_delta_cs = 15`. The table opens one second later. The reference opened 0.15 seconds earlier. Join on `(solar_year, month_number)` to see the two exact starts in `boundaries`. The key names the crossing being tested, so a pre-crossing probe may carry the previous month.

To replay a civil clock, choose FPX-049 at 01:30. Use the current `day_pillar` with `archived_month`, then with `instant_table_month` in `pillar_pairs`. The join reveals a second difference beyond the visible role. The branch rule for a break appears only under the archived clock. [Read all four rows](https://prcrecluse.github.io/fatepal/solar-months/#rows-121).
