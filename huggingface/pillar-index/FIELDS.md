# FatePal Pillar Index · field guide

One Parquet file, one configuration (`intervals`), one split (`test`). Row order is strictly increasing by `start`. With fixed-width year and minute fields, ordinary string comparison preserves chronological order. No field is nullable.

| Name | Arrow type | Meaning |
| --- | --- | --- |
| `start` | string | Unique key. First matching civil minute, included. The underlying input clock reads 00 seconds. |
| `stop` | string | First excluded civil minute. The final stop is `2100-01-01T00:00`. |
| `minutes` | int16 | Whole civil minutes from `start` to `stop`. Range 1 through 120 for a joint row. |
| `solar_23` | string | Apparent solar clock, day rolls at 23:00. |
| `solar_00` | string | Apparent solar clock, day rolls at 00:00. |
| `civil_23` | string | Unadjusted clock, day rolls at 23:00. |
| `civil_00` | string | Unadjusted clock, day rolls at 00:00. |

Time values use `YYYY-MM-DDTHH:MM` at fixed **UTC+08:00**, always on the civil scale. Append `:00+08:00` to form a timestamp with an explicit offset. Never interpret a label as the device's local time or as UTC. This artificial calendar at longitude 120° E has no daylight-saving transitions. The proleptic Gregorian years 1900 and 2000 have 365 and 366 days respectively.

Pillars are UTF-8 text in year, month, day, hour order. Each pair has one heavenly stem and one earthly branch. Pairs are separated by one ASCII space. The column name selects the clock and which day label is printed. There is no gender, location, interpretation, personal identifier or birth record.

## Look up a time or signature

A forward lookup satisfies `start <= t < stop`. At `2024-04-04T15:05` the solar result has month 丁卯. The civil result has 戊辰. At `15:06` both have 戊辰.

For a reverse lookup, filter on one of the four text columns, sort by `start` and merge when the preceding `stop` equals the next `start`. The civil example `乙亥 壬午 丁丑 乙巳` spans 09:00 through 10:59 on 15 June 1995. The other clock introduces an extra boundary at 09:01. It does not break that civil match.

- A merged window can be longer than the maximum row length. Repeated signatures on different dates are separate windows.
- The count of civil inputs is the sum of `minutes`. For the number of windows, merge first. For different pillar strings, use the distinct count of the single chosen column.
- For a smaller time range, intersect matches with that range before adding durations. The last minute of a window is `stop` minus one minute.
- A label such as `solar_23` makes the selected **reading** the calendar input, including for a month boundary. Different schools use different conventions. An equation-of-time correction can change the date near midnight even at the central meridian.

## Supporting files

`additional.csv` is a supplementary comparison over 1900-01-01 to 2026-11-22, inclusive. Every `pillars` value occurs exactly once in this file. The `start`, `stop` and `minutes` fields use the same civil convention, after merging `solar_23` rows and clipping to these dates. The `edge` value identifies where the window meets the first sampled minute at or after a month-opening solar term, called a *jie*.

| Edge | Meaning | Strings |
| --- | --- | ---: |
| `startsAtJie` | The first minute is on the new side of the term. | 170 |
| `endsAtJie` | The stop is on the new side of the term. | 522 |
| `clippedAtEnd` | The shared date range ends while the result still applies. | 1 |

`summary.json` contains the size of each grid. `scan.minDelta` and `maxDelta` are signed seconds of the corrected clock relative to civil time. `shiftMin` and `shiftMax` count civil minutes from a wall-clock hour boundary to its first corrected crossing. The `differences` counts are weighted by `minutes`. Multiple pillar positions can change together. Adding them would count some minutes twice.

`release-digests.json` lists one compressed file hash (`asset`) and one ordered field hash (`keys`) per OpenFate release year. The latter hashes UTF-8 `id`, `fourPillars` and `trueSolarDateTime` joined by tabs, with one LF after each row. The comparison checks these three fields only.

`provenance.json` records versions, source digests and two distinct SHA-256 checks. `parquet_sha256` refers to this serialized file. `row_stream_sha256` covers each chronological row encoded as six unsigned little-endian 32-bit integers. The first two are civil minutes since local midnight on 1 January 1900. The next four are the pillar columns in table order. Encode each pair by its position from 甲子 = 0 through 癸亥 = 59 and fold year to hour in base 60. No header or separator enters the hash. `SHA256SUMS` covers all files in this kit apart from itself.
