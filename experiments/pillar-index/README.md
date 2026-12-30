# Can the same BaZi Four Pillars fit three minutes in one year and two hours in another?

Yes. At **120° east**, fixed **UTC+08:00** and a 23:00 apparent solar day boundary, **甲辰 丁卯 戊戌 庚申** matches **4 April 2024, 15:03–15:05** and **20 March 2084, 15:08–17:07**. Times here are civil labels and both displayed endpoints count. A date or minute cannot be recovered uniquely from these four pairs.

[Try the two windows](https://prcrecluse.github.io/fatepal/pillar-index/#qingming) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/#qingming) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/#qingming) · [Data release](https://github.com/PRCrecluse/fatepal/releases/tag/pillar-index-v1.0.0) · [Python](../../huggingface/pillar-index/README.md) · [Cite](CITATION.cff)

FatePal Pillar Index 1.0.0 searches every whole minute of a fixed calendar from 1900 through 2099. Its inverse lookup joins adjacent matches under one selected policy. The [existing reverse search](../pillar-reverse/README.md) takes a bounded range, place and UTC offset or IANA zone. Use that tool for another longitude or a historical clock change.

## Which minutes are shared by both clock rules?

At a 23:00 day boundary, the civil rule gives 123 minutes for 甲辰 丁卯 戊戌 庚申. The solar rule also gives 123 minutes. Their intersection covers **112 minutes** and their union covers **134**. [Read the five rows](https://prcrecluse.github.io/fatepal/datasets/#intervals). For a case with equal duration and no overlap, [open the 14-minute example](https://prcrecluse.github.io/fatepal/pillar-index/#apart). The interface keeps the original one-clock exports and offers separate JSON and CSV files for the full comparison.

```js
import { find } from './experiments/pillar-index/index.mjs'
import { compareClocks, ranges } from './experiments/pillar-index/compare.mjs'

const match = compareClocks(find, '甲辰 丁卯 戊戌 庚申', '23')
console.log(match.totals)  // civil 123, solar 123, both 112, either 134, only 22
console.log(ranges(match, 'both'))  // 2084-03-20T15:08 up to 17:00 exclusive
```

Run the JavaScript in an ES module from the repository root. Match segments are half-open on the civil time axis. Their flags identify every matching rule. `ranges` merges adjacent segments for a chosen view. [Rebuild the counts from Parquet](../../notebooks/pillar-index/README.md) and compare every segment with this implementation.

## Take all twelve editions offline

[Download the offline lookup](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Lookup-1.0.0.zip). Extract the whole folder, open `pillar-index/index.html` and use the language menu. The app, translated walkthroughs, examples, summary and extra cases work locally. The Parquet file and tools for other locations are separate downloads. For the reader with the clock comparison and the [data guide](../../huggingface/catalog/README.md), run `node scripts/site.mjs` after the project's standard build, then `python3 experiments/pillar-index/offline.py FatePal-Pillar-Lookup-1.1.0.zip`. The output path must be new. To rebuild the earlier reader, use the [original source tag](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0).

## What changes at Qingming?

In the pinned calendar, the solar month opens at 15:02:17. At the central meridian, the equation of time still shifts the apparent solar reading. With that clock selected, the hour reaches 申 before the month changes.

| Civil input | Corrected reading | Hour pair | Month pair | Matches 甲辰 丁卯 戊戌 庚申 |
| --- | --- | --- | --- | --- |
| 15:02:00 | 14:59:07 | 己未 | 丁卯 | No |
| 15:03:00 | 15:00:07 | 庚申 | 丁卯 | Yes |
| 15:04:00 | 15:01:07 | 庚申 | 丁卯 | Yes |
| 15:05:00 | 15:02:07 | 庚申 | 丁卯 | Yes |
| 15:06:00 | 15:03:07 | 庚申 | 戊辰 | No |

Run the same query with `civil_23`. On 4 April 2024 the three matching minutes are 15:00, 15:01 and 15:02. The two windows have equal durations and no minute in common. A 14:30 or 16:30 sample sees neither window.

[Start of Spring in 2008](https://prcrecluse.github.io/fatepal/pillar-index/#lichun) gives a shorter example. At 19:14 the apparent solar result is 丁亥 癸丑 甲戌 甲戌. A minute later the first two pairs have changed to 戊子 甲寅. The original combination also returns on 20 January 2068. Even a one-minute match in one year does not settle the date.

## Query from a clean checkout

Use Node.js 20 or later. These two commands run without installation or network access from the project root. The CLI reads one UTF-8 object up to 4,096 bytes from stdin. Keep private inputs out of shell histories, examples and shared exports.

```sh
echo '{"pillars":"甲辰 丁卯 戊戌 庚申","policy":"solar_23"}' | node experiments/pillar-index/query.mjs
echo '{"at":"2024-04-04T15:05"}' | node experiments/pillar-index/query.mjs
```

```js
import { at, find } from './experiments/pillar-index/index.mjs'

const input = '甲辰 丁卯 戊戌 庚申'
const matches = find(input, 'solar_23')
console.log(matches)
// 2024-04-04T15:03 to 2024-04-04T15:06, 3 minutes
// 2084-03-20T15:08 to 2084-03-20T17:08, 120 minutes
console.log(at('2024-04-04T15:05').civil_23)  // 甲辰 戊辰 戊戌 庚申
```

- `start` is included. `stop` is **excluded** in the CLI, JavaScript, Python, CSV and Parquet. The browser shows the last included minute for reading and includes it as `last` in downloads.
- Use `YYYY-MM-DDTHH:MM` for a civil input. Every minute takes second zero. A valid query with no match yields an empty array. Invalid pairs, policies and dates throw `RangeError`. The CLI exits with 2 and does not echo an invalid request.
- `at` returns a row split whenever any of the four outputs changes. `find` returns the largest uninterrupted time windows for just one output. For example `乙亥 壬午 丁丑 乙巳` in `civil_23` fits 09:00 through 10:59 on 15 June 1995. The solar change at 09:01 splits the table but leaves the civil result intact.
- A day beginning at midnight keeps the old printed day at 23:xx. The hour stem in the pinned calculation already uses the following day. Try the [late Zi example](https://prcrecluse.github.io/fatepal/pillar-index/#zi).

## Three units that answer different questions

One shared table covers **105,190,560 civil minutes** on **73,049 dates** with **1,866,256 joint intervals**. A policy selects one column in each row. The same four pairs can occur in multiple windows. Counts across columns overlap.

| Policy | Clock used inside the calculation | Day changes | Maximal windows | Distinct outputs |
| --- | --- | --- | ---: | ---: |
| `solar_23` | Apparent solar | 23:00 | 878,976 | 515,287 |
| `solar_00` | Apparent solar | 00:00 | 952,024 | 558,202 |
| `civil_23` | Civil | 23:00 | 878,977 | 515,289 |
| `civil_00` | Civil | 00:00 | 952,025 | 558,204 |

With the 23:00 boundary, changing clocks changes at least one pair in **6,349,795** input minutes. The year changes in 2,778, the month in 17,667, the day in 527,812 and the hour in 6,333,643. Some positions change together. Counting changed rows without weighting by their length gives a different answer. [Full counts and ranges](summary.json)

## What do twelve samples per day leave out?

The [OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0) provides [twelve representative civil times a day](https://github.com/openfate-ai/bazi-engine/blob/corpus-v2.1.0/corpus/facts.mjs), starting at 00:30 and advancing two hours per sample. The two gender labels at each time have identical four pairs. This comparison uses **only** 1 January 1900 through 22 November 2026 inclusive, 120° east, UTC+08:00 without DST, `solar_23` and one shared definition of a distinct output.

| Grid on the same 46,347 dates | Civil times | Distinct four-pair strings |
| --- | ---: | ---: |
| Twelve per day | 556,164 | 402,736 |
| Every minute at second zero | 66,739,680 | 403,429 |

All **402,736** sampled strings recur in the minute index. The [693 additional strings](additional.csv) cover 26,406 whole minutes. Of these, 170 start and 522 stop at the first minute crossing a month-opening solar term. One is clipped by the shared end date. Twelve occur for only a single whole minute within these dates. Do not extrapolate this difference to other meridians or to full readings.

**What was checked?** For the 127 yearly compressed files, we verified the published file digests, the order of all 1,112,328 input IDs and a digest of three selected fields per year. The indexed results reproduce those field digests, including the corrected clock to the second. The [hash manifest](release-digests.json) retains digests and counts only. The source release also contains interpretation and cycle fields, which play no part here. Both grids use OpenFate calculation components. The extra coverage comes from the time grid. This study provides no independent physical calibration, ranking, reading-quality score or predictive validation.

### Rebuild or verify

After `npm ci --ignore-scripts` in a trusted copy of this repository, all Node checks below work offline. Run them from the project root.

```sh
node --test test/pillar-index.test.mjs
node experiments/pillar-index/study.mjs --check
node experiments/pillar-index/roundtrip.mjs
node experiments/pillar-index/generate.mjs --check
node experiments/pillar-index/verify.mjs
node experiments/pillar-index/verify.mjs --all --years=2024-2024
```

1. [Generate](generate.mjs) each of the 105,190,560 corrected readings with `@openfate/true-solar-time` 4.0.2 and check strictly increasing readings. Consecutive samples move by 59, 60 or 61 seconds. Record the first civil minute at each hour or midnight crossing and each of the 2,400 month openings from `lunar-javascript` 1.7.7. The [compact index](boundaries.json) stores 16,401 runs of repeated shifts and the term crossings. Omit `--check` on the generator only to rewrite it.
2. [Search](search.mjs) candidate solar months and the matching day in each 60-day cycle. Intersect hour and term boundaries, including the two parts of Zi hour. [Round-trip](roundtrip.mjs) every distinct key in each policy against a separate merge of consecutive rows. Each column covers the full 105,190,560 minutes.
3. [Verify](verify.mjs) the first and last included minutes of every row with four calls per probe to `@openfate/bazi-engine` 2.2.0. Add `--all` to check all minutes, including interval interiors. With no year restriction that is 420,762,240 calls. Optional `--years=YYYY-YYYY` accepts inclusive years, so an exhaustive run can be split into independent parts.
4. Compare the output of `verify.mjs` with the [reference checks](checks.json). The `endpoints` entries use 50-year blocks and `perMinute` uses five-year blocks. Each SHA-256 digest covers a sequence of five little-endian unsigned 32-bit integers per checked minute, ordered by civil input. They encode minute number, `civil_23`, `civil_00`, `solar_23` and `solar_00` in that order. This is a different stream from the [joint interval data](../../huggingface/pillar-index/FIELDS.md).
5. [Reproduce the study](study.mjs) offline using the checked yearly digests. To verify them from the original release, run `python3 experiments/pillar-index/published.py --files /path/to/annual-files`. Replace the two arguments with `--fetch` to stream 588,120,978 bytes from GitHub. The script does not retain the reading texts.

### Scope and attribution

This grid uses the chosen clock reading to look up the term in one local calendar. The [Beijing term check](../../docs/start-of-spring.md) demonstrates how a different location or term convention changes the result. Neither the time-zone history of a place nor fractions of a minute are modelled here. Do not infer personal identity, life events or an actual birth time from matches.

[Credits and source links](../../huggingface/pillar-index/attribution.txt) · [Code under MIT](../../LICENSE) · [Index and comparison data under CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 简体中文

[四柱反查](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/)固定东经 120°、UTC+08:00，无夏令时，按公历每分钟第 0 秒取样。查「甲辰 丁卯 戊戌 庚申」，按真太阳时 23 点换日，2024 年 4 月 4 日只符合 15:03、15:04、15:05。切换成钟表时间直接排盘，改为 15:00、15:01、15:02。2084 年还有另一段结果。页面显示最后符合的一分钟，代码里的 `stop` 表示第一分钟不再匹配。

在双方都有的 46,347 天里，固定每天 12 个代表时刻得到 402,736 组不同四柱，逐分得到 403,429 组。新增的 693 组中，有 692 组紧邻交节，1 组在比较期限的末尾。这里比较的是取样覆盖。相符时段不能据此认定为真实出生时间。

## 繁體中文

[四柱反查](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/)固定東經 120°、UTC+08:00，不採日光節約時間。每分鐘取第 0 秒。查「甲辰 丁卯 戊戌 庚申」，以真太陽時於 23 點換日，2024 年 4 月 4 日符合的是 15:03、15:04、15:05。改用鐘錶時間直接排盤，結果是 15:00、15:01、15:02。2084 年還有另一段時間符合。網頁列出符合的最後一分鐘，程式的 `stop` 表示第一個不符合的時間點。

在雙方都有資料的 46,347 天裡，每天取 12 個代表時刻，共有 402,736 組不同的四柱。逐分比對則有 403,429 組。多出的 693 組當中，692 組緊鄰交節，另 1 組出現在比較期末。這裡只比較取樣範圍，無法藉此確認真實出生時間。
