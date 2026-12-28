# Reproduce the FatePal data pages

## Birth time ranges

[English](https://prcrecluse.github.io/fatepal/birth-time/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/) · [Markdown](https://prcrecluse.github.io/fatepal/birth-time/index.md)

[17 windows](../experiments/window/README.md) include missing and repeated clock labels. The static guide, Markdown and download links remain accessible with JavaScript disabled. The calculator compares the 39 chapters and 147 rule statuses, then resolves the fields behind a selected Zi Wei rule. Personal inputs stay in the local page. Only the example IDs are used in public fragment links.

| Dataset | Languages | Test split | License |
| --- | --- | ---: | --- |
| Chart Pairs | [English](https://prcrecluse.github.io/fatepal/data/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/data/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/data/) | 168 pairs | [CC BY 4.0](../data/attribution.txt) |
| Four Pillars Checks | [English](https://prcrecluse.github.io/fatepal/data/four-pillars/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/data/four-pillars/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/data/four-pillars/) | 48 strings | [MIT](../data/checks/LICENSE) |

Both datasets contain synthetic test cases. Each language describes the same inputs. Count records once. Read the [Chart Pairs fields](../data/README.md) and [Four Pillars parser contract](../data/checks/README.md) before evaluating an implementation.

## A question to reproduce

**In the 15-minute tests, which pairs changed rising sign?** Open [the table](https://prcrecluse.github.io/fatepal/data/#records). Select `15 minutes` and `ascendantSign`. The five rows are FPX-099, FPX-101, FPX-110, FPX-113 and FPX-117. Compare a case with [FPX-097](https://prcrecluse.github.io/fatepal/#case=FPX-097&lang=en), where only the degree changes within the same sign. This set deliberately exercises boundaries. Five of 24 describes this group only.

**How can I share one result?** Use the `#` link beside an ID for a row such as [FPX-099](https://prcrecluse.github.io/fatepal/data/#FPX-099). Link to [the explanation](https://prcrecluse.github.io/fatepal/data/#FPX-099-note) or [the live comparison](https://prcrecluse.github.io/fatepal/#case=FPX-099&lang=en) when you need context. These URLs identify synthetic fixtures. Avoid placing personal dates or coordinates in public URLs or issues.

## Build and verify

Start with the current branch. The data pages are an addition to the original 1.0.0 release. They keep its inputs and outputs unchanged.

```sh
npm ci --ignore-scripts
npm test
npm run verify
npm run build
node scripts/site.mjs
```

The [builder](../scripts/reference.mjs) writes HTML, Markdown, dataset metadata, files and checksums to `dist/site/`. Each page contains the full record table even with scripting disabled. The Markdown version includes the aggregate table, worked examples, code and direct file URLs. Internal links use the public project URL. The offline calculator remains at `dist/index.html`.

```sh
cd dist/site
shasum -a 256 -c SHA256SUMS
```

Use `sha256sum -c SHA256SUMS` on Linux. For field-by-field verification, run the following from the repository root in a separate Python environment with PyArrow 27.0.0 installed.

```sh
python3 scripts/parquet.py
```

The JSON Lines files are the canonical inputs for the exports. The conversion uses JSON string values to preserve local and UTC clocks. Every row must survive a round trip. The [test suite](../test/reference.test.mjs) also checks the six URLs, matching IDs, internal fragment targets and file hashes.

## 中文核对

在[三盘记录表](https://prcrecluse.github.io/fatepal/zh-cn/data/#records)选择「相差 15 分钟」和 `ascendantSign`，核对五条结果。点击编号可复算，点击旁边的 # 可复制定位链接。[FP-044](https://prcrecluse.github.io/fatepal/zh-cn/data/four-pillars/#FP-044) 测试连续逗号，缺失的月柱只会影响对应检查。

在[三盤紀錄表](https://prcrecluse.github.io/fatepal/zh-tw/data/#records)選擇「相差 15 分鐘」與 `ascendantSign`，即可核對五筆結果。點選編號可重現對照，點選旁邊的 # 可取得該筆紀錄的連結。[FP-044](https://prcrecluse.github.io/fatepal/zh-tw/data/four-pillars/#FP-044) 保留兩個連續逗號，即使缺少月柱，仍可核對日柱與時柱。

## Independent reference rows

The three [verification pages](https://prcrecluse.github.io/fatepal/verification/) compare each input with a separate Python implementation. Rebuild the three result files with [the pinned environment](../verification/README.md). The site builder checks in the precomputed results for offline viewing. Signed time differences are in seconds. Angular differences are in arcseconds.
