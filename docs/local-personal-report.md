# A personal report in one local MCP call · 本机单次生成个人读盘报告

For one offline kit with all 18 opt-in tools, use [FatePal Local Tools](../web/local-tools/README.md). After extracting the ZIP, run `node check.mjs local_personal_report` to [verify this example](https://prcrecluse.github.io/fatepal/local-tools/#local_personal_report). The commands below retain their original filenames and scope.

[中文说明](#本机使用) · [Synthetic transcript](../examples/local-personal-report.jsonl) · [Report calculations](personal-report.md) · [Clock settings](local-mcp.md) · [Tests](../test/local-personal-report.test.mjs)

A report for an uncertain time uses a [separate local tool](../experiments/time-report/README.md#use-an-opt-in-local-mcp-client). Enable `--allow-birth-time-report` alongside `--allow-local-inputs`. For a whole date, omit both `from` and `to`. [不知道出生时辰时，逐分比较依据](../experiments/time-report/README.zh-CN.md)。

## Try the synthetic records

A project handover, an agreement or a break gives you a specific event to think about. `local_personal_report` offers a question, a reading, another explanation and the chart fields behind each interpretation. No account, model or network request is needed by the server. These traditional readings have no established predictive validity. They cannot establish another person’s intentions, resolve an uncertain birth time or justify a decision.

Use a **source checkout** with Node.js 20+ and the locked dependencies installed, or use the [portable Timing MCP kit](local-timing.md). From the repository root, run the synthetic transcript or the tests.

The separate [chart studies option](local-chart-studies.md) adds three more tools. Enabling both groups exposes 11 local tools in the source entry. These options do not change the downloadable seven-tool package.

```sh
node src/local-mcp.mjs --allow-local-inputs --allow-personal-reports < examples/local-personal-report.jsonl
node --test test/local-personal-report.test.mjs
```

To use a trusted stdio client, launch `node` with the absolute path to `src/local-mcp.mjs` and those two switches in that order. Leave out the input redirection. The public sample server still has twelve tools. The local source with only `--allow-local-inputs` and the standalone seven-tool kit keep their original tools. The kit rejects the second switch.

**Check client privacy before entering a real record.** The process computes in memory. The client or connected model may retain or forward requests and results. Keep personal values out of launch arguments, request IDs, metadata and filenames. JSON-RPC replies repeat the request ID. Use an unrelated number. Even with clock labels hidden, a chart can be identifying.

## Arguments

The following `arguments` object uses synthetic FPX-049 A. Send it to `tools/call` with `name` set to `local_personal_report`. To compare the two occurrences of this local minute, add `right` as a complete copy of `left` with `offset` changed to `-5`.

```json
{
  "topic": "connection",
  "language": "en",
  "left": {
    "date": "2021-11-07",
    "time": "01:30",
    "timeZone": "America/New_York",
    "offset": -4,
    "longitude": -74.006,
    "latitude": 40.7128,
    "gender": "female",
    "solar": false,
    "midnight": true
  }
}
```

| Input | What to supply |
| --- | --- |
| `topic` and `language` | Choose `work`, `connection` or `rhythm` and `en`, `zh-CN`, `zh-TW` or `zh`. The last option uses simplified Chinese. Both fields are required. |
| `left` and optional `right` | One complete chart and, optionally, another time or convention for the same person. Omit `right` for a single reading. There is no field for a name, life story, file or partner’s details. |
| Each chart | A valid Gregorian `date` in 1901–2098, a known local `time` in `HH:mm`, the engine’s `female` or `male` setting for `gender`, `longitude` in [−180, 180] east and `latitude` strictly between −90 and 90 north. West and south are negative. |
| `offset` | Required UTC offset in hours, including daylight saving time, from −12 to +14 in whole minutes. For example, `5.5` means UTC+05:30. |
| `timeZone` and `requiredTzdb` | Optional IANA zone or `UTC` checks the offset. Use `local_resolve_time` first to see gaps and repeated minutes. Only a supplied zone permits a `requiredTzdb` version check. An offset alone cannot detect a skipped minute. |
| `solar` and `midnight` | Both default to `true`. The defaults use apparent solar time for BaZi and Zi Wei, with a midnight day boundary. Set `solar` to `false` for civil time or `midnight` to `false` for a 23:00 boundary. |
| `includeClocks` | Optional top-level boolean. Leave it out to omit clock labels in both returned views. Use `true` only if the user expressly wants the dates, clock readings, UTC instants, offsets and any supplied zone disclosed for this call. |

## Read the result

- `result.content[0].text` is Markdown. Display it directly. It includes the question, both explanations, chapter references, selected field values, checks, limits and sources. This tool returns its structured data separately.
- `result.structuredContent` has profile `fatepal-local-personal-report/1`. Each `sides[]` entry contains `finding`, `alternative` and three `sections`. To verify a value, use its `evidence[].pointer` under its `root` in that side’s `chart(input)`. Chapter pointers and selected evidence can cover different fields.
- `timing` retains the clock convention, date shifts, split boundaries and term checks. If a zone was supplied, `zoneChecks.left` or `zoneChecks.right` gives the occurrence, count, status and time-zone database version. Explicit `includeClocks: true` adds `sides[].clocks` and the full [report Markdown](personal-report.md) for that call only. The seven other tools keep their own disclosure rules.
- `comparison` is `null` for one input. With two, inspect `changedInputs`, `changed`, `stable` and `chapters`. A chapter’s wording and its cited values can change independently. Two endpoints say nothing about untested minutes in between.
- Malformed arguments return `-32602`. A validly formatted but unavailable zone, missing local minute in that zone, inconsistent offset or version mismatch returns `isError` and no partial report. Correct the record or leave it unresolved. The local transport accepts one UTF-8 JSON request per line up to 16 KiB. Responses can be larger.

| Transcript call | What to look for |
| --- | --- |
| 3 · FPX-018 · `work` | Changing only the day boundary moves the Zi Wei placement date. B has no main stars in Career and refers to its opposite palace. The transformations retain their own positions. |
| 4 · FPX-049 · `connection` | New York’s repeated 01:30 maps to 05:30Z and 06:30Z. The selected signs and houses agree. Two of four English chapter notes change wording. Only an independent record can distinguish the intended occurrence. |
| 5 · FPX-009 · `rhythm` | A single traditional Chinese report asks who decided when a break ended. Check one actual interruption before drawing a conclusion. |

## 本机使用

仅当使用者愿意把完整排盘资料交给可信客户端时，才按上面的顺序传入两个开关。公开示例服务仍有十二项工具。只启用 `--allow-local-inputs` 的本机源码服务和原单文件包仍有七项。原七工具包不接受第二个开关。新的[时间对照包](local-timing.md)支持以上选项。

`topic` 选 `work`、`connection` 或 `rhythm`。`language` 填 `zh-CN`、`zh-TW`、`en` 或 `zh`，其中 `zh` 使用简体。`left` 必填。若要核对同一人的两个候选时刻或两种排盘设置，再给完整的 `right`。请勿填入姓名、经历或第三方资料。时分未知时保留疑问，不要猜一个时间。

每侧都需填写公历日期（1901 至 2098 年）、当地时分、引擎使用的性别选项、经纬度和当时有效的 UTC 偏移。偏移用小时表示，含夏令时，须可换算为整分钟。`solar` 和 `midnight` 默认均为 `true`，八字和紫微按真太阳时、午夜换日。设为 `false` 分别采用民用时间或 23 点换日。核对回拨、跳时可先用 `local_resolve_time`。给出 `timeZone` 后仍需填写偏移，此时才可用 `requiredTzdb` 指定时区数据库版本。

先读 `content[0].text` 的 Markdown，再从 `structuredContent.sides` 查各侧的解释、另一种可能和依据。`timing` 保留换日和时辰分界的差异。`sections[].evidence` 中的 `root`、`pointer`、`value` 可回查该侧原盘。`comparison.chapters` 区分章节文字与引用值的变化。

用第 3 个请求复算 FPX-018。A 午夜换日，破军坐官禄宫。B 改为 23 点换日，按次日安星，官禄宫无主星，借对宫夫妻宫的天机、天梁。两侧的文昌化科仍在官禄宫，B 的天机化权仍在夫妻宫。可以回想一次交接，核对谁改变了安排、哪一处反馈提到了这个动作，再找一个没有得到反馈的相似情形。

默认不显示具体时刻。只有使用者明确要求查看时才传顶层 `includeClocks: true`，当次两种输出都会包含可识别的时间资料。客户端或连接的模型仍可能保存或转发输入和结果，盘面本身也可能让人辨认出记录。请使用无关数字作为请求编号。参数错误返回 `-32602`。时区不可用、跳时、偏移或版本不匹配时返回 `isError`，不会给出半份报告。传统读法供个人回顾，无法据此预测结果、判断他人意图或反推出生时间。

## Credits · 来源与许可

[FatePal code · MIT](../LICENSE). Questions, examples and reading material credit FatePal contributors and OpenFate Engineering under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See [corpus versions and adaptations](personal-report.md) and [third-party notices](../NOTICE.md). Chinese display text may be converted with OpenCC. Source values and rule IDs keep their original spelling.
