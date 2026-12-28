# FatePal 本機 MCP 工具，核對八字、紫微斗數與西洋占星

用 7 項本機工具重算 15 個模擬案例。核對日光節約時間結束時的重複時刻、八字起運、紫微命宮和西洋占星相位，逐一查閱解讀所引用的欄位。

本頁只用模擬資料，無須填寫出生資訊。

[下載 Node.js 版](https://github.com/PRCrecluse/fatepal/releases/download/local-mcp-v1.5.0/FatePal-Local-MCP-1.5.0.zip)

- [參數說明](https://github.com/PRCrecluse/fatepal/blob/local-mcp-v1.5.0/docs/local-mcp.md)
- [工具參數定義](https://prcrecluse.github.io/fatepal/local-mcp/tools.json)
- [完整請求](https://prcrecluse.github.io/fatepal/local-mcp/requests.jsonl)
- [僅查閱公開案例的 12 項工具](https://prcrecluse.github.io/fatepal/zh-tw/mcp/)
- [六種紫微格局在此設定下為何無法成立](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-rules/)
- [來源與授權](https://github.com/PRCrecluse/fatepal/blob/local-mcp-v1.5.0/NOTICE.md)

## 在本機重算一次

解壓縮後，在該資料夾開啟終端機。使用 Node.js 20 或更新版本。獨立程式已包含相依套件，無須 API 金鑰。

要重跑全部範例，請用壓縮檔中的 requests.jsonl。18 行輸入會收到 17 行回應，包含交握與工具清單。

~~~sh
node fatepal-local.mjs --allow-local-inputs < requests.jsonl
~~~

另設名為 fatepal-local 的 stdio 服務。指令為 node，兩個參數依序是 fatepal-local.mjs 的絕對路徑及 --allow-local-inputs。請省略指令中的輸入重新導向。若未啟用此選項，程式會在讀取請求前結束。

本機程式透過標準輸入輸出在記憶體中運算。用戶端或模型仍可能儲存或轉送敏感資料，包括推算的時間。請先用模擬範例，勿填姓名、地址或個人經歷。

1995 年 6 月的範例採東經 120°、北緯 30°、UTC+08:00 的民用時間，23 時換日。紐約範例採民用時間，午夜換日。若省略兩個選項，預設採真太陽時與午夜換日。

只填數字時差無法核對當地時區。請同時填寫 timeZone 和 offset 以檢查該分鐘。將解析結果的 tzdb 填入 requiredTzdb，版本不同時就會停止。即使版本標籤相同，歷史資料涵蓋範圍仍可能有別。

範例展示軟體規則與傳統解讀方式，無法據此預測個人結果。英文筆記另行撰寫，引用的欄位可能與中文原文不同。

## 同一個 01:30 為什麼對應兩個 UTC 時刻？

[請求 4](https://prcrecluse.github.io/fatepal/zh-tw/local-mcp/#fold) · `local_resolve_time`

2021 年 11 月 7 日，紐約時鐘撥慢，凌晨 1 點這個小時走了兩遍。只憑 01:30 無法判定時差。若無其他紀錄佐證，請保留兩種可能。下方排盤以第一次為例。

- 當地時間 · 01:30
- UTC−04:00 · 05:30Z
- UTC−05:00 · 06:30Z

### 回應節錄

~~~json
{
  "status": "fold",
  "candidates": [
    {
      "utc": "2021-11-07T05:30:00Z",
      "offset": "-04:00",
      "offsetSeconds": -14400,
      "chartOffset": -4
    },
    {
      "utc": "2021-11-07T06:30:00Z",
      "offset": "-05:00",
      "offsetSeconds": -18000,
      "chartOffset": -5
    }
  ]
}
~~~

### 重跑這三行

含初始化、就緒通知及一次工具呼叫。就緒通知不會回傳內容，共有兩筆回應。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"local_resolve_time","arguments":{"local":"2021-11-07T01:30","timeZone":"America/New_York"}}}
~~~

## 春天的 02:30 到哪裡去了？

[請求 5](https://prcrecluse.github.io/fatepal/zh-tw/local-mcp/#gap) · `local_resolve_time`

2024 年 3 月 10 日，紐約時鐘從 01:59 跳到 03:00。02:30 沒有對應時刻。請先停下來查原始紀錄。若套用前後一小時的時差，就會排到另一個時刻。

- 跳時前 · 01:59
- 不存在 · 02:30
- 下一分鐘 · 03:00

### 回應節錄

~~~json
{
  "status": "gap",
  "candidates": []
}
~~~

### 重跑這三行

含初始化、就緒通知及一次工具呼叫。就緒通知不會回傳內容，共有兩筆回應。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":5,"method":"tools/call","params":{"name":"local_resolve_time","arguments":{"local":"2024-03-10T02:30","timeZone":"America/New_York"}}}
~~~

## 起運時間無法確定，還能看命盤嗎？

[請求 6](https://prcrecluse.github.io/fatepal/zh-tw/local-mcp/#chart) · `local_chart`

可以。採 UTC−04:00，命宮在戌，主星是武曲，上升星座為處女座。原盤月柱取戊戌，同一瞬間依 UTC+08:00 節氣表核對為己亥。兩套月柱分開看，起運日期留白。

- 八字 · 辛丑 戊戌 己未 乙丑
- 命宮 · 戌 · 武曲
- 上升點 · 152.4349°

### 回應節錄

~~~json
{
  "summary": {
    "pillars": "辛丑 戊戌 己未 乙丑",
    "lifeBranch": "戌",
    "lifeStars": "武曲",
    "ascendantSign": "Virgo",
    "ascendant": 152.4349
  },
  "timing": {
    "chartTerms": {
      "year": "辛丑",
      "month": "戊戌"
    },
    "atInstant": {
      "year": "辛丑",
      "month": "己亥"
    }
  },
  "cycle": {
    "version": "DAYUN_SECOND_V2",
    "status": "UNAVAILABLE",
    "reason": "PILLAR_TERM_BOUNDARY_MISMATCH",
    "fallbackVersion": "LEGACY_SHICHEN_V1",
    "direction": null,
    "startDate": null,
    "firstCycle": null,
    "fields": [
      {
        "pointer": "/daYun/timing/status",
        "value": "UNAVAILABLE"
      },
      {
        "pointer": "/daYun/timing/version",
        "value": "DAYUN_SECOND_V2"
      },
      {
        "pointer": "/daYun/timing/reason",
        "value": "PILLAR_TERM_BOUNDARY_MISMATCH"
      },
      {
        "pointer": "/daYun/timing/fallbackVersion",
        "value": "LEGACY_SHICHEN_V1"
      }
    ]
  }
}
~~~

### 重跑這三行

含初始化、就緒通知及一次工具呼叫。就緒通知不會回傳內容，共有兩筆回應。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":6,"method":"tools/call","params":{"name":"local_chart","arguments":{"input":{"date":"2021-11-07","time":"01:30","gender":"female","longitude":-74.006,"latitude":40.7128,"offset":-4,"solar":false,"midnight":true,"timeZone":"America/New_York"},"includeClocks":true,"includeCycle":true}}}
~~~

## 第一步大運從哪天開始？

[請求 14](https://prcrecluse.github.io/fatepal/zh-tw/local-mcp/#cycle) · `local_chart`

輸入 1995 年 6 月 15 日 09:37，依範例設定順行，第一步大運是癸未，於 2002 年 12 月 17 日 09:37 起運。開啟 includeCycle 才會傳回細節。起運時刻可能透露原始分鐘。

- 方向 · forward
- 首運 · 癸未
- 起運時間 · 2002-12-17 09:37:00

### 回應節錄

~~~json
{
  "cycle": {
    "version": "DAYUN_SECOND_V2",
    "status": "CALCULATED",
    "reason": null,
    "fallbackVersion": null,
    "direction": "forward",
    "startDate": "2002-12-17 09:37:00",
    "firstCycle": "癸未",
    "fields": [
      {
        "pointer": "/daYun/timing/status",
        "value": "CALCULATED"
      },
      {
        "pointer": "/daYun/timing/version",
        "value": "DAYUN_SECOND_V2"
      },
      {
        "pointer": "/daYun/isForward",
        "value": true
      },
      {
        "pointer": "/daYun/startDate",
        "value": "2002-12-17 09:37:00"
      },
      {
        "pointer": "/daYun/cycles/0/ganZhi",
        "value": "癸未"
      }
    ]
  }
}
~~~

### 重跑這三行

含初始化、就緒通知及一次工具呼叫。就緒通知不會回傳內容，共有兩筆回應。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":14,"method":"tools/call","params":{"name":"local_chart","arguments":{"input":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"includeCycle":true}}}
~~~

## 文字相同，引用的十神也相同嗎？

[請求 13](https://prcrecluse.github.io/fatepal/zh-tw/local-mcp/#comparison) · `local_compare_chapter`

只把 09:37 改為 13:37，英文八字筆記第 4 章用字相同，引用的時干十神卻從偏印變成比肩。這裡只比對兩個時刻的英文內容。

- 輸入一 · 09:37 · 偏印
- 輸入二 · 13:37 · 比肩
- 變動項目 · evidence-only

### 回應節錄

~~~json
{
  "changedInputs": [
    "time"
  ],
  "readings": {
    "en": {
      "kind": "evidence-only",
      "changed": {
        "reading": false,
        "evidence": true,
        "paths": true,
        "values": true
      },
      "added": [
        "/interactions/2"
      ],
      "removed": [
        "/interactions/1"
      ],
      "modified": [
        "/pillars/hour/stemTenGod"
      ]
    }
  },
  "fields": {
    "/pillars/hour/stemTenGod": {
      "left": "偏印",
      "right": "比肩"
    }
  }
}
~~~

### 重跑這三行

含初始化、就緒通知及一次工具呼叫。就緒通知不會回傳內容，共有兩筆回應。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":13,"method":"tools/call","params":{"name":"local_compare_chapter","arguments":{"left":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"right":{"date":"1995-06-15","time":"13:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"system":"bazi","chapter":4,"language":"en"}}}
~~~

## 09:37 為何沒有選到日時關係？

[請求 10](https://prcrecluse.github.io/fatepal/zh-tw/local-mcp/#no-link) · `local_relationship`

日支是丑，時支是巳。這條規則沒有選到這兩個位置之間的直接關係。此處只看同一張命盤的日支與時支，無法推論他人的情況。

- 當地時間 · 09:37
- 選文規則 · day-hour-no-link
- 符合筆數 · 0

### 回應節錄

~~~json
{
  "status": "available",
  "rule": {
    "topic": "relationship",
    "language": "zh-Hant",
    "status": "available",
    "rulesVersion": "1.0.0",
    "ruleId": "day-hour-no-link",
    "title": "先從對方真的說過的需要談起",
    "body": "這張盤的日支和時支之間沒有列出直接地支關係。若想知道對方在意的是什麼，可以回到最近一次見面，問他當時最希望你怎麼回應。",
    "practice": "請對方舉一個具體時刻。記下他希望你做的那件小事，下一次碰到相似情況再試。",
    "evidence": [
      {
        "ref": "/pillars/day/branch",
        "value": "丑",
        "label": "日支丑"
      },
      {
        "ref": "/pillars/hour/branch",
        "value": "巳",
        "label": "時支巳"
      }
    ],
    "otherRelations": []
  },
  "selected": [],
  "root": "relationshipReading(input).basis"
}
~~~

### 重跑這三行

含初始化、就緒通知及一次工具呼叫。就緒通知不會回傳內容，共有兩筆回應。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":10,"method":"tools/call","params":{"name":"local_relationship","arguments":{"input":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false}}}}
~~~

## 13:37 的解讀依據是哪兩個地支？

[請求 11](https://prcrecluse.github.io/fatepal/zh-tw/local-mcp/#clash) · `local_relationship`

時支變為未，日支仍是丑。符合的紀錄同時標出「日」和「時」，可回到完整依據查閱。地支相沖是傳統分類，無法據此判斷實際的人際關係。

- 當地時間 · 13:37
- 選文規則 · day-hour-clash
- 符合筆數 · 1

### 回應節錄

~~~json
{
  "status": "available",
  "rule": {
    "topic": "relationship",
    "language": "zh-Hant",
    "status": "available",
    "rulesVersion": "1.0.0",
    "ruleId": "day-hour-clash",
    "title": "把最早那個約定問清楚",
    "body": "如果兩個人常為見面吵架，先回想答應赴約的那一刻。一個人想把整晚留給彼此，另一個人以為吃完還能去辦事。兩邊都守約，也可能等不到自己期待的那個晚上。",
    "practice": "下次先各說一件最想一起做的事，以及幾點需要離開，再決定怎麼約。",
    "evidence": [
      {
        "ref": "/pillars/day/branch",
        "value": "丑",
        "label": "日支丑"
      },
      {
        "ref": "/pillars/hour/branch",
        "value": "未",
        "label": "時支未"
      },
      {
        "ref": "/interactions/0/id",
        "value": "CLASH:day:丑|hour:未",
        "label": "日支丑、時支未相沖"
      }
    ],
    "otherRelations": []
  },
  "selected": [
    {
      "pointer": "/interactions/0/id",
      "id": "CLASH:day:丑|hour:未",
      "roles": [
        "day 丑",
        "hour 未"
      ],
      "label": "Clash (丑未相冲)"
    }
  ],
  "root": "relationshipReading(input).basis"
}
~~~

### 重跑這三行

含初始化、就緒通知及一次工具呼叫。就緒通知不會回傳內容，共有兩筆回應。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":11,"method":"tools/call","params":{"name":"local_relationship","arguments":{"input":{"date":"1995-06-15","time":"13:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false}}}}
~~~

## 不知道出生時辰，能留白嗎？

[請求 12](https://prcrecluse.github.io/fatepal/zh-tw/local-mcp/#unknown) · `local_relationship`

此工具允許只提供日期和排運規則使用的 gender 欄位。需要時辰的部分先留白。時辰不詳和時辰已知但未符合關係，是兩種不同的結果。

- 時辰 · —
- 選文規則 · hour-unknown
- 符合筆數 · 0

### 回應節錄

~~~json
{
  "status": "unknown-hour",
  "rule": {
    "topic": "relationship",
    "language": "zh-Hant",
    "status": "unknown-hour",
    "rulesVersion": "1.0.0",
    "ruleId": "hour-unknown",
    "title": "保留時柱，等出生時刻確認再讀",
    "body": "目前只有年、月、日三柱。這一章用日支和時支的關係選擇生活情境，時柱留白時，這段判讀也先留白。",
    "practice": "若有出生時間紀錄，可補上原始鐘點與時區後重新排盤。",
    "evidence": [
      {
        "ref": "/pillars/day/branch",
        "value": "丑",
        "label": "日支丑"
      },
      {
        "ref": "/pillars/hour",
        "value": null,
        "label": "時柱未提供"
      }
    ],
    "otherRelations": []
  },
  "selected": [],
  "root": "relationshipReading(input).basis"
}
~~~

### 重跑這三行

含初始化、就緒通知及一次工具呼叫。就緒通知不會回傳內容，共有兩筆回應。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":12,"method":"tools/call","params":{"name":"local_relationship","arguments":{"input":{"date":"1995-06-15","gender":"female"}}}}
~~~

## 建祿格的判定能查到哪一步？

[請求 16](https://prcrecluse.github.io/fatepal/zh-tw/local-mcp/#lu) · `local_rule`

規則先依月令取建祿，再從年、月、時干查到正官。原始依據指向整組四柱，兩項條件沒有各自的欄位路徑。轉述時請保留這項限制。

- 格局 · 建祿格
- 依據 · 正官
- 狀態 · match

### 回應節錄

~~~json
{
  "result": {
    "id": "lu",
    "status": "match",
    "checks": [
      {
        "label": "取月令為建祿格",
        "ok": true
      },
      {
        "label": "年、月、時干取官殺或食傷或財，見正官",
        "ok": true
      }
    ]
  },
  "evidence": {
    "basis": "input",
    "fields": [
      {
        "pointer": "/fourPillars",
        "value": "乙亥 壬午 丁丑 乙巳"
      }
    ]
  }
}
~~~

### 重跑這三行

含初始化、就緒通知及一次工具呼叫。就緒通知不會回傳內容，共有兩筆回應。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":16,"method":"tools/call","params":{"name":"local_rule","arguments":{"input":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"system":"bazi","rule":"lu"}}}
~~~

## 不提供出生資訊，也能查章節與格局嗎？

[請求 3](https://prcrecluse.github.io/fatepal/zh-tw/local-mcp/#catalog) · `local_catalog`

只需傳入 ziwei，就能取得 13 章目錄及 83 個格局編號。章節從 1 開始，第 1 章是 life。這筆請求只列出選項，無須為使用者排盤。

- 系統 · ziwei
- 章節 · 13
- 格局 · 83

### 回應節錄

~~~json
{
  "system": "ziwei",
  "chapters": [
    {
      "number": 1,
      "id": "life"
    },
    {
      "number": 2,
      "id": "siblings"
    },
    {
      "number": 3,
      "id": "partnership"
    },
    {
      "number": 4,
      "id": "mentoring"
    },
    {
      "number": 5,
      "id": "resources"
    },
    {
      "number": 6,
      "id": "rhythm"
    },
    {
      "number": 7,
      "id": "away"
    },
    {
      "number": 8,
      "id": "allies"
    },
    {
      "number": 9,
      "id": "work"
    },
    {
      "number": 10,
      "id": "home"
    },
    {
      "number": 11,
      "id": "rest"
    },
    {
      "number": 12,
      "id": "elders"
    },
    {
      "number": 13,
      "id": "life-body"
    }
  ],
  "rules": [
    {
      "id": "lights-together",
      "name": "日月同臨",
      "en": "Sun and Moon together"
    },
    {
      "id": "water-stars",
      "name": "水上駕星",
      "en": "Stars on water"
    }
  ]
}
~~~

### 重跑這三行

含初始化、就緒通知及一次工具呼叫。就緒通知不會回傳內容，共有兩筆回應。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"local_catalog","arguments":{"system":"ziwei"}}}
~~~

## 命宮和對宮各有哪些主星？

[請求 7](https://prcrecluse.github.io/fatepal/zh-tw/local-mcp/#life) · `local_chapter`

命宮在丑，太陽、太陰同坐。對面的遷移宮在未，沒有主星。中文原文和英文筆記都提到這兩顆主星，可依宮位編號查閱兩宮的星曜清單。

- 命宮 · 丑
- 主星 · 太陽 · 太陰
- 對宮及主星 · 未 · []

### 回應節錄

~~~json
{
  "id": "life",
  "chapter": 1,
  "rule": "zw.life.seat.太陽+太陰.change",
  "readings": {
    "zh": {
      "title": "命宮｜你習慣怎麼開局",
      "parts": [
        {
          "name": "",
          "text": "新任務沒人分工時，你通常先做哪件事？丑位坐太陽、太陰。按太陽的取象，留意誰願意把自己的做法示範給別人看。本宮還見太陰化忌。先約大家決定第一步，之後聽聽誰原本有不同打算。"
        }
      ],
      "pointers": [
        "/palaces/11/name",
        "/palaces/11/branch",
        "/palaces/11/stars",
        "/palaces/11/opposite",
        "/palaces/5/name",
        "/palaces/5/stars",
        "/palaces/11/changes"
      ]
    },
    "en": {
      "title": "Life · How you begin",
      "parts": [
        {
          "name": "In this chart",
          "text": "The Life palace (命宮) is at 丑 with Tai Yang (太陽) and Tai Yin (太陰). Opposite it, the Travel palace at 未 has no principal stars. This palace also carries Tai Yin Hua Ji."
        },
        {
          "name": "How to read it",
          "text": "Start with the stars listed in Life. For this exercise, use making a contribution visible and making room for quiet work as themes. The two trines connect this palace to Career (巳) and Wealth (酉). Taken together, the palace, the opposite and the trines form a four-position comparison."
        },
        {
          "name": "A question to try",
          "text": "When you enter a new group, what do you do before offering a view? How does that change with people you already know?"
        }
      ],
      "pointers": [
        "/palaces/11",
        "/palaces/5",
        "/palaces/3",
        "/palaces/7"
      ]
    }
  },
  "fields": {
    "/palaces/11/name": "命宮",
    "/palaces/11/branch": "丑",
    "/palaces/11/stars": [
      "太陽",
      "太陰"
    ],
    "/palaces/11/opposite": 5,
    "/palaces/5/name": "遷移",
    "/palaces/5/stars": [],
    "/palaces/11/changes": [
      "太陰化忌"
    ],
    "/palaces/11": {
      "name": "命宮",
      "branch": "丑",
      "stars": [
        "太陽",
        "太陰"
      ],
      "changes": [
        "太陰化忌"
      ],
      "ages": [
        6,
        15
      ],
      "opposite": 5,
      "trines": [
        3,
        7
      ]
    },
    "/palaces/5": {
      "name": "遷移",
      "branch": "未",
      "stars": [],
      "changes": [],
      "ages": [
        66,
        75
      ],
      "opposite": 11,
      "trines": [
        9,
        1
      ]
    },
    "/palaces/3": {
      "name": "官祿",
      "branch": "巳",
      "stars": [
        "天梁"
      ],
      "changes": [
        "天梁化權"
      ],
      "ages": [
        46,
        55
      ],
      "opposite": 9,
      "trines": [
        7,
        11
      ]
    },
    "/palaces/7": {
      "name": "財帛",
      "branch": "酉",
      "stars": [],
      "changes": [],
      "ages": [
        86,
        95
      ],
      "opposite": 1,
      "trines": [
        11,
        3
      ]
    }
  }
}
~~~

### 重跑這三行

含初始化、就緒通知及一次工具呼叫。就緒通知不會回傳內容，共有兩筆回應。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":7,"method":"tools/call","params":{"name":"local_chapter","arguments":{"input":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"system":"ziwei","chapter":1,"language":"both"}}}
~~~

## 如何核對「日月同臨」的兩項條件？

[請求 17](https://prcrecluse.github.io/fatepal/zh-tw/local-mcp/#lights) · `local_rule`

格局規則在命宮分別查太陽和太陰。兩項條件引用同一筆宮名紀錄，主星則分別取自清單中的兩筆資料。格局編號與章節選文的規則編號各有用途。

- 主星一 · 太陽
- 主星二 · 太陰
- 狀態 · matched

### 回應節錄

~~~json
{
  "result": {
    "id": "lights-together",
    "status": "matched",
    "checks": {
      "label": "全部條件",
      "status": "matched",
      "children": [
        {
          "label": "命 會齊 太陽",
          "status": "matched",
          "refs": [
            "/palaces/11/name",
            "/palaces/11/majorStars/0/name"
          ]
        },
        {
          "label": "命 會齊 太陰",
          "status": "matched",
          "refs": [
            "/palaces/11/name",
            "/palaces/11/majorStars/1/name"
          ]
        }
      ]
    }
  },
  "evidence": {
    "basis": "references",
    "fields": [
      {
        "pointer": "/palaces/11/name",
        "value": "命宮"
      },
      {
        "pointer": "/palaces/11/majorStars/0/name",
        "value": "太陽"
      },
      {
        "pointer": "/palaces/11/majorStars/1/name",
        "value": "太陰"
      }
    ]
  }
}
~~~

### 重跑這三行

含初始化、就緒通知及一次工具呼叫。就緒通知不會回傳內容，共有兩筆回應。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":17,"method":"tools/call","params":{"name":"local_rule","arguments":{"input":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"system":"ziwei","rule":"lights-together"}}}
~~~

## 「水上駕星」為何仍待確認？

[請求 9](https://prcrecluse.github.io/fatepal/zh-tw/local-mcp/#pending) · `local_rule`

這條規則還需要逐年紀錄，單憑命盤無法確認。請保留 needs-input 及空白的依據清單。請勿為了補齊範例而臆測或索取個人經歷。

- 格局 · water-stars
- 狀態 · needs-input
- 依據欄位 · 0

### 回應節錄

~~~json
{
  "result": {
    "id": "water-stars",
    "status": "needs-input",
    "checks": {
      "label": "此條寫相鄰年度生活起落。本版接受本人提供的逐年評記，以至少三個連續年份交替為明確門檻。",
      "status": "needs-input",
      "refs": []
    }
  },
  "evidence": {
    "basis": "none",
    "fields": []
  }
}
~~~

### 重跑這三行

含初始化、就緒通知及一次工具呼叫。就緒通知不會回傳內容，共有兩筆回應。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":9,"method":"tools/call","params":{"name":"local_rule","arguments":{"input":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"system":"ziwei","rule":"water-stars"}}}
~~~

## 最接近大三角的三顆星差多少？

[請求 8](https://prcrecluse.github.io/fatepal/zh-tw/local-mcp/#trine) · `local_rule`

月亮、金星、火星這組的三個夾角與 120° 的差距都超過容許的 6°。最接近的月亮與火星仍相差 10.67°。可藉由最接近的候選組合核對未符合的原因。

- 月亮 · 金星 · 134.79°
- 月亮 · 火星 · 130.67°
- 金星 · 火星 · 94.54°

### 回應節錄

~~~json
{
  "result": {
    "id": "grand-trine",
    "status": "miss",
    "closest": {
      "bodies": [
        "Moon",
        "Venus",
        "Mars"
      ],
      "checks": [
        {
          "label": "Moon · Venus 120°",
          "status": "miss",
          "angle": 120,
          "separation": 134.7947434070589,
          "deviation": 14.794743407058888,
          "orb": 6,
          "refs": [
            "/positions/1/longitude",
            "/positions/3/longitude"
          ]
        },
        {
          "label": "Moon · Mars 120°",
          "status": "miss",
          "angle": 120,
          "separation": 130.66700778877782,
          "deviation": 10.667007788777823,
          "orb": 6,
          "refs": [
            "/positions/1/longitude",
            "/positions/4/longitude"
          ]
        },
        {
          "label": "Venus · Mars 120°",
          "status": "miss",
          "angle": 120,
          "separation": 94.53824880416329,
          "deviation": 25.46175119583671,
          "orb": 6,
          "refs": [
            "/positions/3/longitude",
            "/positions/4/longitude"
          ]
        }
      ]
    }
  },
  "evidence": {
    "basis": "references",
    "fields": [
      {
        "pointer": "/positions/1/longitude",
        "value": 290.54481521594425
      },
      {
        "pointer": "/positions/3/longitude",
        "value": 65.33955862300314
      },
      {
        "pointer": "/positions/4/longitude",
        "value": 159.87780742716643
      }
    ]
  }
}
~~~

### 重跑這三行

含初始化、就緒通知及一次工具呼叫。就緒通知不會回傳內容，共有兩筆回應。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":8,"method":"tools/call","params":{"name":"local_rule","arguments":{"input":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"system":"western","rule":"grand-trine"}}}
~~~

## 第一組 T 三角的頂點是哪顆行星？

[請求 15](https://prcrecluse.github.io/fatepal/zh-tw/local-mcp/#square) · `local_rule`

是火星。水星和木星接近對分，兩者與火星的夾角都落在 90° 的容許範圍內。工具共找到兩組，下方角度僅屬於第一組。

- 水星 · 火星 · 89.88°
- 水星 · 木星 · 178.83°
- 火星 · 木星 · 88.94°

### 回應節錄

~~~json
{
  "result": {
    "id": "t-square",
    "status": "matched",
    "instances": [
      {
        "bodies": [
          "Mercury",
          "Mars",
          "Jupiter"
        ],
        "checks": [
          {
            "label": "Mercury · Mars 90°",
            "status": "matched",
            "angle": 90,
            "separation": 89.88306908494167,
            "deviation": 0.11693091505833308,
            "orb": 6,
            "refs": [
              "/positions/2/longitude",
              "/positions/4/longitude"
            ]
          },
          {
            "label": "Mercury · Jupiter 180°",
            "status": "matched",
            "angle": 180,
            "separation": 178.82635230025414,
            "deviation": 1.1736476997458567,
            "orb": 6,
            "refs": [
              "/positions/2/longitude",
              "/positions/5/longitude"
            ]
          },
          {
            "label": "Mars · Jupiter 90°",
            "status": "matched",
            "angle": 90,
            "separation": 88.94328321531248,
            "deviation": 1.0567167846875236,
            "orb": 6,
            "refs": [
              "/positions/4/longitude",
              "/positions/5/longitude"
            ]
          }
        ]
      },
      {
        "bodies": [
          "Venus",
          "Mars",
          "Jupiter"
        ],
        "checks": [
          {
            "label": "Venus · Mars 90°",
            "status": "matched",
            "angle": 90,
            "separation": 94.53824880416329,
            "deviation": 4.538248804163288,
            "orb": 6,
            "refs": [
              "/positions/3/longitude",
              "/positions/4/longitude"
            ]
          },
          {
            "label": "Venus · Jupiter 180°",
            "status": "matched",
            "angle": 180,
            "separation": 176.51846798052424,
            "deviation": 3.4815320194757646,
            "orb": 6,
            "refs": [
              "/positions/3/longitude",
              "/positions/5/longitude"
            ]
          },
          {
            "label": "Mars · Jupiter 90°",
            "status": "matched",
            "angle": 90,
            "separation": 88.94328321531248,
            "deviation": 1.0567167846875236,
            "orb": 6,
            "refs": [
              "/positions/4/longitude",
              "/positions/5/longitude"
            ]
          }
        ]
      }
    ]
  },
  "evidence": {
    "basis": "references",
    "fields": [
      {
        "pointer": "/positions/2/longitude",
        "value": 69.99473834222476
      },
      {
        "pointer": "/positions/4/longitude",
        "value": 159.87780742716643
      },
      {
        "pointer": "/positions/5/longitude",
        "value": 248.8210906424789
      },
      {
        "pointer": "/positions/3/longitude",
        "value": 65.33955862300314
      }
    ]
  }
}
~~~

### 重跑這三行

含初始化、就緒通知及一次工具呼叫。就緒通知不會回傳內容，共有兩筆回應。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":15,"method":"tools/call","params":{"name":"local_rule","arguments":{"input":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"system":"western","rule":"t-square"}}}
~~~
