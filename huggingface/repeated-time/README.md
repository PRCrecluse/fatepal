# Build the Repeated Birth Times dataset and offline readers

[Try the minute picker](https://prcrecluse.github.io/fatepal/repeated-time/) · [Method and results](../../experiments/repeated-time/README.md) · [Dataset card and four schemas](../../experiments/repeated-time/data/README.md) · [Credit](../../experiments/repeated-time/NOTICE.md)

Use Python 3.12 in an isolated environment with `huggingface/requirements.txt`. Run commands from the repository root. These scripts operate on local files and require no Hub authentication.

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r huggingface/requirements.txt
.venv/bin/python huggingface/repeated-time/build.py
.venv/bin/python huggingface/repeated-time/build.py --bundle local-repeated-times
.venv/bin/python huggingface/repeated-time/verify.py local-repeated-times
```

The default build checks the CSV digests, column types, keys, JSONL equivalents and every decoded Parquet row. Use `--new` with a fresh directory for a separate Parquet build. The `--bundle` option writes the four configurations, raw tables, numerical checks, card, notice and file manifest to a new folder. The default configuration is `comparisons`. All four splits are named `test`.

For the offline ZIP, install Node.js 20 or later and use the following commands from the same repository. The first step installs the chart packages. ZIP creation uses only Node.js, the checked-in data and the Python standard library.

```sh
npm ci --ignore-scripts
node scripts/repeated-time.mjs
python3 huggingface/repeated-time/pack.py
```

The result is `dist/FatePal-Repeated-Time-1.0.0.zip`. Each translated HTML guide includes its own data and links to the three self-contained report readers inside the ZIP. The Markdown mirrors link to the canonical online editions. The public data files in the ZIP and in the dataset bundle are byte-identical, including the local checksums.
