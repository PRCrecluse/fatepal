# Four Pillars reverse lookup

Which minutes give the same year, month, day and hour pillars? Search a known time span and check both ends of each match.

[Open the calculator](https://prcrecluse.github.io/fatepal/reverse-bazi/) · [English](https://prcrecluse.github.io/fatepal/reverse-bazi/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/reverse-bazi/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/reverse-bazi/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/reverse-bazi/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/reverse-bazi/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/reverse-bazi/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/reverse-bazi/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/reverse-bazi/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/reverse-bazi/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/reverse-bazi/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/reverse-bazi/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/reverse-bazi/index.md)

FatePal Pillar Index · [Four Pillars reverse lookup, 1900–2099 · 120° E · UTC+08:00 · No daylight saving](https://prcrecluse.github.io/fatepal/pillar-index/)

## Search settings

Enter four pairs in year, month, day and hour order. Give a longitude from −180° to 180°, with west negative. Choose either a fixed offset such as +08:00, including any daylight adjustment, or a named zone such as America/New_York.

Include both endpoints. Up to 366 days in 1901–2098. The optional minute check must fall inside the range.

The range and the optional minute check always use local civil time. The BaZi clock determines the pillars. Switch the start of the day between midnight and 23:00 on that clock. A solar term can also change the year or month inside an hour.

Intervals are sorted by UTC and split when the offset, occurrence or number of candidates changes. The tool calls chart() again at each endpoint and each supported minute you select to verify the UTC instant, BaZi clock and four pillars. The adapter uses fixed test values for gender and latitude. Those values do not determine these pillars.

A repeated minute counts once on the clock and can point to two UTC instants. A skipped minute has no instant.

## Worked example

At 120° E and UTC+08:00 on 15 June 1995, the civil clock reads 09:37 when the apparent solar clock reads 09:36:44. Search for 乙亥 壬午 丁丑 乙巳 with the day starting at 23:00.

```json
{
  "pillars": "乙亥 壬午 丁丑 乙巳",
  "from": "1995-06-15T08:30",
  "to": "1995-06-15T11:30",
  "longitude": 120,
  "solar": false,
  "midnight": false,
  "offset": 8,
  "probe": "1995-06-15T09:37"
}
```

### Check the first and last minute

| Local minute | UTC | BaZi time | Four Pillars |
| --- | --- | --- | --- |
| 1995-06-15 09:00 | 1995-06-15 01:00:00Z | 1995-06-15 09:00:00 | 乙亥 壬午 丁丑 乙巳 |
| 1995-06-15 10:59 | 1995-06-15 02:59:00Z | 1995-06-15 10:59:00 | 乙亥 壬午 丁丑 乙巳 |

## What changes the answer?

### One minute can cross an hour boundary

| BaZi clock | Matching local time | Clock at 09:37 |
| --- | --- | --- |
| Civil time | 09:00–10:59 | 09:37:00 |
| Apparent solar time | 09:01–11:00 | 09:36:44 |

Each local minute is tested at second zero. In the full 1995 civil search, 09:00 and 10:00 are the only matches on the hour, yet 120 whole minutes fit. The test minute 09:37 has no special priority.

### Why does 01:30 appear twice?

On 3 November 2024 in New York, both occurrences of 01:30 give 甲辰 甲戌 辛未 己丑 on the civil clock. At longitude −74.006°, the solar clock gives a different hour pillar on the first occurrence.

| UTC offset | UTC | Apparent solar time | Hour pillar |
| --- | --- | --- | --- |
| UTC−04:00 | 05:30 | 00:50:27 | 戊子 |
| UTC−05:00 | 06:30 | 01:50:27 | 己丑 |

From 00:30 through 03:15, 120 matching local minutes give 180 matching instants on the civil clock. Solar time gives 100 minutes and 120 instants. On 10 March that year, 02:30 was skipped. A fixed offset cannot detect either change.

## Time-zone data and precision

The browser applies its own time-zone history and does not expose the database version here. Results can vary by device. To require the same version for a repeat calculation, use the command-line tool with requiredTzdb. The resolver samples every 30 minutes up to 36 hours on each side, so a short historical offset could be missed.

Offsets must be whole minutes from UTC−12 to UTC+14. A historical offset measured in seconds stays unrounded and untested. The longitude and zone are your assumptions. There is no location lookup. A match at second zero says nothing about later seconds in the minute.

## Local use and privacy

Save the original HTML file before entering data to use it offline. The calculation runs in a browser worker. Clear the form when finished on a shared screen. Language, Markdown and source links open other pages and do not carry your entries.

The examples are synthetic. A calendar match cannot establish an exact birth minute or identify a person. Use the comparison for cultural and calendar study only.

## Reproduce the annual example

From a FatePal checkout with the locked dependencies installed, run the following commands using Node.js 20 or later.

```sh
node experiments/pillar-reverse/run.mjs < experiments/pillar-reverse/example.json
node experiments/pillar-reverse/verify.mjs
```

## Sources and open-source credits

FatePal contributors added a minute-by-minute search to OpenFate’s whole-hour example. The same calendar engine checks each endpoint. Code is licensed under MIT. Examples, explanations and adapted chart fields are available under CC BY 4.0.

FatePal Chart Lab 1.5.0 · OpenFate Engineering / OpenFate · BaZi Engine 2.2.0 · True Solar Time 4.0.2 · 6tail / lunar-javascript 1.7.7

- [Source · reversePillars](https://github.com/PRCrecluse/fatepal/tree/main/experiments/pillar-reverse)
- [Reference calculations](https://github.com/PRCrecluse/fatepal/blob/main/experiments/pillar-reverse/observations.json)
- [OpenFate MCP 0.8.0](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L138-L184)
- [FatePal · NOTICE](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)
- [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [Compare a birth-time window](https://prcrecluse.github.io/fatepal/birth-time/)
