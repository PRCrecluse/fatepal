# 不確定出生時辰，個人報告還能保留哪些內容？

[開啟試算工具](https://prcrecluse.github.io/fatepal/zh-tw/birth-time-report/) · [简体中文](README.zh-CN.md) · [English](README.md) · [比對方法與欄位](METHOD.md)

只記得生日，選「只知道日期」就能逐分比對。若出生紀錄只有一段時間，填入起訖時分即可。FatePal 會分開檢查每一則提示的文字和引用的命盤欄位。即使提問一字不差，引用的數值仍可能不同。

## 先試一段只有三分鐘的紀錄

[清明前後的三分鐘](https://prcrecluse.github.io/fatepal/zh-tw/birth-time-report/#three)取 2024 年 4 月 4 日 15:03 至 15:05。地點設在東經 120°、北緯 30.25°，固定 UTC+08:00。八字和紫微採真太陽時，23:00 換日。每個整分都從第 0 秒取值。

| 鐘面時間 | 四柱 | 天頂黃經 |
| --- | --- | ---: |
| 15:03 | 甲辰 丁卯 戊戌 庚申 | 60.9813° |
| 15:04 | 甲辰 丁卯 戊戌 庚申 | 61.2214° |
| 15:05 | 甲辰 丁卯 戊戌 庚申 | 61.4613° |

工作主題的五則提示都能照原文閱讀。其中四則連引用的依據都相同，最後一則談到收到的回饋，對應段落引用的天頂黃經每分鐘都在變。若紀錄無法再細分，保留問題就好，先別指定是哪一個角度。

[把範圍拉長到 15:00 至 15:09](https://prcrecluse.github.io/fatepal/zh-tw/birth-time-report/#qingming)，時柱在 15:03 先由己未轉成庚申，月柱到 15:06 才從丁卯變為戊辰。若改用民用時，月柱在 15:03 已改變。另依實際 UTC 時刻查節氣表，15:03 也已進入戊辰月。換日若設為 23:00，當天最後一小時還要另查日柱，不能認定前三柱整天都相同。

## 出生證明有時分，為什麼還是有兩種結果？

[紐約在 2024 年 11 月 3 日回撥時鐘](https://prcrecluse.github.io/fatepal/zh-tw/birth-time-report/#fold)。第一次 01:30 的偏移為 UTC−04:00，第二次為 UTC−05:00。依範例座標和真太陽時計算，時柱分別是戊子和己丑。找得到時區偏移或回撥前後的註記，才有辦法區分兩者。

再比較 2021 年的同類案例。從 01:20 到 01:40，共有 21 個分鐘讀數，每個都出現兩次。[採民用時](https://prcrecluse.github.io/fatepal/zh-tw/birth-time-report/#FPW-003)，約定主題的五則提示和依據都沒變。[採真太陽時](https://prcrecluse.github.io/fatepal/zh-tw/birth-time-report/#FPW-004)，五則提示都有變化。另一個練習只看水星所在星座，這 42 個時刻都落在天蠍座。可以用這一點回想當時的對話，宮位仍需分開核對。

## 有多少內容能直接保留？

在[出生時段資料集](../window/README.md)的 17 個模擬時段中，有兩個完全落在當地跳過的時間裡，沒有命盤可比對。其餘 15 個各有三個主題、每個主題各五則提示，合計 [225 項](decisions.csv)。繁中、簡中和英文分別檢查，統計時每項只算一次。

- 84 項的文字與所有引用欄位都相同。
- 26 項文字相同，至少有一個引用欄位改變。
- 115 項文字會隨時刻改變，需依時段分開看。

這些範例特別選在容易跨界的時刻，不能拿來推估出生機率。八字、紫微斗數與西洋占星在此供文化體驗和自我回顧，無法驗證未來會發生什麼。

## 如何核對原始資料？

OpenFate MCP 0.8.0 的 `read_bazi_relationship` 在三個模擬日期省略出生時辰時都回傳 `unknown-hour`，時柱留空。逐分補入時間，固定採民用時、UTC+08:00、東經 120°、女性排盤設定和 23:00 換日。兩套程式的 4,320 組四柱、關係規則與 10,560 處引用全數吻合。兩者使用相同的八字引擎，結果用來檢查程式的一致性。[查看原始紀錄](pair.json)

在專案根目錄用 Node.js 20 或更新版本執行。下載相依套件後即可離線重算。

```sh
npm ci --ignore-scripts --no-audit --no-fund
node --input-type=module -e "import { timeReport } from './experiments/time-report/index.mjs'; import { markdown } from './experiments/time-report/files.mjs'; import { example } from './web/time-report/model.mjs'; console.log(markdown(timeReport(example('three','zh-TW'))))"
node experiments/time-report/evaluate.mjs --check
```

若採用[輸入範例](../../examples/birth-time-report.json)，把 `language` 改為 `zh-TW`。同時移除 `from` 和 `to` 可比對整天。`zone` 填地區時區，例如 `Asia/Taipei`。若整段的偏移固定，也可以只用 `offset`。兩個欄位擇一填寫。城市選單提供參考座標，知道確切地點時請改填實際經緯度。

瀏覽器直接在裝置上運算，匯出檔案可能含可識別個人的資料。使用[本機 MCP](README.md#use-an-opt-in-local-mcp-client) 時還要留意用戶端會如何處理輸入。

[比對兩份 Hugging Face 本機資料](hub.py) · [來源與授權](NOTICE.md) · [引用方式](CITATION.cff)
