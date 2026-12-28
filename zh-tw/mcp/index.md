# 八字與紫微斗數 MCP 工具

用 FatePal 本機 MCP 伺服器核對八字、紫微斗數與西洋占星。查詢紐約的兩個 01:30，比對兩張命盤，再下載請求到本機重算。

FatePal Chart Lab MCP 1.5.0 · [公開範例](https://prcrecluse.github.io/fatepal/zh-tw/mcp/)

[English](https://prcrecluse.github.io/fatepal/mcp/index.md) · [简体](https://prcrecluse.github.io/fatepal/zh-cn/mcp/index.md) · [繁體](https://prcrecluse.github.io/fatepal/zh-tw/mcp/index.md)

[若要自行輸入時刻，請另用本機 MCP 服務。僅在可信任的用戶端中手動啟用。](https://prcrecluse.github.io/fatepal/zh-tw/local-mcp/index.md)

## 怎麼核對助理給的答案？

### 紐約為什麼有兩個 01:30？

2021 年 11 月 7 日，紐約時鐘往回撥。FPW-003 的兩個 01:30 分別對應 05:30 和 06:30 UTC。按鐘錶時間排盤，兩次時柱都是乙丑，命宮都在戌。西占天頂則從金牛座換到雙子座。

[FPW-003](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-003)

### 要查哪兩筆資料？

開啟 FPW-003 的 JSON，找到 /rows/10 與 /rows/31。陣列從 0 起算。MCP 比對章節時使用從 1 起算的 number，因此要填 11 和 32。先核對 case、utc 和 offset，再看 hour、lifeBranch 與 mcSign。

[FPW-003](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-003.json)

### 改用真太陽時，兩次排盤還會相同嗎？

FPW-004 沿用相同的兩個實際時刻。八字取時改成 00:50:20 和 01:50:20，時柱為甲子、乙丑。紫微各晚一秒，命宮在亥、戌。西占仍依各自的 UTC 時刻計算。

[FPW-004](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-004)

### 回傳空陣列代表什麼？

FPW-005 的 02:30 在紐約春季調快時鐘時遭跳過。它在查詢範圍內，會回傳 gap 和空陣列。04:00 超出範圍，會回傳工具錯誤。兩者都不能自行補出命盤。

[FPW-005](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-005)

### 怎麼看整段時間的解讀變化？

用 compare_birth_window 查詢每章第一次變化的列號，再用 compare_window_chapter 對照兩次取時的文字與引用欄位。FPW-014 的起點與終點命宮都在寅，期間卻走遍十二地支，不能只比較頭尾。

[FPW-014](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-014)

### 只差一秒也需要分開說明嗎？

FPW-016 在 23:00 得到八字取時 22:59:59 和紫微取時 23:00:00。用 clock-difference 找兩套取時有差異的範例，再用 clock-split 篩出跨日界或時辰的範例。

[FPW-016](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-016)

## 讓 MCP 查這一分鐘

下方是單次工具呼叫。下載的 JSONL 另含初始化與就緒通知，可直接交給本機伺服器。

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "inspect_birth_minute",
    "arguments": {
      "id": "FPW-003",
      "time": "01:30"
    }
  }
}
```

請先下載開源專案，在專案目錄安裝相依套件。原始碼需要 Node.js 20 或更新版本。下方指令會查詢目前的範例。

```sh
npm ci --ignore-scripts
node src/cli.mjs birth-minute FPW-003 01:30
node src/cli.mjs window-chapter FPW-003 11 32 western 1 zh
```

## 這個頁面連到哪裡？

網頁使用內建的公開紀錄，在瀏覽器中產生請求。伺服器透過本機標準輸入與輸出執行，不需 API 金鑰。擴充套件尚未簽署，部分用戶端會限制安裝。第三方助理可能把對話送到模型服務商，請只用公開範例。

## 17 個範例

按當地鐘錶時間逐分鐘計算，17 組時段共有 3,320 分鐘。其中有 1,551 分鐘遭跳過，72 分鐘各出現兩次。合計 1,841 筆觀測，對應 1,716 個不同的 UTC 時刻。

| ID | 公開範例 | 當地時間 | 筆數 | 試查 | JSON |
| --- | --- | --- | --- | --- | --- |
| [FPW-001](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-001) | 子初換日 | 22:45–23:15 | 31 | [23:00](https://prcrecluse.github.io/fatepal/zh-tw/mcp/#FPW-001) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-001.json) |
| [FPW-002](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-002) | 午夜換日 | 22:45–23:15 | 31 | [23:00](https://prcrecluse.github.io/fatepal/zh-tw/mcp/#FPW-002) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-002.json) |
| [FPW-003](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-003) | 紐約回撥 · 鐘錶時間 | 01:20–01:40 | 42 | [01:30](https://prcrecluse.github.io/fatepal/zh-tw/mcp/#FPW-003) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-003.json) |
| [FPW-004](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-004) | 紐約回撥 · 真太陽時 | 01:20–01:40 | 42 | [01:30](https://prcrecluse.github.io/fatepal/zh-tw/mcp/#FPW-004) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-004.json) |
| [FPW-005](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-005) | 紐約跳時 | 01:55–03:05 | 11 | [02:30](https://prcrecluse.github.io/fatepal/zh-tw/mcp/#FPW-005) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-005.json) |
| [FPW-006](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-006) | 完全落在跳時內 | 02:15–02:20 | 0 | [02:15](https://prcrecluse.github.io/fatepal/zh-tw/mcp/#FPW-006) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-006.json) |
| [FPW-007](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-007) | 豪勳爵島 · 回撥半小時 | 01:15–02:15 | 91 | [01:45](https://prcrecluse.github.io/fatepal/zh-tw/mcp/#FPW-007) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-007.json) |
| [FPW-008](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-008) | 豪勳爵島 · 跳過半小時 | 01:45–02:45 | 31 | [02:15](https://prcrecluse.github.io/fatepal/zh-tw/mcp/#FPW-008) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-008.json) |
| [FPW-009](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-009) | 加德滿都 · 真太陽時 | 06:45–07:15 | 31 | [07:00](https://prcrecluse.github.io/fatepal/zh-tw/mcp/#FPW-009) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-009.json) |
| [FPW-010](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-010) | 立春前後 | 16:10–16:45 | 36 | [16:28](https://prcrecluse.github.io/fatepal/zh-tw/mcp/#FPW-010) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-010.json) |
| [FPW-011](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-011) | 臺北跨午夜 | 23:45–00:15 | 31 | [00:00](https://prcrecluse.github.io/fatepal/zh-tw/mcp/#FPW-011) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-011.json) |
| [FPW-012](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-012) | 阿皮亞略過一天 | 00:00–23:59 | 0 | [12:00](https://prcrecluse.github.io/fatepal/zh-tw/mcp/#FPW-012) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-012.json) |
| [FPW-013](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-013) | 尼泊爾時差調整 | 00:00–00:29 | 15 | [00:10](https://prcrecluse.github.io/fatepal/zh-tw/mcp/#FPW-013) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-013.json) |
| [FPW-014](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-014) | 只知道出生日期 | 00:00–23:59 | 1440 | [12:00](https://prcrecluse.github.io/fatepal/zh-tw/mcp/#FPW-014) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-014.json) |
| [FPW-015](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-015) | 阿皮亞 · 太陽日選擇 | 11:59–12:01 | 3 | [12:00](https://prcrecluse.github.io/fatepal/zh-tw/mcp/#FPW-015) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-015.json) |
| [FPW-016](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-016) | 一秒跨過子初 | 22:59–23:01 | 3 | [23:00](https://prcrecluse.github.io/fatepal/zh-tw/mcp/#FPW-016) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-016.json) |
| [FPW-017](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-017) | 一秒跨過午夜 | 23:59–00:01 | 3 | [00:00](https://prcrecluse.github.io/fatepal/zh-tw/mcp/#FPW-017) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-017.json) |

## 資料與計算方式

這些都是合成範例，僅供核對時間、計算與解讀依據。無法由此確定真實出生時間，也無法證明預測效果。FatePal 編寫介面與比對工具，排盤引擎及部分解讀來自 OpenFate。程式碼採 MIT，範例及改編解讀採 CC BY 4.0 授權。

- [連線說明與下載](https://github.com/PRCrecluse/fatepal/blob/main/docs/agents.md)
- [範例及 SHA-256 清單](https://prcrecluse.github.io/fatepal/birth-time/cases/index.json)
- [獨立星曆核對](https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/reference/README.md)
- [CSV · 1,841](https://prcrecluse.github.io/fatepal/birth-time/observations.csv)
- [看完整時段](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/)
- [檢視原始碼 · 1.5.0](https://github.com/PRCrecluse/fatepal/blob/main/src/birth-windows.mjs)
- [開發者範例](https://fatepal.ai/zh-tw/developers/examples)
- [FatePal · OpenFate](https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/NOTICE.md)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [MCP · tools/call](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)
