# 起運年齡顯示 0，代表還沒算出來嗎？

[English](luck-cycle.md) · [简体中文](luck-cycle.zh-CN.md) · [程式碼](../src/luck-cycle.mjs) · [可執行範例](../examples/luck-cycle.mjs) · [驗算方法](../experiments/luck-cycle/README.md)

**0 可能是有效結果。** [FPX-070](../data/pairs.jsonl) 用的是奧克蘭 2022-04-03 02:30。當地那天把時鐘往回撥，同一個時間出現兩次。若紀錄只寫了 02:30，就要另查資料才能確認是哪一次。

| 出生時的 UTC 偏移 | 引擎算出的名義起運時間 | 西曆年份差 `startAge` | 已滿週年數 |
| --- | --- | ---: | ---: |
| +13 | 2023-01-01 06:30:00 | 1 | 0 |
| +12 | 2022-12-27 06:30:00 | 0 | 0 |

兩邊的第一步大運都是甲辰。引擎以起運年份減出生年份，因此跨過元旦的那一筆會得到 1。兩邊都還沒過第一個生日。若查 2022 年 12 月 30 日，UTC+12 那一筆已經起運，UTC+13 那一筆還沒開始。

在裝好[鎖定相依套件](../package-lock.json)的專案根目錄使用 Node.js 20 以上版本。下列命令只讀取合成範例。

```sh
node examples/luck-cycle.mjs zh-tw fold
node examples/luck-cycle.mjs zh-tw spring
node examples/luck-cycle.mjs zh-tw clock
node examples/luck-cycle.mjs zh-tw blocked
```

## 立春落在同一分鐘，該怎麼看？

[FPW-010](../experiments/window/README.md) 用 UTC+08 的民用時間。節氣表把 2024 年立春列在 2 月 4 日 16:27:07。輸入 16:27 時，引擎以第 00 秒起算。這筆順行，距離下一個「節」只有 7 秒。每 30 秒才折算 1 個名義小時，餘下的 7 秒記在 `receipt.sourceRemainderSeconds`。起運和出生都顯示 16:27:00。改成 16:28 後，這筆逆行，距離上一個「節」已有 53 秒，折算 1 小時餘 23 秒，起運時間成為 17:28。

查詢整個 16:27 時，`segments` 會列出前 7 秒的癸卯與後 53 秒的甲辰。`clock.birthMinute.status` 的 `CONTAINS_JIE` 提醒這一分鐘內有交節。程式不能從只記到分鐘的資料推回實際出生秒數。

## 年表和指定日期為什麼會有不同答案？

[09:37 範例](local-mcp.md) 的第一步大運是癸未，起運時間為 2002-12-17 09:37:00。引擎第一列涵蓋 2002–2011 年，第二列為 2012–2021 年的甲申。引擎只給第一步的完整起運時間。為了查月日，程式另採一個明示的假設，從首次起運分別加 10、20、…、90 個西曆年。原日期若是 2 月 29 日，遇到平年便取 2 月 28 日。下次仍從原日期重算。第 90 年只標明計算範圍的終點。

| 2012 年各段起點，含該秒 | 引擎年表 | 依起運週年推算的大運 | 以 UTC+08 立春為界的流年 |
| --- | --- | --- | --- |
| 1 月 1 日 00:00:00 | 甲申 | 癸未 | 辛卯 |
| 2 月 4 日 18:22:24 | 甲申 | 癸未 | 壬辰 |
| 12 月 17 日 09:37:00 | 甲申 | 甲申 | 壬辰 |

二月是節氣表的立春，十二月才是這個假設下的起運十週年。不同流派的取法可能不同。

```sh
node --input-type=module <<'JS'
import { luckCycle, compareLuckCycles } from './src/luck-cycle.mjs'
const a = {
  date: '1995-06-15', time: '09:37', gender: 'female', offset: 8,
  longitude: 120, latitude: 30, solar: false, midnight: false
}
const v = luckCycle(a, { year: 2012, termOffset: 8 })
console.log(v.yearCycleIndex, v.segments.map(s => s.cycleIndex))
const p = compareLuckCycles(a, { ...a, time: '13:37' }, { date: '2002-12-01' })
console.log(p.comparison.intervals[0].leftPhase, p.comparison.intervals[0].rightPhase)
JS
```

輸出依序為 `2 [1, 1, 2]` 與 `BEFORE_ONSET ACTIVE`。改用 13:37，起運日期提前至 2002-11-27 13:37:00。查 12 月 1 日即可看出差別。

## 如何回查原始欄位？

- 請依[排盤介面](api.md#reproduce-a-chart)提供 1901–2098 年的有效日期、確知的 `HH:mm`、性別、經緯度和出生時的 UTC 數值偏移。`solar` 與 `midnight` 預設都開啟。可附 `timeZone` 與 `requiredTzdb` 依[本機工具](local-mcp.md)核對。只給數值偏移，無法發現當地跳過的時間。
- 查詢限 1901–2199 年。可查 `{year: 2012}` 或 `{date: '2012-02-04'}`，日期還能加上 `time: '18:22'` 或 `time: '18:22:24'`。每段包含 `from`，不包含 `until`。`termOffset` 僅用來將立春換算到固定時差的參考時鐘，預設 UTC+08，可設 −12 至 +14 小時，精度到整分鐘。查詢不推定目標日期的日光節約時間，也不把名義起運時間轉成 UTC。
- `daYun` 保留 `systems.bazi.chart.daYun` 的 V2 成功結果。`startOffset` 是由節令間隔折算的年月日時，`ages.completedAnniversaries` 是已滿週年數。`yearCycleIndex` 是從 1 起算的年表列號。只有 `ACTIVE` 段可用 `daYun.cycles[cycleIndex - 1]` 查大運。出生前、尚未起運及超出九步大運的時段都不填交互關係。多次查詢可用 `createLuckCycleReader(input)` 的 `read(query)`，用完呼叫 `close()`。
- `interactionInput` 可直接傳入上游 [detect_bazi_interactions](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L307-L335)。例如 2003-06-01 的大運和流年都是癸未。日支丑與運支未、流年支未各有一筆相沖紀錄。`interactions` 保留角色與原順序。筆數不能當作強弱分數，也不能據此認定合化。雙盤的 `leftOnly` 和 `rightOnly` 比較原始 ID。空陣列表示沒有該側獨有的項目，`null` 表示無法比較。
- 出生時間未知、當地跳時、回撥尚未選定或時差不符時，請看 `reason`。FPX-049 兩個 UTC 時刻都查得到，排盤時鐘的月柱戊戌卻與出生瞬時查表所得的己亥不同。`PILLAR_TERM_BOUNDARY_MISMATCH` 會使 `daYun` 成為 `null`，程式不採用舊版備用值。無效日期或錯誤欄位會拋出帶代碼的 `TypeError`。

出生瞬時、排盤時鐘和起運分鐘都有可能透露個人資訊。呼叫端與終端機可能保留副本。公開示範請使用合成資料。這些核對只說明軟體的計算方式，無法證明預測效力。

FatePal 貢獻者撰寫對照程式。計算沿用 OpenFate Engineering 的[八字引擎 2.2.0](https://github.com/openfate-ai/bazi-engine/blob/185d5177e1c4403110de3fc3e3b1d46e50220309/src/core/dayun-timing.ts#L283-L359)及 `lunar-javascript` 1.7.7。[程式 MIT](../LICENSE) · [改編範例 CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [OpenFate 與 FatePal 署名](../NOTICE.md)
