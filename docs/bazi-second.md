# Can one birth second move the first BaZi cycle into another year?

English · [简体中文](bazi-second.zh-CN.md) · [繁體中文](bazi-second.zh-TW.md) · [Module](../src/bazi-second.mjs) · [CLI](../examples/bazi-second.mjs) · [Tests](../test/bazi-second.test.mjs)

**Yes, for a specific synthetic example.** In Auckland on 3 April 2022, take the first occurrence of the repeated 02:33. At 02:33:14 the nominal first cycle starts in 2023. One second later the start falls in 2022. The pillars remain 壬寅 癸卯 丙戌 己丑, and the first cycle remains 甲辰.

This changes only the minute of [FPX-070](../data/pairs.jsonl) from 02:30 to 02:33 before testing the seconds. The original case stays intact. Pick an occurrence only with supporting records. These rows show how a calendar convention works. They cannot recover a birth second or predict events.

| Local offset | UTC birth instant | Nominal start on the birthplace clock | Start age label |
| --- | --- | --- | --- |
| +13 | 2022-04-02T13:33:14Z | 2023-01-01 00:33:14 | 1 |
| +13 | 2022-04-02T13:33:15Z | 2022-12-31 23:33:15 | 0 |
| +12 | 2022-04-02T14:33:14Z | 2022-12-27 00:33:14 | 0 |
| +12 | 2022-04-02T14:33:15Z | 2022-12-26 23:33:15 | 0 |

The +13 interval to 清明 falls from 193,620 to 193,619 seconds. V2 converts three days to a year, six hours to a month, twelve minutes to a day, and thirty seconds to an hour. It keeps the remaining 0 or 29 seconds on the receipt. The last whole symbolic hour drops out, then the clock contributes one extra second. The nominal start moves **59 minutes and 59 seconds earlier**. The age label subtracts the birth year from the start year. An age label of 0 is valid.

V2 adds years, then months, clamping to the last valid day at each step, then adds days and hours. The result is a local calendar label. It carries no future UTC offset.

## Try it offline

Use Node.js 20+ from the project root with the [locked dependencies](../package-lock.json) installed.

```sh
node examples/bazi-second.mjs en second
node examples/bazi-second.mjs en spring
node examples/bazi-second.mjs en solar
node examples/bazi-second.mjs en fold
node examples/bazi-second.mjs en gap
node examples/bazi-second.mjs en leap
node examples/bazi-second.mjs en history
```

The existing [chart adapter](../src/engines.mjs) takes `HH:mm` at second 00. This separate BaZi module requires `HH:mm:ss` for a single second, or `HH:mm` to examine every integer second. It has no setting for an unknown hour. Use an ES module for the following code.

```js
import { baziMinute, baziSecond } from './src/bazi-second.mjs'
const birth = { date:'1995-06-15', time:'09:37', offset:8, gender:'female',
  longitude:120, latitude:30, solar:false, midnight:false }
const minute = baziMinute(birth)
console.log(minute.runs.map(r => [r.fromSecond,r.throughSecond,r.changed]))
const exact = baziSecond({ ...birth, time:'09:37:01' })
console.log(exact.sample.utc, exact.sample.onset?.startDate, exact.sample.reason)
```

One JSON object of up to 4096 bytes can also be passed on standard input. Omit `--json` for readable output. Keep real data out of shared terminals, shell history and logs. The JSON includes the input and coordinates.

```sh
node examples/bazi-second.mjs en --stdin --json <<'JSON'
{"date":"1995-06-15","time":"09:37:01","offset":8,"gender":"female","longitude":120,"latitude":30,"solar":false,"midnight":false}
JSON
```

