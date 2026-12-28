# Local MCP server for chart comparisons

FatePal Chart Lab MCP 1.3.0 exposes eight read-only tools over stdio. They operate on the 168 synthetic pairs and 48 Four Pillars input checks in this repository. Both datasets remain at version 1.0.0. The server accepts case IDs, fixed options and rule IDs. Personal birth details, file paths, network destinations and free-form prompts are outside its input schema.

## Use the desktop extension

[Download FatePal Chart Lab MCP 1.3.0](https://github.com/PRCrecluse/fatepal/releases/download/v1.2.0/fatepal-chart-lab-1.3.0.mcpb) · [Checksums](https://github.com/PRCrecluse/fatepal/releases/download/v1.2.0/SHA256SUMS) · [Manifest](../extension/manifest.json) · [简体中文](../README.zh-CN.md) · [繁體中文](../README.zh-TW.md)

Import the .mcpb file in a client that supports Node-based desktop extensions. It contains the server, dependencies, fixtures and notices. No separate npm install or API key is needed for this method. Review the eight tools before enabling them. The file is unsigned. A client may restrict unsigned extensions. Use the source configuration below in clients that support local stdio.

Try this request in your client. *Use FatePal to compare FPX-099. Report both Ascendant degrees, how many quarter-hour pairs crossed a sign boundary and which five IDs they were. Link to the exact rows and distinguish the test set from a real-world rate.*

A correct answer gives **268.8755° and 272.3361°**. The sign changes in **5 of 24** synthetic pairs. Check [FPX-099](https://prcrecluse.github.io/fatepal/data/#FPX-099), [FPX-101](https://prcrecluse.github.io/fatepal/data/#FPX-101), [FPX-110](https://prcrecluse.github.io/fatepal/data/#FPX-110), [FPX-113](https://prcrecluse.github.io/fatepal/data/#FPX-113) and [FPX-117](https://prcrecluse.github.io/fatepal/data/#FPX-117). The set deliberately selects boundary conditions.

## Connect from source

Use the current main branch or the `v1.2.0` tag for these eight tools. Tag `v1.1.0` contains seven. Tag `mcp-v1.1.0` contains the earlier six. Tag `v1.0.0` contains the original four. Install dependencies in the repository using `npm ci --ignore-scripts`. Replace the example absolute path below with the path of your checkout. Restart the client after changing the configuration.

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
| `english_chapter` | `{"id":"FPX-001","side":"a","system":"ziwei","chapter":1}` | English chapter, four palace records, original sources and a chapter link |
| `summarize_changes` | `{"topic":"minutes","field":"ascendantSign"}` | Five changed IDs and 19 stable IDs, a worked example and scope |
| `verify_case` | `{"id":"FPX-049"}` | Reference positions and the two conventions for the month pillar |
| `input_check_case` | `{"id":"FP-044"}` | The missing month fails. Skip `year_month` and still check `day_hour`. |

The topic names are `rollover`, `solar`, `fold`, `hour`, `minutes`, `latitude` and `longitude`. Systems are `bazi`, `ziwei` and `western`. Select `a` or `b` and a chapter from 1 through 13. The [rule index](rules.md) lists the exact IDs.

In BaZi, `match` is affirmative. In Zi Wei and Western astrology, `matched` is affirmative. Keep `review` and `needs-input` distinct. For FPX-001 side B, BaZi `dominant-wood` is under review. Zi Wei `return-in-glory` needs additional information. Neither belongs in the matched lists.

## Reading a chapter in English

Ask your client *In FPX-001 A, is the Life palace missing data? Use the Zi Wei fields and link to the example.* The input is

```json
{"id":"FPX-001","side":"a","system":"ziwei","chapter":1}
```

The `english_chapter` tool returns `reading.parts`, `fields`, `timingAudit`, `chapterURL` and credit. In this case `/palaces/0` has an empty principal-star list. `/palaces/6` contains Tian Ji and Tai Yin. The other two references are the trines. [Open the same chart chapter](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=en&side=A&system=ziwei&chapter=life).

The English notes and Chinese chapters cover the same topics with different explanations. Use `chapter_evidence` for Chinese. Preserve a returned timing warning alongside the fields. For example, ask for BaZi chapter 1 of FPX-049 A and compare the two month values with `verify_case`.

Run the [two example requests](../examples/english-mcp.jsonl) from the repository root. Expect one initialization response and two results.

```sh
node src/mcp.mjs < examples/english-mcp.jsonl
```

## Verify the clock and the ephemeris

Ask *Why is the month 戊戌 in FPX-049 when both clock readings are after Winter Commences?* Use `verify_case` with `{"id":"FPX-049"}`. Both returned UTC times follow the 225° solar term. State which convention gives each month. Report that the original BaZi reading uses the chart-clock month and the engine kept an earlier estimate for luck-cycle timing.

The tool reads the two archived [reference rows](../verification/README.md) for any synthetic pair. It makes no network requests and does not run the Python verifier. Each row preserves signed differences between published and reference values. `compare_case`, `chapter_evidence` and `explain_pattern` return `timingNote` for the affected IDs. Use the separate `verification` link when citing the cross-check. All original case citations remain valid.

## Read a specific record

Clients supporting MCP resources can call `resources/list`, `resources/templates/list` and `resources/read`. A URI selects bundled data. Opening an HTTP reference in the client is optional. The server never fetches the links.

| URI | Contents |
| --- | --- |
| `fatepal://library/datasets` | Versions, scope, attribution, downloads and source pages |
| `fatepal://library/field-counts` | Count matrix for 7 experiments and 18 fields |
| `fatepal://library/schema` | JSON Schema for a pair |
| `fatepal://library/verification` | Pinned sources, units, 336-input summary and exception IDs |
| `fatepal://library/rules` | 147 rule identifiers, system and group names |
| `fatepal://pairs/FPX-099` | One complete chart pair, including changed and stable fields |
| `fatepal://checks/FP-044` | Raw input and ordered pass, fail and skip states |

The templates accept IDs FPX-001 through FPX-168 and FP-001 through FP-048 respectively. A result includes `citation.url` and links for `en`, `zh-CN` and `zh-TW`. Use the citation for the relevant record. Keep the original license and OpenFate credits on redistributed readings.

## Verify without an assistant

```sh
node src/mcp.mjs < examples/mcp.jsonl
```

The [seven JSON-RPC messages](../examples/mcp.jsonl) include one notification, so six responses should arrive. The original fixture exercises four of the eight tools. Compare the fourth response with `node src/cli.mjs case FPX-001`. Each successful tool returns structured content and a JSON text representation.

The [second example](../examples/library.jsonl) requests resources, a group count and a column check. Expect seven responses. The calculator, extension and datasets have separate version numbers.

```sh
node src/mcp.mjs < examples/library.jsonl
```

## Rebuild an extension

From a clean checkout with dependencies installed, generate `dist/extension`. Move any previous staging directory out of the way before rebuilding. Run the [MCPB command-line tools](https://github.com/modelcontextprotocol/mcpb) separately to package it.

```sh
node scripts/extension.mjs
npx --yes --package=@anthropic-ai/mcpb@2.1.2 mcpb validate dist/extension/manifest.json
npx --yes --package=@anthropic-ai/mcpb@2.1.2 mcpb pack dist/extension dist/fatepal-chart-lab-1.3.0.mcpb
node dist/extension/server/index.mjs < examples/library.jsonl
```

The build compares the original fixture responses from source and the bundled server. Verify the published archive against its release checksum. The archive also contains checksums for the individual files. ZIP timestamps can differ between builds.

## Example task

*Why might a 01:30 clock entry correspond to two instants in New York?*

Find `fold` cases and compare FPX-049. The clock rolled back on November 7, 2021, so the same 01:30 reading maps to 05:30 and 06:30 UTC. Preserve both. Cite the version, case ID and [time conversion guide](https://fatepal.ai/en/learn/calendar/birth-time-zone-conversion). A chart cannot determine which record was intended.

For a custom IANA zone or a four-pillar transcription, use [FatePal's separate input-checking server](https://github.com/PRCrecluse/fatepal-mcp). Its tools and request format are different.
