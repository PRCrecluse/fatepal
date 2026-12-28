# 整宮制與等宮制

輸入 UTC 時刻及經緯度，在瀏覽器內比較同一張西洋星盤的整宮制與等宮制。查看十二宮宮頭、十個天體的落宮及原始黃經。地點不詳時可單獨計算地心黃經。

[整宮制與等宮制星盤比較工具 · FatePal](https://prcrecluse.github.io/fatepal/zh-tw/houses/) · [English](https://prcrecluse.github.io/fatepal/houses/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/houses/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/houses/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/houses/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/houses/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/houses/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/houses/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/houses/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/houses/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/houses/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/houses/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/houses/index.md)

請先換算為 UTC，並確認換算後的日期。若當地時間重複出現，須先確認是哪一次。 在本頁計算，不儲存輸入，也不寫入網址。

## 臺北 · 金星為什麼往前移了一宮？

臺北當地時間 2024 年 4 月 9 日 02:00（UTC+08:00），換算後是 4 月 8 日 18:00:00 UTC。取北緯 25.033°、東經 121.5654°，上升點黃經為 307.73473863°，也就是水瓶座內的 7.73473863°。整宮制從水瓶座的起點 300° 起算，等宮制則從上升點起算。

金星黃經維持在 4.42743609°。整宮制的第三宮從 0° 起算。等宮制的第二宮從 337.73473863° 開始，跨過 0°，到 7.73473863° 前為止，金星正落在這段區間內。冥王星從第一宮移到第十二宮，其餘八個天體的宮位相同。

| 天體 | 黃經 | 星座 | 整宮制 | 等宮制 |
| --- | --- | --- | --- | --- |
| 太陽 | 19.386169234202555° | 牡羊座 | 3 | 3 |
| 月亮 | 19.183407417781382° | 牡羊座 | 3 | 3 |
| 水星 | 24.804845298367695° | 牡羊座 | 3 | 3 |
| 金星 | 4.427436087322974° | 牡羊座 | 3 | 2 |
| 火星 | 343.0402106413709° | 雙魚座 | 2 | 2 |
| 木星 | 49.04157185247101° | 金牛座 | 4 | 4 |
| 土星 | 344.45219616504414° | 雙魚座 | 2 | 2 |
| 天王星 | 51.170277139901884° | 金牛座 | 4 | 4 |
| 海王星 | 358.1927736424227° | 雙魚座 | 2 | 2 |
| 冥王星 | 301.9671437120037° | 水瓶座 | 1 | 12 |

上升點 307.7347386321086° · 天頂 231.47417551575214°

### 十二宮宮頭

黃經從牡羊座 0° 起算。每個宮位包含本宮宮頭，不含下一宮宮頭。

| 宮位 | 整宮制 | 等宮制 |
| --- | --- | --- |
| 1 | 300° | 307.7347386321086° |
| 2 | 330° | 337.7347386321086° |
| 3 | 0° | 7.734738632108588° |
| 4 | 30° | 37.73473863210859° |
| 5 | 60° | 67.73473863210859° |
| 6 | 90° | 97.73473863210859° |
| 7 | 120° | 127.73473863210859° |
| 8 | 150° | 157.7347386321086° |
| 9 | 180° | 187.7347386321086° |
| 10 | 210° | 217.7347386321086° |
| 11 | 240° | 247.7347386321086° |
| 12 | 270° | 277.7347386321086° |

### 金星 · 來源欄位

trace 裡的路徑從整份 JSON 的根節點開始，chart 內的相位參照則從 chart 開始。

```
{
  "body": "Venus",
  "longitude": 4.427436087322974,
  "longitudeRef": "/chart/positions/3/longitude",
  "ascendant": 307.7347386321086,
  "ascendantRef": "/chart/angles/ascendant",
  "wholeSign": {
    "house": 3,
    "houseRef": "/comparison/positions/3/wholeSignHouse",
    "firstCusp": 300,
    "firstCuspRef": "/comparison/wholeSignCusps/0/longitude",
    "intervalHouse": 3,
    "formulaHouse": 3,
    "arcDegrees": 64.42743608732297,
    "nearestCuspDegrees": 4.427436087322974,
    "onCusp": false,
    "nearCusp": false,
    "disagreement": false,
    "interval": {
      "startInclusive": 0,
      "endExclusive": 30,
      "startRef": "/comparison/wholeSignCusps/2/longitude",
      "endRef": "/comparison/wholeSignCusps/3/longitude"
    }
  },
  "equal": {
    "house": 2,
    "houseRef": "/comparison/positions/3/equalHouse",
    "firstCusp": 307.7347386321086,
    "firstCuspRef": "/comparison/equalCusps/0/longitude",
    "intervalHouse": 2,
    "formulaHouse": 2,
    "arcDegrees": 56.692697455214386,
    "nearestCuspDegrees": 3.307302544785614,
    "onCusp": false,
    "nearCusp": false,
    "disagreement": false,
    "interval": {
      "startInclusive": 337.7347386321086,
      "endExclusive": 7.734738632108588,
      "startRef": "/comparison/equalCusps/1/longitude",
      "endRef": "/comparison/equalCusps/2/longitude"
    }
  },
  "changed": true
}
```

## 宮位怎麼算

先比較天體及上升點各自在所屬星座內的度數。若天體的度數較小，套用等宮制時就會落在前一宮。第一宮的前一宮是第十二宮。接近宮頭時，請用未截位的數值核對。

A 代表上升點黃經，L 代表天體黃經，h 是從 1 到 12 的宮位編號，角度單位都是度。上升點取地平圈與黃道在東方的交點。天頂另行計算，未必和第十宮宮頭重合。

```
wrap(x) = ((x % 360) + 360) % 360
整宮制 · B = 30 × floor(A / 30)
等宮制 · B = A
cusp(h) = wrap(B + 30 × (h − 1))
house(L) = 1 + floor(wrap(L − cusp(1)) / 30)
```

## 只知道 UTC 時刻怎麼辦？

關閉地點選項後，仍可查看十個天體的地心黃經、運動及相位。上升點、天頂與宮位無法確定。若經緯度都填零，計算時會採用赤道和本初子午線的交點。

請輸入西元 1900 至 2099 年的 UTC 日期及時間。經緯度以十進位度數表示，北緯及東經為正。緯度須大於 −90° 且小於 +90°，經度可取 −180° 或 +180°。若無法確定東方交點，含地點的計算會停止。

### 換日線

在北緯 5°，2024 年 1 月 1 日 00:25（UTC+14:00）及 2023 年 12 月 31 日 00:25（UTC−10:00）都是 2023 年 12 月 31 日 10:25 UTC。此時分別填入 +180° 及 −180°，兩者代表同一條經線，落宮相同。切換宮制時有四個天體換宮。

## 為什麼看了小數點後四位仍看不出換宮？

沿用臺北範例的 UTC 時刻，將緯度改為 0°。分別代入東經 166.5794380492573° 及 166.5794400492573°，閱讀器顯示的上升點都是 4.4274°，金星在等宮制下卻分別落入第一宮及第十二宮。這兩個地點是為了測試數值邊界而設定的。

恰好落在宮頭的點歸入從這裡開始的宮，360° 回到 0°。表格中的黃經取到小數點後四位，直接捨去後面的位數。計算保留引擎原值，另行核對區間。接近浮點數精度極限時，兩種算法可能不同。距宮頭不到 0.0001° 的提醒只反映顯示精度。

## 試算 336 筆公開範例

168 組模擬範例共有 232 個 UTC 時刻。有些組別只調整了中式曆法設定。每組兩筆資料都保留，共有 336 筆。依時刻、緯度和經度排除重複後，得到 288 張不同的星盤。每張盤比較十個天體的落宮。

| 輸入 | 星盤 | 落宮數 | 換宮 | 宮位不變 |
| --- | --- | --- | --- | --- |
| 全部 | 336 | 3360 | 1659 | 1701 |
| 排除重複 | 288 | 2880 | 1375 | 1505 |

336 筆資料中有 42 筆沒有天體換宮，例如 FPX-007-A。另有 37 筆的十個天體全部換宮，例如 FPX-001-A。這些數字只描述本組模擬範例。

用已保存的 Skyfield 及 DE421 上升點、太陽和月亮參考值核對兩種宮制，1,344 項落宮結果一致。其餘八個天體只核對引擎結果及區間算法。這項驗證只檢查落宮計算，無法說明預測是否準確。

## 來源及離線重算

採用回歸黃道和當日地心真黃道座標，五種主要相位的容許度為 6°。原閱讀器保留整宮制。這裡另外比較等宮制，不會依等宮制重新產生解讀或判定格局。

輸入個人資料前，可將此頁另存為「僅 HTML」。以啟用 JavaScript 的現代瀏覽器開啟檔案，離線也能計算。切換語言會開啟另一頁，從臺北範例開始。

請在原始碼根目錄使用 Node.js 20 或更新版本，先安裝鎖定的相依套件，再執行下列指令。

```
node experiments/house-comparison/run.mjs --trace Venus < experiments/house-comparison/example.json
node experiments/house-comparison/run.mjs < experiments/house-comparison/instant.json
node experiments/house-comparison/verify.mjs
```

FatePal 貢獻者採用 Chart Pairs 1.0.0 的模擬時刻和經緯度，製作本頁宮位比較。資料及說明依 CC BY 4.0 授權，請註明 FatePal contributors、OpenFate Engineering、OpenFate 及 Donald Cross。軟體採用 MIT 授權。

[原始碼](https://github.com/PRCrecluse/fatepal/tree/main/experiments/house-comparison) · [JSON](https://github.com/PRCrecluse/fatepal/blob/main/experiments/house-comparison/observations.json) · [CSV](https://github.com/PRCrecluse/fatepal/blob/main/experiments/house-comparison/placements.csv) · [Chart Pairs 1.0.0](https://prcrecluse.github.io/fatepal/data/) · [位置驗證](https://prcrecluse.github.io/fatepal/zh-tw/verification/) · [核對當地時間](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/) · [OpenFate 0.3.0](https://github.com/openfate-ai/astrology-engine/tree/665ff8193a59697414b33fb12a11a54989b194b6) · [Astronomy Engine 2.1.19](https://github.com/cosinekitty/astronomy) · [NOTICE](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md) · [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

