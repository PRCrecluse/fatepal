# Can two identical sets of Four Pillars give different Da Yun start dates?

[简体中文](luck-cycle.zh-CN.md) · [繁體中文](luck-cycle.zh-TW.md) · [Reader](../src/luck-cycle.mjs) · [Runnable examples](../examples/luck-cycle.mjs) · [Checks](../experiments/luck-cycle/README.md)

**Yes, in 46 of the 166 comparable synthetic pairs.** In [FPX-097](../data/pairs.jsonl), changing the recorded minute from 00:22 to 00:37 leaves 甲辰 丙寅 癸亥 壬子 intact. The reverse calculation measures 900 more seconds from the preceding monthly *jie*. Each 30 seconds adds one symbolic hour. Including the 15-minute change to the birth clock, the nominal onset moves **30 hours and 15 minutes**, from 2032-04-07 13:22 to 2032-04-08 19:37.

The converse also occurs. In FPX-025 the chart clock changes from civil 01:04:00 to apparent solar 00:31:26. The hour pillar changes from 癸丑 to 壬子. The birth instant stays fixed and both first cycles begin at the nominal label 2032-04-11 02:04:00.

Run from the repository root with Node.js 20+ and the [locked dependencies](../package-lock.json) installed. No service is required.

```sh
node examples/luck-cycle.mjs en clock
node examples/luck-cycle.mjs en onset
node examples/luck-cycle.mjs en year
node examples/luck-cycle.mjs en roles
```

## Why does the 2012 row say 甲申 while a June query returns 癸未?

Use the 09:37 synthetic [local chart example](local-mcp.md). Its first onset is `2002-12-17 09:37:00`. The year rows in the engine run from 2002 to 2011 for 癸未, then 2012 to 2021 for 甲申. The engine supplies a time for **the first onset only**. To compare dates, this reader also shows a separate, derived calendar. It adds 10, 20, …, 90 nominal calendar years to the original onset. This convention is explicit and need not match a different school's practice.

| Start included, end excluded | Year row from the engine | Da Yun by onset anniversaries | Annual pillar at Li Chun |
| --- | --- | --- | --- |
| 2012-01-01 00:00:00 | 甲申 | 癸未 | 辛卯 |
| 2012-02-04 18:22:24 | 甲申 | 癸未 | 壬辰 |
| 2012-12-17 09:37:00 | 甲申 | 甲申 | 壬辰 |

The last row ends at 2013-01-01 00:00:00. The February change uses the exact second in the UTC+08:00 term table. The December change is a projected anniversary. For a 29 February onset we clamp to 28 February when necessary, then count again from the original date. The reader stops after nine cycles.

```sh
node --input-type=module <<'JS'
import { luckCycle, compareLuckCycles } from './src/luck-cycle.mjs'
const a = {
  date: '1995-06-15', time: '09:37', gender: 'female', offset: 8,
  longitude: 120, latitude: 30, solar: false, midnight: false
}
const view = luckCycle(a, { year: 2012, termOffset: 8 })
console.log(view.yearCycleIndex, view.segments.map(s => s.cycleIndex))
const pair = compareLuckCycles(a, { ...a, time: '13:37' }, { date: '2002-12-01' })
const part = pair.comparison.intervals[0]
console.log(part.leftPhase, part.rightPhase)
JS
```

Expect row `2` and indices `[1, 1, 2]`, then `BEFORE_ONSET ACTIVE`. Changing the recorded time to 13:37 moves the first onset to 2002-11-27 13:37:00. By 1 December only that case has started.

## How to trace a result

