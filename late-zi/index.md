# Can midnight still belong to yesterday?

In FPW-017, apparent solar correction turns 00:00 into 23:59:59 on the previous date. The chart and a text-only check now use different day stems for the same Zi hour.

[Open a row · FPW-017](https://prcrecluse.github.io/fatepal/late-zi/#FPW-017-1)

[English](https://prcrecluse.github.io/fatepal/late-zi/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/index.md)

## Read the three minutes together

The longitude of 123.095° E is a synthetic point in the Asia/Shanghai time zone. At this point the net correction rounds to −1 second. Adjacent observations are one minute apart.

| Local | BaZi clock | Day | Hour | From day |
| --- | --- | --- | --- | --- |
| [2024-02-29 23:59](https://prcrecluse.github.io/fatepal/late-zi/#FPW-017-0) | 2024-02-29 23:58:59 | 癸亥 | 甲子 | 壬子 |
| [2024-03-01 00:00](https://prcrecluse.github.io/fatepal/late-zi/#FPW-017-1) | 2024-02-29 23:59:59 | 癸亥 | 甲子 | 壬子 |
| [2024-03-01 00:01](https://prcrecluse.github.io/fatepal/late-zi/#FPW-017-2) | 2024-03-01 00:00:59 | 甲子 | 甲子 | 甲子 |

## Why does the checker propose 壬子?

The printed day is 癸亥. A Zi hour derived from 癸 begins with 壬. Chart Lab uses the next stem 甲 for the late Zi hour here, yielding 甲子. At 00:01 local, the corrected date advances and both calculations give 甲子. Check the chart settings before changing a recorded pillar.

[Check these pillars](https://fatepal.ai/en/developers/examples) · [How day boundaries work](https://fatepal.ai/en/learn/calendar/zi-hour-rollover)

## How many different cases are there?

Across 17 windows, 93 of 1,841 rows call for review. Four windows overlap. Counting distinct UTC instants gives 61. Counting distinct strings gives one, 甲辰 丙寅 癸亥 甲子. These counts describe synthetic examples and say nothing about population frequency.

## Check against reverse lookup

Four matching reverse queries recover the same 16, 15, 60 and 2 observations. The indices start at zero inside each window. A text warning can coexist with a valid clock match.

| Window | Row range | Matches | Reverse query |
| --- | --- | --- | --- |
| [FPW-002](https://prcrecluse.github.io/fatepal/late-zi/#FPW-002-15) | 15–30 | 16 | [FPW-002.2](https://prcrecluse.github.io/fatepal/datasets/#pillar_reverse) |
| [FPW-011](https://prcrecluse.github.io/fatepal/late-zi/#FPW-011-0) | 0–14 | 15 | [FPW-011.1](https://prcrecluse.github.io/fatepal/datasets/#pillar_reverse) |
| [FPW-014](https://prcrecluse.github.io/fatepal/late-zi/#FPW-014-1380) | 1380–1439 | 60 | [FPW-014.13](https://prcrecluse.github.io/fatepal/datasets/#pillar_reverse) |
| [FPW-017](https://prcrecluse.github.io/fatepal/late-zi/#FPW-017-0) | 0–1 | 2 | [FPW-017.1](https://prcrecluse.github.io/fatepal/datasets/#pillar_reverse) |

## Can you use the recorded hour alone?

No. In FPX-036-B the recorded time is 23:04, but correction moves it to 22:29:46. It passes. In FPW-017 row 1 the local hour is 00 and the corrected hour is 23. It calls for review. Use the clock selected for that chart.

## The same check on 168 chart pairs

35 of the 336 sides across 31 pairs call for review. They contain 24 distinct pillar strings. Repeating the check at all 60 seconds of each input minute gives 2,100 review rows among 20,160. Each flagged side is counted 60 times. The second grid does not add 2,100 independent charts.

## Compare each window

| Window | Zone | Local interval | Day starts | Rows | Review |
| --- | --- | --- | --- | --- | --- |
| [FPW-001](https://prcrecluse.github.io/fatepal/late-zi/#FPW-001-0) | Asia/Shanghai | 2024-02-29 22:45–23:15 | 23:00 | 31 | 0 |
| [FPW-002](https://prcrecluse.github.io/fatepal/late-zi/#FPW-002-0) | Asia/Shanghai | 2024-02-29 22:45–23:15 | 00:00 | 31 | 16 |
| [FPW-003](https://prcrecluse.github.io/fatepal/late-zi/#FPW-003-0) | America/New_York | 2021-11-07 01:20–01:40 | 00:00 | 42 | 0 |
| [FPW-004](https://prcrecluse.github.io/fatepal/late-zi/#FPW-004-0) | America/New_York | 2021-11-07 01:20–01:40 | 00:00 | 42 | 0 |
| [FPW-005](https://prcrecluse.github.io/fatepal/late-zi/#FPW-005-0) | America/New_York | 2021-03-14 01:55–03:05 | 00:00 | 11 | 0 |
| [FPW-006](https://prcrecluse.github.io/fatepal/late-zi/#FPW-006-0) | America/New_York | 2021-03-14 02:15–02:20 | 00:00 | 0 | 0 |
| [FPW-007](https://prcrecluse.github.io/fatepal/late-zi/#FPW-007-0) | Australia/Lord_Howe | 2024-04-07 01:15–02:15 | 00:00 | 91 | 0 |
| [FPW-008](https://prcrecluse.github.io/fatepal/late-zi/#FPW-008-0) | Australia/Lord_Howe | 2024-10-06 01:45–02:45 | 00:00 | 31 | 0 |
| [FPW-009](https://prcrecluse.github.io/fatepal/late-zi/#FPW-009-0) | Asia/Kathmandu | 2024-01-12 06:45–07:15 | 00:00 | 31 | 0 |
| [FPW-010](https://prcrecluse.github.io/fatepal/late-zi/#FPW-010-0) | Asia/Shanghai | 2024-02-04 16:10–16:45 | 00:00 | 36 | 0 |
| [FPW-011](https://prcrecluse.github.io/fatepal/late-zi/#FPW-011-0) | Asia/Taipei | 2024-02-29 23:45–00:15 | 00:00 | 31 | 15 |
| [FPW-012](https://prcrecluse.github.io/fatepal/late-zi/#FPW-012-0) | Pacific/Apia | 2011-12-30 00:00–23:59 | 00:00 | 0 | 0 |
| [FPW-013](https://prcrecluse.github.io/fatepal/late-zi/#FPW-013-0) | Asia/Kathmandu | 1986-01-01 00:00–00:29 | 00:00 | 15 | 0 |
| [FPW-014](https://prcrecluse.github.io/fatepal/late-zi/#FPW-014-0) | Asia/Shanghai | 2024-02-29 00:00–23:59 | 00:00 | 1440 | 60 |
| [FPW-015](https://prcrecluse.github.io/fatepal/late-zi/#FPW-015-0) | Pacific/Apia | 2011-12-31 11:59–12:01 | 00:00 | 3 | 0 |
| [FPW-016](https://prcrecluse.github.io/fatepal/late-zi/#FPW-016-0) | Asia/Shanghai | 2024-02-29 22:59–23:01 | 23:00 | 3 | 0 |
| [FPW-017](https://prcrecluse.github.io/fatepal/late-zi/#FPW-017-1) | Asia/Shanghai | 2024-02-29 23:59–00:01 | 00:00 | 3 | 2 |

## Reproduce and cite

FatePal contributors, Late Zi study v1. Derived from eight frozen test tables in six FatePal collections. The Four Pillars Checks fixtures are separate controls. Cite the window ID and row, UTC instant, clock choice and day boundary. These are checks of software conventions, without claims about future events.

- [Study and code](https://github.com/PRCrecluse/fatepal/blob/main/experiments/late-zi/README.md)
- [Minute rows · CSV](https://prcrecluse.github.io/fatepal/late-zi/observations.csv)
- [Counts · JSON](https://prcrecluse.github.io/fatepal/late-zi/summary.json)
- [Four Pillars checker](https://github.com/PRCrecluse/fatepal-bazi-check)
- [Source tables](https://prcrecluse.github.io/fatepal/datasets/#observations)
- [Attribution](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)
- [Nine city cases](https://github.com/PRCrecluse/fatepal/blob/main/docs/places/city-pillars.md)

Credit for derived data · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
