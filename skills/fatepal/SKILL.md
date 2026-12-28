---
name: fatepal
description: Compare reproducible BaZi, Zi Wei Dou Shu and Western astrology chart fixtures, resolve repeated civil times, inspect the evidence for a specific reading, and check the expected parsing of synthetic Four Pillars inputs.
---

# FatePal chart comparisons

Use the local `fatepal-chart-lab` MCP server or execute `node src/cli.mjs` from the installed repository. Read the version on a response before citing it.

1. Identify the uncertainty. Use `rollover` for 23:00 versus midnight, `solar` for apparent solar correction, `fold` for a repeated local clock, `hour` for a one-minute branch crossing, `minutes` for a fifteen-minute shift, or `latitude` and `longitude` for location.
2. Call `find_cases` with that topic. Pick an ID and call `compare_case`. For example FPX-001 changes only `midnight`. Read the input, `changedInputs`, both summaries and relevant stable fields.
3. For a rule, use a system and rule ID from [the rule index](../../docs/rules.md). Request `explain_pattern` with `id`, `side`, `system` and `rule`. Keep review and missing-input statuses explicit.
4. For a reading, use `english_chapter` for English field notes or `chapter_evidence` for the Chinese text with a chapter number from 1 to 13. An English note is a separate commentary on the same topic. Quote exact fields before the interpretation and cite the returned chapter URL when available. Distinguish chart values from cultural interpretations. Include the original source and CC BY credit when reusing text.
5. Report the settings that explain the difference, cite the case ID and version, and give a replay command. Preserve ambiguous clock candidates. Do not infer a person's recorded time or invent missing coordinates.

For an FPX clock or position discrepancy, use `verify_case`. Cite the side and comparison method. Keep chart-clock and instant-based year or month values separate. Explain any timing fallback and distinguish arcseconds from time seconds. The independent checks cover selected fields of synthetic inputs.

For counts, call `summarize_changes` with a topic and a field from the summary (e.g. `minutes` and `ascendantSign`). Verify a changed example with `compare_case`. Report the group size and selection limits. For expected transcription checks call `input_check_case` with an FP identifier. Report failed and skipped rules separately. Neither operation accepts personal input.

If your client exposes resources, read `fatepal://library/datasets` for the source versions and record ranges. Resolve the requested synthetic ID under `fatepal://pairs/` or `fatepal://checks/`. Use `citation.translations` to share a public row in the reader's language.

For approximate birth times, use `find_birth_windows` and a published FPW ID. Check the full interval with `compare_birth_window`. For a chosen local minute, call `inspect_birth_minute` and retain every UTC instant, including the UTC date. Preserve an empty `gap`. Use the one-based `number` values for `compare_window_chapter`. Check its reading and evidence flags separately. Cite the JSON URL and zero-based pointers in `citation`. Distinguish the chart-clock month from the solar-term result at the instant and disclose any unavailable cycle onset. See [worked examples](../../docs/agents.md#compare-birth-time-windows).

Avoid sending personal records to a tool or a public issue. For synthetic inputs outside these cases, see [the local API](../../docs/api.md).

## Check an outcome

Use `node scripts/rule-outcomes.mjs FPX-001` for the nine changes in a sample, `node scripts/rule-index.mjs find 三奇嘉會` for a representative example or `explain_pattern` for a fixed public ID, side, system and rule. Preserve `review` and `needs-input`. Do not collapse them into a definite negative. Report the overall decision before individual failures, since a failed alternative can occur inside a match.

Read `evidence.fields` in the source document named by `evidence.root.document`. A field on a compact reading can have a different root. For a public case, `evidence.replay` returns the single-rule command. For an input that a user supplies for local calculation, follow the [local evidence guide](../../docs/local-rule-evidence.md) and [report comparison contract](../../docs/reading-comparison.md). Keep all birth records local and exclude full source documents from a shared answer.
