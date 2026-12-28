# Why does Venus change houses at the same instant?

On 9 April 2024 at 02:00 UTC+08:00 in the [Taipei example](example.json), Venus has a tropical geocentric longitude of **4.42743609°**. The Ascendant is **307.73473863°**. Whole-sign houses begin at 300°, the start of that rising sign. Equal houses begin at the Ascendant itself. Shifting the twelve boundaries by 7.73473863° changes two of the ten placements.

| Body | Longitude | Whole-sign house | Equal house |
| --- | ---: | ---: | ---: |
| Venus | 4.42743609° | 3 | 2 |
| Pluto | 301.96714371° | 1 | 12 |
| Sun | 19.38616923° | 3 | 3 |

Whole-sign house 3 begins at 0°. Equal house 3 begins at 7.73473863°, so Venus is still in house 2. That house spans 337.73473863° through 0° and ends just before 7.73473863°. Pluto falls before the equal first cusp. The Sun remains in house 3 under both choices.

[All ten bodies and both cusp tables](observations.json) · [336 sample rows](placements.csv) · [JavaScript](index.mjs) · [简体中文](#简体中文)

## Reproduce it locally

Use Node.js 20 or newer in the FatePal source tree. A fresh checkout needs its locked dependencies installed with `npm ci --ignore-scripts`. The commands below run offline. The experiment adds an independent CLI and leaves the standard chart reader and MCP entry points unchanged.

```sh
node experiments/house-comparison/run.mjs --trace Venus < experiments/house-comparison/example.json
node experiments/house-comparison/run.mjs < experiments/house-comparison/instant.json
node experiments/house-comparison/run.mjs --case FPX-001-A --trace Pluto
node --test test/house-comparison.test.mjs
node experiments/house-comparison/verify.mjs
```

The first command shows both house tables and the raw fields behind the Venus example. The second uses only [08 April at 18:00 UTC](instant.json), the same instant. It returns the ten geocentric positions, motion and aspects. The Ascendant, Midheaven, house system and individual house numbers are unavailable. The house list is empty. A body's `latitude` is its ecliptic latitude, separate from an observer's geographic location.

```js
import { compareHouses, traceBody } from './experiments/house-comparison/index.mjs'

const instant = { datetime: '2024-04-08T18:00:00Z' }
const sky = compareHouses(instant)
const placed = compareHouses({ ...instant, latitude: 25.033, longitude: 121.5654 })
console.log(sky.chart.positions[3].longitude)
console.log(placed.changes.changed)
console.log(traceBody(placed, 'Venus'))
```

The CLI takes one UTF-8 JSON object of up to 4,096 bytes over stdin. `--case` loads a fixed public endpoint instead. `--trace` accepts a body name as spelled in `chart.positions`. Invalid inputs return exit status 2. Successful reports include the submitted instant and any supplied coordinates. Keep personal records out of public logs.

### Inputs and evidence

- `datetime` uses a Gregorian date and a time with either `Z` or a signed UTC offset. Use `YYYY-MM-DDTHH:mm[:ss]` before the offset. The native Western engine accepts local dates from 1900 through 2099 and known offsets up to ±14 hours. It rejects `-00:00`. The adapter also accepts the reader's `.000Z` form within the same date range. Resolve ambiguous local times before choosing an offset.
- Supply both `latitude` and `longitude` or omit them together. Latitude must be strictly between −90° and +90°. Longitude ranges from −180° to +180°, east positive. Zero is a valid coordinate. At the geographic poles there is no unique east direction. Other indeterminate rising intersections also stop a located calculation.
- `chart` preserves the full native Western result. With a location, `readerChart` holds the original whole-sign fields displayed in `chart(input).systems.western.chart`. `comparison` preserves the native house comparison. `changes` lists changed bodies, unchanged and changed counts, the first cusp shift, and any precision notes. The comparison does not rewrite reading chapters or reinterpret pattern rules.
- The fixed profile uses a tropical zodiac, a geocentric true ecliptic of date, ten bodies and a 6° orb for the five major aspect types. Changing the house model leaves the instant, angles, body longitudes, motion and aspects unchanged.
- `traceBody` returns JSON Pointers into the report. For Venus, follow `/chart/positions/3/longitude`, `/comparison/positions/3/wholeSignHouse` and `/comparison/positions/3/equalHouse`. Each trace includes the first cusp, the start and end of the measured interval, and the distance to the nearest boundary. Existing aspect references inside the raw chart are relative to `chart`.

## Reconstruct a placement

Let `A` be the unrounded Ascendant in degrees and `L` a body's unrounded longitude. Normalize angles into [0°, 360°). Both models use twelve successive intervals of 30°.

```text
wrap(x) = ((x % 360) + 360) % 360
whole-sign origin = 30 × floor(A / 30)
equal origin      = A
cusp(h)           = wrap(origin + 30 × (h − 1))
house(L)          = 1 + floor(wrap(L − cusp(1)) / 30)
```

The [calculation engine](../../vendor/openfate/astrology-engine/src/index.cjs) uses the eastern intersection of the horizon and ecliptic for the Ascendant. It calculates the Midheaven separately from local sidereal time and the true obliquity. Neither formula above forces the Midheaven to be the tenth cusp.

A useful check is to compare the two degrees **within their own signs**. In the Taipei example the Ascendant is 7.73473863° into its sign. Venus is 4.42743609° into its sign and Pluto is 1.96714371° into its sign. A smaller within-sign degree puts the body in the preceding equal house, wrapping 1 back to 12. A longitude exactly on a cusp belongs to the interval beginning there.

### What happens at a boundary?

The engine's numerical result is retained. `locateLongitude` also checks the ordered cusp intervals directly, including their starting point and excluding their ending point. It treats 360° as 0°. `formulaHouse` uses the arithmetic above. `intervalHouse` uses direct comparisons. A difference is flagged. The check never moves a body by a tolerance.

Two details matter when reproducing a borderline result.

- **Display precision.** The [original reader](../../vendor/openfate/astrology-engine/src/reading-facts.cjs) truncates longitudes to four decimals. With latitude 0° at the same UTC instant, synthetic longitudes 166.5794380492573° E and 166.5794400492573° E both display an Ascendant of 4.4274°. Venus is in equal house 1 in the first case and house 12 in the second. `precisionNotes` flags placements within 0.0001° of a cusp. This is a display warning, with no estimate of birth-time or astronomical uncertainty.
- **Floating-point arithmetic.** In a synthetic probe based on FPX-001-A, the stored equal first cusp is 237.91889335197106° and the sixth is 27.918893351971008°. Substituting that exact sixth cusp as the point yields an arc of 149.99999999999994° after subtraction and wrapping. The floor formula gives 5 while the stored interval gives 6. The [test](../../test/house-comparison.test.mjs) preserves both results. The point in this probe is a constructed longitude.

The date-line check compares 1 January 2024 at 00:25 UTC+14:00, longitude +180°, with 31 December 2023 at 00:25 UTC−10:00, longitude −180°. Both inputs use latitude 5° N and identify 31 December at 10:25 UTC on the same meridian. All body placements agree between the two representations.

## What the sample checks establish

[Chart Pairs](../../data/README.md) contains 168 synthetic pairs. Some changes affect only the Chinese calendars. The [CSV](placements.csv) keeps both sides and identifies the first identical combination of UTC instant, latitude and longitude under `firstEquivalent`. Each pair of body columns gives whole-sign and equal house numbers. The Ascendant column contains the original four-decimal display value.

| Counting unit | Charts | Body placements | Changed | Unchanged |
| --- | ---: | ---: | ---: | ---: |
| All endpoint rows | 336 | 3,360 | 1,659 | 1,701 |
| Distinct instants and coordinate pairs | 288 | 2,880 | 1,375 | 1,505 |

These selected inputs span 232 UTC instants. Across all 336 rows, 42 charts keep every placement and 37 change all ten. Try FPX-007-A and FPX-001-A respectively. These counts describe the fixtures only.

The [verification program](verify.mjs) compares the existing reader fields with the full chart API and checks both native house models for every body. It checks that the Ascendant lies on the eastern horizon and the Midheaven on the upper meridian. It also checks each cusp exactly and at ±0.0000001°, making 24,192 artificial probes. On the reference runtime 244 exact-boundary probes exposed a difference between arithmetic and interval membership. The count can vary with floating-point behavior. No recorded body placement had this difference. Saturn in FPX-051-A was closest to a boundary at about 0.00148089°.

The [existing Skyfield and DE421 reference rows](../../verification/README.md) supply independent solar, lunar and Ascendant longitudes. Applying each house method to those values gives the same 1,344 Sun and Moon assignments. The smallest reference margin is about 0.05073°. The other eight bodies use the native engine and geometric checks. The [summary](observations.json) reports angular differences against full-precision engine values, so the maxima can differ from the earlier study of truncated reader fields. No new ephemeris download is needed. These checks evaluate calculations, with no claim of predictive validity.

Run `verify.mjs --json` or `verify.mjs --csv` to print a fresh result for review. The default command compares both checked-in outputs. The histogram in each counting unit runs from zero through ten changed bodies.

## Sources and reuse

The reference run on 28 December 2026 UTC used Node 26.13.1 and FatePal Chart Lab 1.5.0. The [OpenFate Western engine 0.3.0](https://github.com/openfate-ai/astrology-engine/tree/665ff8193a59697414b33fb12a11a54989b194b6) and [Astronomy Engine 2.1.19](https://github.com/cosinekitty/astronomy) by Donald Cross use MIT licenses. See the [calculation notice](../../vendor/openfate/astrology-engine/NOTICE.md), [license text](../../vendor/openfate/astrology-licenses.txt) and [project credits](../../NOTICE.md).

To check the corresponding [OpenFate MCP 0.8.0 tools](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/natal-tools.ts#L289-L314), pass the Taipei JSON to `compare_western_houses` and `calculate_western_natal_chart`. Repeat the latter with `houseSystem` set to `equal`, then with only `datetime`. Compare the native data payloads with `comparison`, `chart`, the equal cusp and house columns, and the location-free chart. These interfaces share the calculation engine.

FatePal contributors provide this experiment and its tests under [MIT](../../LICENSE). The examples, explanations and derived observation tables are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit FatePal contributors, OpenFate Engineering, OpenFate and Donald Cross. The tables adapt synthetic Chart Pairs fields into house assignments and change counts.

## 简体中文

台北合成例采用 2024 年 4 月 9 日 02:00，UTC+8，北纬 25.033°、东经 121.5654°。整宫制第一宫从上升星座的起点 300° 开始，等宫制从上升点 307.73473863° 开始。金星黄经 4.42743609°，位于整宫制第三宫、等宫制第二宫。冥王星由第一宫变为第十二宫。其余八个天体的宫位相同。

只有 UTC 瞬间时，省略经纬度。程序会返回十个天体的地心黄经、运动和相位，上升点、天顶和宫制留空。经纬度必须成对填写，不能用零代替未知位置。若当地时间重复出现，先确认偏移对应哪一次。

在源码根目录安装锁定依赖后，可按下列命令复算。第一条列出金星原始黄经、两套宫头和落宫依据。第二条仅使用 UTC 瞬间。第三条核对全部公开样本。

```sh
node experiments/house-comparison/run.mjs --trace Venus < experiments/house-comparison/example.json
node experiments/house-comparison/run.mjs < experiments/house-comparison/instant.json
node experiments/house-comparison/verify.mjs
```

宫头本身归入从该处开始的宫。请用原始黄经判断，显示到小数点后四位时，宫头两侧可能看起来完全相同。`precisionNotes` 保留引擎结果和直接按区间核查的结果。336 个样本端点共 3,360 个天体落宫，1,659 项改变。按 UTC 瞬间和经纬度去重后为 288 张盘，2,880 项中有 1,375 项改变。上述数字只描述所选的合成样本。
