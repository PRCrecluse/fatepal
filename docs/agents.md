# Local MCP server for chart comparisons

FatePal exposes four read-only tools over stdio. They operate on the 168 synthetic pairs in this repository. The server accepts case IDs, fixed options and rule IDs. Personal birth details, file paths, network destinations and free-form prompts are outside its input schema.

## Connect

Install dependencies in the repository using `npm ci --ignore-scripts`. Replace the example absolute path below with the path of your checkout. Restart the client after changing the configuration.

```json
{
  "mcpServers": {
    "fatepal-chart-lab": {
      "command": "node",
      "args": ["/absolute/path/to/fatepal/src/mcp.mjs"]
    }
  }
}
```

If the client supports agent skills, the [FatePal skill](../skills/fatepal/SKILL.md) describes how to choose cases, retain evidence and handle ambiguity.

| Tool | Minimal arguments | Expected result |
| --- | --- | --- |
| `find_cases` | `{"topic":"fold"}` | 24 cases across six time zones |
| `compare_case` | `{"id":"FPX-001"}` | The day changes from 癸亥 to 甲子, the hour stays 甲子. |
| `explain_pattern` | `{"id":"FPX-001","side":"a","system":"bazi","rule":"hurting"}` | Status `match` and the recorded checks |
| `chapter_evidence` | `{"id":"FPX-001","side":"b","system":"ziwei","chapter":1}` | Chinese chapter text, six supporting fields and source credits |

The topic names are `rollover`, `solar`, `fold`, `hour`, `minutes`, `latitude` and `longitude`. Systems are `bazi`, `ziwei` and `western`. Select `a` or `b` and a chapter from 1 through 13. The [rule index](rules.md) lists the exact IDs.

## Verify without an assistant

```sh
node src/mcp.mjs < examples/mcp.jsonl
```

The [seven JSON-RPC messages](../examples/mcp.jsonl) include one notification, so six responses should arrive. The fixture expects four tools. Compare the fourth response with `node src/cli.mjs case FPX-001`. Each successful tool returns structured content and a JSON text representation.

## Example task

*Why might a 01:30 clock entry correspond to two instants in New York?*

Find `fold` cases and compare FPX-049. The clock rolled back on November 7, 2021, so the same 01:30 reading maps to 05:30 and 06:30 UTC. Preserve both. Cite the version, case ID and [time conversion guide](https://fatepal.ai/en/learn/calendar/birth-time-zone-conversion). A chart cannot determine which record was intended.

For a custom IANA zone or a four-pillar transcription, use [FatePal's separate input-checking server](https://github.com/PRCrecluse/fatepal-mcp). Its tools and request format are different.
