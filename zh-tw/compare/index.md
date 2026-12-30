# 出生時間一改，哪些章節會跟著變？

一次比對八字、紫微斗數與西洋占星共 39 章，分別核對解讀文字與引用欄位。

下方範例記錄的時間是 03:02。改採真太陽時後，時柱從壬寅變成辛丑。英文版談和解的短文用字相同，引用的時干十神卻從正官變成偏財。

兩側均為模擬紀錄，2000 年 2 月 29 日 03:02，UTC+08:00，東經 121.52°、北緯 31.18°。皆採女性設定、午夜換日。校正後的時間回到 02:55:27，日柱仍為丁巳。

```text
A · 2000-02-29T03:02:00 · 壬寅 · 正官 · day-hour-harm
B · 2000-02-29T02:55:27 · 辛丑 · 偏财 · day-hour-no-link
```

`/pillars/hour/stemTenGod`　正官 → 偏财

A 盤的月支、時支都是寅。B 盤的月支寅與日支巳依然有關聯，只是資料位置不同。另看日支與時支，巳與寅的關係已不存在。核對兩張命盤時，要先看柱位再比對索引。

三套系統各有 13 章。中文原文與英文導讀可能引用不同欄位，統計依所選的解讀語言計算。僅憑一個引用值改變，無法確定文字改變的原因。

也可以自行設定兩側的條件。請輸入確切的記錄時間，時辰不詳時請勿代填午夜。

排盤在本頁完成。匯出的報告含兩組輸入與解讀，請妥善保管檔案。

可輸入所在地的時區名稱，確認當天適用的 UTC 時差。時鐘撥慢時，同一分鐘可能有兩個選項。時差以小時為單位，例如 5.75。

[出生時間遇到日光節約時間結束，逐分鐘比對 24 次時鐘回撥紀錄](https://prcrecluse.github.io/fatepal/zh-tw/repeated-time/)

```sh
node src/cli.mjs compare-readings examples/reading-comparison.json
```

[雙盤報告比對](https://prcrecluse.github.io/fatepal/zh-tw/compare/) · [JSON](https://github.com/PRCrecluse/fatepal/blob/main/examples/reading-comparison.json) · [原始碼與方法](https://github.com/PRCrecluse/fatepal/blob/main/docs/reading-comparison.md)

解讀取自傳統規則。比對結果供核對計算與引用，無法驗證預測是否有效。

FatePal 貢獻者編寫比對功能與英文導讀。排盤引擎和中文原文來自 OpenFate。程式碼採 MIT 授權，解讀內容及改寫採 CC BY 4.0。

[來源與授權](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)

[查詢 147 條規則的公開範例](https://prcrecluse.github.io/fatepal/zh-tw/patterns/index.md)

[English](https://prcrecluse.github.io/fatepal/compare/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/compare/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/compare/index.md)
