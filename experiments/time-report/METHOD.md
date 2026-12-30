# Reading a range of possible birth times

The [calculator](https://prcrecluse.github.io/fatepal/birth-time-report/) asks which parts of a personal report survive a change of birth time. The unit is one actual instant corresponding to second zero of a local minute. The [ten-minute example](../../examples/birth-time-report.json) is a small way to test a boundary. All records in this study are synthetic.

[Overview](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [Sources and reuse](NOTICE.md)

## Inputs

Pass a single JSON object to [the command line](cli.mjs) on standard input. The default output is JSON. Input must fit in 4,096 UTF-8 bytes. Unknown fields, duplicate keys and ambiguous clock settings fail. The JavaScript entry point `timeReport({ input, topic, language })` accepts the same fields. A local MCP client must also specify the language.

| Field | Value |
| --- | --- |
| `topic` | `work` for a handover, `connection` for an agreement, `rhythm` for taking a break |
| `language` | `en`, `zh-CN` or `zh-TW`. CLI and JavaScript use `zh-CN` if omitted. The alias `zh` selects Simplified Chinese. |
| `input.date` | A Gregorian date in `YYYY-MM-DD` form, from 1901-01-01 through 2098-12-31. The last date must also be in range. |
| `input.from` and `input.to` | Supply both as 24-hour `HH:mm` strings or omit both for 00:00–23:59. Both endpoints count. A strictly earlier end falls on the next date. Equal endpoints select one clock label. |
| `input.zone` or `input.offset` | Exactly one. Use an IANA name such as `America/New_York` for civil time changes. A fixed offset is a number of hours east of UTC in whole minutes from −12 to +14. For example, 5.75 means UTC+05:45. |
| `input.longitude` and `input.latitude` | Decimal degrees. East and north are positive. Longitude includes ±180°. Latitude excludes the poles. |
| `input.gender` | `female` or `male` for the engines' cycle rules. Set it explicitly. |
| `input.solar` | `true` uses each Chinese chart engine's apparent solar clock. `false` keeps civil time. |
| `input.midnight` | `true` starts the day at 00:00. `false` starts it at 23:00 on the relevant chart clock. |

The Western chart uses the UTC instant, location, whole-sign houses and a 6° orb. The two Chinese chart clocks can differ by seconds near a boundary. [The term check](../../src/timing.mjs) looks up the actual instant on a separate table expressed in UTC+08:00. It reports a disagreement without overwriting a pillar. In the CSV, `clock_delta_seconds` is Zi Wei clock minus BaZi clock. `term_differences` identifies the affected year or month. These checks say nothing about an event in a person's life.

## How to count the possible times

[The resolver](../window/scan.mjs) keeps all instants that round-trip to each wall label. The `clock` object counts missing labels as `skipped` and additional occurrences as `extra`. `repeated` counts labels with multiple occurrences. Historic offsets that cannot be passed to a whole-minute chart appear in `unsupported`. For every successful result,

```text
slots.length + clock.unsupported.length = clock.wallMinutes - clock.skipped + clock.extra
```

The `slots` array is ordered by UTC. Its indexes start at zero. The occurrence number within a repeated wall label starts at one. On a spring clock change, a gap has no possible instant. On a fall clock change, one local time may have two UTC entries. Neither gets extra weight. The browser may report a null time-zone database version. Record the runtime or use a pinned Node installation to reproduce historical offsets.

| Result status | Meaning |
| --- | --- |
| `compared` | At least two possible instants were calculated and none were unsupported. |
| `one` | Only one possible instant was calculated. There is no comparison. |
| `gap` | No instant maps to the supplied interval. No report was invented for a nearby minute. |
| `partial` | At least one actual instant had an unsupported offset. This takes precedence even if zero charts could be computed. No claim covers the whole interval. |

An engine or evidence check failure stops the calculation. It cannot silently drop the failed minute from a result.

## How to read the evidence

In `fatepal-birth-time-report/1`, each slot points to `states[slot.state]`. The shared state stores the five texts, topic-specific labels and values and the cited fields. [The calculator](observe.mjs) recomputes the clocks, pillars and Western chart at each instant. Zi Wei placement can be reused within this call for the same placement date and branch. The report grouping key includes the pillars, placement, house system, ascendant sign, Midheaven sign and each body's sign and house. Every cited field is still checked at each instant. The moving longitude `/midheaven/longitude` is resolved from the slot's `mcLongitude`. Copying just a group's first minute loses this distinction.

Each prompt takes evidence from **every cited field in the sections below**, including fields that do not affect its exact phrasing. This intentionally conservative check can flag a change even if the prompt needs only a subset. The sections come from [the original personal report](../../src/personal-report-themes.mjs).

| Prompt ID | Work | Connection | Rhythm |
| --- | --- | --- | --- |
| `opening` | Zi Wei | Zi Wei | BaZi |
| `finding` | BaZi | BaZi and Western | Western |
| `alternative` | Zi Wei | BaZi | Zi Wei |
| `check1` | BaZi | BaZi | BaZi |
| `check2` | Western | Zi Wei | BaZi |

For each prompt, `distinct` counts exact texts. `bases` counts distinct ordered lists of chart pointers and values for the contributing systems. A changed pointer counts even if the printed value matches. On a compared interval, `conditional` means the text varies, `sources` means only the cited fields vary, and `stable` means both agree. The status of an individual chart field checks only its own displayed value.

`runs` counts consecutive spans for the displayed text or value. Runs split on a change of offset, occurrence number or candidate count, or a break in UTC continuity. `track(result, 'check2', true)` also splits on changes of evidence. In the [three-minute example](https://prcrecluse.github.io/fatepal/birth-time-report/#three), the counts for that prompt are one distinct text, one wording run and three evidence runs.

### Which chart fields are shown?

`pillars` is in year, month, day, hour order. The four components are separately addressable as `year`, `month`, `day` and `hour`. `placement` is the Zi Wei placement date. The other columns in the minute CSV are local to a topic.

| ID | Work | Connection | Rhythm |
| --- | --- | --- | --- |
| `f0` | Day stem | Day and hour branches | Day pillar |
| `f1` | Month stem and role | Selected branch relation | Principal hidden stem in the day branch |
| `f2` | Hour stem and role | Other direct links | Hour stem and role |
| `f3` | Career palace and branch | Partnership palace and branch | Inner life palace and branch |
| `f4` | Principal stars used | Principal stars used | Principal stars used |
| `f5` | Transformations in the palace | Transformations in the palace | Transformations in the palace |
| `f6` | Transformations opposite | Transformations opposite | Transformations opposite |
| `f7` | Midheaven | Venus | Moon |
| `f8` | Midheaven longitude | Mercury | Saturn |
| `f9` | Whole-sign house 10 | Absent | Absent |

[The selectors](view.mjs) also work on saved JSON. Use `valueAt(result, i, id)` for the displayed text, `evidenceAt(result, i, 'western')` for resolved citations and `compare(result, i, j)` for the differences between any two rows. `reportAt(result, i)` uses the full calculator and checks the selected instant, clocks, prompts and fields again. The suggested `focus` pair illustrates a boundary. It ranks year, month, day, repeated local label and hour changes in that order. A user can inspect every row. This choice cannot establish a likely birth time.

[The separate exercise](exercise.mjs) is present only for `compared`. For work it uses just the day stem, month stem and their role. For connection it tests Mercury's sign first, then Venus. For rhythm it tests the Moon first, then Saturn. It keeps the first fixed source. When none stays fixed, the exercise shows each variant of the first source with its own intervals. The exercise is never added to the five-prompt total.

## How to reproduce the 225 decisions

Use the [locked installation](README.md#run-locally) from the repository root. These commands use only local inputs after installation.

```sh
node experiments/time-report/evaluate.mjs --check
node experiments/time-report/replay.mjs qingming en
node experiments/time-report/replay.mjs FPW-003,FPW-004 zh-TW
```

[decisions.csv](decisions.csv) contains one row per `case`, `topic` and `line`. The 17 [source windows](../window/README.md) include two gaps, FPW-006 and FPW-012. The remaining 15 give 225 rows across three topics and five prompts. `systems` uses a plus sign for joint evidence. `instants` counts slots. The three `texts_*` columns count distinct strings within each language. The evaluator requires the same status, number of evidence sets and first witnesses in all three editions. `bases` and `status` have the meanings above. `first_other_text` and `first_other_basis` are zero-based slot indexes of the first difference from row zero. Empty cells mean no difference. These are two distinct tests. The table differs from the app's per-minute export.

For a direct replay, use all 33 [fixtures](cases.mjs) with Node 26.13.1 and time-zone data 2026e. They extend the 17 windows with 16 examples including full dates, a leap day, a 45-minute offset, clock changes, historical seconds and the last day of 1999. Some intervals overlap by design. The full run may take an hour or more. Each line records the input ID, counts and a SHA-256 digest of the ordered observations. It compares every supported minute with the original single-time code and also queries the [pillar index](../pillar-index/README.md) where its conventions match.

```sh
for language in en zh-CN zh-TW
do
  node experiments/time-report/replay.mjs all "$language"
done
```

### Can I check the UTC instants with another implementation?

[zonecheck.py](zonecheck.py) uses the Python standard library and calls Node to read the same 33 fixture schedules. Run `python3 -IB experiments/time-report/zonecheck.py` with Python 3.9 or later and a local IANA database. Python tries both values of `fold`, converts to UTC and back, and rejects candidates if the wall time or occurrence changes. The check compares the ordered supported instants, UTC offsets, occurrence numbers, unsupported instants, and counts. It uses a separate implementation of the conversion. Both runtimes may rely on the same IANA rules.

In the reference run, 19,220 labels minus 1,611 skipped labels plus 202 additional occurrences gave 17,811 instants. Of these, 41 historical offsets contained seconds. The charts cover 17,770 instants. These totals count each test case separately. Different historical rules can change them. This is a check of the schedules, independent of the personal readings.

### Compare the omitted-hour interface

The separate [OpenFate MCP comparison](pair.json) uses three of these dates in civil time. Build the pinned second checkout following [the stdio instructions](../stdio-comparison/README.md#run-from-trusted-source-copies). Only run code you have reviewed. Pass the absolute path and compare the new JSON with the recorded version.

```sh
node experiments/time-report/pair.mjs /absolute/path/to/openfate-mcp > pair-local.json
cmp pair-local.json experiments/time-report/pair.json
```

The two tools share a BaZi engine. This checks the interface, the omitted-hour behavior, four pillars and day–hour evidence. It cannot establish that the underlying calculation is correct independently.

## Check the Hugging Face tables offline

Use local Parquet files with [Hugging Face Datasets](https://github.com/huggingface/datasets). With Python, `datasets==5.2.0` and `pyarrow==27.0.0` installed, the first command uses the [included Windows files](../window/parquet/). The second also checks an extracted copy of `intervals.parquet` from the [Pillar Index data release](https://github.com/PRCrecluse/fatepal/releases/tag/pillar-index-v1.0.0). Adjust that local path to match where you unpacked the file. Neither command needs a Hub account.

```sh
python3 -IB experiments/time-report/hub.py
python3 -IB experiments/time-report/hub.py --index ./intervals.parquet
```

The [checker](hub.py) joins on the window ID and row index. It compares 15 columns on 1,841 observations, or 27,615 values. It separately checks 1,538 rows at longitude 120° E and UTC+08:00 against the corresponding interval and clock policy in the index. Row counts here describe synthetic fixtures. They do not count people or estimate the odds of a result.

Reports and local exports can reveal dates, locations and combinations of chart fields. Keep user-supplied files private. When sharing a bug report, replace personal input with a synthetic case.
