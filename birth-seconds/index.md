# BaZi by the second · FatePal

See when a single second changes the Four Pillars or the start of a ten-year cycle. Explore a recorded minute or enter the exact time.

[English](https://prcrecluse.github.io/fatepal/birth-seconds/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/birth-seconds/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/birth-seconds/)

These synthetic comparisons describe one chart convention. They cannot recover a birth second or predict events. No upload or saved history on this page. Files you save include your inputs.

## Synthetic minute · 1995-06-15 09:37 UTC+08

60 seconds · 1 pillar set · 3 runs · 60 nominal starts. The right column is selected.

| Field | 09:37:00 | 09:37:01 |
| --- | --- | --- |
| Birth clock | 1995-06-15 09:37:00 | 1995-06-15 09:37:01 |
| Birth in UTC | 1995-06-15 01:37:00Z | 1995-06-15 01:37:01Z |
| Occurrence | Fixed offset only | Fixed offset only |
| Clock for pillars | 1995-06-15 09:37:00 | 1995-06-15 09:37:01 |
| Four Pillars | 乙亥 壬午 丁丑 乙巳 | 乙亥 壬午 丁丑 乙巳 |
| First cycle | Forward · 癸未 | Forward · 癸未 |
| Selected jie · UTC | 小暑 · 1995-07-07 14:01:00Z | 小暑 · 1995-07-07 14:01:00Z |
| Interval (s) | 1945440 | 1945439 |
| Remainder (s) | 0 | 29 |
| Symbolic y / mo / d / h | 7 / 6 / 2 / 0 | 7 / 6 / 1 / 23 |
| Nominal local onset | 2002-12-17 09:37:00 | 2002-12-17 08:37:01 |
| Start year / age label | 2002 / 7 | 2002 / 7 |
| V2 status | CALCULATED | CALCULATED |

## Where the result changes

| Sec | Four Pillars | Symbolic y / mo / d / h | Onset at first second |
| --- | --- | --- | --- |
| 00 | 乙亥 壬午 丁丑 乙巳 | 7 / 6 / 2 / 0 | 2002-12-17 09:37:00 |
| 01–30 | 乙亥 壬午 丁丑 乙巳 | 7 / 6 / 1 / 23 | 2002-12-17 08:37:01 |
| 31–59 | 乙亥 壬午 丁丑 乙巳 | 7 / 6 / 1 / 22 | 2002-12-17 07:37:31 |

Use a Gregorian birth date in 1901–2098. HH:mm examines every whole second. HH:mm:ss follows the recorded second. The original chart tool uses :00. The interval uses the previous jie inclusively for reverse cycles and the next jie exclusively for forward cycles. Three days convert to a year, six hours to a month, twelve minutes to a day and thirty seconds to an hour. Remainders stay on the receipt. The engine adds years, months, days and hours in that order, clamping invalid days at month ends. The start is a nominal calendar label, without a future UTC offset.

The pinned solar correction starts at :00 for this whole minute. Its displayed seconds come from the correction. V2 still uses each civil second.

## Six ways to test a boundary

### Why does a later birth give an earlier start?

Take 1995-06-15 at UTC+08, 120°E, 30°N, female, civil clock and a 23:00 day boundary. At 09:37:00 the interval to 小暑 is 1,945,440 seconds. At :01 it is 1,945,439. One fewer symbolic hour plus a second on the birth clock moves the nominal start from 2002-12-17 09:37:00 to 08:37:01. The pillars stay fixed.

[09:37 · The rounding step](https://prcrecluse.github.io/fatepal/birth-seconds/#hour) · [09:37:01 · Known second](https://prcrecluse.github.io/fatepal/birth-seconds/#exact)

`node examples/bazi-second.mjs en second`

### Does Li Chun move the pillars at :07?

In FPW-010 the civil clock reaches 立春 at 2024-02-04 16:27:07 UTC+08. 癸卯 乙丑 changes to 甲辰 丙寅. This case turns from forward to reverse and the interval is zero. With solar correction, all 60 pillar clocks read 16:13:08. Starting at :07, 53 V2 receipts report PILLAR_TERM_BOUNDARY_MISMATCH.

[Li Chun · Civil time](https://prcrecluse.github.io/fatepal/birth-seconds/#spring) · [Li Chun · Solar correction](https://prcrecluse.github.io/fatepal/birth-seconds/#solar-clock)

`node examples/bazi-second.mjs en spring`

### Can two adjacent seconds cross New Year?

Move FPX-070 from 02:30 to 02:33 in Auckland on 2022-04-03. At UTC+13 the nominal start changes from 2023-01-01 00:33:14 to 2022-12-31 23:33:15. At UTC+12 both starts fall in 2022. All four clocks give 壬寅 癸卯 丙戌 己丑 and a first cycle of 甲辰. A start age label of 0 is valid.

[Auckland · First 02:33](https://prcrecluse.github.io/fatepal/birth-seconds/#fold-a) · [Auckland · Second 02:33](https://prcrecluse.github.io/fatepal/birth-seconds/#fold-b)

`node examples/bazi-second.mjs en fold`

### Which times have no UTC instant?

New York skipped 02:17 on 2021-03-14. On 2021-11-07 its two 01:30 readings correspond to 05:30 and 06:30 UTC. Both are real, yet both FPX-049 charts lack V2 timing. The FPX-066 fold on Lord Howe Island is only 30 minutes. Check the specific offsets before selecting a time.

[New York · Skipped 02:17](https://prcrecluse.github.io/fatepal/birth-seconds/#gap) · [New York · Repeated 01:30](https://prcrecluse.github.io/fatepal/birth-seconds/#new-york) · [Lord Howe · 30-minute fold](https://prcrecluse.github.io/fatepal/birth-seconds/#half-hour)

`node examples/bazi-second.mjs en gap`

### What changes at 23:55 on leap day?

Set FPX-001 to 2024-02-29 23:55:07 UTC+08. Midnight gives the day 癸亥. A 23:00 boundary gives 甲子. The hour stays 甲子 and the nominal onset remains 2032-08-06 07:55:07 in both.

[Leap day · Midnight](https://prcrecluse.github.io/fatepal/birth-seconds/#leap) · [Leap day · 23:00](https://prcrecluse.github.io/fatepal/birth-seconds/#late-zi)

`node examples/bazi-second.mjs en leap`

### Can the offset choices change within one minute?

Use the FPW-009 coordinates with a different date and civil time. In tzdb 2026e, Kathmandu at 1919-12-31 23:48 has only +05:41:16 through :43. The chart requires whole-minute offsets. From :44 the fold also allows +05:30. Choosing that offset gives 16 usable seconds. Device histories can differ.

[Kathmandu · Partial fold](https://prcrecluse.github.io/fatepal/birth-seconds/#history)

`node examples/bazi-second.mjs en history`

## All 60 candidate seconds

| Sec | Interval (s) | Remainder (s) | Nominal local onset |
| --- | --- | --- | --- |
| 00 | 1945440 | 0 | 2002-12-17 09:37:00 |
| 01 | 1945439 | 29 | 2002-12-17 08:37:01 |
| 02 | 1945438 | 28 | 2002-12-17 08:37:02 |
| 03 | 1945437 | 27 | 2002-12-17 08:37:03 |
| 04 | 1945436 | 26 | 2002-12-17 08:37:04 |
| 05 | 1945435 | 25 | 2002-12-17 08:37:05 |
| 06 | 1945434 | 24 | 2002-12-17 08:37:06 |
| 07 | 1945433 | 23 | 2002-12-17 08:37:07 |
| 08 | 1945432 | 22 | 2002-12-17 08:37:08 |
| 09 | 1945431 | 21 | 2002-12-17 08:37:09 |
| 10 | 1945430 | 20 | 2002-12-17 08:37:10 |
| 11 | 1945429 | 19 | 2002-12-17 08:37:11 |
| 12 | 1945428 | 18 | 2002-12-17 08:37:12 |
| 13 | 1945427 | 17 | 2002-12-17 08:37:13 |
| 14 | 1945426 | 16 | 2002-12-17 08:37:14 |
| 15 | 1945425 | 15 | 2002-12-17 08:37:15 |
| 16 | 1945424 | 14 | 2002-12-17 08:37:16 |
| 17 | 1945423 | 13 | 2002-12-17 08:37:17 |
| 18 | 1945422 | 12 | 2002-12-17 08:37:18 |
| 19 | 1945421 | 11 | 2002-12-17 08:37:19 |
| 20 | 1945420 | 10 | 2002-12-17 08:37:20 |
| 21 | 1945419 | 9 | 2002-12-17 08:37:21 |
| 22 | 1945418 | 8 | 2002-12-17 08:37:22 |
| 23 | 1945417 | 7 | 2002-12-17 08:37:23 |
| 24 | 1945416 | 6 | 2002-12-17 08:37:24 |
| 25 | 1945415 | 5 | 2002-12-17 08:37:25 |
| 26 | 1945414 | 4 | 2002-12-17 08:37:26 |
| 27 | 1945413 | 3 | 2002-12-17 08:37:27 |
| 28 | 1945412 | 2 | 2002-12-17 08:37:28 |
| 29 | 1945411 | 1 | 2002-12-17 08:37:29 |
| 30 | 1945410 | 0 | 2002-12-17 08:37:30 |
| 31 | 1945409 | 29 | 2002-12-17 07:37:31 |
| 32 | 1945408 | 28 | 2002-12-17 07:37:32 |
| 33 | 1945407 | 27 | 2002-12-17 07:37:33 |
| 34 | 1945406 | 26 | 2002-12-17 07:37:34 |
| 35 | 1945405 | 25 | 2002-12-17 07:37:35 |
| 36 | 1945404 | 24 | 2002-12-17 07:37:36 |
| 37 | 1945403 | 23 | 2002-12-17 07:37:37 |
| 38 | 1945402 | 22 | 2002-12-17 07:37:38 |
| 39 | 1945401 | 21 | 2002-12-17 07:37:39 |
| 40 | 1945400 | 20 | 2002-12-17 07:37:40 |
| 41 | 1945399 | 19 | 2002-12-17 07:37:41 |
| 42 | 1945398 | 18 | 2002-12-17 07:37:42 |
| 43 | 1945397 | 17 | 2002-12-17 07:37:43 |
| 44 | 1945396 | 16 | 2002-12-17 07:37:44 |
| 45 | 1945395 | 15 | 2002-12-17 07:37:45 |
| 46 | 1945394 | 14 | 2002-12-17 07:37:46 |
| 47 | 1945393 | 13 | 2002-12-17 07:37:47 |
| 48 | 1945392 | 12 | 2002-12-17 07:37:48 |
| 49 | 1945391 | 11 | 2002-12-17 07:37:49 |
| 50 | 1945390 | 10 | 2002-12-17 07:37:50 |
| 51 | 1945389 | 9 | 2002-12-17 07:37:51 |
| 52 | 1945388 | 8 | 2002-12-17 07:37:52 |
| 53 | 1945387 | 7 | 2002-12-17 07:37:53 |
| 54 | 1945386 | 6 | 2002-12-17 07:37:54 |
| 55 | 1945385 | 5 | 2002-12-17 07:37:55 |
| 56 | 1945384 | 4 | 2002-12-17 07:37:56 |
| 57 | 1945383 | 3 | 2002-12-17 07:37:57 |
| 58 | 1945382 | 2 | 2002-12-17 07:37:58 |
| 59 | 1945381 | 1 | 2002-12-17 07:37:59 |

## Sources and reproduction

OpenFate BaZi 2.2.0 supplies the pillars and DAYUN_SECOND_V2 receipt. Its lunar-javascript 1.7.7 term table uses UTC+08. FatePal checks the civil clock, groups the seconds and compares nominal labels.

Replaying 336 synthetic birth minutes gives 20,160 candidates. V2 returns 19,920 onsets and withholds 240 across FPX-049 and FPX-053. The same engine checks the adapter. Additional boundary examples are counted separately.

```sh
node examples/bazi-second.mjs en
node --test test/bazi-second.test.mjs
```

- [Reproduce a minute](https://github.com/PRCrecluse/fatepal/blob/main/docs/bazi-second.md)
- [Source code](https://github.com/PRCrecluse/fatepal/blob/main/src/bazi-second.mjs)
- [Tests](https://github.com/PRCrecluse/fatepal/blob/main/test/bazi-second.test.mjs)
- [CLI examples](https://github.com/PRCrecluse/fatepal/blob/main/examples/bazi-second.mjs)
- [Synthetic pairs](https://github.com/PRCrecluse/fatepal/blob/main/src/cases.mjs)
- [Birth windows](https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/examples.mjs)
- [20,160 candidate checks](https://github.com/PRCrecluse/fatepal/blob/main/experiments/bazi-second/audit.mjs)
- [OpenFate BaZi 2.2.0](https://github.com/openfate-ai/bazi-engine/blob/e95f4ecd84ea440992464949c83ec0da7543a430/src/index.ts#L101-L258)
- [DAYUN_SECOND_V2](https://github.com/openfate-ai/bazi-engine/blob/e95f4ecd84ea440992464949c83ec0da7543a430/src/core/dayun-timing.ts#L185-L354)
- [true-solar-time 4.0.2](https://github.com/openfate-ai/true-solar-time/blob/fd6c209cef5457d2a25b569aa8b52657814bb01b/src/core/engine.ts#L31-L43)
- [Check a fold](https://prcrecluse.github.io/fatepal/local-mcp/#fold)
- [Personal chart report](https://prcrecluse.github.io/fatepal/personal-report/)
- [Credits](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)
- [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

FatePal contributors · OpenFate Engineering · OpenFate · MIT · CC BY 4.0
