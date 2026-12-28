# What changed in my two readings?

[Compare reports in the browser](https://prcrecluse.github.io/fatepal/compare/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/compare/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/compare/)

Expand **Check 147 rules on these two charts** to review individual decisions using the [local reader](local-rule-evidence.md). This extra panel runs when opened and releases its readers when closed. Its results are separate from the chapter JSON. Raw checks keep their original wording. A chart can match if just one of several alternative groups succeeds.

Use `readingComparison(a, b)` to compare two complete chart inputs locally. It returns 39 chapters, each with the original Chinese reading and the English notes, plus the chart fields cited on each side. Compare each language with itself. Its wording and citations can differ from those of the other language.

For just the 18 summary fields, use [`compare`](api.md#reproduce-a-chart). For the Zi Wei Body palace and its nominal ages, cycle timing or the day–hour rule, [`comparisonDetails`](../src/comparison-details.mjs) provides a smaller view. This module adds a chapter-by-chapter comparison across BaZi, Zi Wei Dou Shu and Western astrology. No published case ID is required.

## Follow a change that leaves the English text intact

In this [synthetic input pair](../examples/reading-comparison.json), both sides record 03:02 on 29 February 2000, UTC+08:00, at 121.52° E and 31.18° N. The day changes at midnight. Only the apparent solar time correction changes. After [installing the project dependencies](places/README.md#run), run this from the repository root.

```sh
node --input-type=module <<'JS'
import { readingComparison } from './src/reading-comparison.mjs'
import { exampleSummary } from './examples/reading-comparison.mjs'

const a = {
  date: '2000-02-29', time: '03:02', gender: 'female',
  offset: 8, longitude: 121.52, latitude: 31.18, solar: false, midnight: true
}
const b = { ...a, solar: true }
const result = readingComparison(a, b)
const note = result.chapters.find(c => c.system === 'bazi' && c.id === 'love').en
const changes = note.modified.map(pointer => ({
  pointer, ...result.fields.bazi[pointer]
}))
console.log(note.kind, changes)
console.log(JSON.stringify(exampleSummary({ a, b }), null, 2))
JS
```

The English note is `evidence-only`. Its title and paragraphs are identical. The hour pillar changes from 壬寅 to 辛丑, and `/pillars/hour/stemTenGod` changes from 正官 to 偏财. See the [short result](../examples/reading-comparison-summary.json).

| Check | Left, civil | Right, apparent solar |
| --- | --- | --- |
| BaZi clock | 03:02:00 | 02:55:27 |
| Zi Wei clock | 03:02:00 | 02:55:28 |
| English note’s month–day link | `/interactions/0` | `/interactions/1` |
| Separate day–hour rule | `day-hour-harm` | `day-hour-no-link` |

The note cites the same interaction ID on both sides, `HARM:month:寅|day:巳`. Its array position changed. On the left, `/interactions/1/id` refers to a different occurrence, `HARM:day:巳|hour:寅`. Match the side, ID and pillar roles before interpreting an array index. The [independent relationship rule](relationship-reading.md) has its own citations.

## Input and privacy

Each argument follows the [`chart` input contract](api.md#reproduce-a-chart). Supply a local Gregorian date, a known `HH:mm` time, the numeric UTC offset in hours, longitude, latitude and the traditional `gender` cycle setting. Both `solar` and `midnight` default to `true`. Set `midnight` to `false` to use 23:00 as the day boundary. Enter the original clock time even when requesting a solar correction.

Resolve a named time zone before comparing. If one clock reading has two UTC candidates, each candidate can supply one side. If the time falls in a gap, check the source record first. An absent hour throws an error. For a date-only request use [`relationshipReading`](../src/relationship.mjs) with just the date and gender setting.

[The module](../src/reading-comparison.mjs) performs no storage, telemetry or requests. The result omits the original input objects, names, geographic coordinates and full charts. Time stamps, offsets, derived dates and reading text are sensitive. Avoid public logs and discard reports after use. In a browser, render text as text and run the synchronous calculation on submission or in a worker.

## Return contract

`profile` is `fatepal-reading-comparison/1`. `version` identifies the chart data contract and `appVersion` identifies the application.

| Property | Meaning |
| --- | --- |
| `changedInputs` | Names of differing normalized inputs in the same order as `compare`. |
| `left`, `right`, `changed`, `stable` | The two summary objects and the two disjoint lists of summary keys. |
| `timing` | Each chart’s original [timing audit](api.md#compare-two-timing-conventions), including its civil instant, chart terms, term values at the instant and any nearest monthly boundary. |
| `boundaries` | Offset, clock convention, day boundary and date checks for each side. |
| `cycle` | The existing BaZi cycle onset view, with its evidence kept as `pointers`. An unavailable calculation keeps its status and leaves the start, direction and first cycle null. |
| `relationship` | A separate day–hour rule, its version, branch labels, selected and secondary interactions, pointers and selected IDs outside the short English note. |
| `counts.zh`, `counts.en` | Independent totals for the two languages. |
| `chapters`, `fields` | The readings and a shared dictionary of cited values, described below. |
| `scope`, `attribution` | Limits, engine credits, sources and reuse terms. |

Each of `timing`, `boundaries`, `cycle` and `relationship` has `left` and `right` objects plus `changed`, an array of differing top-level keys. For a cycle or relationship pointer, use `fields.bazi[pointer][side]`.

The boundary checks distinguish several questions.

- `clock` is `civil` or `apparent-solar`. `offset` is in hours and `dayStartsAt` is `00:00` or `23:00`.
- `baziClockDateChanged` and `ziweiClockDateChanged` compare each engine’s clock date with the supplied local date. `placementDateChanged` compares Zi Wei’s placement date with its own clock date.
- `clocksDiffer` compares the two clocks on that side. `timing[side].clockDeltaSeconds` is Zi Wei time minus BaZi time, including any date difference.
- `termDifferences` lists year or month differences between the chart and the term table at the same instant. The original chart terms remain in the reading.

### Find an assertion and read its evidence

Each chapter has `system` (`bazi`, `ziwei` or `western`), `id`, a one-based `number` within its system, and `zh` and `en` blocks. Select by system and ID together. Each language block contains `left`, `right`, `changed`, `kind` and the pointer lists `added`, `removed` and `modified`.

Each side provides `title`, ordered `parts` of `{name, text}` and ordered `pointers`. Single-paragraph originals have an empty part name. To read the cited value, follow `fields[system][pointer][side]`. Every pointer is relative to that side’s `chart(input).systems[system].chart`. A missing side key means the dictionary has no citation for that side at this path. Check the chapter’s own pointers to know whether that particular reading cited it.

When the source supplies paragraph-level citations, `byPart[i]` lists zero-based positions in that side’s `pointers` for paragraph `i`. Otherwise use the chapter-level list. Repeated references retain their order.

A chapter can retain the same list of paths while a paragraph draws on different fields. In the [public pair](../src/cases.mjs) `FPX-027`, the BaZi `temperament` chapter in Chinese keeps its chapter-level pointers. On the left, the tenth part cites both `/pillars/year/stemTenGod` and `/pillars/hour/stemTenGod`. On the right it cites only the first. For either side, `view.byPart[9].map(i => view.pointers[i])` recovers that part’s paths, where `view` is the corresponding language side. The flags below describe the chapter as a whole.

| Flag | What is compared |
| --- | --- |
| `changed.reading` | Title, part names and body text in order. |
| `changed.paths` | The ordered list of cited pointers, including repetitions. |
| `changed.values` | Values at paths cited by both sides of this language block. An object or array is compared as a whole. |
| `changed.evidence` | Any difference in paths or shared values. |

`added` and `removed` preserve surplus occurrences in source order. Reordering alone can change `paths` while both lists stay empty. `modified` lists each changed shared pointer once. Do not infer that a newly cited path appeared in the underlying chart or that a removed citation erased a field.

`kind` is `unchanged`, `reading-only`, `evidence-only` or `both`. The corresponding count keys are `unchanged`, `readingOnly`, `evidenceOnly` and `both`. They sum to `total`, which is 39 per language. The overlapping counters `reading`, `evidence`, `paths` and `values` count true flags.

A larger cited object can change while the part discussed in the text stays fixed. A wording change with equal citations is reported as such. No extra cause is inferred. Agreement between two endpoints also leaves intervening minutes untested.

## Sources

FatePal contributors wrote the comparison and English notes. OpenFate supplies the underlying calculations and Chinese reading rules. The day–hour rule uses the [relationship reader](../src/relationship.mjs) and retains its own upstream version and source URL in `attribution.relationship`. The software uses [MIT](../LICENSE). The adapted readings carry [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) attribution. Keep the [source credits](../NOTICE.md) and identify changes when redistributing. These examples test calculation conventions and cannot establish predictive accuracy.
