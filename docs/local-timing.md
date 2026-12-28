# FatePal Timing MCP 1.0.0

[简体中文](#简体中文) · [繁體中文](#繁體中文) · [Worked comparison](date-study.md) · [Tool comparison](../experiments/timing-comparison/README.md)

**FatePal Timing MCP** is an optional local stdio server for BaZi luck cycles, Zi Wei time layers and Western transit aspects. The [FatePal Chart Lab](https://prcrecluse.github.io/fatepal/) source also contains a separate [public example server](agents.md) with 12 tools for synthetic records. This kit never installs itself in a client. No account, API key or remote service is needed.

## Run the supplied example

Unpack [FatePal-Timing-MCP-1.0.0.zip](https://github.com/PRCrecluse/fatepal/releases/download/timing-v1.0.0/FatePal-Timing-MCP-1.0.0.zip), enter the extracted folder and use Node.js 20 or later. Check the hashes against the published release before running. The command below exits at end of input.

```sh
shasum -a 256 -c SHA256SUMS
node fatepal-timing.mjs --allow-local-inputs --allow-timing < requests.jsonl
```

From a repository checkout, with the locked dependencies installed, the corresponding command is

```sh
node src/local-mcp.mjs --allow-local-inputs --allow-timing < examples/local-timing.jsonl
```

In Windows Command Prompt the input redirection is the same. In PowerShell, use `Get-Content -Encoding UTF8 requests.jsonl | node fatepal-timing.mjs --allow-local-inputs --allow-timing` with UTF-8 output encoding.

Expect **14 responses**. The notification has no response. Request 6 compares two charts without printing birth dates. Request 7 adds the query time and onset dates. Request 9 traces the two occurrences of 未. Request 12 checks the recorded second. Requests 13 and 14 test the same minute as 60 candidates. Detailed numerical fields live in `structuredContent.study`. The text response is Markdown.

## What can a client ask?

Use a trusted local client only. Start a separate **stdio** server with command `node`. Its first argument is the absolute path to `fatepal-timing.mjs`. Add `--allow-local-inputs` first. With that switch alone you get the original seven tools. Add any desired groups once each, in any order after that first switch.

| Additional switch | Tools added | Worked inputs |
| --- | ---: | --- |
| `--allow-timing` | 6 | [Clock, role and transit queries](../examples/local-timing.jsonl) |
| `--allow-personal-reports` | 1 | [Compare a personal reading](local-personal-report.md) |
| `--allow-chart-studies` | 3 | [Reverse pillars, palaces and house methods](local-chart-studies.md) |

All three groups together expose 17 tools. The distribution is version 1.0.0, the shared application identifies as `fatepal-local` 1.5.0 and the underlying chart corpus keeps its own version. The [older standalone seven-tool download](https://github.com/PRCrecluse/fatepal/releases/tag/local-mcp-v1.5.0) is unchanged. It does not accept the new switches.

| Question | Tool and fields | What to inspect |
| --- | --- | --- |
| Has this cycle begun? | `local_luck_cycle` with `input`, `query` and optional `includeTable` | Provide a year or a date with an optional time. Always include `termOffset`. Compare `yearCycleIndex` to the actual segments. With both `includeTable` and `includeClocks`, `bazi.engineDaYun` contains the full native object when available. |
| Is the stated second known? | `local_bazi_seconds` with `birth` | Use HH:mm:ss for one sample or HH:mm for 60 integer seconds. Compare the inclusive groups, their endpoints and `counts.distinctOnsets`. Never choose a missing second. |
| Which branch matters? | `local_branch_interactions` with `branches` | Supply `yearBranch`, `monthBranch` and `dayBranch`. Add known `hourBranch`, `dayunBranch` or `annualBranch` independently. Compare the engine IDs and `without` for each context role. |
| Which star carries the monthly change? | `local_ziwei_timing` with `input` and `date` | Use an effective Gregorian date. Follow `ziwei.layers.monthly.changes` to the original star and stem rule. Unavailable layers contain nulls. |
| Is the transit applying? | `local_transit_aspects` with `input` and `target` | Check the unrounded deviation first. Rows include misses. Pass `next` as `start` with unchanged inputs, up to 12 rows per call. Stop at null. |
| Do two charts agree on a date? | `local_timing_report` with `left`, optional `right` and `target` | Include one transit body and one natal point. The target is shared. A null equality field means the comparison is unavailable. |

## Boundaries and access

- Use a Gregorian birth date in 1901–2098, a known local time, gender convention, longitude, latitude and total UTC offset in hours including any daylight saving. The optional IANA zone checks the supplied offset at the recorded time. A gap or inconsistent offset stops that observation. A numerical offset alone cannot detect clock changes.
- Ordinary chart inputs use HH:mm at second zero. Only `local_bazi_seconds` accepts a **birth second**. The time of a transit can include seconds independently. The pinned solar engine derives its correction from the beginning of the birth minute. The onset calculation uses the civil instant.
- Query dates share the 1901–2098 range. Luck-cycle queries alone extend through 2199. Li Chun uses the supplied term offset. Nominal ten-year boundaries stay on the birthplace calendar. A Zi Wei date is used as entered. A transit is evaluated at the first instant of a supplied minute or at the supplied second.
- The protocol accepts at most 16 KiB per line, rejects duplicate keys and limits the result of each new timing tool to 32 KiB. Select a body pair or a smaller page to narrow the result. See [the local protocol](agents.md) for session handling.
- Omit `includeClocks` unless you explicitly want identifying clock readings returned. The branch-only tool accepts no clocks. Hiding clocks does not anonymize chart fields. The server has no network listener. A client or model may store or send its own copy of inputs and outputs. Exclude names, free text and third-party records.
- This is a check of calendar conventions and mathematical calculations for cultural study. No scores, diagnoses, event predictions or birth-time inference.

## 简体中文

解压后在文件夹里运行上面的第一组命令。示例只用合成记录。`--allow-local-inputs` 放在程序路径之后，`--allow-timing` 增加六个本机工具。请求 6 对照两张命盘，7 主动显示查询时刻和起运日期。请求 12 使用已知出生秒，13 和 14 枚举整分钟。客户端可能保留输入与结果，请勿填写姓名或无关个人信息。

[查看三盘对照](date-study.zh-CN.md) · [起运与交运](luck-cycle.zh-CN.md) · [行运取值方法](transit-aspects.zh-CN.md)

## 繁體中文

解壓縮後在資料夾中執行上方第一組指令。範例使用模擬資料。程式路徑後先加 `--allow-local-inputs`，再加 `--allow-timing` 啟用六個本機工具。請求 6 比對兩張命盤，7 會一併列出查詢時刻和起運日。請求 12 採用已知的出生秒數，13 和 14 列出整分鐘的候選區間。用戶端可能保留輸入和結果，請勿填入姓名或無關個資。

[三盤比對範例](date-study.zh-TW.md) · [起運與交運](luck-cycle.zh-TW.md) · [行運計算方式](transit-aspects.zh-TW.md)

FatePal contributors · OpenFate Engineering · OpenFate · [MIT software](../LICENSE) · [CC BY 4.0 data](https://creativecommons.org/licenses/by/4.0/) · [Notices](../NOTICE.md)
