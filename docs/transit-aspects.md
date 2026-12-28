# How can the same Sun–Jupiter conjunction be applying in one chart and separating in another?

[简体中文](transit-aspects.zh-CN.md) · [繁體中文](transit-aspects.zh-TW.md) · [Source](../src/transit-aspects.mjs) · [Examples](../examples/transit-aspects.mjs) · [Reproduction notes](../experiments/transit-aspects/README.md)

At **13:00 UTC+08 on 1 December 2002**, the model places the transiting Sun at **248.816279101°**. Two synthetic births on 15 June 1995 put natal Jupiter on opposite sides of that longitude. Both charts use 120° E, 30° N and UTC+08.

| Local birth time | Fixed natal Jupiter | Distance from conjunction | Phase at 13:00 | Model crossing on 1 December, UTC+08 |
| --- | ---: | ---: | --- | --- |
| A · 09:37 | 248.821090642° | 0.004811542° | Applying | 13:06:50–13:06:51 |
| B · 13:37 | 248.801180694° | 0.015098406° | Separating | 12:38:33–12:38:34 |

The Sun is moving toward A’s Jupiter and has already passed B’s. At a 6° orb, A has 28 contacts and B has 23 out of 120 possible pairs each. Their 20 shared contacts have matching body, aspect and natal point IDs. **Only `Sun:conjunction:Jupiter` changes phase among those 20.** The seconds bracket a crossing in the calculation. They do not establish an observed crossing time to one-second accuracy.

## Reproduce the comparison

Run from the repository root with Node.js 20+ and the locked dependencies. No service or user record is needed.

```sh
node examples/transit-aspects.mjs en same
node examples/transit-aspects.mjs en edge
node examples/transit-aspects.mjs en fold
node examples/transit-aspects.mjs en passes
node examples/transit-aspects.mjs en station
node examples/transit-aspects.mjs en axes
node --test test/transit-aspects.test.mjs
node experiments/transit-aspects/audit.mjs --check
```

```js
import { compareTransitAspects, createTransitReader } from './src/transit-aspects.mjs'
const a = {
  date:'1995-06-15', time:'09:37', gender:'female', longitude:120, latitude:30,
  offset:8, solar:false, midnight:false,
}
const b = { ...a, time:'13:37' }
const q = { date:'2002-12-01', time:'13:00', offset:8 }
const both = compareTransitAspects(a,b,q)
console.log(both.comparison.phaseChanges)

const reader = createTransitReader(a)
try {
  const one = reader.at({ ...q, transit:'Sun', natal:'Jupiter', aspect:'conjunction', orb:6 })
  console.log(one.rows[0].signedErrorDeg, one.rows[0].phase)
  console.log(one.natal.input, one.transit.input)
} finally {
  reader.close()
}
```

