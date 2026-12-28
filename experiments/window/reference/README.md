# Rechecking the chart windows offline

The 17 synthetic windows contain **1,841 observations at 1,716 distinct UTC instants**. The categorical checks reproduce all 71 published segments under the two chart clocks. Five observations put those clocks on different effective days. One of the five also puts them in different two-hour periods.

## Run the check

Use the repository's installed Node dependencies, Node with full ICU, and a CPython 3.12 environment with the versions in `verification/requirements.txt`. Keep `check.py` and `calendars.cjs` together. From the repository root, set `CHECK` to the path of this directory's Python file.

```sh
CHECK=experiments/window/reference/check.py
python3 -B "$CHECK"
python3 -B "$CHECK" --write window-audit
```

The first invocation prints the counts and checks the fixtures in memory. The second also creates a new directory. An existing destination is refused. Use `--root` to point at another checkout or `--source` to read an archived window fixture directory. The verifier recognizes the original 14 windows and the expanded 17. Keep Python assertions enabled.

The scripts require no credentials or network connection. They load the installed `skyfield-data` DE421 file by path, verify its SHA-256 digest, and use Skyfield's built-in timescale. No kernel is included here. The Node helper loads the project's local dependencies. The chart, scan and CSV generation code never run in this check.

## What changes at the boundaries

| Window | Observed result | Independent comparison |
| --- | --- | --- |
| FPW-001 and 002 | At 23:00 on 29 February 2024 the day label and Zi Wei placement date advance only under the 23:00 rule. | Both modes use the following day's stem for the hour and show 甲子. |
| FPW-003 and 004 | Two New York clock choices give 84 rows at the same 42 UTC instants. All chart months are 戊戌. | All instants follow the 225° crossing on 7 November 2021 at about 04:58:46 UTC. The instant-based month is 己亥. |
| FPW-010 | The last sample with 癸卯 and 乙丑 is 16:27. The first with 甲辰 and 丙寅 is 16:28 in Shanghai. | The 315° crossing on 4 February 2024 is near 08:27:07.59 UTC. The calendar table gives 08:27:07 UTC. Both fall between samples. |
| FPW-015 | At 12:00 in Apia on 31 December 2011, BaZi shows 31 December 10:30:26. Zi Wei shows 30 December 10:30:26. | Choosing the solar date nearest the civil clock gives 31 December. The comparison places 貪狼 in the life palace. The published chart has 七殺. |
| FPW-016 | At 23:00 the clocks show 22:59:59 and 23:00:00. The Zi Wei placement date has advanced. | A single apparent solar clock gives about 23:00:01 and changes the BaZi day and hour from 癸亥 to 甲子. |
| FPW-017 | At midnight the clocks show 23:59:59 and 00:00:00. They share the 子 hour. | The common clock gives about 00:00:01 and changes only the BaZi day from 癸亥 to 甲子. |

The signed difference is Zi Wei minus BaZi. It is zero on 1,768 rows, +1 second on 70 rows and −86,400 seconds on three rows. Apia's raw longitude difference is −381.75°. BaZi wraps that to −21.75°. Zi Wei keeps the raw difference. Its placement label can therefore coincide with the skipped civil date in FPW-012. No observation was added to that skipped date.

A common solar clock gives **69 segments**. Two three-row windows each collapse from three segments to two. This is a sensitivity test. The stored chart fields stay intact. FPW-006 and FPW-012 contain no valid observations and contribute no segments. The 71 published segments comprise 15 first observations, 49 starts caused by category changes alone, four by clock discontinuities alone and three by both.

## What the calculations share

- Resolve each observed label with its stated numeric offset and compare UTC. This check takes the selected offsets as input. It does not enumerate named-zone gaps or folds independently.
- Use Skyfield 1.55 with DE421 for the apparent geocentric Sun and simultaneous geometric geocentric Moon in the true ecliptic of date. Intersect that plane with the WGS84 horizon and meridian for the ascendant and midheaven. Choose the eastern and upper intersections. The four sign labels agree throughout. Maximum absolute residuals were 1.176″ for the Sun, 2.185″ for the Moon, 6.041″ for the ascendant and 5.796″ for the midheaven. Whole-arcsecond regression limits round those maxima upward for these fixtures.
- Derive the independent apparent solar clock from apparent sidereal time, east-positive longitude and apparent solar right ascension of date. Choose the day nearest the civil label. Use the civil clock unchanged when the solar option is off. This common-clock test keeps the chart's term convention. A separate test evaluates year and month at the physical UTC instant.
- For reproducing the displayed clocks, both systems share `@openfate/true-solar-time` 4.0.2. The helper calls its equation of time. BaZi reads whole seconds from the adjusted date. Zi Wei rounds the signed correction first. The calendar-table comparison uses `lunar-javascript` 1.7.7. These are shared-dependency checks.
- Follow the anchors in `verification/README.md`. Begin the chart year at solar longitude 315°, count months in 30° steps and use 甲辰 for the year beginning in 2024. Count days from 甲子 on 28 August 2024. For the chart comparison, interpret the numerical BaZi clock on the UTC+08 calendar scale. The same procedure applied to the physical instant reproduces the separate term warning in `src/timing.mjs`.
- Convert the Gregorian placement dates with Node ICU and cross-check `lunar-javascript` and `lunar-lite`. Ten dates occur in the stored rows. An eleventh occurs in the Apia control. Python independently implements the same ordinary-month placement rules described in `vendor/openfate/ziwei-engine/vendor/iztro/lib` under `astro/palace.js`, `star/location.js` and `star/majorStar.js`. Only the life and body branches and the life palace's major stars are checked. The test covers no lunar leap month.

## Read the output

- `report.json` records input and checker hashes, versions, counts, term crossings, absolute residual summaries and the five clock exceptions. In `commonClockChanges` each pair lists the published value first and the control second.
- `boundaries.csv` gives the first and last row of each published segment, along with the changed categories and any breaks in offset, occurrence, candidate count or UTC continuity.
- `residuals.csv` uses zero-based row numbers within each case. Signed residuals are published minus reference, in clock seconds or wrapped angular arcseconds. Percentiles use linear interpolation over observations. Repeated instants count once per row.

All conclusions apply to this deliberately selected sample at one-minute spacing. The test does not assess report text, luck cycles, full star charts, every calendar school or predictive validity. See the project's `NOTICE.md` for upstream credits and reuse terms.
