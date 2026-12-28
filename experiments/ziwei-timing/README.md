# Reproduce the Zi Wei calendar comparisons

The [worked example in three languages](../../docs/ziwei-timing.md) follows one natal chart through a leap month. These scripts test which calendar conventions and sources produce its results. They run against local, pinned software. They do not test any website or measure predictive accuracy.

## Rebuild the checks

Use Node 20 or later with the dependencies in [the lockfile](../../package-lock.json) already installed. Run the commands separately from the repository root. The original iztro engine has process-wide settings.

```sh
node --test --test-concurrency=1 test/ziwei-timing.test.mjs test/ziwei-palace.test.mjs test/ziwei-study.test.mjs
node experiments/ziwei-timing/verify.mjs
node experiments/ziwei-timing/verify-limits.mjs
```

[verify.mjs](verify.mjs) replays both sides of all 168 synthetic pairs. Each full natal document from the public SDK must equal the document from the [Chart Lab palace reader](../../src/ziwei-palace.mjs). The verifier calls iztro’s native `astro.bySolar(...).horoscope(date, 6)` separately and compares the four moving layers. It reads the same installed calendar and tables as the new code. Agreement tests implementation consistency under one profile.

| Unit | Checked result |
| --- | ---: |
| Natal documents, counting both sides even when placements coincide | 336 |
| Target evaluations at placement, 2025-08-08, 2025-08-09 and 2026-02-17 | 1,344 |
| Moving layers checked for Life index, pair, carrier names and all palace names | 5,376 |
| Marks checked back to a star name, natal value and table entry, including the natal layer | 26,880 |
| Mark occurrences whose star has no birth-year mark | 13,473 |
| Mark occurrences with a different non-null birth-year mark | 3,881 |
| Evaluations in which small limit and month have the same pair but different Life indices | 90 |

A separate pass checks all 366 dates from 2025-03-01 through 2026-03-01. Two first days of lunar months leave every moving layer unchanged. This extra pass is outside the counts above.

[verify-limits.mjs](verify-limits.mjs) uses 24 additional synthetic charts. For each birth year from 1901 through 1912, it uses June 15 at 09:37 UTC+08:00 and both cycle directions. July 1 in successive years covers nominal ages 1–126. Across 3,024 dates, the small limit is outside its table 144 times and the decade 72 times. The counts can overlap. The sweep includes all twelve birth branches, all five classes and 72 childhood rows. It also checks 9,072 English and Chinese renderings for missing values.

## What the public interfaces expose

