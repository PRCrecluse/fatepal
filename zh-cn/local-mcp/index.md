# FatePal 本机 MCP 工具，核对八字、紫微斗数与西洋占星

用 7 个本机工具复算 15 个合成案例。核对夏令时回拨、八字起运、紫微命宫和西占相位，细查解读引用的原始字段。

本页只用合成数据，无需填写出生信息。

[下载 Node.js 版](https://github.com/PRCrecluse/fatepal/releases/download/local-mcp-v1.5.0/FatePal-Local-MCP-1.5.0.zip)

- [参数说明](https://github.com/PRCrecluse/fatepal/blob/local-mcp-v1.5.0/docs/local-mcp.md)
- [工具参数定义](https://prcrecluse.github.io/fatepal/local-mcp/tools.json)
- [全部请求](https://prcrecluse.github.io/fatepal/local-mcp/requests.jsonl)
- [只查公开案例的 12 项工具](https://prcrecluse.github.io/fatepal/zh-cn/mcp/)
- [六个紫微格局在当前设定下为何无法成立](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-rules/)
- [来源和授权](https://github.com/PRCrecluse/fatepal/blob/local-mcp-v1.5.0/NOTICE.md)

## 在本机复算一次

解压后在该文件夹打开终端。使用 Node.js 20 或更高版本。独立程序已包含依赖，无需 API 密钥。

复算全部示例时使用压缩包里的 requests.jsonl。18 行输入会得到 17 行响应，包含握手和工具列表。

~~~sh
node fatepal-local.mjs --allow-local-inputs < requests.jsonl
~~~

另建名为 fatepal-local 的 stdio 服务。命令为 node，两个参数依次是 fatepal-local.mjs 的绝对路径和 --allow-local-inputs。不要填入命令中的输入重定向。缺少该开关时，程序会在读取请求前退出。

本机程序通过标准输入输出在内存中运算。客户端或模型仍可能记录或转发敏感数据，包括推算出的时间。请先用合成示例，不要填姓名、地址或个人经历。

1995 年 6 月的示例使用东经 120°、北纬 30°、UTC+08:00 的民用时间，23 时换日。纽约示例使用民用时间，午夜换日。若省略两个开关，默认使用真太阳时和午夜换日。

仅填数字时差无法核对当地时区。同时填写 timeZone 和 offset 才会检查该分钟。把解析结果中的 tzdb 填入 requiredTzdb，版本不同时会停止。不同环境即使标签一样，历史资料的覆盖也可能不同。

示例展示软件规则和传统解读方法，不能据此预测个人结果。英文笔记独立撰写，所引字段可能与中文原文不同。

## 同一个 01:30 为什么对应两个 UTC 时刻？

[请求 4](https://prcrecluse.github.io/fatepal/zh-cn/local-mcp/#fold) · `local_resolve_time`

2021 年 11 月 7 日，纽约时钟回拨，凌晨 1 点这一小时走了两遍。只凭 01:30 无法选定偏移。没有其他记录佐证时，保留两种可能。下面的排盘取第一次作为示范。

- 当地时间 · 01:30
- UTC−04:00 · 05:30Z
- UTC−05:00 · 06:30Z

### 响应节选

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

### 复跑这三行

含初始化、就绪通知和一次调用。就绪通知不返回内容，共有两条响应。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"local_resolve_time","arguments":{"local":"2021-11-07T01:30","timeZone":"America/New_York"}}}
~~~

## 春季的 02:30 去哪了？

[请求 5](https://prcrecluse.github.io/fatepal/zh-cn/local-mcp/#gap) · `local_resolve_time`

2024 年 3 月 10 日，纽约时钟从 01:59 跳到 03:00。02:30 没有对应时刻。请停下来查原始记录。借用前后一小时的时差，会排出另一个时刻的盘。

- 跳时前 · 01:59
- 不存在 · 02:30
- 下一分钟 · 03:00

### 响应节选

~~~json
{
  "status": "gap",
  "candidates": []
}
~~~

### 复跑这三行

含初始化、就绪通知和一次调用。就绪通知不返回内容，共有两条响应。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":5,"method":"tools/call","params":{"name":"local_resolve_time","arguments":{"local":"2024-03-10T02:30","timeZone":"America/New_York"}}}
~~~

## 起运时间算不出来，排盘还能看吗？

[请求 6](https://prcrecluse.github.io/fatepal/zh-cn/local-mcp/#chart) · `local_chart`

可以。取 UTC−04:00，命宫在戌，主星为武曲，上升星座是处女座。原盘月柱取戊戌，同一瞬间按 UTC+08:00 节气表核对为己亥。两套月柱分开看，起运日期留空。

- 八字 · 辛丑 戊戌 己未 乙丑
- 命宫 · 戌 · 武曲
- 上升点 · 152.4349°

### 响应节选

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

### 复跑这三行

含初始化、就绪通知和一次调用。就绪通知不返回内容，共有两条响应。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":6,"method":"tools/call","params":{"name":"local_chart","arguments":{"input":{"date":"2021-11-07","time":"01:30","gender":"female","longitude":-74.006,"latitude":40.7128,"offset":-4,"solar":false,"midnight":true,"timeZone":"America/New_York"},"includeClocks":true,"includeCycle":true}}}
~~~

## 首运从哪一天开始？

[请求 14](https://prcrecluse.github.io/fatepal/zh-cn/local-mcp/#cycle) · `local_chart`

输入 1995 年 6 月 15 日 09:37，按示例设定顺行，首运癸未，2002 年 12 月 17 日 09:37 起运。只有开启 includeCycle 才返回这些细节。起运时刻可能透露原始分钟。

- 方向 · forward
- 首运 · 癸未
- 起运时间 · 2002-12-17 09:37:00

### 响应节选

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

### 复跑这三行

含初始化、就绪通知和一次调用。就绪通知不返回内容，共有两条响应。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":14,"method":"tools/call","params":{"name":"local_chart","arguments":{"input":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"includeCycle":true}}}
~~~

## 文字没变，引用的十神也没变吗？

[请求 13](https://prcrecluse.github.io/fatepal/zh-cn/local-mcp/#comparison) · `local_compare_chapter`

把 09:37 改为 13:37，英文八字笔记第 4 章的文字不变，引用的时干十神却从偏印变成比肩。这里只比较两个时刻的英文内容。

- 输入一 · 09:37 · 偏印
- 输入二 · 13:37 · 比肩
- 变化类型 · evidence-only

### 响应节选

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

### 复跑这三行

含初始化、就绪通知和一次调用。就绪通知不返回内容，共有两条响应。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":13,"method":"tools/call","params":{"name":"local_compare_chapter","arguments":{"left":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"right":{"date":"1995-06-15","time":"13:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"system":"bazi","chapter":4,"language":"en"}}}
~~~

## 09:37 为什么没有选中日时关系？

[请求 10](https://prcrecluse.github.io/fatepal/zh-cn/local-mcp/#no-link) · `local_relationship`

日支为丑，时支为巳。这一条规则没有选中两个位置之间的直接关系。它只看这张盘的日支和时支，不能据此推断他人的情况。

- 当地时间 · 09:37
- 选文规则 · day-hour-no-link
- 选中关系数 · 0

### 响应节选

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

### 复跑这三行

含初始化、就绪通知和一次调用。就绪通知不返回内容，共有两条响应。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":10,"method":"tools/call","params":{"name":"local_relationship","arguments":{"input":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false}}}}
~~~

## 13:37 的解读依据是哪两个地支？

[请求 11](https://prcrecluse.github.io/fatepal/zh-cn/local-mcp/#clash) · `local_relationship`

时支变成未，日支仍是丑。命中记录同时标明「日」和「时」，可在完整关系依据中核对。地支相冲是传统分类，不能用来断定现实关系。

- 当地时间 · 13:37
- 选文规则 · day-hour-clash
- 选中关系数 · 1

### 响应节选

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

### 复跑这三行

含初始化、就绪通知和一次调用。就绪通知不返回内容，共有两条响应。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":11,"method":"tools/call","params":{"name":"local_relationship","arguments":{"input":{"date":"1995-06-15","time":"13:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false}}}}
~~~

## 不知道出生时辰，能留空吗？

[请求 12](https://prcrecluse.github.io/fatepal/zh-cn/local-mcp/#unknown) · `local_relationship`

这项工具允许只传日期和排运规则使用的 gender 字段。依赖时辰的部分留空。缺少时辰与已知时辰但未命中关系是两种结果。

- 时辰 · —
- 选文规则 · hour-unknown
- 选中关系数 · 0

### 响应节选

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

### 复跑这三行

含初始化、就绪通知和一次调用。就绪通知不返回内容，共有两条响应。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":12,"method":"tools/call","params":{"name":"local_relationship","arguments":{"input":{"date":"1995-06-15","gender":"female"}}}}
~~~

## 建禄格的结论能查到哪一步？

[请求 16](https://prcrecluse.github.io/fatepal/zh-cn/local-mcp/#lu) · `local_rule`

规则先按月令取建禄，再从年、月、时干查到正官。原始依据指向整组四柱，没有为两项条件分别标注字段。转述时须保留这个限制。

- 格局 · 建祿格
- 依据 · 正官
- 状态 · match

### 响应节选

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

### 复跑这三行

含初始化、就绪通知和一次调用。就绪通知不返回内容，共有两条响应。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":16,"method":"tools/call","params":{"name":"local_rule","arguments":{"input":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"system":"bazi","rule":"lu"}}}
~~~

## 不提供出生信息，能查章节和格局吗？

[请求 3](https://prcrecluse.github.io/fatepal/zh-cn/local-mcp/#catalog) · `local_catalog`

只传 ziwei 就能取得 13 章目录和 83 个格局编号。章节从 1 开始，第 1 章是 life。此请求只列可选项，不为调用者排盘。

- 体系 · ziwei
- 章节 · 13
- 格局 · 83

### 响应节选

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

### 复跑这三行

含初始化、就绪通知和一次调用。就绪通知不返回内容，共有两条响应。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"local_catalog","arguments":{"system":"ziwei"}}}
~~~

## 命宫和对宫各有哪些主星？

[请求 7](https://prcrecluse.github.io/fatepal/zh-cn/local-mcp/#life) · `local_chapter`

命宫在丑，太阳、太阴同坐。对面的迁移宫在未，没有主星。中文原文和英文笔记都提到这两颗主星，沿宫位编号可以核对两边各自的星曜列表。

- 命宫 · 丑
- 主星 · 太陽 · 太陰
- 对宫及主星 · 未 · []

### 响应节选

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

### 复跑这三行

含初始化、就绪通知和一次调用。就绪通知不返回内容，共有两条响应。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":7,"method":"tools/call","params":{"name":"local_chapter","arguments":{"input":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"system":"ziwei","chapter":1,"language":"both"}}}
~~~

## 怎样核对「日月同临」的两项条件？

[请求 17](https://prcrecluse.github.io/fatepal/zh-cn/local-mcp/#lights) · `local_rule`

格局规则在命宫分别查太阳和太阴。两项条件共用同一条宫名记录，主星则分别取列表中的两项。格局编号与章节选文的规则编号各有用途。

- 主星一 · 太陽
- 主星二 · 太陰
- 状态 · matched

### 响应节选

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

### 复跑这三行

含初始化、就绪通知和一次调用。就绪通知不返回内容，共有两条响应。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":17,"method":"tools/call","params":{"name":"local_rule","arguments":{"input":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"system":"ziwei","rule":"lights-together"}}}
~~~

## 「水上驾星」为什么仍待定？

[请求 9](https://prcrecluse.github.io/fatepal/zh-cn/local-mcp/#pending) · `local_rule`

这条规则还依赖逐年记录，单凭这张盘无法确认。应保留 needs-input 和空的依据列表。不要为了补齐样例而推测或索取个人经历。

- 格局 · water-stars
- 状态 · needs-input
- 依据字段 · 0

### 响应节选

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

### 复跑这三行

含初始化、就绪通知和一次调用。就绪通知不返回内容，共有两条响应。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":9,"method":"tools/call","params":{"name":"local_rule","arguments":{"input":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"system":"ziwei","rule":"water-stars"}}}
~~~

## 最接近大三角的三颗星差多少？

[请求 8](https://prcrecluse.github.io/fatepal/zh-cn/local-mcp/#trine) · `local_rule`

月亮、金星、火星这组三条边与 120° 的差距都超过容许的 6°。最接近的月亮与火星仍差 10.67°。可以根据这组最接近的候选核对未命中的原因。

- 月亮 · 金星 · 134.79°
- 月亮 · 火星 · 130.67°
- 金星 · 火星 · 94.54°

### 响应节选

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

### 复跑这三行

含初始化、就绪通知和一次调用。就绪通知不返回内容，共有两条响应。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":8,"method":"tools/call","params":{"name":"local_rule","arguments":{"input":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"system":"western","rule":"grand-trine"}}}
~~~

## 第一组 T 三角的顶点是哪颗行星？

[请求 15](https://prcrecluse.github.io/fatepal/zh-cn/local-mcp/#square) · `local_rule`

是火星。水星与木星接近对分，两者与火星的夹角都在 90° 的容许范围内。工具共找到两组，以下角度仅对应第一组。

- 水星 · 火星 · 89.88°
- 水星 · 木星 · 178.83°
- 火星 · 木星 · 88.94°

### 响应节选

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

### 复跑这三行

含初始化、就绪通知和一次调用。就绪通知不返回内容，共有两条响应。

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":15,"method":"tools/call","params":{"name":"local_rule","arguments":{"input":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"system":"western","rule":"t-square"}}}
~~~
