# Why can the month pillar differ at a clock rollback?

[FatePal · Clock & ephemeris check](https://prcrecluse.github.io/fatepal/verification/) · FatePal contributors · Chart Lab 1.1.0 · Chart Pairs 1.0.0 · 2026-12-28

The two New York readings of 01:30 are an hour apart. Both are after the November solar term. Reading the chart clock directly gives 戊戌, while comparing the UTC instant with the term gives 己亥.

## One clock reading, two instants

2021-11-07 04:58:46 UTC · Winter Commences · 225°

2021-11-07 05:30:00 UTC · A · New York 01:30 · UTC−04:00

2021-11-07 06:30:00 UTC · B · New York 01:30 · UTC−05:00

The reference solar term is rounded to the nearest second. The two UTC times are from FPX-049.

## Which month does the report use?

FatePal Chart Pairs 1.0.0 preserves the chart clock used by the original calculation. Its BaZi reading uses 戊戌. The term table is expressed at UTC+08:00. Taking local 01:30 as a table reading puts it before 12:58:47. Converting the two New York instants to that time zone gives 13:30 and 14:30. Both are after the term.

The same distinction occurs in Los Angeles in FPX-053. Four of the 336 sides differ in month and none differ in the other three pillars. The engine marks second-precision luck-cycle timing as unavailable on those four sides and keeps an earlier estimate. Never replace the month alone in a completed reading.

Skyfield with JPL DE421 reaches 225° at about 04:58:46 UTC. The embedded table gives 04:58:47 UTC. A one-second difference cannot explain the month discrepancy here. Comparing two different clock scales can.

[FPX-049](https://prcrecluse.github.io/fatepal/#case=FPX-049&lang=en) · [FPX-053](https://prcrecluse.github.io/fatepal/#case=FPX-053&lang=en)

## How far apart were the calculations?

| Measure | Sides | Median | P95 | Max |
| --- | --- | --- | --- | --- |
| Sun | 336 | 0.408″ | 0.675″ | 1.296″ |
| Moon | 336 | 0.463″ | 1.469″ | 2.729″ |
| Ascendant | 336 | 2.589″ | 8.050″ | 13.022″ |
| Midheaven | 336 | 2.677″ | 8.769″ | 10.177″ |
| BaZi solar clock | 24 | 1.178 s | 2.675 s | 3.315 s |
| Zi Wei solar clock | 24 | 1.086 s | 1.898 s | 2.315 s |

Absolute differences. One degree is 3,600 arcseconds (″). The last two rows are time differences in seconds. P95 is the linearly interpolated 95th percentile. Each input side is counted, including repeated instants.

All 336 UTC instants, day and hour pillars, Zi Wei placement dates and rising signs agreed. The 24 repeated-clock pairs also matched both offsets in the named time zone. Of the 24 inputs using apparent solar time, 11 show the Zi Wei clock one second later than the BaZi clock. The two clocks remain in the same hour branch in these cases.

This comparison covers selected fields of synthetic examples, using the stated clock and calendar conventions. It cannot validate a full chart, every date, or any prediction. The cases deliberately probe boundaries. Their proportions are unsuitable for estimating population rates.

## Look up a comparison

The rows below use signed differences, published minus reference. A dash means no solar correction was requested. Open an ID to inspect the original pair.

[rows.csv](https://prcrecluse.github.io/fatepal/verification/rows.csv) · [rows.jsonl](https://prcrecluse.github.io/fatepal/verification/rows.jsonl) · [results.json](https://prcrecluse.github.io/fatepal/verification/results.json) · [SHA256SUMS](https://prcrecluse.github.io/fatepal/verification/SHA256SUMS)

Month differs · [FPX-049-A](https://prcrecluse.github.io/fatepal/verification/#FPX-049-A) · [FPX-049-B](https://prcrecluse.github.io/fatepal/verification/#FPX-049-B) · [FPX-053-A](https://prcrecluse.github.io/fatepal/verification/#FPX-053-A) · [FPX-053-B](https://prcrecluse.github.io/fatepal/verification/#FPX-053-B)

One-second clock difference · [FPX-026-B](https://prcrecluse.github.io/fatepal/verification/#FPX-026-B) · [FPX-028-B](https://prcrecluse.github.io/fatepal/verification/#FPX-028-B) · [FPX-033-B](https://prcrecluse.github.io/fatepal/verification/#FPX-033-B) · [FPX-034-B](https://prcrecluse.github.io/fatepal/verification/#FPX-034-B) · [FPX-036-B](https://prcrecluse.github.io/fatepal/verification/#FPX-036-B) · [FPX-037-B](https://prcrecluse.github.io/fatepal/verification/#FPX-037-B) · [FPX-038-B](https://prcrecluse.github.io/fatepal/verification/#FPX-038-B) · [FPX-039-B](https://prcrecluse.github.io/fatepal/verification/#FPX-039-B) · [FPX-040-B](https://prcrecluse.github.io/fatepal/verification/#FPX-040-B) · [FPX-045-B](https://prcrecluse.github.io/fatepal/verification/#FPX-045-B) · [FPX-048-B](https://prcrecluse.github.io/fatepal/verification/#FPX-048-B)

## Run the check

The independent Python script reconstructs the UTC instant, reads the named zone using tzdata and computes positions from DE421 with Skyfield. It derives the eastern horizon and upper meridian intersections from the local reference frame. The day cycle is anchored at 28 August 2024, 甲子. All time and angle definitions, sources and version pins are in the method notes.

From the v1.1.0 source directory with Python 3.12 in a clean virtual environment

```sh
python3 -m pip install -r verification/requirements.txt
python3 verification/check.py
```

## Sources and citation

FatePal contributors · Chart Lab 1.1.0 · Chart Pairs 1.0.0. Cite the software version, Chart Pairs 1.0.0 and the case ID with side A or B. Preserve OpenFate attribution and note any changes.

[Methods](https://github.com/PRCrecluse/fatepal/blob/v1.1.0/verification/README.md) · [Solar terms](https://www.hko.gov.hk/en/gts/time/24solarterms.htm) · [Day cycle](https://www.hko.gov.hk/en/gts/time/stemsandbranches.htm) · [Source code](https://github.com/PRCrecluse/fatepal/blob/v1.1.0/verification/check.py) · [Time zone guide](https://fatepal.ai/en/learn/calendar/birth-time-zone-conversion) · [Skyfield · DE421](https://rhodesmill.org/skyfield/planets.html) · [OpenFate](https://github.com/PRCrecluse/fatepal/blob/v1.1.0/NOTICE.md) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

[All 168 pairs](https://prcrecluse.github.io/fatepal/data/) · [GitHub](https://github.com/PRCrecluse/fatepal)
