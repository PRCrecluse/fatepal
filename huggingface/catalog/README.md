# FatePal data guide

[Find a case across four datasets](../case-rows/README.md). The guide below numbers displayed rows from 1. The [source lookup](https://prcrecluse.github.io/fatepal/case-rows/#FPX-025-B) gives both that position and the zero-based Python offset, plus the SHA-256 of each file.

[Open the table finder](https://prcrecluse.github.io/fatepal/datasets/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/datasets/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/datasets/) · [Machine-readable catalog](../../web/datasets/catalog.json)

**What changes at a boundary?** New York has two observations for the local minute 01:30 in FPW-003. For FPX-002-A, a one-second shift moves the calculated onset from 20:08:10 to 19:08:11. The two Venus–Saturn deviations in the final example round to the same number and pass different tests. Start with the relevant calculation below. Use the unrounded values from the file.

The seven collections contain 1,990,194 rows across 15 Parquet tables. The first six account for [123,938 rows in 14 tables](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/web/datasets/catalog.json). The seventh adds 1,866,256 intervals. This total adds different kinds of records. A chart, a rule applied to a chart and a candidate second can all refer to the same input. All cases are synthetic. They can test a calculator, parser or agent. They cannot establish how often a pattern occurs in a population or whether a prediction is true.

## Choose by question

| Question | File in the extracted directory | Rows | Key within this release |
| --- | --- | ---: | --- |
| [What changes when the day begins at 23:00?](https://prcrecluse.github.io/fatepal/datasets/#pairs) | `fatepal-chart-pairs/test.parquet` | 168 | `id` |
| [Will the chart reader accept three pillars?](https://prcrecluse.github.io/fatepal/datasets/#checks) | `fatepal-four-pillars-checks/test.parquet` | 48 | `id` |
| [How many instants can one time window contain?](https://prcrecluse.github.io/fatepal/datasets/#windows) | `fatepal-birth-time-windows/windows.parquet` | 17 | `id` |
| [Which New York 01:30 does this record mean?](https://prcrecluse.github.io/fatepal/datasets/#observations) | `fatepal-birth-time-windows/observations.parquet` | 1,841 | `case + row` |
| [Why does a chart have no usable onset time?](https://prcrecluse.github.io/fatepal/datasets/#inputs) | `fatepal-rule-evidence/inputs.parquet` | 336 | `id + side` |
| [How often is the Direct Officer pattern unresolved?](https://prcrecluse.github.io/fatepal/datasets/#rules) | `fatepal-rule-evidence/rules.parquet` | 147 | `system + rule` |
| [Did the rule change when the day boundary moved?](https://prcrecluse.github.io/fatepal/datasets/#evaluations) | `fatepal-rule-evidence/evaluations.parquet` | 49,392 | `id + side + system + rule` |
| [Why do two searches give 41 matches in a 21-minute window?](https://prcrecluse.github.io/fatepal/datasets/#pillar_reverse) | `fatepal-chart-studies/pillar_reverse.parquet` | 73 | `id` |
| [Can a palace without major stars still have a transformation?](https://prcrecluse.github.io/fatepal/datasets/#ziwei_borrowing) | `fatepal-chart-studies/ziwei_borrowing.parquet` | 1,500 | `chart_id + palace_index` |
| [Why is Saturn in house 7 in one system and house 6 in the other?](https://prcrecluse.github.io/fatepal/datasets/#house_placements) | `fatepal-chart-studies/house_placements.parquet` | 2,880 | `chart_id + body` |
| [Can a year label select the wrong ten-year cycle?](https://prcrecluse.github.io/fatepal/datasets/#endpoints) | `fatepal-timing/endpoints.parquet` | 336 | `endpoint_id` |
| [Can one second move the nominal onset back almost an hour?](https://prcrecluse.github.io/fatepal/datasets/#birth_seconds) | `fatepal-timing/birth_seconds.parquet` | 20,160 | `endpoint_id + second` |
| [Does the same star carry the same transformation in every layer?](https://prcrecluse.github.io/fatepal/datasets/#ziwei_layers) | `fatepal-timing/ziwei_layers.parquet` | 6,720 | `endpoint_id + layer + mark` |
| [Which side of the 6° limit is Venus on?](https://prcrecluse.github.io/fatepal/datasets/#transit_aspects) | `fatepal-timing/transit_aspects.parquet` | 40,320 | `endpoint_id + transit + natal` |
| [Which minutes match both clocks?](https://prcrecluse.github.io/fatepal/datasets/#intervals) | `fatepal-pillar-index/intervals.parquet` | 1,866,256 | `start` |

The key columns in each row of this index are unique **together** within that table. The example form and URLs use human-readable, one-based row numbers. In the catalog, `samples[].index` is the corresponding zero-based Python index. The same `row` field inside an observation belongs to its source window and can differ from its file position. Use identifiers to join tables. Recheck the hash before using any position.

- `Chart Pairs` and `Four Pillars Checks` share a download. Each folder has a different `test.parquet`. Use the folder and the file together. For local loading, the guide passes just that one Parquet file to the `test` split.
- `Rule Evidence` records the side in lower case. To find a timing endpoint, concatenate `id`, a hyphen and the upper-case side. Check `system` as well as `rule` when counting decisions. A change recorded for a and b is one change per pair and rule.
- In `Chart Studies` the palace and house tables deduplicate equivalent inputs independently. Expand each list of `aliases` first. A representative `chart_id` alone can omit a valid chart. The reverse-lookup table uses search targets and its own request IDs.
- `Birth Time Windows` uses FPW identifiers. Occurrences in a repeated local hour have different offsets. The two observations can have the same clock label. A skipped label has no instant.
- `FatePal Timing` uses 336 endpoint IDs. The only table that varies the birth second is `birth_seconds`. The common target for the other timing comparisons is 9 August 2025 at 12:00 UTC+08:00. See the [units, calculation settings and limitations](../timing/FIELDS.md).
- `FatePal Pillar Index` uses fixed UTC+08:00 at 120° E. Count `minutes` in [the five source rows](https://prcrecluse.github.io/fatepal/datasets/overlap.json) for 甲辰 丁卯 戊戌 庚申, using a 23:00 day boundary. Each clock yields 123 minutes and 112 of them overlap. [Reproduce both day rules](../../notebooks/pillar-index/README.md).

## Check a single row

1. Choose a question, then download and verify the corresponding ZIP. Extract the selected folder and open a shell in the directory with the Parquet file.
2. In a Python environment with [the tested dependencies](../requirements.txt), copy the example from the page. It checks the file digest, loads the local table with Hugging Face Datasets and prints each row number and selected fields. No Hub credentials are needed.
3. To cite the result, keep the dataset name, version or release tag, configuration, row key, file and checksum. Include the clock, zone, coordinates and rule settings when they affect the result. Keep the archive's attribution and license notices with any permitted copies.

The guide has HTML and Markdown editions in English, Simplified Chinese, Traditional Chinese, Japanese, Korean, Vietnamese, Indonesian, German, Brazilian Portuguese, Spanish, French and Italian. The original column names, row values and code are preserved. A link marked EN opens a tool in English. Filtering uses the fields and example rows on the page. To search other records, use the downloaded data or the [timing explorer](https://prcrecluse.github.io/fatepal/timing-data/).

## Rebuild the catalog

Save the following six release ZIPs, without renaming them, in an `archives` directory. The script reads only files with the recorded archive digests. It neither uploads data nor executes archive contents.

- [FatePal-HuggingFace.zip](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)
- [FatePal-Birth-Time-Windows.zip](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Birth-Time-Windows.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)
- [FatePal-Rule-Evidence.zip](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)
- [FatePal-Chart-Studies.zip](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/SHA256SUMS)
- [FatePal-Timing.zip](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/SHA256SUMS)
- [FatePal-Pillar-Index-1.0.0.zip](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/SHA256SUMS)

From the repository root, use Python 3.12 with [PyArrow](../requirements.txt) and Node.js 20 or newer. The first command checks the release ZIPs, verifies every lookup key and reconstructs 27 example rows (22 original and five calendar intervals). Pass `--write` only when deliberately regenerating the shared index.

```sh
python3 -IB huggingface/catalog/derive.py --archives archives
node --test test/datasets.test.mjs test/timing-data.test.mjs test/clock-comparison.test.mjs
npm run build
node scripts/site.mjs
```

The catalog includes table columns, a representative selection of values, licenses, checksums, byte sizes, archive URLs and field guides. It omits all unselected rows. The ZIP for the two original datasets also contains the static Chart Lab Space. Use the GitHub download URLs as archive links. The example code reads a local file.

## 简体中文

7 套数据共 15 张表，合计 1,990,194 行。[钟表时间和真太阳时的比对示例](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#intervals)用原表的 5 行数据还原 134 个不同的分钟。查询结果中的两种计时都以钟表时间标示。

[按问题查表](https://prcrecluse.github.io/fatepal/zh-cn/datasets/)时，先看一行代表一次计算、一个时刻，还是对一条规则的判断。页面按文件从第 1 行计数，Python 的索引从 0 开始。格局表的 `side` 要转成大写，才可拼成起运记录的编号。关联紫微宫位和西占落宫资料时，先逐项展开 `aliases`。请保留来源、版本、排盘条件和许可说明。

## 繁體中文

7 個資料集共 15 張表，合計 1,990,194 筆資料。[兩種計時方式的比對範例](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#intervals)用 5 筆資料找出 134 個不重複的整分。兩種計時方式的結果都以鐘錶時間標示。

[依問題查表](https://prcrecluse.github.io/fatepal/zh-tw/datasets/)時，請先確認每筆資料代表一次計算、一個時刻，還是一條規則的判定。網頁列號從 1 開始，Python 的索引從 0 開始。格局資料的 `side` 要先轉成大寫，才能組成起運紀錄的編號。比對紫微宮位和西洋占星落宮資料時，請先逐項展開 `aliases`。引用時請保留出處、版本、排盤設定與授權資訊。

## Attribution

FatePal contributors, with chart calculations and adapted material from OpenFate Engineering and the credited projects in the [project notice](../../NOTICE.md). Data examples follow the individual archive licenses. Four Pillars Checks uses MIT. The other six dataset cards specify CC BY 4.0. Code in this directory is MIT.
