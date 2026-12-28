# Local chart tools for a trusted stdio client

[简体中文](#本机排盘工具) · [Synthetic requests](../examples/local-mcp.jsonl) · [Public example server](agents.md) · [Chart conventions](api.md)

This optional source entry accepts user-supplied chart inputs. The default MCP program and packaged extension continue to take public sample IDs. Run the following commands in a checkout with Node.js 20 or later and the pinned dependencies installed.

```sh
node --test test/local-mcp.test.mjs
node src/local-mcp.mjs --allow-local-inputs < examples/local-mcp.jsonl
```

To connect manually, select a **trusted stdio client** and create a separate server named `fatepal-local`. Set its command to `node`. Set the argument list to the absolute path to `src/local-mcp.mjs` followed by `--allow-local-inputs`. Use the checkout as the working directory. The process exits without that switch. No birth details belong in the command line, client configuration, request IDs or environment.

The server processes each call in memory. It offers no network, write, input-file or logging tool, and keeps no chart session. The client sees requests and results and may save or forward both. Check its model, history and sharing settings before using real data. Keep names, addresses, contact information, biographies and free-form notes out of requests. Derived values can still identify a chart. Use one trusted client per process and close the process after use.

## Start with a time, a chapter or a rule

| Tool | Arguments | What to look for |
| --- | --- | --- |
| `local_catalog` | `system` | Map chapter numbers 1–13 and rule IDs to a system. No birth data required. |
| `local_resolve_time` | `local` in `YYYY-MM-DDTHH:mm`, `timeZone` such as `America/New_York` | Read `status`, `candidates` and the host time-zone database version. |
| `local_chart` | `input`, optional `includeClocks` and `includeCycle` | Three summaries, matched IDs, year and month comparisons, cycle onset status and clock boundaries. Chart clocks and cycle details are separate opt-ins. |
| `local_chapter` | `input`, `system`, `chapter`, `language` | Read one chapter and the fields it actually cites. |
| `local_rule` | `input`, `system`, `rule`, optionally `observations` | Inspect the engine status, check tree and evidence for one catalog ID. |
| `local_relationship` | `input` | Read one chart’s day and hour rule, including secondary interactions. If the hour is unknown, send only `date` and `gender` inside `input`. |
| `local_compare_chapter` | `left`, `right`, `system`, `chapter`, `language` | Compare the selected chapter at two complete inputs. Inspect text, ordered paths and field values separately. |

Use `bazi`, `ziwei` or `western` for `system`. Use `zh` for the original Chinese, `en` for independently written English notes or `both`. The wording and evidence may differ across languages.

Each complete `input`, `left` or `right` uses the same shape. Here is a synthetic `local_chapter` argument object.

```json
{
  "input": {
    "date": "1995-06-15", "time": "09:37", "gender": "female",
    "longitude": 120, "latitude": 30, "offset": 8,
    "solar": false, "midnight": false
  },
  "system": "ziwei", "chapter": 1, "language": "both"
}
```

Use a valid local Gregorian date in 1901–2098 and a known 24-hour minute. The engine uses `female` or `male` for its cycle convention. Use longitude within ±180°, latitude strictly between −90° and 90°, positive east and north. Enter the actual UTC offset in hours including daylight saving, from −12 through +14 in whole minutes. Nepal uses 5.75. A numeric offset alone cannot verify a city or a historical time-zone rule. When the location’s IANA zone is known, include `timeZone` inside each complete input **alongside** `offset`. This optional MCP check applies to `input`, `left` and `right` separately. It checks the supplied minute and offset against the host time-zone database, without inferring a zone from coordinates. On success `zoneChecks` reports the status, number of candidates, one-based occurrence and time-zone database version for each checked input. There is no clock or zone name in that receipt. No zone provided means no extra check.

If an earlier `local_resolve_time` response reports a time-zone database version such as `2026e`, you can copy its exact `tzdb` string into `requiredTzdb` alongside `timeZone`. The chart request then stops if the host reports a different version. For two endpoints specify it on each checked side. This checks the version label only. Runtimes with the same label can differ in historical coverage. Record both the runtime and the zone data with your results.

Use `local_resolve_time` before charting an ambiguous minute. A gap, unsupported zone, sub-minute candidate or mismatched offset stops the checked calculation. Never borrow a nearby offset to get past a gap. For a fold, retain both candidates unless the record supports one. The optional field applies only to the local MCP transport. The underlying JavaScript `chart()` accepts numeric offsets and no `timeZone` key.

For 2021-11-07 at 01:30 in New York, the resolver returns 05:30 and 06:30 UTC with `chartOffset` values −4 and −5. Keep both until the record distinguishes them. The example uses −4 to illustrate an unavailable cycle onset. On 2024-03-10 at 02:30 in New York the result is a gap with no candidate. Never invent an hour or round a historical `null` chart offset.

Both clock switches default to true. Set `solar` to false for civil time and `midnight` to false for a day starting at 23:00. For BaZi and Zi Wei, inspect `timing.clockSplit` in the summary before interpreting a difference in seconds. Keep `chartTerms` for the reading. The UTC+08:00 table comparison `atInstant` can differ. `UNAVAILABLE` leaves the cycle onset unresolved. Zi Wei uses the pinned Zhongzhou profile and splits leap months by halves. The Western chart is tropical and geocentric with whole-sign houses and a 6° major aspect setting. Some rules use their own orbs.

## Follow the evidence

For a synthetic cycle example, request 14 passes `includeCycle: true` to `local_chart`. At 09:37 the result gives a forward sequence, 癸未 and `2002-12-17 09:37:00`. Each entry of `cycle.fields` points into `systems.bazi.chart`. When onset is unavailable as in request 6, the date, direction and first cycle stay null. `includeClocks: true` separately returns the UTC instant and chart clocks. Both options default to false. The start date can reveal the original minute.

For Zi Wei and Western readings `rule` is the original Chinese chapter’s rule ID, including when only English notes are requested. BaZi chapters use structured parts and have no such chapter ID field beyond `id`. The chapter rule ID is distinct from the pattern IDs accepted by `local_rule`.

Chapter pointers start at the named system’s reading chart. Follow each language’s ordered `pointers` through `fields`. Where available, `byPart` contains zero-based indices into those pointers. In a comparison use the corresponding `left` or `right` value. A comparison covers two endpoints only. For the example above, changing the time to 13:37 leaves the English BaZi chapter 4 wording intact while its fields change. The separate day and hour rule changes from `day-hour-no-link` to `day-hour-clash`. Its references address `relationshipReading(input).basis`, with values supplied alongside them.

Rule field pointers start at `evidence.root.document`. Zi Wei and Western rules use the full natal calculation. BaZi checks use one four-pillar string. Follow `failedChecks` and `pendingChecks` from `result`. A failed alternative can coexist with an overall match. Keep `review` and `needs-input` unresolved. Only use observations someone has already chosen to supply. Zi Wei `return-in-glory` accepts a Boolean `observations.youthSetback`. Zi Wei `water-stars` accepts `observations.yearOutcomes`, an array of 1–150 objects with distinct nominal `age` values 1–150 and `outcome` of `favorable` or `difficult`. It can have no chart fields. Omit observations when unavailable.

Use MCP initialization and its initialized notification before calling tools. The server reads UTF-8 JSON objects, one per line up to 16 KiB each. Duplicate keys, extra argument fields and malformed frames are rejected. Errors use fixed messages. JSON-RPC replies preserve valid request IDs.

## 本机排盘工具

默认示例服务和已打包的扩展仍只支持公开样例。要使用个人输入，请在可信客户端另建一个 stdio 服务。命令为 `node`，参数依次填写本机 `src/local-mcp.mjs` 的绝对路径和 `--allow-local-inputs`，工作目录指向源码根目录。缺少开关会直接退出。可先运行页首的测试和合成样例。

服务在内存中逐次运算，不保存个人会话，不提供联网、写盘、读入指定文件或日志功能。客户端能看到请求和结果，也可能保存或转发。使用前先了解客户端的模型、历史记录和共享设置。请勿加入姓名、住址、联系方式或自由叙述。不要把出生资料写进命令、配置、环境变量或请求编号。推算结果本身也可能具有识别性。使用后关闭该进程。

| 工具 | 使用方式 |
| --- | --- |
| `local_catalog` | 仅传 `system` 即可查询章节编号和规则 ID。 |
| `local_resolve_time` | 传入 `local` 与 `timeZone`，核对当地钟面时间对应的全部 UTC 时刻。 |
| `local_chart` | 传入 `input` 查看三盘摘要、命中规则和时间差异。传入 `includeClocks: true` 可看各盘时刻，`includeCycle: true` 可看起运细节。两项默认关闭。 |
| `local_chapter` | 按上方 JSON 示例提供 `input`、`system`、`chapter` 和 `language`，读取单章与依据。 |
| `local_rule` | 传入 `input`、`system` 和目录中的 `rule`，查看原始判定、子条件与引用值。 |
| `local_relationship` | 只看一张八字盘的日支、时支关系和其他交互。时辰未知时，`input` 只传 `date` 与 `gender`，结果保留 `unknown-hour`。 |
| `local_compare_chapter` | `left` 与 `right` 各传一份完整输入，另传系统、章节和语言。分别核对文字、引用顺序和数值。 |

`system` 可选 `bazi`、`ziwei`、`western`，每个系统的 `chapter` 从 1 到 13。`language` 取 `zh`、`en` 或 `both`。中文保留原文，英文为独立说明，两者的论述和引用可能不同。

完整输入使用 1901 至 2098 年的当地公历日期和已知的 24 小时时分。`gender` 取 `female` 或 `male`，用于传统排运规则。经度含正负 180°，纬度严格介于正负 90° 之间，东经和北纬为正。`offset` 以小时表示当时含夏令时的实际 UTC 偏移，允许 −12 到 +14，须对应整分钟，尼泊尔填 5.75。

第 14 条请求单独开启起运详情，得到顺行、首运癸未、起运时间 `2002-12-17 09:37:00`，`cycle.fields` 列出八字盘上的依据。起运时间可能透露原始分钟。第 6 条请求遇到节气分界差异，起运日期、方向和首运均保留为空。紫微和西占的 `rule` 沿用中文章节的规则编号，与 `local_rule` 所用的格局编号分开。

有明确时区时，在完整的 `input`、`left` 或 `right` 中同时传 `timeZone` 和 `offset`。本机 MCP 会逐项比对该分钟和时差。`zoneChecks` 给出所选时刻是第几次出现、候选总数和时区库版本。遇到跳时、时差不符、历史秒级时差或不受支持的时区，就停止这次计算。不能借用相邻时刻的时差。只传数字时差时不查时区，坐标也不会自动推断时区。此字段仅用于本机 MCP。

需要按同一版本复算时，将 `local_resolve_time` 返回的 `tzdb` 值原样填入 `requiredTzdb`，并保留 `timeZone`。版本不同时会停止。对比两张盘时可以分别指定版本。版本标签相同也未必包含相同范围的历史资料，建议同时记录运行环境。

纽约 2021-11-07 的 01:30 重复两次，分别对应 UTC 05:30 和 06:30。返回的 `chartOffset` 是 −4 和 −5。记录不足时保留两种可能。样例用 −4 演示起运时间不可用。纽约 2024-03-10 的 02:30 不存在，候选为空。历史偏移若无法按整分钟表示，`chartOffset` 为 `null`，请勿取整。时区结果取决于运行环境的时区数据。单传数字偏移无法检验城市和时区是否相符。

`solar` 与 `midnight` 默认开启，分别表示真太阳时和午夜换日。关闭后分别使用民用时间和 23 时换日。八字、紫微时钟即使只差一秒，也可能跨越日界与时辰，可在摘要中查看 `timing.clockSplit`。原读法采用 `chartTerms`，`atInstant` 仅用于对照 UTC+08:00 节气表，起运标为 `UNAVAILABLE` 时保留未知。紫微沿用锁定的中州配置和闰月分半规则。西占按回归黄道、地心、整宫制计算，主要相位容许度为 6°，具体规则可另设容许度。

按各章 `pointers` 的顺序在 `fields` 查值。`byPart` 若存在，表示每段引用在该列表中的零基下标。双盘仅对比两个输入，取各自的 `left`、`right` 值。上例从 09:37 改到 13:37，八字第 4 章英文没改，证据却改变，独立的日时规则也从无直接关系变为相冲。

规则引用以 `evidence.root.document` 为准。八字依据完整四柱字符串，紫微与西占引用原始命盘。`failedChecks` 和 `pendingChecks` 从 `result` 开始回查。备选条件失败仍可能整体成立，`review` 与 `needs-input` 均保留未决。只有本人已经主动提供时才传 `observations`。紫微 `return-in-glory` 只接受布尔值 `youthSetback`。`water-stars` 只接受 `yearOutcomes` 数组，每项包含不重复的 1 至 150 岁虚岁 `age` 和 `favorable` 或 `difficult` 的 `outcome`。该规则可能没有原盘引用。不知道就省略，不推定个人经历。

客户端应先完成初始化与通知，每行一个 UTF-8 JSON 对象，上限 16 KiB。重复键、额外参数和错误格式会被拒绝。错误说明不复述参数，响应保留有效请求编号。

## Credits · 署名

For cultural study only. Traditional interpretations have no established predictive validity. Code by FatePal contributors under [MIT](../LICENSE). Readings adapted from OpenFate Engineering and OpenFate, with original English notes by FatePal contributors, under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See [sources and dependency notices](../NOTICE.md).

本工具用于传统文化研究，不能据此验证个人经历或预测现实结果。代码采用 MIT 许可。改编读法保留 OpenFate Engineering 和 OpenFate 来源，英文说明由 FatePal 贡献者撰写，采用 CC BY 4.0 许可。
