# FatePal 排盤實驗室

[**線上試算**](https://prcrecluse.github.io/fatepal/#lang=zh-TW) · [English](README.md) · [简体中文](README.zh-CN.md) · [開發者指南](https://fatepal.ai/zh-tw/developers) · [下載離線版](https://github.com/PRCrecluse/fatepal/releases/download/v1.0.0/FatePal-Chart-Lab.html)

FatePal 排盤實驗室可以同時試算八字、紫微斗數與西洋占星。想知道兩份命盤為什麼不同，先固定其他條件，只改動一項設定。你可以逐欄查看差異，或開啟其中一張命盤，查閱各章引用的星曜、宮位與干支。

[逐欄篩選三盤對照資料](https://prcrecluse.github.io/fatepal/zh-tw/data/) · [48 筆四柱輸入檢查](https://prcrecluse.github.io/fatepal/zh-tw/data/four-pillars/) · [重現步驟](docs/data-pages.md)

## 晚上十一點以後出生，日柱要算哪一天？

以 **FPX-001** 為例。當地時間是 2024 年 2 月 29 日 23:55，UTC+8，東經 120°、北緯 30.25°，未校正真太陽時。採午夜換日，日柱是癸亥。改成子初換日，日柱是甲子。這套算法在兩種設定下都排出甲子時。

紫微的安星日期從 2 月 29 日移到 3 月 1 日。西占採用的時間點與座標沒有變，上升點黃經同為 237.9188°。可以對照[子時換日的逐分鐘範例](https://fatepal.ai/zh-tw/learn/calendar/zi-hour-rollover)與[紫微三方四正查詢](https://fatepal.ai/zh-tw/explore/palace-directions)。

![兩種換日設定的逐欄比較](docs/assets/comparison-tw.png)

## 如何試算？

下載 [FatePal-Chart-Lab.html](https://github.com/PRCrecluse/fatepal/releases/download/v1.0.0/FatePal-Chart-Lab.html)，用瀏覽器開啟後選擇繁體中文。選一組實驗，切換範例編號，勾選「僅看變化」。開啟 A 盤或 B 盤後，每套命盤各有 13 章中文解讀，並可下載 Markdown 檔。

開發者可安裝 Node.js 20 以上版本及 npm，執行下列指令。

```sh
git clone --branch v1.0.0 --depth 1 https://github.com/PRCrecluse/fatepal.git
cd fatepal
npm ci --ignore-scripts
node src/cli.mjs case FPX-001
node src/cli.mjs time 2021-11-07T01:30 America/New_York
```

最後一行會列出紐約當天凌晨 1:30 對應的兩個時刻，分別為 05:30 UTC 和 06:30 UTC。原始紀錄若沒寫時差，先保留兩個候選值。另見[海外出生時間換算](https://fatepal.ai/zh-tw/learn/calendar/birth-time-zone-conversion)。

| 想核對的設定 | 範例 | 觀察重點 |
| --- | --- | --- |
| [真太陽時](https://fatepal.ai/zh-tw/learn/calendar/mean-apparent-solar-time) | FPX-025 | 東經 115°，01:04 校正為 00:31:26，從丑時回到子時 |
| [時柱交界](https://fatepal.ai/zh-tw/learn/bazi-basics/hour-pillar) | FPX-073 | 從 00:59 到 01:00，時柱從壬子變為癸丑 |
| [出生時間相差 15 分鐘](https://fatepal.ai/zh-tw/learn/ascendant-birth-time) | FPX-099 | 上升點從 268.8755° 移到 272.3361°，從射手座進入摩羯座 |
| [經度與天頂](https://fatepal.ai/zh-tw/learn/midheaven-longitude) | FPX-145 | 只改經度，日月的地心黃經相同，天頂黃經改變 |

[168 組對照索引](docs/cases.md) · [147 條規則](docs/rules.md) · [資料集說明](data/README.md) · [JSONL](data/pairs.jsonl) · [MCP 設定](docs/agents.md)

`npm test` 檢查盤面、章節依據與 MCP。`npm run verify` 重新計算並比對結果。`npm run build` 會產生可單獨開啟的 `dist/index.html`。

## 資料與授權

範例全為合成資料，僅用來檢查演算法。命理解讀供文化研究與自我觀察。請勿在公開討論區貼出真實出生資料。

FatePal 製作對照實驗、時區檢查、瀏覽器介面及開發工具。排盤和中文解讀規則來自 [OpenFate](https://github.com/openfate-ai)。[軟體](LICENSE)與[四柱輸入檢查範例](data/checks/LICENSE)均採用 MIT 授權。三盤對照資料與改編解讀依 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 標示出處。請保留[版本及改編說明](NOTICE.md)，引用時附上[軟體版本](CITATION.cff)和範例編號。