- Use a Gregorian date in 1901–2098, `female` or `male` for the engine’s direction rule, longitude from −180 to 180 and latitude strictly between −90 and 90. Latitude keeps the common chart format and does not enter the BaZi engine.
- `offset` is the total offset in hours, including any daylight saving time, from −12 to +14 in whole minutes. A supplied `timeZone` checks each second with the runtime’s IANA rules. It never chooses a missing offset. `requiredTzdb` can require a specific runtime database version. `solar` and `midnight` default to true. Set them to false for civil time and a 23:00 day boundary, respectively.
- Read `sample.status` before using `sample.onset`. An unresolved clock has `chart: null`. A valid UTC instant may still lack V2 timing. Then `sample.timing` retains the engine’s reason, and `chart.daYun` is null to withhold the legacy fallback. The exact call also returns `engineInput` for direct replay.
- In a minute, `samples[7]` is second 07. Each inclusive run groups adjacent seconds by zone status and occurrence, V2 status, pillars, selected term, direction, first cycle, year, age and symbolic offset. Its `changed` lists the fields that split it from the previous run. Raw intervals, remainders and onset timestamps remain separate. A three-run minute can have 60 distinct onsets. Counts give no probabilities.

## Which clock actually uses the second?

At 1995-06-15 09:37 UTC+08 the synthetic civil example has three runs, 00, 01–30 and 31–59. At :00 the nominal onset is 2002-12-17 09:37:00. At :01 it is 08:37:01 on the same day. At :31 it is 07:37:31. All 60 candidates retain 乙亥 壬午 丁丑 乙巳.

In [FPW-010](../experiments/window/examples.mjs), civil time reaches 立春 at 2024-02-04 16:27:07 UTC+08. The year and month switch from 癸卯 乙丑 to 甲辰 丙寅. This female example changes from forward to reverse. The reverse interval can be zero at the term. Forward uses the strictly next term. The next split at :37 is a whole symbolic hour.

Turn on solar correction for that same minute. The pinned true-solar-time 4.0.2 starts the correction at :00. All 60 pillar clocks display 16:13:08. V2 still measures each civil instant against the UTC+08 term table. From :07 onward the pillars disagree with that table and 53 receipts return `PILLAR_TERM_BOUNDARY_MISMATCH`. Do not manually add the birth second to the corrected clock.

The `history` example uses the location in FPW-009 with a different date and civil clock. In tzdb 2026e the 1919-12-31 23:48 minute in Kathmandu first has only +05:41:16, which this whole-minute interface cannot use. From :44 onward the fold also permits +05:30. With +05:30 explicitly chosen, 16 candidates remain. Historical rules can vary across runtimes.

## Verify the scope

```sh
node --test test/bazi-second.test.mjs
node experiments/bazi-second/audit.mjs
```

The [replay](../experiments/bazi-second/audit.mjs) checks both sides of 168 published synthetic pairs. Each of 336 minutes agrees at :00 with the original chart. Of 20,160 candidate rows, 19,920 receive V2 results and 240 are withheld across both sides of FPX-049 and FPX-053. The pillars stay fixed within all 336 original minutes. The added boundary cases are separate. Direct replay uses the same engine, so it tests the adapter and the arithmetic of its receipts.

[OpenFate BaZi 2.2.0](https://github.com/openfate-ai/bazi-engine/blob/e95f4ecd84ea440992464949c83ec0da7543a430/src/index.ts#L101-L258) · [V2 time conversion](https://github.com/openfate-ai/bazi-engine/blob/e95f4ecd84ea440992464949c83ec0da7543a430/src/core/dayun-timing.ts#L185-L354) · [true-solar-time 4.0.2](https://github.com/openfate-ai/true-solar-time/blob/fd6c209cef5457d2a25b569aa8b52657814bb01b/src/api/from-civil.ts#L19-L42) · [Minute base](https://github.com/openfate-ai/true-solar-time/blob/fd6c209cef5457d2a25b569aa8b52657814bb01b/src/core/engine.ts#L31-L43) · [Zone check](../vendor/fatepal/civil-time.mjs) · [NOTICE](../NOTICE.md) · [MIT](../LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

FatePal contributors extended synthetic Chart Pairs 1.0.0 and Birth Time Windows with second-level controls. Credit OpenFate Engineering and OpenFate. Code is MIT. Published examples and adapted data retain CC BY 4.0.
