# BaZi & Zi Wei tools for local MCP · FatePal

Run 18 BaZi, Zi Wei Dou Shu and Western astrology tools with Node.js. Reproduce a sample and check each answer against the fields the server returned.

[Tool guide](https://prcrecluse.github.io/fatepal/local-tools/) · [Download offline ZIP](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip) · [JSON](https://prcrecluse.github.io/fatepal/local-tools/catalog.json) · [Input schemas](https://prcrecluse.github.io/fatepal/local-tools/tools.json)

## What changes in ten minutes?

Use apparent solar time on 4 April 2024 at 120° E, UTC+08:00. The work prompt takes three forms across ten possible minutes. One follow-up question stays the same even as its supporting fields change every minute.

At your last handoff, which steps got noticed?

- A · 15:00–15:02 · Allocating scarce resources / Checking a decision against a trusted guide
- B · 15:03–15:05 · Preparing a draft others could reuse / Checking a decision against a trusted guide
- C · 15:06–15:09 · Preparing a draft others could reuse / Splitting a task evenly with a colleague

[View this example](https://prcrecluse.github.io/fatepal/local-tools/#local_birth_time_report)

## Privacy and limits

The examples use synthetic data. The server works offline. Your client may store or forward a request. Use a trusted client, get consent and leave out names. A chart cannot establish a birth time or predict an event.

## Can the same Four Pillars give two Midheaven angles?

New York · 2021-11-07 · America/New_York

Both occurrences of 01:30 in New York give the same four pillars using civil time. The Midheaven moves from 57.4125° to 71.6983°. The two clock readings are an hour apart in UTC.

| Recorded time | BaZi clock | Four Pillars | Midheaven |
| --- | --- | --- | --- |
| 01:30 UTC−04:00 | 01:30:00 | 辛丑 戊戌 己未 乙丑 | 57.4125° |
| 01:30 UTC−05:00 | 01:30:00 | 辛丑 戊戌 己未 乙丑 | 71.6983° |

Compare this city

```sh
node check.mjs --city new-york
```

[Replay file · JSONL](https://prcrecluse.github.io/fatepal/local-tools/cities/new-york.jsonl) · [Request · JSON](https://prcrecluse.github.io/fatepal/local-tools/cities.json) · [Code and sample data](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/local-tools/cities.mjs)

## Get started

Unzip the download. From that folder, use Node.js 20 or newer to run one synthetic example or check the whole set. No package installation or API key is required.

Run one example

```sh
node check.mjs local_birth_time_report
```

Check all 18

```sh
node check.mjs
```

Read paths from result.structuredContent. A count gives the length of an array. The command prints the full structured result. Raw fields keep the language of the request or engine. The 71 checks apply to these examples.

## Choose tools

The server starts with seven tools only when you pass the first flag. Choose extra groups below. For a stdio client, supply absolute paths to Node and fatepal.mjs. Pass each flag as a separate argument. This page never starts a process.

```sh
node fatepal.mjs --allow-local-inputs
```

- Core tools (7) · `--allow-local-inputs`
- Personal comparison (+1) · `--allow-personal-reports`
- Chart studies (+3) · `--allow-chart-studies`
- Timing (+6) · `--allow-timing`
- Uncertain birth time (+1) · `--allow-birth-time-report`

## Core tools

### 01 · Which 01:30 occurred in New York?

On 7 November 2021 the clocks showed 01:30 twice, at 05:30 and 06:30 UTC. Keep both candidates until you have evidence for one offset.

[`local_resolve_time`](https://prcrecluse.github.io/fatepal/local-tools/#local_resolve_time)

Run one example

```sh
node check.mjs local_resolve_time
```

Expected fields · `result.structuredContent`

- `/status` → `"fold"`
- `/candidates/0/utc` → `"2021-11-07T05:30:00Z"`
- `/candidates/1/utc` → `"2021-11-07T06:30:00Z"`

Request

```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "local_resolve_time",
    "arguments": {
      "local": "2021-11-07T01:30",
      "timeZone": "America/New_York"
    }
  }
}
```

Minimum command

```sh
node fatepal.mjs --allow-local-inputs
```

[Source line 5](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L5) · [Replay file · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_resolve_time.jsonl)

### 02 · Can I look up a Zi Wei chapter without birth data?

Yes. The Zi Wei catalog lists 13 chapters and 83 rule IDs. The first chapter has the ID life. Choose a chapter before you supply chart inputs.

[`local_catalog`](https://prcrecluse.github.io/fatepal/local-tools/#local_catalog)

Run one example

```sh
node check.mjs local_catalog
```

Expected fields · `result.structuredContent`

- `/system` → `"ziwei"`
- Count `/chapters` → `13`
- Count `/rules` → `83`
- `/chapters/0/id` → `"life"`

Request

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_catalog",
    "arguments": {
      "system": "ziwei"
    }
  }
}
```

Minimum command

```sh
node fatepal.mjs --allow-local-inputs
```

[Source line 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L4) · [Replay file · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_catalog.jsonl)

### 03 · What if I select the earlier occurrence?

With UTC−04:00 the chart uses the first instant. The four pillars are 辛丑 戊戌 己未 乙丑, the life palace sits in 戌 and the rising sign is Virgo.

[`local_chart`](https://prcrecluse.github.io/fatepal/local-tools/#local_chart)

Run one example

```sh
node check.mjs local_chart
```

Expected fields · `result.structuredContent`

- `/zoneChecks/input/occurrence` → `1`
- `/summary/pillars` → `"辛丑 戊戌 己未 乙丑"`
- `/summary/lifeBranch` → `"戌"`
- `/summary/ascendantSign` → `"Virgo"`

Request

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "local_chart",
    "arguments": {
      "input": {
        "date": "2021-11-07",
        "time": "01:30",
        "gender": "female",
        "longitude": -74.006,
        "latitude": 40.7128,
        "offset": -4,
        "solar": false,
        "midnight": true,
        "timeZone": "America/New_York"
      },
      "includeClocks": true,
      "includeCycle": true
    }
  }
}
```

Minimum command

```sh
node fatepal.mjs --allow-local-inputs
```

[Source line 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L7) · [Replay file · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_chart.jsonl)

### 04 · Why does chapter one mention two stars?

The life palace at 丑 contains 太陽 and 太陰. The cited fields identify both stars and the branch. Check the rule ID before applying this explanation to another chart.

[`local_chapter`](https://prcrecluse.github.io/fatepal/local-tools/#local_chapter)

Run one example

```sh
node check.mjs local_chapter
```

Expected fields · `result.structuredContent`

- `/chapter` → `1`
- `/fields/~1palaces~111~1branch` → `"丑"`
- `/fields/~1palaces~111~1stars` → `["太陽","太陰"]`
- `/rule` → `"zw.life.seat.太陽+太陰.change"`

Request

```json
{
  "jsonrpc": "2.0",
  "id": 7,
  "method": "tools/call",
  "params": {
    "name": "local_chapter",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "time": "09:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "system": "ziwei",
      "chapter": 1,
      "language": "both"
    }
  }
}
```

Minimum command

```sh
node fatepal.mjs --allow-local-inputs
```

[Source line 8](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L8) · [Replay file · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_chapter.jsonl)

### 05 · Did the chart form a Grand Trine?

No. There are zero matches and three failed checks for the closest candidate. Its proximity alone does not satisfy the rule.

[`local_rule`](https://prcrecluse.github.io/fatepal/local-tools/#local_rule)

Run one example

```sh
node check.mjs local_rule
```

Expected fields · `result.structuredContent`

- `/result/id` → `"grand-trine"`
- `/result/status` → `"miss"`
- Count `/result/instances` → `0`
- Count `/evidence/failedChecks` → `3`

Request

```json
{
  "jsonrpc": "2.0",
  "id": 8,
  "method": "tools/call",
  "params": {
    "name": "local_rule",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "time": "09:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "system": "western",
      "rule": "grand-trine"
    }
  }
}
```

Minimum command

```sh
node fatepal.mjs --allow-local-inputs
```

[Source line 9](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L9) · [Replay file · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_rule.jsonl)

### 06 · Which branches led to the relationship prompt?

The selected interaction pairs the day branch 丑 with the hour branch 未. The pointer leads back to this clash within one chart. It does not measure a couple’s compatibility.

[`local_relationship`](https://prcrecluse.github.io/fatepal/local-tools/#local_relationship)

Run one example

```sh
node check.mjs local_relationship
```

Expected fields · `result.structuredContent`

- `/rule/ruleId` → `"day-hour-clash"`
- `/selected/0/id` → `"CLASH:day:丑|hour:未"`
- `/selected/0/pointer` → `"/interactions/0/id"`

Request

```json
{
  "jsonrpc": "2.0",
  "id": 11,
  "method": "tools/call",
  "params": {
    "name": "local_relationship",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "time": "13:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      }
    }
  }
}
```

Minimum command

```sh
node fatepal.mjs --allow-local-inputs
```

[Source line 12](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L12) · [Replay file · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_relationship.jsonl)

### 07 · Can a chapter keep the same wording when a field changes?

Yes. Moving from 09:37 to 13:37 changes the evidence behind the English BaZi relationship chapter. Its wording stays the same.

[`local_compare_chapter`](https://prcrecluse.github.io/fatepal/local-tools/#local_compare_chapter)

Run one example

```sh
node check.mjs local_compare_chapter
```

Expected fields · `result.structuredContent`

- `/id` → `"love"`
- `/readings/en/kind` → `"evidence-only"`
- `/readings/en/changed/reading` → `false`
- `/readings/en/changed/evidence` → `true`

Request

```json
{
  "jsonrpc": "2.0",
  "id": 13,
  "method": "tools/call",
  "params": {
    "name": "local_compare_chapter",
    "arguments": {
      "left": {
        "date": "1995-06-15",
        "time": "09:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "right": {
        "date": "1995-06-15",
        "time": "13:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "system": "bazi",
      "chapter": 4,
      "language": "en"
    }
  }
}
```

Minimum command

```sh
node fatepal.mjs --allow-local-inputs
```

[Source line 14](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L14) · [Replay file · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_compare_chapter.jsonl)

## Personal comparison

### 08 · What changes if the day starts at 23:00?

At 23:36, switch the day boundary from midnight to 23:00. Five observations in the work report stay fixed and five change. The day stem moves from 壬 to 癸.

[`local_personal_report`](https://prcrecluse.github.io/fatepal/local-tools/#local_personal_report)

Run one example

```sh
node check.mjs local_personal_report
```

Expected fields · `result.structuredContent`

- `/comparison/changedInputs` → `["midnight"]`
- Count `/comparison/stable` → `5`
- Count `/comparison/changed` → `5`
- `/comparison/changed/0` → `"日干 · 壬 → 癸"`

Request

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_personal_report",
    "arguments": {
      "topic": "work",
      "language": "zh-CN",
      "left": {
        "date": "2016-06-19",
        "time": "23:36",
        "gender": "male",
        "longitude": 120,
        "latitude": 30.25,
        "offset": 8,
        "solar": false,
        "midnight": true
      },
      "right": {
        "date": "2016-06-19",
        "time": "23:36",
        "gender": "male",
        "longitude": 120,
        "latitude": 30.25,
        "offset": 8,
        "solar": false,
        "midnight": false
      }
    }
  }
}
```

Minimum command

```sh
node fatepal.mjs --allow-local-inputs --allow-personal-reports
```

[Source line 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-personal-report.jsonl#L4) · [Replay file · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_personal_report.jsonl)

## Chart studies

### 09 · Which minutes match all four pillars?

Of 181 minutes from 08:30 through 11:30, exactly 120 match. The zero-based offsets 30 through 149 correspond to 09:00 through 10:59 inclusive.

[`local_reverse_pillars`](https://prcrecluse.github.io/fatepal/local-tools/#local_reverse_pillars)

Run one example

```sh
node check.mjs local_reverse_pillars
```

Expected fields · `result.structuredContent`

- `/coverage/checked` → `181`
- `/coverage/matchingMinutes` → `120`
- `/matches/0/fromMinute` → `30`
- `/matches/0/toMinute` → `149`

Request

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_reverse_pillars",
    "arguments": {
      "input": {
        "pillars": "乙亥 壬午 丁丑 乙巳",
        "from": "1995-06-15T08:30",
        "to": "1995-06-15T11:30",
        "longitude": 120,
        "solar": false,
        "midnight": false,
        "offset": 8,
        "probe": "1995-06-15T09:37"
      },
      "language": "en"
    }
  }
}
```

Minimum command

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[Source line 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L4) · [Replay file · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_reverse_pillars.jsonl)

### 10 · Do the life and body palaces coincide?

Here both have index 4. Read entry 4 in the zero-based array. Its branch is 午 and its principal star is 七殺.

[`local_ziwei_palaces`](https://prcrecluse.github.io/fatepal/local-tools/#local_ziwei_palaces)

Run one example

```sh
node check.mjs local_ziwei_palaces
```

Expected fields · `result.structuredContent`

- `/lifePalaceIndex` → `4`
- `/bodyPalaceIndex` → `4`
- `/palaces/4/branch` → `"午"`
- `/palaces/4/majorStars/0/name` → `"七殺"`

Request

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "local_ziwei_palaces",
    "arguments": {
      "input": {
        "date": "2016-06-19",
        "time": "23:36",
        "gender": "male",
        "longitude": 120,
        "latitude": 30.25,
        "offset": 8,
        "solar": false,
        "midnight": true
      },
      "language": "en"
    }
  }
}
```

Minimum command

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[Source line 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L7) · [Replay file · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_ziwei_palaces.jsonl)

### 11 · Does Venus move when I change house systems?

Its longitude stays fixed. Whole Sign places Venus in the third house. Equal houses put it in the second because the starting cusp differs.

[`local_compare_houses`](https://prcrecluse.github.io/fatepal/local-tools/#local_compare_houses)

Run one example

```sh
node check.mjs local_compare_houses
```

Expected fields · `result.structuredContent`

- `/trace/body` → `"Venus"`
- `/trace/wholeSign/house` → `3`
- `/trace/equal/house` → `2`
- `/trace/changed` → `true`

Request

```json
{
  "jsonrpc": "2.0",
  "id": 9,
  "method": "tools/call",
  "params": {
    "name": "local_compare_houses",
    "arguments": {
      "input": {
        "datetime": "2024-04-09T02:00:00+08:00",
        "latitude": 25.033,
        "longitude": 121.5654
      },
      "language": "en",
      "body": "Venus"
    }
  }
}
```

Minimum command

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[Source line 10](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L10) · [Replay file · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_compare_houses.jsonl)

## Timing

### 12 · Why are there three periods in the 2002 calculation?

The year changes from 辛巳 to 壬午 before the first luck cycle, 癸未, begins. Those two transitions divide the year into three segments.

[`local_luck_cycle`](https://prcrecluse.github.io/fatepal/local-tools/#local_luck_cycle)

Run one example

```sh
node check.mjs local_luck_cycle
```

Expected fields · `result.structuredContent`

- `/study/bazi/status` → `"CALCULATED"`
- `/study/bazi/first/ganZhi` → `"癸未"`
- `/study/bazi/first/version` → `"DAYUN_SECOND_V2"`
- Count `/study/bazi/segments` → `3`

Request

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_luck_cycle",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "query": {
        "year": 2002,
        "termOffset": 8
      }
    }
  }
}
```

Minimum command

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Source line 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L4) · [Replay file · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_luck_cycle.jsonl)

### 13 · Which monthly layer applies on 8 August 2025?

At nominal age 31 the monthly layer has index 9 and the pair 癸未. Read its stem and branch separately from the natal palace at that index.

[`local_ziwei_timing`](https://prcrecluse.github.io/fatepal/local-tools/#local_ziwei_timing)

Run one example

```sh
node check.mjs local_ziwei_timing
```

Expected fields · `result.structuredContent`

- `/study/ziwei/nominalAge` → `31`
- `/study/ziwei/layers/monthly/index` → `9`
- `/study/ziwei/layers/monthly/stem` → `"癸"`
- `/study/ziwei/layers/monthly/branch` → `"未"`

Request

```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "local_ziwei_timing",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "date": "2025-08-08",
      "language": "zh-TW"
    }
  }
}
```

Minimum command

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Source line 5](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L5) · [Replay file · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_ziwei_timing.jsonl)

### 14 · Is the Sun approaching the natal Jupiter position?

Yes. The transiting Sun is already within the allowed orb of conjunction. The phase is applying, so the angular separation is still narrowing.

[`local_transit_aspects`](https://prcrecluse.github.io/fatepal/local-tools/#local_transit_aspects)

Run one example

```sh
node check.mjs local_transit_aspects
```

Expected fields · `result.structuredContent`

- `/study/western/rows/0/id` → `"Sun:conjunction:Jupiter"`
- `/study/western/rows/0/inOrb` → `true`
- `/study/western/rows/0/phase` → `"applying"`

Request

```json
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "local_transit_aspects",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "target": {
        "date": "2002-12-01",
        "time": "13:00:00",
        "offset": 8,
        "transit": "Sun",
        "natal": "Jupiter",
        "aspect": "conjunction",
        "orb": 6
      },
      "language": "en"
    }
  }
}
```

Minimum command

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Source line 6](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L6) · [Replay file · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_transit_aspects.jsonl)

### 15 · Which results survive a four-hour shift?

The pillars and Zi Wei monthly index differ between 09:37 and 13:37. The first luck cycle and selected aspect agree. Compare each equality flag separately.

[`local_timing_report`](https://prcrecluse.github.io/fatepal/local-tools/#local_timing_report)

Run one example

```sh
node check.mjs local_timing_report
```

Expected fields · `result.structuredContent`

- `/study/equal/pillars` → `false`
- `/study/equal/firstCycle` → `true`
- `/study/equal/monthlyIndex` → `false`
- `/study/equal/aspect` → `true`

Request

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "local_timing_report",
    "arguments": {
      "left": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "right": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "13:37"
      },
      "target": {
        "date": "2002-12-01",
        "time": "13:00:00",
        "offset": 8,
        "transit": "Sun",
        "natal": "Jupiter",
        "aspect": "conjunction",
        "orb": 6
      },
      "language": "zh-CN"
    }
  }
}
```

Minimum command

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Source line 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L7) · [Replay file · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_timing_report.jsonl)

### 16 · Does any relation require both extra branches?

One of nine interactions uses both the luck-cycle and annual branches. Its index is 5. Count roles separately even when two branches have the same character.

[`local_branch_interactions`](https://prcrecluse.github.io/fatepal/local-tools/#local_branch_interactions)

Run one example

```sh
node check.mjs local_branch_interactions
```

Expected fields · `result.structuredContent`

- Count `/study/branchStudy/supplied` → `6`
- Count `/study/branchStudy/interactions` → `9`
- Count `/study/branchStudy/indices/joint` → `1`
- `/study/branchStudy/indices/joint/0` → `5`

Request

```json
{
  "jsonrpc": "2.0",
  "id": 9,
  "method": "tools/call",
  "params": {
    "name": "local_branch_interactions",
    "arguments": {
      "branches": {
        "yearBranch": "亥",
        "monthBranch": "午",
        "dayBranch": "丑",
        "hourBranch": "未",
        "dayunBranch": "未",
        "annualBranch": "午"
      },
      "language": "zh-CN"
    }
  }
}
```

Minimum command

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Source line 10](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L10) · [Replay file · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_branch_interactions.jsonl)

### 17 · Can seconds change the start of a luck cycle?

The 60 seconds of 09:37 all give the same four pillars. The calculation returns 60 distinct start times. A minute alone cannot identify one of them.

[`local_bazi_seconds`](https://prcrecluse.github.io/fatepal/local-tools/#local_bazi_seconds)

Run one example

```sh
node check.mjs local_bazi_seconds
```

Expected fields · `result.structuredContent`

- `/study/precision/counts/seconds` → `60`
- `/study/precision/counts/calculated` → `60`
- `/study/precision/counts/distinctPillars` → `1`
- `/study/precision/counts/distinctOnsets` → `60`

Request

```json
{
  "jsonrpc": "2.0",
  "id": 14,
  "method": "tools/call",
  "params": {
    "name": "local_bazi_seconds",
    "arguments": {
      "birth": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "language": "zh-CN",
      "includeClocks": true
    }
  }
}
```

Minimum command

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Source line 15](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L15) · [Replay file · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_bazi_seconds.jsonl)

## Uncertain birth time

### 18 · How stable is a report between 15:00 and 15:09?

The finding changes at 15:03 and 15:06. The final question keeps one wording across ten different sets of supporting fields. Neither duration nor repetition identifies a birth time.

[`local_birth_time_report`](https://prcrecluse.github.io/fatepal/local-tools/#local_birth_time_report)

Run one example

```sh
node check.mjs local_birth_time_report
```

Expected fields · `result.structuredContent`

- `/coverage/calculated` → `10`
- `/prompts/1/id` → `"finding"`
- `/prompts/1/distinct` → `3`
- `/prompts/4/id` → `"check2"`
- `/prompts/4/distinct` → `1`
- `/prompts/4/bases` → `10`

Request

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_birth_time_report",
    "arguments": {
      "input": {
        "date": "2024-04-04",
        "offset": 8,
        "latitude": 30.25,
        "longitude": 120,
        "gender": "female",
        "solar": true,
        "midnight": false,
        "from": "15:00",
        "to": "15:09"
      },
      "topic": "work",
      "language": "zh-CN",
      "line": "finding"
    }
  }
}
```

Minimum command

```sh
node fatepal.mjs --allow-local-inputs --allow-birth-time-report
```

[Source line 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-birth-time-report.jsonl#L4) · [Replay file · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_birth_time_report.jsonl)

## How to cite

Cite the tool, its versioned input line and the fields used. Record the time zone and day boundary with any comparison. The ZIP is version 1.0.0 and its server identifies the shared application as 1.5.0.

[Credits](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/local-tools/NOTICE.md) · [Method](https://github.com/PRCrecluse/fatepal/tree/local-guide-v1.0.0/web/local-tools) · [Tool guide · JSON](https://prcrecluse.github.io/fatepal/local-tools/answers.json) · [Replay file · 18](https://prcrecluse.github.io/fatepal/local-tools/requests.jsonl) · [Developer guide](https://fatepal.ai/en/developers) · [Datasets](https://prcrecluse.github.io/fatepal/datasets/) · [MCP 2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle) · [stdio](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports) · [tools/call](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)

## Language

[English](https://prcrecluse.github.io/fatepal/local-tools/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/local-tools/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/local-tools/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/local-tools/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/local-tools/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/local-tools/index.md) · [Português do Brasil](https://prcrecluse.github.io/fatepal/pt-br/local-tools/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/local-tools/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/local-tools/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/local-tools/index.md)
