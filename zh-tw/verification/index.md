# 同一時刻，為何排出兩個月柱？

[FatePal · 時間與星曆核對](https://prcrecluse.github.io/fatepal/zh-tw/verification/) · FatePal contributors · Chart Lab 1.1.0 · Chart Pairs 1.0.0 · 2026-12-28

紐約出現兩次 01:30，實際相隔一小時，兩者都在立冬之後。直接拿排盤時間查表，月柱是戊戌。把出生時間和交節時間換算到同一時區，則是己亥。

## 同一個鐘點，兩個時刻

2021-11-07 04:58:46 UTC · 立冬 · 太陽黃經 225°

2021-11-07 05:30:00 UTC · A · 紐約 01:30 · UTC−04:00

2021-11-07 06:30:00 UTC · B · 紐約 01:30 · UTC−05:00

交節時刻依參考星曆四捨五入到秒。兩個 UTC 時刻取自 FPX-049。

## 報告採用哪一個月柱？

FatePal Chart Pairs 1.0.0 保留原演算法的排盤時間，八字報告依戊戌月解讀。內建節氣表採 UTC+08:00，當天 12:58:47 交節。直接以當地的 01:30 查表，會落在交節之前。換算成節氣表的時區後，紐約的兩筆時間分別是 13:30 和 14:30，兩者都已交節。

洛杉磯的 FPX-053 也有相同情況。336 筆中有 4 筆的月柱不同，其餘三柱皆一致。這 4 筆無法精確到秒推算起運時間，引擎保留舊演算法的估計值。更換月柱的判定方式時，也要重新計算相關解讀。

以 Skyfield 和 JPL DE421 推算，太陽黃經約在 04:58:46 UTC 到達 225°，內建表為 04:58:47 UTC。本例的月柱差異來自時間基準的選擇，相差 1 秒不影響判定。

[FPX-049](https://prcrecluse.github.io/fatepal/#case=FPX-049&lang=zh-TW) · [FPX-053](https://prcrecluse.github.io/fatepal/#case=FPX-053&lang=zh-TW)

## 兩套計算相差多少？

| 項目 | 筆數 | 中位數 | P95 | 最大值 |
| --- | --- | --- | --- | --- |
| 太陽 | 336 | 0.408″ | 0.675″ | 1.296″ |
| 月亮 | 336 | 0.463″ | 1.469″ | 2.729″ |
| 上升點 | 336 | 2.589″ | 8.050″ | 13.022″ |
| 天頂 | 336 | 2.677″ | 8.769″ | 10.177″ |
| 八字真太陽時 | 24 | 1.178 秒 | 2.675 秒 | 3.315 秒 |
| 紫微真太陽時 | 24 | 1.086 秒 | 1.898 秒 | 2.315 秒 |

表內為絕對差。1 度等於 3,600 角秒（″），末兩列是時間差，單位為秒。P95 為使用線性內插計算的第 95 百分位數。每組兩筆都列入統計，包含重複時刻。

336 筆輸入的 UTC 時刻、日柱、時柱、紫微安星日期和上升星座都相符。24 組重複鐘點的兩個時差都符合當地時區規則。24 筆採用真太陽時，其中 11 筆的紫微時間比八字晚 1 秒，這些例子都沒有跨越時辰。

核對範圍限於合成案例中的指定欄位和計算方式，未驗證完整命盤、所有日期或解讀的預測效力。案例特別挑選交界情形，比例無法推估一般人口的發生率。

## 逐筆查看核對結果

下表為帶正負號的差值，等於發布值減去參考值。橫線表示未採用真太陽時。點選編號即可查看原始對照。

[rows.csv](https://prcrecluse.github.io/fatepal/verification/rows.csv) · [rows.jsonl](https://prcrecluse.github.io/fatepal/verification/rows.jsonl) · [results.json](https://prcrecluse.github.io/fatepal/verification/results.json) · [SHA256SUMS](https://prcrecluse.github.io/fatepal/verification/SHA256SUMS)

月柱不同 · [FPX-049-A](https://prcrecluse.github.io/fatepal/zh-tw/verification/#FPX-049-A) · [FPX-049-B](https://prcrecluse.github.io/fatepal/zh-tw/verification/#FPX-049-B) · [FPX-053-A](https://prcrecluse.github.io/fatepal/zh-tw/verification/#FPX-053-A) · [FPX-053-B](https://prcrecluse.github.io/fatepal/zh-tw/verification/#FPX-053-B)

時間相差 1 秒 · [FPX-026-B](https://prcrecluse.github.io/fatepal/zh-tw/verification/#FPX-026-B) · [FPX-028-B](https://prcrecluse.github.io/fatepal/zh-tw/verification/#FPX-028-B) · [FPX-033-B](https://prcrecluse.github.io/fatepal/zh-tw/verification/#FPX-033-B) · [FPX-034-B](https://prcrecluse.github.io/fatepal/zh-tw/verification/#FPX-034-B) · [FPX-036-B](https://prcrecluse.github.io/fatepal/zh-tw/verification/#FPX-036-B) · [FPX-037-B](https://prcrecluse.github.io/fatepal/zh-tw/verification/#FPX-037-B) · [FPX-038-B](https://prcrecluse.github.io/fatepal/zh-tw/verification/#FPX-038-B) · [FPX-039-B](https://prcrecluse.github.io/fatepal/zh-tw/verification/#FPX-039-B) · [FPX-040-B](https://prcrecluse.github.io/fatepal/zh-tw/verification/#FPX-040-B) · [FPX-045-B](https://prcrecluse.github.io/fatepal/zh-tw/verification/#FPX-045-B) · [FPX-048-B](https://prcrecluse.github.io/fatepal/zh-tw/verification/#FPX-048-B)

## 重現核對結果

獨立 Python 程式還原 UTC 時刻，透過 tzdata 核對時區，再用 Skyfield 讀取 DE421 星曆。在當地座標系中計算黃道與東方地平線、上中天子午圈的交點。日柱以 2024 年 8 月 28 日甲子日為基準。方法說明列出時間與角度的定義、資料來源及套件版本。

請在 v1.1.0 原始碼目錄下，使用獨立的 Python 3.12 虛擬環境

```sh
python3 -m pip install -r verification/requirements.txt
python3 verification/check.py
```

## 資料來源與引用

FatePal contributors · Chart Lab 1.1.0 · Chart Pairs 1.0.0. 引用時請列出軟體版本、Chart Pairs 1.0.0、案例編號及 A 或 B，保留 OpenFate 署名並註明修改之處。

[核對方法](https://github.com/PRCrecluse/fatepal/blob/v1.1.0/verification/README.md) · [二十四節氣](https://www.hko.gov.hk/en/gts/time/24solarterms.htm) · [干支表](https://www.hko.gov.hk/en/gts/time/stemsandbranches.htm) · [原始碼](https://github.com/PRCrecluse/fatepal/blob/v1.1.0/verification/check.py) · [時區說明](https://fatepal.ai/zh-tw/learn/calendar/birth-time-zone-conversion) · [Skyfield · DE421](https://rhodesmill.org/skyfield/planets.html) · [OpenFate](https://github.com/PRCrecluse/fatepal/blob/v1.1.0/NOTICE.md) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

[168 組對照](https://prcrecluse.github.io/fatepal/zh-tw/data/) · [GitHub](https://github.com/PRCrecluse/fatepal)
