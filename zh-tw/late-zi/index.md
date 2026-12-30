# 凌晨零點出生，日柱仍是前一天？

有可能。以 FPW-017 為例，當地時鐘剛到零點，換算為真太陽時卻是前一天的 23:59:59。此時排盤程式與只讀取四柱的檢核工具，推算時柱時可能會採用不同的日干。

[開啟紀錄 · FPW-017](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-017-1)

[English](https://prcrecluse.github.io/fatepal/late-zi/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/index.md)

## 一起看這三分鐘

範例採用 Asia/Shanghai 時區，東經 123.095° 是為比對而設定的模擬座標。經度與均時差合併校正後，取整至秒，剛好慢了一秒。表中相鄰兩筆紀錄相隔一分鐘。

| 當地時間 | 排盤時間 | 日柱 | 時柱 | 依日干推算 |
| --- | --- | --- | --- | --- |
| [2024-02-29 23:59](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-017-0) | 2024-02-29 23:58:59 | 癸亥 | 甲子 | 壬子 |
| [2024-03-01 00:00](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-017-1) | 2024-02-29 23:59:59 | 癸亥 | 甲子 | 壬子 |
| [2024-03-01 00:01](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-017-2) | 2024-03-01 00:00:59 | 甲子 | 甲子 | 甲子 |

## 檢核工具為何算出壬子？

畫面上的日柱是癸亥。依癸日推算，子時從壬起，時柱為壬子。這個晚子時，排盤程式已採用隔天的天干甲，得到甲子。到了當地時間 00:01，校正後的日期也變了，兩種算法就都得到甲子。遇到提示時，請先確認設定。

[檢核這組四柱](https://fatepal.ai/zh-tw/developers/examples) · [認識子時換日](https://fatepal.ai/zh-tw/learn/calendar/zi-hour-rollover)

## 93 筆提示，實際有幾種情況？

17 個時段共 1,841 筆觀測，其中 93 筆需要確認。四個時段互有重疊，依 UTC 時間去除重複紀錄，剩下 61 個時間點。若以四柱比對，則只剩一組，甲辰 丙寅 癸亥 甲子。這些數字來自模擬範例，無法推估實際人口占比。

## 用四柱反查來核對

對應的四次反查分別找到 16、15、60、2 筆紀錄。各時段的列號從 0 開始。只看四柱時即使出現提示，仍可能查到與原設定相符的時間。

| 時段 | 列號範圍 | 符合筆數 | 反查編號 |
| --- | --- | --- | --- |
| [FPW-002](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-002-15) | 15–30 | 16 | [FPW-002.2](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#pillar_reverse) |
| [FPW-011](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-011-0) | 0–14 | 15 | [FPW-011.1](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#pillar_reverse) |
| [FPW-014](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-014-1380) | 1380–1439 | 60 | [FPW-014.13](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#pillar_reverse) |
| [FPW-017](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-017-0) | 0–1 | 2 | [FPW-017.1](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#pillar_reverse) |

## 只看當地時間是不是晚上 11 點，夠嗎？

不夠。FPX-036-B 記錄的當地時間是 23:04，校正後為 22:29:46，不需再確認。FPW-017 的第 1 號紀錄剛好相反，當地時間是零點，校正後仍是前一天晚上 11 點多。判斷時應以排盤採用的時間為準。

## 再看 168 組命盤比對

336 份命盤中，35 份出現提示，分布在 31 組，涵蓋 24 組相異的四柱。把每筆輸入的那一分鐘拆成 60 秒重算，20,160 筆紀錄中有 2,100 筆出現提示。這 35 份命盤各計了 60 次，無法當成 2,100 個獨立案例。

## 各時段比較

| 時段 | 時區 | 當地時間範圍 | 換日 | 觀測 | 確認 |
| --- | --- | --- | --- | --- | --- |
| [FPW-001](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-001-0) | Asia/Shanghai | 2024-02-29 22:45–23:15 | 23:00 | 31 | 0 |
| [FPW-002](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-002-0) | Asia/Shanghai | 2024-02-29 22:45–23:15 | 00:00 | 31 | 16 |
| [FPW-003](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-003-0) | America/New_York | 2021-11-07 01:20–01:40 | 00:00 | 42 | 0 |
| [FPW-004](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-004-0) | America/New_York | 2021-11-07 01:20–01:40 | 00:00 | 42 | 0 |
| [FPW-005](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-005-0) | America/New_York | 2021-03-14 01:55–03:05 | 00:00 | 11 | 0 |
| [FPW-006](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-006-0) | America/New_York | 2021-03-14 02:15–02:20 | 00:00 | 0 | 0 |
| [FPW-007](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-007-0) | Australia/Lord_Howe | 2024-04-07 01:15–02:15 | 00:00 | 91 | 0 |
| [FPW-008](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-008-0) | Australia/Lord_Howe | 2024-10-06 01:45–02:45 | 00:00 | 31 | 0 |
| [FPW-009](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-009-0) | Asia/Kathmandu | 2024-01-12 06:45–07:15 | 00:00 | 31 | 0 |
| [FPW-010](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-010-0) | Asia/Shanghai | 2024-02-04 16:10–16:45 | 00:00 | 36 | 0 |
| [FPW-011](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-011-0) | Asia/Taipei | 2024-02-29 23:45–00:15 | 00:00 | 31 | 15 |
| [FPW-012](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-012-0) | Pacific/Apia | 2011-12-30 00:00–23:59 | 00:00 | 0 | 0 |
| [FPW-013](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-013-0) | Asia/Kathmandu | 1986-01-01 00:00–00:29 | 00:00 | 15 | 0 |
| [FPW-014](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-014-0) | Asia/Shanghai | 2024-02-29 00:00–23:59 | 00:00 | 1440 | 60 |
| [FPW-015](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-015-0) | Pacific/Apia | 2011-12-31 11:59–12:01 | 00:00 | 3 | 0 |
| [FPW-016](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-016-0) | Asia/Shanghai | 2024-02-29 22:59–23:01 | 23:00 | 3 | 0 |
| [FPW-017](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-017-1) | Asia/Shanghai | 2024-02-29 23:59–00:01 | 00:00 | 3 | 2 |

## 重算與引用

FatePal 貢獻者，《晚子時核對實驗》第一版。採用六套資料集中的八張固定測試表。四柱輸入測試另列為對照。引用時建議註明時段編號、列號、UTC 時間、採用的計時方式及換日設定。實驗只核對程式的計算規則，不預測個人經歷。

- [實驗與原始碼](https://github.com/PRCrecluse/fatepal/blob/main/experiments/late-zi/README.md)
- [逐分鐘 CSV](https://prcrecluse.github.io/fatepal/late-zi/observations.csv)
- [統計 JSON](https://prcrecluse.github.io/fatepal/late-zi/summary.json)
- [四柱檢核工具](https://github.com/PRCrecluse/fatepal-bazi-check)
- [原始資料表](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#observations)
- [來源與署名](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)
- [九城範例](https://github.com/PRCrecluse/fatepal/blob/main/docs/places/city-pillars.md)

衍生資料署名 · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
