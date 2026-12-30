# 哪些時段符合這組四柱？

輸入八字，查詢符合的國曆日期與時段。固定東經 120°、UTC+08:00，比較真太陽時與鐘錶時間、23 點與午夜換日，逐分查看交節前後的四柱。

東經 120° · UTC+08:00 · 不採日光節約時間

[查詢符合的時段](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/)

[清明 · 3 分鐘](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/#qingming) · [立春 · 1 分鐘](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/#lichun) · [晚子時](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/#zi) · [六月 · 2 小時](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/#june) · [兩段 14 分鐘](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/#apart)

比較研究 · 2024-04-04

## 為什麼 2024 年 4 月 4 日只有三分鐘符合？

**甲辰 丁卯 戊戌 庚申** · 真太陽時 · 23:00

- 2024-04-04 15:03 – 15:05 · 3 分鐘
- 2084-03-20 15:08 – 17:07 · 120 分鐘

以鐘錶時間顯示，起訖的兩分鐘都算在內

依這份曆表，清明在 15:02:17 交節。鐘錶走到 15:03 時，真太陽時為 15:00:07，已進入申時，月柱仍為丁卯。到 15:05 時，真太陽時為 15:02:07，距離交節還有 10 秒。15:06 再查，月柱已是戊辰。2084 年 3 月 20 日也會出現相同的四柱。

| 鐘錶時間 | 真太陽時 | 真太陽時的月柱 | 真太陽時的時柱 |
| --- | --- | --- | --- |
| 15:02 | 14:59:07 | 丁卯 | 己未 |
| 15:03 | 15:00:07 | 丁卯 | 庚申 |
| 15:04 | 15:01:07 | 丁卯 | 庚申 |
| 15:05 | 15:02:07 | 丁卯 | 庚申 |
| 15:06 | 15:03:07 | 戊辰 | 庚申 |

## 一天只取 12 個時刻，會漏掉哪些組合？

比對 OpenFate 公開樣本，從 1900 年 1 月 1 日到 2026 年 11 月 22 日，固定東經 120°，採真太陽時於 23 點換日。556,164 個代表時刻共有 402,736 組不同的四柱。逐一檢查 66,739,680 個整分後，找到 403,429 組。多出的 693 組當中，692 組緊鄰交節，1 組出現在比較期末。這裡只比較取樣涵蓋的範圍。

[OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0) · [新增的 693 組時段](https://prcrecluse.github.io/fatepal/pillar-index/additional.csv)

## 兩種計時方式都查到 14 分鐘，怎麼連一分鐘都沒重疊？

1921 年 11 月 8 日，辛酉 己亥 乙亥 己卯按真太陽時對應 06:30–06:43，按鐘錶時間則對應 06:46–06:59。兩段各有 14 分鐘，中間隔了兩分鐘。

以 23 點換日，這份 1900–2099 年曆表中有 497,270 組四柱，兩種計時方式查到的分鐘數相同。逐分比對後，只有 6,533 組連實際時刻也完全相同。

[兩段 14 分鐘](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/#apart) · [檢核方式與資料](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/README.md)

## 兩種計時方式各查到 123 分鐘，有幾分鐘重疊？

反查甲辰 丁卯 戊戌 庚申，按鐘錶時間和真太陽時各找到 123 分鐘。其中有 112 分鐘重疊，扣掉重複的部分後，共有 134 分鐘符合。

[核對原表的 5 筆資料](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#intervals) · [JSON](https://prcrecluse.github.io/fatepal/datasets/overlap.json)

## 能靠八字確定出生時間嗎？

同一組四柱可能相隔數十年再度出現。這裡固定時差，每分鐘取第 0 秒，再依選用的時鐘查交節表。其他經度、歷史時區異動及分鐘內的變化都要另外計算。結果只能顯示符合的時段，無法確認個人身分或實際出生時間。

[使用 FatePal 比較可能的出生時辰](https://fatepal.ai/zh-tw/tools/birth-hour)

## FatePal Pillar Index 1.0.0

資料涵蓋 105,190,560 個整分，四種設定共用 1,866,256 列。依單一欄位反查時，請先合併相連的結果再計算時段數。

- [下載完整資料表](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip)
- [Parquet](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/intervals.parquet)
- [原始碼與測試](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0/experiments/pillar-index)
- [FatePal Pillar Index 1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/pillar-index-v1.0.0)
- [新增的 693 組時段](https://prcrecluse.github.io/fatepal/pillar-index/additional.csv)
- [JSON](https://prcrecluse.github.io/fatepal/pillar-index/summary.json)
- [OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0)
- [署名與授權](https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/attribution.txt)
- [其他地點](https://prcrecluse.github.io/fatepal/zh-tw/reverse-bazi/)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

[English](https://prcrecluse.github.io/fatepal/pillar-index/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/) · [日本語](https://prcrecluse.github.io/fatepal/ja/pillar-index/) · [한국어](https://prcrecluse.github.io/fatepal/ko/pillar-index/) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/pillar-index/) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/pillar-index/) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/) · [Español](https://prcrecluse.github.io/fatepal/es/pillar-index/) · [Français](https://prcrecluse.github.io/fatepal/fr/pillar-index/) · [Deutsch](https://prcrecluse.github.io/fatepal/de/pillar-index/) · [Italiano](https://prcrecluse.github.io/fatepal/it/pillar-index/)
