# How can a rule match when a check fails?

[Check both charts in your browser](https://prcrecluse.github.io/fatepal/compare/) · [Search published examples](https://prcrecluse.github.io/fatepal/patterns/) · [Decode all 49,392 public outcomes](rule-outcomes.md)

A Zi Wei Dou Shu rule can accept either of two groups of conditions. One group passes and the other fails. The overall result can still be `matched`. For a Western Grand Trine, a single passing angle leaves two other angles to check.

The [local reader](../src/local-rule-evidence.mjs) lets you inspect the original decision and its cited fields for any complete [chart input](api.md#reproduce-a-chart). It runs the installed engines at the supplied minute. You can examine 28 BaZi rules, 83 Zi Wei Dou Shu rules and 36 Western astrology rules. No case ID or connection is needed. The [public case commands and MCP tools](pattern-evidence.md) keep their existing scope.

You can also [check a single pattern through an explicitly enabled stdio client](local-mcp.md). Compare a [Grand Trine miss](https://prcrecluse.github.io/fatepal/local-mcp/#trine) with a [T-Square match](https://prcrecluse.github.io/fatepal/local-mcp/#square) on the same chart. For the limits of the Zi Wei profile, follow [six placement checks and a positive control](https://prcrecluse.github.io/fatepal/ziwei-rules/).

## Try one clock reading

This [synthetic example](../examples/local-rule-evidence.json) uses 23:12 on 19 August 2026, UTC+05:45, at 85.324° E and 27.7172° N. The settings request apparent solar time and a day boundary at 23:00. Use Node 20 or later in a checkout with the locked dependencies installed. Run this example from the repository root.

```sh
node --input-type=module <<'JS'
import { createLocalRuleReader } from './src/local-rule-evidence.mjs'

const input = {
  date: '2026-08-19', time: '23:12', offset: 5.75,
  longitude: 85.324, latitude: 27.7172, gender: 'female',
  solar: true, midnight: false
}
const reader = createLocalRuleReader(input)
try {
  const { result, evidence } = reader.read('ziwei', 'lu-horse')
  console.log(reader.list().length, result.status)
  console.log(result.checks.children.map(group => group.status).join(', '))
  console.log(evidence.failedChecks[0])
  console.log(evidence.fields.find(f => f.pointer === '/palaces/6/minorStars/0/name').value)
} finally {
  reader.close()
}
JS
```

The four lines print `147 matched`, `matched, miss`, `/checks/children/1` and `天馬`. The last two values come from different documents.

- Follow `/checks/children/1` inside `result`. It identifies the second alternative, which failed. The first alternative passed.
- Follow `/palaces/6/minorStars/0/name` in the full Zi Wei natal chart. It identifies 天馬 in the Life palace. The transformation 祿 at `/palaces/0/majorStars/0/transformation` is in the opposite palace, 遷移. The first alternative allows this arrangement.

The [short output](../examples/local-rule-evidence-summary.json) shows three more decisions from the same minute. To produce this selection, call [`localRuleExample(input)`](../examples/local-rule-evidence.mjs) with the same input.

| Rule | Decision | What to inspect |
| --- | --- | --- |
| BaZi `food` 食神格 | `review` | The second check fails. The atlas takes the entire string `丙午 丙申 丙寅 戊子` as its input. Its checks give labels and pass flags. |
| Western `grand-trine` | `miss` | The nearest group contains Venus, Uranus and Pluto. Their three departures from 120° are about 7.05°, 8.79° and 1.74°. Only the last lies within the 6° allowance. |
| Zi Wei `water-stars` 水上駕星 | `needs-input` | No annual observations were supplied. The engine cites no natal fields for this rule. |

For the first angle, Venus and Uranus have longitudes of about 192.54247° and 65.49072°. Take the smaller arc between the two and compare it with 120°. For exact replication, use the full numbers in `evidence.fields`. The [reading chart](../vendor/openfate/astrology-engine/src/reading-facts.cjs) truncates these longitudes to four decimal places.

## Reader contract

Use `createLocalRuleReader(input)` for a session or `localRuleEvidence(input, system, id, observations?)` for one result. Both are synchronous. A browser build should bundle the local module for a modern browser with `structuredClone`.

Supply a local Gregorian date in 1901–2098, a known `HH:mm` time, the numeric UTC offset in hours, longitude, latitude and the traditional `gender` setting. An offset can include whole minutes from UTC−12 to UTC+14. Use longitudes from −180° to 180° and latitudes strictly between −90° and 90°. Enter the original clock time. `solar` and `midnight` both default to `true`. Resolve a [named time zone](places/README.md) first. Test both candidates separately for a repeated clock reading. A nonexistent clock time needs clarification. Missing hours are rejected.

| Method | Returned data |
| --- | --- |
| `reader.list()` | A fresh array of `{system, id, name, status}` for the base chart. Select by system and ID together. |
| `reader.read(system, id, observations?)` | A detached copy of the original rule in `result`, its `evidence`, timing flags, version identifiers and source credits. |
| `reader.root(system)` | A detached copy of the complete source document for this system. It can reveal the original birth details. |
| `reader.close()` | Releases references held by the session. Further list, read or root calls throw. Previously returned copies remain with the caller. |

A single response uses profile `fatepal-local-rule/1`. `version` identifies the chart data contract. `appVersion` identifies the application. Each response retains `system` and `attribution`. The original rule preserves its name, check order, sources where available, instances and nearest failed candidate where supplied.

### Two kinds of pointers

`evidence.failedChecks` and `evidence.pendingChecks` are paths into **`result`**. A failed group and its children can each appear. Counting them as individual votes would change the rule. Only `match` and `matched` are affirmative. `outside` and `miss` are definite negatives. Keep `review` and `needs-input` separate.

`evidence.fields` lists each cited chart pointer and its value once. Resolve each pointer against **`reader.root(system)`** for this same input. `evidence.root.document` identifies the document. A selected condition can require a search across more of the chart than the fields it explicitly cites.

| System | Source document | Basis |
| --- | --- | --- |
| `bazi` | `systems.bazi.chart` | `input` refers to the one value the [atlas](../vendor/openfate/atlas/rules.mjs) evaluates at `/fourPillars`. No per-check pointers are inferred. |
| `ziwei` | `openfate-ziwei-natal/1` | `references` follows the [natal reader](../src/ziwei-evidence.mjs), including nested groups and decade periods. `none` means no chart pointer was emitted. |
| `western` | `openfate-western-natal/1` | `references` follows the [engine’s checks](../vendor/openfate/astrology-engine/src/patterns.cjs) in top-level conditions, individual instances and the nearest candidate. The engine uses whole-sign houses. |

### Optional observations and timing

The [tested Zi Wei observations](../test/local-rule-evidence.test.mjs) apply to one call only. `return-in-glory` accepts `{youthSetback: true}` or `{youthSetback: false}`. `water-stars` accepts `{yearOutcomes: [...]}` with distinct integer nominal ages 1–150 and `outcome` values `favorable` or `difficult`. The latter rule can use observations without citing a natal field. `evidence.observationKeys` names the supplied options. Leave unknown observations out. A subsequent call without them uses the initial chart.

`timing.clock` and `timing.dayStartsAt` preserve the selected conventions. `baziClockDateChanged` and `ziweiClockDateChanged` compare each engine’s date with the local input date. `placementDateChanged` compares Zi Wei’s placement date with its own clock date. `clockDeltaSeconds` measures Zi Wei time minus BaZi time. `termDifferences` lists differences between the chart’s year or month and the term table at the same instant. The original chart terms remain in force. See the [timing guide](api.md#compare-two-timing-conventions).

## Privacy, coverage and credit

Normal replies omit raw birth records. Complete roots can contain an input object or a date-derived identifier. Treat the fields and decisions as private too. Keep personal examples out of logs, URL fragments, analytics and public issues. Close the reader when finished. The module has no persistent store or network requests. Closing a session cannot erase copies another caller has kept.

The [public coverage index](rule-index.md) documents affirmative examples for 106 rules in the 336 public chart sides. The 81 additional times raise that total to 139. Six Zi Wei rules have only negative examples in these sets. Two require observations. These are coverage counts for selected inputs. They cannot establish frequency or predictive accuracy.

FatePal contributors provide the local comparison and reference tools. OpenFate Engineering and OpenFate supply the underlying engines and reading rules. Retain the [source acknowledgements](../NOTICE.md) and [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) credits for adapted material, and identify any changes. The software is [MIT licensed](../LICENSE).
