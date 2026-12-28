# Build the Chart Studies dataset

[English, 简中 and 繁中 examples](card.md.in) · [Fields and keys](FIELDS.md) · [Source checksums](inputs.json) · [Credits](attribution.txt)

This exporter packages three regression tasks from the public [studies-v1.0.0 sources](https://github.com/PRCrecluse/fatepal/tree/b8580eaa779272a4f7c72bfa2cb2d83906bee807). It recalculates each result with the original engines. It reads synthetic examples only. The build needs a trusted local checkout and installed dependencies. It has no upload or login step.

| `test` configuration | Rows | Regression to catch |
| --- | ---: | --- |
| `pillar_reverse` | 73 | Collapsing repeated wall times, counting gaps as misses or treating an invalid request as a completed search. |
| `ziwei_borrowing` | 1,500 | Copying another palace's transformation when a chapter borrows principal star names. |
| `house_placements` | 2,880 | Dropping a location from the key, comparing rounded longitudes or moving both first cusps together. |

## Build and test locally

Use Python 3.10+ and the versions in [requirements.txt](../requirements.txt). Building needs PyArrow. Integration testing also uses `datasets` and `huggingface-hub` in offline mode. Use Node.js 26+ for the permission-restricted builder and tests. The source tree needs the runtime dependencies pinned by `package-lock.json`. The reference run used Node.js 26.13.1, ICU 78.3, tzdb 2026e and PyArrow 27.0.0.

From the repository root, point `SOURCE` at an unpacked checkout of `studies-v1.0.0` with dependencies installed. Use `SOURCE="$PWD"` if the current checkout matches the pins. All paths below are local. The first build expects a new destination.

```sh
SOURCE="$PWD"
OUT=dist/studies-hub
python3 -B huggingface/studies/build.py --root "$SOURCE" --output "$OUT"
python3 -B huggingface/studies/build.py --root "$SOURCE" --output "$OUT" --check
python3 -B huggingface/studies/test.py --root "$SOURCE" --output "$OUT" --all-cli
```

The output contains `fatepal-chart-studies/` and `FatePal-Chart-Studies.zip`. The ZIP holds the same files under one directory. `--check` builds again in a temporary directory and compares every packaged byte, including the ZIP. The integration test loads each table through the card's metadata, checks the three summaries for numeric agreement, runs negative controls and replays selected original commands. `--all-cli` expands the search check from 7 to 73 requests. Both modes also replay 3 palace examples and 3 house examples.

With only the exported folder and Python's standard library, run the following command from inside that folder.

```sh
python3 verify.py
```

The verifier checks the file digests, segment arithmetic and probes, all palace source pointers, local transformations and rule IDs, both sets of house formulas, the published solar and lunar reference values and both forms of weighting. `--source "$SOURCE"` also checks the pinned source inputs and compares every FPW occurrence, FPX house pair and reference field used here. `--parquet` adds a complete PyArrow comparison against the JSONL mirrors. The standard-library checks do not run an ephemeris or compute the Chinese calendars independently.

## Packaging interface

`build.py` exposes `collect(owner=None, root=None)`. Import the module by its file path to avoid a name collision with the parent builder. Merge the returned `{repository_name: {filename: bytes}}` group with the other local packages. The repository name is `fatepal-chart-studies`. The public namespace is optional. The default card leaves `YOUR_NAMESPACE` in the identifier. Pass the same `--owner` on build and check to substitute a public namespace. Only `README.md` and `SHA256SUMS` depend on that value.

The source lock covers 43 direct files and the build checks installed runtime versions. `provenance.json` records the source revision, generator hashes, run-time versions and row counts. A different time-zone database or floating-point implementation may affect a calculation. Parquet output and runtime metadata may also differ across versions. Review a mismatch before updating any pins. Data and adapted explanations are CC BY 4.0. The generator, tests and verifier use the repository MIT license.

## 简体中文

本目录只读取已公开的合成样本，在本地用原算法重算。反查表区分回拨、跳时、真太阳时修正、无匹配、数据不完整及无效输入。紫微表保留空宫、借星出处及本宫四化。西占表对比整宫与等宫，保留未按显示精度截断的黄经与宫头距离。三张表各自去重，查询同一个端点时请在 `aliases` 中找原编号。

请将 `SOURCE` 指向已安装锁定依赖的原版源码，按上方命令在新目录构建、逐字节复核和测试。`--all-cli` 用原命令重放全部反查请求。取得数据包后，在解压目录运行 `python3 verify.py` 即可用标准库检查。加 `--source` 可核对原始记录，加 `--parquet` 可用 PyArrow 逐字段核对。校验未独立重算历法和星历。样本偏向边界条件，仅供软件回归测试。

## 繁體中文

本目錄只讀取已公開的模擬資料，在本機以原演算法重算。反查表區分時鐘撥回、跳時、真太陽時校正、查無結果、資料不完整及無效輸入。紫微表保留空宮、借星出處及本宮四化。西洋占星表比較整宮制與等宮制，保留尚未四捨五入的黃經與宮頭距離。三張表各自去除重複資料。查詢同一端點時請在 `aliases` 找到原始編號。

請將 `SOURCE` 指向已安裝指定版本相依套件的本機原始碼，依上方指令在新目錄建置、逐位元組比對並測試。`--all-cli` 會用原指令重新執行所有反查請求。取得資料包後，在解壓縮目錄執行 `python3 verify.py` 即可用標準函式庫檢查。加上 `--source` 可比對原始紀錄，加上 `--parquet` 可用 PyArrow 逐欄核對。驗證程式沒有獨立重算曆法和星曆。案例著重邊界條件，僅供軟體迴歸測試。