- **Input.** Use a [chart input](api.md#reproduce-a-chart) with known local `HH:mm`, calendar date in 1901–2098, explicit numeric `offset` at birth, coordinates and gender. Both `solar` and `midnight` default to true. Optional `timeZone` and `requiredTzdb` follow the [local MCP](local-mcp.md) checks. A zone checks the supplied offset. A repeated minute needs independent evidence to choose an occurrence. A numeric offset alone cannot detect a local clock gap.
- **Selection.** Use `{year: 2012}`, `{date: '2012-02-04'}`, or add `time: '18:22'` or `time: '18:22:24'` to a date. The result covers the entire requested year, day, minute or second. Supported query years are 1901–2199. Each interval includes `from` and excludes `until`. Query times are nominal labels with no historical zone resolution. Optional `termOffset` projects **only Li Chun** to a fixed UTC offset in hours, from −12 to +14 in whole minutes. Default +8 follows the table. This neither infers a future offset nor converts the nominal onset to a UTC instant. Compare aligned calendar labels across inputs, even when the birth offsets differ.
- **Engine fields.** `daYun` is the calculated `systems.bazi.chart.daYun` object. `receipt` is its V2 timing record. `isForward` specifies direction. `cycles` retains all nine rows in order. `yearCycleIndex` selects a 1-based row by its inclusive `startYear` and `endYear`. `startAge` subtracts the civil birth year from the first start year. `startOffset` is the symbolic offset that the engine adds to the civil birth clock. `ages.completedAnniversaries` separately counts whole nominal birthdays reached by that time.
- **Derived calendar.** Read `boundaries` and `segments` for exact sources. `ENGINE_FIRST_ONSET` uses the returned time. `DERIVED_ANNIVERSARY` and `DERIVED_LIMIT` mark the projections. Use `daYun.cycles[cycleIndex - 1]` only for `ACTIVE`. `BEFORE_BIRTH`, `BEFORE_ONSET` and `BEYOND_NINE` have no assigned cycle or interactions. `yearLabelMatches` is null when neither method selects a row. `liChun` records the UTC instant, table label, reference label and the two annual pillars. `clock.birthMinute` flags a monthly jie strictly inside the birth minute. The chart assumes second 00.
- **Branch occurrences.** An active segment's `interactionInput` can be passed directly to OpenFate's [detect_bazi_interactions](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L307-L335). FatePal supplies the annual and cycle branches from the selected interval. `interactions` retains the engine's order and roles. The four disjoint counts cover natal-only occurrences, those involving just one of the two extra roles, and `joint` occurrences involving both. On 2003-06-01 both extra pillars read 癸未. `CLASH:day:丑|dayun:未` and `CLASH:day:丑|annual:未` remain separate. No occurrence is scored or treated as proof of transformation.
- **Comparison.** `comparison.intervals` cuts at the union of both sets of boundaries. `leftOnly` and `rightOnly` compare occurrence IDs when both sides are active. An empty list means no extra IDs. A null value means a comparison could not be made. For multiple queries, call `createLuckCycleReader(input)`, then `reader.read(query)` and `reader.close()`.

## When to stop

Missing time, unresolved folds, gaps and invalid zone choices return `UNAVAILABLE` with a `reason`. Invalid field shapes and impossible calendar dates raise a coded `TypeError`. In FPX-049 both New York offsets are valid, but each local chart has month 戊戌 while the same instant in the term table gives 己亥. `PILLAR_TERM_BOUNDARY_MISMATCH` suppresses the legacy fallback dates and cycles. A genuine age of 0 remains numeric. Try `node examples/luck-cycle.mjs en blocked` and `node examples/luck-cycle.mjs en fold`.

Birth instant, chart clocks, offsets and derived onset minutes can identify a record. Use synthetic data for public examples. The module stores nothing on disk, but callers, returned copies and console history may retain data. These comparisons describe a software convention for cultural study. They establish no predictive validity.

FatePal contributors designed the comparisons using OpenFate Engineering's [BaZi engine 2.2.0](https://github.com/openfate-ai/bazi-engine/blob/185d5177e1c4403110de3fc3e3b1d46e50220309/src/core/dayun-timing.ts#L283-L359) and `lunar-javascript` 1.7.7. [MIT code](../LICENSE) · [CC BY 4.0 adapted examples](https://creativecommons.org/licenses/by/4.0/) · [OpenFate and FatePal credits](../NOTICE.md).
