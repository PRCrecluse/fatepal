# 出生只差一秒，起運年份也會跟著變嗎？

[English](bazi-second.md) · [简体中文](bazi-second.zh-CN.md) · 繁體中文 · [模組](../src/bazi-second.mjs) · [CLI](../examples/bazi-second.mjs) · [測試](../test/bazi-second.test.mjs)

**會，得看這一秒是否跨過換算門檻。** 以奧克蘭 2022 年 4 月 3 日回撥的時鐘為例，將 [FPX-070](../data/pairs.jsonl) 的 02:30 改為 02:33，其他條件照舊。這是另外設計的對照，原始資料仍是 02:30。四筆的四柱都是壬寅 癸卯 丙戌 己丑，第一步大運都是甲辰。

| 當地時差 | 出生時間換成 UTC | 出生地的名義起運時間 | 起歲標記 |
| --- | --- | --- | --- |
| +13 | 2022-04-02T13:33:14Z | 2023-01-01 00:33:14 | 1 |
| +13 | 2022-04-02T13:33:15Z | 2022-12-31 23:33:15 | 0 |
| +12 | 2022-04-02T14:33:14Z | 2022-12-27 00:33:14 | 0 |
| +12 | 2022-04-02T14:33:15Z | 2022-12-26 23:33:15 | 0 |

第一次出現 02:33 時，從第 14 秒到清明還有 193,620 秒。再過一秒，間隔縮為 193,619 秒。V2 將三天換算為一年、六小時換算為一個月、十二分鐘換算為一天、三十秒換算為一小時。餘下的 29 秒記在 `sourceRemainderSeconds`，不進位。換算少了一小時，出生的時鐘卻多走了一秒，名義起運因此提早 **59 分 59 秒**，剛好退回前一年。起歲標記等於起始年減出生年，0 是有效值。

計算時先加年，再加月，兩步都會將超出當月的日期調到月底，最後才加日和小時。名義起運是出生地曆法上的時間標記，沒有指定未來的 UTC 時差。要確認出生當時是第幾次出現 02:33，仍需其他紀錄。無法靠這些結果推回出生秒數或預測事件。

## 在本機驗算

請在專案根目錄使用 Node.js 20 以上版本，先備妥[鎖定的套件](../package-lock.json)。計算時無須連網。

```sh
node examples/bazi-second.mjs zh-tw second
node examples/bazi-second.mjs zh-tw spring
node examples/bazi-second.mjs zh-tw solar
node examples/bazi-second.mjs zh-tw fold
node examples/bazi-second.mjs zh-tw gap
node examples/bazi-second.mjs zh-tw leap
node examples/bazi-second.mjs zh-tw history
```

原有的[排盤入口](../src/engines.mjs)一律將 `HH:mm` 取到第 00 秒。這個八字模組另提供兩個函式。有完整秒數就傳 `HH:mm:ss`，只記到分鐘就傳 `HH:mm`，逐一查看 60 個整秒候選。兩者都要知道時、分。以下程式可在 ES 模組中執行。

```js
import { baziMinute, baziSecond } from './src/bazi-second.mjs'
const birth = { date:'1995-06-15', time:'09:37', offset:8, gender:'female',
  longitude:120, latitude:30, solar:false, midnight:false }
const minute = baziMinute(birth)
console.log(minute.runs.map(r => [r.fromSecond,r.throughSecond,r.changed]))
const exact = baziSecond({ ...birth, time:'09:37:01' })
console.log(exact.sample.utc, exact.sample.onset?.startDate, exact.sample.reason)
```

也可透過標準輸入讀取一筆 JSON，上限為 4096 位元組。拿掉 `--json` 即可閱讀文字版。JSON 含輸入時間與座標。請避免讓個人資料留在共用終端機、指令歷程或日誌裡。

```sh
node examples/bazi-second.mjs zh-tw --stdin --json <<'JSON'
{"date":"1995-06-15","time":"09:37:01","offset":8,"gender":"female","longitude":120,"latitude":30,"solar":false,"midnight":false}
JSON
```

