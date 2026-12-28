# 用三個範例核對命盤

[整點反查漏掉的 32 分鐘](../experiments/clock-resolution/README.zh-TW.md)可逐分鐘排盤核對。另見[三組 Hugging Face 測試資料](../huggingface/studies/README.md)。

[English](chart-studies.md) · [简体中文](chart-studies.zh-CN.md) · [專案首頁](../README.zh-TW.md)

以下使用模擬資料。您可以直接開啟線上工具，也可以先在專案根目錄使用 Node.js 20 或更新版本執行 `npm ci --ignore-scripts`，之後就能離線重算。請勿在公開範例中填入個人的出生資料。

## 四柱完全相同，能推回出生的確切分鐘嗎？

[開啟四柱反查](https://prcrecluse.github.io/fatepal/zh-tw/reverse-bazi/) · [輸入格式與限制](../experiments/pillar-reverse/README.md)

**本例有 120 個整分符合條件。** 年柱乙亥、月柱壬午、日柱丁丑、時柱乙巳，設定東經 120°、UTC+08:00、鐘錶時間、23:00 換日。逐分鐘查詢 1995 年，符合的時段是 6 月 15 日 09:00 到 10:59，包含起訖兩端。09:37 也在範圍內。光憑四柱，無法證實紀錄上的 09:37 就是實際出生時間。

```sh
node experiments/pillar-reverse/run.mjs < experiments/pillar-reverse/example.json
```

先核對 `coverage.checked` 和 `coverage.matchingMinutes`，再查看 `matches[0].first.local`。只將 `solar` 改為 `true`，同一組四柱對應的鐘錶時間就改為 09:01 到 11:00。查詢範圍最多 366 天。遇到時鐘回撥時，當地時間的分鐘數與實際 UTC 時刻數請分開計算。跳過的分鐘、無法核對的歷史秒級時差、確定不符的時刻也要分開列出。

## 紫微官祿宮沒有主星，為何還有化科？

[開啟單宮查詢](https://prcrecluse.github.io/fatepal/zh-tw/palaces/) · [原始欄位說明](ziwei-palace.md)

**這裡的空宮指宮內沒有主星。** 開啟 FPX-018 的 B 盤，官祿宮仍有文昌化科。解讀時借用夫妻宮的天機、天梁，天機化權仍留在夫妻宮。當解讀提到某顆星，請先確認它在原盤的位置。

```sh
node examples/ziwei-palace.mjs --full Career FPX-018 b
```

將 `base.majorStars`、`base.minorStars` 和 `opposite.majorStars` 並排比較。依 `evidence` 標示的根物件查找欄位。引用時請保留範例編號、盤別與宮名。336 筆輸入的 4,032 個宮位裡，有 670 個宮位沒有主星。此數字只描述這批範例。

## 同一顆金星，為什麼有時在第 3 宮，有時在第 2 宮？

[比較兩種宮位制](https://prcrecluse.github.io/fatepal/zh-tw/houses/) · [宮頭與數值精度](../experiments/house-comparison/README.md)

**這次改變的是第一宮的起點。** 臺北時間 2024 年 4 月 9 日 02:00（UTC+08:00），金星黃經為 4.42743609°。整宮制從 300° 起算，等宮制從約 307.73473863° 的上升點起算。跨過 360° 後，金星相對於兩個起點的順行角距分別約為 64.43° 與 56.69°。每 30° 一宮，前者落在第 3 宮，後者落在第 2 宮。

```sh
node experiments/house-comparison/run.mjs --trace Venus < experiments/house-comparison/example.json
```

查看 `trace.wholeSign.house` 和 `trace.equal.house`。判斷落宮時要用未經四捨五入的數值。若天體接近宮頭，引擎回傳的宮位與直接比對區間的結果有出入，請保留兩項結果。沒有經緯度時只算地心位置，省略宮位。

## 重算與引用

```sh
node examples/check-studies.mjs
node experiments/pillar-reverse/verify.mjs
node experiments/house-comparison/verify.mjs
node --test test/pillar-reverse.test.mjs test/ziwei-palace.test.mjs test/house-comparison.test.mjs
```

336 筆西洋占星輸入資料中，UTC 時刻和經緯度可能重複。若計入全部輸入，3,360 筆天體落宮資料中有 1,659 筆改變。依時刻和座標排除重複資料後，共有 288 張盤，2,880 筆落宮資料中有 1,375 筆改變。這些數字用來核對計算方法，無法衡量預測準確度。

[來源與引用方式](../NOTICE.md) · [程式碼授權](../LICENSE) · [範例清單](cases.md)
