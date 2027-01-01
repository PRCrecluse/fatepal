# Build FatePal for Hugging Face

[Check which BaZi month applies at a solar term](solar-months/README.md) · [Read four new Parquet tables](../experiments/solar-months/data/README.md) · [Download Solar Months separately](https://github.com/PRCrecluse/fatepal/releases/download/solar-months-v1.0.0/FatePal-Solar-Months-Data-1.0.0.zip)

Solar Months adds 70,177 regression rows, including one probe per second around 961 crossings. The ten-dataset archive below remains available as its own release.

[Download the ten datasets and offline Space](https://github.com/PRCrecluse/fatepal/releases/tag/dataset-guide-v1.0.0) · [See the 31 tables](catalog/README.md) · [Compare three hour conventions](https://prcrecluse.github.io/fatepal/datasets/#mcp_checks) · [Follow a request to its source](catalog/TRACE.md)

Open `fatepal-chart-lab/index.html` from the combined archive to explore synthetic cases in English, Simplified Chinese or Traditional Chinese. All ten dataset folders include a card and checksums. The [12-language guide](https://prcrecluse.github.io/fatepal/datasets/) and [cross-table JSON](https://prcrecluse.github.io/fatepal/datasets/case-traces.json) cover the same source files. Start with [how to verify the archive](catalog/README.md#rebuild-the-catalog) for the consolidated release. The original two-dataset builder below remains available for the earlier package.

[Compare two occurrences of a birth minute](repeated-time/README.md). The separate [Repeated Birth Times card](../experiments/repeated-time/data/README.md) has four configurations. They store 10,584 rows describing 1,320 repeated minutes. The local bundle includes the original inputs, computed fields and independent reference. The existing catalog counts below refer to their respective releases.

[Follow one input across ten source tables](case-rows/README.md). The two chart tables choose different representatives for 239 of the 336 inputs. The [offline reader](https://github.com/PRCrecluse/fatepal/releases/tag/case-rows-v1.0.0) traces both lists of aliases back to fixed Parquet offsets.

Find a table by question in the [twelve-language guide](https://prcrecluse.github.io/fatepal/datasets/) or use the [table index](catalog/README.md). It covers ten collections with 2,008,589 rows in 31 test tables. Each example includes a record key and runnable Python code for an extracted Parquet file.

The seventh collection, [FatePal Pillar Index](pillar-index/README.md), covers 1900–2099 at 120° E. It contains one additional test table of 1,866,256 intervals. [Search a four-pair string](https://prcrecluse.github.io/fatepal/pillar-index/#qingming) or [look up an interval in Python](pillar-index/find.py). The original six collections retain their existing 14 tables.

[Inspect five calendar rows](https://prcrecluse.github.io/fatepal/datasets/#intervals) that explain why two searches of 123 minutes combine to 134. [Run the bilingual notebook](../notebooks/pillar-index/FatePal-Clock-Overlap.ipynb) on a local file and [check every labeled segment](../notebooks/pillar-index/README.md) in the browser algorithm.

[Timing](timing/README.md) adds 336 endpoint rows, 20,160 birth-second candidates, 6,720 Zi Wei transformations and 40,320 transit pairs. [Inspect the records](https://prcrecluse.github.io/fatepal/timing-data/) or [verify the notebook](../notebooks/timing/README.md). See [field definitions](timing/FIELDS.md) for unrounded angles, offsets and onset conventions.

[Chart Studies](studies/README.md) covers 73 reverse requests, 1,500 Zi Wei palace records and 2,880 planet placements. Run its [independent builder](studies/build.py) from the pinned calculation sources, then load its three test splits separately.

For **147 pattern rules**, use the [Rule Evidence builder](rule-evidence/README.md) to generate a separate dataset. The [executed notebook](../notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb) follows 455 changes across 63 pairs. It reads a local ZIP or extracted directory. The [rule explorer](https://prcrecluse.github.io/fatepal/patterns/) shows the two original decisions for every pair.

For a minute-by-minute lookup, [run the Python reader](../docs/python-birth-windows.md). The New York examples return two rows for the repeated 01:30 in autumn and no rows for a skipped 02:30 in spring.

For **birth time ranges**, see the [separate dataset builder and loader](../huggingface/windows/README.md). It produces two named configurations from the [17-window study](../experiments/window/README.md). The [windows table](https://prcrecluse.github.io/fatepal/birth-time/parquet/windows.parquet) includes two ranges with no valid UTC instant. The [observations table](https://prcrecluse.github.io/fatepal/birth-time/parquet/observations.parquet) preserves all 1,841 calculable rows. The original three-project archive below is unchanged.

Build a static chart reader and two test datasets using only the files in this repository. The builder writes **20 files** to three separate directories and puts a copy in **one ZIP archive**. It works offline after installing the build dependencies. It does not read credentials, create repositories or upload files.

If you only need the data, [load the public Parquet files with Hugging Face Datasets](../docs/huggingface.md). For a quick comparison, [open the Life palace example](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=en&side=A&system=ziwei&chapter=life).

| Output directory | Hub type | Contents | License |
| --- | --- | --- | --- |
| `fatepal-chart-pairs` | Dataset | 168 synthetic A/B comparisons, schema, JSONL, Parquet, chart image and an executed notebook | [CC BY 4.0](../data/attribution.txt) |
| `fatepal-four-pillars-checks` | Dataset | 48 input checks, their JSONL and Parquet files and a Python validator | [MIT](../data/checks/LICENSE) |
| `fatepal-chart-lab` | Static Space | Self-contained Chart Lab 1.5.0 with English, simplified Chinese and traditional Chinese reading views | [MIT code](../LICENSE) and [CC BY 4.0 reading credit](../NOTICE.md) |

Each directory includes a card and its own `SHA256SUMS` file. There is no model or prediction endpoint. The inputs in the datasets are synthetic.

## Build a local preview

From a clean checkout of the current main branch with Node.js 20+ and Python 3.12, run these commands in the repository root.

```sh
npm ci --ignore-scripts
npm run build
python3 huggingface/build.py
```

Open `dist/huggingface/fatepal-chart-lab/index.html` in a browser. The interactive parts calculate locally. With `FPX-001` selected, switch to the reader for side A. Under Zi Wei Dou Shu, Life at 寅 lists no principal stars. The Travel palace at 申 contains Tian Ji and Tai Yin. The chapter explains the two locations and links each claim to its chart fields.

The archive is `dist/huggingface/FatePal-HuggingFace.zip`. The default cards use the public GitHub and Pages links. Rebuilding from identical inputs produces a ZIP with the same file order, timestamps and checksums. Use a new output directory for another build.

## Check every dataset row

A fresh Python 3.12 environment was tested with these versions. Install the dependencies before going offline.

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r huggingface/requirements.txt
.venv/bin/python -B huggingface/verify.py
```

The [verifier](verify.py) checks all 20 packaged files against the sources, reads the two local `test` splits, compares **every loaded field** with the original JSONL and checks the Space metadata. It disables Hub access during verification. The dataset cards select only `test.parquet` so JSONL does not become an extra split.

To use the local dataset directly, run the next example with the same Python environment.

```python
from pathlib import Path
from datasets import load_dataset

root = Path("dist/huggingface")
pairs = load_dataset(str((root / "fatepal-chart-pairs").resolve()), split="test")
checks = load_dataset(str((root / "fatepal-four-pillars-checks").resolve()), split="test")

assert len(pairs) == 168 and len(checks) == 48
assert sum(row["ok"] for row in checks) == 12
print([row["id"] for row in pairs
       if row["topic"] == "minutes" and "ascendantSign" in row["changed"]])
# ['FPX-099', 'FPX-101', 'FPX-110', 'FPX-113', 'FPX-117']
```

## Format links for a Hub namespace

Set `HUB_OWNER` to a public username or organization name. Only use a namespace you control. The two commands below prepare and verify a local copy. They do not authenticate, publish or check whether that namespace is available.

```sh
python3 huggingface/build.py --namespace "$HUB_OWNER" --output dist/linked
.venv/bin/python -B huggingface/verify.py --namespace "$HUB_OWNER" --output dist/linked
```

The linked cards expect two dataset repositories and one static Space with the directory names above. They refer to the data tag `v1.0.0` for the original test splits and the notebook. The Space card declares both dataset IDs. A dataset repository takes only its own subdirectory. The static Space uses `index.html` as its entry point. The [Hub documentation](https://huggingface.co/docs/hub/spaces-sdks-static) describes static Spaces.

## Attribution and limits

[Chart Pairs](../data/README.md) and [Four Pillars Checks](../data/checks/README.md) answer different questions. The former compares chart settings. The latter tests how supplied columns are parsed and checked. Pooling them into a single accuracy score would mix incompatible tasks.

The [independent clock checks](../verification/README.md) document four month-pillar differences in 336 inputs. Read the stated conventions before interpreting those cases. The software tests make no claim about predictive validity.

FatePal contributors wrote the comparison tool and English commentary. Chart computation and reading topics are adapted from [OpenFate Engineering](https://github.com/openfate-ai). Keep the [source notices](../NOTICE.md) and dataset attribution with redistributed files.

## Running a preview card without network adapters

For a local preview, run the Python block inside the corresponding dataset directory. It reads the bundled `test.parquet` and checks its SHA-256 before loading it. To fetch a fresh copy from Pages, use [the public verification example](../docs/huggingface.md). The example retrieves bytes with the Python standard library. The dataset cards generated with `--namespace` use the versioned Hub identifier instead.
