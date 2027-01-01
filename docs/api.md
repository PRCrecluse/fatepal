# FatePal JavaScript API and command line

The [personal report API](personal-report.md) combines three charts, exposes the selected fields and can compare two complete inputs. To reproduce a difference near 23:00, [set both clock options explicitly](../experiments/clock-settings/README.md).

[Compare one calendar interval, a Zi Wei date and a transit instant](date-study.md) · [Check an exact BaZi second](bazi-second.md) · [Inspect all 60 candidates](../src/bazi-second.mjs) · [Local timing queries](local-timing.md)

[Compare 39 chapters](reading-comparison.md) · [Use exact local inputs for 147 rules](local-rule-evidence.md) · [Resolve a published rule's fields](pattern-evidence.md) · [Find a match or a counterexample](rule-index.md)

Use Node.js 20 or later from a source checkout after `npm ci --ignore-scripts`. To compare two readings and then reproduce the Zi Wei rule whose name mentions Mao, run the following commands.

```sh
node src/cli.mjs compare-readings examples/reading-comparison.json
node --input-type=module -e "import { localRuleExample } from './examples/local-rule-evidence.mjs'; import { readFileSync } from 'node:fs'; console.log(localRuleExample(JSON.parse(readFileSync('examples/local-rule-evidence.json'))))"
node src/cli.mjs case-rule FPX-021 a ziwei sun-beam-at-mao
node src/cli.mjs case-rule FPX-021 a ziwei sun-beam-at-mao --root
```

The example's Life palace is at 酉. The calculation checks the presence of Tai Yang and Tian Liang in that palace. The historic ID is preserved. Compare the [complete status matrix](rule-outcomes.md) when you need all pairs.

## Inspect an exact minute in a public birth time range

These commands use only synthetic examples. Run `birth-windows` without a topic to see all 17.

```sh
node src/cli.mjs birth-windows fold
node src/cli.mjs birth-window FPW-003
node src/cli.mjs birth-minute FPW-003 01:30
node src/cli.mjs window-chapter FPW-004 11 32 ziwei 1 zh
```

The two matching rows occur at 05:30 and 06:30 UTC. Use one-based `number` values for the two chapter arguments. The archived CSV and JSON `row` indices start at zero. See [MCP examples and scope](agents.md#compare-birth-time-windows) for the distinction between clock gaps, repeated minutes and times outside a window.


Requires Node.js 20+ with standard ICU time-zone data and an npm installation using the checked-in lockfile. Run `npm ci --ignore-scripts` in the repository root. The examples import the local source directly.

## Reproduce a chart

```js
import {chart, compare, evidence, resolveZone} from './src/index.mjs'

const a = {
  date: '2024-02-29', time: '23:55', offset: 8,
  longitude: 120, latitude: 30.25, gender: 'female',
  solar: false, midnight: true
}
const pair = compare(a, {...a, midnight: false})
console.log(pair.left.day, pair.right.day) // 癸亥 甲子
const report = chart(a)
const ziwei = report.systems.ziwei
console.log(evidence(ziwei, ziwei.chapters[0]))
const local = resolveZone({date:'2021-11-07', time:'01:30'}, 'America/New_York')
console.log(local.status, local.candidates.map(c => c.chartOffset)) // fold [-4, -5]
```

| Input | Contract |
| --- | --- |
| `date`, `time` | Local Gregorian date, 1901–2098, and 24-hour `HH:mm`. Minute precision. |
| `offset` | Numeric hours east of UTC at the recorded instant, including any daylight saving. −12 to +14, whole minutes only. For Nepal use 5.75. |
| `longitude`, `latitude` | East and north positive. Longitude within ±180°, latitude strictly between −90° and +90°. |
| `gender` | `female` or `male` selects the traditional cycle rule. The example uses a synthetic value. |
| `solar` | Boolean, defaults to true. Applies apparent solar time to BaZi and Zi Wei. |
| `midnight` | Boolean, defaults to true. False uses 23:00 for the day change in BaZi and Zi Wei. |

`chart` returns `input`, `summary`, `systems`, `version` and `attribution`. Each system has a chart, 13 chapters and its own rule list. Read the raw status and checks for an individual rule. In the summaries only `match` and `matched` count as matches. A rule ID is unique within its own system.

`compare` accepts two full inputs. It compares exact values at the engines’ published precision across the [summary fields](../data/schema.json). The returned `stable` list does not claim that two full readings are identical.

`resolveZone` returns all UTC candidates, zero for a gap and two for a fold. Pick a candidate only when the record warrants it. An offset the chart adapter cannot express, such as a historical offset with seconds, has `chartOffset: null`. Time-zone results depend on the host's time-zone database. For the deployed cases the numeric offset is always explicit.

`evidence` resolves each chapter pointer relative to that system's chart. It throws if a field is missing. Western calculations use a tropical geocentric chart with whole-sign houses and a 6° major aspect setting. Pattern-specific orbs can differ. Zi Wei uses the pinned Zhongzhou placement profile with the engine's split-halves leap month convention. To avoid mixing global placement settings, run the included Zi Wei adapter in an isolated process if another library reconfigures iztro.

## English field notes

```js
import { englishReport } from './src/english.mjs'
import { evidence } from './src/index.mjs'
import { cases } from './src/cases.mjs'

const report = englishReport(cases[0].a)
const system = report.systems.ziwei
const note = system.chapters[0]
console.log(note.parts[0].text)
console.log(evidence(system, note).map(item => item.pointer))
// [ '/palaces/0', '/palaces/6', '/palaces/4', '/palaces/8' ]
```

This is [FPX-001 A, Life palace](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=en&side=A&system=ziwei&chapter=life). `englishReport(input)` accepts the same object as `chart(input)`. It returns an English report with the same `summary`, `timingAudit` and three system charts. Each chapter contains an ID, title, three named parts and a list of evidence paths. Use `chart(input)` for the Chinese chapters, rule conditions and pattern decisions.

The English output uses Chart Lab `appVersion` 1.5.0. The `version` field identifies the 1.0.0 calculation fixtures. [Reading guide](english.md) · [Rebuild the Markdown example](../examples/english-report.mjs)

## How do I compare a range of times?

In a checkout of `main`, use the [range study](../experiments/window/README.md) for an inclusive minute sweep. The core `chart` API still accepts one resolved offset at a time.

```js
import { scan, inputAt, chapterAt } from './experiments/window/scan.mjs'
import { examples } from './experiments/window/examples.mjs'
import { chart } from './src/index.mjs'
import { comparisonDetails } from './src/comparison-details.mjs'
import { createZiweiRuleReader } from './src/ziwei-evidence.mjs'

const r = scan(examples[0].input)
const i = r.fields.find(f => f.key === 'day').firstChange
console.log(r.stats.stableFields, i, r.rows[i].local) // 6, 15, 2024-02-29T23:00
const a = inputAt(r.input, r.rows[0])
const b = inputAt(r.input, r.rows[i])
const detail = comparisonDetails(a, b)
console.log(detail.changed)
console.log(detail.right.bazi.daYun)
console.log(chapterAt(r, i, 'bazi', 'love', 'en').evidence)
const rule = createZiweiRuleReader(chart(b))
console.log(rule('wealth-shade-seal').fields)
console.log(rule('water-stars').rule.status)
```

This example has a known change. For arbitrary ranges check `r.stats.quality` and `r.stats.canCompare` before interpreting counts. A `null` first change is common. When a chart exists, `chapterAt` recalculates a single topic at a zero-based index. `firstChange.englishEvidence` refers to the English note and `firstChange.evidence` to the Chinese chapter. The set of cited values can differ between editions.

### What can a compact comparison miss?

Run `node examples/comparison-details.mjs`. In the [A and D example](../examples/comparison-details.mjs) only the cycle convention changes. The compact comparisons agree. The Body palace remains at 亥 in the Spouse palace, but its nominal age range changes from 106–115 to 26–35 and the first BaZi cycle changes from 癸未 to 辛巳. The two synthetic cases with 1991-10-18 show a day–hour clash changing to a combination with a concurrent month–hour clash. Inspect `left` and `right`, then `changed` and `changedText`. The raw relationship rule and its supporting interactions are under `bazi.relationship`. The prompts invite reflection. They do not establish personal history.

`comparisonDetails(a, b)` expects two complete `chart` inputs. References start at the corresponding system's reading chart. Unavailable cycle timing leaves `startDate`, `direction` and `firstCycle` null. The status and reason remain available.

### Which chart supports a Zi Wei rule?

A chapter cites the compact reading chart. A pattern check can cite fields found only in the full natal chart. The [rule reader](../src/ziwei-evidence.mjs) rebuilds that chart and checks its timing and reading facts against the supplied report before resolving pointers. Call `createZiweiRuleReader(report)` once per chart or use `ziweiRuleEvidence(report, id)` for a single rule. Both return the raw rule with checks, source and referenced values. The optional observations for `return-in-glory` and `water-stars` are documented in the [tests](../test/ziwei-evidence.test.mjs). Leave them out when unknown.

## CLI

```sh
node src/cli.mjs --help
node src/cli.mjs list fold
node src/cli.mjs case FPX-065
node src/cli.mjs chart examples/leap-day.json
node src/cli.mjs chart - < examples/fold.json
node src/cli.mjs english examples/leap-day.json
node examples/english-report.mjs FPX-001 A
node src/cli.mjs compare examples/leap-day.json examples/fold.json
node src/cli.mjs time 2021-11-07T01:30 America/New_York
node src/cli.mjs rules
node src/cli.mjs rule bazi hurting examples/leap-day.json
```

A successful run exits with 0. Invalid dates, offset values, unknown fields and unknown cases exit with 1. No telemetry or account is required. Reports and JSON exports include the supplied coordinates and time. If you need privacy, keep files local and avoid entering personal records in issue templates, assistant chats or shell history.

## Rebuild

Run `npm test`, `npm run verify` and `npm run build`. The last step generates a standalone `dist/index.html`. After intentionally changing fixtures, use `npm run data` and review the generated indexes and cases before committing. See [the maintenance notes](../CONTRIBUTING.md).

## Web version

The [public comparison page](https://prcrecluse.github.io/fatepal/) serves the same calculator together with seven worked examples, a [JSONL download](https://prcrecluse.github.io/fatepal/pairs.jsonl) and the [field schema](https://prcrecluse.github.io/fatepal/schema.json). For links to synthetic examples, use a fragment such as [#case=FPX-065&lang=en](https://prcrecluse.github.io/fatepal/#case=FPX-065&lang=en). Supported language values are `en`, `zh-CN` and `zh-TW`.

To inspect the hosted files locally, run `npm run build` followed by `node scripts/site.mjs`. The latter writes `dist/site/` with the public FatePal canonical URL. Change this value before publishing a separate site. The single-file offline app remains `dist/index.html`.

## Compare two timing conventions

From Chart Lab 1.1.0, `chart(input).timingAudit` includes the original year and month, the same instant expressed in the calendar table's UTC+08:00 clock, differences, the two local clocks, and the engine's onset status. When a year or month differs, `nearestJie` gives the closest monthly term and its UTC time from the embedded lunar calendar. `clockDeltaSeconds` is Zi Wei time minus BaZi time.

```sh
node src/cli.mjs timing examples/fold.json
node src/cli.mjs verify FPX-049
```

The first command accepts a local chart JSON file or standard input. The second reads two stored [reference calculations](../verification/README.md) for a synthetic ID. For FPX-049 they use a separate ephemeris, which rounds the crossing to 04:58:46 UTC. The in-browser calendar table gives 04:58:47 UTC. Both place the two New York instants after the term.

The `appVersion` export follows the current software. The `version` export and the original `compare` payload retain data version 1.0.0 so scripts can reproduce the frozen fixtures. To inspect an existing side, pass `pair.left` or `pair.right` to `timingAudit` from `src/index.mjs`. For the underlying engine's onset status use a full `chart` call.

## Which pillar occurrence does this BaZi reading cite?

Use the [local relationship example](relationship-reading.md) after `npm ci` to inspect the exact positions, secondary relations and a date-only response. Run `node src/cli.mjs relationship -` for JSON on standard input. The [implementation](../src/relationship.mjs) accepts one local chart object or just a date and gender. The [four examples](../examples/relationship-reading.mjs) include an unknown hour. Its return value is separate from the stable chart API.

## How do I compare BaZi solar months?

The [Solar Months examples](../experiments/solar-months/README.md) run locally from the repository root. The standalone entry point does not require an npm install. Use `node src/solar-cli.mjs --help` or the equivalent `node src/cli.mjs solar --help` in a full installation.

```js
import {
  birthDays, checkSolarMinute, compareSolarMonths, monthAtInstant,
  monthReading, monthsOfYear, solarMonthReport
} from './src/solar-months.mjs'

const birth = {date: '2000-02-29', time: '23:30', timeZone: 'Asia/Shanghai', boundary: 'both'}
const display = {year: 2027, timeZone: 'Asia/Hong_Kong'}
const calendar = monthsOfYear(display)
const possible = birthDays(birth)
const report = solarMonthReport({...display, birth})
const seventhMonth = monthReading('丁巳', calendar.months[6].pillar)
const match = compareSolarMonths('丁巳', '壬寅', '壬子')
const probe = checkSolarMinute({date: '2017-08-07', time: '15:40', timeZone: 'Asia/Hong_Kong'})
const instant = monthAtInstant('2017-08-07T07:40:00Z')
console.log(possible.days.length, report.readings.length, seventhMonth.role,
  match.shared.visibleStem, probe.instants, instant.status)
```

This prints `2 2 伤官 true 60 different`. Months are numbered from 1 at Lichun. The seventh month above uses zero-based array index 6 for the month opening at the Start of Autumn. The returned interval includes its start and excludes its end. Calendar years cover 1901–2098.

`birth` accepts either `{dayPillar: '丁巳'}` or a local date with a time zone, optional clock time and day rule `'00'`, `'23'` or `'both'`. Omitting the clock tests every local minute at second zero. A supplied HH:mm in `birthDays` selects the start of that minute. A missing date raises `MISSING_DATE` and a missing time raises `MISSING_TIME`.

`checkSolarMinute` interprets HH:mm as 60 whole seconds or HH:mm:ss as one second. Read the `gaps` array and every offset in `occurrences`. Runs include both their first and last seconds. `status` compares `table` and `reference` at the actual instant. Its values are `same`, `different`, `table_only` and `outside`. The separate `wallTable` applies the written date and time to a fixed UTC+08 table. `wallChanged` is null when either table input lies outside the supported range. The difference between clock conventions can be larger than the difference between calculations.

`monthAtInstant` requires a UTC string ending in `Z`. It accepts up to three fractional digits. A JSON report preserves birth input fields. The [Markdown formatter](../src/solar-report-format.mjs) omits the birth date and time. See the [calendar writer](../src/solar-calendar-file.mjs) for the precise list of event fields.
