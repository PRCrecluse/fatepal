# Reproduce two local MCP readings

At 09:37 on 15 June 1995, both servers find no day–hour link for the synthetic BaZi chart. At 13:37 both find a clash. FatePal's English chapter 4 keeps the same wording across those inputs, while its evidence changes. The Chinese chapter changes too. A comparison of text alone would miss the change in the English chapter's sources.

The [recorded observations](observations.json) cover two local stdio endpoints on 28 December 2026 UTC. Each question uses the native tools available to that server. The program can make several calls, resolve chart pointers and compare results. It never substitutes a nearby published sample for an exact minute. The servers share calculation libraries. These tests show what the interfaces return and where the values came from. They do not measure interpretive accuracy or describe either website.

## What gets checked

| Question | Reproducible observation |
| --- | --- |
| Which convention changes a chart? | At 23:37, a day starting at 23:00 gives 戊寅. Waiting until midnight gives 丁丑. The Life palace stays at 午 and its major stars change from 武曲 and 天府 to 天機. Both interfaces produce these results with the same explicit settings. |
| Does a published chapter match? | For the 10:30 sample, 39 Chinese chapter titles and bodies, 349 ordered pointer values and all 26 supplied chapter rule IDs agree. OpenFate also supplies an edition, a license and a reader link for each chapter. |
| Can I use 09:37? | FatePal returns all 39 chapters in Chinese with separate English notes and cited fields. The three OpenFate chapter tools reject these sample IDs. Its custom chart and day–hour tools accept that minute. The two 08:30 and 10:30 published work chapters also allow a manual comparison that agrees with the Chinese change flags. |
| What supports a rule? | A single Nepal example gives identical decision objects for 83 Zi Wei and 36 Western rules. The script resolves every cited chart field against OpenFate's full chart. Counting each pointer once per rule gives 596 and 172 references. Two Zi Wei rules still need input. A separate FatePal BaZi check returns `review`. |
| Which 01:30 happened in New York? | On 3 November 2024, 05:30 UTC and 06:30 UTC both fit. With apparent solar time, they give 戊子 and 己丑 respectively. OpenFate's zone-based cycle timing flags the ambiguity. Both servers can recompute each chosen offset. With an explicit zone, FatePal also rejects a gap, an inconsistent offset or a mismatched time-zone database version. |
| Can the cycle start be quoted? | The ordinary chart returns 17 December 2002 at 09:37 and 癸未. In a separate 2021 case the engine reports `PILLAR_TERM_BOUNDARY_MISMATCH`. The optional FatePal cycle fields leave the time, direction and first cycle empty. |
| Which other questions can OpenFate answer? | Its reverse lookup finds two whole-hour candidates in 1995. Both servers confirm the same four pillars for both. OpenFate also locates Venus in whole-sign house 3 and equal house 2 in a Taipei example, produces ten positions without a place, and distinguishes annual and decade roles even with repeated branches. |

The chart examples use a female cycle setting, east longitude 120°, latitude 30°, UTC+08:00 and civil time unless specified. The chapter examples use each published edition's settings, including apparent solar time for BaZi and coordinates 121.5654° E, 25.033° N for Western charts. The rule example uses 19 August 2026 at 23:12 UTC+05:45, 85.324° E, 27.7172° N, apparent solar time for Zi Wei, a day starting at 23:00 and split leap months. Western rule checks use whole-sign houses and a 6° orb. The code gives the exact inputs for every exception.

## Run from trusted source copies

Use the FatePal source tree containing this experiment and the separate `src/local-mcp.mjs` entry. The snapshot records its package version and source hashes. The default example-only server and the portable zip do not run this experiment. Use [OpenFate MCP 0.8.0 at commit 610e1ed](https://github.com/openfate-ai/openfate-mcp/tree/610e1ede20f245992b64cdfe11660e7d6a124d74) in another directory. The reference run used Node 26.13.1, its time-zone data 2026e, TypeScript 5.9.3 and MCP SDK 1.32.2.

Both checkouts need their own locked dependencies including development dependencies. For fresh working copies with a populated npm cache, run `npm ci --offline --ignore-scripts --no-audit --no-fund --omit=optional` once in each. Compile within the OpenFate copy with its local TypeScript compiler.

```sh
node node_modules/typescript/lib/tsc.js --project tsconfig.json
```

From the FatePal root, supply an absolute path to that trusted compiled checkout.

```sh
node experiments/stdio-comparison/run.mjs /absolute/path/to/openfate-mcp
```

The default run asserts the checked-in results. Append `--json` to print a fresh observation set for review. Both modes run the same field-level checks. The helper verifies a digest of OpenFate's source, engines and compiled JavaScript, and compares each direct runtime dependency with its own lockfile. A changed snapshot needs review before replacing the recorded observations.

Only synthetic examples are built in. No private input, API key or hosted model is needed. The runner starts local Node processes over pipes. On Node versions that support network permissions it also restricts each child to read its own directory. OpenFate uses workers and Node can warn about the additional permission. This is no substitute for using trusted copies. Even a derived cycle date can repeat the original time, so keep personal results out of published fixtures.

## 中文摘要

示例只使用合成资料。双方按相同口径排盘，逐项核对章节、格局与证据指针。09:37 可用于双方的排盘及日时关系。OpenFate 公开章需要档案编号，FatePal 本机入口可直接读取该分钟的中英章文。反查整点、比较两种宫制和保留流年与大运各自的角色，另用 OpenFate 的原生工具核验。本试验只说明指定版本的本地接口行为。

測試僅使用合成資料。紐約在 2024 年 11 月 3 日兩度出現凌晨 1 點半。以真太陽時計算，兩次的時柱分別是戊子、己丑。未能確認是哪一次時，應保留兩種結果。程式另行核對原文、英文說明及其引用欄位，並保留需要補充資料的規則狀態。

FatePal contributors provide the test code under [MIT](../../LICENSE). The observations and original explanations use [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit FatePal contributors, OpenFate Engineering and OpenFate. The observations summarize synthetic outputs and adapt chart fields for comparison. [Source acknowledgments](../../NOTICE.md) and [OpenFate's license](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/LICENSE) apply to their respective material.
