# FatePal Local Tools 1.0.0

This ZIP contains a local stdio MCP server, a client for synthetic examples and 18 reproducible requests. Use Node.js 20 or newer. Open `guide/index.html` in a browser to use the localized guides without a connection. For the commands below, open a terminal in the extracted folder. No npm install, API key or network connection is needed.

## Try a single example

```sh
node check.mjs local_birth_time_report
```

Ten possible minutes in the example yield three versions of the finding. The last question keeps its text but its evidence takes ten different forms. Check `prompts[1]` and `prompts[4]` in the structured output. Run `node check.mjs` for every example. The client waits for initialization, checks the enabled tools and prints one JSON object per example. A mismatch exits with a nonzero status. The check program accepts only the bundled tool names and city keys.

## Compare a city

Run `node check.mjs --city berlin` to compare both occurrences of 02:55 and the corresponding solar clocks. Use `node check.mjs --city las-palmas` to see a skipped minute, or `node check.mjs --city naples` to compare a missing time with midnight. Every local guide includes the corresponding city command. The separate `cities.json` catalog lists 37 requests and 249 checked field values or counts for 12 places.

## Use your own client

Point a trusted stdio client at the absolute path to Node. Pass the absolute path to `fatepal.mjs` as its first argument, then `--allow-local-inputs` for seven tools. Enable only the groups you use.

| Extra argument | Additional tools |
| --- | --- |
| `--allow-personal-reports` | 1 personal comparison |
| `--allow-chart-studies` | 3 chart studies |
| `--allow-timing` | 6 timing studies |
| `--allow-birth-time-report` | 1 report across possible minutes |

The server exits unless you explicitly enable local inputs. A client may log, retain or forward inputs and outputs. Use only information supplied with consent. Never pass names, account details, paths or free text. A repeated local time has multiple possible instants. Keep each until the offset is known. A skipped time has none. Do not infer a birth time. These readings are for cultural study and reflection.

## Inspect or cite a result

- [Local guide](https://prcrecluse.github.io/fatepal/local-tools/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/)
- `tools.json` holds input schemas. `catalog.json` identifies the minimum flags, request, source line, JSON Pointers and expected values. Each pointer starts at `result.structuredContent`. An operation of `count` takes the length of an array. The JSONL files are transcripts for replay. Use `check.mjs` for an interactive handshake.
- Record the tool, example source and input settings. The distribution is `local-guide-v1.0.0`. The shared application reports `1.5.0`. Time-zone database versions can vary by Node build.
- Code is MIT. Keep `NOTICE.md`, `credits` and `THIRD-PARTY.txt`. Adapted readings and example data are CC BY 4.0. [Source and build instructions](https://github.com/PRCrecluse/fatepal/tree/local-guide-v1.0.0/web/local-tools).
