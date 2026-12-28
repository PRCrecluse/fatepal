# 四柱反查找不到整點，為什麼 16:35 卻排得出來？

[English](README.md) · [简体中文](README.zh-CN.md) · 繁體中文 · [四柱反查](../pillar-reverse/README.md)

用 2024 年 2 月 4 日 16:35 排盤，得到 **甲辰 丙寅 戊戌 庚申**。若拿這組四柱逐一比對 2024 年的所有整點，找不到相符的時刻。把取樣間隔縮短為一分鐘，就會看到連續 32 個符合的時刻。

依照這套曆法，立春交節落在 16:27 與 16:28 兩次取樣之間。年柱、月柱一起變動，日柱和時柱仍是戊戌、庚申。到了 17:00，時柱已換成辛酉。第二列符合的時刻全都落在兩個整點之間。

| 年、月、日、時四柱 | 相符的整點 | 2 月 4 日相符的時間，含起訖兩端 | 分鐘數 | 16:35 是否符合 |
| --- | --- | --- | ---: | --- |
| [癸卯 乙丑 戊戌 庚申](before.json) | 15:00、16:00 | 15:00–16:27 | 88 | 否 |
| [甲辰 丙寅 戊戌 庚申](after.json) | 無 | 16:28–16:59 | 32 | 是 |

兩列合計正好是申時的 120 分鐘。整點查無結果，只能排除已核對的整點。無法據此否定兩個整點之間的紀錄，也無法由四柱確定唯一的出生時間。

這裡每分鐘只取第 0 秒。[FPW-010 星曆核對](../window/reference/README.md)顯示，以 UTC+08:00 表示，太陽視黃經抵達 315° 約在 16:27:07.59，曆表列為 16:27:07。16:28:00 是第一個符合的整分鐘取樣點。若紀錄落在 16:27 的其他秒數，須按實際秒數另行核對。

## 在本機重新計算

先依[套件鎖定檔](../../package-lock.json)備妥相依套件，再到 FatePal 專案根目錄執行。第一行會列出核對摘要，接下來兩行會分別顯示逐分鐘查詢的完整結果。三個指令都能離線執行，僅讀取模擬資料。

```sh
node experiments/clock-resolution/verify.mjs
node experiments/pillar-reverse/run.mjs < experiments/clock-resolution/before.json
node experiments/pillar-reverse/run.mjs < experiments/clock-resolution/after.json
```

兩次都查 2024 年 1 月 1 日 00:00 至 12 月 31 日 23:59。採民用時間、UTC+08:00、東經 120°，不加日光節約時間或真太陽時校正，23:00 換日。OpenFate 的[反查參數](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L87-L93)包含四柱、起訖年、換日規則及回傳筆數上限。反查只比對鐘面時間，沒有經度或時區欄位。這裡起訖年均為 2024，`dayBoundaryMode` 設為 `ZI_HOUR_23`，`limit` 設為 100。逐分鐘查詢與正向排盤時再依各自的介面填入經度與時差。排盤所需的大運順逆參數固定用 `female`，FatePal 完整排盤另將緯度固定在 0°，兩項都不影響這次的四柱取值。

[整點比對](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L136-L184)檢查 8,784 個時刻，分、秒皆為零。[逐分鐘查詢](../pillar-reverse/index.mjs)每次涵蓋 527,040 個本地分鐘，秒數取零。若日柱或時柱已不符合，可提早排除該小時，其餘分鐘逐一比對四柱。程式另對 14:59 至 17:00 連續排盤 122 次，包含申時前後各一分鐘。[原來的短時段範例](../pillar-reverse/verify.mjs)採午夜換日，只查到 16:45，因此後半段有 18 個相符時刻。兩種換日規則在當天下午得到相同結果。

## 查閱或重播 OpenFate 的原始回應

[實測紀錄](observations.json)保留兩次反查及 16:35 [正向排盤](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L249-L269)的完整請求與回應，並列出 16:27 至 17:00 每分鐘排出的四柱及 34 筆回應各自的 SHA-256。反查看 `result.structuredContent.data.matches`，正向排盤看 `result.structuredContent.data.chart.pillars`。預設只讀取這些紀錄並使用本機引擎重新計算，不會啟動 MCP 伺服器。

若要實際重播 stdio 請求，請將 `OPENFATE_MCP` 設為本機可信任且已建置完成的 [OpenFate MCP 0.8.0 原始碼目錄](https://github.com/openfate-ai/openfate-mcp/tree/610e1ede20f245992b64cdfe11660e7d6a124d74)。下列指令已用 Node 26.13.1 與 TypeScript 5.9.3 測試，只有中間一步會啟動上游程式。

```sh
node experiments/clock-resolution/verify.mjs --emit-requests |
  (cd "$OPENFATE_MCP" && node --permission --allow-fs-read="$PWD" dist/stdio.js) |
  node experiments/clock-resolution/verify.mjs --check-replies
```

重播會核對 2 次反查和 34 次正向排盤。`byteIdenticalReplies` 代表連同原始請求編號與結尾換行字元 LF 在內，每個位元組都相同的回應筆數。只要欄位順序改變，摘要也可能不同。用戶端可能保留紀錄，請只使用隨附的模擬資料。

兩種查詢共用 [OpenFate 八字引擎 2.2.0](https://github.com/openfate-ai/bazi-engine/blob/185d5177e1c4403110de3fc3e3b1d46e50220309/src/core/pillars.ts#L142-L182) 與 lunar-javascript 1.7.7。這次核對的是同一套曆法下取樣間隔造成的差異。結果無法指出交節的精確秒數，也不能取代獨立的曆法基準。

FatePal 貢獻者提供的程式碼採 [MIT](../../LICENSE) 授權。範例、說明與實測紀錄依[專案署名說明](../../NOTICE.md)採 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。引用時請保留 FatePal 貢獻者、OpenFate Engineering、OpenFate 與 6tail 的署名。表格將排盤結果整理為民用時間區間，原始回應保留上游署名。
