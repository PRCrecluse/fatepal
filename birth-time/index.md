# Birth time range calculator · FatePal

Unsure of a birth time? Compare BaZi, Zi Wei Dou Shu and Western astrology minute by minute. Find the chart fields and readings that change.

[Compare times](https://prcrecluse.github.io/fatepal/birth-time/)

[Compare five personal prompts across a whole date or range](https://prcrecluse.github.io/fatepal/birth-time-report/)

[English](https://prcrecluse.github.io/fatepal/birth-time/index.md) · [简体](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/index.md) · [繁體](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/index.md)

## How much can a few minutes change a birth chart?

On 29 February 2024 at 120° E, 30.25° N in the Shanghai time zone, a record of 22:45–23:15 crosses the start of the Zi hour. With the day starting at 23:00, six of twelve labels stay fixed. Move the day boundary to midnight and nine stay fixed. These counts cover the 31 sampled instants in each example.

The examples use synthetic inputs. The calculator starts with FPW-001 and selects the first label change. It can also follow your own time range. You can save this single HTML file and reopen it offline.

### Why can the hour stay the same when the day changes?

Compare FPW-001 and FPW-002 at 23:00. The day becomes 甲子 in the first run and remains 癸亥 in the second. The hour is 甲子 in both because this engine takes the hour stem from the following day at 23:00. Zi Wei advances its placement date only in the first run.

[FPW-001](https://prcrecluse.github.io/fatepal/birth-time/#FPW-001)

### Why do 21 minutes yield 42 charts?

New York repeated 01:20–01:40 on 7 November 2021. Each clock label corresponds to two instants, first at UTC−04:00, then at UTC−05:00. FPW-003 keeps the civil clock and yields 11 unchanged labels. FPW-004 applies apparent solar time and yields seven. In both, the engine gives 戊戌 for the month. The UTC check gives 己亥 after the Start of Winter crossing.

[FPW-004](https://prcrecluse.github.io/fatepal/birth-time/#FPW-004)

### What if the clock skipped the recorded time?

On 14 March 2021 in New York, 60 of 71 labels in FPW-005 never occurred. Eleven instants remain. FPW-006 falls entirely inside the gap. FPW-012 shows an entire skipped date in Apia. The calculator leaves both comparisons empty.

[FPW-005](https://prcrecluse.github.io/fatepal/birth-time/#FPW-005)

### Is 16:28 the exact start of spring?

In Shanghai on 4 February 2024 the last pre-transition sample is 16:27:00 and the first post-transition sample is 16:28:00. The separate DE421 calculation places the crossing near 16:27:07.59 local time. A grid of whole minutes can bracket an event without locating its exact second.

[FPW-010](https://prcrecluse.github.io/fatepal/birth-time/#FPW-010)

### Can the two endpoints agree and still conceal a change?

Yes. FPW-014 begins and ends with 寅 as the life palace branch. Between those two instants the life palace visits all twelve branches. Checking every minute produces 36 intervals when all twelve fields and clock breaks are included.

[FPW-014](https://prcrecluse.github.io/fatepal/birth-time/#FPW-014)

### Can one second matter?

At 23:00 in FPW-016 the two corrected clocks read 22:59:59 and 23:00:00. The day and two-hour period differ. FPW-017 straddles midnight within the same two-hour period. In FPW-015 at noon in Apia the clocks differ by a full date because their longitude corrections handle the date line differently. The warning preserves both values.

[FPW-016](https://prcrecluse.github.io/fatepal/birth-time/#FPW-016)

## 17 reproducible examples

The example table counts civil minutes first, then actual chart instants. An em dash means there were too few instants to compare. Click an ID to load the complete record.

| Example | Choose a window | Local clock | Clock minutes | Chart instants | fields stay the same |
| --- | --- | --- | --- | --- | --- |
| [FPW-001](https://prcrecluse.github.io/fatepal/birth-time/#FPW-001) | Day change at 23:00 | 2024-02-29 · 22:45–23:15 | 31 | 31 | 6 / 12 |
| [FPW-002](https://prcrecluse.github.io/fatepal/birth-time/#FPW-002) | Day change at midnight | 2024-02-29 · 22:45–23:15 | 31 | 31 | 9 / 12 |
| [FPW-003](https://prcrecluse.github.io/fatepal/birth-time/#FPW-003) | New York · clock rollback | 2021-11-07 · 01:20–01:40 | 21 | 42 | 11 / 12 |
| [FPW-004](https://prcrecluse.github.io/fatepal/birth-time/#FPW-004) | New York · solar correction | 2021-11-07 · 01:20–01:40 | 21 | 42 | 7 / 12 |
| [FPW-005](https://prcrecluse.github.io/fatepal/birth-time/#FPW-005) | New York · spring gap | 2021-03-14 · 01:55–03:05 | 71 | 11 | 8 / 12 |
| [FPW-006](https://prcrecluse.github.io/fatepal/birth-time/#FPW-006) | Entirely inside the gap | 2021-03-14 · 02:15–02:20 | 6 | 0 | — |
| [FPW-007](https://prcrecluse.github.io/fatepal/birth-time/#FPW-007) | Lord Howe · 30 min back | 2024-04-07 · 01:15–02:15 | 61 | 91 | 12 / 12 |
| [FPW-008](https://prcrecluse.github.io/fatepal/birth-time/#FPW-008) | Lord Howe · 30 min forward | 2024-10-06 · 01:45–02:45 | 61 | 31 | 11 / 12 |
| [FPW-009](https://prcrecluse.github.io/fatepal/birth-time/#FPW-009) | Kathmandu · solar correction | 2024-01-12 · 06:45–07:15 | 31 | 31 | 8 / 12 |
| [FPW-010](https://prcrecluse.github.io/fatepal/birth-time/#FPW-010) | Start of Spring | 2024-02-04 · 16:10–16:45 | 36 | 36 | 9 / 12 |
| [FPW-011](https://prcrecluse.github.io/fatepal/birth-time/#FPW-011) | Taipei · across midnight | 2024-02-29 · 23:45–00:15 | 31 | 31 | 8 / 12 |
| [FPW-012](https://prcrecluse.github.io/fatepal/birth-time/#FPW-012) | Apia · a skipped date | 2011-12-30 · 00:00–23:59 | 1440 | 0 | — |
| [FPW-013](https://prcrecluse.github.io/fatepal/birth-time/#FPW-013) | Nepal · offset change | 1986-01-01 · 00:00–00:29 | 30 | 15 | 12 / 12 |
| [FPW-014](https://prcrecluse.github.io/fatepal/birth-time/#FPW-014) | Birth date only | 2024-02-29 · 00:00–23:59 | 1440 | 1440 | 5 / 12 |
| [FPW-015](https://prcrecluse.github.io/fatepal/birth-time/#FPW-015) | Apia · choice of solar date | 2011-12-31 · 11:59–12:01 | 3 | 3 | 12 / 12 |
| [FPW-016](https://prcrecluse.github.io/fatepal/birth-time/#FPW-016) | One second at 23:00 | 2024-02-29 · 22:59–23:01 | 3 | 3 | 6 / 12 |
| [FPW-017](https://prcrecluse.github.io/fatepal/birth-time/#FPW-017) | One second at midnight | 2024-02-29 · 23:59–00:01 | 3 | 3 | 9 / 12 |

## How it works

Choose the recorded local date, both clock endpoints, time zone and coordinates. A named zone follows the time-zone rules on your device. A fixed offset bypasses zone changes. Missing seconds use :00. Equal endpoints request one clock label. An earlier end crosses midnight. The limit is 1,440 local labels.

For each label, retain every UTC instant that round-trips to it, then sort by UTC. A repeated label can produce two rows. A nonexistent label produces none. Historical offsets with seconds or outside −12 to +14 hours are listed and excluded. No rounding or probability weights are applied.

Each row compares four pillars, Zi Wei placement date, life and body branches, life palace stars and the signs of the ascendant, midheaven, Sun and Moon. A new interval begins at a field change, offset or occurrence change, or a discontinuity in UTC. Degrees can move within a sign.

The 39 chapters track the first change in wording separately from the fields cited in that edition. The 147 rules track status counts. A rule can stay matched while its supporting values change. Select one of the 83 Zi Wei rules to check its raw values. Historical events required by a rule remain unspecified.

In the 17 examples, 3,320 wall-clock labels include 1,551 gaps and 72 repeats. The 1,841 rows cover 1,716 distinct UTC instants. The same instant can appear in more than one example. The two chart clocks disagree on the effective day in five rows. Using one common reference clock for a sensitivity check gives 69 intervals instead of the original 71.

Wording and evidence are compared independently. Chinese uses the original text before script conversion. English uses its own notes and the fields cited in those notes.

Each sample uses second zero of one local minute. Results depend on the time-zone database and chart settings. They cannot establish a birth time or an event probability. Interpretations are for cultural study and have no established predictive validity.

## Source data

- [JSON · summary.json](https://prcrecluse.github.io/fatepal/birth-time/summary.json)
- [CSV · observations.csv](https://prcrecluse.github.io/fatepal/birth-time/observations.csv)
- [JSONL · changes.jsonl](https://prcrecluse.github.io/fatepal/birth-time/changes.jsonl)
- [SHA-256 · SHA256SUMS](https://prcrecluse.github.io/fatepal/birth-time/SHA256SUMS)
- [Parquet · observations.parquet](https://prcrecluse.github.io/fatepal/birth-time/parquet/observations.parquet)
- [Parquet · windows.parquet](https://prcrecluse.github.io/fatepal/birth-time/parquet/windows.parquet)
- [Parquet · SHA-256](https://prcrecluse.github.io/fatepal/birth-time/parquet/SHA256SUMS)
- [Hugging Face Datasets · Method and limitations](https://github.com/PRCrecluse/fatepal/blob/main/huggingface/windows/README.md)
- [Method and limitations](https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/README.md)
- [Skyfield · DE421](https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/reference/README.md)

## Sources and licenses

FatePal selected the examples and built the calculator and verification scripts. Chart readings and rules adapt OpenFate sources. Code is MIT. Example rows and adapted readings are CC BY 4.0. Third-party components retain their licenses.

- [MCP · inspect_birth_minute](https://prcrecluse.github.io/fatepal/mcp/)
- [JSON · FPW-001–017 · SHA-256](https://prcrecluse.github.io/fatepal/birth-time/cases/index.json)
- [Why can two charts share the Zi hour but differ on the day?](https://fatepal.ai/en/learn/calendar/zi-hour-rollover)
- [How do I convert a recorded time to mean and apparent solar time?](https://fatepal.ai/en/learn/calendar/mean-apparent-solar-time)
- [Source · scan.mjs](https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/scan.mjs)
- [IANA · Time Zone Database](https://www.iana.org/time-zones)
- [Python · zoneinfo](https://docs.python.org/3/library/zoneinfo.html)
- [PEP 495 · Local time disambiguation](https://peps.python.org/pep-0495/)
- [IANA · Pacific/Apia & Australia/Lord_Howe](https://data.iana.org/time-zones/tzdb/australasia)
- [IANA · Asia/Kathmandu](https://data.iana.org/time-zones/tzdb/asia)
- [OpenFate · BaZi](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0)
- [OpenFate · Zi Wei Dou Shu](https://github.com/openfate-ai/ziwei-engine/releases/tag/corpus-v1.0.0)
- [OpenFate · Western astrology](https://github.com/openfate-ai/astrology-engine/releases/tag/corpus-v1.0.0)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [FatePal · NOTICE](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)
- [Use apparent solar time for BaZi and Zi Wei](https://prcrecluse.github.io/fatepal/solar-time/)
- [BaZi · Hour pillar](https://prcrecluse.github.io/fatepal/pillars/)
- [Chart Lab](https://prcrecluse.github.io/fatepal/)
- [GitHub · FatePal](https://github.com/PRCrecluse/fatepal)

FatePal · Study version 1.0.0
