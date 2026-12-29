# 時間層資料瀏覽器

336 個合成命盤的八字起運、紫微四化與西洋占星行運。

核對年表與起運時刻的差異，逐秒查看可能的結果，追溯紫微四化與行運相位的計算依據。

[開啟資料瀏覽器](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/) · [English](https://prcrecluse.github.io/fatepal/timing-data/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/index.md)

合成資料 · timing-data-v1.0.0 · 查詢日期 2025-08-09 12:00:00 UTC+08:00 · 04:00 UTC

## 範例導覽

展開「篩選範例」，指定檔案並輸入資料列號。例如 ziwei_layers.jsonl 第 59 筆對應 FPX-002-A 的流月化科。A/B 比較沿用相同條件，即使排序不同，也能核對同一組星體。

### 年表與起運不同

FPX-103-A 的 2025 年表寫著乙酉。第一步甲申始於 2015-09-05 16:22。查詢日還沒到十週年，仍是第 1 步。

[FPX-103-A · endpoints.jsonl · 第 205 行](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-103-A/cycle)

### 相差一秒，起運提前

FPX-002-A 的出生秒數從 10 變為 11，距節氣的間隔從 401,670 秒縮至 401,669 秒。每滿 30 秒折算一小時，少一整組，起運從 2001-09-15 的 20:08:10 提前到 19:08:11。

[FPX-002-A · birth_seconds.jsonl · 第 132 行](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-002-A/seconds/11)

[FPX-001-A · birth_seconds.jsonl · 第 8 行](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-001-A/seconds/07)

### 兩次 01:30 都缺起運

FPX-049 的 A、B 都是紐約 2021-11-07 的 01:30，對應 05:30 和 06:30 UTC。兩側的月柱與節氣區間不符，FPX-053 兩側也遇到相同情況，共 240 秒保留無法計算的原因。

[FPX-049-A · birth_seconds.jsonl · 第 5761 行](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-049-A/seconds/00)

### 同一顆星，兩種四化

閏六月十六按第 7 月安流月命宮。FPX-002-A 代入 (3 − 1 + 0 + 7) mod 12 = 9，流月命宮在索引 9。武曲始終在索引 0，本命化權，流月化科。

[FPX-002-A · ziwei_layers.jsonl · 第 59 行](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-002-A/ziwei/monthly/ke)

### 看似 6°，實際超出

FPX-034-A 的行運金星與本命土星距精確六分相差 6.000308334°。取到小數第三位會顯示 6.000°，實際超出 6°。先四捨五入會誤收 3 筆，其中 FPX-034 兩側角度相同，FPX-075-B 的火星對本命中天偏差為 6.000411584°。

[FPX-034-A · transit_aspects.jsonl · 第 7944 行](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-034-A/transit/Venus/Saturn)

[FPX-075-B · transit_aspects.jsonl · 第 17905 行](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-075-B/transit/Mars/Midheaven)

### 同一行運星，入相與出相

FPX-003-A 中，同一顆逆行土星正接近與本命月亮的四分相，同時遠離與本命土星的四分相。夾角分別為 85.267505463° 和 94.999261068°。帶正負號的偏差一正一負，速度相同，偏差變化率方向相反。可核對 transit_aspects.jsonl 第 496、499 筆。

[FPX-003-A · transit_aspects.jsonl · 第 496 行](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-003-A/transit/Saturn/Moon)

[FPX-003-A · transit_aspects.jsonl · 第 499 行](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-003-A/transit/Saturn/Saturn)

## 哪 10 例只看年份會提早一步？

有 4 例尚未起運，另 6 例要到 9 月才結束第一步。只看年份都會提前一步。最後一欄是出生秒數設為 00 時的下一次起運或交運時刻。

| 範例 | 年表 | 查詢日 | 下一分界 |
| --- | --- | --- | --- |
| [FPX-058-A · L115](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-058-A/cycle) | 辛亥 | 未起運 | 2025-08-20 08:30:00 |
| [FPX-058-B · L116](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-058-B/cycle) | 辛亥 | 未起運 | 2025-08-15 08:30:00 |
| [FPX-062-A · L123](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-062-A/cycle) | 辛亥 | 未起運 | 2025-08-20 09:30:00 |
| [FPX-062-B · L124](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-062-B/cycle) | 辛亥 | 未起運 | 2025-08-15 09:30:00 |
| [FPX-103-A · L205](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-103-A/cycle) | 乙酉 | 甲申 | 2025-09-05 16:22:00 |
| [FPX-103-B · L206](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-103-B/cycle) | 乙酉 | 甲申 | 2025-09-04 10:37:00 |
| [FPX-127-A · L253](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-127-A/cycle) | 乙酉 | 甲申 | 2025-09-06 00:18:00 |
| [FPX-127-B · L254](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-127-B/cycle) | 乙酉 | 甲申 | 2025-09-06 00:18:00 |
| [FPX-151-A · L301](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-151-A/cycle) | 乙酉 | 甲申 | 2025-09-06 18:09:00 |
| [FPX-151-B · L302](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-151-B/cycle) | 乙酉 | 甲申 | 2025-09-06 18:09:00 |

L · endpoints.jsonl · 資料列號從 1 起算

## 來源與限制

168 對合成紀錄共有 336 個端點，對應 232 個不同的出生瞬間。僅 48 個端點附有時區，其餘 288 個採用記錄的時差，不推測地點或時刻。

八字以固定查詢時刻的民用時間標示比較，依 UTC+8 的立春分年。首運採用引擎結果，之後按十週年推算。出生秒數為 00 時，300 例已起運，32 例尚未起運，4 例無法計算。

出生秒數表的 20,160 筆中，19,920 筆能算出起運。同一分鐘內四柱不變。其餘三表把出生秒數固定為 00。紫微五層共有 6,720 筆四化，其中 26 個端點的大限採用童限。

332 個完整分鐘內有 19,588 組相鄰秒數。起運延後 1 秒的有 18,942 組，提早 3,599 秒的有 574 組，延後 3,601 秒的有 72 組。最後一種可查 FPX-001-A 第 06 秒和 07 秒，對應 birth_seconds.jsonl 第 7、8 筆。

紫微依指定日期計算，採用 OpenFate Zi Wei 0.3.0 的中州盤及 iztro 2.5.8。這裡將閏月分成兩半，從十六日起按次月安宮。本層干支的地支可能與該層命宮所在的本命宮支不同。

西洋占星表只取一個瞬間，共 40,320 筆。其中 5,062 筆入相，4,980 筆出相，另 30,278 筆超出容許度。瀏覽器在本機還原公開欄位，不另行編算星曆，無法據此辨認個人或驗證預測成效。

壓縮檔內含 UTF-8 JSON Lines 與 Parquet，另附 FIELDS.md、provenance.json 及驗證程式。引用時請註明版本、檔名、資料列號（從 1 起）和端點編號。分享單筆資料時，請附上表內鍵值、署名及修改說明。

- [完整資料集 · FatePal-Timing.zip · 43.8 MB](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip)
- [資料版本 · timing-data-v1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/timing-data-v1.0.0)
- [合成輸入](https://github.com/PRCrecluse/fatepal/blob/471acf272f24635fc4481adc9452a7587da2d3a6/data/pairs.jsonl)
- [出生秒數計算](https://github.com/PRCrecluse/fatepal/blob/471acf272f24635fc4481adc9452a7587da2d3a6/src/bazi-second.mjs)
- [起運計算](https://github.com/PRCrecluse/fatepal/blob/471acf272f24635fc4481adc9452a7587da2d3a6/src/luck-cycle.mjs)
- [紫微時間層](https://github.com/PRCrecluse/fatepal/blob/471acf272f24635fc4481adc9452a7587da2d3a6/src/ziwei-timing.mjs)
- [行運計算](https://github.com/PRCrecluse/fatepal/blob/471acf272f24635fc4481adc9452a7587da2d3a6/src/transit-aspects.mjs)
- [計算來源](https://github.com/PRCrecluse/fatepal/blob/471acf272f24635fc4481adc9452a7587da2d3a6/NOTICE.md)
- [自選日期比較](https://prcrecluse.github.io/fatepal/zh-tw/date-study/)
- [Chart Lab 首頁](https://prcrecluse.github.io/fatepal/)

SHA-256 · FatePal-Timing.zip

f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684

timing-v1.0.0 · 471acf272f24635fc4481adc9452a7587da2d3a6

資料與說明經整理後用於本瀏覽器 · FatePal contributors, OpenFate Engineering, OpenFate, SylarLong & iztro contributors, 6tail, Donald Cross. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · 程式碼 MIT
