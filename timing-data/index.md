# Timing data explorer

Explore 336 synthetic charts across BaZi, Zi Wei and Western astrology.

Compare the year table with the actual cycle boundary, inspect each birth second and trace the star or angle behind a result.

[Open explorer](https://prcrecluse.github.io/fatepal/timing-data/) · [English](https://prcrecluse.github.io/fatepal/timing-data/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/index.md)

Synthetic data · timing-data-v1.0.0 · Target date 2025-08-09 12:00:00 UTC+08:00 · 04:00 UTC

## Worked examples

Open Browse to find a record by file and line. For example, line 59 in ziwei_layers.jsonl opens the monthly Ke mark for FPX-002-A. In a chart, the A/B comparison keeps the same selection on both sides, even when the row order changes.

### Year vs. actual start

FPX-103-A has 乙酉 in the year table for 2025. The first cycle, 甲申, began on 2015-09-05 at 16:22. Its tenth anniversary is after the target, so the exact row is still 1.

[FPX-103-A · endpoints.jsonl · Line 205](https://prcrecluse.github.io/fatepal/timing-data/#FPX-103-A/cycle)

### A one-second reversal

For FPX-002-A, moving from second 10 to 11 cuts the interval to the solar term from 401,670 to 401,669 seconds. One fewer complete 30-second unit moves the onset from 20:08:10 to 19:08:11 on 2001-09-15.

[FPX-002-A · birth_seconds.jsonl · Line 132](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/seconds/11)

[FPX-001-A · birth_seconds.jsonl · Line 8](https://prcrecluse.github.io/fatepal/timing-data/#FPX-001-A/seconds/07)

### Two 01:30s, no onset

FPX-049-A and B both read 01:30 in New York on 2021-11-07. They correspond to 05:30 and 06:30 UTC. For both, the month pillar disagrees with the solar-term interval. Both sides of FPX-053 have the same refusal, leaving 240 unavailable seconds.

[FPX-049-A · birth_seconds.jsonl · Line 5761](https://prcrecluse.github.io/fatepal/timing-data/#FPX-049-A/seconds/00)

### One star, two marks

On leap month 6, day 16, Zi Wei uses effective month 7. FPX-002-A gives (3 − 1 + 0 + 7) mod 12 = 9. The monthly Life seat is index 9. Wu Qu (武曲) stays at index 0 and carries Quan (權) at birth and Ke (科) in the month.

[FPX-002-A · ziwei_layers.jsonl · Line 59](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/ziwei/monthly/ke)

### Just outside 6°

For FPX-034-A, Venus is 6.000308334° from a sextile to natal Saturn. It rounds to 6.000° but misses the inclusive 6° limit. Three records would flip if rounded first. Both sides of FPX-034 share this angle. FPX-075-B, Mars to the natal Midheaven, gives 6.000411584°.

[FPX-034-A · transit_aspects.jsonl · Line 7944](https://prcrecluse.github.io/fatepal/timing-data/#FPX-034-A/transit/Venus/Saturn)

[FPX-075-B · transit_aspects.jsonl · Line 17905](https://prcrecluse.github.io/fatepal/timing-data/#FPX-075-B/transit/Mars/Midheaven)

### One planet, opposite phases

In FPX-003-A, retrograde Saturn approaches a square to the natal Moon and moves away from a square to natal Saturn. The angles are 85.267505463° and 94.999261068°. The signed errors have opposite signs, so the same speed produces opposite rates of change. Compare lines 496 and 499 of transit_aspects.jsonl.

[FPX-003-A · transit_aspects.jsonl · Line 496](https://prcrecluse.github.io/fatepal/timing-data/#FPX-003-A/transit/Saturn/Moon)

[FPX-003-A · transit_aspects.jsonl · Line 499](https://prcrecluse.github.io/fatepal/timing-data/#FPX-003-A/transit/Saturn/Saturn)

## Where do the two methods disagree?

Four charts have yet to reach the first onset. Six stay in row 1 until September. All ten look one row ahead if read by year alone. The final column gives the next nominal boundary at birth second 00.

| Sample | Year | At target | Next start |
| --- | --- | --- | --- |
| [FPX-058-A · L115](https://prcrecluse.github.io/fatepal/timing-data/#FPX-058-A/cycle) | 辛亥 | Waiting | 2025-08-20 08:30:00 |
| [FPX-058-B · L116](https://prcrecluse.github.io/fatepal/timing-data/#FPX-058-B/cycle) | 辛亥 | Waiting | 2025-08-15 08:30:00 |
| [FPX-062-A · L123](https://prcrecluse.github.io/fatepal/timing-data/#FPX-062-A/cycle) | 辛亥 | Waiting | 2025-08-20 09:30:00 |
| [FPX-062-B · L124](https://prcrecluse.github.io/fatepal/timing-data/#FPX-062-B/cycle) | 辛亥 | Waiting | 2025-08-15 09:30:00 |
| [FPX-103-A · L205](https://prcrecluse.github.io/fatepal/timing-data/#FPX-103-A/cycle) | 乙酉 | 甲申 | 2025-09-05 16:22:00 |
| [FPX-103-B · L206](https://prcrecluse.github.io/fatepal/timing-data/#FPX-103-B/cycle) | 乙酉 | 甲申 | 2025-09-04 10:37:00 |
| [FPX-127-A · L253](https://prcrecluse.github.io/fatepal/timing-data/#FPX-127-A/cycle) | 乙酉 | 甲申 | 2025-09-06 00:18:00 |
| [FPX-127-B · L254](https://prcrecluse.github.io/fatepal/timing-data/#FPX-127-B/cycle) | 乙酉 | 甲申 | 2025-09-06 00:18:00 |
| [FPX-151-A · L301](https://prcrecluse.github.io/fatepal/timing-data/#FPX-151-A/cycle) | 乙酉 | 甲申 | 2025-09-06 18:09:00 |
| [FPX-151-B · L302](https://prcrecluse.github.io/fatepal/timing-data/#FPX-151-B/cycle) | 乙酉 | 甲申 | 2025-09-06 18:09:00 |

L · endpoints.jsonl · one-based lines

## Sources and limits

168 synthetic pairs give 336 endpoints, spanning 232 distinct UTC birth instants. Only 48 endpoints include a published time zone. The other 288 use their recorded offsets. No location or clock is inferred.

BaZi compares nominal civil labels at the fixed target. The year changes at Li Chun using UTC+08:00. The first onset comes from the engine. Later boundaries use ten-year anniversaries. At birth second 00, 300 endpoints have started, 32 are waiting and 4 are unavailable.

In birth_seconds, 19,920 of 20,160 candidates have a calculated onset. The pillars stay constant within each synthetic minute. The other three tables fix the birth second at 00. Zi Wei has 6,720 marks across five layers. The decade layer uses the childhood rule on 26 charts.

The 332 complete minutes contain 19,588 adjacent second pairs. The onset is 1 second later in 18,942 pairs, 3,599 seconds earlier in 574 and 3,601 seconds later in 72. See FPX-001-A, seconds 06 and 07, at birth_seconds.jsonl lines 7 and 8.

Zi Wei uses the target date as supplied. This Zhongzhou chart uses OpenFate Zi Wei 0.3.0 and iztro 2.5.8. With the split-month setting, day 16 starts the half of the leap month that counts toward the next month. The layer branch may differ from the natal branch at the Life seat.

The Western table holds 40,320 pairs at one instant. Of these, 5,062 are applying and 4,980 separating. The other 30,278 have no in-orb phase. The viewer reconstructs published fields locally. It does not calculate a new ephemeris. These examples cannot identify individuals or validate predictions.

The ZIP contains UTF-8 JSON Lines and Parquet, plus FIELDS.md, provenance.json and a verifier. Cite the version, file, one-based line number and endpoint ID. To share a row, include its table key, the credits and a description of any changes.

- [Complete dataset · FatePal-Timing.zip · 43.8 MB](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip)
- [Dataset release · timing-data-v1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/timing-data-v1.0.0)
- [Synthetic birth inputs](https://github.com/PRCrecluse/fatepal/blob/471acf272f24635fc4481adc9452a7587da2d3a6/data/pairs.jsonl)
- [Birth-second calculation](https://github.com/PRCrecluse/fatepal/blob/471acf272f24635fc4481adc9452a7587da2d3a6/src/bazi-second.mjs)
- [Cycle calculation](https://github.com/PRCrecluse/fatepal/blob/471acf272f24635fc4481adc9452a7587da2d3a6/src/luck-cycle.mjs)
- [Zi Wei layers](https://github.com/PRCrecluse/fatepal/blob/471acf272f24635fc4481adc9452a7587da2d3a6/src/ziwei-timing.mjs)
- [Transit calculation](https://github.com/PRCrecluse/fatepal/blob/471acf272f24635fc4481adc9452a7587da2d3a6/src/transit-aspects.mjs)
- [Source credits](https://github.com/PRCrecluse/fatepal/blob/471acf272f24635fc4481adc9452a7587da2d3a6/NOTICE.md)
- [Try another target date](https://prcrecluse.github.io/fatepal/date-study/)
- [Chart Lab home](https://prcrecluse.github.io/fatepal/)

SHA-256 · FatePal-Timing.zip

f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684

timing-v1.0.0 · 471acf272f24635fc4481adc9452a7587da2d3a6

Data and explanations adapted for this viewer · FatePal contributors, OpenFate Engineering, OpenFate, SylarLong & iztro contributors, 6tail, Donald Cross. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · Code MIT
