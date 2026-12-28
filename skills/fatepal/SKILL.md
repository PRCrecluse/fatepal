---
name: fatepal
description: Compare reproducible BaZi, Zi Wei Dou Shu and Western astrology chart fixtures, resolve repeated civil times and inspect the evidence for a specific reading.
---

# FatePal chart comparisons

Use the local `fatepal-chart-lab` MCP server or execute `node src/cli.mjs` from the installed repository. Read the version on a response before citing it.

1. Identify the uncertainty. Use `rollover` for 23:00 versus midnight, `solar` for apparent solar correction, `fold` for a repeated local clock, `hour` for a one-minute branch crossing, `minutes` for a fifteen-minute shift, or `latitude` and `longitude` for location.
2. Call `find_cases` with that topic. Pick an ID and call `compare_case`. For example FPX-001 changes only `midnight`. Read the input, `changedInputs`, both summaries and relevant stable fields.
3. For a rule, use a system and rule ID from [the rule index](../../docs/rules.md). Request `explain_pattern` with `id`, `side`, `system` and `rule`. Keep review and missing-input statuses explicit.
4. For a reading, use `chapter_evidence` with a chapter from 1 to 13. Distinguish chart values from cultural interpretations. Include the original source and CC BY credit when reusing text.
5. Report the settings that explain the difference, cite the case ID and version, and give a replay command. Preserve ambiguous clock candidates. Do not infer a person's recorded time or invent missing coordinates.

Avoid sending personal records to a tool or a public issue. For synthetic inputs outside these cases, see [the local API](../../docs/api.md).
