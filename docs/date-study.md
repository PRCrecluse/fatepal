# When does a BaZi cycle actually begin?

[Compare two times in FatePal](https://prcrecluse.github.io/fatepal/date-study/) · [简体中文](date-study.zh-CN.md) · [繁體中文](date-study.zh-TW.md) · [Replay the code](../examples/date-study.mjs)

A ten-year row labelled **2002–2011** does not identify the day a cycle starts. Both example charts list 癸未 first. At 13:00 on 1 December 2002, only the chart for 13:37 has reached that boundary. A comparison across three systems also shows why a shared label can hide a different palace or direction of motion.

These are two synthetic birth records for 15 June 1995. Both use UTC+08:00, 120° E, 30° N, the female convention, civil time and a day beginning at 23:00. The target is 1 December 2002 at 13:00:00 UTC+08:00. The transit uses an inclusive 6° orb.

| Field | A at 09:37 | B at 13:37 |
| --- | --- | --- |
| Four Pillars | 乙亥 壬午 丁丑 乙巳 | 乙亥 壬午 丁丑 丁未 |
| First nominal onset | 17 Dec 2002, 09:37 | 27 Nov 2002, 13:37 |
| Active cycle at the target | Still before onset | 癸未 |
| Zi Wei monthly Life palace | Home (田宅), index 2 | Health (疾厄), index 4 |
| Wen Qu in the natal chart | Wealth (財帛), index 7 | Life (命宮), index 9 |
| Wen Qu in the monthly layer | Friends (僕役) | Friends (僕役) |
| Natal Jupiter, degrees | 248.821090642 | 248.801180694 |
| Sun–Jupiter conjunction | 0.004811542° applying | 0.015098406° separating |

## Which differences can you check independently?

**1. Why can the later birth reach onset earlier?** Both examples count forward to the same solar term, 小暑. B is four hours closer. With three days converted to one symbolic year, this changes the start offset by twenty symbolic days. The first onset is an engine value. The later ten-year boundaries in this tool are derived on the nominal birth calendar. [Inspect the two cuts in 2012](luck-cycle.md) or [compare a recorded second with a whole minute](bazi-second.md).

**2. Can two branches with the same character be merged?** In B the natal hour and the decade both supply 未. Removing the decade leaves the day–hour clash intact. Removing the annual branch changes a different subset. Count a relation requiring both roles only once. [Reproduce the branch check](../experiments/branch-roles/README.md).

**3. Why can the four stars match in different palaces?** Under the selected Zhongzhou convention, lunar month ten has the stem 辛. Both charts assign Lu, Quan, Ke and Ji to 巨門, 太陽, 文曲 and 文昌 in that order. Compute the monthly Life index separately. With Tiger at zero, `(4 − 5 + 5 + 10) mod 12` gives 2 in A. Changing the birth hour index from 5 to 7 gives 4 in B. Keep both the natal and monthly labels when following a star. [Check the Zi Wei layers](ziwei-timing.md).

**4. How do we know the direction?** At the target the Sun is at 248.816279101°, moving forward between the two natal Jupiter positions. One minute later the deviations are 0.004107545° and 0.015802403°. The first shrank and the second grew. This is a local direction check. It makes no claim about the next exact contact or a life event. [Test the unrounded limit](transit-aspects.md).

## Reproduce the report

Use Node.js 20 or newer and the [locked dependencies](../package-lock.json). Install once at the repository root. The report then runs offline.

```sh
npm ci --ignore-scripts
node examples/date-study.mjs en
node examples/date-study.mjs --json
```

For a different query, edit a local script. The numbers below are public examples. Do not paste private records into a hosted shell.

```js
import { compareDateStudies, dateStudy } from './src/date-study.mjs'
import { studyText } from './src/date-study-text.mjs'

const a = {
  date: '1995-06-15', time: '09:37', offset: 8, gender: 'female',
  longitude: 120, latitude: 30, solar: false, midnight: false,
}
const b = { ...a, time: '13:37' }
const target = {
  date: '2002-12-01', time: '13:00:00', offset: 8,
  transit: 'Sun', natal: 'Jupiter', aspect: 'conjunction', orb: 6,
}
const pair = compareDateStudies(a, b, target)
console.log(pair.equal)
console.log(studyText(pair))
console.log(dateStudy(a, target).western.rows[0].phase)
```

The settings behind each result matter. The birth and target may each include a named IANA zone alongside the total offset. A nonexistent local time stops the calculation. Confirm the offset separately if the time occurs twice. A fixed offset alone does not identify a fold. Read the [local timing interface](local-timing.md) for all six optional tools.

## What should I quote?

The reproducible observation is the setting, engine version and field value. Cite [the two-server comparison](../experiments/timing-comparison/README.md) for the locked OpenFate and FatePal calls. Use [the recorded observations](../experiments/timing-comparison/observations.json) for machine-readable evidence. The implementations share calculation engines, so agreement is a compatibility check. It cannot establish predictive accuracy.

- `bazi.segments` separates the target interval at Li Chun and at cycle boundaries. The target offset places the annual cut. It does not convert a nominal onset to a physical instant.
- `ziwei.layers.monthly.changes` links a star to the original natal chart through `starRef` and to the stem table through `ruleRef`. The Zi Wei date is used as supplied.
- `western.rows[0]` carries the original longitudes and a raw orb test. Reopen the [full transit result](../src/transit-aspects.mjs) before resolving its source references. A minute uses its first instant.
- `equal` contains null when a comparison cannot be made, such as an unavailable onset or a query spanning two segments. A missing value is never counted as a match.

The default projection hides clock labels. For the synthetic example, pass `{ includeClocks: true }` as the last argument to show identifying calendar readings. Exports can still identify a record through the remaining fields. Use [the birth-second module](../src/bazi-second.mjs) separately when a BaZi birth second is known. This combined report keeps minute-level birth inputs.

FatePal contributors · OpenFate Engineering · OpenFate · [MIT code](../LICENSE) · [CC BY 4.0 examples](https://creativecommons.org/licenses/by/4.0/) · [Calculation sources](../NOTICE.md)
