# Read FatePal test cases with Hugging Face Datasets

Use Hugging Face’s [Parquet loader](https://huggingface.co/docs/datasets/loading#parquet) to inspect the two version 1.0.0 test splits. The files are available from the GitHub checkout and the project site. Both workflows work without an account.

| Question | Test split | Download |
| --- | --- | --- |
| Which clock or coordinate change moved the chart? | [168 Chart Pairs](https://prcrecluse.github.io/fatepal/data/) | [Parquet](https://prcrecluse.github.io/fatepal/pairs.parquet) · [JSONL](https://prcrecluse.github.io/fatepal/pairs.jsonl) |
| Did a parser preserve missing columns and skip the right checks? | [48 Four Pillars Checks](https://prcrecluse.github.io/fatepal/data/four-pillars/) | [Parquet](https://prcrecluse.github.io/fatepal/checks/cases.parquet) · [JSONL](https://prcrecluse.github.io/fatepal/checks/cases.jsonl) |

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
