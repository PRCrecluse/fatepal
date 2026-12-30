# Data guide sources and reuse

FatePal contributors prepared the question index, local viewer, cross-table lookup and reproducibility examples. Code here is covered by the [project MIT license](../../LICENSE). Data keep the licenses in their respective directories. The complete archive includes notices and credit files. Extracting part of it requires preserving the notices relevant to that part.

The [catalog](../../web/datasets/catalog.json) identifies the source, file digest and license of each collection. The [earlier seven-collection catalog](../case-rows/catalog.json) keeps the original version of Chart Pairs and the exact manifests needed by Case Rows 1.0.0. See the [project notice](../../NOTICE.md) for the calculation engines and upstream changes.

## Consolidated archive

- [Chart Pairs](../../data/attribution.txt) preserves all 168 original pairs. Additional tables adapt the [FatePal MCP 1.2.0 hour comparisons](https://github.com/PRCrecluse/fatepal-mcp/blob/v1.2.0/data/README.md). The added reference groups shared clues, merges identical argument objects and records their frequencies. Credit FatePal contributors, OpenFate Engineering and OpenFate. Data use CC BY 4.0.
- [Four Pillars Checks](../../data/checks/README.md) uses MIT.
- [Birth Time Windows](../windows/README.md), [Rule Evidence](../rule-evidence/README.md), [Chart Studies](../studies/README.md), [Timing](../timing/README.md) and [Pillar Index](../pillar-index/README.md) use CC BY 4.0 for their data. Each archive includes detailed attribution.
- [MCP Clock Settings 1.1.0](https://github.com/PRCrecluse/fatepal-devkit/blob/v1.1.0/mcp-clocks/NOTICE.md) and [Repeated Birth Times 1.0.0](../../experiments/repeated-time/NOTICE.md) use CC BY 4.0 for the data. Credit FatePal contributors, OpenFate Engineering, OpenFate, SylarLong and iztro contributors, 6tail and Don Cross. The repeated-time reference also documents its independent calculations and time-zone sources.
- [Zi Wei Palaces 1.1.0](https://github.com/PRCrecluse/fatepal-ziwei-palaces/blob/v1.1.0/NOTICE.md) uses [MIT](https://github.com/PRCrecluse/fatepal-ziwei-palaces/blob/v1.1.0/LICENSE) for the placement tables and implementation. Its dated examples include comparisons with related versions of iztro.

## Derived data

[Case traces](../../web/datasets/case-traces.json), the [hour request table](../../experiments/hour-policy/mcp_checks.jsonl) and the derived sample values in this directory are provided under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), subject to the original notices above. Preserve the linked MIT notices for any included MIT material. Changes include selection, Parquet conversion, field projection, clock and placement comparisons, joining by keys, one-based row references and translation. No real personal records were added.

Suggested credit for the joined file — FatePal contributors, *FatePal Data Guide 1.0.0*, [published files and sources](https://github.com/PRCrecluse/fatepal/releases/tag/dataset-guide-v1.0.0), with calculations and material from OpenFate Engineering, OpenFate, SylarLong and iztro contributors, 6tail and Don Cross, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). State any further modifications and keep the affected source versions.
