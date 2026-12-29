# Rebuild FatePal Timing 1.0.0

[Dataset card in English, 简中 and 繁中](card.md.in) · [Field guide](FIELDS.md) · [Pinned inputs](inputs.json) · [Attribution](attribution.txt)

This package expands the public synthetic Chart Pairs dataset into four calculation tables. It has no login, upload, API key or private input step. The local package name is `fatepal-timing`. Keep the exporter and the calculation checkout separate when preparing a release.

| Configuration | Rows | Key after `endpoint_id` |
| --- | ---: | --- |
| `endpoints` | 336 | One row per published side |
| `birth_seconds` | 20,160 | `second` |
| `ziwei_layers` | 6,720 | `layer`, `mark` |
| `transit_aspects` | 40,320 | `transit`, `natal` |

## Build offline

Use Python 3.10+ and the pinned [Python dependencies](../requirements.txt). Building needs PyArrow. Integration tests also use Datasets and huggingface-hub. Use Node.js 26+ with network permission controls and the locked runtime dependencies already installed in the trusted calculation checkout. The reference environment used Python 3.12, PyArrow 27.0.0, Datasets 5.2.0, huggingface-hub 2.8.0, Node.js 26.13.1 and tzdb 2026e.

Run from the repository containing this exporter. `SOURCE` must contain the files listed in `inputs.json`. Set it to a separate unpacked source root when the current checkout differs. The first build requires a new destination. The second build checks every file and the ZIP byte for byte.

```sh
SOURCE="$PWD"
OUT=dist/timing-hub
python3 -B huggingface/timing/build.py --root "$SOURCE" --output "$OUT"
python3 -B huggingface/timing/build.py --root "$SOURCE" --output "$OUT" --check
python3 -B huggingface/timing/test.py --root "$SOURCE" --output "$OUT" --mcp
```

The result consists of `fatepal-timing/` and `FatePal-Timing.zip`. The archive stores the same files in sorted order with fixed timestamps and permissions. Each Parquet row group covers 48 endpoints. JSONL mirrors preserve identical row order. The card's four `test` configurations point to Parquet only.

The test loads every configuration offline through its card, checks all fields against the JSONL mirrors, replays worked examples and exercises 15 failure cases. These include an invented fallback onset, a wrong clock-fold occurrence, overwriting a natal transformation and a phase outside the orb. Optional `--mcp` also starts `src/local-mcp.mjs --allow-local-inputs --allow-timing` on the trusted checkout. Eight synthetic requests check birth seconds, a full minute, both sides of a failed receipt, an active decade, a Zi Wei mark and one transit. These are local source checks.

## Verify independently

With just the unpacked dataset and Python's standard library, run the first two commands. The last also needs PyArrow and the trusted source copy.

```sh
python3 -B "$OUT/fatepal-timing/verify.py"
python3 -B "$OUT/fatepal-timing/verify.py" --endpoint FPX-002-A
python3 -B "$OUT/fatepal-timing/verify.py" --source "$SOURCE" --parquet
```

The validator recomputes UTC arithmetic, whole-hour conversion, calendar clamping, cycle selection, Zi Wei placement and star references, Cartesian coverage and signed aspect geometry. It verifies the 336 original inputs and Chart Pairs display values when `--source` is supplied. It uses the published lunar dates, term instants, natal positions and transit velocities. It does not independently date the solar terms or evaluate an ephemeris.

The raw Node export emits one JSON object per endpoint with four ordered arrays, followed by a single object containing the common reference data. The Python builder checks the source pins before starting Node with read permission for the trusted checkout, its installed dependencies and the exporter. To inspect the raw stream directly on a matching checkout, run the following command.

```sh
node --permission --allow-fs-read="$SOURCE" --allow-fs-read="$PWD/huggingface/timing/export.mjs" \
  huggingface/timing/export.mjs "$SOURCE" > timing-export.jsonl
```

## Version and packaging contract

`inputs.json` identifies the calculation files by SHA-256 and records the intended `timing-v1.0.0` source tag. A null `source_commit` means a local snapshot. The output explicitly records `local-snapshot` in that case. After independently verifying the release checkout and its full commit ID, supply that ID in `source_commit` and rebuild. The exporter verifies file content, not a remote tag or signature. A commit ID is metadata supplied by the release operator. The calculation hash set excludes generated artifacts and the exporter, so reporting the source revision creates no self-reference. Separate generator hashes are written to `provenance.json`.

If a pinned file changes, review the code and output changes before revising the inventory and its canonical JSON digest in `verify.py`. Automated checks should retain the original fixture set, field semantics and evidence. Software versions, tzdb, floating-point libraries and Parquet encoders can affect bytes. Record and review a new baseline before comparing across environments.

For integration import `build.py` by file path. `collect(owner=None, root=None)` returns `{repository_name: {filename: bytes}}`. Use `root` for the calculation checkout and a public namespace for `owner`. The offline card runs without a Hub account. Pass a public namespace with the CLI option `--owner` to include a Hub repository ID in the card. Passing a namespace does not publish anything.

## 中文复核要点

将 `SOURCE` 指向带已安装依赖的可信源码目录。先生成，再用 `--check` 逐字节复建。只下载数据包也可运行 `verify.py --endpoint FPX-002-A`，无须联网。`source_commit` 为空时是本地快照，必须先独立核实发布提交再填写。失效的起运记录保留原因，不能用旧版结果补值。三个系统的时间口径和关联键见字段表。

## 繁體中文核對重點

將 `SOURCE` 指向已備妥相依套件的可信任原始碼目錄。先建置，再用 `--check` 逐位元組比對。只下載資料包也可以執行 `verify.py --endpoint FPX-002-A`，不需連網。`source_commit` 留空代表本機快照，確認發行版本的提交識別碼後再填入。無法計算起運時保留原因，不以舊版結果補值。三套系統採用的時間基準與關聯鍵請見欄位表。
