# What if you only know an approximate birth time?

[Download a local MCP request](https://prcrecluse.github.io/fatepal/mcp/) · [Case URLs and byte digests](https://prcrecluse.github.io/fatepal/birth-time/cases/index.json) · [Compare a chapter at two instants](../../docs/agents.md#compare-birth-time-windows)

[Open the calculator](https://prcrecluse.github.io/fatepal/birth-time/) · [出生时间范围对照](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/) · [出生時段比對](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/)

FatePal compares every whole local minute in a birth time range. It retains both occurrences of a repeated minute and leaves a skipped minute empty. You can compare BaZi (Four Pillars), Zi Wei Dou Shu and Western astrology for the same UTC instant. The [browser calculator](https://prcrecluse.github.io/fatepal/birth-time/) works in a single downloaded HTML file. Local calculations use a dedicated worker. Inputs stay out of the URL and the application does not save them.

**Example.** A birth record says 22:45–23:15 on 29 February 2024, Shanghai time, 120° E and 30.25° N. At 23:00 the hour becomes 甲子. The change of day depends on the selected convention.

| Comparison | [FPW-001, change day at 23:00](https://prcrecluse.github.io/fatepal/birth-time/#FPW-001) | [FPW-002, change day at midnight](https://prcrecluse.github.io/fatepal/birth-time/#FPW-002) |
| --- | --- | --- |
| Sampled instants | 31 | 31 |
| Day pillar at 23:00 | 甲子 | 癸亥 |
| Hour pillar at 23:00 | 甲子 | 甲子 |
| Zi Wei placement date at 23:00 | 1 March | 29 February |
| Unchanged labels | 6 of 12 | 9 of 12 |

The engine takes the stem for the 23:00 hour from the next day in both runs. One unchanged label can therefore conceal a change in its interpretation. The [Ten Gods table](https://prcrecluse.github.io/fatepal/pillars/#FPB-JIA-01) shows how a day stem changes the role of a visible stem.

## Reproduce a comparison

Use Node 20 or newer with full ICU. From the repository root run the following commands.

```sh
npm ci --ignore-scripts
node experiments/window/run.mjs FPW-003 > rollback.json
node experiments/window/run.mjs
python3 -B experiments/window/check.py
```

The third line reruns all 17 cases and compares four files byte for byte. `--write` deliberately replaces generated fixtures, so use it only to regenerate a study. The Python check independently enumerates both clock folds with [zoneinfo](https://docs.python.org/3/library/zoneinfo.html) and checks the UTC order, coverage and field counts. It needs Python 3.10+ with IANA time zone data. The separate [DE421 verification](reference/README.md) checks the astronomy and calendar consequences with its own code and lists the shared dependencies.

You can supply one input on standard input. The following 31-minute example crosses midnight in Taipei. No API key is required. Redirect output to a private location for a personal record.

```sh
node experiments/window/run.mjs - <<'JSON'
{"date":"2024-02-29","from":"23:45","to":"00:15","zone":"Asia/Taipei","longitude":121.5654,"latitude":25.033,"gender":"female","solar":false,"midnight":true}
JSON
```

To build the single-file UI locally, run `npm run build` followed by `node scripts/site.mjs`. Open `dist/site/birth-time/index.html`, `dist/site/zh-cn/birth-time/index.html` or `dist/site/zh-tw/birth-time/index.html`. Each language includes all calculator logic and embedded license notices. External source links require a connection.

## Read the results

1. Enter the local Gregorian date in 1901–2098. Start and end are inclusive `HH:mm` labels at second zero. Equal labels request one local minute. An earlier end advances to the next date. The entire window must remain in range. At most 1,440 local labels are considered.
2. Choose a named `zone` such as `America/New_York` or an `offset` in decimal hours, such as `5.75`. A fixed offset applies at every minute. Zone results depend on the installed [IANA time zone database](https://www.iana.org/time-zones). East longitude and north latitude are positive. `gender` selects a traditional cycle convention. `solar` controls apparent solar correction for BaZi and Zi Wei. `midnight` chooses between a day beginning at 00:00 (true) or 23:00 (false).
3. The [civil time resolver](../../vendor/fatepal/civil-time.mjs) keeps each matching UTC instant. An offset with seconds or outside −12 to +14 hours stays in `clock.unsupported`. `stats.quality` reports `partial` in that case, even if other instants were calculable. `gap` and `one` denote insufficient samples. A stability count requires at least two observations.
4. The twelve categorical labels are the four pillars, Zi Wei placement date, Life and Body branches, Life palace stars, and the signs of the Ascendant, Midheaven, Sun and Moon. Degrees, cycle timing, interpretation text and rule status have separate comparisons. An interval starts when a label, UTC offset, occurrence or number of candidates changes, or UTC minutes cease to be adjacent. Rows and interval endpoints in files use zero-based indices. The interface counts from one.
5. For every chapter, `firstChange` records the earliest differing row relative to the first observation. `reading` and `evidence` track Chinese text before character conversion and its cited values. `english` and `englishEvidence` track the corresponding English note and its own citations. A null index means no difference was observed. The separate 147 rule counts refer to statuses. The 83 Zi Wei rules also have a [natal evidence reader](../../src/ziwei-evidence.mjs). A rule that needs life events remains unresolved until those observations are supplied by the caller.
6. Export Markdown for the chosen chapter, rule and comparison tables, CSV for all calculated minutes, or JSON for the scan and selected details. Markdown and JSON contain the input time, coordinates and settings. CSV contains the clock values and chart results. Keep personal downloads private.

## What breaks an endpoint-only check?

- [A whole day, FPW-014](https://prcrecluse.github.io/fatepal/birth-time/#FPW-014) has the same 寅 Life branch at 00:00 and 23:59. Its intermediate minutes visit all twelve branches. The combined labels give 36 intervals.
- [New York rollback, FPW-003](https://prcrecluse.github.io/fatepal/birth-time/#FPW-003) repeats 21 local minutes. Two offsets produce 42 instants. [FPW-004](https://prcrecluse.github.io/fatepal/birth-time/#FPW-004) reuses those instants with apparent solar correction. Both show the engine month 戊戌 and the UTC-based month 己亥. The 84 affected rows share 42 UTC instants. Cycle timing is unavailable for those rows and the cycle fields remain empty.
- [FPW-005](https://prcrecluse.github.io/fatepal/birth-time/#FPW-005) keeps only 11 instants from 71 local labels. [FPW-006](https://prcrecluse.github.io/fatepal/birth-time/#FPW-006) has no valid instant. [Lord Howe](https://prcrecluse.github.io/fatepal/birth-time/#FPW-007) changes clocks by half an hour. [Apia](https://prcrecluse.github.io/fatepal/birth-time/#FPW-012) skipped 30 December 2011. The [IANA source](https://data.iana.org/time-zones/tzdb/australasia) records both transitions.
- At the [start of spring, FPW-010](https://prcrecluse.github.io/fatepal/birth-time/#FPW-010), the last whole-minute sample before the crossing is 16:27 local time and the first after it is 16:28. The independent solar longitude calculation places the crossing between them.
- In [FPW-015](https://prcrecluse.github.io/fatepal/birth-time/#FPW-015) the BaZi engine wraps the longitude correction across the date line. Zi Wei retains the unwrapped correction. In [FPW-016](https://prcrecluse.github.io/fatepal/birth-time/#FPW-016) the readings 22:59:59 and 23:00:00 cross the selected day and hour boundaries. [FPW-017](https://prcrecluse.github.io/fatepal/birth-time/#FPW-017) crosses midnight within the same two-hour period. The stored values preserve both clocks. An alternate shared solar clock gives 69 intervals in place of 71. See the [sensitivity check](reference/README.md).

## Data and scope

Study 1.0.0 contains 17 synthetic windows with 3,320 requested clock labels, 1,551 skipped minutes, 72 repeated minutes and **1,841 observed rows at 1,716 distinct UTC instants**. Repeated UTC instants across examples are intentional. Keep related windows together when evaluating a model to avoid leakage. Sample fractions describe this deliberately selected set. They cannot establish an unknown birth time or a probability of real events.

| File | Contents |
| --- | --- |
| [Input examples](examples.mjs) | Times, settings, coordinates and zone names |
| [Summary](summary.json) | Totals, settings, distinct labels and chapter counts for each case |
| [Observations](observations.csv) | 36 columns. Clock labels, numeric offset text, UTC, fold occurrence, chart labels, angles, two clock readings, term check and cycle fields |
| [Changes](changes.jsonl) | 17 lines with local gaps, folds, counters, interval endpoints and first chapter differences |
| [Checksums](SHA256SUMS) | SHA-256 for the three study files |
| [Windows Parquet](parquet/windows.parquet) and [observations Parquet](parquet/observations.parquet) | [Hugging Face Datasets example](../../huggingface/windows/README.md) with [binary checksums](parquet/SHA256SUMS) |
| [Raw clock and label comparison](scan.mjs) | Range validation, candidate ordering, sampling and comparison logic |
| [Detailed comparisons](../../examples/comparison-details.mjs) | Four pairs covering direction, nominal ages and day–hour relationships |

`clockDeltaSeconds` is the Zi Wei clock minus the BaZi clock. `daySplit` and `hourSplit` are 0 or 1. The day test uses the selected day convention. `instantYear` and `instantMonth` come from the calendar table at the same UTC instant. `onsetStatus` is `CALCULATED` or `UNAVAILABLE`. When the latter is returned, read `onsetReason` and leave `cycleStart`, `cycleDirection` and `firstCycle` empty. A time zone update may change historical results. Check the local runtime and the fixture version before regenerating.

FatePal contributors wrote the comparison, display and verification code under [MIT](../../LICENSE). The rows and adapted readings use [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) with attribution to OpenFate. Retain the [original source credits](../../NOTICE.md) and [study change notice](NOTICE.md). The study covers chart conventions for cultural learning. It does not validate predictive claims.
