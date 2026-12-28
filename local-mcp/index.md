# FatePal Local MCP for BaZi, Zi Wei Dou Shu and Western astrology

Replay 15 synthetic requests with seven optional Node.js tools. Check local time, chart rules and the evidence behind a reading, including a missing hour and a repeated minute.

All examples use synthetic data. No personal details needed.

[Download for Node.js](https://github.com/PRCrecluse/fatepal/releases/download/local-mcp-v1.5.0/FatePal-Local-MCP-1.5.0.zip)

- [Input reference](https://github.com/PRCrecluse/fatepal/blob/local-mcp-v1.5.0/docs/local-mcp.md)
- [Tool schemas](https://prcrecluse.github.io/fatepal/local-mcp/tools.json)
- [All requests](https://prcrecluse.github.io/fatepal/local-mcp/requests.jsonl)
- [12 tools for public examples only](https://prcrecluse.github.io/fatepal/mcp/)
- [Why six Zi Wei patterns never match in this profile](https://prcrecluse.github.io/fatepal/ziwei-rules/)
- [Sources and licenses](https://github.com/PRCrecluse/fatepal/blob/local-mcp-v1.5.0/NOTICE.md)

## Run one example locally

Unzip the package and open a terminal in the extracted folder. Use Node.js 20 or newer. The standalone program includes its dependencies. It needs no API key.

For the whole set, use requests.jsonl from the ZIP. Its 18 input lines produce 17 replies, including the handshake and tool list.

~~~sh
node fatepal-local.mjs --allow-local-inputs < requests.jsonl
~~~

Create a separate stdio entry named fatepal-local. Use node as the command. The first argument is the absolute path to fatepal-local.mjs. The second is --allow-local-inputs. Leave out the shell redirection. Without the flag the program exits before reading requests.

The local server works in memory over standard input and output. A client or model can still record or forward sensitive data, including derived times. Try the synthetic examples first. Omit names, addresses and personal histories.

The June 1995 examples use civil time at UTC+08:00, 120° E, 30° N and a 23:00 day boundary. The New York chart uses civil time and midnight. The two switches default to apparent solar time and midnight when omitted.

A numeric offset cannot check a time zone on its own. Include timeZone alongside offset to check that minute. Copy the resolver’s tzdb into requiredTzdb to stop if the database version changes. A version label alone cannot guarantee identical historical coverage.

Synthetic illustrations of software conventions and traditional interpretations. No prediction or validation of personal outcomes. The English notes and Chinese readings use different wording and may cite different fields.

## Why does 01:30 have two UTC times?

[Request 4](https://prcrecluse.github.io/fatepal/local-mcp/#fold) · `local_resolve_time`

On 7 November 2021 New York clocks repeated the hour starting at 01:00. A record of 01:30 fits both instants. Keep both candidates unless another record identifies the offset. The next chart uses the first one as an example.

- Local time · 01:30
- UTC−04:00 · 05:30Z
- UTC−05:00 · 06:30Z

### Selected response fields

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

### Three lines to replay

Includes the handshake and one tool call. Expect two replies. The initialization notification is silent.

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"local_resolve_time","arguments":{"local":"2021-11-07T01:30","timeZone":"America/New_York"}}}
~~~

## What happens to 02:30 in the spring?

[Request 5](https://prcrecluse.github.io/fatepal/local-mcp/#gap) · `local_resolve_time`

On 10 March 2024 the New York clock went from 01:59 to 03:00. There is no candidate for 02:30. Stop and check the record. Borrowing an adjacent offset would create a different instant.

- Last minute · 01:59
- Skipped · 02:30
- Next minute · 03:00

### Selected response fields

~~~json
{
  "status": "gap",
  "candidates": []
}
~~~

### Three lines to replay

Includes the handshake and one tool call. Expect two replies. The initialization notification is silent.

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":5,"method":"tools/call","params":{"name":"local_resolve_time","arguments":{"local":"2024-03-10T02:30","timeZone":"America/New_York"}}}
~~~

## Can the chart be calculated if cycle onset is unresolved?

[Request 6](https://prcrecluse.github.io/fatepal/local-mcp/#chart) · `local_chart`

Yes. At UTC−04:00 the chart has Wu Qu in the Life palace at 戌 and a Virgo ascendant. The reading uses 戊戌 for the month. The same instant on the UTC+08:00 term table gives 己亥. Keep the two conventions separate and leave the cycle date empty.

- BaZi · 辛丑 戊戌 己未 乙丑
- Life palace · 戌 · 武曲
- Ascendant · 152.4349°

### Selected response fields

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

### Three lines to replay

Includes the handshake and one tool call. Expect two replies. The initialization notification is silent.

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":6,"method":"tools/call","params":{"name":"local_chart","arguments":{"input":{"date":"2021-11-07","time":"01:30","gender":"female","longitude":-74.006,"latitude":40.7128,"offset":-4,"solar":false,"midnight":true,"timeZone":"America/New_York"},"includeClocks":true,"includeCycle":true}}}
~~~

## Where did the first cycle date come from?

[Request 14](https://prcrecluse.github.io/fatepal/local-mcp/#cycle) · `local_chart`

At 09:37 on 15 June 1995 this configuration runs forward. The first cycle is 癸未. The recorded start is 17 December 2002 at 09:37. Only includeCycle asks for these details. A precise onset can reveal the original minute.

- Direction · forward
- First cycle · 癸未
- Cycle onset · 2002-12-17 09:37:00

### Selected response fields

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

### Three lines to replay

Includes the handshake and one tool call. Expect two replies. The initialization notification is silent.

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":14,"method":"tools/call","params":{"name":"local_chart","arguments":{"input":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"includeCycle":true}}}
~~~

## Can a cited value change while the wording stays the same?

[Request 13](https://prcrecluse.github.io/fatepal/local-mcp/#comparison) · `local_compare_chapter`

Yes. Move only the time from 09:37 to 13:37. The fourth English BaZi note keeps its wording. The Ten God of the hour stem changes from Indirect Resource (偏印) to Friend (比肩). This comparison covers two endpoints and one language.

- First input · 09:37 · 偏印
- Second input · 13:37 · 比肩
- Change · evidence-only

### Selected response fields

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

### Three lines to replay

Includes the handshake and one tool call. Expect two replies. The initialization notification is silent.

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":13,"method":"tools/call","params":{"name":"local_compare_chapter","arguments":{"left":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"right":{"date":"1995-06-15","time":"13:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"system":"bazi","chapter":4,"language":"en"}}}
~~~

## What does an empty selection mean at 09:37?

[Request 10](https://prcrecluse.github.io/fatepal/local-mcp/#no-link) · `local_relationship`

The branch of the day is 丑 and the hour branch is 巳. This rule selects no direct link between those two positions. It says nothing about another person or about every other interaction in the chart.

- Local time · 09:37
- Rule · day-hour-no-link
- Selected · 0

### Selected response fields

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

### Three lines to replay

Includes the handshake and one tool call. Expect two replies. The initialization notification is silent.

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":10,"method":"tools/call","params":{"name":"local_relationship","arguments":{"input":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false}}}}
~~~

## Which two branches select the 13:37 reading?

[Request 11](https://prcrecluse.github.io/fatepal/local-mcp/#clash) · `local_relationship`

The hour changes to 未 while the day stays 丑. The selected interaction records both roles. Read the identifier alongside the full relationship basis. A branch relation is a traditional classification and cannot predict a relationship.

- Local time · 13:37
- Rule · day-hour-clash
- Selected · 1

### Selected response fields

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

### Three lines to replay

Includes the handshake and one tool call. Expect two replies. The initialization notification is silent.

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":11,"method":"tools/call","params":{"name":"local_relationship","arguments":{"input":{"date":"1995-06-15","time":"13:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false}}}}
~~~

## Can I leave the hour out?

[Request 12](https://prcrecluse.github.io/fatepal/local-mcp/#unknown) · `local_relationship`

For this relationship tool, supply only the date and the cycle convention field gender. The hour-dependent reading stays unresolved. A missing hour and a known hour with no selected link give different answers.

- Hour · —
- Rule · hour-unknown
- Selected · 0

### Selected response fields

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

### Three lines to replay

Includes the handshake and one tool call. Expect two replies. The initialization notification is silent.

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":12,"method":"tools/call","params":{"name":"local_relationship","arguments":{"input":{"date":"1995-06-15","gender":"female"}}}}
~~~

## What supports the Jian Lu classification?

[Request 16](https://prcrecluse.github.io/fatepal/local-mcp/#lu) · `local_rule`

The rule accepts the month classification and finds Direct Officer among the visible stems. It cites the four pillars as a whole. The two checks do not come with individual field pointers. Keep that limit with the result.

- Classification · 建祿格
- Support · 正官
- Status · match

### Selected response fields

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

### Three lines to replay

Includes the handshake and one tool call. Expect two replies. The initialization notification is silent.

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":16,"method":"tools/call","params":{"name":"local_rule","arguments":{"input":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"system":"bazi","rule":"lu"}}}
~~~

## How do I find a chapter without sending a birth record?

[Request 3](https://prcrecluse.github.io/fatepal/local-mcp/#catalog) · `local_catalog`

Ask the catalog for ziwei. It lists 13 chapters and 83 pattern IDs. Chapter numbers start at 1. The first is life. This call lists available choices and does not evaluate any chart for the caller.

- System · ziwei
- Chapters · 13
- Rules · 83

### Selected response fields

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

### Three lines to replay

Includes the handshake and one tool call. Expect two replies. The initialization notification is silent.

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"local_catalog","arguments":{"system":"ziwei"}}}
~~~

## Which stars are in the Life palace?

[Request 7](https://prcrecluse.github.io/fatepal/local-mcp/#life) · `local_chapter`

Life is at 丑 and contains Tai Yang (太陽) and Tai Yin (太陰). The opposite Travel palace at 未 has no principal stars. The same two names appear in the Chinese chapter and the English note. Follow the palace indices to verify each claim.

- Life palace · 丑
- Principal stars · 太陽 · 太陰
- Opposite · stars · 未 · []

### Selected response fields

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

### Three lines to replay

Includes the handshake and one tool call. Expect two replies. The initialization notification is silent.

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":7,"method":"tools/call","params":{"name":"local_chapter","arguments":{"input":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"system":"ziwei","chapter":1,"language":"both"}}}
~~~

## How does the rule check for both stars?

[Request 17](https://prcrecluse.github.io/fatepal/local-mcp/#lights) · `local_rule`

The pattern checks the Life palace twice, once for each star. Both checks refer to the same palace name and different entries in its list of principal stars. The pattern ID and the chapter’s wording rule serve different purposes.

- First star · 太陽
- Second star · 太陰
- Status · matched

### Selected response fields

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

### Three lines to replay

Includes the handshake and one tool call. Expect two replies. The initialization notification is silent.

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":17,"method":"tools/call","params":{"name":"local_rule","arguments":{"input":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"system":"ziwei","rule":"lights-together"}}}
~~~

## Why is water-stars unresolved?

[Request 9](https://prcrecluse.github.io/fatepal/local-mcp/#pending) · `local_rule`

The selected convention depends on observations that are absent here. The chart alone cannot establish the sequence. Keep needs-input and an empty evidence list. Do not infer or request personal history to complete the example.

- Rule · water-stars
- Status · needs-input
- Fields · 0

### Selected response fields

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

### Three lines to replay

Includes the handshake and one tool call. Expect two replies. The initialization notification is silent.

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":9,"method":"tools/call","params":{"name":"local_rule","arguments":{"input":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"system":"ziwei","rule":"water-stars"}}}
~~~

## How far is the nearest trio from a Grand Trine?

[Request 8](https://prcrecluse.github.io/fatepal/local-mcp/#trine) · `local_rule`

For the Moon, Venus and Mars, all three separations miss 120° by more than the 6° allowance. Even the nearest edge, Moon to Mars, is off by 10.67°. The closest trio is useful for checking a miss.

- Moon · Venus · 134.79°
- Moon · Mars · 130.67°
- Venus · Mars · 94.54°

### Selected response fields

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

### Three lines to replay

Includes the handshake and one tool call. Expect two replies. The initialization notification is silent.

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":8,"method":"tools/call","params":{"name":"local_rule","arguments":{"input":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"system":"western","rule":"grand-trine"}}}
~~~

## Which planet is the apex of the first T-Square?

[Request 15](https://prcrecluse.github.io/fatepal/local-mcp/#square) · `local_rule`

Mars. Mercury and Jupiter are almost opposite. Both make a square to Mars within the 6° allowance. The tool finds two instances. The three angles below describe the first one only.

- Mercury · Mars · 89.88°
- Mercury · Jupiter · 178.83°
- Mars · Jupiter · 88.94°

### Selected response fields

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

### Three lines to replay

Includes the handshake and one tool call. Expect two replies. The initialization notification is silent.

~~~jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"synthetic-local-example","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":15,"method":"tools/call","params":{"name":"local_rule","arguments":{"input":{"date":"1995-06-15","time":"09:37","gender":"female","longitude":120,"latitude":30,"offset":8,"solar":false,"midnight":false},"system":"western","rule":"t-square"}}}
~~~