For a single query, `transitAspects(birth, query)` returns the same shape as `reader.at(query)`. Each row has three JSON pointers in `refs`, in order of moving longitude, fixed longitude and moving speed. Resolve them from the root of the single result, or within `left` or `right` when comparing. The two `input` objects can independently reproduce the underlying positions with the local [OpenFate natal tool](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/natal-tools.ts#L289-L301). FatePal computes the contacts between charts and the phase. The tool’s own `aspects` array compares bodies within one chart.

## What the fields mean

- Supply a Gregorian birth minute in 1901–2098 in the usual chart format. The Western calculation uses the civil instant. Changing the gender, solar correction or day boundary alone does not move it. Birth coordinates locate the Ascendant and Midheaven.
- Supply the target date in 1900–2099 and a time in `HH:mm` or `HH:mm:ss`. A minute is evaluated at second 00. Each side needs an explicit numeric `offset` in hours from −12 to +14 in whole minutes, including daylight saving. Zero is valid. There is no default time. `targetRelation` marks `before`, `same` or `after` relative to birth. Earlier epochs allow geometry checks.
- On either clock, optional `timeZone` checks the supplied offset against the runtime’s zone rules. A repeated time needs an independently supported occurrence. Gaps, mismatched offsets and unsupported historical second offsets fail. Optional `requiredTzdb` also requires an exact runtime database version.
- Select one `transit` body, one `natal` point or one `aspect`, independently. Unfiltered, 10 moving bodies are paired with 10 fixed bodies and the two natal angles. The five angles are 0°, 60°, 90°, 120° and 180°. Each pair returns the closest one, including misses, sorted by increasing deviation. A tie favors the smaller angle and sets `nearestTie`. The allowed orb is 0–12°, inclusive, so two types cannot both qualify for the same pair.
- `separationDeg` is the shorter arc in longitude. `deviationDeg` is its absolute difference from the aspect angle. `marginDeg` is the chosen orb minus the deviation. `inOrb` includes equality. The calculation uses unrounded longitudes. Latitude does not enter this angular separation.
- `signedErrorDeg` keeps the side of the nearest oriented aspect. The local rate of change of the deviation is its sign times the transiting longitude speed. A negative rate means closing, a positive rate means opening. Within the orb this gives `applying` or `separating`. Outside it, `phase` is null. For exact numerical equality, an engine station or an ambiguous direction the rate is null. The natal point stays fixed even if that body was moving at birth.

## Four checks worth repeating

**Why do two displayed 6.0000° distances disagree?** At 12:08:50 UTC on 20 March 2024 the Sun is at 0.374214098° and natal Saturn at 354.374221831°. The short arc crosses 0° and measures 5.999992267°. One second later it is 6.000003763°, outside the limit. The [reading summary](../vendor/openfate/astrology-engine/src/reading-facts.cjs#L17-L38) truncates longitudes to four decimals. Both displayed pairs become 0.3742° and 354.3742°. Recalculate from `positions` in the raw engine result.

**Which 01:30?** Use the two [FPX-049](../data/pairs.jsonl) instants only as target clocks against A. On 7 November 2021 in New York the Moon–Saturn square is 6.464826005° from exact at 05:30 UTC and 5.842934432° away at 06:30 UTC. Only the second qualifies. In Auckland, FPX-071 repeats 02:30 on 2 April 2023. Both Moon–Midheaven squares qualify. At 13:30 and 14:30 UTC **on 1 April** the phase changes from applying to separating.

**Can retrograde motion bring a body back?** Daily samples from 1 January 2023 through the start of 1 January 2025 UTC bracket five passages of Pluto over natal Uranus at 299.831096396°. They fall on 15 March and 20 June 2023, then 15 January, 13 September and 9 November 2024. The second and fourth are retrograde. A six-hour grid gives the same five brackets. Both grids can miss a touch or a reversal between samples.

**When is direction withheld?** At 00:00 UTC on 8 December 2024 Neptune’s centered speed is approximately +0.00000454064° per day. OpenFate marks speeds below 0.00001° per day in absolute value as stationary. Its trine to natal Pluto is in orb with `phase: "stationary"`. A small positive value alone does not establish an applying or separating phase under this rule.

## Precision, privacy and credits

[OpenFate’s position engine](../vendor/openfate/astrology-engine/src/index.cjs#L43-L169) uses Astronomy Engine 2.1.19, tropical geocentric true ecliptic coordinates of date. The two epochs use their respective tropical longitudes. Velocity comes from a centered estimate one hour on each side. A local trend does not guarantee a later exact contact. The [reference check](../experiments/transit-aspects/reference.json) compares 20 longitudes at just two epochs, with a maximum absolute difference of 0.003159342° against the published Horizons fixtures. The sample cannot bound the error at other epochs. No prediction of events follows from these calculations.

The module performs no network or storage I/O. Results contain identifying timestamps and coordinates. Keep them private. Closing a reader releases its stored natal source, leaving any returned copies intact. For browser builds set `'process.versions.tz':'null'` in esbuild’s `define` as in the [offline test](../test/transit-aspects.test.mjs). A browser with no reported tzdb version cannot satisfy a version pin.

FatePal contributors, OpenFate and Donald Cross’s Astronomy Engine. [MIT code](../LICENSE) · [CC BY 4.0 examples](https://creativecommons.org/licenses/by/4.0/) · [Notices](../NOTICE.md).
