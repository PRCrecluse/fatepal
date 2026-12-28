# 兩筆相位都顯示 6.0000°，為什麼只有一筆在容許度內？

[English](transit-aspects.md) · [简体中文](transit-aspects.zh-CN.md) · [計算原始碼](../src/transit-aspects.mjs) · [可執行範例](../examples/transit-aspects.mjs) · [驗算方法](../experiments/transit-aspects/README.md)

**顯示到小數點後四位，剛好把這一秒的差異截掉了。** 以 1995 年 6 月 15 日 09:37、東經 120°、北緯 30°、UTC+08 的模擬出生紀錄為例。本命土星黃經是 354.374221831°。查 2024 年 3 月 20 日的行運太陽，沿黃道跨過 0° 取短弧。

| 查詢時間（UTC） | 太陽黃經 | 太陽與本命土星的短弧 | 容許度 6° |
| --- | ---: | ---: | --- |
| 12:08:50 | 0.374214098° | 5.999992267° | 合相，正在出相 |
| 12:08:51 | 0.374225594° | 6.000003763° | 超出容許度 |

[讀盤摘要](../vendor/openfate/astrology-engine/src/reading-facts.cjs#L17-L38) 只保留黃經的小數點後四位。兩個時間看到的都是 0.3742° 和 354.3742°，用這兩個數字重算都會得到 6.0000°。判定時要回到原始 `positions`。相鄰兩秒可用來檢查程式如何處理邊界，實際天象的誤差仍受星曆模型及輸入精度影響。

## 同一顆太陽，為何一邊入相、一邊出相？

把查詢時間固定在 **2002 年 12 月 1 日 13:00（UTC+08）**，行運太陽黃經是 248.816279101°。保留同一天、同一地點，只把出生時間從 09:37 改為 13:37。兩張盤的本命木星一前一後，分別落在行運太陽兩側。

| 出生時間 | 本命木星黃經 | 合相偏差 | 13:00 的狀態 | 模型通過的時間範圍，12 月 1 日 UTC+08 |
| --- | ---: | ---: | --- | --- |
| A · 09:37 | 248.821090642° | 0.004811542° | 入相 | 13:06:50–13:06:51 |
| B · 13:37 | 248.801180694° | 0.015098406° | 出相 | 12:38:33–12:38:34 |

行運太陽仍在接近 A 的本命木星，已經越過 B 的本命木星。容許度取 6°，每張盤各查 120 對，A 有 28 對符合，B 有 23 對符合。依行運天體、相位類型、本命點對齊後，20 筆共同相位中，**只有 `Sun:conjunction:Jupiter` 的入出相方向不同**。

## 在本機驗算

請從專案根目錄執行。需有 Node.js 20 或更新版本，以及專案鎖定的套件。範例均使用模擬資料。

```sh
node examples/transit-aspects.mjs zh-tw same
node examples/transit-aspects.mjs zh-tw edge
node examples/transit-aspects.mjs zh-tw fold
node examples/transit-aspects.mjs zh-tw passes
node examples/transit-aspects.mjs zh-tw station
node examples/transit-aspects.mjs zh-tw axes
node --test test/transit-aspects.test.mjs
node experiments/transit-aspects/audit.mjs --check
```

```js
import { compareTransitAspects, createTransitReader } from './src/transit-aspects.mjs'
const a = {
  date:'1995-06-15', time:'09:37', gender:'female', longitude:120, latitude:30,
  offset:8, solar:false, midnight:false,
}
const b = { ...a, time:'13:37' }
const q = { date:'2002-12-01', time:'13:00', offset:8 }
const both = compareTransitAspects(a,b,q)
console.log(both.comparison.phaseChanges)

const reader = createTransitReader(a)
try {
  const one = reader.at({ ...q, transit:'Sun', natal:'Jupiter', aspect:'conjunction', orb:6 })
  console.log(one.rows[0].signedErrorDeg, one.rows[0].phase)
  console.log(one.natal.input, one.transit.input)
} finally {
  reader.close()
}
```

只查一次可用 `transitAspects(birth, query)`，結果格式和 `reader.at(query)` 相同。每筆 `refs` 依序指向行運黃經、本命黃經、行運黃經速度。單盤從結果最外層讀取路徑，雙盤分別從 `left`、`right` 讀取。兩份 `input` 可各自交給本機的 [OpenFate 西洋占星排盤工具](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/natal-tools.ts#L289-L301) 驗算位置。上游 `aspects` 比較同一張盤的天體。FatePal 另外配對兩張盤的點，並判斷入相與出相。

## 回撥、逆行和留

**時鐘回撥後，兩次查詢可能相差一小時。** 只借用 [FPX-049](../data/pairs.jsonl) 的兩次當地時間查 A 盤。紐約 2021 年 11 月 7 日的 01:30 分別對應 UTC 05:30 和 06:30。行運月亮與本命土星離精確刑相分別差 6.464826005°、5.842934432°，只有後一次在容許度內。奧克蘭 FPX-071 在 2023 年 4 月 2 日有兩次 02:30，對應 **4 月 1 日** UTC 13:30 和 14:30。這次月亮刑本命天頂兩筆都符合，方向卻從入相轉成出相。要知道該選哪一次，請另查當時紀錄。

**逆行時，同一顆星可能再次通過本命點。** 固定 A 的本命天王星黃經 299.831096396°。從 2023 年初到 2025 年初，按 UTC 每日取樣。找到冥王星在 2023 年 3 月 15 日、6 月 20 日，以及 2024 年 1 月 15 日、9 月 13 日、11 月 9 日共 5 個通過區間。第 2、4 次為逆行。改為每 6 小時取樣也找到相同的 5 段。兩種取樣間隔都可能漏掉相切或短時間折返。

**為什麼速度是正值，畫面卻標為「留」？** 2024 年 12 月 8 日 00:00 UTC，行運海王星的黃經速度約為 +0.00000454064°/日。上游引擎將絕對值小於 0.00001°/日的速度標為「留」。此時海王星拱本命冥王星仍在容許度內，`phase` 為 `stationary`，暫不判入相或出相。

## 欄位與計算方式

- 出生日期使用 1901–2098 年的有效西曆日期，時間填當地鐘錶紀錄。西占採用對應的出生瞬時。單獨調整排盤性別、真太陽時或換日設定不影響西占位置。出生經緯度用來確定上升及天頂。
- 查詢使用 1900–2099 年的西曆日期，以及 `HH:mm` 或 `HH:mm:ss`。只填到分鐘時，以第 00 秒計算。兩邊都要填 `offset`，以小時計，範圍 −12 到 +14，必須能換成整分鐘，並含日光節約時間。0 有效。時間不詳時請勿猜填。`targetRelation` 的 `before`、`same`、`after` 分別表示查詢時間早於、等於或晚於出生瞬時。在出生之前的查詢僅供幾何驗算。
- 可在出生或查詢紀錄填 `timeZone`，以執行環境的時區資料核對時差。跳時、時差不符和不支援的歷史秒級時差都會傳回錯誤。回撥須有其他紀錄支持所選時差。`requiredTzdb` 可要求時區資料庫版本完全相同。
- 可用 `transit`、`natal`、`aspect` 各篩選一個行運天體、本命點或相位。預設將 10 個行運天體逐一與本命 10 個天體、上升及天頂配對，每對取 0°、60°、90°、120°、180° 中最近的一種，包含未符合的項目，依偏差遞增排列。等距時選較小角度，並標記 `nearestTie`。`orb` 可設為 0–12°，同一對不會同時符合兩種相位。
- `separationDeg` 是黃經短弧，計算時不使用黃緯。`deviationDeg` 是短弧與標準相位角的絕對差。`marginDeg` 為容許度減去偏差。`inOrb` 包含剛好等於容許度的情形。
- `signedErrorDeg` 保留行運天體在相位目標的哪一側。用其正負號乘以行運黃經速度，得到偏差的局部變化率。負值表示接近，正值表示遠離。在容許度內分別稱為 `applying` 和 `separating`。超出容許度時 `phase` 為空值。數值剛好相等、留或方向有歧義時，變化率為空值。本命點始終固定。

## 精度、隱私及來源

[OpenFate 位置引擎](../vendor/openfate/astrology-engine/src/index.cjs#L43-L169) 採用 Astronomy Engine 2.1.19，以熱帶黃道和地心為基準，使用各自日期的真黃道。速度由前後各一小時的黃經估計。當下正在接近，仍可能在精確相位之前轉向。[參考驗算](../experiments/transit-aspects/reference.json) 只核對兩個時間點的 20 筆黃經，與上游收錄的 Horizons 數值最大絕對差為 0.003159342°。這項結果無法代表所有日期的誤差上限，也無法用來預測真實事件。

模組不連網、不儲存輸入。回傳資料包含可識別個人的時間和經緯度，匯出後請妥善保管。關閉讀取器只會釋放它持有的本命資料，已傳回的副本仍由呼叫端保管。瀏覽器打包請依[離線測試](../test/transit-aspects.test.mjs)在 esbuild 的 `define` 設定 `'process.versions.tz':'null'`。無法提供時區資料庫版本的瀏覽器不會通過指定版本的檢查。

FatePal contributors、OpenFate、Donald Cross 的 Astronomy Engine。[MIT 程式碼](../LICENSE) · [CC BY 4.0 範例](https://creativecommons.org/licenses/by/4.0/) · [來源聲明](../NOTICE.md)。
