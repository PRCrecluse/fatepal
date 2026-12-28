# BaZi Ten Gods, hidden stems and the 60 pillars

[Open the calculator](https://prcrecluse.github.io/fatepal/pillars/) · [简体中文查表](https://prcrecluse.github.io/fatepal/zh-cn/pillars/) · [繁體中文查表](https://prcrecluse.github.io/fatepal/zh-tw/pillars/)

**Why can a Ten God change when the hour pillar stays the same?** Its name depends on the reference stem of the day. In [FPX-001](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=en), the civil clock reads 23:55 on 29 February 2024, UTC+08:00. The hour pillar is 甲子 under both day-boundary settings.

| Day changes at | Four Pillars in year, month, day, hour order | Day stem | Visible 甲 in the hour | Hidden 癸 in 子 |
| --- | --- | --- | --- | --- |
| [Midnight](https://prcrecluse.github.io/fatepal/pillars/#FPB-GUI-01) | 甲辰 丙寅 癸亥 甲子 | 癸 Gui | Hurting Officer 伤官 | Friend 比肩 |
| [23:00](https://prcrecluse.github.io/fatepal/pillars/#FPB-JIA-01) | 甲辰 丙寅 甲子 甲子 | 甲 Jia | Friend 比肩 | Direct Resource 正印 |

The same hour stem 甲 is the output of 癸 Water with opposite polarity in the first row. In the second row, 甲 is the same stem as the Day Master. In the chart reader, **Peer** is another English label for **Friend**. The day column itself displays 日主, the reference, even though comparing a stem with itself returns 比肩.

Of the [168 published chart pairs](../../data/pairs.jsonl), all 24 day-boundary pairs kept their hour pillar and changed its visible role. In the 24 solar-time pairs, 14 changed the hour pillar and its visible role together. None of the 24 clock rollback pairs changed either in the original civil-time comparison. These counts apply to the selected inputs. [Download all 168 comparisons](hours.csv).

**简体中文**　时柱相同，时干十神也可能不同。FPX-001 的甲子时，癸日看甲为伤官，甲日看甲为比肩。子中藏癸，前者为比肩，后者为正印。[输入四柱，查看每个位置的推导](https://prcrecluse.github.io/fatepal/zh-cn/pillars/#four)。

**繁體中文**　時柱相同，時干十神也可能不同。FPX-001 的甲子時，癸日看甲為傷官，甲日看甲為比肩。子中藏癸，前者為比肩，後者為正印。[輸入四柱，查看各位置的推算過程](https://prcrecluse.github.io/fatepal/zh-tw/pillars/#four)。

## How are the Ten Gods calculated?

Read the relationship from the day stem to the target. Follow the cycle Wood → Fire → Earth → Metal → Water → Wood. The number of steps and the two polarities determine the label.

| Steps | Relationship | Same polarity | Opposite polarity |
| --- | --- | --- | --- |
| 0 | Same element | Friend 比肩 | Rob Wealth 劫财 |
| 1 | Day produces target | Eating God 食神 | Hurting Officer 伤官 |
| 2 | Day controls target | Indirect Wealth 偏财 | Direct Wealth 正财 |
| 3 | Target controls day | Seven Killings 七杀 | Direct Officer 正官 |
| 4 | Target produces day | Indirect Resource 偏印 | Direct Resource 正印 |

In [FPB-JIA-06](https://prcrecluse.github.io/fatepal/pillars/#FPB-JIA-06), the day stem is 甲 Jia, Yang Wood. The year pillar is 己巳 Ji Si. The visible 己 is Yin Earth. Wood controls Earth and the polarities differ, giving Direct Wealth. Reverse the reference and 甲 becomes Direct Officer for 己. Look up [all 100 directed pairs](ten-gods.csv).

### Does changing the order of hidden stems change their roles?

For 巳 Si, OpenFate BaZi 2.2.0 lists 丙, 戊, 庚. The calendar library lunar-javascript 1.7.7 lists 丙, 庚, 戊. Each puts 丙 first. Joining by array position would swap the last two stems. Joining by stem preserves all three labels.

| Hidden stem for 巳 | Element and polarity | Role relative to 甲 |
| --- | --- | --- |
| 丙 Bing · main | Yang Fire | Eating God 食神 |
| 戊 Wu | Yang Earth | Indirect Wealth 偏财 |
| 庚 Geng | Yang Metal | Seven Killings 七杀 |

The first entry is the main stem. The other positions preserve the order of the chart reader. This lookup assigns no numerical weights. The same branch and day stem give 病, a growth-stage label. 己巳 has the Na Yin name 大林木 for every day stem. The traditional terms do not diagnose or predict health.

### Which fields use the day stem?

- Ten Gods compare the day stem with each visible and hidden stem.
- The 12 growth stages compare the day stem with a branch. This convention starts 甲 at 亥, 乙 at 午, 丙 and 戊 at 寅, 丁 and 己 at 酉, 庚 at 巳, 辛 at 子, 壬 at 申 and 癸 at 卯. Count forward for yang day stems and backward for yin. Other schools may use different Earth conventions.
- Each adjacent pair from 甲子 onward shares a Na Yin name in the 60-pillar cycle. The ten pillars in a xun use ten distinct branches. The other two branches are the empty pair for that group.
- The four-pillar form checks the 60 legal pairs. It accepts four pairs for comparison without inferring a birth time, checking compatibility of the month and hour stems, or claiming that the combination occurs in the calendar. Use the [separate transcription checks](../../data/checks) for those structural rules.

## Run a lookup or reproduce the study

Use Node.js 20 or later at the repository root. The first two calculations use only built-in modules. The full check uses the dependencies pinned by the project.

```sh
node experiments/pillars/run.mjs 甲 己巳
node experiments/pillars/run.mjs "甲辰 丙寅 癸亥 甲子"
npm ci --ignore-scripts
node experiments/pillars/run.mjs
node --test test/pillars.test.mjs
```

```js
import { tenGod, inspect, fourPillars } from './experiments/pillars/rules.mjs'
console.log(tenGod('甲', '己').label) // 正财
console.log(inspect('甲', '己巳').hidden.map(h => h.label)) // 食神, 偏财, 七杀
console.log(fourPillars('甲辰丙寅癸亥甲子')[3].displayRole) // 伤官
```

[Source code](rules.mjs) · [Reproduction script](run.mjs) · [Unit tests](../../test/pillars.test.mjs) · [Checksums](SHA256SUMS)

### How do the 600 examples work?

Treat each of the sixty cycle entries as a year between 1984 and 2043. For each year choose one day for each of the ten day stems in the first ten days of July. These dates avoid the year boundary. The civil clock is noon at UTC+08:00 and longitude 120° E with no solar correction. The day advances at midnight. The date selector counts Gregorian days from 1 March 2024, a 甲子 day under these settings.

For example, **3 July 1989** gives 己巳 庚午 甲子 庚午. The year is 己巳 and the day starts with 甲. Each record has its own dated example. A date generated this way is one synthetic witness and cannot identify someone's birth date.

| Dataset 1.0.0 | Records | What to read |
| --- | ---: | --- |
| [lookups.jsonl](lookups.jsonl) | 600 | Ten reference stems × 60 pillars. `id` ends in the one-based cycle position. `yearExample` stores the civil date and its four pillars. |
| [ten-gods.csv](ten-gods.csv) | 100 | Ordered stem pairs, elements, polarities and names. |
| [hours.csv](hours.csv) | 168 | Both original four-pillar strings and the visible and main hidden roles in the hour slot. |
| [summary.json](summary.json) | 1 | Counts per input change, coverage and ordering differences. |

Each JSONL record includes `day`, `pillar`, `position`, `naYin`, `xun`, `voidBranches`, `visible`, a growth-stage `origin` and `direction` (+1 or −1), `stage` and `hidden`. Each hidden item gives the stem, its label and a main-stem flag. Machine labels are Simplified Chinese. The browser also offers English and Traditional Chinese.

Verification covers 600 July examples, 60 consecutive noons starting on 1 March 2024, all 120 day-stem and hour-branch combinations in a ten-day grid, and 336 inputs from Chart Pairs. That gives **1,116 chart calculations and 4,464 pillar positions**, including repeated observations. Both reference packages use some of the same calendar code. Agreement establishes reproducibility under the specified rules. It cannot validate traditional forecasts.

## Sources and citation

- The [Hong Kong Observatory](https://www.hko.gov.hk/en/gts/time/stemsandbranches.htm) lists the stems, branches and sixty combinations. The traditional reading rules above are separate from that calendar reference.
- [FatePal's day-boundary example](https://fatepal.ai/en/learn/calendar/zi-hour-rollover), [Jia day](https://fatepal.ai/en/learn/bazi-basics/heavenly-stems/jia) and [hidden stems](https://fatepal.ai/en/learn/bazi-basics/hidden-stems) give worked examples.
- The checker compares an original direct lookup with [OpenFate BaZi 2.2.0](https://github.com/openfate-ai/bazi-engine/tree/185d5177e1c4403110de3fc3e3b1d46e50220309) and [6tail lunar-javascript 1.7.7](https://github.com/6tail/lunar-javascript). Exact package versions are in [package-lock.json](../../package-lock.json).
- Cite **FatePal contributors, Ten Gods and the 60 pillars, dataset 1.0.0** with a link to [this study](https://github.com/PRCrecluse/fatepal/tree/main/experiments/pillars) and the record identifier. Calculations and exports use synthetic inputs and adapt [FatePal Chart Pairs](../../data/attribution.txt). Keep [OpenFate's attribution and changes](../../NOTICE.md) with the data.

The code is [MIT](../../LICENSE). The study text and data are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
