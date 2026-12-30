# 八字與紫微斗數 本機 MCP 工具 · FatePal

FatePal 收錄 18 款八字、紫微斗數與西洋占星工具。用 Node.js 在本機執行範例，逐一核對解讀引用的欄位。

[工具指南](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/) · [下載離線版](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip) · [JSON](https://prcrecluse.github.io/fatepal/local-tools/catalog.json) · [輸入格式](https://prcrecluse.github.io/fatepal/local-tools/tools.json)

## 逐分鐘試排，工作回顧會變嗎？

以 2024 年 4 月 4 日、東經 120°、UTC+08:00 為例，採用真太陽時。10 個可能的出生時刻，共有 3 種工作回顧提示。最後一題的問法都一樣，引用的依據卻每分鐘都不同。

上次交接時，哪些步驟受到注意？

- A · 15:00–15:02 · 分配有限的資源 / 查閱可靠的指引來核對決定
- B · 15:03–15:05 · 擬出別人能沿用的初稿 / 查閱可靠的指引來核對決定
- C · 15:06–15:09 · 擬出別人能沿用的初稿 / 與同伴平分一項工作

[查看範例](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/#local_birth_time_report)

## 隱私與使用限制

範例皆為虛構資料。服務可離線執行，用戶端仍可能儲存或轉傳內容。請選用可信任的用戶端，先取得當事人同意，並省略姓名等個人資料。命盤僅供文化體驗，無法推定出生時辰或預測事件。

## 臺北清明前後，兩次校時會改到同一柱嗎？

臺北 · 2024-04-04 · Asia/Taipei

14:58 換算真太陽時後是 15:01:22，時柱由己未變成庚申，命宮也從申移到未。15:02 換算後是 15:05:23，這次變的是月柱，從丁卯換成戊辰。

| 紀錄時間 | 八字採用時間 | 四柱 | 命宮 |
| --- | --- | --- | --- |
| 14:58 標準時間 | 14:58:00 | 甲辰 丁卯 戊戌 己未 | 申 |
| 14:58 真太陽時 | 15:01:22 | 甲辰 丁卯 戊戌 庚申 | 未 |
| 15:02 標準時間 | 15:02:00 | 甲辰 丁卯 戊戌 庚申 | 未 |
| 15:02 真太陽時 | 15:05:23 | 甲辰 戊辰 戊戌 庚申 | 未 |

驗算這座城市

```sh
node check.mjs --city taipei
```

[重播檔 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/cities/taipei.jsonl) · [請求內容 · JSON](https://prcrecluse.github.io/fatepal/local-tools/cities.json) · [程式碼與範例資料](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/local-tools/cities.mjs)

## 快速上手

解壓縮後，在該資料夾開啟終端機，用 Node.js 20 以上版本執行單一範例，或一次檢查全部範例。無須安裝套件或輸入 API 金鑰。

試算一例

```sh
node check.mjs local_birth_time_report
```

檢查全部 18 例

```sh
node check.mjs
```

路徑從 result.structuredContent 起算。「數量」代表陣列長度。執行範例即可查看完整的結構化結果。原始欄位沿用請求或引擎的語言。71 項檢查僅適用於這批範例。

## 選擇工具

明確允許本機輸入後，服務才會開放 7 款基本工具。可自行加選其他群組。設定 stdio 用戶端時，請分別填入 Node 與 fatepal.mjs 的絕對路徑，並逐一傳入各個參數。本頁只會產生命令。

```sh
node fatepal.mjs --allow-local-inputs
```

- 基本排盤 (7) · `--allow-local-inputs`
- 個人報告比對 (+1) · `--allow-personal-reports`
- 命盤研究 (+3) · `--allow-chart-studies`
- 運限與計時 (+6) · `--allow-timing`
- 時辰不詳 (+1) · `--allow-birth-time-report`

## 基本排盤

### 01 · 紐約的 01:30 是哪一個時刻？

2021 年 11 月 7 日，時鐘兩度指向 01:30，分別是 UTC 05:30 和 06:30。還沒確認時差前，兩個可能的時刻都要保留。

[`local_resolve_time`](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/#local_resolve_time)

試算一例

```sh
node check.mjs local_resolve_time
```

預期欄位 · `result.structuredContent`

- `/status` → `"fold"`
- `/candidates/0/utc` → `"2021-11-07T05:30:00Z"`
- `/candidates/1/utc` → `"2021-11-07T06:30:00Z"`

請求內容

```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "local_resolve_time",
    "arguments": {
      "local": "2021-11-07T01:30",
      "timeZone": "America/New_York"
    }
  }
}
```

必要啟動參數

```sh
node fatepal.mjs --allow-local-inputs
```

[範例原始碼 5](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L5) · [重播檔 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_resolve_time.jsonl)

### 02 · 還沒填出生資料，可以先查紫微章節嗎？

可以。紫微目錄列出 13 章和 83 個規則代碼，第一章的識別碼為 life。查目錄不需要出生資料。

[`local_catalog`](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/#local_catalog)

試算一例

```sh
node check.mjs local_catalog
```

預期欄位 · `result.structuredContent`

- `/system` → `"ziwei"`
- 數量 `/chapters` → `13`
- 數量 `/rules` → `83`
- `/chapters/0/id` → `"life"`

請求內容

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_catalog",
    "arguments": {
      "system": "ziwei"
    }
  }
}
```

必要啟動參數

```sh
node fatepal.mjs --allow-local-inputs
```

[範例原始碼 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L4) · [重播檔 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_catalog.jsonl)

### 03 · 選第一次出現的 01:30，三張命盤會顯示什麼？

指定 UTC−04:00 會選到較早的時刻。四柱為辛丑、戊戌、己未、乙丑，命宮在戌，上升星座為處女座。

[`local_chart`](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/#local_chart)

試算一例

```sh
node check.mjs local_chart
```

預期欄位 · `result.structuredContent`

- `/zoneChecks/input/occurrence` → `1`
- `/summary/pillars` → `"辛丑 戊戌 己未 乙丑"`
- `/summary/lifeBranch` → `"戌"`
- `/summary/ascendantSign` → `"Virgo"`

請求內容

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "local_chart",
    "arguments": {
      "input": {
        "date": "2021-11-07",
        "time": "01:30",
        "gender": "female",
        "longitude": -74.006,
        "latitude": 40.7128,
        "offset": -4,
        "solar": false,
        "midnight": true,
        "timeZone": "America/New_York"
      },
      "includeClocks": true,
      "includeCycle": true
    }
  }
}
```

必要啟動參數

```sh
node fatepal.mjs --allow-local-inputs
```

[範例原始碼 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L7) · [重播檔 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_chart.jsonl)

### 04 · 第一章為什麼同時提到太陽和太陰？

命宮在丑，星曜欄位列出太陽和太陰。核對地支、星曜與規則代碼，就能追溯這段解讀的依據。

[`local_chapter`](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/#local_chapter)

試算一例

```sh
node check.mjs local_chapter
```

預期欄位 · `result.structuredContent`

- `/chapter` → `1`
- `/fields/~1palaces~111~1branch` → `"丑"`
- `/fields/~1palaces~111~1stars` → `["太陽","太陰"]`
- `/rule` → `"zw.life.seat.太陽+太陰.change"`

請求內容

```json
{
  "jsonrpc": "2.0",
  "id": 7,
  "method": "tools/call",
  "params": {
    "name": "local_chapter",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "time": "09:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "system": "ziwei",
      "chapter": 1,
      "language": "both"
    }
  }
}
```

必要啟動參數

```sh
node fatepal.mjs --allow-local-inputs
```

[範例原始碼 8](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L8) · [重播檔 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_chapter.jsonl)

### 05 · 這張星盤有大三角嗎？

沒有。符合條件的組合為 0，最接近的組合仍有 3 項檢查未通過。可以逐項查看原因。

[`local_rule`](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/#local_rule)

試算一例

```sh
node check.mjs local_rule
```

預期欄位 · `result.structuredContent`

- `/result/id` → `"grand-trine"`
- `/result/status` → `"miss"`
- 數量 `/result/instances` → `0`
- 數量 `/evidence/failedChecks` → `3`

請求內容

```json
{
  "jsonrpc": "2.0",
  "id": 8,
  "method": "tools/call",
  "params": {
    "name": "local_rule",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "time": "09:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "system": "western",
      "rule": "grand-trine"
    }
  }
}
```

必要啟動參數

```sh
node fatepal.mjs --allow-local-inputs
```

[範例原始碼 9](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L9) · [重播檔 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_rule.jsonl)

### 06 · 感情提示引用了哪兩個地支？

日支丑與時支未相沖。沿著回傳的路徑可查到這筆關係。這裡只看一張命盤，無法評斷兩個人是否合適。

[`local_relationship`](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/#local_relationship)

試算一例

```sh
node check.mjs local_relationship
```

預期欄位 · `result.structuredContent`

- `/rule/ruleId` → `"day-hour-clash"`
- `/selected/0/id` → `"CLASH:day:丑|hour:未"`
- `/selected/0/pointer` → `"/interactions/0/id"`

請求內容

```json
{
  "jsonrpc": "2.0",
  "id": 11,
  "method": "tools/call",
  "params": {
    "name": "local_relationship",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "time": "13:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      }
    }
  }
}
```

必要啟動參數

```sh
node fatepal.mjs --allow-local-inputs
```

[範例原始碼 12](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L12) · [重播檔 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_relationship.jsonl)

### 07 · 引用欄位有變，解讀文字也會跟著改嗎？

將 09:37 改為 13:37，八字感情章英文版引用的路徑和欄位值都變了，文字依然相同。

[`local_compare_chapter`](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/#local_compare_chapter)

試算一例

```sh
node check.mjs local_compare_chapter
```

預期欄位 · `result.structuredContent`

- `/id` → `"love"`
- `/readings/en/kind` → `"evidence-only"`
- `/readings/en/changed/reading` → `false`
- `/readings/en/changed/evidence` → `true`

請求內容

```json
{
  "jsonrpc": "2.0",
  "id": 13,
  "method": "tools/call",
  "params": {
    "name": "local_compare_chapter",
    "arguments": {
      "left": {
        "date": "1995-06-15",
        "time": "09:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "right": {
        "date": "1995-06-15",
        "time": "13:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "system": "bazi",
      "chapter": 4,
      "language": "en"
    }
  }
}
```

必要啟動參數

```sh
node fatepal.mjs --allow-local-inputs
```

[範例原始碼 14](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L14) · [重播檔 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_compare_chapter.jsonl)

## 個人報告比對

### 08 · 子初換日和午夜換日，工作回顧有何不同？

同樣是 23:36，先在午夜換日，再改成 23 點換日。5 項觀察維持不變，另有 5 項不同，其中日干從壬變成癸。

[`local_personal_report`](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/#local_personal_report)

試算一例

```sh
node check.mjs local_personal_report
```

預期欄位 · `result.structuredContent`

- `/comparison/changedInputs` → `["midnight"]`
- 數量 `/comparison/stable` → `5`
- 數量 `/comparison/changed` → `5`
- `/comparison/changed/0` → `"日干 · 壬 → 癸"`

請求內容

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_personal_report",
    "arguments": {
      "topic": "work",
      "language": "zh-CN",
      "left": {
        "date": "2016-06-19",
        "time": "23:36",
        "gender": "male",
        "longitude": 120,
        "latitude": 30.25,
        "offset": 8,
        "solar": false,
        "midnight": true
      },
      "right": {
        "date": "2016-06-19",
        "time": "23:36",
        "gender": "male",
        "longitude": 120,
        "latitude": 30.25,
        "offset": 8,
        "solar": false,
        "midnight": false
      }
    }
  }
}
```

必要啟動參數

```sh
node fatepal.mjs --allow-local-inputs --allow-personal-reports
```

[範例原始碼 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-personal-report.jsonl#L4) · [重播檔 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_personal_report.jsonl)

## 命盤研究

### 09 · 哪些分鐘符合指定的四柱？

從 08:30 查到 11:30，含頭尾共 181 分鐘，有 120 分鐘符合。以 0 起算，第 30 到 149 分鐘就是 09:00 至 10:59。

[`local_reverse_pillars`](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/#local_reverse_pillars)

試算一例

```sh
node check.mjs local_reverse_pillars
```

預期欄位 · `result.structuredContent`

- `/coverage/checked` → `181`
- `/coverage/matchingMinutes` → `120`
- `/matches/0/fromMinute` → `30`
- `/matches/0/toMinute` → `149`

請求內容

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_reverse_pillars",
    "arguments": {
      "input": {
        "pillars": "乙亥 壬午 丁丑 乙巳",
        "from": "1995-06-15T08:30",
        "to": "1995-06-15T11:30",
        "longitude": 120,
        "solar": false,
        "midnight": false,
        "offset": 8,
        "probe": "1995-06-15T09:37"
      },
      "language": "en"
    }
  }
}
```

必要啟動參數

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[範例原始碼 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L4) · [重播檔 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_reverse_pillars.jsonl)

### 10 · 命宮和身宮同宮嗎？

本例中兩者的索引都是 4。陣列從 0 起算，第 5 筆資料可見地支為午，主星是七殺。

[`local_ziwei_palaces`](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/#local_ziwei_palaces)

試算一例

```sh
node check.mjs local_ziwei_palaces
```

預期欄位 · `result.structuredContent`

- `/lifePalaceIndex` → `4`
- `/bodyPalaceIndex` → `4`
- `/palaces/4/branch` → `"午"`
- `/palaces/4/majorStars/0/name` → `"七殺"`

請求內容

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "local_ziwei_palaces",
    "arguments": {
      "input": {
        "date": "2016-06-19",
        "time": "23:36",
        "gender": "male",
        "longitude": 120,
        "latitude": 30.25,
        "offset": 8,
        "solar": false,
        "midnight": true
      },
      "language": "en"
    }
  }
}
```

必要啟動參數

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[範例原始碼 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L7) · [重播檔 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_ziwei_palaces.jsonl)

### 11 · 換成等宮制，金星的位置變了嗎？

金星黃經維持不變。整宮制落在第 3 宮，等宮制落在第 2 宮，差別來自第一宮的起點。

[`local_compare_houses`](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/#local_compare_houses)

試算一例

```sh
node check.mjs local_compare_houses
```

預期欄位 · `result.structuredContent`

- `/trace/body` → `"Venus"`
- `/trace/wholeSign/house` → `3`
- `/trace/equal/house` → `2`
- `/trace/changed` → `true`

請求內容

```json
{
  "jsonrpc": "2.0",
  "id": 9,
  "method": "tools/call",
  "params": {
    "name": "local_compare_houses",
    "arguments": {
      "input": {
        "datetime": "2024-04-09T02:00:00+08:00",
        "latitude": 25.033,
        "longitude": 121.5654
      },
      "language": "en",
      "body": "Venus"
    }
  }
}
```

必要啟動參數

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[範例原始碼 10](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L10) · [重播檔 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_compare_houses.jsonl)

## 運限與計時

### 12 · 為什麼要把 2002 年分成三段？

流年先由辛巳轉為壬午，之後才進入第一步癸未大運。分開看這兩個時間點，就能看出起運前後的差異。

[`local_luck_cycle`](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/#local_luck_cycle)

試算一例

```sh
node check.mjs local_luck_cycle
```

預期欄位 · `result.structuredContent`

- `/study/bazi/status` → `"CALCULATED"`
- `/study/bazi/first/ganZhi` → `"癸未"`
- `/study/bazi/first/version` → `"DAYUN_SECOND_V2"`
- 數量 `/study/bazi/segments` → `3`

請求內容

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_luck_cycle",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "query": {
        "year": 2002,
        "termOffset": 8
      }
    }
  }
}
```

必要啟動參數

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[範例原始碼 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L4) · [重播檔 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_luck_cycle.jsonl)

### 13 · 2025 年 8 月 8 日該怎麼查流月？

依虛歲 31 計算，流月索引為 9，干支是癸未。請分開閱讀流月干支和同一索引下的本命宮位。

[`local_ziwei_timing`](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/#local_ziwei_timing)

試算一例

```sh
node check.mjs local_ziwei_timing
```

預期欄位 · `result.structuredContent`

- `/study/ziwei/nominalAge` → `31`
- `/study/ziwei/layers/monthly/index` → `9`
- `/study/ziwei/layers/monthly/stem` → `"癸"`
- `/study/ziwei/layers/monthly/branch` → `"未"`

請求內容

```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "local_ziwei_timing",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "date": "2025-08-08",
      "language": "zh-TW"
    }
  }
}
```

必要啟動參數

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[範例原始碼 5](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L5) · [重播檔 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_ziwei_timing.jsonl)

### 14 · 行運太陽正在接近本命木星嗎？

是的。兩者已進入合相的容許度，階段欄位顯示 applying，表示夾角仍在縮小。

[`local_transit_aspects`](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/#local_transit_aspects)

試算一例

```sh
node check.mjs local_transit_aspects
```

預期欄位 · `result.structuredContent`

- `/study/western/rows/0/id` → `"Sun:conjunction:Jupiter"`
- `/study/western/rows/0/inOrb` → `true`
- `/study/western/rows/0/phase` → `"applying"`

請求內容

```json
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "local_transit_aspects",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "target": {
        "date": "2002-12-01",
        "time": "13:00:00",
        "offset": 8,
        "transit": "Sun",
        "natal": "Jupiter",
        "aspect": "conjunction",
        "orb": 6
      },
      "language": "en"
    }
  }
}
```

必要啟動參數

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[範例原始碼 6](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L6) · [重播檔 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_transit_aspects.jsonl)

### 15 · 出生時間相差四小時，哪些結果相同？

比對 09:37 和 13:37，四柱與紫微流月索引不同，第一步大運和所選相位相同。每一項都有獨立的比對結果。

[`local_timing_report`](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/#local_timing_report)

試算一例

```sh
node check.mjs local_timing_report
```

預期欄位 · `result.structuredContent`

- `/study/equal/pillars` → `false`
- `/study/equal/firstCycle` → `true`
- `/study/equal/monthlyIndex` → `false`
- `/study/equal/aspect` → `true`

請求內容

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "local_timing_report",
    "arguments": {
      "left": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "right": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "13:37"
      },
      "target": {
        "date": "2002-12-01",
        "time": "13:00:00",
        "offset": 8,
        "transit": "Sun",
        "natal": "Jupiter",
        "aspect": "conjunction",
        "orb": 6
      },
      "language": "zh-CN"
    }
  }
}
```

必要啟動參數

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[範例原始碼 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L7) · [重播檔 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_timing_report.jsonl)

### 16 · 哪些地支關係必須同時用到大運和流年？

6 個地支位置共查出 9 筆關係，其中 1 筆同時用到大運和流年，索引為 5。即使地支相同，仍須依位置分別計算。

[`local_branch_interactions`](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/#local_branch_interactions)

試算一例

```sh
node check.mjs local_branch_interactions
```

預期欄位 · `result.structuredContent`

- 數量 `/study/branchStudy/supplied` → `6`
- 數量 `/study/branchStudy/interactions` → `9`
- 數量 `/study/branchStudy/indices/joint` → `1`
- `/study/branchStudy/indices/joint/0` → `5`

請求內容

```json
{
  "jsonrpc": "2.0",
  "id": 9,
  "method": "tools/call",
  "params": {
    "name": "local_branch_interactions",
    "arguments": {
      "branches": {
        "yearBranch": "亥",
        "monthBranch": "午",
        "dayBranch": "丑",
        "hourBranch": "未",
        "dayunBranch": "未",
        "annualBranch": "午"
      },
      "language": "zh-CN"
    }
  }
}
```

必要啟動參數

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[範例原始碼 10](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L10) · [重播檔 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_branch_interactions.jsonl)

### 17 · 同一分鐘出生，起運時間也會不同嗎？

09:37 這一分鐘的 60 秒，四柱都一樣，卻算出 60 個不同的起運時刻。只知道分鐘，無法選定其中一個。

[`local_bazi_seconds`](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/#local_bazi_seconds)

試算一例

```sh
node check.mjs local_bazi_seconds
```

預期欄位 · `result.structuredContent`

- `/study/precision/counts/seconds` → `60`
- `/study/precision/counts/calculated` → `60`
- `/study/precision/counts/distinctPillars` → `1`
- `/study/precision/counts/distinctOnsets` → `60`

請求內容

```json
{
  "jsonrpc": "2.0",
  "id": 14,
  "method": "tools/call",
  "params": {
    "name": "local_bazi_seconds",
    "arguments": {
      "birth": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "language": "zh-CN",
      "includeClocks": true
    }
  }
}
```

必要啟動參數

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[範例原始碼 15](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L15) · [重播檔 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_bazi_seconds.jsonl)

## 時辰不詳

### 18 · 只知道出生在 15:00 至 15:09，哪一題的問法不變？

回顧提示在 15:03 和 15:06 各改變一次。最後一題只有一種問法，背後卻有 10 組不同的依據。不能靠持續時間或重複次數推斷出生時辰。

[`local_birth_time_report`](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/#local_birth_time_report)

試算一例

```sh
node check.mjs local_birth_time_report
```

預期欄位 · `result.structuredContent`

- `/coverage/calculated` → `10`
- `/prompts/1/id` → `"finding"`
- `/prompts/1/distinct` → `3`
- `/prompts/4/id` → `"check2"`
- `/prompts/4/distinct` → `1`
- `/prompts/4/bases` → `10`

請求內容

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_birth_time_report",
    "arguments": {
      "input": {
        "date": "2024-04-04",
        "offset": 8,
        "latitude": 30.25,
        "longitude": 120,
        "gender": "female",
        "solar": true,
        "midnight": false,
        "from": "15:00",
        "to": "15:09"
      },
      "topic": "work",
      "language": "zh-CN",
      "line": "finding"
    }
  }
}
```

必要啟動參數

```sh
node fatepal.mjs --allow-local-inputs --allow-birth-time-report
```

[範例原始碼 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-birth-time-report.jsonl#L4) · [重播檔 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_birth_time_report.jsonl)

## 如何引用

引用時請註明工具名稱、該版本的範例行號與結果欄位。比對命盤時也要寫明時區和換日方式。離線版為 1.0.0，服務回傳的 1.5.0 是共用程式版本。

[來源與授權](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/local-tools/NOTICE.md) · [驗算方式](https://github.com/PRCrecluse/fatepal/tree/local-guide-v1.0.0/web/local-tools) · [工具指南 · JSON](https://prcrecluse.github.io/fatepal/local-tools/answers.json) · [重播檔 · 18](https://prcrecluse.github.io/fatepal/local-tools/requests.jsonl) · [開發者指南](https://fatepal.ai/zh-tw/developers) · [資料集](https://prcrecluse.github.io/fatepal/zh-tw/datasets/) · [MCP 2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle) · [stdio](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports) · [tools/call](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)

## 語言

[English](https://prcrecluse.github.io/fatepal/local-tools/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/local-tools/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/local-tools/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/local-tools/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/local-tools/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/local-tools/index.md) · [Português do Brasil](https://prcrecluse.github.io/fatepal/pt-br/local-tools/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/local-tools/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/local-tools/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/local-tools/index.md)
