# Why do the month pillars disagree for a repeated local time?

**In FPX-049, New York's two readings of 01:30 both fall after the November solar term in UTC.** Comparing the raw local clock to a term table expressed in UTC+08:00 puts both readings before the boundary. The stored month is 戊戌. Matching the same instants to the term gives 己亥. The one-hour rollback does not change the month within either convention.

[Inspect all 336 rows](https://prcrecluse.github.io/fatepal/verification/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/verification/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/verification/) · [Signed differences](rows.csv) · [JSON Lines](rows.jsonl) · [Summary](results.json)

## Work through 7 November 2021

The [Hong Kong Observatory's solar term table](https://www.hko.gov.hk/en/gts/time/24solarterms.htm) places Winter Commences (立冬) at 225° solar longitude. The independent [Python calculation](check.py) brackets the apparent geocentric crossing between 04:00 and 05:00 UTC and bisects it. Rounded to seconds, it gives **04:58:46 UTC**. The embedded `lunar-javascript` 1.7.7 calendar uses 12:58:47 at UTC+08:00, or **04:58:47 UTC**.

| Case | Local time | UTC offset | UTC | At UTC+08:00 | Reference Sun |
| --- | --- | --- | --- | --- | --- |
| [FPX-049 A · New York](https://prcrecluse.github.io/fatepal/verification/#FPX-049-A) | 01:30 | −04:00 | 05:30 | 13:30 | 225.021776° |
| [FPX-049 B · New York](https://prcrecluse.github.io/fatepal/verification/#FPX-049-B) | 01:30 | −05:00 | 06:30 | 14:30 | 225.063601° |
| [FPX-053 A · Los Angeles](https://prcrecluse.github.io/fatepal/verification/#FPX-053-A) | 01:30 | −07:00 | 08:30 | 16:30 | 225.147255° |
| [FPX-053 B · Los Angeles](https://prcrecluse.github.io/fatepal/verification/#FPX-053-B) | 01:30 | −08:00 | 09:30 | 17:30 | 225.189083° |

Every instant is at least 31 minutes after either estimate. The one-second difference in the two estimates does not account for the month change. The choice of clock does.

FatePal Chart Pairs 1.0.0 preserves the original OpenFate chart output. In these four rows the report uses **辛丑 戊戌 己未 乙丑**. The instant-based comparison yields **辛丑 己亥 己未 乙丑**. The engine returns `PILLAR_TERM_BOUNDARY_MISMATCH` and keeps `LEGACY_SHICHEN_V1` for the luck-cycle estimate. Its second-precision result is unavailable. If you need the instant convention, recalculate all dependent fields consistently before interpreting them.

## Reproduce the independent run

Use the v1.1.0 source and a clean CPython 3.12 virtual environment. This check requires no JavaScript runtime, API key or birth records.

```sh
python3 -m pip install -r verification/requirements.txt
python3 verification/check.py
```

The first command installs the optional dependencies. The second runs offline in about a second on our test machine. It verifies the SHA-256 digests of the pinned [Chart Pairs file](../data/pairs.jsonl) and DE421 kernel, computes all 336 sides, checks the stated exceptions and compares the results with the three committed files. Use `--write` to regenerate the outputs in your own checkout.

- **Two offset checks.** Combine the civil date and clock with the stated numeric offset. On all 48 sides with a named zone, also load the pinned tzdata wheel through [Python zoneinfo](https://docs.python.org/3/library/zoneinfo.html). Resolve both folds independently and round-trip through UTC. Nonnamed zones are outside this second check.
- **Angles.** Use [Skyfield 1.55 with JPL DE421](https://rhodesmill.org/skyfield/planets.html) from [skyfield-data](https://pypi.org/project/skyfield-data/7.0.0/). Load only the DE421 binary from that package. Use Skyfield's built-in timescale. Compare the apparent geocentric Sun and the simultaneous geometric geocentric Moon in the [true ecliptic frame of date](https://rhodesmill.org/skyfield/api-framelib.html). The two choices mirror the quantities in the [source engine](../vendor/openfate/astrology-engine/src/index.cjs).
- **Ascendant and Midheaven.** Express local east and zenith unit vectors in the ecliptic frame. Intersect the ecliptic plane with the horizon and meridian planes using cross products. Select the eastern horizon intersection and the upper meridian intersection. No atmospheric refraction is applied.
- **Apparent solar clock.** Add twelve hours to the local apparent solar hour angle. Compute the latter from apparent sidereal time, east-positive longitude and apparent solar right ascension of date. Select the nearest clock day for these 24 test inputs. See the [US Naval Observatory explanation of solar time](https://aa.usno.navy.mil/faq/eqtime).
- **Year and month.** In this comparison the year starts at solar longitude 315° and the month changes every 30° thereafter. Use 甲辰 after 立春 in 2024 as the year anchor. These are explicit chart conventions. The observable quantity is solar longitude.
- **Day and hour.** The [2024 Hong Kong Observatory Almanac](https://my.weather.gov.hk/tc/gts/astron2024/files/HKO_almanac_2024.pdf) labels 28 August 甲子. Count days relative to that date modulo 60 and use the [stem and branch tables](https://www.hko.gov.hk/en/gts/time/stemsandbranches.htm). Apply the selected day boundary. At 23:xx the tested implementation uses the next day's stem for the hour in both modes. The Zi Wei placement-date check uses the corresponding day rollover only.

## How large were the differences?

Each row in [rows.jsonl](rows.jsonl) contains a case ID and side. The reference columns ending in `RefDeg` are degrees. `DeltaArcsec` is the signed, wrapped difference between the published angle and the reference, in arcseconds. `DeltaSeconds` is the corresponding difference in clock seconds. The separate `ziweiMinusBaziSeconds` compares the two published clocks directly. Empty time fields mean the input used civil time.

| Quantity | Input sides | Median absolute difference | 95th percentile | Maximum |
| --- | ---: | ---: | ---: | ---: |
| Sun | 336 | 0.408″ | 0.675″ | 1.296″ |
| Moon | 336 | 0.463″ | 1.469″ | 2.729″ |
| Ascendant | 336 | 2.589″ | 8.050″ | 13.022″ |
| Midheaven | 336 | 2.677″ | 8.769″ | 10.177″ |
| BaZi apparent solar clock | 24 | 1.178 s | 2.675 s | 3.315 s |
| Zi Wei apparent solar clock | 24 | 1.086 s | 1.898 s | 2.315 s |

One degree is 3,600 arcseconds. These statistics include rounding in the published four-decimal angles and use linear interpolation for percentiles. Zero differences count. Each input is counted once, so a single UTC instant can appear more than once.

The year, day, hour, UTC instant, Zi Wei placement date and rising sign agreed on all 336 sides. The month agreed on 332. Eleven of the 24 apparent solar clocks differ by one displayed second between the two systems. None of these differences changed the hour branch in this test set.

## What the check covers

The test pairs were deliberately chosen to expose boundary behavior. Their proportions are unsuitable as population estimates. This comparison does not validate Zi Wei star placement, all calendar conventions, historical time zones outside the fixtures, report text, or the predictive validity of astrology. A different time standard, ephemeris, location or calendar convention can change the result.

The [in-browser check](../src/timing.mjs) looks up the calendar table at the same instant expressed in UTC+08:00. It uses the installed calendar library and reports the fallback reason from the actual calculation. The independent Python results are precomputed and available through `node src/cli.mjs verify FPX-049` or the local MCP tool `verify_case`. The browser does not run Python or ask a server to calculate a personal chart.

## Citation

FatePal contributors. *Clock and ephemeris cross-check, Chart Lab 1.1.0, Chart Pairs 1.0.0, FPX-049 A and B.* Adapted chart output from OpenFate. [Source credits](../NOTICE.md) · [CC BY 4.0 for the comparison data](https://creativecommons.org/licenses/by/4.0/) · [MIT for the checking program](../LICENSE). Include the case IDs, cite the relevant upstream sources, and state any changes. No ephemeris kernel is redistributed here.
