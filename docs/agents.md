# Local MCP server for chart comparisons

Use [FatePal Local Tools](../web/local-tools/README.md) to connect a trusted client to the full local server. It requires Node.js 20 or later and `--allow-local-inputs`. Add `--allow-birth-time-report` for [uncertain birth times](https://prcrecluse.github.io/fatepal/local-tools/#local_birth_time_report). Give either a fixed offset or an IANA zone for that tool. Preserve repeated instants, exclude nonexistent minutes, and distinguish stable wording from unchanged evidence. Use [the input schemas](https://prcrecluse.github.io/fatepal/local-tools/tools.json) to confirm supported languages and [the case catalog](https://prcrecluse.github.io/fatepal/local-tools/catalog.json) for versioned examples. Keep names out of requests. Never pass personal inputs to the published-example server.

[Use six timing tools and trace branch roles](local-timing.md) with `--allow-local-inputs --allow-timing` in the separate local entry. The [portable timing kit](https://github.com/PRCrecluse/fatepal/releases/download/timing-v1.0.0/FatePal-Timing-MCP-1.0.0.zip) also works with all three optional groups. The sample-only server below stays independent.

To ask a question about one known birth minute or two alternative settings, use the [optional personal report tool](local-personal-report.md). Enable it separately in the source checkout, the timing kit or Local Tools. The example server below accepts synthetic inputs only.

To reverse four pillars, inspect all twelve Zi Wei palaces or compare house systems from a local client, [enable the three chart studies](local-chart-studies.md). Read the privacy note before sharing exact times with a client.

FatePal Chart Lab MCP 1.5.0 exposes twelve read-only tools over stdio. They operate on 168 synthetic pairs, 48 Four Pillars checks and 17 birth time ranges. All three datasets are at version 1.0.0. The server accepts published IDs, fixed options, rule IDs, clock minutes within a sample and observation numbers. Personal birth details, file paths, network destinations and free-form prompts are outside its input schema.

For a supplied time, use the [separate local server](local-mcp.md). It accepts custom inputs only when explicitly enabled. It adds no tools to this server or to the desktop extension. Start with [15 synthetic examples](https://prcrecluse.github.io/fatepal/local-mcp/) and use a trusted client. The client may retain or forward your requests and results.

## How do I check the hour assumption?

The separate [FatePal MCP 1.2.0](https://github.com/PRCrecluse/fatepal-mcp/releases/tag/v1.2.0) server includes `compare_bazi_ziwei_hour`. Its [858-request scoring kit](../experiments/hour-policy/README.md) checks exact sets of placements. [Read an example](https://prcrecluse.github.io/fatepal/datasets/#mcp_checks) or [trace one of the 4,032 calls](https://prcrecluse.github.io/fatepal/datasets/#trace=FPX-025-A-2-swap-shared). Use the corresponding server for these requests. The twelve Chart Lab tools documented below have their own schemas.

## How can a client check a rule?

Choose an FPX example in the [pattern finder](https://prcrecluse.github.io/fatepal/patterns/). Call `explain_pattern` with `{"id":"FPX-021","side":"a","system":"ziwei","rule":"sun-beam-at-mao"}`. The result is `matched`. Inspect the Life palace fields and quote the engine status directly. A failed alternative can be part of a successful result. [Reproduce the evidence on disk](pattern-evidence.md) or [download 273 calls](https://prcrecluse.github.io/fatepal/patterns/requests.jsonl) with the initialization handshake.

Use `evidence.replay` for the selected rule. Resolve `evidence.fields` against the document named in `evidence.root`. Use the input Four Pillars string for BaZi. For Zi Wei and Western rules the full source chart can differ from the compact reading chart. The [81 additional times](../experiments/pattern-coverage/README.md) and personal charts use the [local source tools](local-rule-evidence.md). Keep private data out of the MCP request.

## Use the desktop extension

[Download FatePal Chart Lab MCP 1.5.0](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/fatepal-chart-lab-1.5.0.mcpb) · [SHA-256](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS) · [Manifest](../extension/manifest.json) · [Preview the requests](https://prcrecluse.github.io/fatepal/mcp/)

[Older version · FatePal Chart Lab MCP 1.4.0](https://github.com/PRCrecluse/fatepal/releases/download/mcp-v1.4.0/fatepal-chart-lab-1.4.0.mcpb) · [SHA-256](https://github.com/PRCrecluse/fatepal/releases/download/mcp-v1.4.0/SHA256SUMS) · [Preview the requests](https://prcrecluse.github.io/fatepal/mcp/)

[Archive · MCP 1.3.0](https://github.com/PRCrecluse/fatepal/releases/download/v1.2.0/fatepal-chart-lab-1.3.0.mcpb) · [Checksums](https://github.com/PRCrecluse/fatepal/releases/download/v1.2.0/SHA256SUMS) · [简体中文](../README.zh-CN.md) · [繁體中文](../README.zh-TW.md)

Import the .mcpb file in a client that supports Node-based desktop extensions. It contains the server, dependencies, fixtures and notices. No separate npm install or API key is needed for this method. Review the twelve tools before enabling them. The file is unsigned. A client may restrict unsigned extensions. Use the source configuration below in clients that support local stdio.

Try this request in your client. *Use FatePal to compare FPX-099. Report both Ascendant degrees, how many quarter-hour pairs crossed a sign boundary and which five IDs they were. Link to the exact rows and distinguish the test set from a real-world rate.*

A correct answer gives **268.8755° and 272.3361°**. The sign changes in **5 of 24** synthetic pairs. Check [FPX-099](https://prcrecluse.github.io/fatepal/data/#FPX-099), [FPX-101](https://prcrecluse.github.io/fatepal/data/#FPX-101), [FPX-110](https://prcrecluse.github.io/fatepal/data/#FPX-110), [FPX-113](https://prcrecluse.github.io/fatepal/data/#FPX-113) and [FPX-117](https://prcrecluse.github.io/fatepal/data/#FPX-117). The set deliberately selects boundary conditions.

## Connect from source

Use tag `v1.5.0` or the current main branch for rule evidence. Tag `mcp-v1.4.0` has the same twelve tools with the original pattern reply. Tag `v1.2.0` contains the previous eight tools. Tag `v1.1.0` contains seven. Tag `mcp-v1.1.0` contains the earlier six. Tag `v1.0.0` contains the original four. Install dependencies in the repository using `npm ci --ignore-scripts`. Replace the example absolute path below with the path of your checkout. Restart the client after changing the configuration.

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

For `find_cases` and `summarize_changes` the topic names are `rollover`, `solar`, `fold`, `hour`, `minutes`, `latitude` and `longitude`. Systems are `bazi`, `ziwei` and `western`. Select `a` or `b` and a chapter from 1 through 13. The [rule index](rules.md) lists the exact IDs.

In BaZi, `match` is affirmative. In Zi Wei and Western astrology, `matched` is affirmative. Keep `review` and `needs-input` distinct. For FPX-001 side B, BaZi `dominant-wood` is under review. Zi Wei `return-in-glory` needs additional information. Neither belongs in the matched lists.

## Compare birth time windows

[English](https://prcrecluse.github.io/fatepal/mcp/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/mcp/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/mcp/) · [Method and limits](../experiments/window/README.md) · [Data, hashes and attribution](https://prcrecluse.github.io/fatepal/birth-time/cases/index.json)

Ask a client to find a repeated minute in New York. Keep all occurrences, state their UTC instants and cite the records. The [published JSONL](../examples/birth-windows.jsonl) runs the seven tool calls below and two resource reads from a clean checkout.

```sh
node src/mcp.mjs < examples/birth-windows.jsonl
```

| Tool | Arguments | What to check |
| --- | --- | --- |
| `find_birth_windows` | `{"topic":"fold"}` | Three windows, FPW-003, FPW-004 and FPW-007. The last one covers a 30-minute rollback. |
| `compare_birth_window` | `{"id":"FPW-003"}` | 21 local minutes, 42 observations and 11 of the 12 fields constant across all observations. |
| `inspect_birth_minute` | `{"id":"FPW-003","time":"01:30"}` | Two offsets and two UTC instants. Hour pillar 乙丑 in both. The Midheaven moves from Taurus to Gemini. |
| `inspect_birth_minute` | `{"id":"FPW-005","time":"02:30"}` | The local minute never occurred. `gap` with empty rows is a successful lookup. `04:00` falls outside the range and yields an error. |
| `compare_window_chapter` | `{"id":"FPW-002","first":1,"second":31,"system":"bazi","chapter":4,"language":"en"}` | The English wording stays the same. The value at `/pillars/hour/stemTenGod` changes from 比肩 to 伤官. |
| `compare_window_chapter` | `{"id":"FPW-004","first":11,"second":32,"system":"ziwei","chapter":1,"language":"zh"}` | With apparent solar time, the Life palace moves from 亥 to 戌. Both the reading and its supporting fields change. |
| `compare_window_chapter` | `{"id":"FPW-014","first":1,"second":1440,"system":"ziwei","chapter":1,"language":"zh"}` | Matching endpoints obscure the twelve Life palace branches visited during the day. Check the whole interval with `compare_birth_window`. |

**Cite a row.** The [New York file](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-003.json) has both 01:30 observations at `/rows/10` and `/rows/31`. The source `row`, interval bounds and chapter `firstChange` indices start at zero. The `number` for a chapter comparison starts at one, so use 11 and 32. Minutes that cross midnight use the local date in each row. UTC dates can differ. Keep the case ID, version, URL and JSON pointers together. Verify `citation.sha256` against the original file bytes from `citation.json`, including the final newline. The server reads bundled records without fetching any URL.

**Cite an interpretation.** The chapter tool reconstructs the two charts from the archived local times, offsets and settings. Its evidence pointers resolve inside each system’s chart, separately from the record pointers in `citation.pointers`. Compare text and evidence independently. Choose `zh` for the Chinese reading or `en` for separately authored English notes. No interpolation between minute marks is performed.

**Choose a topic.** The window filters are `all`, `fold`, `gap`, `solar`, `day-boundary`, `solar-term`, `clock-difference`, `clock-split` and `full-day`. Filters overlap. `clock-difference` includes one-second offsets, while `clock-split` requires a day or two-hour boundary crossing. A time skipped in a gap has no chart. For FPW-003 and FPW-004, report the original 戊戌 and the instant-based 己亥 month together. Exact cycle onset is unavailable where those conventions disagree.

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
| `fatepal://library/birth-windows` | Window topics, summaries, downloads, limits and credits |
| `fatepal://windows/FPW-003` | Clock intervals, first chapter changes and a verifiable file digest |

Pair IDs run from FPX-001 through FPX-168. Check IDs run from FP-001 through FP-048. Window IDs run from FPW-001 through FPW-017. Pair and check results use `citation.url` and provide links for `en`, `zh-CN` and `zh-TW`. For a window, use `citation.json` for the case file and `citation.calculator` for the interactive view. Use the citation for the relevant record. Keep the original license and OpenFate credits on redistributed readings.

## Verify without an assistant

```sh
node src/mcp.mjs < examples/mcp.jsonl
```

The [seven JSON-RPC messages](../examples/mcp.jsonl) include one notification, so six responses should arrive. The original fixture exercises four tools. Compare the fourth response with `node src/cli.mjs case FPX-001`. Each successful tool returns structured content and a JSON text representation.

The [second example](../examples/library.jsonl) requests resources, a group count and a column check. Expect seven responses. The calculator, extension and datasets have separate version numbers.

```sh
node src/mcp.mjs < examples/library.jsonl
```

## Rebuild an extension

From a clean checkout with dependencies installed, generate `dist/extension`. Move any previous staging directory out of the way before rebuilding. Run the [MCPB command-line tools](https://github.com/modelcontextprotocol/mcpb) separately to package it.

```sh
node scripts/extension.mjs
npx --yes --package=@anthropic-ai/mcpb@2.1.2 mcpb validate dist/extension/manifest.json
npx --yes --package=@anthropic-ai/mcpb@2.1.2 mcpb pack dist/extension dist/fatepal-chart-lab-1.5.0.mcpb
node dist/extension/server/index.mjs < examples/library.jsonl
```

The build compares the original fixture responses from source and the bundled server. Verify the published archive against its release checksum. The archive also contains checksums for the individual files. ZIP timestamps can differ between builds.

## Example task

*Why might a 01:30 clock entry correspond to two instants in New York?*

Find `fold` cases and compare FPX-049. The clock rolled back on November 7, 2021, so the same 01:30 reading maps to 05:30 and 06:30 UTC. Preserve both. Cite the version, case ID and [time conversion guide](https://fatepal.ai/en/learn/calendar/birth-time-zone-conversion). A chart cannot determine which record was intended.

For a custom IANA zone or a four-pillar transcription, use [FatePal's separate input-checking server](https://github.com/PRCrecluse/fatepal-mcp). Its tools and request format are different.
