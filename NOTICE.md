# Sources, changes and attribution

## FatePal Pillar Index 1.0.0

FatePal contributors created the fixed calendar grid, compressed crossing table, four-column interval index, inverse lookup, translations and sampling study. The software is MIT. The calendar data, supporting tables and data documentation are CC BY 4.0. Credit [FatePal contributors](experiments/pillar-index/CITATION.cff), OpenFate Engineering, OpenFate and 6tail. Keep the [source and license links](huggingface/pillar-index/attribution.txt) and indicate changes.

The study compares three factual fields from OpenFate BaZi Corpus 2.1.0. The supplementary table records newly calculated whole-minute matches. Reading text and personal birth records are absent. The browser reader uses the compact boundary data and original lookup code. The calculation packages are installed separately for rebuilding and verification.

## FatePal Chart Lab 1.5.0

FatePal contributors added paired reading comparisons, rule evidence readers, localized conditions, city guides, the supplemental clock examples and the Rule Evidence notebook. Implementation and build scripts are MIT. The [rule index](data/rule-index.json), [status matrix](data/rule-outcomes.json), supplemental chart data, example results, source readings and adaptations are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Retain credit to FatePal contributors, OpenFate Engineering and OpenFate when using this material.

The displayed English and Chinese conditions reorganize and clarify checks in the pinned upstream engines listed below. Source rule IDs, raw decision objects and field references are preserved. The samples are synthetic. Public examples with no supplied observations retain the engine's missing-input status. Independent clock and astronomical checks do not validate any interpretive claim.

## FatePal Chart Lab 1.1.0

FatePal contributors added the clock comparison, independent [verification program and study](verification/README.md), interface notices and MCP 1.2.0. The checker code is MIT. The reference rows and comparison tables include adapted Chart Pairs fields, credit the original OpenFate sources below and carry CC BY 4.0. The optional Python environment installs Skyfield, skyfield-data and tzdata separately. No ephemeris binaries are packaged in the application or extension.

## FatePal Chart Lab 1.0.0

FatePal contributors, 2026. The comparison design, paired inputs, field diff, offline interface, original documentation, MCP tools and CLI are maintained here. Software is released under the [MIT license](LICENSE). The paired dataset and rule catalog are shared under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Other works retain their licenses.

The 48 [Four Pillars Checks](data/checks/README.md) come from [FatePal DevKit 1.0.0](https://github.com/PRCrecluse/fatepal-devkit/blob/v1.0.0/dataset/README.md). The original JSON Lines and Python verifier, and the added Parquet export, use the included [MIT license](data/checks/LICENSE).

When reusing the published data, credit “FatePal contributors, [FatePal Chart Pairs 1.0.0](https://prcrecluse.github.io/fatepal/data/), generated using OpenFate engines, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)” and state any changes. Include the source of the underlying readings when redistributing them.

## Calculation engines and readings

| System | Source code, MIT | OpenFate data and reading attribution, CC BY 4.0 |
| --- | --- | --- |
| BaZi | [2.2.0 · 185d517](https://github.com/openfate-ai/bazi-engine/tree/185d5177e1c4403110de3fc3e3b1d46e50220309) | [OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0) |
| Zi Wei Dou Shu | [0.3.0 · 9461860](https://github.com/openfate-ai/ziwei-engine/tree/94618605bd2cd21cc8cee7aaba0dfdf28e14fa42) | [OpenFate Zi Wei Corpus 1.0.0](https://github.com/openfate-ai/ziwei-engine/releases/tag/corpus-v1.0.0) |
| Western astrology | [0.3.0 · 665ff81](https://github.com/openfate-ai/astrology-engine/tree/665ff8193a59697414b33fb12a11a54989b194b6) | [OpenFate Western Corpus 1.0.0](https://github.com/openfate-ai/astrology-engine/releases/tag/corpus-v1.0.0) |

Copyright © 2026 OpenFate Engineering and OpenFate. Credit the corresponding release and [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) when reusing original readings, annotations and the catalog. Changes include selecting clock conventions explicitly, calculating from supplied input, combining three systems, exposing evidence, presenting comparisons, converting Chinese scripts with OpenCC and formatting Markdown. No paid report, account data, chat history or private site source is included. This project is independent of OpenFate.

The Zi Wei and Western JavaScript sources, notices and the bundled iztro distribution are copied verbatim from the two source commits above. Local CommonJS markers preserve their module format. Only the runtime dependencies are installed for these engines, so the upstream build toolchains are unnecessary. The runtime packages are pinned in [package-lock.json](package-lock.json). The [BaZi source subset](vendor/openfate) includes the public chapter generator, its dependencies and the atlas rules with references, copied verbatim from the commit above. The original [software license](vendor/openfate/LICENSE) and [data notice](vendor/openfate/DATASET-LICENSE.md) are retained. The reader uses the same Zi Wei calculation core in process to support browsers without a Node worker. See [dependency credits](vendor/openfate/astrology-licenses.txt) for the Western calculation library. The standalone HTML embeds third-party licenses, including true-solar-time 4.0.2, lunar-javascript, iztro, Astronomy Engine and OpenCC.

## Related FatePal implementations

- [Civil time resolver](https://github.com/PRCrecluse/fatepal-civil-time/tree/7ff507ba32012f0e1435f2e2278cf1589c5df5ad) and [palace directions](https://github.com/PRCrecluse/fatepal-ziwei-palaces/tree/52bf699547de714d26e63a994bed6f42f8cc0c74) are vendored verbatim under [MIT](vendor/fatepal/LICENSE). The browser build supplies a null time-zone database version when Node's process object is unavailable.
- [FatePal MCP](https://github.com/PRCrecluse/fatepal-mcp/tree/3b5c49b9f506cf33d857c3ef22fdafae32c9d592) supplies the original stdio message handling. This edition replaces the tools and adds per-field validation for the synthetic case explorer.

The [MCP extension](extension/README.md) has its own version. Version 1.1.0 adds offline dataset resources, grouped field counts, Four Pillars test results and links to each published example. The underlying chart algorithms, version 1.0.0 data and credit requirements remain unchanged.

Server 1.4.0 adds a local reader for the [Birth Time Windows data](experiments/window/NOTICE.md), the [four read-only tools](docs/agents.md#compare-birth-time-windows) and their public preview. FatePal contributors wrote the comparison and citation code. The synthetic case data and adapted readings retain the source credits and CC BY 4.0 terms. The extension ships data and code, with no ephemeris kernel or user records.

The [English notes](src/notes.mjs) in Chart Lab 1.2.0 follow the same topics and chart fields. FatePal contributors wrote new explanations, glossary labels and reflection questions. The original Chinese chapters remain available. Retain the OpenFate source acknowledgements above and the [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) notice when redistributing reading text. MCP server 1.3.0 adds English chapter lookup. The 336 independent cross-checks still refer to the 1.1.0 calculation release.

## Integrity

Check [data/checksums.sha256](data/checksums.sha256) from the project root using `shasum -a 256 -c data/checksums.sha256` or `sha256sum -c data/checksums.sha256`. The separate release assets include their own SHA-256 manifest.
