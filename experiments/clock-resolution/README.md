# Can a Four Pillars search miss a whole interval?

English · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [Four Pillars search](../pillar-reverse/README.md)

At 16:35 on 4 February 2024, a forward calculation gives **甲辰 丙寅 戊戌 庚申**. A search at the start of every hour of 2024 returns no candidate for those pillars. How can both results hold?

In the calendar used here, the year and month change at Lichun (立春, Start of Spring) between the 16:27 and 16:28 readings. The day and hour stay at 戊戌 and 庚申 until the hour pillar changes at 17:00. The later combination fits 32 whole minutes, all between two consecutive hourly samples.

| Four Pillars in year, month, day and hour order | Hourly matches | Matching minutes on 4 February, inclusive | Count | Matches at 16:35 |
| --- | --- | --- | ---: | --- |
| [癸卯 乙丑 戊戌 庚申](before.json) | 15:00, 16:00 | 15:00–16:27 | 88 | No |
| [甲辰 丙寅 戊戌 庚申](after.json) | None | 16:28–16:59 | 32 | Yes |

Together the two rows cover all 120 minutes of the Shen hour. An empty hourly result rules out only the sampled instants. It cannot identify a birth time or disprove a record made between those instants.

Each sample is taken at second zero. For this date, the [FPW-010 clock check](../window/reference/README.md) places the 315° crossing near 16:27:07.59 at UTC+08:00. The calendar table gives 16:27:07. The first matching minute sample is 16:28:00. A record later in the 16:27 minute requires a check at its actual second.

## Reproduce the two rows

From the FatePal repository root with the [locked dependencies](../../package-lock.json) installed, run these read-only commands offline. The first prints a compact check. The other two show both complete searches.

```sh
node experiments/clock-resolution/verify.mjs
node experiments/pillar-reverse/run.mjs < experiments/clock-resolution/before.json
node experiments/pillar-reverse/run.mjs < experiments/clock-resolution/after.json
```

Both inputs cover 1 January 00:00 through 31 December 23:59, 2024. Use civil time, UTC+08:00, longitude 120° E, no daylight adjustment, no solar correction and a day change at 23:00. The OpenFate [reverse tool](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L87-L93) accepts pillars, years, day boundary and a limit. Its clock labels carry no offset or longitude. We set both years to 2024, `dayBoundaryMode` to `ZI_HOUR_23` and `limit` to 100. The minute search and forward checks supply the location and offset where applicable. Forward checks use `female` for the required cycle setting. FatePal also supplies latitude 0° to its full chart adapter. Neither selects the four pillars here.

The [hourly loop](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L136-L184) checks 8,784 civil labels at minute and second zero. The [minute search](../pillar-reverse/index.mjs) covers 527,040 local minutes per query at second zero. It skips further work in an hour when its day or hour pillar already rules out a match. Every remaining minute gets a full pillar check. The verifier also calculates all 122 minutes from 14:59 to 17:00 directly, including both neighbors. The [earlier short window](../pillar-reverse/verify.mjs) uses midnight rollover and stops at 16:45, so it contains just 18 of the later matches. Both day rules agree that afternoon.

## Inspect or replay the OpenFate messages

[Recorded exchanges](observations.json) include both original reverse requests and replies, the full [forward calculation](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L249-L269) at 16:35, and an index of 34 actual forward replies from 16:27 through 17:00 with SHA-256 digests. Look at `result.structuredContent.data.matches` and `result.structuredContent.data.chart.pillars`. The default check uses these fixtures and the local engine. It does not start an MCP server.

For a fresh stdio replay, set `OPENFATE_MCP` to a trusted, already built [OpenFate MCP 0.8.0 checkout](https://github.com/openfate-ai/openfate-mcp/tree/610e1ede20f245992b64cdfe11660e7d6a124d74). The optional pipeline below was tested with Node 26.13.1 and TypeScript 5.9.3. Only the middle command runs the upstream server.

```sh
node experiments/clock-resolution/verify.mjs --emit-requests |
  (cd "$OPENFATE_MCP" && node --permission --allow-fs-read="$PWD" dist/stdio.js) |
  node experiments/clock-resolution/verify.mjs --check-replies
```

The replay checks 2 reverse calls and 34 forward calls. `byteIdenticalReplies` counts responses with the same serialized bytes, including the original request ID and final LF. Field order alone can change a digest. Use only the supplied synthetic data, since a client may retain messages.

Both searches use [OpenFate BaZi Engine 2.2.0](https://github.com/openfate-ai/bazi-engine/blob/185d5177e1c4403110de3fc3e3b1d46e50220309/src/core/pillars.ts#L142-L182) with lunar-javascript 1.7.7. This checks the sampling interval within one calendar implementation. It supplies neither an external calendar reference nor the exact second of the crossing.

[MIT code](../../LICENSE) by FatePal contributors. The examples, explanations and recorded observations follow the [project credits](../../NOTICE.md) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit FatePal contributors, OpenFate Engineering, OpenFate and 6tail. The tables group calculated values into civil-time intervals and retain the upstream attribution in the recorded replies.
