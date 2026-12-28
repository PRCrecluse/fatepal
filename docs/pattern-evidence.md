# Replay a pattern against its source fields

[Find an example by outcome](https://prcrecluse.github.io/fatepal/patterns/) · [All pairs](rule-outcomes.md) · [Local inputs](local-rule-evidence.md) · [Python notebook](../notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

Use `explain_pattern` with a published pair, side, system and rule. The original `result` keeps the engine's conditions, order and status. The separate `evidence` object lets you check the cited values. Keep the case ID, side, system, rule ID, dataset version, citation and any timing warning together.

```sh
node src/mcp.mjs < examples/pattern-evidence.jsonl
node src/cli.mjs case-rule FPX-001 a ziwei lights-together
node src/cli.mjs case-rule FPX-001 a ziwei lights-together --root
```

The first command reads nine examples from a local transcript. The second prints one rule and its evidence. The last prints the JSON document addressed by that rule's pointers. These commands accept public cases only. Use a local source checkout with the dependencies already available.

## Which document do I need?

| Response field | What it addresses |
| --- | --- |
| `citation.resource` and `evidence.input.resource` | The MCP resource for the public pair. In the example, `/fixture/a` selects the original input. |
| `replay` | The original pair comparison command. |
| `evidence.replay` | The command for the selected side and rule. |
| `evidence.root.command` | The exact root document for `evidence.fields`. |
| `evidence.root.sha256` | Digest of the root command's UTF-8 stdout, including two-space indentation, key order and final LF. |
| `evidence.fields` | A deduplicated list of JSON pointers and values. The checks in `result` preserve which pointer belongs to which condition. |

For FPX-001 A, `lights-together` returns `miss`. The Life palace name is 命宮 at `/palaces/0/name`. The star names 太陽 and 太陰 appear at `/palaces/4/majorStars/0/name` and `/palaces/6/majorStars/1/name` on the Zi Wei natal chart. Finding both names somewhere in the chart does not establish that the requested placement passed. Follow each original check.

## How to interpret the evidence

- **BaZi** uses `basis: "input"`. The atlas evaluates `/fourPillars` from `systems.bazi.chart`. It gives labels and pass flags without individual field references. FPX-001 A returns `match` for `hurting` and `outside` for `officer`. Side B returns `review` for `dominant-wood`. Only `match` is affirmative.
- **Zi Wei** uses the full natal chart, including decade and star fields. A chapter's compact reading chart has different paths. On FPX-001 A, `water-stars` has `basis: "none"` and no fields. `return-in-glory` supplies five field values. Both remain `needs-input` because the public examples provide no personal observations.
- **Western astrology** uses the full precision of the natal positions. The compact reading chart truncates longitudes to four decimal places. For FPX-001 A, `grand-trine` reports `miss`. The Moon and Venus are about 99.67437° apart in the closest candidate, outside the 6° allowance around 120°. A failed candidate is useful for checking a measurement. It cannot demonstrate an affirmative match.

A field list covers the engine's explicit references or its stated input. Some conditions require searching a larger chart. Use the root command and rerun the rule to inspect the complete decision. These examples document traditional chart conventions for study. They make no claims about outcomes in anyone's life.

See the [source credits](../NOTICE.md) for the OpenFate engines, reading rules and licensing.