| Local baseline | Testable scope |
| --- | --- |
| [OpenFate MCP 0.8.0, commit 610e1ed](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/natal-tools.ts#L257-L286) | `calculate_ziwei_chart` returns the full natal document, including decade ranges. `inspect_ziwei_palace` reads a natal position. `detect_ziwei_patterns` evaluates named rules. `read_ziwei_chapter` uses a sample ID. An extra `targetDate` on the natal call returns `isError`. |
| [OpenFate Zi Wei SDK 0.3.0, commit 9461860](https://github.com/openfate-ai/ziwei-engine/tree/94618605bd2cd21cc8cee7aaba0dfdf28e14fa42) | The public SDK exposes `calculateZiweiChart` along with inspection, rule and reading methods. Its [cycle checks](../../vendor/openfate/ziwei-engine/src/patterns.cjs) include `wind-cloud`, which looks for a qualifying year inside a decade, and `water-stars`, which uses supplied outcomes. These checks answer specific rule questions. |
| [Chart Lab’s existing Zi Wei study](../ziwei/README.md) | Its fixed cases use the default iztro placement profile in a separate process. The [palace reader](../../src/ziwei-palace.mjs) uses the OpenFate Zhongzhou natal profile. |
| [Date comparison](../../src/ziwei-timing.mjs) | Accepts the full Zhongzhou document plus a chosen date or interval. It exposes the active decade or childhood row, small limit, year and month together with the birth-year marks. The existing MCP servers and SDK entry points are unchanged. |

### Optional offline MCP replay

Use a trusted, local build of that exact upstream commit with its own locked dependencies. Set `OPENFATE_MCP` to its directory. The [requests](upstream.jsonl) contain only a published synthetic input. Pipe responses directly into the [checker](check-upstream.mjs). The checker reads at most 256 KiB and matches six replies by ID, so worker completion order can vary.

```sh
node "$OPENFATE_MCP/dist/stdio.js" < experiments/ziwei-timing/upstream.jsonl | node experiments/ziwei-timing/check-upstream.mjs
```

The checker compares the full natal response, the SDK’s fields for palace 11 and the `wind-cloud` decision. It expects rejection of the extra natal argument. The five indices `11, 1, 5, 3, 9` are then calculated locally **from the successful natal response**. The optional upstream server is separate. Only its synthetic request transcript is included here.

## Rules and limits

- The [OpenFate clock and chart adapter](../../vendor/openfate/ziwei-engine/src/chart.cjs) sets Zhongzhou placement, `normal` year, age and horoscope divisions, and forward day division. It resolves the effective birth date before calling iztro with an hour index in 0–11. Reusing the raw document keeps solar correction and 23:00 rollover from being applied twice. The [profile notice](../../vendor/openfate/ziwei-engine/NOTICE.md) specifies the package’s default transformation table.
- [FunctionalAstrolabe.js](../../vendor/openfate/ziwei-engine/vendor/iztro/lib/astro/FunctionalAstrolabe.js) supplies the reference age, childhood and month logic. In the normal profile, nominal age advances at Lunar New Year. The month index uses birth and target lunar month numbers with separate leap adjustments. The month stem and branch come from `lunar-lite/lib/ganzhi.js` with `year` and `month` both set to `normal`. Hour index 6 is a fixed argument for these date-level labels. No target birth time, daily layer or hourly layer is inferred.
- [palace.js](../../vendor/openfate/ziwei-engine/vendor/iztro/lib/astro/palace.js) builds twelve ten-age decade ranges. The five classes start at ages 2–6. Before the first range, the reference walks Life, Wealth, Health, Partnership and Inner life as needed. The small limit instead starts from [the birth-year branch](../../vendor/openfate/ziwei-engine/vendor/iztro/lib/utils/index.js). 寅午戌 start at 辰, 申子辰 at 戌, 巳酉丑 at 未 and 亥卯未 at 丑. The male sequence advances and the female sequence reverses. Each palace lists ten ages spaced twelve years apart.
- In the 1901-06-15 female fixture, the native small-limit row for 2021-07-01 has `index = -1`. It still exposes `jia`, `zi` and four default stars. The comparison marks only this row `outside-table` and clears those placeholders. At nominal age 121 the decade remains valid at index 9. It ends after age 124. These are table limits, with no statement about lifespan.
- The [stem table](../../vendor/openfate/ziwei-engine/vendor/iztro/lib/data/heavenlyStems.js) supplies the four star keys. The [star labels](../../vendor/openfate/ziwei-engine/vendor/iztro/lib/i18n/locales/zh-TW/star.js) resolve keys to the natal document’s original names. Each layer reuses those star locations and rotates palace labels. A carrier lookup never creates another copy of a borrowed star.

## Attribution

FatePal contributors wrote the date and window comparison, evidence joins, localized explanations and checks. The software uses the repository’s [MIT license](../../LICENSE). The worked inputs, example results and original explanations are [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit FatePal contributors, OpenFate Engineering and OpenFate when reusing adapted examples. Preserve the [repository notices](../../NOTICE.md).

The calculation follows [OpenFate’s MIT-licensed engine](../../vendor/openfate/ziwei-engine/LICENSE) and adapts formulas from SylarLong’s iztro 2.5.8, [MIT, © 2023 All Contributors](../../vendor/openfate/ziwei-engine/vendor/iztro/LICENSE). It uses lunar-lite 0.2.9 (MIT, SylarLong) and lunar-typescript 1.8.7 (MIT, 6tail). The original package licenses must accompany redistributions. OpenFate MCP is a [separate MIT reference](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/LICENSE).
