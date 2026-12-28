# Zi Wei through time · FatePal

Follow one star through the decade, small limit, year and month. See when the Life palace changes and why the same star can have two palace names.

[English](https://prcrecluse.github.io/fatepal/ziwei-timing/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-timing/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-timing/)

No details are sent, saved by this page or added to links. Changing language opens a fresh example. Use this tool to check a traditional calendar calculation. It cannot predict events. Dates and positions may identify a chart. Share with care.

## Synthetic example · Leap month · 15 to 16

1995-06-15 · 09:37 UTC+08:00 · Female · Civil time · 00:00 rollover · 2025-08-08 → 2025-08-09

### Zi Wei on 2025-08-08

Lunar 2025 / leap 6 / 15 · nominal age 31

Each row starts its own Life palace at a natal index. The pair in the second column supplies the stem for that row’s transformations.

| Layer | Pair | Index | Natal palace | Branch at index |
| --- | --- | --- | --- | --- |
| Natal | 乙亥 | 11 | Life | 丑 |
| Decade | 己卯 | 1 | Inner life | 卯 |
| Small limit | 癸未 | 5 | Travel | 未 |
| Year | 乙巳 | 3 | Career | 巳 |
| Month | 癸未 | 9 | Partnership | 亥 |

Nominal ages 26–35 · `/palaces/1/decadeAges`

Small limit for birth branch 亥, counting from age one · `(11 − 30) mod 12 = 5`

Month index, wrapping every 12 positions · `(3 − 5 + 5 + 6) mod 12 = 9`

In order, use the year index, effective birth month, birth hour index and effective target month. A leap month counts as the following month from day 16.

#### Four transformations

Read each cell as star, natal index and palace name in this layer.

| Layer | Lu | Quan | Ke | Ji |
| --- | --- | --- | --- | --- |
| Natal | Tian Ji [1] Inner life | Tian Liang [3] Career | Zi Wei [2] Home | Tai Yin [11] Life |
| Decade | Wu Qu [10] Children | Tan Lang [0] Siblings | Tian Liang [3] Inner life | Wen Qu [7] Travel |
| Small limit | Po Jun [8] Home | Ju Men [1] Wealth | Tai Yin [11] Travel | Tan Lang [0] Health |
| Year | Tian Ji [1] Partnership | Tian Liang [3] Life | Zi Wei [2] Siblings | Tai Yin [11] Wealth |
| Month | Po Jun [8] Siblings | Ju Men [1] Career | Tai Yin [11] Inner life | Tan Lang [0] Home |

#### Check one star

The two layers share a stem. They assign Ke to Tai Yin at natal index 11. Their Life palaces start at different indices, so that star receives two different palace labels.

- Small limit 癸未 [5] → Travel
- Month 癸未 [9] → Inner life

- Natal star · `/palaces/11/majorStars/1/name` = `太陰`
- Original value · `/palaces/11/majorStars/1/transformation` = `忌`
- Stem table · `/heavenlyStems/guiHeavenly/mutagen/2` = `taiyinMaj`

### Calendar changes · 2025-08-08 → 2025-08-09

The check covers 2 calendar dates. The first row is the starting point. Later rows include lunar month starts even when all four layers stay the same.

| Date | Calendar | Boundary | Life index changed | Four transformations changed | Month pair and index |
| --- | --- | --- | --- | --- | --- |
| 2025-08-08 | Lunar 2025 / leap 6 / 15 | Start | — | — | 癸未 [9] |
| 2025-08-09 | Lunar 2025 / leap 6 / 16 | Leap month, day 16 | Month | Month | 甲申 [10] |

Layers that differ at the two endpoints · Month

The endpoint comparison includes a change of status even when the index stays the same. Each date was calculated separately.

## Five checks you can repeat

### [Why does Tai Yin have two palace names?](https://prcrecluse.github.io/fatepal/ziwei-timing/#case-leap)

On 2025-08-08, small limit and month are both 癸未. Both assign Ke to Tai Yin at natal index 11. Life starts at 5 and 9 respectively. Counting from there puts Tai Yin in Travel and Inner life. Its birth-year mark stays Ji.

1995-06-15 · 09:37 UTC+08:00 · Female · Civil time · 00:00 rollover · 2025-08-08 → 2025-08-09

### [Does every month start move a layer?](https://prcrecluse.github.io/fatepal/ziwei-timing/#case-month)

Across 32 dates, July 25 starts leap month 6 and August 23 starts month 7. Neither changes a layer. The monthly pair and Life index change on August 9, day 16 of the leap month, from 癸未 [9] to 甲申 [10].

1995-06-15 · 09:37 UTC+08:00 · Female · Civil time · 00:00 rollover · 2025-07-24 → 2025-08-24

### [When does nominal age advance?](https://prcrecluse.github.io/fatepal/ziwei-timing/#case-year)

On 2026-02-17, Lunar New Year, nominal age moves from 31 to 32. The year changes from 乙巳 to 丙午. The decade still covers ages 26–35 at index 1. The small limit and month both move.

1995-06-15 · 09:37 UTC+08:00 · Female · Civil time · 00:00 rollover · 2026-02-16 → 2026-02-17

### [Can a decade begin at the same position?](https://prcrecluse.github.io/fatepal/ziwei-timing/#case-child)

For the 1994 chart, the childhood row and first decade both use 丁丑 [11]. On 1995-01-31 the status changes at nominal age 2. The Life position and its four carriers stay the same.

1994-06-15 · 09:37 UTC+08:00 · Female · Civil time · 00:00 rollover · 1995-01-30 → 1995-01-31

### [Why is the small limit missing?](https://prcrecluse.github.io/fatepal/ziwei-timing/#case-limit)

The 1901 chart reaches nominal age 121 on 2021-02-12. The small-limit table ends at 120, so its marks are left blank. The decade at index 9 continues through age 124. These are table boundaries with no implication for lifespan.

1901-06-15 · 09:37 UTC+08:00 · Female · Civil time · 00:00 rollover · 2021-02-11 → 2021-02-12

## How to check this calculation

The chart uses the OpenFate Zhongzhou profile and iztro’s default transformation table. Lunar New Year sets the year and nominal age. In a leap month, day 16 onward counts toward the following month. This tool compares four moving layers and omits daily and hourly layers.

The CLI example opens August 8 and checks the 32-day interval from July 24 to August 24. On this page choose “Two month starts” to repeat that interval.

```sh
node examples/ziwei-timing.mjs en
node experiments/ziwei-timing/verify.mjs
```

- [Worked example](https://github.com/PRCrecluse/fatepal/blob/main/docs/ziwei-timing.md)
- [Calculation](https://github.com/PRCrecluse/fatepal/blob/main/src/ziwei-timing.mjs)
- [Stem table](https://github.com/PRCrecluse/fatepal/blob/main/vendor/openfate/ziwei-engine/vendor/iztro/lib/data/heavenlyStems.js)
- [Reproduction checks](https://github.com/PRCrecluse/fatepal/blob/main/experiments/ziwei-timing/README.md)
- [Zi Wei palaces](https://prcrecluse.github.io/fatepal/palaces/)
- [Personal report](https://prcrecluse.github.io/fatepal/personal-report/)
- [Credits](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)

OpenFate Zi Wei 0.3.0 · iztro 2.5.8 · Zhongzhou · split-halves · lunar-lite 0.2.9 · lunar-typescript 1.8.7

FatePal contributors · OpenFate Engineering · SylarLong · 6tail · MIT · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
