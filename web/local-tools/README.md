# FatePal Local Tools 1.0.0

[Run an example](https://prcrecluse.github.io/fatepal/local-tools/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/) · [Offline ZIP](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip)

FatePal Local Tools runs BaZi, Zi Wei Dou Shu and Western natal chart comparisons in a local Model Context Protocol (MCP) process. With Node.js 20 or later, you can reproduce the examples without installing dependencies or choosing a chat application. The kit has no API key, listening port, telemetry or client setup step. A client that connects to it can still save or send what you type.

## Start with synthetic data

Check the release digest against the downloaded ZIP and extract it. In that folder run these commands.

```sh
node check.mjs local_resolve_time
node check.mjs local_birth_time_report
node check.mjs
```

The first check finds two possible instants at 01:30 in New York on 7 November 2021. If your record is missing its offset, keep both. The second compares ten possible minutes on 4 April 2024 at UTC+08:00, latitude 30.25°, longitude 120° E. It uses apparent solar time, changes day at 23:00 and samples second zero. In the Chinese work example, the finding changes after 15:02 and 15:05. The final question uses one wording across ten sets of supporting fields.

| Minute range, inclusive | First action in the prompt | Second action |
| --- | --- | --- |
| 15:00–15:02 | Allocate scarce resources | Check a decision against a trusted guide |
| 15:03–15:05 | Prepare a draft others can reuse | Check a decision against a trusted guide |
| 15:06–15:09 | Prepare a draft others can reuse | Share one task equally with a colleague |

The last command runs all 18 synthetic requests and checks 71 field values or array lengths. It writes one JSON object per result to standard output and a short status to standard error. An unknown tool or failed check exits with a nonzero code. Inspect [the client](check.mjs), [the selected inputs and checks](catalog.mjs), [the minute range rules](../../experiments/time-report/METHOD.md) and [the prior transcripts](../../examples/).

These are program checks. Time spent in a segment is not the probability of a birth time. Interpretive questions are for cultural study and reflection. Never infer a personal history, reverse-engineer someone’s birth details or make decisions about a person from a chart.

## Reproduce a local time problem

The [regional examples](https://prcrecluse.github.io/fatepal/local-tools/cities.json) add 37 synthetic requests across twelve locations. The bundled client checks 249 more values or counts. The nine earlier [city walkthroughs](../guides/cities.mjs) supply their original dates, settings and alternatives. The [New York, Beijing and Taipei records](cities.mjs) are specified alongside them. All check values are pinned in [expected.json](expected.json).

| Key for `node check.mjs --city` | Question | Trace |
| --- | --- | --- |
| `new-york` | Can two occurrences of 01:30 share the same pillars? | [Compare Midheaven angles](https://prcrecluse.github.io/fatepal/local-tools/#region) |
| `beijing` | Which pillars change at the Start of Spring? | [Compare 16:26 with 16:30](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/#region) |
| `taipei` | Does a solar correction change the hour or the month? | [Compare two pairs four minutes apart](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/#region) |
| `sapporo` | How do the 23:00 and midnight crossings differ? | [Compare both sides](https://prcrecluse.github.io/fatepal/ja/local-tools/#region) |
| `busan` | Why is the solar date still in February? | [Inspect the leap day](https://prcrecluse.github.io/fatepal/ko/local-tools/#region) |
| `ho-chi-minh` | Do the rising sign and Midheaven cross together? | [Check three minutes](https://prcrecluse.github.io/fatepal/vi/local-tools/#region) |
| `jakarta` | Is 12:50 still in the Horse hour farther east? | [Change the longitude](https://prcrecluse.github.io/fatepal/id/local-tools/#region) |
| `berlin` | Which occurrence of 02:55 crosses 03:00 after solar correction? | [Replay two offsets and both clocks](https://prcrecluse.github.io/fatepal/de/local-tools/#region) |
| `cuiaba` | Which rising signs correspond to the two instants? | [Keep both offsets](https://prcrecluse.github.io/fatepal/pt-br/local-tools/#region) |
| `las-palmas` | Can 01:30 be used during a skipped hour? | [Check the gap](https://prcrecluse.github.io/fatepal/es/local-tools/#region) |
| `brest` | Which day pillar applies after the solar date changes? | [Compare two day rules](https://prcrecluse.github.io/fatepal/fr/local-tools/#region) |
| `naples` | Does an unknown time give the same result as midnight? | [Compare missing and supplied times](https://prcrecluse.github.io/fatepal/it/local-tools/#region) |

```sh
node check.mjs --city berlin
node check.mjs --city las-palmas
node check.mjs --city naples
```

Use `local_chart` for valid known instants. The gap example calls `local_resolve_time` and checks for an empty list of instants. The missing-time example calls `local_relationship` without adding an hour. Times and positions are part of the synthetic records in this section. Keep private data out of shared examples.

## Enable only the tools you need

The ZIP contains `fatepal.mjs`. The basic command below runs the local server over [stdio](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports). It waits for a client. Use `check.mjs` above if you want results immediately.

```sh
node fatepal.mjs --allow-local-inputs
```

The first flag is mandatory. A missing flag, duplicate flag or unknown option closes the process with status 2. A client must request the available tools for its own session. Optional groups may follow the first flag in any order.

| Argument | Added | Example | What to read |
| --- | ---: | --- | --- |
| `--allow-local-inputs` | 7 | [Two occurrences](https://prcrecluse.github.io/fatepal/local-tools/#local_resolve_time) | Status, UTC candidates and supported offsets |
| `--allow-personal-reports` | 1 | [Day boundary](https://prcrecluse.github.io/fatepal/local-tools/#local_personal_report) | Changed inputs and stable or changed observations |
| `--allow-chart-studies` | 3 | [Four Pillars](https://prcrecluse.github.io/fatepal/local-tools/#local_reverse_pillars) | Searched minutes, matches and occurrence |
| `--allow-timing` | 6 | [Second-level check](https://prcrecluse.github.io/fatepal/local-tools/#local_bazi_seconds) | Distinct pillars and onset times |
| `--allow-birth-time-report` | 1 | [Ten possible minutes](https://prcrecluse.github.io/fatepal/local-tools/#local_birth_time_report) | Wording, evidence and runs |

To use the basic tools and the uncertain-time report with a trusted client, supply the following process settings using its own configuration interface. Replace the two paths. Adapt the process settings to your client’s format.

```json
{
  "command": "/absolute/path/to/node",
  "args": [
    "/absolute/path/to/fatepal.mjs",
    "--allow-local-inputs",
    "--allow-birth-time-report"
  ]
}
```

Use explicit, consented inputs. Do not send names, paths, private notes or unrelated information. For an exact minute, supply the known UTC offset together with a time zone when available. For `local_birth_time_report`, provide `input.zone` alone or a fixed `input.offset`. Do not combine them. Use both endpoints to bound a range, or omit both to inspect one local date. Keep repeated minutes separate. A skipped minute has no corresponding instant.

The kit uses the [initialization handshake](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle) before [listing or calling tools](https://modelcontextprotocol.io/specification/2025-11-25/server/tools). The examples negotiate protocol 2025-11-25. Each request must fit on one UTF-8 line of up to 16 KiB. Read the error field and the tool’s error flag before using a response. The server identifies itself as `fatepal-local`, application 1.5.0. The independent distribution has tag `local-guide-v1.0.0`.

## Pick the correct interface

- The [public example server](../../docs/agents.md) has 12 tools for published examples. It does not take personal chart input.
- The [original local download](../../docs/local-mcp.md) keeps seven tools. The [timing kit](../../docs/local-timing.md) supports up to 17. Those packages retain their own filenames and commands.
- Local Tools provides all 18 through one server. The downloadable guides explain examples in twelve editions. Interface language, original chart symbols and the languages supported by each request are distinct. Consult the input schema for the chosen tool.

## Cite a result

1. Find a question in the [answer index](https://prcrecluse.github.io/fatepal/local-tools/answers.json). Each entry links to a versioned source line and a localizable example.
2. Follow its `example` pointer in the [case catalog](https://prcrecluse.github.io/fatepal/local-tools/catalog.json). Compare the replay digest with the bytes of the four-line example. This transcript uses the original call ID. The combined file renumbers calls to avoid collisions.
3. Use the [tool schema](https://prcrecluse.github.io/fatepal/local-tools/tools.json) and point to the fields under `result.structuredContent`. For `count` take the array length. Decode `~1` as a slash and `~0` as a tilde in JSON Pointers. The chapter example includes field names that contain slashes.
4. State which input, offset or time zone, day rule, software version and engine were used. Record the Node time-zone database version when comparing historical times. Do not publish personal details in a citation.

For example, in [the English relationship chapter](https://prcrecluse.github.io/fatepal/local-tools/#local_compare_chapter), `/readings/en/changed/reading` is false and `/readings/en/changed/evidence` is true. The [request](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L14) changes 09:37 to 13:37. A quote from the chapter alone would miss the change.

## Build from source

Run from a fresh checkout of the tag with Node.js 20 or newer. The build checks all 18 synthetic answers against the source server, verifies the tool list, tests refused combinations and starts the bundled client. The generated directory includes its own `SHA256SUMS`. The build requires a new output directory.

```sh
npm ci --ignore-scripts
node --test test/local-tools-guide.test.mjs
node scripts/local-guide.mjs
node dist/FatePal-Local-Tools-1.0.0/check.mjs local_compare_chapter
```

To make the ZIP, run `python3 web/local-tools/pack.py` from the same checkout. The standard-library packer checks the build manifest, refuses to replace an existing ZIP, uses fixed timestamps and reads back every entry. The digest is printed for the ZIP under `dist/`.

The [site generator](../../scripts/local-tools-site.mjs) uses the same checked cases, language files, self-contained CSS and script. It writes one HTML page and one Markdown file per edition. [Credits and permissions](NOTICE.md) apply to all editions and offline copies.
