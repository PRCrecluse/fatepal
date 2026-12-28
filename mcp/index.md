# BaZi and Zi Wei Dou Shu MCP

Use the local FatePal MCP server to check BaZi, Zi Wei Dou Shu and Western astrology. Try the same 01:30 twice, inspect both charts and run the request locally.

FatePal Chart Lab MCP 1.5.0 · [Published example](https://prcrecluse.github.io/fatepal/mcp/)

[English](https://prcrecluse.github.io/fatepal/mcp/index.md) · [简体](https://prcrecluse.github.io/fatepal/zh-cn/mcp/index.md) · [繁體](https://prcrecluse.github.io/fatepal/zh-tw/mcp/index.md)

[To use a custom time, try the separate local MCP server. It requires explicit opt-in and a trusted client.](https://prcrecluse.github.io/fatepal/local-mcp/index.md)

## How do I check an assistant’s answer?

### Why does 01:30 occur twice in New York?

On 7 November 2021 the clock moved back. In FPW-003, 01:30 corresponds to 05:30 and 06:30 UTC. Both use the hour pillar 乙丑 and place the Zi Wei Life palace at 戌. The Western Midheaven moves from Taurus to Gemini.

[FPW-003](https://prcrecluse.github.io/fatepal/birth-time/#FPW-003)

### Which exact records support this answer?

Read /rows/10 and /rows/31 in the FPW-003 JSON. The array starts at zero. The chapter tool takes observation numbers starting at one, so use 11 and 32. Match case, utc and offset before checking hour, lifeBranch and mcSign.

[FPW-003](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-003.json)

### What changes with apparent solar time?

FPW-004 uses the same two instants. BaZi now reads 00:50:20 and 01:50:20, with hour pillars 甲子 and 乙丑. The Zi Wei clocks are one second later and the Life palaces are at 亥 and 戌. Western positions still use the original UTC instants.

[FPW-004](https://prcrecluse.github.io/fatepal/birth-time/#FPW-004)

### Does an empty result mean the request failed?

In FPW-005 the clock skipped 02:30 during the New York spring transition. This minute is inside the requested range, so the result is gap with an empty array. A request for 04:00 is outside the range and returns a tool error. Neither gives a chart.

[FPW-005](https://prcrecluse.github.io/fatepal/birth-time/#FPW-005)

### Can I check a full interval from two endpoints?

Use compare_birth_window for each chapter’s first change. Then use compare_window_chapter to compare the words and cited fields at two instants. In FPW-014 the Life palace starts and ends at 寅 yet passes through all twelve branches.

[FPW-014](https://prcrecluse.github.io/fatepal/birth-time/#FPW-014)

### Can one second matter?

FPW-016 at 23:00 gives 22:59:59 for BaZi and 23:00:00 for Zi Wei. Use clock-difference to find all disagreements and clock-split to isolate those crossing a day or two-hour boundary.

[FPW-016](https://prcrecluse.github.io/fatepal/birth-time/#FPW-016)

## Ask MCP about this minute

This is a single tool call. The JSONL download includes initialization and the ready notification for a local stdio server.

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "inspect_birth_minute",
    "arguments": {
      "id": "FPW-003",
      "time": "01:30"
    }
  }
}
```

Download the source and install dependencies in the project directory. Use Node.js 20 or later. These commands follow the selected example.

```sh
npm ci --ignore-scripts
node src/cli.mjs birth-minute FPW-003 01:30
node src/cli.mjs window-chapter FPW-003 11 32 western 1 en
```

## What runs on this page?

This page reads embedded public records and prepares a request in your browser. The server runs locally over stdio without an API key. The extension is unsigned. Your client may restrict unsigned files or forward conversations to its model provider. Use only the public examples.

## 17 examples

The 17 ranges contain 3,320 local minute labels. Of these, 1,551 were skipped and 72 occurred twice. The resulting 1,841 observations cover 1,716 distinct UTC instants.

| ID | Published example | Local minute | Rows | Try | JSON |
| --- | --- | --- | --- | --- | --- |
| [FPW-001](https://prcrecluse.github.io/fatepal/birth-time/#FPW-001) | Day change at 23:00 | 22:45–23:15 | 31 | [23:00](https://prcrecluse.github.io/fatepal/mcp/#FPW-001) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-001.json) |
| [FPW-002](https://prcrecluse.github.io/fatepal/birth-time/#FPW-002) | Day change at midnight | 22:45–23:15 | 31 | [23:00](https://prcrecluse.github.io/fatepal/mcp/#FPW-002) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-002.json) |
| [FPW-003](https://prcrecluse.github.io/fatepal/birth-time/#FPW-003) | New York · clock rollback | 01:20–01:40 | 42 | [01:30](https://prcrecluse.github.io/fatepal/mcp/#FPW-003) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-003.json) |
| [FPW-004](https://prcrecluse.github.io/fatepal/birth-time/#FPW-004) | New York · solar correction | 01:20–01:40 | 42 | [01:30](https://prcrecluse.github.io/fatepal/mcp/#FPW-004) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-004.json) |
| [FPW-005](https://prcrecluse.github.io/fatepal/birth-time/#FPW-005) | New York · spring gap | 01:55–03:05 | 11 | [02:30](https://prcrecluse.github.io/fatepal/mcp/#FPW-005) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-005.json) |
| [FPW-006](https://prcrecluse.github.io/fatepal/birth-time/#FPW-006) | Entirely inside the gap | 02:15–02:20 | 0 | [02:15](https://prcrecluse.github.io/fatepal/mcp/#FPW-006) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-006.json) |
| [FPW-007](https://prcrecluse.github.io/fatepal/birth-time/#FPW-007) | Lord Howe · 30 min back | 01:15–02:15 | 91 | [01:45](https://prcrecluse.github.io/fatepal/mcp/#FPW-007) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-007.json) |
| [FPW-008](https://prcrecluse.github.io/fatepal/birth-time/#FPW-008) | Lord Howe · 30 min forward | 01:45–02:45 | 31 | [02:15](https://prcrecluse.github.io/fatepal/mcp/#FPW-008) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-008.json) |
| [FPW-009](https://prcrecluse.github.io/fatepal/birth-time/#FPW-009) | Kathmandu · solar correction | 06:45–07:15 | 31 | [07:00](https://prcrecluse.github.io/fatepal/mcp/#FPW-009) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-009.json) |
| [FPW-010](https://prcrecluse.github.io/fatepal/birth-time/#FPW-010) | Start of Spring | 16:10–16:45 | 36 | [16:28](https://prcrecluse.github.io/fatepal/mcp/#FPW-010) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-010.json) |
| [FPW-011](https://prcrecluse.github.io/fatepal/birth-time/#FPW-011) | Taipei · across midnight | 23:45–00:15 | 31 | [00:00](https://prcrecluse.github.io/fatepal/mcp/#FPW-011) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-011.json) |
| [FPW-012](https://prcrecluse.github.io/fatepal/birth-time/#FPW-012) | Apia · a skipped date | 00:00–23:59 | 0 | [12:00](https://prcrecluse.github.io/fatepal/mcp/#FPW-012) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-012.json) |
| [FPW-013](https://prcrecluse.github.io/fatepal/birth-time/#FPW-013) | Nepal · offset change | 00:00–00:29 | 15 | [00:10](https://prcrecluse.github.io/fatepal/mcp/#FPW-013) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-013.json) |
| [FPW-014](https://prcrecluse.github.io/fatepal/birth-time/#FPW-014) | Birth date only | 00:00–23:59 | 1440 | [12:00](https://prcrecluse.github.io/fatepal/mcp/#FPW-014) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-014.json) |
| [FPW-015](https://prcrecluse.github.io/fatepal/birth-time/#FPW-015) | Apia · choice of solar date | 11:59–12:01 | 3 | [12:00](https://prcrecluse.github.io/fatepal/mcp/#FPW-015) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-015.json) |
| [FPW-016](https://prcrecluse.github.io/fatepal/birth-time/#FPW-016) | One second at 23:00 | 22:59–23:01 | 3 | [23:00](https://prcrecluse.github.io/fatepal/mcp/#FPW-016) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-016.json) |
| [FPW-017](https://prcrecluse.github.io/fatepal/birth-time/#FPW-017) | One second at midnight | 23:59–00:01 | 3 | [00:00](https://prcrecluse.github.io/fatepal/mcp/#FPW-017) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-017.json) |

## Data and methods

These synthetic examples test time conventions, calculations and reading evidence. They cannot identify a person's actual birth time or establish predictive accuracy. FatePal built the tools. Charts and adapted readings use OpenFate. Code is MIT. Examples and adapted readings use CC BY 4.0.

- [Setup and download](https://github.com/PRCrecluse/fatepal/blob/main/docs/agents.md)
- [Case index with SHA-256](https://prcrecluse.github.io/fatepal/birth-time/cases/index.json)
- [Independent ephemeris check](https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/reference/README.md)
- [CSV · 1,841](https://prcrecluse.github.io/fatepal/birth-time/observations.csv)
- [Compare the interval](https://prcrecluse.github.io/fatepal/birth-time/)
- [Source · 1.5.0](https://github.com/PRCrecluse/fatepal/blob/main/src/birth-windows.mjs)
- [Developer examples](https://fatepal.ai/en/developers/examples)
- [FatePal · OpenFate](https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/NOTICE.md)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [MCP · tools/call](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)
