# 八字与紫微斗数 本机 MCP 工具 · FatePal

FatePal 提供 18 个八字、紫微斗数与西洋占星工具。用 Node.js 在本机重跑示例，再逐项核对解读引用的字段。

[工具指南](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/) · [下载离线包](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip) · [JSON](https://prcrecluse.github.io/fatepal/local-tools/catalog.json) · [输入规范](https://prcrecluse.github.io/fatepal/local-tools/tools.json)

## 逐分钟试算，工作回顾会变吗？

以 2024 年 4 月 4 日、东经 120°、UTC+08:00 为例，启用真太阳时。10 个候选时刻给出 3 种工作回顾提示。最后一道追问用词相同，引用依据却每分钟都在变。

上次交接时，哪些步骤被人注意到了？

- A · 15:00–15:02 · 分配有限的资源 / 查阅可信的指引来核对决定
- B · 15:03–15:05 · 做出别人能沿用的初稿 / 查阅可信的指引来核对决定
- C · 15:06–15:09 · 做出别人能沿用的初稿 / 与同伴平分一项工作

[查看此例](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/#local_birth_time_report)

## 隐私与适用范围

示例全部使用虚构资料。服务可以离线运行，客户端仍可能保存或转发内容。只连接可信的客户端，先取得本人同意，省去姓名等身份信息。命盘仅供文化体验，不能用来推定生时或预测事件。

## 北京立春前后，哪两柱变了？

北京 · 2024-02-04 · Asia/Shanghai

按北京时间排盘，16:26 到 16:30 之间，年柱从癸卯换成甲辰，月柱从乙丑换成丙寅。两次的日柱都是戊戌，时柱都是庚申，命宫也都在巳。

| 记录时间 | 八字用时 | 四柱 | 命宫 |
| --- | --- | --- | --- |
| 16:26 | 16:26:00 | 癸卯 乙丑 戊戌 庚申 | 巳 |
| 16:30 | 16:30:00 | 甲辰 丙寅 戊戌 庚申 | 巳 |

复算这座城市

```sh
node check.mjs --city beijing
```

[回放文件 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/cities/beijing.jsonl) · [请求内容 · JSON](https://prcrecluse.github.io/fatepal/local-tools/cities.json) · [代码与示例数据](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/local-tools/cities.mjs)

## 快速上手

解压后在该目录打开终端，用 Node.js 20 或更高版本重跑一个示例，或一次检查全部示例。无需安装依赖或填写 API 密钥。

复算一例

```sh
node check.mjs local_birth_time_report
```

验证全部 18 例

```sh
node check.mjs
```

路径从 result.structuredContent 开始。「数量」表示数组长度。运行示例可查看完整的结构化结果。原始字段保留请求或引擎所用的语言。71 项检查只针对这些示例。

## 选择工具

明确允许本机输入后，服务才会开放 7 个基础工具。按需选择其他组。配置 stdio 客户端时，分别填写 Node 和 fatepal.mjs 的绝对路径，每个开关单独传递。此页只生成命令。

```sh
node fatepal.mjs --allow-local-inputs
```

- 基础排盘 (7) · `--allow-local-inputs`
- 个人对照 (+1) · `--allow-personal-reports`
- 命盘研究 (+3) · `--allow-chart-studies`
- 运限与计时 (+6) · `--allow-timing`
- 时辰不详 (+1) · `--allow-birth-time-report`

## 基础排盘

### 01 · 纽约的 01:30 对应哪个时刻？

2021 年 11 月 7 日，时钟两次指向 01:30，分别是 UTC 05:30 和 06:30。没有证据确认时差前，两个候选都要保留。

[`local_resolve_time`](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/#local_resolve_time)

复算一例

```sh
node check.mjs local_resolve_time
```

预期字段 · `result.structuredContent`

- `/status` → `"fold"`
- `/candidates/0/utc` → `"2021-11-07T05:30:00Z"`
- `/candidates/1/utc` → `"2021-11-07T06:30:00Z"`

请求内容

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

最少启动参数

```sh
node fatepal.mjs --allow-local-inputs
```

[示例源码 5](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L5) · [回放文件 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_resolve_time.jsonl)

### 02 · 能先查紫微章节，再填出生资料吗？

可以。紫微目录列出 13 章和 83 个规则编号。第一章的标识是 life，查目录不需要出生资料。

[`local_catalog`](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/#local_catalog)

复算一例

```sh
node check.mjs local_catalog
```

预期字段 · `result.structuredContent`

- `/system` → `"ziwei"`
- 数量 `/chapters` → `13`
- 数量 `/rules` → `83`
- `/chapters/0/id` → `"life"`

请求内容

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

最少启动参数

```sh
node fatepal.mjs --allow-local-inputs
```

[示例源码 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L4) · [回放文件 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_catalog.jsonl)

### 03 · 选第一次出现的 01:30，三种命盘各读到什么？

指定 UTC−04:00 就选中了较早的时刻。四柱为辛丑、戊戌、己未、乙丑，命宫在戌，上升星座是处女座。

[`local_chart`](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/#local_chart)

复算一例

```sh
node check.mjs local_chart
```

预期字段 · `result.structuredContent`

- `/zoneChecks/input/occurrence` → `1`
- `/summary/pillars` → `"辛丑 戊戌 己未 乙丑"`
- `/summary/lifeBranch` → `"戌"`
- `/summary/ascendantSign` → `"Virgo"`

请求内容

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

最少启动参数

```sh
node fatepal.mjs --allow-local-inputs
```

[示例源码 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L7) · [回放文件 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_chart.jsonl)

### 04 · 第一章为什么同时提到太阳和太阴？

命宫在丑，星曜字段同时列出「太陽」和「太陰」。核对地支、星曜和规则编号，能看出这段解读用了哪些依据。

[`local_chapter`](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/#local_chapter)

复算一例

```sh
node check.mjs local_chapter
```

预期字段 · `result.structuredContent`

- `/chapter` → `1`
- `/fields/~1palaces~111~1branch` → `"丑"`
- `/fields/~1palaces~111~1stars` → `["太陽","太陰"]`
- `/rule` → `"zw.life.seat.太陽+太陰.change"`

请求内容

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

最少启动参数

```sh
node fatepal.mjs --allow-local-inputs
```

[示例源码 8](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L8) · [回放文件 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_chapter.jsonl)

### 05 · 这张星盘构成大三角吗？

没有。符合条件的组合为 0，最接近的候选有 3 项检查未通过。可以沿着失败记录逐条查原因。

[`local_rule`](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/#local_rule)

复算一例

```sh
node check.mjs local_rule
```

预期字段 · `result.structuredContent`

- `/result/id` → `"grand-trine"`
- `/result/status` → `"miss"`
- 数量 `/result/instances` → `0`
- 数量 `/evidence/failedChecks` → `3`

请求内容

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

最少启动参数

```sh
node fatepal.mjs --allow-local-inputs
```

[示例源码 9](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L9) · [回放文件 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_rule.jsonl)

### 06 · 关系提示引用了哪两个地支？

日支丑与时支未相冲。顺着返回的指针能找到这条作用关系。这里只读一张命盘，无法衡量两个人是否合适。

[`local_relationship`](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/#local_relationship)

复算一例

```sh
node check.mjs local_relationship
```

预期字段 · `result.structuredContent`

- `/rule/ruleId` → `"day-hour-clash"`
- `/selected/0/id` → `"CLASH:day:丑|hour:未"`
- `/selected/0/pointer` → `"/interactions/0/id"`

请求内容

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

最少启动参数

```sh
node fatepal.mjs --allow-local-inputs
```

[示例源码 12](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L12) · [回放文件 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_relationship.jsonl)

### 07 · 引用的命盘字段变了，解读文字也会变吗？

把 09:37 改成 13:37，八字感情章英文版的引用路径和字段值都变了，文字仍然相同。

[`local_compare_chapter`](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/#local_compare_chapter)

复算一例

```sh
node check.mjs local_compare_chapter
```

预期字段 · `result.structuredContent`

- `/id` → `"love"`
- `/readings/en/kind` → `"evidence-only"`
- `/readings/en/changed/reading` → `false`
- `/readings/en/changed/evidence` → `true`

请求内容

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

最少启动参数

```sh
node fatepal.mjs --allow-local-inputs
```

[示例源码 14](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L14) · [回放文件 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_compare_chapter.jsonl)

## 个人对照

### 08 · 23 点换日和零点换日，工作回顾有何差别？

对同一个 23:36，先按零点、再按 23 点换日。5 项观察保持不变，另 5 项有变化，其中日干从壬变为癸。

[`local_personal_report`](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/#local_personal_report)

复算一例

```sh
node check.mjs local_personal_report
```

预期字段 · `result.structuredContent`

- `/comparison/changedInputs` → `["midnight"]`
- 数量 `/comparison/stable` → `5`
- 数量 `/comparison/changed` → `5`
- `/comparison/changed/0` → `"日干 · 壬 → 癸"`

请求内容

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

最少启动参数

```sh
node fatepal.mjs --allow-local-inputs --allow-personal-reports
```

[示例源码 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-personal-report.jsonl#L4) · [回放文件 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_personal_report.jsonl)

## 命盘研究

### 09 · 哪几分钟符合给出的四柱？

从 08:30 到 11:30，含首尾共 181 分钟，匹配 120 分钟。以 0 为起点，第 30 到 149 分钟对应 09:00 到 10:59。

[`local_reverse_pillars`](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/#local_reverse_pillars)

复算一例

```sh
node check.mjs local_reverse_pillars
```

预期字段 · `result.structuredContent`

- `/coverage/checked` → `181`
- `/coverage/matchingMinutes` → `120`
- `/matches/0/fromMinute` → `30`
- `/matches/0/toMinute` → `149`

请求内容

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

最少启动参数

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[示例源码 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L4) · [回放文件 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_reverse_pillars.jsonl)

### 10 · 命宫和身宫在同一个宫位吗？

本例中两者的索引都是 4。数组从 0 开始，到第 5 项可见地支午，主星为七杀。

[`local_ziwei_palaces`](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/#local_ziwei_palaces)

复算一例

```sh
node check.mjs local_ziwei_palaces
```

预期字段 · `result.structuredContent`

- `/lifePalaceIndex` → `4`
- `/bodyPalaceIndex` → `4`
- `/palaces/4/branch` → `"午"`
- `/palaces/4/majorStars/0/name` → `"七殺"`

请求内容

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

最少启动参数

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[示例源码 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L7) · [回放文件 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_ziwei_palaces.jsonl)

### 11 · 改用等宫制，金星位置变了吗？

金星黄经保持不变。整宫制下在第 3 宫，等宫制下在第 2 宫，差别来自第一宫的起点。

[`local_compare_houses`](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/#local_compare_houses)

复算一例

```sh
node check.mjs local_compare_houses
```

预期字段 · `result.structuredContent`

- `/trace/body` → `"Venus"`
- `/trace/wholeSign/house` → `3`
- `/trace/equal/house` → `2`
- `/trace/changed` → `true`

请求内容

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

最少启动参数

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[示例源码 10](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L10) · [回放文件 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_compare_houses.jsonl)

## 运限与计时

### 12 · 为什么 2002 年要分三段看？

流年先从辛巳转为壬午，之后才进入第一步癸未大运。分开看这两个时间点，就能区分起运前后的记录。

[`local_luck_cycle`](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/#local_luck_cycle)

复算一例

```sh
node check.mjs local_luck_cycle
```

预期字段 · `result.structuredContent`

- `/study/bazi/status` → `"CALCULATED"`
- `/study/bazi/first/ganZhi` → `"癸未"`
- `/study/bazi/first/version` → `"DAYUN_SECOND_V2"`
- 数量 `/study/bazi/segments` → `3`

请求内容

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

最少启动参数

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[示例源码 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L4) · [回放文件 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_luck_cycle.jsonl)

### 13 · 2025 年 8 月 8 日用哪一层流月资料？

按虚岁 31 计算，流月索引是 9，干支为癸未。流月干支与同一索引下的本命宫位要分开读。

[`local_ziwei_timing`](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/#local_ziwei_timing)

复算一例

```sh
node check.mjs local_ziwei_timing
```

预期字段 · `result.structuredContent`

- `/study/ziwei/nominalAge` → `31`
- `/study/ziwei/layers/monthly/index` → `9`
- `/study/ziwei/layers/monthly/stem` → `"癸"`
- `/study/ziwei/layers/monthly/branch` → `"未"`

请求内容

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

最少启动参数

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[示例源码 5](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L5) · [回放文件 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_ziwei_timing.jsonl)

### 14 · 行运太阳正在接近本命木星吗？

是。两者已经进入合相允许的容许度。阶段字段为 applying，说明夹角仍在缩小。

[`local_transit_aspects`](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/#local_transit_aspects)

复算一例

```sh
node check.mjs local_transit_aspects
```

预期字段 · `result.structuredContent`

- `/study/western/rows/0/id` → `"Sun:conjunction:Jupiter"`
- `/study/western/rows/0/inOrb` → `true`
- `/study/western/rows/0/phase` → `"applying"`

请求内容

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

最少启动参数

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[示例源码 6](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L6) · [回放文件 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_transit_aspects.jsonl)

### 15 · 出生时间相差四小时，还有哪些结果相同？

09:37 与 13:37 两张盘的四柱和紫微流月索引不同，第一步大运和所选相位相同。可分别查看各项比较结果。

[`local_timing_report`](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/#local_timing_report)

复算一例

```sh
node check.mjs local_timing_report
```

预期字段 · `result.structuredContent`

- `/study/equal/pillars` → `false`
- `/study/equal/firstCycle` → `true`
- `/study/equal/monthlyIndex` → `false`
- `/study/equal/aspect` → `true`

请求内容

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

最少启动参数

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[示例源码 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L7) · [回放文件 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_timing_report.jsonl)

### 16 · 有没有必须同时加入大运与流年才出现的作用关系？

6 个地支位置共检出 9 条作用关系，其中 1 条同时用到大运和流年，索引为 5。地支同字也要按位置分别计入。

[`local_branch_interactions`](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/#local_branch_interactions)

复算一例

```sh
node check.mjs local_branch_interactions
```

预期字段 · `result.structuredContent`

- 数量 `/study/branchStudy/supplied` → `6`
- 数量 `/study/branchStudy/interactions` → `9`
- 数量 `/study/branchStudy/indices/joint` → `1`
- `/study/branchStudy/indices/joint/0` → `5`

请求内容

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

最少启动参数

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[示例源码 10](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L10) · [回放文件 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_branch_interactions.jsonl)

### 17 · 同一分钟出生，起运时刻也会不同吗？

09:37 这一分钟的 60 秒得到相同的四柱，却算出 60 个不同的起运时刻。只知道分钟，无法选定其中一个。

[`local_bazi_seconds`](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/#local_bazi_seconds)

复算一例

```sh
node check.mjs local_bazi_seconds
```

预期字段 · `result.structuredContent`

- `/study/precision/counts/seconds` → `60`
- `/study/precision/counts/calculated` → `60`
- `/study/precision/counts/distinctPillars` → `1`
- `/study/precision/counts/distinctOnsets` → `60`

请求内容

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

最少启动参数

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[示例源码 15](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L15) · [回放文件 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_bazi_seconds.jsonl)

## 时辰不详

### 18 · 只知道出生在 15:00 至 15:09，哪句提问保持不变？

回顾提示在 15:03 和 15:06 两次变化。最后一道追问只有一种写法，却引用了 10 组不同的依据。不能用持续时间或重复次数反推生时。

[`local_birth_time_report`](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/#local_birth_time_report)

复算一例

```sh
node check.mjs local_birth_time_report
```

预期字段 · `result.structuredContent`

- `/coverage/calculated` → `10`
- `/prompts/1/id` → `"finding"`
- `/prompts/1/distinct` → `3`
- `/prompts/4/id` → `"check2"`
- `/prompts/4/distinct` → `1`
- `/prompts/4/bases` → `10`

请求内容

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

最少启动参数

```sh
node fatepal.mjs --allow-local-inputs --allow-birth-time-report
```

[示例源码 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-birth-time-report.jsonl#L4) · [回放文件 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_birth_time_report.jsonl)

## 引用方式

引用时写明工具名、对应版本的示例行和结果字段。比较两张命盘还要注明时区与换日规则。离线包版本为 1.0.0，服务返回的 1.5.0 是共用程序版本。

[来源与授权](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/local-tools/NOTICE.md) · [复算方法](https://github.com/PRCrecluse/fatepal/tree/local-guide-v1.0.0/web/local-tools) · [工具指南 · JSON](https://prcrecluse.github.io/fatepal/local-tools/answers.json) · [回放文件 · 18](https://prcrecluse.github.io/fatepal/local-tools/requests.jsonl) · [开发者指南](https://fatepal.ai/developers) · [数据集](https://prcrecluse.github.io/fatepal/zh-cn/datasets/) · [MCP 2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle) · [stdio](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports) · [tools/call](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)

## 语言

[English](https://prcrecluse.github.io/fatepal/local-tools/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/local-tools/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/local-tools/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/local-tools/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/local-tools/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/local-tools/index.md) · [Português do Brasil](https://prcrecluse.github.io/fatepal/pt-br/local-tools/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/local-tools/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/local-tools/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/local-tools/index.md)
