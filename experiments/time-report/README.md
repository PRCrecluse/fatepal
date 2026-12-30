# FatePal Birth Time Report

**Can I read a BaZi chart without knowing the birth hour?** Keep only the parts that agree across the possible times. Even the month and day can change on a single civil date. On 4 April 2024 at 120° E, UTC+08:00, the civil clock changes the month pillar at 15:03. A day starting at 23:00 changes the day pillar again in the last hour. A report for just one minute misses at least one of those possibilities.

[Open the calculator](https://prcrecluse.github.io/fatepal/birth-time-report/) · [简体中文说明](README.zh-CN.md) · [繁體中文說明](README.zh-TW.md) · [Command line](#run-locally) · [Local MCP](#use-an-opt-in-local-mcp-client) · [Citation](CITATION.cff)

FatePal compares a work handover, an agreement or a break across BaZi, Zi Wei Dou Shu and Western natal charts. It tests five questions from the [personal report](../../docs/personal-report.md) and follows their cited fields. The questions invite reflection. Agreement across charts cannot identify a birth hour or show that a prediction is true.

## Why do three identical sets of Four Pillars need separate evidence?

In the [Qingming example](https://prcrecluse.github.io/fatepal/birth-time-report/#qingming), the BaZi engine uses apparent solar time, with a 23:00 day boundary. The location is a synthetic point at 120° E, 30.25° N. The following labels are local clock times. Every test uses second zero, with both endpoints included.

| Local minutes on 4 April 2024 | Four Pillars | What to recheck |
| --- | --- | --- |
| 15:00–15:02 | 甲辰 丁卯 戊戌 己未 | The hour stem is 己. |
| 15:03–15:05 | 甲辰 丁卯 戊戌 庚申 | The hour stem changes to 庚. The term table at the actual instant already gives 戊辰 for the month. |
| 15:06–15:09 | 甲辰 戊辰 戊戌 庚申 | The chart clock reaches the new month. Its stem now matches the day stem. |

[Narrow the interval to three minutes](https://prcrecluse.github.io/fatepal/birth-time-report/#three). All five work prompts keep their wording. The first four retain their evidence. The fifth still asks about feedback, but the section quotes a different Midheaven longitude at each instant, 60.9813°, 61.2214° and 61.4613°. With a record giving only those three minutes, keep the question open and leave the exact longitude unresolved.

A separate exercise uses fewer fields. For work it checks the month stem, day stem and the month stem's role. For an agreement it first checks Mercury's sign, then Venus. For a break it checks the Moon, then Saturn. It chooses the first source that stays fixed. If neither does, it shows all values of the first one. This exercise is outside the five original prompts and outside the counts below.

## How often does comparing the wording miss a change?

Among the [17 Birth Time Windows](../window/README.md), two fall wholly inside clock gaps and have no charts. For each of the remaining 15, three topics with five prompts give **225 comparisons**. The English, Simplified Chinese and Traditional Chinese editions agree on each classification. Each comparison counts once across languages.

| What agrees throughout the window | Count | Use |
| --- | ---: | --- |
| Wording and all cited fields | 84 | Keep the question and those fields under the stated settings. |
| Wording only | 26 | Keep the question. Recheck the evidence against the birth record. |
| Wording changes | 115 | Read the alternatives with their time ranges. |

A text-only comparison would call 110 prompts identical. In 26 of those, at least one cited field changes. The sample deliberately includes boundary cases. These numbers describe this test set and give no population frequencies.

[See the 225 rows](decisions.csv) · [CSV field definitions](METHOD.md) · [Rebuild the comparison](evaluate.mjs) · [Join to local Hugging Face tables](hub.py)

### One local label can point to two instants

[FPW-003](https://prcrecluse.github.io/fatepal/birth-time-report/#FPW-003) and [FPW-004](https://prcrecluse.github.io/fatepal/birth-time-report/#FPW-004) cover 01:20 through 01:40 in New York on 7 November 2021. Each of the 21 labels occurred twice. The first 01:30 is 05:30 UTC, the second is 06:30 UTC. All five agreement prompts and their cited values stay fixed in the civil-time run. All five texts change in the apparent-solar run. The first change from row 0 is at row 20, the first 01:40. In both runs the smaller exercise can still use Mercury in Scorpio.

Try [a single repeated minute](https://prcrecluse.github.io/fatepal/birth-time-report/#fold) or [six missing minutes](https://prcrecluse.github.io/fatepal/birth-time-report/#FPW-006). When a historical offset contains seconds or falls outside the supported range, the report withholds a conclusion about the full interval. Narrow a range only from a record. Counts are measures of coverage, never odds.

## What happens when the hour is omitted in OpenFate MCP?

The [OpenFate MCP 0.8.0](https://github.com/openfate-ai/openfate-mcp/tree/610e1ede20f245992b64cdfe11660e7d6a124d74) tool `read_bazi_relationship` returned `unknown-hour` with a null hour pillar on three synthetic dates. We then passed each minute to the same local tool separately and compared the result with FatePal. We used civil time, UTC+08:00, longitude 120° E, no DST, the female cycle option and the 23:00 day change throughout.

| Civil date | Three pillars returned without an hour | Minutes with another month | Minutes with another day | Exact agreements |
| --- | --- | ---: | ---: | ---: |
| 2024-04-04 | 甲辰 丁卯 戊戌 | 537 | 60 | 1,440 |
| 2024-02-29 | 甲辰 丙寅 癸亥 | 0 | 60 | 1,440 |
| 1995-06-15 | 乙亥 壬午 丁丑 | 0 | 60 | 1,440 |

The two difference columns can overlap. The last column compares the four pillars, day–hour rule selection and all the reader's evidence references and values at an explicitly supplied minute. All 4,320 agree, covering 10,560 references. Both programs use `@openfate/bazi-engine` 2.2.0. The range comparison adds a view of which fields are constant. This is an interface and consistency check. It cannot measure divination accuracy or represent either hosted service.

[Inputs, versions and results](pair.json) · [Optional local comparison](pair.mjs) · [Source and credits](NOTICE.md)

## Run locally

Start in the [repository root](../../) with Node 20 or later and a reviewed copy of the source. Installation uses the lockfile. The calculators run offline afterward. The [example input](../../examples/birth-time-report.json) is synthetic. Keep your own records out of shared terminals and issue trackers.

```sh
npm ci --ignore-scripts --no-audit --no-fund
node experiments/time-report/cli.mjs --markdown < examples/birth-time-report.json
node experiments/time-report/cli.mjs --json < examples/birth-time-report.json
node experiments/time-report/cli.mjs --csv < examples/birth-time-report.json
node --test test/birth-time-report.test.mjs
```

Omit both `from` and `to` to compare a whole date. Supply `zone` such as `America/New_York` **or** a constant `offset` in hours. For a clock change use the named zone. The browser resolves offsets using local time-zone data. Pin the runtime and rerun the same fixtures if historical reproducibility matters.

The following JavaScript reads the three pillar combinations and the ten separate angle values in the longer example. All array positions start at zero.

```js
import { readFileSync } from 'node:fs'
import { timeReport, track, span, reportAt } from './experiments/time-report/index.mjs'

const request = JSON.parse(readFileSync('examples/birth-time-report.json', 'utf8'))
const result = timeReport({ ...request, language: 'en' })
console.log(track(result, 'pillars').map(run => [span(result, run), run.value]))
console.log(track(result, 'check2').length)       // 1 wording run
console.log(track(result, 'check2', true).length) // 10 runs with evidence
console.log(reportAt(result, 5).sides[0].clocks.local) // 2024-04-04T15:05
```

Use [the field guide](METHOD.md) for the full input contract, how candidate times are ordered, the source paths of each prompt, and [the larger replay](replay.mjs). When you already know the minute and offset, [use the original single-time report](https://prcrecluse.github.io/fatepal/personal-report/).

## Use an opt-in local MCP client

To run this tool offline without npm, extract [FatePal Local Tools](../../web/local-tools/README.md). Try `node check.mjs local_birth_time_report` and compare the [three spans and supporting fields](https://prcrecluse.github.io/fatepal/local-tools/#local_birth_time_report). The original download for this report remains independent.

The example-only MCP and the seven-tool offline download stay separate. The source server adds `local_birth_time_report` only with both switches. Use the [synthetic transcript](../../examples/local-birth-time-report.jsonl) with a trusted local client.

```sh
node src/local-mcp.mjs --allow-local-inputs --allow-birth-time-report < examples/local-birth-time-report.jsonl
```

Pass `input`, `language` and `topic`. For one prompt's alternatives request `line` as `opening`, `finding`, `alternative`, `check1` or `check2`. Each page includes up to six consecutive wording runs. Continue with the returned `page.next` as `start` and unchanged inputs until it is null. The response hides dates, wall times, offsets, coordinates, gender and zone names by default. Set `includeClocks` to true only when those time labels are needed and disclosure is appropriate. Even a report without clocks can be identifying. The client may retain or forward the request.

## Cite or reuse

Cite **FatePal Birth Time Report 1.0.0**, the topic, window ID, clock and rollover settings, language and time-zone data where known. Link the [comparison table](decisions.csv) and [source notes](NOTICE.md). The implementation is MIT. Adapted readings, this study's observations and tables use [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
