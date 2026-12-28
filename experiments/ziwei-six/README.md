# Why do both charts miss when different checks pass?

[简体中文](README.zh-CN.md) · [Seven pairs of local times](minutes.csv)

On June 15, 2004 at 18:59, Zi Wei (紫微) sits in the Life palace at 申. That passes the first check for 金輿扶駕 (`lights-emperor`). The second check asks for the Sun and Moon on either side of Life. The Moon is next door at 酉. The Sun is three steps away at 巳.

At 19:00, Life moves to 未. The Sun at 午 and the Moon at 申 now flank it, but Zi Wei is at 酉. The two checks pass on **different charts**. The rule needs both on the same chart, so both results are `miss`.

## Would a wider search help?

Under the `openfate-ziwei-patterns/1` profile in FatePal 1.5.0, six rules each require an impossible combination of placements. A seventh rule offers a useful comparison. Its label differs from one of the six by a single Chinese character.

The original 336 calculations and 81 supplemental calculations cover 75 of 83 Zi Wei rules with at least one match. The six below each return `miss` in all 417 calculations. Two other rules, `return-in-glory` and `water-stars`, require observations beyond a birth chart. They remain `needs-input`.

Each example uses **June 15** in the year shown. The synthetic inputs use Gregorian civil time, UTC+08:00, 120° E, 30° N, female, no solar correction and a midnight day boundary. The offset is a fixed calculation convention. In each pair the local clock advances one minute while the other inputs stay fixed.

| Rule | Year and local time | What changes |
| --- | --- | --- |
| 金輿扶駕 `lights-emperor` | 2004, 18:59 → 19:00 | First Zi Wei occupies Life. Then the Sun and Moon flank Life. |
| 財與囚仇 `wealth-prison` | 2019, 04:59 → 05:00 | Wu Qu (武曲) first occupies Life at 辰. Lian Zhen (廉貞) then occupies Life at 卯. They remain four places apart. |
| 蔭印拱身 `shade-seal-body` | 2020, 02:59 → 03:00 | Body and Property exchange positions at 未 and 申. Tian Xiang (天相) is at 丑 and Tian Liang (天梁) at 寅. Only the former reaches Body from an allowed palace at 02:59, only the latter at 03:00. Body avoids all five listed empty stars both times. |
| 馬頭帶劍 `horse-and-blade` | 2021, 14:59 → 15:00 | Life moves from the Horse (天馬) at 亥 to the Blade (擎羊) at 戌. |
| 財印夾祿 `wealth-seal-lu` | 2024, 08:59 → 09:00 | Lu Cun (祿存) is at 寅. At first Life is there too, with Tian Xiang at 卯 and Tian Liang at 辰. The opposite neighbor 丑 is missing. Then Life moves to 丑, Tian Xiang joins Lu Cun at 寅, and Tian Liang moves to 卯. |
| 財蔭夾印 `wealth-shade-seal` | 2025, 06:59 → 07:00 | Tian Xiang at 卯 has Tian Liang at 辰. The other neighbor would have to be Wu Qu at 寅. Wu Qu is at 丑. Life leaves 卯 at 07:00. |

For the 2020 pair, keep the leap-month setting. June 15 falls on day 24 of the leap fourth lunar month. FatePal 1.5.0 uses the upstream `split-halves` convention. Local 02:59 corresponds to 18:59 UTC on the previous day.

**Does the noon variant require a birth at noon?** 午 identifies the branch of the Life palace. On June 15, 2026 at 00:59, Life and the Blade occupy 午, while the Horse occupies 申. The separate rule 馬頭帶箭（午宮式）, `blade-at-noon`, returns `matched`. At 01:00, Life moves to 巳 and the result changes to `miss`. The ID `horse-and-blade` returns `miss` both times. Keep the IDs separate when counting matches.

## Check the positions

Number the twelve places from 寅 at 0 through 丑 at 11. Arithmetic wraps around the circle. Call the position of Zi Wei `z` and that of Tian Fu `f = −z`. Flanking requires a star on each immediate side.

- When Zi Wei occupies Life, the Sun at `z − 3` cannot be a neighbor of Life.
- Wu Qu is at `z − 4` and Lian Zhen at `z − 8`. They cannot occupy the same palace, whether Life or Body.
- Tian Xiang is at `f + 4` and Tian Liang at `f + 5`. Adjacent stars cannot flank Lu Cun. Wu Qu's displacement from Tian Xiang is `2z − 8`, always even, so Wu Qu cannot be its immediate neighbor either.
- Property is three steps from Life. Body is `2h` steps from Life, where `h` is the hour-branch index. Its possible offsets are 0, 2, 4, 6, 8 and 10. A second condition also fails. The external meeting positions of Body are offsets 4, 6 and 8, which cannot admit both of the adjacent stars Tian Liang and Tian Xiang.
- Across all 60 year stem–branch pairs the Horse occupies one of 寅、巳、申、亥. The Blade occupies one of 卯、辰、午、未、酉、戌、子、丑. These sets are disjoint.

The [constraint check](proof.mjs) allows the positions of Zi Wei and Life, the Body offset, the year pair and the absence of the five listed empty stars to vary independently. This includes combinations the calendar may never generate. All six rule trees fail across that enlarged set of `12 × 12 × 6 × 60 × 2 = 103,680` assignments. These are logical assignments. They cannot be used to estimate birth frequencies.

## Replay locally

Run from this directory with `ROOT` pointing to a FatePal 1.5.0 source checkout with the locked dependencies installed. No account or API key is needed.

```sh
node run.mjs "$ROOT" lights-emperor
node run.mjs "$ROOT" blade-at-noon
node run.mjs "$ROOT" --all
node run.mjs "$ROOT" --proof
```

Pass just `ROOT` for a short table. In `top_level_checks`, 1 means pass and 0 means fail in the order of `rule.checks.children`. Both entries of `wealth-prison` are groups. Expand their children to see which star enters Life. The engine supplies `fields`. The example separately adds `additional_anchor_fields` for the Life and Body indices and palace branches. Resolve pointers against the full `openfate-ziwei-natal/1` document. The `root_sha256` digest covers its UTF-8 JSON with two-space indentation and a final newline.

[Rule trees](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/vendor/openfate/ziwei-engine/src/pattern-rules.cjs) · [Flanking and external meeting tests](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/vendor/openfate/ziwei-engine/src/patterns.cjs) · [OpenFate atlas manifest](https://github.com/openfate-ai/ziwei-engine/blob/94618605bd2cd21cc8cee7aaba0dfdf28e14fa42/atlas/manifest.json)

FatePal contributors, 2026. New code under [MIT](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/LICENSE). Synthetic examples and derived tables under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The original rules, labels and atlas are from OpenFate. Placement uses SylarLong's iztro. This study adds one-minute comparisons and constraint checks for cultural and software research. The results do not establish predictive validity or describe anyone's life.

[Compare the seven pairs on a palace diagram](https://prcrecluse.github.io/fatepal/ziwei-rules/) · [Inspect a matched two-star condition with MCP](https://prcrecluse.github.io/fatepal/local-mcp/#lights)
