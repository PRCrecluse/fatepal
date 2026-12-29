# FatePal Timing data explorer

[English](#build-the-viewer) · [简体中文](#简体中文) · [繁體中文](#繁體中文)

## Build the viewer

Every language edition is a standalone HTML file with its own Markdown companion. Use Node 20 or later and the project’s existing development dependency on esbuild. Run these commands at the repository root once dependencies are installed.

```sh
node --input-type=module -e "import {buildTimingDataSite} from './scripts/timing-data-site.mjs'; console.log(await buildTimingDataSite('dist/site'))"
node --test test/timing-data.test.mjs
```

Open `dist/site/timing-data/index.html` locally. The other two editions use `zh-cn/timing-data/` and `zh-tw/timing-data/`. The optional second argument to `buildTimingDataSite` is the absolute site root. The default is `https://prcrecluse.github.io/fatepal/`. The function returns the three canonical URLs in English, Simplified Chinese and Traditional Chinese order.

No script fetches an archive, calls an API or saves user input. Each page carries the entire selection index. Switching languages, opening source links and downloading the complete ZIP use explicit links to their respective sites. A copied chart link contains a public sample ID and a row selector. The **Save row** control writes a local JSON Lines file for the selected record. Without scripts the four examples for FPX-103-A, six worked questions and ten cycle differences remain readable.

## Rebuild or verify the embedded evidence

Retrieve [FatePal-Timing.zip](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) from [timing-data-v1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/timing-data-v1.0.0). Its SHA-256 is `f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684`. Place it in a separate working directory. From the project root, set `DATA_DIR` to that directory. These checks use only Node built-ins after extraction.

```sh
unzip "$DATA_DIR/FatePal-Timing.zip" -d "$DATA_DIR"
node scripts/timing-data-index.mjs "$DATA_DIR/fatepal-timing" "$DATA_DIR/FatePal-Timing.zip" --check
```

Use `--write` in place of `--check` to reconstruct `web/timing-data/compact.json`. The ordinary site build only reads the checked-in index. The refresh verifies the ZIP digest, its extracted manifest, all 14 listed files and the pinned [timing calculation source](https://github.com/PRCrecluse/fatepal/tree/471acf272f24635fc4481adc9452a7587da2d3a6) recorded in provenance. It encodes the four JSONL tables, reparses the index and compares every field of every restored row with the extracted JSONL. Its own content digest is also checked by the site builder. The refresh checks the source identity recorded by the package. It does not rerun the underlying chart engines.

### How to follow a citation

In **Browse**, choose a JSONL file and enter the one-based line number. A reader can also find an FPX ID and inspect a specific selector.

| File | Rows per endpoint | Selector | Example |
| --- | ---: | --- | --- |
| `endpoints.jsonl` | 1 | ID | L205, FPX-103-A, row 1 on the target date |
| `birth_seconds.jsonl` | 60 | Second from 00 to 59 | L132, FPX-002-A, second 11 |
| `ziwei_layers.jsonl` | 20 | Layer and transformation | L59, FPX-002-A, monthly Ke on Wu Qu |
| `transit_aspects.jsonl` | 120 | Transiting body and natal point | L499, FPX-003-A, Saturn separating from a square to natal Saturn |

The 168 pairs are ordered A then B. File line numbers start at 1. Array indices and `row_index` start at 0. The Western pairs are sorted by unrounded deviation within each endpoint. Match the two body names across A and B because the line offset can change. In the Zi Wei table resolve the first three paths under `endpoints.ziwei` and the stem rule under `provenance.json` → `reference`. The source spelling of each star and transformation is preserved.

### What gets restored

Each of the 336 endpoints keeps its settings, engine results, chart projection and target evidence. Equal natal palace arrays share one representation. Candidate seconds use runs of constant offset components, plus exact civil seconds. The transit table uses stored longitudes and speeds to recover the five-angle comparison, phase, references and ordering. Lossless here means equality of parsed JSON values at this pinned version. Whitespace, key order and the printed form of numbers can differ. Keep the original ZIP for byte comparisons. The [calculator source](https://github.com/PRCrecluse/fatepal/tree/471acf272f24635fc4481adc9452a7587da2d3a6) and the aggregate evidence answer different questions.

The date is fixed to 2025-08-09 at 12:00 UTC+08:00. Only the seconds table varies the birth second. The others use 00. There are 232 distinct UTC birth instants, including cases with different calculation choices. The selection is synthetic and deliberately includes boundaries. Counts describe only these fixtures. No chart input, identity inference, prediction or new ephemeris calculation is offered.

## 简体中文

按上面的命令构建后，打开 `dist/site/zh-cn/timing-data/index.html`。每个 HTML 自带四表查询索引，可单独保存。切换语言和查看外部来源需要访问相应链接。普通构建只用仓库内的索引及现有 esbuild 依赖。重建索引时，先解压指定版本的附件，用 `--check` 核对或以 `--write` 重建。程序会逐字段比对四张表共 67,536 行。

在“筛选样例”中按文件名和行号查找。行号从 1 开始。例如查 `ziwei_layers.jsonl` 第 59 行即可核对 FPX-002-A 流月化科的武曲。行运按偏差排序，A/B 两盘应按行运星与本命点匹配。保存单行时保留解析后的字段值，字节比对请用原 ZIP。样例全部为合成数据，固定查询时刻为 2025-08-09 12:00 UTC+08:00，只有出生秒表逐秒变化。

## 繁體中文

依前述指令建置後，開啟 `dist/site/zh-tw/timing-data/index.html`。每個 HTML 都內含四張表的查詢索引，可單獨儲存。切換語言及查看外部來源時會前往相關網站。一般建置只需專案內的索引及既有的 esbuild 套件。若要重建索引，請解壓縮指定版本的附件，以 `--check` 核對或以 `--write` 重建。程式會逐欄比對四張表共 67,536 筆資料。

在「篩選範例」依檔名及資料列號查詢，列號從 1 起算。例如 `ziwei_layers.jsonl` 第 59 筆可核對 FPX-002-A 流月化科的武曲。行運依偏差排序，比較 A/B 兩盤時，請配對相同的行運星和本命點。單筆下載保留解析後的欄位值，位元組比對請使用原始 ZIP。所有範例均為合成資料，固定查詢時刻為 2025-08-09 12:00 UTC+08:00，只有出生秒數表逐秒變化。

## Credits

Data, adapted examples and original explanations under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit FatePal contributors, OpenFate Engineering, OpenFate, SylarLong and iztro contributors, 6tail and Donald Cross. This adaptation packs the four published tables into a reversible browser index and adds local selectors, comparisons and diagrams. Code under MIT. The embedded index and HTML keep the package attribution, iztro notice and MIT terms. See the [source notices](https://github.com/PRCrecluse/fatepal/blob/471acf272f24635fc4481adc9452a7587da2d3a6/NOTICE.md).