- 限 1901–2098 年的有效公曆日期。引擎用 `gender` 的 `female` 或 `male` 判斷順逆。經度介於 −180 與 180 之間，緯度需大於 −90 且小於 90。緯度沿用原有的排盤格式，八字引擎不使用此欄。
- `offset` 填出生當時含日光節約時間的總時差，以小時計，限 −12 至 +14 之間的整分鐘。另填 `timeZone` 就會依本機 IANA 資料逐秒核對，`requiredTzdb` 可指定版本。若未填時差，程式不代選。`solar` 與 `midnight` 預設都是 true，分別設為 false 可改用民用時間與 23 時換日。
- 先讀 `sample.status`。當地時間無法確定時 `chart` 為空。若已確認 UTC 但 V2 無法起運，仍保留四柱與 `sample.timing`。`sample.onset` 和 `chart.daYun` 留空，以免誤讀舊版回傳的數字。精確查詢可用 `engineInput` 直接驗算。
- `samples[7]` 對應第 07 秒。`runs` 以時區狀態和出現順序、V2 狀態、四柱、所取的節、順逆、首運、起始年、起歲及換算單位分段。每段包含首尾兩秒，`changed` 列出與前一段不同的欄位。各秒仍保留間隔、餘秒和起運時間。候選數量無法用來推估機率。

## 同一分鐘有幾種答案？

1995-06-15 09:37，東經 120°、北緯 30°、UTC+08、女、民用時間、23 時換日。四柱都為乙亥 壬午 丁丑 乙巳，起運卻有 60 個時間。以折算單位區分，有第 00 秒、01–30 秒、31–59 秒三段。各段首秒分別在 2002-12-17 的 09:37:00、08:37:01、07:37:31 起運。

在 [FPW-010](../experiments/window/examples.mjs) 中，2024-02-04 16:27:07（UTC+08）交立春。按民用時間，年柱與月柱從癸卯 乙丑換成甲辰 丙寅，此例也從順排轉為逆排。恰好交節時，逆排的間隔可以是零，順排則取嚴格晚於出生時間的下一個節。到第 37 秒又滿了 30 秒，換算多一小時。

只將 `solar` 改成 true。鎖定的 true-solar-time 4.0.2 從第 00 秒開始校正，60 個排柱時間全都顯示 16:13:08。V2 仍用民用時間對應的每個瞬時核對 UTC+08 的節令表。從第 07 秒起，年柱或月柱與表中的分界不符，53 個候選都回傳 `PILLAR_TERM_BOUNDARY_MISMATCH`。請勿自行將出生秒數加回校正時間。

`history` 沿用 FPW-009 的加德滿都座標，另設日期並採用民用時間。依 tzdb 2026e，1919-12-31 23:48 的前 44 秒只有 +05:41:16，含秒的時差無法傳入排盤介面。從第 44 秒起另有 +05:30，選用此時差後可算 16 個候選。各執行環境的歷史時區資料可能不同。

## 驗算範圍

```sh
node --test test/bazi-second.test.mjs
node experiments/bazi-second/audit.mjs
```

[逐秒驗算](../experiments/bazi-second/audit.mjs)涵蓋 168 對模擬範例。336 筆原始分鐘的第 00 秒均與原排盤一致，四柱在各自的分鐘內也都不變。20,160 個候選中，19,920 個可得 V2 結果，另外 240 個來自 FPX-049 和 FPX-053 的兩側。立春與延伸對照另行測試。驗算共用原引擎，範圍涵蓋輸入傳遞及回傳欄位的換算。

[OpenFate BaZi 2.2.0](https://github.com/openfate-ai/bazi-engine/blob/e95f4ecd84ea440992464949c83ec0da7543a430/src/index.ts#L101-L258) · [V2 間隔換算](https://github.com/openfate-ai/bazi-engine/blob/e95f4ecd84ea440992464949c83ec0da7543a430/src/core/dayun-timing.ts#L185-L354) · [true-solar-time 4.0.2](https://github.com/openfate-ai/true-solar-time/blob/fd6c209cef5457d2a25b569aa8b52657814bb01b/src/api/from-civil.ts#L19-L42) · [分鐘基準](https://github.com/openfate-ai/true-solar-time/blob/fd6c209cef5457d2a25b569aa8b52657814bb01b/src/core/engine.ts#L31-L43) · [時區核對](../vendor/fatepal/civil-time.mjs) · [NOTICE](../NOTICE.md) · [MIT](../LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

FatePal contributors 以 Chart Pairs 1.0.0 和 Birth Time Windows 的模擬範例增設逐秒對照。原引擎歸屬 OpenFate Engineering 與 OpenFate。程式採 MIT 授權，公開範例及改編資料沿用 CC BY 4.0。
