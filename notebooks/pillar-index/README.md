# Do equal BaZi search durations mean the same birth minutes?

Two searches for **辛酉 己亥 乙亥 己卯** both find 14 minutes on 8 November 1921. The apparent solar rule matches **06:30 through 06:43**, and the civil rule matches **06:46 through 06:59**. The two sets have **zero** minutes in common. Both are displayed in fixed UTC+08:00 at 120° E, with a 23:00 day change.

[Compare the windows](https://prcrecluse.github.io/fatepal/pillar-index/#apart) · [Executed notebook in English and Chinese](FatePal-Clock-Overlap.ipynb) · [Rebuilt counts](counts.json) · [Source Parquet](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/intervals.parquet)

## Which minutes should I count once?

Search for the printed four pairs on two clocks without changing the day rule. Count each matching civil minute once in the combined result. **甲辰 丁卯 戊戌 庚申** is a worked example with [five records](https://prcrecluse.github.io/fatepal/datasets/#intervals). The displayed endpoints in this table are inclusive. Each Parquet `stop` is exclusive.

| Civil date | Civil rule | Apparent solar rule | Both | At least one | Only one |
| --- | --- | --- | ---: | ---: | ---: |
| 4 Apr 2024 | 15:00–15:02 | 15:03–15:05 | 0 | 6 | 6 |
| 20 Mar 2084 | 15:00–16:59 | 15:08–17:07 | 112 | 128 | 16 |
| Minutes | 123 | 123 | 112 | 134 | 22 |

The two searches agree for 112 minutes on the second date. Combining them gives 123 + 123 − 112 = 134 minutes. Dropping the common minutes leaves 22. The five source rows are 1,159,606–1,159,607 and 1,719,053–1,719,055, counting from one. The earlier 14-minute example uses rows 203,940 and 203,942.

## How often are all the minutes identical?

The [FatePal Pillar Index 1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/pillar-index-v1.0.0) contains **1,866,256 intervals** covering **105,190,560 whole civil minutes**. Each sample is taken at second zero, from 1 January 1900 inclusive to 1 January 2100 exclusive, with a fixed UTC offset of +08:00, no daylight saving and longitude 120° east. Each column below is a separate search universe. A string can occur in both columns.

| What is counted | Day changes at 23:00 | Day changes at 00:00 |
| --- | ---: | ---: |
| Distinct Four Pillars strings found with at least one clock | 515,289 | 558,204 |
| Found with the civil clock alone | 2 | 2 |
| Found with the apparent solar clock alone | 0 | 0 |
| Found with both clocks | 515,287 | 558,202 |
| Of those, no common minute | 53 | 59 |
| Of those found with both clocks, different duration | 18,017 | 18,036 |
| Equal duration | 497,270 | 540,166 |
| Equal duration with different minute sets | 490,737 | 533,076 |
| Identical minute sets | **6,533** | **7,090** |
| Civil minutes with the same printed pillars on both clocks | 98,840,765 | 98,313,111 |

**Why do the last two rows look so different?** A single minute can have the same printed pillars on both clocks even when a different minute with those pillars matches only one. The final row counts single timestamps. The row above it requires every timestamp in a reverse search to match. The 53 and 59 disjoint cases can have equal or unequal durations. They overlap those categories.

Treat the results as properties of this synthetic calendar. A new longitude, time zone, sample precision, date range or day convention calls for a new calculation. The results cannot identify a unique birth instant or measure the validity of a forecast.

## Reproduce from a local file

Use a Python 3.12 environment with PyArrow 27.0.0. For optional Datasets support use the [tested Python dependencies](../../huggingface/requirements.txt). Download [intervals.parquet](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/intervals.parquet) to the repository root, then run the first command. The second also checks the seven columns with Hugging Face Datasets 5.2.0 and compares **every labeled segment** against the JavaScript reader using Node.js 20 or newer.

```sh
python3 -IB notebooks/pillar-index/check.py intervals.parquet
python3 -IB notebooks/pillar-index/check.py intervals.parquet --datasets --compare
```

The original [FatePal-Pillar-Index-1.0.0.zip](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip) also works as the input. To inspect the notebook manually, open it in Jupyter and set `DATA_FILE` to a local path or place the file in the notebook's working directory. Only the original ZIP or Parquet bytes are accepted. The replay command verifies the saved notebook digest before executing any cell. No Hub credentials are required.

- Parquet SHA-256 `2355fde83d117c7036f718edc829cb9b79eb5b4fd15719c90bb5595c017f48e2`
- ZIP SHA-256 `2491052e252f5969feaa967e8392eb84410fab93c05b075841f6093d49490467`

## How do the two implementations differ?

The notebook weights each source row by `minutes`, counts the shared part once and groups by the printed four pairs. The [browser code](../../experiments/pillar-index/compare.mjs) independently searches two ordered sets of windows. It sweeps their endpoints in civil time, preserving which clock matched each segment.

The optional [cross-check](cross-check.mjs) reads expected ranges from [a Python pass](check.py) over the verified Parquet table. For each signature, it merges adjacent rows while the two membership flags stay constant. It compares every start, exclusive stop, width and membership flag, reconstructs the original single-clock windows and checks the five totals. There are 2,566,940 labeled segments for 23:00 and 2,780,252 for 00:00. Both methods use the same underlying calendar assumptions. Agreement verifies implementation consistency.

## 同样的分钟数，为什么会查到不同的时刻？

[按两种计时反查四柱](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/#apart)时，先把两份结果对齐到同一条钟表时间轴。以 1921 年 11 月 8 日为例，两段各有 14 分钟，中间的 06:44 和 06:45 都没有命中。按 23 点换日，497,270 组四柱的总分钟数相同，只有 6,533 组连每个具体时刻也相同。固定东经 120°、UTC+08:00，1900–2099 年，每分钟只取第 0 秒。

[核对第二个例子的 5 行原表](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#intervals)。同一分钟两种都命中，合并时只记一次。钟表时间与真太阳时各有 123 分钟，共同部分有 112 分钟，合并后是 134 分钟，只符合一种的有 22 分钟。网页显示最后一个命中的整分。Parquet 和下载文件中的 `stop` 是第一个不计入的整分。

## 分鐘數相同，實際時刻也會相同嗎？

[比較兩種計時方式](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/#apart)。同一組四柱各查到 14 分鐘，實際時刻卻完全錯開。固定東經 120°、UTC+08:00，以 23 點換日，1900–2099 年每分鐘取第 0 秒。共有 497,270 組四柱在兩種計時方式下的總分鐘數相同，其中 6,533 組連每個時刻都相同。

[查看另一組四柱對應的 5 筆資料](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#intervals)。兩邊各有 123 分鐘，重疊的 112 分鐘只算一次，合計 134 分鐘。網頁列出最後一個符合的整分，資料檔的 `stop` 則是下一個不計入的整分。

## Reuse and attribution

FatePal contributors, *Clock overlap for the FatePal Pillar Index*, 2026. Derived by grouping the [Pillar Index 1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/pillar-index-v1.0.0) intervals, comparing two clocks and counting intersections. Data and explanatory text under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Code under [MIT](../../LICENSE). Retain [the full credits](../../huggingface/pillar-index/attribution.txt) including OpenFate Engineering, OpenFate and lunar-javascript by 6tail and contributors, and describe modifications.
