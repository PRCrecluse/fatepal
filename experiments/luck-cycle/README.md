# Checking Da Yun onset, cycle order and annual branch roles

[English walkthrough](../../docs/luck-cycle.md) · [简体中文](../../docs/luck-cycle.zh-CN.md) · [繁體中文](../../docs/luck-cycle.zh-TW.md) · [Module](../../src/luck-cycle.mjs) · [Tests](../../test/luck-cycle.test.mjs)

## Reproduce the two comparisons

From the repository root with the [pinned dependencies](../../package-lock.json) installed, run these commands offline. The scripts print counts. They do not edit the source data.

```sh
node --test test/luck-cycle.test.mjs
node experiments/luck-cycle/audit.mjs
node experiments/luck-cycle/windows.mjs
```

The [paired result](pairs-check.json) includes the optional MCP check. Without it, `mcp` is null. The [minute result](windows-check.json) uses [Birth Time Windows](../window/README.md). The recorded environment was Node.js 26.13.1 with tzdb 2026e. Host IANA data can differ. The source inputs are synthetic, including repeated clock labels, shared UTC instants and multiple conventions for a single input. Treat counts as checks on fixtures, never as frequencies in a population.

## What changed between the two sides?

Of [168 pairs](../../data/pairs.jsonl), 166 have a calculated V2 onset on both sides. The other two are FPX-049 and FPX-053. All four excluded chart sides have `PILLAR_TERM_BOUNDARY_MISMATCH`. On those sides the chart clock and the birth instant in the term table disagree about the month. The comparison suppresses the compatibility fallback.

| Four Pillars in a pair | Same nominal onset | Different nominal onset | Total |
| --- | ---: | ---: | ---: |
| Same | 58 | 46 | 104 |
| Different | 38 | 24 | 62 |
| Total | 96 | 70 | 166 |

- The 46 changes with identical pillars consist of 22 pairs using different offsets at a fold and 24 changing minutes within the same hour. The 38 pillar changes with unchanged onset consist of 24 day-boundary comparisons and 14 clock comparisons.
- Among the 166 comparable pairs, the direction and nine GanZhi labels always agree within each pair. In 24 pairs the first stem's Ten God differs. Only FPX-070 changes `startAge`. This sample does not span every possible change. The two adjacent birth minutes in FPW-010 demonstrate a direction change outside these pairs.
- Of 332 calculated sides, 296 run forward and 36 in reverse. On 177 sides the numeric `startAge` differs from the years part of `startOffset`. On 177 sides it differs from completed civil anniversaries. Equality of these counts in this sample does not make the two derived measures interchangeable.

## Reconstruct an onset

1. Convert the recorded birth minute to UTC using the explicit total offset. The input second is 00. In the [V2 engine](https://github.com/openfate-ai/bazi-engine/blob/185d5177e1c4403110de3fc3e3b1d46e50220309/src/core/dayun-timing.ts#L245-L357), forward selects the next monthly *jie* strictly after birth. Reverse selects the previous one including equality. Read `birthUtc`, `jieUtc` and `intervalSeconds` from the receipt.
2. Divide the absolute interval in seconds successively by 259,200, 21,600, 720 and 30, carrying the remainder each time. These give symbolic years, months, days and hours. Keep the final 0–29 seconds in `sourceRemainderSeconds`. Add the four units to the original civil label in order, clamping at the end of the year-adjusted month and again at the end of the month-adjusted month. This produces a nominal label without a UTC offset.
3. For the 09:37 example, 1,945,440 seconds gives 7 years, 6 months, 2 days, 0 hours and no leftover seconds. Adding those to 1995-06-15 09:37:00 gives 2002-12-17 09:37:00. Its first year row covers 2002–2011. The [reader](../../src/luck-cycle.mjs) keeps the year rows and its subsequent nominal ten-year anniversary boundaries separately. The latter are a stated projection, with no claim that the upstream engine dated each transition.
4. [The pair check](audit.mjs) verifies direction from the year stem and gender, steps from the month pillar and checks the order and bounds of all 2,988 engine rows. [The window check](windows.mjs) replays the five onset columns on 1,841 observations from 17 windows. Of these, 1,757 are calculated and 84 unavailable. It checks the second before and the exact start on every calculated side, including one zero rounded offset. It also withholds a result at each of 1,551 gap labels and 72 unresolved fold labels. Those labels are counted separately from the observations.

## Optional local OpenFate check

If you have a **trusted, already compiled local checkout** of [OpenFate MCP 0.8.0](https://github.com/openfate-ai/openfate-mcp/tree/610e1ede20f245992b64cdfe11660e7d6a124d74) with `dist/stdio.js` and its locked packages, set `OPENFATE_MCP_DIR` to that directory. This optional command starts that code under Node 26's permission model with read access to the checkout. It does not install anything or contact a hosted server.

```sh
node experiments/luck-cycle/audit.mjs --mcp "$OPENFATE_MCP_DIR"
```

- The checker explicitly matches clock correction, day boundary, gender, longitude, total numeric offset and zero additional DST. It compares all four pillars and timing receipts from 336 calls to `calculate_bazi_chart` and the complete `daYun` object wherever V2 succeeds.
- For each calculated side, it queries the entire Gregorian year 20 years after the birth year, using UTC+08 for Li Chun. The [upstream interaction tool](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L307-L335) accepts the annual and cycle branches as inputs. FatePal selects these branches from its own 731 intervals. The check replays those inputs, comparing all 5,068 [raw interaction occurrences](https://github.com/openfate-ai/bazi-engine/blob/185d5177e1c4403110de3fc3e3b1d46e50220309/src/core/interactions.ts#L135-L214) in order. This checks agreement **given the chosen branches**. It cannot validate the projected anniversary convention independently.
- Both implementations share `@openfate/bazi-engine` 2.2.0 and `lunar-javascript` 1.7.7. These checks test reproducibility, role preservation and date arithmetic. They do not independently establish solar term accuracy or predictive validity.

## 复核范围

对照表只统计双方都有 V2 结果的 166 对合成输入。年表提供九步运的起止年，具体时点只在首次起运时由引擎给出。后续十年周年由本程序另行推算。上游交互工具收到的是本程序选出的流年支和大运支。逐条相同说明输入相同时关系和角色能复现，不能据此宣称上游采用同一套周年取法。分钟数据和成对数据可能重叠，分母分开保留。

[MIT software](../../LICENSE) by FatePal contributors. Adapted [FatePal Chart Pairs](../../data/README.md) and [window examples](../window/NOTICE.md), generated using OpenFate engines, are shared under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes include calendar projections, comparison counts and role-preserving examples. Retain credit to FatePal contributors, OpenFate Engineering and OpenFate. See [source notices](../../NOTICE.md).
