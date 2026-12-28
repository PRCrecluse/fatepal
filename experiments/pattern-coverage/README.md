# How much can one minute change?

At 12:59 on May 18, 1990, all five checks for 化火格 pass. At 13:00 one fails. Calling the second result a negative would erase the distinction the BaZi rules make between `review` and `outside`. Try 16:30 on the same date to see a second check fail and the status change to `outside`.

This supplement gives **33 more rules a matched example and a definite negative on the same day**. For 32 of them the two results are one minute apart. For 化火格 the adjacent minute leads to `review`. All 15 BaZi rows include a third time to show all three states.

**简体中文**　原有 147 条规则中，106 条有命中例。补充 33 组同日对照后，139 条同时有命中和明确不符的例子。化火格在 12:59 命中，13:00 只差一项而待核，16:30 才明确不符。尚未命中的 8 条紫微规则中，6 条受到当前安星或宫位条件限制，2 条需要本人经历。本实验没有代填经历。

**繁體中文**　原有 147 條規則中，106 條有命中例。補充 33 組同日對照後，139 條同時有命中和明確不符的例子。化火格在 12:59 命中，13:00 只差一項而待核，16:30 才明確不符。尚未命中的 8 條紫微規則中，6 條受到目前安星或宮位條件限制，2 條需要本人經歷。本實驗沒有代填經歷。

## Read an example

Use Node 20 or later from the repository root. Install the locked dependencies once with `npm ci --ignore-scripts`. All following commands run offline.

```sh
node experiments/pattern-coverage/run.mjs transform-fire
node experiments/pattern-coverage/run.mjs pearl-at-sea
node experiments/pattern-coverage/run.mjs grand-sextile
node experiments/pattern-coverage/run.mjs pentagram
node experiments/pattern-coverage/run.mjs
node experiments/pattern-coverage/run.mjs --full
node experiments/pattern-coverage/run.mjs --index
node --test test/pattern-coverage.test.mjs
```

Choose any rule from [minutes.csv](minutes.csv). Each side includes the input, UTC instant, original checks, document root and selected JSON Pointer values. BaZi uses the chart’s `/fourPillars` string and lists the atlas’s derived hidden stems separately. Zi Wei and Western pointers refer to their full natal profiles. A third time can fall before the first pair.

With no argument, [the verifier](run.mjs) recalculates all 81 new inputs and reads the original match lists. The `--full` option also recalculates both sides of all 168 [original pairs](../../data/pairs.jsonl), checks their match lists and verifies [summary.json](summary.json). The `version` value identifies the chart data.

Use `--index` to locate one input for each observed rule and status. An `id` points to an original pair and side `a` or `b`. An `example` points to a CSV row and its `earlier`, `later` or `third` input. A chart may support several rules. To inspect another rule for that same time, pass its input to [chart()](../../src/index.mjs) and look up the ID in `systems[system].patterns`. The CSV introduces no new FPX or MCP IDs.

## What changed in the checks?

| Rule | Civil time, UTC+08:00 | What to verify |
| --- | --- | --- |
| `transform-fire` · 化火格 | 1990-05-18, 12:59 → 13:00 → 16:30 | The first three pillars stay 庚午 辛巳 癸未. 戊午 supplies the 戊 adjacent to 癸. At 己未 the partner is gone. At 庚申 the hour branch also contains 壬, giving the day stem a Water root. The failing checks go from zero to one to two. |
| `follow-strength` · 從強格 | 1983-11-22, 00:59 → 01:00 → 04:30 | At 01:00 the count of 印 falls from five to four, still enough for the threshold. Two other checks fail. 乙丑 breaks the all-印比 condition, and a hidden stem belongs to 官殺. At 丙寅 only the first of these two failures remains. |
| `pearl-at-sea` · 明珠出海 | 1984-06-29, 00:59 → 01:00 | The Life palace moves from 未 to 午. The empty array at `/palaces/5/majorStars` is a real value. At the second time `/palaces/4/majorStars` contains Zi Wei (紫微). Tai Yang (太陽) stays at 卯 and Tai Yin (太陰) stays at 亥. Two of four checks still pass. |
| `grand-sextile` | 2013-07-29, 19:40 → 19:41 | In the same group of six bodies, the Moon–Pluto separation changes from 113.993398° to 114.002066°. Its distance from 120° falls from 6.006602° to 5.997934°, crossing the 6° limit. The other 14 edges pass at both times. |
| `pentagram` | 1909-04-08, 18:22 → 18:23 | For Moon–Venus at 144°, the deviation falls from 2.002178° to 1.994517°. This aspect has a 2° limit. Rounding first could hide the only failed edge among ten. |

