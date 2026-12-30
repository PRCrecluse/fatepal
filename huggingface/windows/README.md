# Build FatePal Birth Time Windows

This optional builder creates **one standalone dataset** with two named Hugging Face configurations. It reads the repository's `experiments/window` files and uses the existing packages pinned in `huggingface/requirements.txt`. It leaves the two earlier datasets, static Space and their builder untouched. The package requires no account, API key, model or network connection.

[Check the report evidence](../../experiments/time-report/METHOD.md#check-the-hugging-face-tables-offline) against these tables. For [FPW-004](https://prcrecluse.github.io/fatepal/birth-time-report/#FPW-004), 21 New York clock labels cover 42 real instants. Use the window ID and observation index to distinguish both occurrences of the same time.

## Build and check

From the repository root use Python 3.12 with `pyarrow==27.0.0`. Loading the result also requires `datasets==5.2.0` and `huggingface-hub==2.8.0`. The final command uses installed IANA time-zone data. Use the commands below from the project root.

```sh
KIT=huggingface/windows
OUT=dist/window-hub
DATA="$OUT/fatepal-birth-time-windows"
python3 -B "$KIT/build.py" --output "$OUT"
python3 -B "$KIT/build.py" --output "$OUT" --check
python3 -B "$DATA/verify.py"
python3 -B "$DATA/raw/check.py"
```

Pass `--root` to the builder when the checkout is elsewhere. Each build requires a new output directory. The read-only `--check` operation regenerates the expected bytes in memory and compares the entire directory and archive. A changed source file, unfamiliar observation schema or missing raw checksum causes verification to fail. Keep the builder files together. The old `huggingface/build.py` and `huggingface/verify.py` remain separate.

The standalone verifier isolates its caches in a temporary directory, disables Hub requests, suppresses implicit authentication and blocks network socket operations. It loads the card-selected configurations through Hugging Face Datasets, checks both `test` splits and compares every field to the included raw files. The source's `raw/check.py` additionally enumerates gaps and folds from the IANA time zones.

## Read the public Parquet mirrors

The two tables are also available from [the calculator's source data](https://prcrecluse.github.io/fatepal/birth-time/#examples). Each Parquet file is byte-identical to its counterpart in the generated dataset. Pick the `windows` table for time ranges, including the two without any chart instants. Pick `observations` for a row per calculable minute and offset. The two tables join on `windows.id` and `observations.case`.

[Run the Python reader](../../docs/python-birth-windows.md) after installing the [pinned data packages](../requirements.txt). From the project root, try `python3 examples/load_birth_windows.py --public FPW-003 01:30`. Omit `--public` to work offline from the checkout.

```python
from examples.load_birth_windows import load_birth_windows

study = load_birth_windows()
ranges, rows = study.windows, study.observations
assert len(ranges) == 17 and len(rows) == 1841
repeated = [row for row in rows if row["case"] == "FPW-003" and row["local"].endswith("T01:30")]
assert [row["offset"] for row in repeated] == ["-04:00", "-05:00"]
assert [row["mcSign"] for row in repeated] == ["Taurus", "Gemini"]
```

Use `load_birth_windows(public=True)` to retrieve [the public window definitions](https://prcrecluse.github.io/fatepal/birth-time/parquet/windows.parquet) and [the observation rows](https://prcrecluse.github.io/fatepal/birth-time/parquet/observations.parquet). To use a downloaded local copy, pass its directory, for example `load_birth_windows("experiments/window/parquet")`. Both paths check file sizes and [SHA-256 digests](../../experiments/window/parquet/SHA256SUMS) before Datasets loads the tables. They work without extra HTTP adapters or a Hub account.

## Generated files

- `fatepal-birth-time-windows/` is the complete dataset directory, including a bilingual card, field guide, attribution, checker licenses and provenance hashes.
- `windows.parquet` contains 17 nested rows. Each keeps the original JSONL object, including the two empty windows, and adds the ordered category lists from `summary.json`. The builder discovers chapter comparison keys from the source.
- `observations.parquet` contains 1,841 UTC-ordered rows within cases and 36 typed columns, including all five onset fields. Empty strings remain empty and nulls stay null. The card points only at these two Parquet files.
- `raw/` preserves the original summary, JSONL, CSV, their checksum file and the standard-library clock check byte for byte. The dataset's own `SHA256SUMS` also covers every included file except itself.
- `FatePal-Birth-Time-Windows.zip` and its sibling `SHA256SUMS` are transport files outside the dataset. The archive uses fixed timestamps, file order and permissions. Only the dataset subdirectory belongs in a standalone dataset repository.

## Interpretation

The two configurations are related views. `observations.case` joins to `windows.id`, and `(case, row)` is the observation key. The 1,841 rows cover 1,716 distinct UTC instants. Ninety instants recur across windows. These synthetic cases are for regression checks and reproducible comparisons. They contain no real birth records. Random train/test partitions would mix linked observations. The data use CC BY 4.0 with the supplied attribution and changes. The checking programs use the project's MIT license.

## 中文使用说明

本工具独立生成一个双配置数据集，复用原项目已锁定的 Python 依赖。先在项目根目录执行上面的构建与验收命令。构建只向全新目录写入，`--check` 在内存重建并逐字节比对。两条验收命令分别核对 Hugging Face 本地加载结果及 IANA 时区候选。生成的目录内保留原始文件和中英数据卡。压缩包及其外层校验文件单独存放。来源脚本和既有三个项目无需修改。全程无登录、联网或上传步骤。
