# 八字出生秒數對照 · FatePal

出生只記到分鐘，哪些結果仍能確定？逐秒對照四柱和起運，也能直接輸入紀錄上的時分秒。

[English](https://prcrecluse.github.io/fatepal/birth-seconds/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/birth-seconds/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/birth-seconds/)

模擬對照僅說明這套排盤方式，無法推回出生秒數或預測事件。 本頁不上傳資料，也不保存歷程。自行下載的檔案含輸入資料。

## 模擬範例 · 1995-06-15 09:37 UTC+08

60 秒，1 種四柱，3 段，60 個名義起運時間。最右欄為選取的秒數。

| 欄位 | 09:37:00 | 09:37:01 |
| --- | --- | --- |
| 出生時間 | 1995-06-15 09:37:00 | 1995-06-15 09:37:01 |
| 出生 UTC | 1995-06-15 01:37:00Z | 1995-06-15 01:37:01Z |
| 出現順序 | 僅採用固定時差 | 僅採用固定時差 |
| 排柱時間 | 1995-06-15 09:37:00 | 1995-06-15 09:37:01 |
| 四柱 | 乙亥 壬午 丁丑 乙巳 | 乙亥 壬午 丁丑 乙巳 |
| 首步大運 | 順排 · 癸未 | 順排 · 癸未 |
| 取節 · UTC | 小暑 · 1995-07-07 14:01:00Z | 小暑 · 1995-07-07 14:01:00Z |
| 間隔（秒） | 1945440 | 1945439 |
| 餘秒 | 0 | 29 |
| 折算年／月／日／時 | 7 / 6 / 2 / 0 | 7 / 6 / 1 / 23 |
| 名義當地起運 | 2002-12-17 09:37:00 | 2002-12-17 08:37:01 |
| 起始年／起歲 | 2002 / 7 | 2002 / 7 |
| V2 狀態 | CALCULATED | CALCULATED |

## 結果在哪裡改變

| 秒數 | 四柱 | 折算年／月／日／時 | 段首名義起運 |
| --- | --- | --- | --- |
| 00 | 乙亥 壬午 丁丑 乙巳 | 7 / 6 / 2 / 0 | 2002-12-17 09:37:00 |
| 01–30 | 乙亥 壬午 丁丑 乙巳 | 7 / 6 / 1 / 23 | 2002-12-17 08:37:01 |
| 31–59 | 乙亥 壬午 丁丑 乙巳 | 7 / 6 / 1 / 22 | 2002-12-17 07:37:31 |

使用 1901–2098 年公曆日期。HH:mm 逐一查看 60 個整秒，HH:mm:ss 依紀錄的秒數計算。原排盤入口取 :00。逆排取出生當刻或之前最近的節，順排取嚴格晚於出生時刻的下一節。三天換一年、六小時換一個月、十二分鐘換一天、三十秒換一小時。餘秒只記入明細。引擎依序加年、月、日、小時，當月沒有對應日期時取月底。起運是名義曆法時間，未附加未來時差。

此版真太陽時從 :00 起算，排柱時間顯示的秒數來自校正。V2 間隔仍依每一秒的民用時間計算。

## 六個分界問題

### 為什麼晚出生一秒，起運反而提早？

1995-06-15，UTC+08，東經 120°、北緯 30°，女，民用時間、23 時換日。09:37:00 距小暑 1,945,440 秒，:01 距小暑 1,945,439 秒。換算少一小時，出生時間多一秒，名義起運就從 2002-12-17 09:37:00 提早到當天 08:37:01。四柱不變。

[09:37 · 一秒跨過取整點](https://prcrecluse.github.io/fatepal/zh-tw/birth-seconds/#hour) · [09:37:01 · 已知出生秒數](https://prcrecluse.github.io/fatepal/zh-tw/birth-seconds/#exact)

`node examples/bazi-second.mjs zh-tw second`

### 立春當分鐘的第 07 秒一定換柱嗎？

FPW-010 在 2024-02-04 16:27:07（UTC+08）交立春。依民用時間排柱，癸卯 乙丑換成甲辰 丙寅。此例由順轉逆，當秒間隔為零。改用真太陽時，60 個排柱時間都是 16:13:08。從 :07 起，53 個 V2 結果回傳 PILLAR_TERM_BOUNDARY_MISMATCH。

[立春 · 民用時間](https://prcrecluse.github.io/fatepal/zh-tw/birth-seconds/#spring) · [立春 · 真太陽時](https://prcrecluse.github.io/fatepal/zh-tw/birth-seconds/#solar-clock)

`node examples/bazi-second.mjs zh-tw spring`

### 出生只差一秒，起運會跨年嗎？

將 FPX-070 的奧克蘭時間從 2022-04-03 02:30 改為 02:33。第一次 UTC+13，:14 與 :15 的名義起運分別為 2023-01-01 00:33:14、2022-12-31 23:33:15。第二次 UTC+12，兩者都在 2022 年。四筆同為壬寅 癸卯 丙戌 己丑，首運甲辰，起歲 0 是有效值。

[奧克蘭 · 第一次 02:33](https://prcrecluse.github.io/fatepal/zh-tw/birth-seconds/#fold-a) · [奧克蘭 · 第二次 02:33](https://prcrecluse.github.io/fatepal/zh-tw/birth-seconds/#fold-b)

`node examples/bazi-second.mjs zh-tw fold`

### 沒有 UTC 和無法起運有何不同？

紐約在 2021-03-14 跳過 02:17。2021-11-07 的兩次 01:30 則分別對應 05:30 與 06:30 UTC。兩個瞬時都存在，但 FPX-049 兩盤都無法提供 V2 起運。FPX-066 中豪勳爵島只回撥半小時。選擇前須逐一核對時差。

[紐約 · 跳過的 02:17](https://prcrecluse.github.io/fatepal/zh-tw/birth-seconds/#gap) · [紐約 · 重複的 01:30](https://prcrecluse.github.io/fatepal/zh-tw/birth-seconds/#new-york) · [豪勳爵島 · 回撥半小時](https://prcrecluse.github.io/fatepal/zh-tw/birth-seconds/#half-hour)

`node examples/bazi-second.mjs zh-tw gap`

### 閏日 23:55 的日柱如何決定？

將 FPX-001 設為 2024-02-29 23:55:07（UTC+08）。午夜換日的日柱是癸亥，23 時換日則是甲子。兩盤時柱都是甲子，名義起運同為 2032-08-06 07:55:07。

[閏日 · 午夜換日](https://prcrecluse.github.io/fatepal/zh-tw/birth-seconds/#leap) · [閏日 · 23 時換日](https://prcrecluse.github.io/fatepal/zh-tw/birth-seconds/#late-zi)

`node examples/bazi-second.mjs zh-tw leap`

### 同一分鐘內的可用時差會變嗎？

沿用 FPW-009 座標，另設日期並採民用時間。依 tzdb 2026e，加德滿都 1919-12-31 23:48 的前 44 秒僅有 +05:41:16，整分鐘時差介面無法採用。從 :44 起才另有 +05:30，選用後有 16 個候選可算。各裝置的時區資料可能不同。

[加德滿都 · 分鐘內回撥](https://prcrecluse.github.io/fatepal/zh-tw/birth-seconds/#history)

`node examples/bazi-second.mjs zh-tw history`

## 全部 60 個候選秒數

| 秒 | 間隔（秒） | 餘秒 | 名義當地起運 |
| --- | --- | --- | --- |
| 00 | 1945440 | 0 | 2002-12-17 09:37:00 |
| 01 | 1945439 | 29 | 2002-12-17 08:37:01 |
| 02 | 1945438 | 28 | 2002-12-17 08:37:02 |
| 03 | 1945437 | 27 | 2002-12-17 08:37:03 |
| 04 | 1945436 | 26 | 2002-12-17 08:37:04 |
| 05 | 1945435 | 25 | 2002-12-17 08:37:05 |
| 06 | 1945434 | 24 | 2002-12-17 08:37:06 |
| 07 | 1945433 | 23 | 2002-12-17 08:37:07 |
| 08 | 1945432 | 22 | 2002-12-17 08:37:08 |
| 09 | 1945431 | 21 | 2002-12-17 08:37:09 |
| 10 | 1945430 | 20 | 2002-12-17 08:37:10 |
| 11 | 1945429 | 19 | 2002-12-17 08:37:11 |
| 12 | 1945428 | 18 | 2002-12-17 08:37:12 |
| 13 | 1945427 | 17 | 2002-12-17 08:37:13 |
| 14 | 1945426 | 16 | 2002-12-17 08:37:14 |
| 15 | 1945425 | 15 | 2002-12-17 08:37:15 |
| 16 | 1945424 | 14 | 2002-12-17 08:37:16 |
| 17 | 1945423 | 13 | 2002-12-17 08:37:17 |
| 18 | 1945422 | 12 | 2002-12-17 08:37:18 |
| 19 | 1945421 | 11 | 2002-12-17 08:37:19 |
| 20 | 1945420 | 10 | 2002-12-17 08:37:20 |
| 21 | 1945419 | 9 | 2002-12-17 08:37:21 |
| 22 | 1945418 | 8 | 2002-12-17 08:37:22 |
| 23 | 1945417 | 7 | 2002-12-17 08:37:23 |
| 24 | 1945416 | 6 | 2002-12-17 08:37:24 |
| 25 | 1945415 | 5 | 2002-12-17 08:37:25 |
| 26 | 1945414 | 4 | 2002-12-17 08:37:26 |
| 27 | 1945413 | 3 | 2002-12-17 08:37:27 |
| 28 | 1945412 | 2 | 2002-12-17 08:37:28 |
| 29 | 1945411 | 1 | 2002-12-17 08:37:29 |
| 30 | 1945410 | 0 | 2002-12-17 08:37:30 |
| 31 | 1945409 | 29 | 2002-12-17 07:37:31 |
| 32 | 1945408 | 28 | 2002-12-17 07:37:32 |
| 33 | 1945407 | 27 | 2002-12-17 07:37:33 |
| 34 | 1945406 | 26 | 2002-12-17 07:37:34 |
| 35 | 1945405 | 25 | 2002-12-17 07:37:35 |
| 36 | 1945404 | 24 | 2002-12-17 07:37:36 |
| 37 | 1945403 | 23 | 2002-12-17 07:37:37 |
| 38 | 1945402 | 22 | 2002-12-17 07:37:38 |
| 39 | 1945401 | 21 | 2002-12-17 07:37:39 |
| 40 | 1945400 | 20 | 2002-12-17 07:37:40 |
| 41 | 1945399 | 19 | 2002-12-17 07:37:41 |
| 42 | 1945398 | 18 | 2002-12-17 07:37:42 |
| 43 | 1945397 | 17 | 2002-12-17 07:37:43 |
| 44 | 1945396 | 16 | 2002-12-17 07:37:44 |
| 45 | 1945395 | 15 | 2002-12-17 07:37:45 |
| 46 | 1945394 | 14 | 2002-12-17 07:37:46 |
| 47 | 1945393 | 13 | 2002-12-17 07:37:47 |
| 48 | 1945392 | 12 | 2002-12-17 07:37:48 |
| 49 | 1945391 | 11 | 2002-12-17 07:37:49 |
| 50 | 1945390 | 10 | 2002-12-17 07:37:50 |
| 51 | 1945389 | 9 | 2002-12-17 07:37:51 |
| 52 | 1945388 | 8 | 2002-12-17 07:37:52 |
| 53 | 1945387 | 7 | 2002-12-17 07:37:53 |
| 54 | 1945386 | 6 | 2002-12-17 07:37:54 |
| 55 | 1945385 | 5 | 2002-12-17 07:37:55 |
| 56 | 1945384 | 4 | 2002-12-17 07:37:56 |
| 57 | 1945383 | 3 | 2002-12-17 07:37:57 |
| 58 | 1945382 | 2 | 2002-12-17 07:37:58 |
| 59 | 1945381 | 1 | 2002-12-17 07:37:59 |

## 來源與驗算

四柱及 DAYUN_SECOND_V2 計算明細來自 OpenFate 八字 2.2.0。lunar-javascript 1.7.7 依 UTC+08 提供交節表。FatePal 核對民用時間、劃分秒數區間並比較名義起運時間。

336 個模擬出生分鐘逐秒驗算共 20,160 個候選。V2 可算 19,920 個，另 240 個來自 FPX-049 和 FPX-053。採同一引擎核對輸入與明細，延伸範例另計。

```sh
node examples/bazi-second.mjs zh-tw
node --test test/bazi-second.test.mjs
```

- [逐秒驗算](https://github.com/PRCrecluse/fatepal/blob/main/docs/bazi-second.zh-TW.md)
- [計算原始碼](https://github.com/PRCrecluse/fatepal/blob/main/src/bazi-second.mjs)
- [邊界測試](https://github.com/PRCrecluse/fatepal/blob/main/test/bazi-second.test.mjs)
- [命令列範例](https://github.com/PRCrecluse/fatepal/blob/main/examples/bazi-second.mjs)
- [模擬對照](https://github.com/PRCrecluse/fatepal/blob/main/src/cases.mjs)
- [出生時段](https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/examples.mjs)
- [20,160 個候選驗算](https://github.com/PRCrecluse/fatepal/blob/main/experiments/bazi-second/audit.mjs)
- [OpenFate BaZi 2.2.0](https://github.com/openfate-ai/bazi-engine/blob/e95f4ecd84ea440992464949c83ec0da7543a430/src/index.ts#L101-L258)
- [DAYUN_SECOND_V2](https://github.com/openfate-ai/bazi-engine/blob/e95f4ecd84ea440992464949c83ec0da7543a430/src/core/dayun-timing.ts#L185-L354)
- [true-solar-time 4.0.2](https://github.com/openfate-ai/true-solar-time/blob/fd6c209cef5457d2a25b569aa8b52657814bb01b/src/core/engine.ts#L31-L43)
- [檢查回撥](https://prcrecluse.github.io/fatepal/zh-tw/local-mcp/#fold)
- [個人命盤報告](https://prcrecluse.github.io/fatepal/zh-tw/personal-report/)
- [來源與授權](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)
- [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

FatePal contributors · OpenFate Engineering · OpenFate · MIT · CC BY 4.0
