# How to read a FatePal chart in English

Open the [example birth chart](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=en&side=A&system=bazi&chapter=temperament). Choose **BaZi**, **Zi Wei Dou Shu** or **Western**. Each system has 13 chapters. Each chapter gives chart values, a reading of those values and a question for reflection. Use **Inspect the chart fields** to see exactly where the numbers or symbols came from.

The English notes follow the same chapter topics as the Chinese readings. FatePal wrote separate English explanations. Open **Read the Chinese chapter** for the source-language text, or switch to 简体中文 or 繁體中文 to read and export the Chinese report. Rule search accepts English labels and IDs. The detailed rule conditions, some specialist labels and chart symbols retain their Chinese form.

[Download the 39-chapter example](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-FPX-001-A.md) · [Run the local example](../examples/english-report.mjs) · [Trace a chapter with MCP](agents.md#reading-a-chapter-in-english)

## Why can a hidden stem keep its place and change its role?

In FPX-001, the input clock is 23:55 on 29 February 2024 at UTC+08:00. The month pillar is 丙寅 on both sides. In the branch 寅, the principal hidden stem is 甲. The label assigned to 甲 depends on which day stem serves as the reference.

| Chart field | [A · midnight](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=en&side=A&system=bazi&chapter=temperament) | [B · 23:00](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=en&side=B&system=bazi&chapter=temperament) |
| --- | --- | --- |
| Day pillar | 癸亥 | 甲子 |
| Day stem | 癸 · yin water | 甲 · yang wood |
| Month’s principal hidden stem | 甲 | 甲 |
| Its relationship to the day stem | Hurting Officer 伤官 | Peer 比肩 |
| Hour pillar | 甲子 | 甲子 |

Look up `/pillars/month/hiddenStems/0` in each BaZi chart. The `stem` stays 甲 and `tenGod` changes. “Hurting Officer” is a traditional role name. It makes no claim about a person’s conduct.

## Does an empty Life palace mean the Zi Wei chart is incomplete?

In [FPX-001 A, chapter 1](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=en&side=A&system=ziwei&chapter=life), the Life palace at 寅 has an empty list of principal stars. The opposite palace is Travel at 申. Tian Ji 天機 and Tai Yin 太陰 appear there. The two other positions in the comparison are Career and Wealth.

| Path in the Zi Wei chart | Value to check |
| --- | --- |
| `/palaces/0/stars` | Empty list |
| `/palaces/0/opposite` | 6 |
| `/palaces/6/stars` | 天機 and 太陰 |
| `/palaces/0/trines` | 4 and 8 |

Keep the stars in the palace where the calculation placed them. You can still discuss how the opposite palace relates to Life. [Compare Life and Body](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=en&side=A&system=ziwei&chapter=life-body) to see why two markers can share one location.

## Which Western aspect is closest to exact?

[FPX-001 A, chapter 13](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=en&side=A&system=western&chapter=aspect) lists Mercury and Jupiter first. Their separation is 59.5664°. A sextile is exact at 60°, so the recorded difference is **0.4336°**. The report orders the list by this difference. The order describes angular distance and carries no judgment of personal importance.

For a time-sensitive example, compare [FPX-099 A at 02:22](https://prcrecluse.github.io/fatepal/#case=FPX-099&lang=en&side=A&system=western&chapter=ascendant) with [B at 02:37](https://prcrecluse.github.io/fatepal/#case=FPX-099&lang=en&side=B&system=western&chapter=ascendant). Longitude increases from 268.8755° to 272.3361°. Crossing 270° changes the rising sign from Sagittarius to Capricorn.

## What should I check before reading a personal chart?

1. Select **Chart reader**. Enter the local date and time on the record. Check longitude, latitude and UTC offset. East and north are positive. To resolve a named zone, choose **Find offset by time zone**.
2. If the clock was repeated, check the two UTC instants against the record. [FPX-049](https://prcrecluse.github.io/fatepal/#case=FPX-049&lang=en&side=A&system=bazi&chapter=work) also illustrates a month difference between clock conventions. Read the [independent check](https://prcrecluse.github.io/fatepal/verification/#FPX-049-A) before using the printed month.
3. Confirm the clock and day boundary. Select **Read all three charts**. An edit to the form leaves the previous result on display until you recalculate.
4. **Download all 13 chapters** saves the selected system. The Markdown contains the entered birth information. Keep it private. Only the published A/B examples have chapter links.

For local use, [download the standalone application](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Chart-Lab.html). Calculations require no network. Selecting a source or guide link opens an external page.

## Reproduce these examples

From a clean checkout of v1.5.0 with Node.js 20 or later, run

```sh
npm ci --ignore-scripts
node examples/english-report.mjs FPX-001 A > example.md
node src/cli.mjs english > example.json
node scripts/check-english.mjs
```

The default JSON input uses FPX-001 A. Each evidence path is relative to the selected system’s `chart` object. See the [JavaScript example](api.md#english-field-notes), the [chapter generator](../src/notes.mjs) and the [field definitions](../data/README.md). The check walks all 336 sides and their 13,104 English chapters. It checks references and labels. It cannot establish that an interpretation predicts a life event.

Chart Lab 1.5.0 uses Chart Pairs 1.0.0 and the independent time checks from 1.1.0. English notes by FatePal contributors. Charts and chapter topics adapted from [OpenFate Engineering](https://github.com/openfate-ai). The software is MIT. Adapted readings and comparison data are [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Retain [credits and source versions](../NOTICE.md).
