# A question to check against your own experience · 用一件小事核对读法

[Run in English](https://prcrecluse.github.io/fatepal/personal-report/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/personal-report/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/personal-report/) · [Optional MCP tool](local-personal-report.md)

[中文](#用两次排盘找出差别) · [Report API](../src/personal-report.mjs) · [Tests](../test/personal-report.test.mjs) · [Clock conventions](local-mcp.md) · [Credits](../NOTICE.md)

If you only know a date, [compare the possible times](https://prcrecluse.github.io/fatepal/birth-time-report/) before choosing a single chart. [Three consecutive minutes](../experiments/time-report/README.md) give the same five work questions, yet the Midheaven longitude changes each minute. 只知道大概时段时，[先核对哪些依据会变](../experiments/time-report/README.zh-CN.md)。

[Check a cycle start near the Start of Spring](start-of-spring.md#when-does-the-first-ten-year-cycle-start). The original chart can have an unavailable start even when a separate civil-time calculation succeeds. Open the cycle row to review its direction, interval, and rounding.

Try the synthetic examples from the repository root, with Node.js 20+ and the dependencies pinned in the lockfile already installed. The report runs locally without a server, API key or model.

```sh
node examples/personal-report.mjs work zh-CN FPX-018 both
node examples/personal-report.mjs connection en FPX-049 both
node examples/personal-report.mjs rhythm zh-TW FPX-009 a
node --test test/personal-report.test.mjs
```

| Question | What to check | Worked example |
| --- | --- | --- |
| `work` | Which contribution made it into the handover? Compare the month and hour stem roles, Career palace, Midheaven and whole-sign house 10. | [FPX-018 · 简中](../examples/personal-report.work.zh-CN.md) |
| `connection` | Did a gesture sound like a promise? Check the day and hour branches, Partnership palace, Venus and Mercury. Each input describes one chart. | [FPX-049 · English](../examples/personal-report.connection.en.md) |
| `rhythm` | Who chose when a break ended? Compare the principal stem hidden in the day branch with the visible hour stem, then look at Inner Life, the Moon and Saturn. | [FPX-009 · 繁中](../examples/personal-report.rhythm.zh-TW.md) |

## Which month did the reading use?

[Compare 16:25 with 16:29 in Beijing](https://prcrecluse.github.io/fatepal/personal-report/#lichun). [Review the boundary and rerun the example](start-of-spring.md). Use `node examples/personal-report.mjs work en FPJ-001 both` for the annotated copy. The original API keeps its output format. For the extra section use `reportWithTerms(request)` and `markdownWithTerms(report)` from [report-terms.mjs](../src/report-terms.mjs).

## One known minute or two alternatives

```js
import { personalReport, reportMarkdown, reportTopics } from './src/personal-report.mjs'

const left = {
  date: '2021-11-07', time: '01:30', timeZone: 'America/New_York',
  longitude: -74.006, latitude: 40.7128, offset: -4, gender: 'female',
  solar: false, midnight: true,
}
const right = { ...left, offset: -5 }
const topics = reportTopics('en')
const single = personalReport({ topic: 'connection', language: 'en', left })
const report = personalReport({ topic: 'connection', language: 'en', left, right })
const markdown = reportMarkdown(report)
```

Both local times occurred on 7 November 2021. The two UTC instants are **05:30Z** and **06:30Z**. Here the selected signs and houses agree. Two of four English notes still change their wording. Open `comparison.chapters` to see which ones. Only an independent record can identify the correct occurrence. A stronger personal reaction to one reading cannot do that.

Each side requires a Gregorian date in 1901–2098, a known local `HH:mm`, the engine’s `female` or `male` setting, longitude in [−180, 180], latitude strictly between −90 and 90, and the UTC offset in hours including any daylight saving time. Use whole-minute offsets in [−12, +14]. For example, `5.5` means UTC+05:30. Both flags default to `true`. `solar` applies apparent solar time to BaZi and Zi Wei. `midnight: false` sets a 23:00 day boundary.

Supply `timeZone` to check a named zone. An offset alone cannot detect gaps or folds. A missing hour, a skipped minute and an inconsistent offset throw errors with `code`, `side` and a localized `message`. A request-level error has `side: null`. An optional `requiredTzdb` requires a named zone and a runtime reporting that exact database version. The existing browser build sets `'process.versions.tz': 'null'` in esbuild, so a pinned version is rejected there. Zone histories may differ across runtimes. See [the local time checks](local-mcp.md).

## Follow the evidence

- `sides[].sections[].evidence` contains the actual values used for each question. Look up each `pointer` under the specified `root` in `chart(input)` on the same side. Strip `timeZone` and `requiredTzdb` only after validating the offset.
- `chapters[].pointers` retains the selected reading’s original order and repetitions. The Chinese chapters and English notes can cite different fields. The [separate day and hour rule](relationship-reading.md) can cite an additional interaction outside the short English note.
- `comparison.changedInputs` lists chart settings. `stable` and `changed` describe selected markers. [Chapter comparison](reading-comparison.md) tracks wording and citations separately. The two endpoints cannot establish what happens at every minute in between.
- A role can provide a question without satisfying a pattern rule. For FPX-002 A the month stem carries Hurting Officer. The separate `hurting` rule returns `review`. In FPX-121 the English Midheaven note keeps its wording while a cited value changes.

The report module does not send or save inputs. Local clients, shell history and exported files can retain identifying information. Review times and chart values before sharing. These questions use traditional interpretations for reflection. They have no established predictive validity and cannot establish another person’s intentions.

## 用两次排盘找出差别

[北京立春前后四分钟](https://prcrecluse.github.io/fatepal/zh-cn/personal-report/#lichun) · [立春前後四分鐘](https://prcrecluse.github.io/fatepal/zh-tw/personal-report/#lichun) · [年月柱复算与资料来源](start-of-spring.md)

工作题的 [FPX-018](../examples/personal-report.work.zh-CN.md) 固定在 2016 年 6 月 19 日 23:36，UTC+08:00。A 午夜换日，破军坐官禄宫。B 改为 23:00 换日，按次日安星。官禄宫没有主星，借对宫夫妻宫的天机、天梁。两张盘的文昌化科都在官禄宫，B 的天机化权仍在夫妻宫。可以回到一次交接，找出谁调整了安排，哪一句反馈提到了这一步，再查有没有同样的付出没被看见。

上面的代码只传 `left` 就能生成单份报告。加入完整的 `right` 可以比较两个候选时刻或两种计算设置。`language` 可填 `zh`、`zh-CN`、`zh-TW` 或 `en`，省略时显示简体。每一侧都要给出公历日期、明确的当地时分、引擎使用的性别选项、经纬度和当时有效的 UTC 偏移。`solar` 和 `midnight` 默认都为 `true`，表示八字和紫微采用真太阳时，午夜换日。

纽约同一个 01:30 对应两个 UTC 时刻。请保留两个候选，只有独立记录能确认是哪一次。填写 `timeZone` 才能校验时区。时辰不详会返回 `TIME_REQUIRED`，回拨时缺少偏移会返回 `FOLD_OFFSET_REQUIRED`，跳时会返回 `ZONE_GAP`，偏移不符会返回 `OFFSET_MISMATCH`。浏览器无法提供时区数据库版本时，指定 `requiredTzdb` 将停止计算。

先读 `finding` 和 `alternative`，再拿 `checks` 核对一件具体的事。`clocks` 保留两套时钟、安星日期和节气表核对结果。`evidence` 是这次提问直接采用的原始值，`chapters` 列原章节号与指针，二者范围可能不同。英文短注有独立的文字与引用，中文两种字形沿用原章。若两次输入改变了多个条件，无法把差异归到其中一项。

模块在本地计算，不保存输入。使用的客户端和导出文件仍可能留下可辨认的时间与盘面信息。传统文化解释只供自我核对，不能用来预测结果、评判他人或反推出生时刻。

## Sources and licenses · 来源与许可

[FatePal code · MIT](../LICENSE). The questions, selection and examples adapt the chart conventions and reading topics of OpenFate Engineering. English notes and additional prompts by FatePal contributors. Reading material is credited under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See [BaZi](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0), [Zi Wei](https://github.com/openfate-ai/ziwei-engine/releases/tag/corpus-v1.0.0), [Western](https://github.com/openfate-ai/astrology-engine/releases/tag/corpus-v1.0.0) and [third-party notices](../NOTICE.md). Chinese display text may be converted to simplified characters. Original fields and rule IDs retain their source spelling.
