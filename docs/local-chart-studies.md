# Three chart studies over local MCP

For one offline kit with all 18 opt-in tools, use [FatePal Local Tools](../web/local-tools/README.md). After extracting the ZIP, run `node check.mjs local_reverse_pillars` to [verify this example](https://prcrecluse.github.io/fatepal/local-tools/#local_reverse_pillars). The commands below retain their original filenames and scope.

[简体中文](#本机核对) · [繁體中文](#本機核對) · [Nine synthetic calls](../examples/local-chart-studies.jsonl) · [Tests](../test/local-chart-studies.test.mjs) · [Local settings](local-mcp.md) · [Personal report](local-personal-report.md)

The [portable Timing MCP kit](local-timing.md) accepts these switches too. Its six date and branch tools are independent of the two groups below.

One local call can check a four-pillar interval, show where a Zi Wei reading borrows its main stars or compare two house systems at a single instant. Each answer includes readable Markdown and separately addressable fields. These studies test calculations under stated conventions. They cannot establish an identity, recover a unique birth time, predict an event or justify a decision.

## Enable only in a trusted client

Use a Node.js 20+ source checkout with the locked dependencies installed. Try the synthetic requests from the project root.

```sh
node src/local-mcp.mjs --allow-local-inputs --allow-chart-studies < examples/local-chart-studies.jsonl
node --test test/local-chart-studies.test.mjs
```

For a stdio client, launch `node` with the absolute path to `src/local-mcp.mjs` followed by `--allow-local-inputs` and your chosen options. Leave out the redirection. Optional switches may follow in either order and each may appear once.

| Options after `--allow-local-inputs` | Local source tools |
| --- | --- |
| None | 7 existing chart tools |
| `--allow-personal-reports` | 8 including the report |
| `--allow-chart-studies` | 10 including all three studies |
| Both | 11 including the report and all three studies |

The public sample service still has twelve tools. The standalone seven-tool kit rejects the optional switches. The examples below refer to the source entry only.

**Before using personal data**, check whether your client or connected model saves or sends requests and results. The server computes in memory. A chart, planetary longitudes and even relative interval positions can identify a record. Use an unrelated number as the request ID, which JSON-RPC repeats. Keep details out of launch arguments, request metadata and filenames. Use your own records or synthetic settings only.

Send `tools/call` with a tool `name` and `arguments`. Put the calculation fields under `arguments.input`. The optional sibling `language` is `en` by default. Use `zh-TW` for traditional Chinese or `zh-CN` or `zh` for simplified Chinese. Original names, rule IDs and pointers keep the engine’s spelling. Display `result.content[0].text` as Markdown and use `result.structuredContent` for direct field access. The original seven tools retain their earlier formats and clock options.

## How many minutes fit four pillars?

The following `arguments` reproduce request 3 for `local_reverse_pillars`.

```json
{
  "language": "en",
  "input": {
    "pillars": "乙亥 壬午 丁丑 乙巳",
    "from": "1995-06-15T08:30",
    "to": "1995-06-15T11:30",
    "longitude": 120,
    "offset": 8,
    "solar": false,
    "midnight": false,
    "probe": "1995-06-15T09:37"
  }
}
```

Of 181 local labels, **120 match**. `matches[0]` runs from minute 30 through 149, or 09:00 through 10:59. Minute 0 means the supplied start, and both ends count. The optional `probe` falls at +67 and matches. The pillars cannot distinguish that minute from the other 119 matches.

- Supply four valid stem–branch pairs separated by single spaces in year, month, day and hour order. Use Gregorian local `from` and `to` minutes in `YYYY-MM-DDTHH:mm` during 1901–2098. At most **44,640** consecutive local labels are accepted per call, including both ends. Longer studies can use the [standalone search](../experiments/pillar-reverse/README.md), which allows up to 366 days and prints the complete query.
- Supply `longitude` in degrees east from −180 to 180 and exactly one of `timeZone` or `offset`. A fixed offset uses hours from −12 to +14 with whole-minute precision. It cannot detect transitions. A named zone checks skipped and repeated minutes using this runtime. Use `requiredTzdb` with a named zone to reject a version mismatch. Extremely brief historical offsets can escape the resolver’s half-hour sampling.
- Both booleans are required. `solar` selects apparent solar time when true and civil time when false. `midnight` selects a midnight boundary when true and a 23:00 boundary when false. The search samples second zero of each local minute. The underlying chart calculation checks both ends of each matching interval and every supported occurrence of the probe.
- The default view returns relative ranges, including `anomalies`. A repeated minute can correspond to multiple instants. Occurrences start at 1 in UTC order. `matched` and `none` cover searches completed with supported offsets. `no-instants` means every label was skipped. `incomplete` takes precedence if any offset was unsupported. A probe candidate with `match: null` could not be checked.
- Only by explicit request, set `arguments.includeClocks` to `true` for this call. This exposes local times, UTC instants, chart clocks and offsets where available. The original query and target pillar string are omitted. The other two studies do not accept that switch.

Request 4 changes to solar time and explicitly includes clocks. The interval becomes 09:01 through 11:00. The supplied 09:37 maps to 09:36:44. Request 5 checks a New York rollback. Under solar time 100 matching local labels map to 120 matching instants. The two 01:30 occurrences give `false` and `true` in `probe.candidates`. A match describes the selected clock convention only.

## Which stars actually sit in a Zi Wei palace?

`local_ziwei_palaces` takes a single complete [local chart input](local-mcp.md). A known local minute and numeric offset are required even with a named zone. The response keeps all twelve `palaces` and all `transformations` in their original order. `readings[i]` gives the chapter, rule, `seat` or `borrow` mode and `sourcePointer`. Resolve its JSON Pointer directly from `structuredContent`. Palace indices run from 0 through 11. Chapter numbers start at 1. This installation uses the Zhongzhou profile with leap months split in halves.

Requests 6 and 7 change only the day boundary in FPX-018. At index 8, Career goes from 破軍 to an empty main-star list. The second reading uses 天機 and 天梁 from the opposite palace at index 2. The local transformation `/palaces/8/minorStars/0/transformation` still gives 科 for 文昌. The opposite `/palaces/2/majorStars/0/transformation` still gives 權 for 天機. Empty means no main stars. Check the other star groups locally. Request 8 checks the first occurrence of a repeated New York minute in `zoneChecks.input`. See the [raw palace evidence](ziwei-palace.md).

## What moves when the first house starts at the Ascendant?

`local_compare_houses` accepts `input.datetime` in `YYYY-MM-DDTHH:mm[:ss]` with `Z` or a known signed offset within ±14 hours, during 1900–2099. It also accepts the exact `.000Z` form returned by the local chart. Supply both `latitude` and `longitude` or neither. Latitude is strictly between −90 and 90, longitude from −180 to 180. West and south are negative. This tool uses the supplied instant without a separate named-zone check.

Requests 9–11 use the same instant. In Taipei, Venus goes from house 3 to 2 and Pluto from 1 to 12. All ten geocentric longitudes agree when the coordinates are omitted. In that case `chart.angles`, `comparison`, `changes` and each position’s `house` are `null`. No place is inferred.

Add `arguments.body` with one of `Sun`, `Moon`, `Mercury`, `Venus`, `Mars`, `Jupiter`, `Saturn`, `Uranus`, `Neptune` or `Pluto` for a `trace`. Its pointers resolve from `structuredContent`. Compare the two cusp arrays and the planet’s unrounded longitude. Each cusp belongs to the house beginning there. Intervals can cross 0°. Check `changes.precisionNotes` for a near cusp or a difference between the engine formula and a direct interval comparison. See [geometry and limits](../experiments/house-comparison/README.md).

## Limits and errors

The local transport accepts up to 16 KiB per UTF-8 request line. Each new tool result is limited to 24 KiB before the JSON-RPC wrapper. No evidence is silently truncated. Invalid arguments, excessive spans and unregistered tools return `-32602`. Unsupported named zones, unmet zone checks for a chart, a time-zone database mismatch or a failed calculation return `isError` without a partial chart. For the search, skipped minutes and unsupported historical offsets are reported in the result so they remain distinguishable from a miss.

## 本机核对

在已装好锁定依赖的源码目录运行页首命令。`--allow-local-inputs` 必须在前，`--allow-chart-studies` 加入三项专题工具。需要个人报告时再加 `--allow-personal-reports`，后两个开关可以交换位置。原七项单文件包不接受新增开关。使用可信客户端，先检查会话保存和转发设置。即使省略时刻，盘面和相对区间仍可能让人辨认出记录。

合成示例的第 3 至 5 个请求用 `local_reverse_pillars` 核对四柱。每次最多 44,640 个本地分钟，含首尾。`from` 为第 0 分钟。经度、`solar` 和 `midnight` 必填，时区与固定偏移二选一。1995 年的例子中，09:37 在民用时间和真太阳时两种设置下都命中。两段范围分别为 09:00–10:59、09:01–11:00。不能据此选定唯一时刻。第 4 个请求明确设置顶层 `includeClocks: true`，仅当次显示具体时间。回拨要区分本地分钟和实际时刻。`incomplete` 表示有偏移不受支持，`match: null` 表示该次出现未能核对。

第 6 至 8 个请求用 `local_ziwei_palaces` 核对十二宫。FPX-018 改为子初换日后，官禄宫下标 8 无主星，借看夫妻宫下标 2 的天机和天梁。文昌化科仍在官禄宫，天机化权仍在夫妻宫。`readings[8].sourcePointer` 可从 `structuredContent` 回查对宫主星原值。原始字段保留引擎字形。

第 9 至 11 个请求用 `local_compare_houses` 对比整宫和等宫。台北例中，金星从第 3 宫到第 2 宫，冥王星从第 1 宫到第 12 宫。省略经纬度后只给地心黄经等位置资料，不猜测上升点或落宫。可在 `input` 外填写 `body` 复查宫头区间。每项结果含 Markdown 与独立的结构化依据，仅供核对计算与文化研究。

## 本機核對

請在已安裝鎖定相依套件的原始碼目錄執行頁首指令。先加 `--allow-local-inputs`，再加 `--allow-chart-studies`。需要個人報告時也可加上 `--allow-personal-reports`。原有七項工具的單檔版不接受後兩個選項。請先確認用戶端是否儲存或轉送資料。即使省略時刻，命盤和相對區間仍可能讓人辨認出紀錄。

第 3 至 5 個請求用 `local_reverse_pillars` 反查四柱。每次最多查 44,640 個當地分鐘，包含首尾，從 `from` 的第 0 分鐘算起。經度、`solar`、`midnight` 都必須填寫，時區和固定時差擇一。只有明確指定 `includeClocks: true` 才在當次顯示具體時刻。紐約時鐘往回調的例子裡，依真太陽時計算，符合條件的 100 個當地分鐘對應 120 個實際時刻。兩次 01:30 中只有第二次符合。`incomplete` 表示部分時差不受支援，`match: null` 代表該次未能核對。

第 6 至 8 個請求用 `local_ziwei_palaces` 查看十二宮。FPX-018 改為子初換日後，官祿宮的主星清單為空，解讀時借看夫妻宮的天機、天梁。文昌化科仍在官祿宮，天機化權仍在夫妻宮。從 `structuredContent` 依 `readings[8].sourcePointer` 可查到對宮主星的原始資料。

第 9 至 11 個請求用 `local_compare_houses` 比較整宮與等宮。臺北的例子中，金星從第 3 宮改落第 2 宮，冥王星從第 1 宮改落第 12 宮。沒提供經緯度時只列地心黃經等位置資料，不推定上升點或宮位。可在 `input` 外加上 `body` 核對宮頭區間。這些結果僅供檢查計算方式及文化研究，無法用來確定生時或預測結果。

## Sources and licenses

[FatePal code and tests · MIT](../LICENSE). Synthetic examples and explanations adapt calculated fields for comparison under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit FatePal contributors, OpenFate Engineering and OpenFate. The pinned engines also use True Solar Time, 6tail’s lunar-javascript, SylarLong’s iztro and Donald Cross’s Astronomy Engine. See the [source and corpus revisions](../NOTICE.md), [civil time credits](../experiments/window/NOTICE.md), [Zi Wei notice](../vendor/openfate/ziwei-engine/NOTICE.md) and [Western notice](../vendor/openfate/astrology-engine/NOTICE.md).
