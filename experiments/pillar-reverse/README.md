# Which minutes produce the same Four Pillars?

The four pairs **乙亥 壬午 丁丑 乙巳** occur at **120 different whole minutes** in the 1995 example. At UTC+08:00 with civil time and a day starting at 23:00, the first is 15 June at 09:00 and the last is 10:59. The whole-hour candidates are 09:00 and 10:00. The same chart also fits **09:37**.

That minute was supplied as a test. The four pairs alone offer no reason to prefer it. This is a calendar exercise using synthetic records. Keep personal details out of shared examples and never use the results to identify someone.

[Input](example.json) · [Forward checks and clock changes](observations.json) · [Minute search](index.mjs) · [简体中文](#简体中文)

For a fixed UTC+08:00 grid at 120° E, [search 1900 through 2099](https://prcrecluse.github.io/fatepal/pillar-index/#june). The same pairs also fit 30 June 1935. [Compare four clock and day settings](../pillar-index/README.md) or keep the place and time range controls below.

## Run the example

Use Node.js 20 or newer from a FatePal source checkout with its locked dependencies installed. For a fresh checkout, run `npm ci --ignore-scripts` once. The experiment itself works offline. It is a standalone command and adds no MCP tools.

For a separate stdio interface, [enable local chart studies](../../docs/local-chart-studies.md) from source. Its reverse tool accepts at most 44,640 local minutes per call. Use this CLI for longer intervals.

```sh
node experiments/pillar-reverse/run.mjs < experiments/pillar-reverse/example.json
node --test test/pillar-reverse.test.mjs
node experiments/pillar-reverse/verify.mjs
```

The first command reads one UTF-8 JSON object of up to 4,096 bytes. A successful report includes the exact query, UTC instants, derived clocks and matching pillars. Your terminal or client may retain them. The command writes no chart files. Errors omit the supplied values. An invalid request or failed calculation exits with status 2. An incomplete result is printed with exit status 3.

```js
import { reversePillars } from './experiments/pillar-reverse/index.mjs'

const report = reversePillars({
  pillars: '乙亥 壬午 丁丑 乙巳',
  from: '1995-06-15T08:30',
  to: '1995-06-15T11:30',
  longitude: 120,
  offset: 8,
  solar: true,
  midnight: false,
  probe: '1995-06-15T09:37',
})
console.log(report.matches[0].first, report.matches[0].last)
console.log(report.probe.candidates)
```

### Changing one convention

| Setting at longitude 120° E | First matching civil minute | Last matching civil minute | BaZi clock at 09:37 |
| --- | --- | --- | --- |
| Civil time | 09:00 | 10:59 | 09:37:00 |
| Apparent solar time | 09:01 | 11:00 | 09:36:44 |

Both rows use 15 June 1995 and a fixed offset of +8 hours. A correction of seconds can change which whole minute is the first or last match. The calculation samples each local minute at second zero. It makes no claim about every second within that minute.

### Repeated and missing clock readings

In New York on 3 November 2024, 01:30 occurred twice. The [fold and apparentFold examples](observations.json) search for 甲辰 甲戌 辛未 己丑 at longitude −74.006°. Both occurrences match on the civil clock.

| Offset | UTC on 3 November | Apparent solar clock | Hour pillar | All four match using apparent solar time |
| --- | --- | --- | --- | --- |
| −04:00 | 05:30 | 00:50:27 | 戊子 | No |
| −05:00 | 06:30 | 01:50:27 | 己丑 | Yes |

The civil example has 120 matching clock labels and 180 matching instants because 60 labels repeat. The solar example has 100 matching labels and 120 matching instants. On 10 March 2024, New York skipped 02:00 through 02:59. A probe at 02:30 has no candidates. A fixed numeric offset cannot detect a skipped or repeated local time.

## Request and report

| Input | Meaning |
| --- | --- |
| `pillars` | Year, month, day and hour as four valid pairs from the 60-pillar cycle, separated by single spaces. Individual pairs can be valid even when the full combination never occurs in the span. |
| `from` and `to` | Inclusive local Gregorian minutes in `YYYY-MM-DDTHH:mm`. Include both dates for a midnight crossing. Stay within 1901–2098 and at most 527,040 clock labels, or 366 days. |
| `timeZone` or `offset` | Supply exactly one. Use an IANA identifier such as `America/New_York` or `UTC`, or a constant numeric offset in hours including any daylight saving already in effect. Fixed offsets must be whole minutes from −12 to +14 hours. |
| `longitude` | Degrees east from −180 to 180. West is negative. The place and zone are supplied assumptions. No geocoding or geographic consistency check runs. |
| `solar` | `true` uses the BaZi engine's apparent solar clock. `false` uses the civil label. The actual offset is applied once for each occurrence. |
| `midnight` | `true` starts a day at 00:00 on the selected clock. `false` starts it at 23:00. |
| `probe` | Optional local minute in the span. Recalculate all supported occurrences, including misses. |
| `requiredTzdb` | Optional with `timeZone`. Supply a previously recorded `tzdb` value to reject a different runtime database. |

The report lists segments by UTC. Each segment counts both endpoints and keeps the same offset, occurrence number and candidate count. Adjacent spans split when a clock starts or stops repeating. `occurrence` starts at 1 in UTC order. `coverage.matchingMinutes` counts distinct local labels. `matchingInstants` counts their matching UTC occurrences.

`matched` indicates at least one match and `none` means every supported instant was checked without a match. `no-instants` means the entire window was skipped. `incomplete` takes priority when any candidate cannot be represented. For example, the historical Paris offset of +00:09:21 on 1 January 1901 yields a UTC instant, a null chart offset and a null match. No rounding occurs. In Paris on 10 March 1911 at 23:55, one occurrence has that historical offset and one has an offset of zero. The supported occurrence matches, and the overall search still reports `incomplete`. A named zone depends on the runtime's historical data. Use the same database when exact replay matters.

## How the checks work

1. [Batch the local resolver](clock.mjs) by reusing the original 30-minute probes within 36 hours on either side of each label. Verify every offset by a round trip and recheck each run's endpoints with [resolveZone](../../src/index.mjs). This inherits the resolver's sampling limit. A short-lived historical offset absent from all its probes could be missed.
2. Apply the chosen clock to every supported occurrence. In the pinned calendar, the day and hour pillars are constant within one hour of that **chart clock**. A mismatch in either eliminates that hour. For every surviving minute, compute all four pillars at the corrected second. A solar term can occur inside an hour. On 4 February 2024 the civil example changes from 癸卯 乙丑 to 甲辰 丙寅 between 16:27 and 16:28 while 戊戌 庚申 stays fixed.
3. Run [chart()](../../src/index.mjs) again at both ends of each segment and at supported probes. Compare UTC, the BaZi clock and the four pillars. The complete adapter requires a cycle setting and latitude, so it uses fixed test controls `female` and `0`. Neither enters this pillar calculation. The search infers no personal attributes. A discrepancy aborts the report.

The [verification program](verify.mjs) tests ten synthetic examples. It also searches for each distinct pillar line within each of the [17 Birth Time Windows](../window/README.md), with an empty-window check when there are no rows. The 36 window-specific targets reproduce 1,841 recorded instants across 3,320 local labels. The program checks the expanded UTC sequences, occurrence numbers, gaps, folds and the original clock at each endpoint.

For the slower check, run `node experiments/pillar-reverse/verify.mjs --unfiltered`. It independently visits all 525,600 civil minutes of the 1995 example using the underlying calendar without the hour filter. `--json` prints an observation set for review. The search and replay share calendar libraries. They test implementation agreement under a particular convention. They do not establish real-world predictive validity.

## Sources and credit

The 1995 whole-hour check follows the [OpenFate MCP 0.8.0 reverse lookup](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L138-L184) with `startYear` and `endYear` both 1995 and `dayBoundaryMode` set to `ZI_HOUR_23`. Its two candidate times are checked by forward calculation here. Running this experiment requires only FatePal's existing dependencies.

Reference run on 28 December 2026 UTC with FatePal Chart Lab 1.5.0, Node 26.13.1 and tzdb 2026e. The [lockfile](../../package-lock.json) pins [OpenFate BaZi Engine 2.2.0](https://github.com/openfate-ai/bazi-engine), [True Solar Time 4.0.2](https://github.com/openfate-ai/true-solar-time) by OpenFate Engineering and [lunar-javascript 1.7.7](https://github.com/6tail/lunar-javascript) by 6tail. These packages and the [FatePal civil time resolver](../../vendor/fatepal/civil-time.mjs) use MIT licenses. No dependency source is redistributed in this experiment.

FatePal contributors provide the new search, replay and tests under [MIT](../../LICENSE). The examples, observations and explanations are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit FatePal contributors, OpenFate Engineering, OpenFate and 6tail. The examples adapt calculated fields into local intervals, UTC candidates and forward checks. Retain the [project credits](../../NOTICE.md) and [Birth Time Windows credits](../window/NOTICE.md).

## 简体中文

给定四柱乙亥、壬午、丁丑、乙巳，以 UTC+8 民用时、23 时换日查询 1995 年，全年符合条件的是 6 月 15 日 09:00 至 10:59，共 120 个整分钟。原有的 09:00、10:00 两个整点和指定的 09:37 都在其中。四柱无法确定某个具体出生分钟。改用东经 120° 的真太阳时，同日命中区间变为 09:01 至 11:00。

`from` 和 `to` 都要写完整的本地日期与时间，首尾均计入，最多 366 天。使用地名时区时填 `timeZone`，使用固定时差时填 `offset`，二选一。固定时差无法识别跳时或回拨。`solar` 决定是否用真太阳时，`midnight` 为真时零点换日，为假时 23 时换日。`probe` 可指定要复算的分钟。

先看 `status` 和 `anomalies`，再读命中区间。`no-instants` 表示整段当地时间不存在。`incomplete` 表示部分时刻无法按当前接口精度排盘。历史秒级时差不会被取整。程序会按 UTC 顺序保留回拨时的两个候选，分别核验每段首尾和指定分钟。输出含原始查询和推导时刻，只使用合成资料作公开示范。