Values in the table are rounded for display. The verifier reads unrounded longitudes, takes the shorter arc and checks the engine’s original tolerance, including its floating-point allowance. A change in one clock input can change several chart fields at once.

## How much of the catalog has an example?

| System | Rules | Matched in the original pairs | Newly matched | Matched in either set |
| --- | ---: | ---: | ---: | ---: |
| BaZi | 28 | 13 | 15 | 28 |
| Zi Wei Dou Shu | 83 | 62 | 13 | 75 |
| Western | 36 | 31 | 5 | 36 |
| **Total** | **147** | **106** | **33** | **139** |

The original charts already supply definite negatives for 145 rules. Across all 417 chart calculations, distinct combinations of rule and status rise from 273 to 314. The combined set has 139 matches, 145 definite negatives, 28 BaZi reviews and two cases of missing observations. Eight of the reviews are new. Every BaZi rule now has an input for all three statuses. The two observation-dependent rules have neither a positive nor a negative here.

The new examples use synthetic Gregorian dates, a fixed UTC+08:00 offset, 120° E, 30° N, female input, civil time and a midnight day boundary. The offset is a calculation convention with no claim about historical local clock rules. We screened calendar and star placements, then looked for close changes around a match. The final results come from the standard [engine adapter](../../src/engines.mjs). This selection shows how the implementation responds to specific inputs. It cannot estimate frequency, predictive validity or a person’s experiences.

## Why eight Zi Wei rules still lack a match

These checks apply to the bundled profile and its [specific pattern definitions](../../vendor/openfate/ziwei-engine/src/pattern-rules.cjs). Other conventions may differ. Number palaces from 寅 at zero and wrap after twelve. Let `z` denote the position of Zi Wei (紫微) and `f = −z` that of Tian Fu (天府), modulo 12. The new charts exercise all twelve values of `z` and all six observed Body offsets from Life.

| ID | What the current tests require and what we observed |
| --- | --- |
| `lights-emperor` | The Sun (太陽) would need to be next to 紫微. Its position is `z − 3`. |
| `wealth-prison` | 武曲 and 廉貞 would need to share a palace. They occupy `z − 4` and `z − 8`. |
| `wealth-seal-lu` | 天相 and 天梁 would need to flank 祿存. Their positions `f + 4` and `f + 5` are adjacent. A pair of flanking palaces is two steps apart. |
| `wealth-shade-seal` | With 天梁 at `f + 5`, 武曲 would have to sit at `f + 3` to flank 天相. Substituting `z − 4` for 武曲 gives `2z ≡ 7 (mod 12)`, which none of the twelve positions satisfies. |
| `shade-seal-body` | Property is three steps from Life. The Body palace offsets are 0, 2, 4, 6, 8 and 10. None puts Body in Property. |
| `horse-and-blade` | The rule asks for 天馬 and 擎羊 together in Life. The placement helper gives them distinct positions for all 60 year stem–branch pairs. |
| `return-in-glory` | The engine checks for a decade ending after nominal age 40 in 辰, 戌, 丑 or 未. The additional `youthSetback` observation was absent. The result is `needs-input`. |
| `water-stars` | The rule needs assessments at three consecutive nominal ages and looks for alternating outcomes. No assessments were supplied. This also yields `needs-input`. |

For the geometry, see the bundled iztro [major stars](../../vendor/openfate/ziwei-engine/vendor/iztro/lib/star/majorStar.js), [positions](../../vendor/openfate/ziwei-engine/vendor/iztro/lib/star/location.js) and [palaces](../../vendor/openfate/ziwei-engine/vendor/iztro/lib/astro/palace.js). The [Zi Wei cycle checks](../../vendor/openfate/ziwei-engine/src/patterns.cjs), [BaZi atlas](../../vendor/openfate/atlas/rules.mjs) and [Western patterns](../../vendor/openfate/astrology-engine/src/patterns.cjs) define the statuses used here.

## Reuse

FatePal contributors, 2026. New code is [MIT](../../LICENSE). New synthetic examples, comparison data and explanatory text are [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit FatePal contributors for the selected inputs and comparisons. The calculations use the OpenFate engines. Credit OpenFate Engineering and OpenFate for the original rules, readings and data. See [source versions, changes and licenses](../../NOTICE.md) and the [retained vendor notice](../../vendor/openfate/DATASET-LICENSE.md).

## What remains after the extra clock readings?

[Trace the six remaining chart-only rules](../ziwei-six/README.md) and [inspect the palace checks](https://prcrecluse.github.io/fatepal/ziwei-rules/). The placement constraints explain why more examples cannot supply a hit under this pinned profile. The other two decisions still require observations that this fixture set omits.
