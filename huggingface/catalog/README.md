# FatePal data guide

[Find a case across four datasets](../case-rows/README.md). The guide below numbers displayed rows from 1. The [source lookup](https://prcrecluse.github.io/fatepal/case-rows/#FPX-025-B) gives both that position and the zero-based Python offset, plus the SHA-256 of each file.

[Open the table finder](https://prcrecluse.github.io/fatepal/datasets/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/datasets/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/datasets/) · [Machine-readable catalog](../../web/datasets/catalog.json)

**What changes at a boundary?** New York has two observations for the local minute 01:30 in FPW-003. For FPX-002-A, a one-second shift moves the calculated onset from 20:08:10 to 19:08:11. The two Venus–Saturn deviations in the transit example round to the same number and pass different tests. Start with the relevant calculation below. Use the unrounded values from the file.

The ten collections contain 2,008,589 rows across 31 Parquet tables. The first six account for [123,938 rows in 14 tables](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/web/datasets/catalog.json). The seventh adds 1,866,256 intervals. The [previous snapshot](../case-rows/catalog.json) contains exactly those 15 tables. The current guide adds 18,395 rows in 16 tables. This total adds different kinds of records. A chart, a rule applied to a chart and a candidate second can all refer to the same input. All cases are synthetic. They can test a calculator, parser or agent. They cannot establish how often a pattern occurs in a population or whether a prediction is true.

[Download all ten datasets and the offline Space](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS) · [Releases and provenance](https://github.com/PRCrecluse/fatepal/releases/tag/dataset-guide-v1.0.0) · [Trace all 4,032 source calls](https://prcrecluse.github.io/fatepal/datasets/case-traces.json)

## Can an hour pillar exclude a Zi Wei placement?

For Life at 丑 and Body at 卯 there are two candidates. A proposed hour pillar of 壬子 leaves both if the charts use different hour conventions. If they share one convention, neither fits. [Change the assumption](https://prcrecluse.github.io/fatepal/datasets/#mcp_checks) or [trace the request across eleven tables](https://prcrecluse.github.io/fatepal/datasets/#trace=FPX-025-A-2-swap-shared).

- [Chart Pairs and hour checks](HOURS.md) covers two clock readings, 1,728 branch probes, 336 sides and 858 distinct argument objects. [Score a local tool](../../experiments/hour-policy/README.md) without an API key.
- [MCP Clock Settings](CLOCKS.md) separates the observed defaults of two programs from the results with matched inputs.
- [Repeated Birth Times](REPEATED.md) compares two readings of the same local minute and preserves a month-pillar discrepancy.
- [Zi Wei Palaces](PALACES.md) checks whether the visible clues identify a single placement. The [cross-table trace](TRACE.md) follows any one of 336 chart sides through the applicable records.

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
| [Can another hour fit the same Life and Body positions?](https://prcrecluse.github.io/fatepal/datasets/#hours) | `fatepal-chart-pairs/hours.parquet` | 1,728 | `id` |
| [What happens if I swap the hour pillars between the two charts?](https://prcrecluse.github.io/fatepal/datasets/#side_checks) | `fatepal-chart-pairs/side_checks.parquet` | 336 | `id` |
| [When may an hour pillar rule out a Zi Wei placement?](https://prcrecluse.github.io/fatepal/datasets/#mcp_checks) | `fatepal-chart-pairs/mcp_checks.parquet` | 858 | `id` |
| [Do BaZi and Zi Wei always use the same second?](https://prcrecluse.github.io/fatepal/datasets/#clock_settings) | `fatepal-mcp-clock-settings/settings.parquet` | 1,236 | `input_id`, `profile` |
| [How do I find the settings for one side of a pair?](https://prcrecluse.github.io/fatepal/datasets/#clock_references) | `fatepal-mcp-clock-settings/references.parquet` | 371 | `case` |
| [Does a repeated hour change all three charts?](https://prcrecluse.github.io/fatepal/datasets/#repeat_comparisons) | `fatepal-repeated-birth-times/comparisons.parquet` | 2,640 | `id`, `time`, `profile` |
| [Which local minutes occur twice when clocks go back?](https://prcrecluse.github.io/fatepal/datasets/#repeat_windows) | `fatepal-repeated-birth-times/windows.parquet` | 24 | `id` |
| [Which 01:00 did the chart use?](https://prcrecluse.github.io/fatepal/datasets/#repeat_readings) | `fatepal-repeated-birth-times/readings.parquet` | 5,280 | `id`, `time`, `profile`, `side` |
| [Why does the rising sign change if the clock reads the same time?](https://prcrecluse.github.io/fatepal/datasets/#repeat_reference) | `fatepal-repeated-birth-times/reference.parquet` | 2,640 | `id`, `time`, `side` |
| [Where is Wen Chang for a given month and hour?](https://prcrecluse.github.io/fatepal/datasets/#placements) | `fatepal-ziwei-palaces/placements.parquet` | 144 | `id` |
| [Can Life and Body identify the hour?](https://prcrecluse.github.io/fatepal/datasets/#life_body) | `fatepal-ziwei-palaces/life_body.parquet` | 144 | `life`, `body` |
| [Which placement survives a Wen Chang clue?](https://prcrecluse.github.io/fatepal/datasets/#triplets) | `fatepal-ziwei-palaces/triplets.parquet` | 1,728 | `life`, `body`, `wenchang` |
| [Which two chart fields can distinguish all 144 placements?](https://prcrecluse.github.io/fatepal/datasets/#observation_pairs) | `fatepal-ziwei-palaces/observation_pairs.parquet` | 325 | `a`, `b` |
| [When are all three clues necessary?](https://prcrecluse.github.io/fatepal/datasets/#minimal_triples) | `fatepal-ziwei-palaces/minimal_triples.parquet` | 5 | `a`, `b`, `c` |
| [Can the placement month change while the hour stays the same?](https://prcrecluse.github.io/fatepal/datasets/#palace_reference) | `fatepal-ziwei-palaces/reference.parquet` | 768 | `sample` |
| [Which changes move Wen Chang?](https://prcrecluse.github.io/fatepal/datasets/#palace_charts) | `fatepal-ziwei-palaces/chart_pairs.parquet` | 168 | `case` |

The key columns in each row of this index are unique **together** within that table. The example form and URLs use human-readable, one-based row numbers. In the catalog, `samples[].index` is the corresponding zero-based Python index. The same `row` field inside an observation belongs to its source window and can differ from its file position. Use identifiers to join tables. Recheck the hash before using any position.

- The original `Chart Pairs` and `Four Pillars Checks` share a download. The ten-dataset ZIP preserves both tables byte for byte. Each folder has a different `test.parquet`. Use the folder and the file together. For local loading, the guide passes just that one Parquet file to the `test` split.
- `Rule Evidence` records the side in lower case. To find a timing endpoint, concatenate `id`, a hyphen and the upper-case side. Check `system` as well as `rule` when counting decisions. A change recorded for a and b is one change per pair and rule.
- In `Chart Studies` the palace and house tables deduplicate equivalent inputs independently. Expand each list of `aliases` first. A representative `chart_id` alone can omit a valid chart. The reverse-lookup table uses search targets and its own request IDs.
- `Birth Time Windows` uses FPW identifiers. Occurrences in a repeated local hour have different offsets. The two observations can have the same clock label. A skipped label has no instant.
- `FatePal Timing` uses 336 endpoint IDs. The only table that varies the birth second is `birth_seconds`. The common target for the other timing comparisons is 9 August 2025 at 12:00 UTC+08:00. See the [units, calculation settings and limitations](../timing/FIELDS.md).
- `FatePal Pillar Index` uses fixed UTC+08:00 at 120° E. Count `minutes` in [the five source rows](https://prcrecluse.github.io/fatepal/datasets/overlap.json) for 甲辰 丁卯 戊戌 庚申, using a 23:00 day boundary. Each clock yields 123 minutes and 112 of them overlap. [Reproduce both day rules](../../notebooks/pillar-index/README.md).

## Explore the combined archive

To use the guide offline, extract the full ZIP and open `fatepal-chart-lab/index.html`. Choose data to see the 31 worked examples in English, Simplified Chinese or Traditional Chinese. The [twelve-language guide](https://prcrecluse.github.io/fatepal/datasets/) includes selected records, Python examples and a cross-table reader. The offline app and the twelve-language reader have different controls.

The [machine-readable catalog](../../web/datasets/catalog.json) uses a distinct page key such as `repeat_reference` or `palace_reference`. The corresponding configuration name is `reference` in both dataset directories. Resolve the directory with `datasets[table.collection].folder`, then append `table.file`. The ZIP and its source tables can be used locally without a Hub account.

## Check a single row

1. Choose a question, then download and verify the corresponding ZIP. Extract the selected folder and open a shell in the directory with the Parquet file.
2. In a Python environment with [the tested dependencies](../requirements.txt), copy the example from the page. It checks the file digest, loads the local table with Hugging Face Datasets and prints each row number and selected fields. No Hub credentials are needed.
3. To cite the result, keep the dataset name, version or release tag, configuration, row key, file and checksum. Include the clock, zone, coordinates and rule settings when they affect the result. Keep the archive's attribution and license notices with any permitted copies.

The guide has HTML and Markdown editions in English, Simplified Chinese, Traditional Chinese, Japanese, Korean, Vietnamese, Indonesian, German, Brazilian Portuguese, Spanish, French and Italian. The original column names, row values and code are preserved. A link marked EN opens a tool in English. Filtering uses the fields and example rows on the page. To search other records, use the downloaded data or the [timing explorer](https://prcrecluse.github.io/fatepal/timing-data/).

## Rebuild the catalog

Save the following seven release ZIPs, without renaming them, in an `archives` directory. The script reads only files with the recorded archive digests. It neither uploads data nor executes archive contents.

- [FatePal-HuggingFace.zip](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)
- [FatePal-Birth-Time-Windows.zip](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Birth-Time-Windows.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)
- [FatePal-Rule-Evidence.zip](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)
- [FatePal-Chart-Studies.zip](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/SHA256SUMS)
- [FatePal-Timing.zip](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/SHA256SUMS)
- [FatePal-Pillar-Index-1.0.0.zip](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/SHA256SUMS)
- [FatePal-HuggingFace-10-Datasets-and-Space.zip](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

From the repository root, use Python 3.12 with [PyArrow](../requirements.txt) and Node.js 20 or newer. The first command checks the release ZIPs, verifies every lookup key and reconstructs 63 example rows (22 original, five calendar intervals and 36 further examples). Pass `--write` only when deliberately regenerating the shared index.

```sh
python3 -IB huggingface/catalog/derive.py --archives archives
python3 -IB huggingface/catalog/case_trace.py --archive archives/FatePal-HuggingFace-10-Datasets-and-Space.zip --summary
python3 -IB experiments/hour-policy/derive.py
node scripts/dataset-readmes.mjs
node --test test/case-traces.test.mjs test/datasets.test.mjs test/timing-data.test.mjs test/clock-comparison.test.mjs
npm run build
node scripts/site.mjs
```

The catalog includes table columns, a representative selection of values, licenses, checksums, byte sizes, archive URLs and field guides. It omits all unselected rows. The ZIP for the two original datasets also contains the static Chart Lab Space. Use the GitHub download URLs as archive links. The example code reads a local file.

## 简体中文

10 套数据共 31 张表，合计 2,008,589 行。[钟表时间和真太阳时的比对示例](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#intervals)用原表的 5 行数据还原 134 个不同的分钟。查询结果中的两种计时都以钟表时间标示。

[核对壬子时](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#mcp_checks)。命宫在丑、身宫在卯，要先确认时辰分界，才能用时支排除候选。可从[原盘与时柱](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#trace=FPX-025-A-2-swap-shared)查到工具请求和对应行号。4,032 次调用中有 858 组不同参数。

[按问题查表](https://prcrecluse.github.io/fatepal/zh-cn/datasets/)时，先看一行代表一次计算、一个时刻，还是对一条规则的判断。页面按文件从第 1 行计数，Python 的索引从 0 开始。格局表的 `side` 要转成大写，才可拼成起运记录的编号。关联紫微宫位和西占落宫资料时，先逐项展开 `aliases`。请保留来源、版本、排盘条件和许可说明。

## 繁體中文

10 組資料集共 31 張表，合計 2,008,589 筆資料。[兩種計時方式的比對範例](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#intervals)用 5 筆資料找出 134 個不重複的整分。兩種計時方式的結果都以鐘錶時間標示。

[核對壬子時](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#mcp_checks)。命宮在丑、身宮在卯，得先確認時辰分界，才能依時支排除候選。從[原始命盤與時柱](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#trace=FPX-025-A-2-swap-shared)可查到工具請求與對應列號。4,032 次呼叫中有 858 組不同參數。

[依問題查表](https://prcrecluse.github.io/fatepal/zh-tw/datasets/)時，請先確認每筆資料代表一次計算、一個時刻，還是一條規則的判定。網頁列號從 1 開始，Python 的索引從 0 開始。格局資料的 `side` 要先轉成大寫，才能組成起運紀錄的編號。比對紫微宮位和西洋占星落宮資料時，請先逐項展開 `aliases`。引用時請保留出處、版本、排盤設定與授權資訊。

## Attribution

FatePal contributors, with chart calculations and adapted material from OpenFate Engineering and the credited projects in the [project notice](../../NOTICE.md). Data examples follow the individual archive licenses. Four Pillars Checks and Zi Wei Palaces use MIT. The other eight dataset cards specify CC BY 4.0. See [specific notices and attribution](NOTICE.md). Code in this directory is MIT.
