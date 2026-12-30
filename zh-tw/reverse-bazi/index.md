# 八字四柱反查

同一組四柱，會對應哪些時刻？在已知的時間範圍內逐分鐘比對，再用每段的起訖時刻重新排盤。

[開啟反查工具](https://prcrecluse.github.io/fatepal/zh-tw/reverse-bazi/) · [English](https://prcrecluse.github.io/fatepal/reverse-bazi/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/reverse-bazi/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/reverse-bazi/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/reverse-bazi/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/reverse-bazi/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/reverse-bazi/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/reverse-bazi/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/reverse-bazi/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/reverse-bazi/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/reverse-bazi/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/reverse-bazi/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/reverse-bazi/index.md)

FatePal Pillar Index · [八字反查出生日期與時段，1900 至 2099 年四柱對照 · 東經 120° · UTC+08:00 · 不採日光節約時間](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/)

## 反查條件

請依年、月、日、時順序填入四組干支。經度介於 −180° 與 180° 之間，西經為負。時區可選固定時差（如 +08:00，含當時的日光節約時間調整）或地區時區（如 America/New_York）。

起訖都算在內。限 1901 至 2098 年，每次最多 366 天。 如要另查一分鐘，請選範圍內的時刻。

時間範圍和指定時刻都填當地民用時。四柱依所選的排盤時鐘計算，換日也以這個時鐘的 00:00 或 23:00 為準。若時辰內遇到節氣交接，年柱或月柱仍可能改變。

按 UTC 先後列出各段。時差、出現順序或候選總數改變時另起一段。每段起訖及可用的指定時刻都交由 chart() 正向重算，核對 UTC、排盤時鐘與四柱。介面所需的性別和緯度採用固定測試值，兩項都不參與此處的四柱計算。

時鐘撥回時，同一分鐘只計一次，卻可能對應兩個 UTC 時刻。跳過的分鐘沒有對應時刻。

## 範例結果

1995 年 6 月 15 日，在東經 120°、UTC+08:00，民用時 09:37 對應真太陽時 09:36:44。兩列都以 23:00 換日，查找乙亥、壬午、丁丑、乙巳。

```json
{
  "pillars": "乙亥 壬午 丁丑 乙巳",
  "from": "1995-06-15T08:30",
  "to": "1995-06-15T11:30",
  "longitude": 120,
  "solar": false,
  "midnight": false,
  "offset": 8,
  "probe": "1995-06-15T09:37"
}
```

### 重算起訖兩刻

| 當地分鐘 | UTC | 排盤時間 | 四柱 |
| --- | --- | --- | --- |
| 1995-06-15 09:00 | 1995-06-15 01:00:00Z | 1995-06-15 09:00:00 | 乙亥 壬午 丁丑 乙巳 |
| 1995-06-15 10:59 | 1995-06-15 02:59:00Z | 1995-06-15 10:59:00 | 乙亥 壬午 丁丑 乙巳 |

## 哪些條件會改變結果？

### 十幾秒的校正，為什麼會差一分鐘？

| 排盤時鐘 | 符合的當地時間 | 09:37 的排盤時間 |
| --- | --- | --- |
| 民用時 | 09:00–10:59 | 09:37:00 |
| 真太陽時 | 09:01–11:00 | 09:36:44 |

每分鐘只核對第 0 秒。以民用時查 1995 全年，符合四柱的整點只有 09:00 和 10:00，符合的整分鐘卻有 120 個。範例選了 09:37，單憑四柱無法把它與其他分鐘區分開。

### 為什麼會有兩個 01:30？

2024 年 11 月 3 日，紐約出現兩次 01:30。依民用時排盤，兩次都是甲辰、甲戌、辛未、己丑。改用西經 74.006° 的真太陽時，第一次的時柱就變了。

| UTC 時差 | UTC | 真太陽時 | 時柱 |
| --- | --- | --- | --- |
| UTC−04:00 | 05:30 | 00:50:27 | 戊子 |
| UTC−05:00 | 06:30 | 01:50:27 | 己丑 |

在 00:30 至 03:15 之間，按民用時查到 120 個符合的當地分鐘，對應 180 個 UTC 時刻。改用真太陽時，分別為 100 和 120。同年 3 月 10 日當地跳過了 02:30。固定時差無法辨識撥回或跳時。

## 時區資料與精度

瀏覽器使用內建的歷史時區資料，本頁無法取得版本號。不同裝置的結果可能不同。需要指定版本時，可用命令列的 requiredTzdb。系統每隔 30 分鐘，從目標時刻往前、往後各取樣 36 小時，可能漏掉維持時間很短的歷史時差。

能排盤的時差限 UTC−12 至 UTC+14，須為整分鐘。歷史時差若帶有秒數，會保留原值並略過排盤。經度與時區由你指定，工具不會查詢或核對地點。第 0 秒符合，不能推論整分鐘內每一秒都符合。

## 本機使用與隱私

填寫資料前，儲存這份原始 HTML 檔即可離線使用。計算在瀏覽器的背景執行緒中進行。共用螢幕時，用完請清除。切換語言或開啟 Markdown、原始碼連結時會前往其他頁面，不會帶入你的輸入內容。

範例皆為模擬資料。僅憑曆法相符無法確定出生分鐘，也無法確認個人身分。工具僅供曆法與文化研究。

## 重算全年範例

在已安裝鎖定相依套件的 FatePal 專案目錄中，以 Node.js 20 或更新版本執行以下指令。

```sh
node experiments/pillar-reverse/run.mjs < experiments/pillar-reverse/example.json
node experiments/pillar-reverse/verify.mjs
```

## 資料來源與開源授權

FatePal contributors 將 OpenFate 的整點範例延伸為逐分鐘搜尋，並以正向排盤核對起訖。程式碼採 MIT 授權。範例、說明與改編的排盤欄位採 CC BY 4.0 授權。

FatePal Chart Lab 1.5.0 · OpenFate Engineering / OpenFate · BaZi Engine 2.2.0 · True Solar Time 4.0.2 · 6tail / lunar-javascript 1.7.7

- [原始碼 · reversePillars](https://github.com/PRCrecluse/fatepal/tree/main/experiments/pillar-reverse)
- [範例計算紀錄](https://github.com/PRCrecluse/fatepal/blob/main/experiments/pillar-reverse/observations.json)
- [OpenFate MCP 0.8.0](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L138-L184)
- [FatePal · NOTICE](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)
- [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [比較出生時段](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/)
