# 一張命盤用到哪些資料？ · FatePal

選一組模擬案例，切換 A、B 兩側，查看同一筆輸入在八字、紫微斗數和西洋占星中各自對應的紀錄。引用時可註明 Parquet 檔名與列號。

[原始列號](https://prcrecluse.github.io/fatepal/zh-tw/case-rows/) · [資料集指南](https://prcrecluse.github.io/fatepal/zh-tw/datasets/) · [JSON](https://prcrecluse.github.io/fatepal/case-rows/index.json) · [CSV](https://prcrecluse.github.io/fatepal/case-rows/rows.csv)

## 十張原始資料表 · FPX-025-B

分別查詢每張表。輸入表採用對照組編號及 A、B 標記，時間表採用含 A、B 的完整編號，兩張宮位表各查自己的 aliases。用 system 和 rule 對照規則定義與判定結果。

範圍包含首尾。Python 的位移量從 0 起算，資料集指南的列號從 1 起算。

[FPX-025-B](https://prcrecluse.github.io/fatepal/zh-tw/case-rows/#FPX-025-B) · [開啟命盤 (zh-TW)](https://prcrecluse.github.io/fatepal/#case=FPX-025&lang=zh-TW&side=B) · [查看時間細節 (zh-TW)](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-025-B/cycle)

當地時間 · 2024-02-29 01:04 UTC+08:00 · 2024-02-28T17:04:00Z

八字排盤時間 · 2024-02-29T00:31:26 · 甲辰 丙寅 癸亥 壬子

| Parquet | 查詢欄位 | 從 0 起算的位移量 | 從 1 起算的列號 |
|---|---|---|---|
| [pairs](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#pairs) | FPX-025 | 24 | 25 |
| [inputs](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#inputs) | FPX-025 · b | 49 | 50 |
| [rules](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#rules) | system + rule | 0–146 | 1–147 |
| [evaluations](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#evaluations) | FPX-025 · b | 7203–7349 | 7204–7350 |
| [endpoints](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#endpoints) | FPX-025-B | 49 | 50 |
| [birth_seconds](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#birth_seconds) | FPX-025-B | 2940–2999 | 2941–3000 |
| [ziwei_layers](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#ziwei_layers) | FPX-025-B | 980–999 | 981–1000 |
| [transit_aspects](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#transit_aspects) | FPX-025-B | 5880–5999 | 5881–6000 |
| [ziwei_borrowing](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#ziwei_borrowing) | FPX-001-A | 0–11 | 1–12 |
| [house_placements](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#house_placements) | FPX-025-A | 240–249 | 241–250 |

## 四個容易看錯的地方

### 為什麼一筆輸入有兩個命盤編號？

在兩張表的 aliases 分別查 FPX-025-B。紫微宮位表採用 FPX-001-A，位移量為 0–11。西洋宮位表採用 FPX-025-A，位移量為 240–249。直接比對 chart_id，336 筆輸入中只有 88 筆在兩表都找得到。分別展開別名後，336 筆都查得到。

[FPX-025-B](https://prcrecluse.github.io/fatepal/zh-tw/case-rows/#FPX-025-B)

### 紫微摘要相同，星曜位置就會一樣嗎？

FPX-022 將換日時間從午夜改成 23 點，紫微排盤日期從 2020 年 10 月 4 日變為 5 日。兩份時間表摘要中的主星相同，宮位原表卻有四顆雜曜換宮，牽涉七個宮位。以恩光為例，從位移量 504 的僕役宮移至 517 的遷移宮。只看摘要能區分 124 張命盤，查閱宮位原表可區分 125 張。

[FPX-022-B](https://prcrecluse.github.io/fatepal/zh-tw/case-rows/#FPX-022-B)

### 哪個排盤時間快了一秒？

FPX-026-B 登記的出生時間是 03:04。查看 inputs 位移量 51，八字採用 02:57:15，紫微採用 02:57:16。clock_delta_seconds 的值 1 表示紫微排盤時間比八字快一秒。共有 11 筆輸入出現這項差異。

[FPX-026-B](https://prcrecluse.github.io/fatepal/zh-tw/case-rows/#FPX-026-B)

### 起運時間空白可以當成零嗎？

2021 年 11 月 7 日，紐約當地的 01:30 出現了兩次。FPX-049 兩側分別對應 UTC 05:30 和 06:30，兩次的月柱判定都有戊戌與己亥的差異，應保留空值。FPX-049 與 FPX-053 共四筆輸入，合計有 240 筆逐秒紀錄無法精算起運時間。

[FPX-049-B](https://prcrecluse.github.io/fatepal/zh-tw/case-rows/#FPX-049-B)

## 在本機重現結果

解壓縮離線工具包並安裝 PyArrow。將四個原始 ZIP 檔放入 archives 資料夾，從工具包根目錄執行下列指令。也可用 --data 指向各資料集解壓縮後的上層目錄。

[離線工具包](https://github.com/PRCrecluse/fatepal/releases/download/case-rows-v1.0.0/FatePal-Case-Rows-1.0.0.zip) · [Python](https://github.com/PRCrecluse/fatepal/tree/case-rows-v1.0.0/huggingface/case-rows)

```sh
python case_rows.py --archives archives --endpoint FPX-025-B
python case_rows.py --archives archives --endpoint FPX-025-B --table ziwei_borrowing --row 0
python audit_rows.py --archives archives index.json
```

- [FatePal Chart Pairs](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · v1.5.0 · SHA-256 79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669
- [FatePal Rule Evidence](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · v1.5.0 · SHA-256 9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640
- [FatePal Timing](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · timing-data-v1.0.0 · SHA-256 f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684
- [FatePal Chart Studies](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · reports-v1.0.0 · SHA-256 fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b

執行指令碼前，請先用 SHA256SUMS 核對壓縮檔，並詳閱第三方素材的使用說明。

## 資料來源與使用方式

168 組案例會共用規則定義與命盤。十張表共有 121,959 筆原始紀錄，計入重複使用後共引用 174,384 次。模擬資料用來核對演算法，無法據此判斷預測準確率。

FatePal 貢獻者依所列來源整理對照資料。程式採 MIT 授權，衍生資料表採 CC BY 4.0 授權。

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
