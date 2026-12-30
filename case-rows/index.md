# Find the rows behind a chart · FatePal

Choose either side of a synthetic comparison. Follow the same input through BaZi, Zi Wei Dou Shu and Western astrology, then cite the exact Parquet rows.

[Source rows](https://prcrecluse.github.io/fatepal/case-rows/) · [Dataset guide](https://prcrecluse.github.io/fatepal/datasets/) · [JSON](https://prcrecluse.github.io/fatepal/case-rows/index.json) · [CSV](https://prcrecluse.github.io/fatepal/case-rows/rows.csv)

## Ten source tables · FPX-025-B

Each table is grouped separately. Use the pair ID and side for inputs, the full endpoint for timing, and aliases for each palace or house table. Join evaluations to definitions by system and rule.

Each range includes its last row. Python uses zero-based offsets. The dataset guide numbers rows from 1.

[FPX-025-B](https://prcrecluse.github.io/fatepal/case-rows/#FPX-025-B) · [Open chart (en)](https://prcrecluse.github.io/fatepal/#case=FPX-025&lang=en&side=B) · [Explore timing (en)](https://prcrecluse.github.io/fatepal/timing-data/#FPX-025-B/cycle)

Local time · 2024-02-29 01:04 UTC+08:00 · 2024-02-28T17:04:00Z

BaZi clock · 2024-02-29T00:31:26 · 甲辰 丙寅 癸亥 壬子

| Parquet | Lookup fields | Offset from 0 | Position from 1 |
|---|---|---|---|
| [pairs](https://prcrecluse.github.io/fatepal/datasets/#pairs) | FPX-025 | 24 | 25 |
| [inputs](https://prcrecluse.github.io/fatepal/datasets/#inputs) | FPX-025 · b | 49 | 50 |
| [rules](https://prcrecluse.github.io/fatepal/datasets/#rules) | system + rule | 0–146 | 1–147 |
| [evaluations](https://prcrecluse.github.io/fatepal/datasets/#evaluations) | FPX-025 · b | 7203–7349 | 7204–7350 |
| [endpoints](https://prcrecluse.github.io/fatepal/datasets/#endpoints) | FPX-025-B | 49 | 50 |
| [birth_seconds](https://prcrecluse.github.io/fatepal/datasets/#birth_seconds) | FPX-025-B | 2940–2999 | 2941–3000 |
| [ziwei_layers](https://prcrecluse.github.io/fatepal/datasets/#ziwei_layers) | FPX-025-B | 980–999 | 981–1000 |
| [transit_aspects](https://prcrecluse.github.io/fatepal/datasets/#transit_aspects) | FPX-025-B | 5880–5999 | 5881–6000 |
| [ziwei_borrowing](https://prcrecluse.github.io/fatepal/datasets/#ziwei_borrowing) | FPX-001-A | 0–11 | 1–12 |
| [house_placements](https://prcrecluse.github.io/fatepal/datasets/#house_placements) | FPX-025-A | 240–249 | 241–250 |

## Four cases worth checking

### Why does one input have two chart IDs?

Look up FPX-025-B in each aliases list. The Zi Wei rows use FPX-001-A at offsets 0–11. The house rows use FPX-025-A at 240–249. A search for exact chart_id matches in both tables finds just 88 of 336 inputs. Expanding each list separately finds all 336.

[FPX-025-B](https://prcrecluse.github.io/fatepal/case-rows/#FPX-025-B)

### Can two matching summaries hide different stars?

In FPX-022, switching the day boundary from midnight to 23:00 moves the Zi Wei date from October 4 to October 5, 2020. Both timing summaries show the same main stars. Four auxiliary stars move across seven palaces. For example, 恩光 moves from 僕役 at offset 504 to 遷移 at 517. The reduced summaries distinguish 124 charts. The palace table distinguishes 125.

[FPX-022-B](https://prcrecluse.github.io/fatepal/case-rows/#FPX-022-B)

### Which clock is one second ahead?

In FPX-026-B the recorded time is 03:04. Offset 51 in inputs shows 02:57:15 for BaZi and 02:57:16 for Zi Wei. The value 1 in clock_delta_seconds measures the difference between these two clocks. Eleven inputs have this difference.

[FPX-026-B](https://prcrecluse.github.io/fatepal/case-rows/#FPX-026-B)

### Does a missing cycle start mean zero?

New York had two occurrences of 01:30 on November 7, 2021. In FPX-049, 05:30 and 06:30 UTC lead to the same month conflict, 戊戌 versus 己亥. Leave the start time empty. The four affected inputs in FPX-049 and FPX-053 account for 240 unavailable second samples.

[FPX-049-B](https://prcrecluse.github.io/fatepal/case-rows/#FPX-049-B)

## Reproduce the lookup

Extract the kit. Install PyArrow, put the four original ZIPs in archives and run these commands from the kit directory. You can also use --data with the parent of the extracted dataset folders.

[Offline kit](https://github.com/PRCrecluse/fatepal/releases/download/case-rows-v1.0.0/FatePal-Case-Rows-1.0.0.zip) · [Python](https://github.com/PRCrecluse/fatepal/tree/case-rows-v1.0.0/huggingface/case-rows)

```sh
python case_rows.py --archives archives --endpoint FPX-025-B
python case_rows.py --archives archives --endpoint FPX-025-B --table ziwei_borrowing --row 0
python audit_rows.py --archives archives index.json
```

- [FatePal Chart Pairs](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · v1.5.0 · SHA-256 79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669
- [FatePal Rule Evidence](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · v1.5.0 · SHA-256 9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640
- [FatePal Timing](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · timing-data-v1.0.0 · SHA-256 f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684
- [FatePal Chart Studies](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · reports-v1.0.0 · SHA-256 fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b

Verify the archive using SHA256SUMS before running a script. Review notices for third-party material.

## Source and reuse

The 168 pairs share rule definitions and chart rows. The ten tables hold 121,959 distinct source rows. Their 174,384 references count reuse. Synthetic records test calculation choices and cannot establish predictive accuracy.

FatePal contributors compiled the comparisons from the listed sources. Software uses MIT. The derived tables use CC BY 4.0.

FatePal · OpenFate Engineering · OpenFate · SylarLong & iztro contributors · 6tail · Donald Cross

[NOTICE](https://github.com/PRCrecluse/fatepal/blob/case-rows-v1.0.0/huggingface/case-rows/NOTICE.md) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [GitHub](https://github.com/PRCrecluse/fatepal)

- [English · Source rows](https://prcrecluse.github.io/fatepal/case-rows/index.md)
- [简体中文 · 原始行号](https://prcrecluse.github.io/fatepal/zh-cn/case-rows/index.md)
- [繁體中文 · 原始列號](https://prcrecluse.github.io/fatepal/zh-tw/case-rows/index.md)
- [日本語 · 元データの行](https://prcrecluse.github.io/fatepal/ja/case-rows/index.md)
- [한국어 · 원본 행 찾기](https://prcrecluse.github.io/fatepal/ko/case-rows/index.md)
- [Tiếng Việt · Dòng dữ liệu gốc](https://prcrecluse.github.io/fatepal/vi/case-rows/index.md)
- [Bahasa Indonesia · Baris sumber](https://prcrecluse.github.io/fatepal/id/case-rows/index.md)
- [Deutsch · Quellzeilen](https://prcrecluse.github.io/fatepal/de/case-rows/index.md)
- [Português (Brasil) · Linhas de origem](https://prcrecluse.github.io/fatepal/pt-br/case-rows/index.md)
- [Español · Filas de origen](https://prcrecluse.github.io/fatepal/es/case-rows/index.md)
- [Français · Lignes sources](https://prcrecluse.github.io/fatepal/fr/case-rows/index.md)
- [Italiano · Righe di origine](https://prcrecluse.github.io/fatepal/it/case-rows/index.md)
