# Transit aspects · reproducible checks

[English](../../docs/transit-aspects.md) · [简体中文](../../docs/transit-aspects.zh-CN.md) · [繁體中文](../../docs/transit-aspects.zh-TW.md) · [Audit rows](audit.json) · [Tests](../../test/transit-aspects.test.mjs)

Run from the repository root with Node.js 20+ and the locked dependencies. All commands below work offline.

```sh
node --test test/transit-aspects.test.mjs
node examples/transit-aspects.mjs en
node examples/transit-aspects.mjs zh-cn
node examples/transit-aspects.mjs zh-tw
node experiments/transit-aspects/audit.mjs --check
```

Omit `--check` for fresh JSON on stdout. [The audit](audit.mjs) reads synthetic inputs from [src/cases.mjs](../../src/cases.mjs) and the [demonstrations](cases.mjs). The denominators differ across the checks.

| Question | Denominator | Result under the stated inputs |
| --- | ---: | --- |
| Does the raw natal source reproduce the compact chart after its four-decimal truncation? | 168 pairs × 2 sides × 12 longitudes | 4,032 matches |
| At the birth instant, do cross-chart results agree with the original natal aspects? | Within-chart hits in the upstream body order, excluding self pairs and angles | 4,406 matches, plus 3,360 exact same-body conjunctions counted separately |
| At 2024-12-31 13:00 UTC+08, how many pairs are within 6°? | 336 charts × 10 moving bodies × 12 natal points | 11,049 of 40,320, including 5,368 applying and 5,681 separating |
| Does a second computation agree on local direction at this target? | 40,320 rows, no exclusions for an exact crossing within the finite-difference step | 40,320 signs agree |
| What if the 24 public repeated minutes are target clocks for the 09:37 natal example? | 24 pairs of target instants | 13 change contact IDs. One further pair, FPX-071, retains all IDs and changes the Moon–Midheaven square’s phase. |

The fixed target is **2024-12-31 05:00:00Z**, after all 336 synthetic birth times. The audit uses `atan2(sin Δ, cos Δ)` to check the short arc independently of the module’s remainder formula. It checks direction from the difference in absolute deviation at one second on each side of the target. The module itself uses the upstream signed speed estimated from longitudes an hour on each side. Both paths share the same ephemeris. Neither counts a phase for a miss. Counts describe these inputs only.

## Bracketing repeated passages

```js
import { bracketTransitCrossings } from './experiments/transit-aspects/crossings.mjs'
import { morning, plutoUranus } from './experiments/transit-aspects/cases.mjs'
const scan = bracketTransitCrossings(morning, { ...plutoUranus, stepHours:6 })
console.log(scan.brackets.map((b) => [b.left.utc, b.right.utc, b.left.motion]))
```

The scan includes the start UTC midnight and excludes the end UTC midnight. It samples the end to test the final cell. Both oriented branches are checked for sextiles, squares and trines. Conjunction and opposition each have one direction modulo 360°. Use `boundary:'orb'` for the edges of a positive orb or the default `'exact'` for the ideal angle. A jump across the opposite longitude cannot stand in for a crossing. A sign change is bisected to adjacent integer UTC seconds. An exactly sampled equality is reported once.

| Pluto relative to natal Uranus, UTC | Motion | Left to right |
| --- | --- | --- |
| 2023-03-15 00:41:47–48 | Direct | Applying → separating |
| 2023-06-20 14:53:26–27 | Retrograde | Applying → separating |
| 2024-01-15 20:28:06–07 | Direct | Applying → separating |
| 2024-09-13 08:26:25–26 | Retrograde | Applying → separating |
| 2024-11-09 03:43:55–56 | Direct | Applying → separating |

These five brackets agree on 24-hour and 6-hour grids from 2023-01-01 to 2025-01-01. A tangent or more than one crossing in a cell can escape sign sampling. A one-second bracket describes the numerical procedure only. `exhaustive` is always false. The synchronous experiment accepts whole UTC dates in 1900–2099 and steps of 1, 2, 3, 4, 6, 8, 12 or 24 hours. It rejects more than 4,096 grid intervals or 12,288 total evaluations in one run. Use a worker for extended interactive scans.

## Separate position check

The optional [reference script](reference.mjs) requires a pre-existing local checkout of [openfate-ai/astrology-engine at 665ff819](https://github.com/openfate-ai/astrology-engine/tree/665ff8193a59697414b33fb12a11a54989b194b6). Pass that checkout’s path as the only argument. The script verifies SHA-256 for the original [Horizons](https://github.com/openfate-ai/astrology-engine/blob/665ff8193a59697414b33fb12a11a54989b194b6/data/horizons-reference.json) and [angle](https://github.com/openfate-ai/astrology-engine/blob/665ff8193a59697414b33fb12a11a54989b194b6/data/angles-reference.json) fixtures before reading them. It prints a summary matching [reference.json](reference.json). No ephemeris download or service call occurs.

The maximum longitude difference is **0.003159342°** across 10 bodies at 2000-01-01 12:00 UTC and 2024-04-08 18:00 UTC. For the four upstream Swiss Ephemeris angle fixtures, maximum differences are 0.000035061° for the Ascendant and 0.000025945° for the Midheaven. These comparisons do not validate all other epochs, aspect meanings or predictions. The original [source and precision checks](https://github.com/openfate-ai/astrology-engine/blob/665ff8193a59697414b33fb12a11a54989b194b6/test/chart.test.cjs) use a 0.01° per-value tolerance.

## Reuse

The single-instant [module](../../src/transit-aspects.mjs) imports only the vendored position engine and civil-time resolver. An unfiltered query returns 120 rows, including misses. Prefer the `transit`, `natal` and `aspect` filters for small tool responses. A result includes raw coordinates and birth times. Do not publish real inputs or include them in URLs or logs.

FatePal contributors. [MIT code](../../LICENSE), [CC BY 4.0 synthetic examples](https://creativecommons.org/licenses/by/4.0/). OpenFate supplies the natal engine and reference fixtures. Astronomy Engine by Donald Cross supplies the ephemeris. [Notices](../../NOTICE.md).
