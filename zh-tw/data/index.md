# 八字、紫微與西占的 168 組對照資料

[FatePal Chart Pairs](https://prcrecluse.github.io/fatepal/zh-tw/data/) · 1.0.0 · 2026-12-28 · CC BY 4.0

用 168 組範例對照八字、紫微斗數與西洋占星。每組只調整一項時間或地點設定，記錄 18 個欄位有哪些變化。可下載 JSONL 或 Parquet 逐筆核對。

[pairs.jsonl](https://prcrecluse.github.io/fatepal/pairs.jsonl) · [pairs.parquet](https://prcrecluse.github.io/fatepal/pairs.parquet)

[核對節氣與 336 筆輸入](https://prcrecluse.github.io/fatepal/zh-tw/verification/)

## 各欄位有幾組出現變化？

| 實驗 | 日柱 | 時柱 | 上升星座 | 天頂 |
| --- | ---: | ---: | ---: | ---: |
| 換日 | 24 | 0 | 0 | 0 |
| 真太陽時 | 0 | 14 | 0 | 0 |
| 時鐘回撥 | 0 | 0 | 7 | 24 |
| 時辰交界 | 0 | 24 | 0 | 24 |
| 相差 15 分鐘 | 0 | 0 | 5 | 24 |
| 緯度 | 0 | 0 | 12 | 0 |
| 經度 | 0 | 0 | 13 | 24 |

每列 24 組，數字是該項出現變化的組數。

每組 24 對，刻意挑選多種臨界情況。統計只描述這組測試中的軟體行為。參考結果由同一批引擎產生，重現結果無法獨立證明演算法的準確度、實際發生頻率或預測能力。

## 晚上十一點過後，日柱要算哪一天？

[FPX-001](https://prcrecluse.github.io/fatepal/zh-tw/data/#FPX-001) · 東八區 2024 年 2 月 29 日晚上 11 點 55 分，採午夜換日，日柱是癸亥。改採子初換日，日柱變成甲子，紫微安星日期也改為 3 月 1 日。兩種設定下，這套算法都排出甲子時。時間點與座標相同，上升點黃經都是 237.9188°。

[開啟對照](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=zh-TW) · [計算方法](https://fatepal.ai/zh-tw/learn/calendar/zi-hour-rollover)

## 凌晨 1 點 04 分怎麼會排出子時？

[FPX-025](https://prcrecluse.github.io/fatepal/zh-tw/data/#FPX-025) · 地點在東經 115°，比東八區的標準經線偏西 5°，先扣掉 20 分鐘。再計入當天的均時差，真太陽時為 00:31:26，時柱從癸丑變成壬子。請從原始鐘錶時間開始，只校正一次。

[開啟對照](https://prcrecluse.github.io/fatepal/#case=FPX-025&lang=zh-TW) · [計算方法](https://fatepal.ai/zh-tw/learn/calendar/mean-apparent-solar-time)

## 同一天怎麼會有兩個凌晨 1 點半？

[FPX-049](https://prcrecluse.github.io/fatepal/zh-tw/data/#FPX-049) · 紐約在 2021 年 11 月 7 日將時鐘往回撥，兩個 01:30 分別對應 05:30 與 06:30 UTC。上升點黃經從 152.4349° 變成 164.2864°。豪勳爵島的 FPX-065 則只相差 30 分鐘。確認原始紀錄的時差前，請保留兩個可能的時間點。

[開啟對照](https://prcrecluse.github.io/fatepal/#case=FPX-049&lang=zh-TW) · [計算方法](https://fatepal.ai/zh-tw/learn/calendar/birth-time-zone-conversion)

## 只差一分鐘，時柱就會改變嗎？

[FPX-073](https://prcrecluse.github.io/fatepal/zh-tw/data/#FPX-073) · 這組閏日範例中，00:59 是壬子時，01:00 已經是癸丑時。兩次排盤的日柱相同，時辰卻不同。這一組刻意挑選 24 對剛好跨過時辰交界的時間。

[開啟對照](https://prcrecluse.github.io/fatepal/#case=FPX-073&lang=zh-TW) · [計算方法](https://fatepal.ai/zh-tw/learn/bazi-basics/hour-pillar)

## 差 15 分鐘，上升星座一定會變嗎？

[FPX-099](https://prcrecluse.github.io/fatepal/zh-tw/data/#FPX-099) · 2004 年 2 月 29 日，東經 120°、北緯 30.25°。從 02:22 到 02:37，上升點由 268.8755° 移到 272.3361°，跨越 270°，從射手座進入摩羯座。這 24 組的度數都改變了，只有 5 組換了星座。

[開啟對照](https://prcrecluse.github.io/fatepal/#case=FPX-099&lang=zh-TW) · [計算方法](https://fatepal.ai/zh-tw/learn/ascendant-birth-time)

## 只改緯度，天頂也會移動嗎？

[FPX-121](https://prcrecluse.github.io/fatepal/zh-tw/data/#FPX-121) · 時間點和經度固定，從北緯 10° 移到北緯 45°，當地地平線改變，上升點黃經從 250.0475° 變成 234.7556°。這套地心算法在兩地算出的天頂黃經都是 161.0221°。

[開啟對照](https://prcrecluse.github.io/fatepal/#case=FPX-121&lang=zh-TW) · [計算方法](https://fatepal.ai/zh-tw/learn/ascendant-birth-time)

## 經度相差 15°，天頂黃經也會差 15° 嗎？

[FPX-145](https://prcrecluse.github.io/fatepal/zh-tw/data/#FPX-145) · 固定鐘錶時間、時差和緯度，從東經 111° 移到 126°，天頂黃經從 149.1038° 變成 165.0474°。地方恆星角和黃經採用的參考平面不同，太陽與月亮的地心黃經則相同。

[開啟對照](https://prcrecluse.github.io/fatepal/#case=FPX-145&lang=zh-TW) · [計算方法](https://fatepal.ai/zh-tw/learn/midheaven-longitude)

## 同一個出生時間，兩次怎麼只差半小時？

[FPX-065](https://prcrecluse.github.io/fatepal/zh-tw/data/#FPX-065) · 2021 年 4 月 4 日，豪勳爵島兩次出現凌晨 1 點 45 分。當地時差先後為 UTC+11:00、UTC+10:30，換算成世界時，分別是前一天的 14:45、15:15。依鐘錶時間排盤，時柱同為辛丑。上升點黃經從 311.1389° 移至 317.4312°，都在水瓶座。若原始紀錄沒註明時差，請保留兩個可能的時間點。

[開啟對照](https://prcrecluse.github.io/fatepal/#case=FPX-065&lang=zh-TW) · [計算方法](https://fatepal.ai/zh-tw/learn/calendar/birth-time-zone-conversion)

[逐分鐘核對回撥紀錄](https://prcrecluse.github.io/fatepal/zh-tw/repeated-time/#repeat=FPX-065-0145-civil_00)

## 來源與欄位

a 和 b 是兩套完整輸入。東經、北緯為正，offset 以小時記錄相對 UTC 的時差，向東為正。left 和 right 的 instant 是 UTC 時間點，baziClock 與 ziweiClock 是排盤使用的當地時間，ziweiDate 是安星日期。黃經從白羊座 0° 起算，以十進位度數表示。changed 與 stable 將 18 個欄位分為有變化與不變兩類，包含符合的規則編號。

## Python 重現範例

將 JSONL 檔案下載到目前的資料夾。這段程式碼只使用 Python 3 標準函式庫。

```python
import json
from pathlib import Path

rows = [json.loads(s) for s in Path("pairs.jsonl").read_text(encoding="utf-8").splitlines()]
m = [r for r in rows if r["topic"] == "minutes"]
hits = [r["id"] for r in m if "ascendantSign" in r["changed"]]
assert len(m) == 24
assert hits == ["FPX-099", "FPX-101", "FPX-110", "FPX-113", "FPX-117"]
print(hits)
```

## 引用

FatePal contributors. FatePal Chart Pairs 1.0.0. 引用時請註明版本與紀錄編號。 FatePal 設計對照範例，整理 OpenFate 八字 2.2.0、紫微 0.3.0、西占 0.3.0 的計算結果。請保留署名並說明修改內容。

[來源與欄位](https://github.com/PRCrecluse/fatepal/blob/v1.0.0/data/README.md) · [CITATION.cff](https://prcrecluse.github.io/fatepal/CITATION.cff) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [SHA256SUMS](https://prcrecluse.github.io/fatepal/SHA256SUMS) · [OpenFate · 署名](https://github.com/PRCrecluse/fatepal/blob/v1.0.0/NOTICE.md) · [JSON Schema](https://prcrecluse.github.io/fatepal/schema.json) · [147 條規則](https://prcrecluse.github.io/fatepal/rules.json) · [generate.mjs](https://github.com/PRCrecluse/fatepal/blob/v1.0.0/scripts/generate.mjs)

SHA-256 · pairs.jsonl · a53318b5febfc01f37f97406bf299eb55457762cf7c7b1a2d6975d7fececacb5

[四柱檢查](https://prcrecluse.github.io/fatepal/zh-tw/data/four-pillars/) · [GitHub](https://github.com/PRCrecluse/fatepal)
