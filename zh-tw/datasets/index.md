# 想比對命盤差異，該用哪份資料？ · FatePal

用八字、紫微斗數和西洋占星的十組開放資料集核對計算結果。先看原始紀錄，再決定要下載哪一份。

先選想釐清的問題，對照原始紀錄，再用 Python 和 Hugging Face Datasets 重現結果。範例全都採用模擬資料。

[資料集指南](https://prcrecluse.github.io/fatepal/zh-tw/datasets/) · [原始碼](https://github.com/PRCrecluse/fatepal) · [下載完整表格索引](https://prcrecluse.github.io/fatepal/datasets/catalog.json) · [舊版七組資料集](https://github.com/PRCrecluse/fatepal/blob/repeated-time-v1.0.0/web/datasets/catalog.json) · [舊版六份資料集](https://github.com/PRCrecluse/fatepal/raw/timing-data-v1.0.0/web/datasets/catalog.json)

[English](https://prcrecluse.github.io/fatepal/datasets/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/datasets/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/datasets/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/datasets/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/datasets/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/datasets/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/datasets/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/datasets/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/datasets/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/datasets/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/datasets/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/datasets/index.md)

10 份資料集 · 31 張測試表 · 2,008,589 筆資料

[交叉比對六套資料集，93 筆時柱提示為何只對應 61 個時間點？](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/)

同一張命盤可能出現在好幾張表。總筆數包含這些重複引用，無法當作獨立命盤數，也不能用來判斷預測準不準。

[如何從命盤查回十張原始資料表？](https://prcrecluse.github.io/fatepal/zh-tw/case-rows/) · FPX-025-B

FatePal Pillar Index · [八字反查出生日期與時段，1900 至 2099 年四柱對照 · 東經 120° · UTC+08:00 · 不採日光節約時間](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/) · [核對原表的 5 筆資料](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#intervals)

[同一個時柱，為什麼有時留下兩組，有時一組也不剩？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#mcp_checks) · [下載全部十組資料集 · ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [dataset-guide-v1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/dataset-guide-v1.0.0)

## 依問題瀏覽

- [改成晚上 11 點換日，命盤哪裡不一樣？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#pairs) · `pairs`
- [只輸入三柱，能通過檢核嗎？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#checks) · `checks`
- [一段出生時間能對應幾個實際時刻？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#windows) · `windows`
- [紐約有兩個 01:30，這筆紀錄指哪一個？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#observations) · `observations`
- [為什麼這張命盤沒有起運時間？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#inputs) · `inputs`
- [正官格有幾次無法判定？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#rules) · `rules`
- [調整換日規則後，傷官格的判定也變了嗎？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#evaluations) · `evaluations`
- [時間範圍只有 21 分鐘，為什麼兩次反查合計符合 41 次？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#pillar_reverse) · `pillar_reverse`
- [夫妻宮沒有主星，本宮也會有四化嗎？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#ziwei_borrowing) · `ziwei_borrowing`
- [土星在整宮制落入第 7 宮，為什麼換成等宮制卻在第 6 宮？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#house_placements) · `house_placements`
- [只看年份會選錯大運嗎？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#endpoints) · `endpoints`
- [晚一秒出生，起運時間怎麼提早了將近一小時？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#birth_seconds) · `birth_seconds`
- [同一顆星在本命盤和流月盤的四化相同嗎？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#ziwei_layers) · `ziwei_layers`
- [行運金星與本命土星的偏差在 6° 以內嗎？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#transit_aspects) · `transit_aspects`
- [兩種計時方式各查到 123 分鐘，有幾分鐘重疊？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#intervals) · `intervals`
- [換一個時辰，命宮和身宮還會一樣嗎？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#hours) · `hours`
- [把兩張命盤的時柱互換，還能對得上嗎？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#side_checks) · `side_checks`
- [何時可以用八字時柱排除紫微命盤的候選組合？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#mcp_checks) · `mcp_checks`
- [八字與紫微用的是同一秒嗎？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#clock_settings) · `clock_settings`
- [怎麼查對照範例中某一側的時間設定？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#clock_references) · `clock_references`
- [時鐘往回調，同一時間會讓三張命盤都改變嗎？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#repeat_comparisons) · `repeat_comparisons`
- [時鐘往回調時，哪些分鐘會出現兩次？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#repeat_windows) · `repeat_windows`
- [排盤用的是第一次還是第二次 01:00？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#repeat_readings) · `repeat_readings`
- [鐘錶時間相同，上升星座為什麼不同？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#repeat_reference) · `repeat_reference`
- [已知安星月份和時支，怎麼查文昌的位置？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#placements) · `placements`
- [只看命宮和身宮，能確定時辰嗎？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#life_body) · `life_body`
- [加上文昌的位置，哪一組會留下？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#triplets) · `triplets`
- [哪兩個欄位能區分全部 144 種安星組合？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#observation_pairs) · `observation_pairs`
- [什麼情況下三條線索缺一不可？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#minimal_triples) · `minimal_triples`
- [時支一樣，安星月份還會變嗎？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#palace_reference) · `palace_reference`
- [改變月份或時辰，哪一種會讓文昌移位？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#palace_charts) · `palace_charts`

## FatePal Chart Pairs · 命盤比對

版本 `1.2.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [欄位說明](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/HOURS.md) · [原始碼](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[下載 ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

請先解壓縮完整資料包。各資料集的資料夾都附有說明、授權資訊與檔案檢查碼。

[原版命盤比對表 · 1.0.0](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [欄位說明](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-chart-pairs.md.in) · [原始碼](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669`

### 改成晚上 11 點換日，命盤哪裡不一樣？

FPX-001 兩次都用 23:55 排盤。更改換日規則後，日柱從癸亥變成甲子，紫微排盤採用的日期也跟著順延一天。

固定其他條件，只調整一項設定的兩張命盤。

[pairs](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#pairs) · [開啟對應工具](https://prcrecluse.github.io/fatepal/zh-tw/compare/)

- 檔案 · `fatepal-chart-pairs/test.parquet`
- 資料筆數 168 · 資料分割 `test` · 設定名稱 `default`
- 查詢欄位 · `id`
- 欄位名稱 · `id`, `topic`, `a`, `b`, `zone`, `guide`, `version`, `changedInputs`, `left`, `right`, `changed`, `stable`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 1**

- `id` = `FPX-001`
- `a.time` = `23:55`
- `changedInputs` = `["midnight"]`
- `left.day` = `癸亥`
- `right.day` = `甲子`
- `left.ziweiDate` = `2024-02-29`
- `right.ziweiDate` = `2024-03-01`

**判讀時要留意什麼** · 先比對兩邊的輸入資料，分清楚調整的是出生時間還是換日規則。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("test.parquet").resolve(strict=True)
digest = "3806248de9c9e48d10a5fe0d3d9f7309b5751c7500e4346aa7e6aadcbd0a9679"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 168
fields = [
    "id",
    "a.time",
    "changedInputs",
    "left.day",
    "right.day",
    "left.ziweiDate",
    "right.ziweiDate",
]
for i in [0]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 換一個時辰，命宮和身宮還會一樣嗎？

命宮在丑、身宮在卯，選丑時會留下 ZW-01-01。換成未時，留下 ZW-07-07。若已知文昌在酉，就能排除後者。

一組已知的安星位置與一個待核對的時支。

[hours](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#hours) · [開啟對應工具](https://prcrecluse.github.io/fatepal-mcp/zh-tw/#FPX-025-A) · [範例筆記本](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb)

- 檔案 · `fatepal-chart-pairs/hours.parquet`
- 資料筆數 1,728 · 資料分割 `test` · 設定名稱 `hours`
- 查詢欄位 · `id`
- 欄位名稱 · `id`, `placement`, `month`, `hour`, `life`, `body`, `wenchang`, `probePillar`, `probeBranch`, `offset`, `result`, `selected`, `withWenchang`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 14**

- `id` = `ZW-01-01-01`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `乙丑`
- `result` = `original`
- `selected` = `ZW-01-01`
- `withWenchang` = `ZW-01-01`

**列號 20**

- `id` = `ZW-01-01-07`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `辛未`
- `result` = `alternative`
- `selected` = `ZW-07-07`
- `withWenchang` = `null`

**列號 15**

- `id` = `ZW-01-01-02`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `丙寅`
- `result` = `none`
- `selected` = `null`
- `withWenchang` = `null`

**判讀時要留意什麼** · 測試時柱裡的天干用來配成完整干支。這裡只核對時支，無法據此驗證日干。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("hours.parquet").resolve(strict=True)
digest = "350d7654f1a91ea876c27063a058ec9659002e59ed9ae2a74960ff7dbe967b1a"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1728
fields = [
    "id",
    "life",
    "body",
    "wenchang",
    "probePillar",
    "result",
    "selected",
    "withWenchang",
]
for i in [13, 19, 14]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 把兩張命盤的時柱互換，還能對得上嗎？

FPX-025 從鐘錶時間 01:04 換算為真太陽時 00:31:26，時柱從癸丑變成壬子。假設時辰分界相同，互換時柱後兩張命盤都對不上。

同一對範例中的一張命盤，分別套用自己和另一張命盤的時柱。

[side_checks](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#side_checks) · [開啟對應工具](https://prcrecluse.github.io/fatepal-mcp/zh-tw/#FPX-025-A) · [範例筆記本](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb) · [FPX-025-B](https://prcrecluse.github.io/fatepal-mcp/zh-tw/#FPX-025-B)

- 檔案 · `fatepal-chart-pairs/side_checks.parquet`
- 資料筆數 336 · 資料分割 `test` · 設定名稱 `side_checks`
- 查詢欄位 · `id`
- 欄位名稱 · `id`, `pair`, `side`, `topic`, `solar`, `dayBoundary`, `baziClock`, `ziweiClock`, `deltaSeconds`, `ziweiDate`, `pillars`, `hourPillar`, `printedOK`, `clockOK`, `placement`, `month`, `hour`, `life`, `body`, `wenchang`, `aligned`, `crossPillar`, `crossed`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 49**

- `id` = `FPX-025-A`
- `baziClock` = `2024-02-29T01:04:00`
- `ziweiClock` = `2024-02-29T01:04:00`
- `hourPillar` = `癸丑`
- `crossPillar` = `壬子`
- `aligned` = `ZW-01-01`
- `crossed` = `null`

**列號 50**

- `id` = `FPX-025-B`
- `baziClock` = `2024-02-29T00:31:26`
- `ziweiClock` = `2024-02-29T00:31:26`
- `hourPillar` = `壬子`
- `crossPillar` = `癸丑`
- `aligned` = `ZW-01-00`
- `crossed` = `null`

**判讀時要留意什麼** · crossed 留白，表示在這項假設下沒有符合的組合。兩張原始命盤都有完整紀錄。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("side_checks.parquet").resolve(strict=True)
digest = "671d372eaba5f32389e9b7e7c18b8f650cec655afe7063ac1a13d958c26ca461"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 336
fields = [
    "id",
    "baziClock",
    "ziweiClock",
    "hourPillar",
    "crossPillar",
    "aligned",
    "crossed",
]
for i in [48, 49]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 何時可以用八字時柱排除紫微命盤的候選組合？

命宮在丑、身宮在卯，以壬子時核對。時辰分界尚未確認（FPH-646）或兩者不同（FPH-074），兩組都保留。假設分界相同（FPH-360），兩組都不符。

比對工具的一組完整參數與預期保留的組合。

[mcp_checks](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#mcp_checks) · [開啟對應工具](https://prcrecluse.github.io/fatepal-mcp/zh-tw/#FPX-025-A) · [範例筆記本](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb)

- 檔案 · `fatepal-chart-pairs/mcp_checks.parquet`
- 資料筆數 858 · 資料分割 `test` · 設定名稱 `mcp_checks`
- 查詢欄位 · `id`
- 欄位名稱 · `id`, `group`, `pair_ids`, `source_calls`, `frequency`, `arguments_json`, `basis`, `life`, `body`, `wenchang`, `hour_pillar`, `status`, `applied`, `matches`, `same_branch`, `prior_count`, `count`

#### 同一個時柱，為什麼有時留下兩組，有時一組也不剩？

命宮在丑、身宮在卯，以壬子時核對 · [丑 + 卯](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-tw/#pair)

兩張命盤的時辰分界

- 尚未確認 · [`FPH-646`](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#FPH-646) · 保留的組合 2 · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-tw/#ZW-01-01), [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-tw/#ZW-07-07)
- 不同 · [`FPH-074`](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#FPH-074) · 保留的組合 2 · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-tw/#ZW-01-01), [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-tw/#ZW-07-07)
- 相同 · [`FPH-360`](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#FPH-360) · 保留的組合 0 · 找不到符合的組合

保留兩種可能。只有確認兩張命盤採用相同的時辰分界，才能依時支排除候選。

兩組可能的時支分別為丑、未。假設分界相同，子時與兩組都不符。

在 858 組不同參數中，一律依時支篩選會有 382 組結果出錯。這裡用合成範例比較兩種規則。

[核對 858 筆工具請求 · ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-Clock-Scoring-1.0.0.zip) · [Python](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/experiments/hour-policy)

#### 從工具請求查回原始命盤

從 336 張模擬命盤中選一張，調整盤面線索、時柱來源或時辰分界。結果取自實際測試紀錄。

- [FPX-025-A](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#trace=FPX-025-A-2-swap-shared)
- [FPX-009-B](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#trace=FPX-009-B-2-swap-shared)
- [FPX-049-A](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#trace=FPX-049-A-2-swap-shared)

這裡假設時辰分界相同，時支也要相符。

時辰分界還不確定或兩者不同，保留所有符合盤面線索的組合。

列號從 1 開始。點選表名可查看欄位說明，JSON 檔列出確切的列號。

[下載全部 336 張命盤的核對紀錄 · JSON](https://prcrecluse.github.io/fatepal/datasets/case-traces.json) · [欄位說明](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/TRACE.md)

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 646**

- `id` = `FPH-646`
- `basis` = `unknown`
- `life` = `丑`
- `body` = `卯`
- `hour_pillar` = `壬子`
- `prior_count` = `2`
- `matches` = `["ZW-01-01","ZW-07-07"]`
- `status` = `keep-separate`
- `group` = `FPX-001`
- `frequency` = `2`

**列號 74**

- `id` = `FPH-074`
- `basis` = `separate`
- `life` = `丑`
- `body` = `卯`
- `hour_pillar` = `壬子`
- `prior_count` = `2`
- `matches` = `["ZW-01-01","ZW-07-07"]`
- `status` = `keep-separate`
- `group` = `FPX-001`
- `frequency` = `2`

**列號 360**

- `id` = `FPH-360`
- `basis` = `shared`
- `life` = `丑`
- `body` = `卯`
- `hour_pillar` = `壬子`
- `prior_count` = `2`
- `matches` = `[]`
- `status` = `incompatible-hour`
- `group` = `FPX-001`
- `frequency` = `2`

**判讀時要留意什麼** · 4,032 次呼叫含有重複的參數。分組評測時，請將 group 相同的紀錄放在一起。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("mcp_checks.parquet").resolve(strict=True)
digest = "153f69d732c29f6d6f55c81d0d9096bb0008e078c73a137ec34097d4a308a248"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 858
fields = [
    "id",
    "basis",
    "life",
    "body",
    "hour_pillar",
    "prior_count",
    "matches",
    "status",
    "group",
    "frequency",
]
for i in [645, 73, 359]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Four Pillars Checks · 四柱檢核

版本 `1.0.0` · [MIT](https://opensource.org/license/mit) · [欄位說明](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-four-pillars-checks.md.in) · [原始碼](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[下載 ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669`

### 只輸入三柱，能通過檢核嗎？

FP-013 只有三柱，格式檢查就沒通過，程式還沒核對月柱和時柱。

一筆四柱文字及其檢核結果。

[checks](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#checks) · [開啟對應工具](https://prcrecluse.github.io/fatepal/zh-tw/data/four-pillars/)

- 檔案 · `fatepal-four-pillars-checks/test.parquet`
- 資料筆數 48 · 資料分割 `test` · 設定名稱 `default`
- 查詢欄位 · `id`
- 欄位名稱 · `id`, `synthetic`, `category`, `title`, `input`, `pillars`, `ok`, `exit_code`, `failed`, `skipped`, `expected_month`, `expected_hour`, `note`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 13**

- `id` = `FP-013`
- `input` = `壬午 庚戌 壬申`
- `ok` = `false`
- `failed` = `["format"]`
- `skipped` = `[]`
- `expected_month` = `null`
- `expected_hour` = `null`

**判讀時要留意什麼** · 尚未執行的檢查不能算作失敗，也不能直接推定少的是時柱。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("test.parquet").resolve(strict=True)
digest = "2c140bb7427b9d41c79316d2f1c57c6c268cab6649c114fb962595928a1d4c0d"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 48
fields = [
    "id",
    "input",
    "ok",
    "failed",
    "skipped",
    "expected_month",
    "expected_hour",
]
for i in [12]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Birth Time Windows · 出生時間範圍

版本 `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [欄位說明](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/windows/fields.md.in) · [原始碼](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[下載 ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Birth-Time-Windows.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `a21f4aa55ce0dd7abe89c5ea7ec9344f22c7caf67e0c8c26bc57079867aed2ab`

### 一段出生時間能對應幾個實際時刻？

FPW-003 涵蓋紐約當地時間 01:20 到 01:40，含起訖共 21 個分鐘刻度。時鐘往回撥，這段時間出現兩次，合計有 42 個時刻。

一段當地時間、排盤設定與計算摘要。

[windows](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#windows) · [開啟對應工具](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/)

- 檔案 · `fatepal-birth-time-windows/windows.parquet`
- 資料筆數 17 · 資料分割 `test` · 設定名稱 `windows`
- 查詢欄位 · `id`
- 欄位名稱 · `id`, `version`, `input`, `clock`, `stats`, `segments`, `chapters`, `values`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 3**

- `id` = `FPW-003`
- `input.date` = `2021-11-07`
- `input.zone` = `America/New_York`
- `input.from` = `01:20`
- `input.to` = `01:40`
- `clock.wallMinutes` = `21`
- `stats.observations` = `42`

**判讀時要留意什麼** · 請分開計算鐘面上的分鐘數和對應的 UTC 時刻數。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("windows.parquet").resolve(strict=True)
digest = "bc917719be998d408cb057ebd9f171f3938e6562129b5125385b6cf3d4aef51b"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 17
fields = [
    "id",
    "input.date",
    "input.zone",
    "input.from",
    "input.to",
    "clock.wallMinutes",
    "stats.observations",
]
for i in [2]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 紐約有兩個 01:30，這筆紀錄指哪一個？

FPW-003 的第一個 01:30 對應 UTC 05:30，第二個則對應 UTC 06:30。

當地某一分鐘實際出現一次的紀錄，附 UTC 時差。

[observations](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#observations) · [開啟對應工具](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/)

- 檔案 · `fatepal-birth-time-windows/observations.parquet`
- 資料筆數 1,841 · 資料分割 `test` · 設定名稱 `observations`
- 查詢欄位 · `case + row`
- 欄位名稱 · `case`, `row`, `local`, `offset`, `utc`, `occurrence`, `candidates`, `year`, `month`, `day`, `hour`, `ziweiDate`, `lifeBranch`, `lifeStars`, `bodyBranch`, `ascendantSign`, `mcSign`, `sunSign`, `moonSign`, `ascendant`, `midheaven`, `sun`, `moon`, `baziClock`, `ziweiClock`, `clockDeltaSeconds`, `daySplit`, `hourSplit`, `termDifferences`, `instantYear`, `instantMonth`, `onsetStatus`, `onsetReason`, `cycleStart`, `cycleDirection`, `firstCycle`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 73**

- `case` = `FPW-003`
- `row` = `10`
- `local` = `2021-11-07T01:30`
- `offset` = `-04:00`
- `utc` = `2021-11-07T05:30:00Z`
- `occurrence` = `1`
- `candidates` = `2`

**列號 94**

- `case` = `FPW-003`
- `row` = `31`
- `local` = `2021-11-07T01:30`
- `offset` = `-05:00`
- `utc` = `2021-11-07T06:30:00Z`
- `occurrence` = `2`
- `candidates` = `2`

**判讀時要留意什麼** · 依當地時間分組時，請保留 UTC 時差與出現順序。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("observations.parquet").resolve(strict=True)
digest = "d6f4722a1d761e41fb1d282821ecd6da2e2f38245282bc910bee4e1f323dfad5"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1841
fields = [
    "case",
    "row",
    "local",
    "offset",
    "utc",
    "occurrence",
    "candidates",
]
for i in [72, 93]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Rule Evidence · 格局規則與判定依據

版本 `v1.5.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [欄位說明](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/rule-evidence/FIELDS.md) · [原始碼](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[下載 ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640`

### 為什麼這張命盤沒有起運時間？

FPX-049 依排盤用的時間取月柱為戊戌，但實際時刻已過交節，月柱為己亥。兩者不一致，程式暫不提供起運時間。

一組比對命盤中的一張，列出排盤用的時間和實際時刻。

[inputs](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#inputs) · [開啟對應工具](https://prcrecluse.github.io/fatepal/zh-tw/compare/) · [範例筆記本](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- 檔案 · `fatepal-rule-evidence/inputs.parquet`
- 資料筆數 336 · 資料分割 `test` · 設定名稱 `inputs`
- 查詢欄位 · `id + side`
- 欄位名稱 · `id`, `side`, `topic`, `changed_input`, `date`, `time`, `gender`, `longitude`, `latitude`, `offset`, `zone`, `fold`, `solar`, `midnight`, `instant`, `bazi_clock`, `ziwei_clock`, `ziwei_date`, `clock_delta_seconds`, `four_pillars`, `instant_pillars`, `term_differences`, `onset_status`, `onset_reason`, `onset_fallback`, `source_resource`, `input_pointer`, `case_url`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 97**

- `id` = `FPX-049`
- `side` = `a`
- `instant` = `2021-11-07T05:30:00.000Z`
- `four_pillars` = `辛丑 戊戌 己未 乙丑`
- `instant_pillars` = `辛丑 己亥 己未 乙丑`
- `onset_status` = `UNAVAILABLE`
- `onset_reason` = `PILLAR_TERM_BOUNDARY_MISMATCH`

**列號 98**

- `id` = `FPX-049`
- `side` = `b`
- `instant` = `2021-11-07T06:30:00.000Z`
- `four_pillars` = `辛丑 戊戌 己未 乙丑`
- `instant_pillars` = `辛丑 己亥 己未 乙丑`
- `onset_status` = `UNAVAILABLE`
- `onset_reason` = `PILLAR_TERM_BOUNDARY_MISMATCH`

**判讀時要留意什麼** · 起運時間留白時，先查看 onset_reason 欄位，確認程式未提供結果的原因。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("inputs.parquet").resolve(strict=True)
digest = "aa9331a0b837d7773029d90d643a0d1127d09f1064abef068deaad05a5b1618c"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 336
fields = [
    "id",
    "side",
    "instant",
    "four_pillars",
    "instant_pillars",
    "onset_status",
    "onset_reason",
]
for i in [96, 97]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 正官格有幾次無法判定？

八字正官格規則有 12 次符合、320 次不符合，另有 4 次無法判定。

一條格局規則對所有輸入命盤的判定統計。

[rules](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#rules) · [開啟對應工具](https://prcrecluse.github.io/fatepal/zh-tw/patterns/) · [範例筆記本](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- 檔案 · `fatepal-rule-evidence/rules.parquet`
- 資料筆數 147 · 資料分割 `test` · 設定名稱 `rules`
- 查詢欄位 · `system + rule`
- 欄位名稱 · `system`, `rule`, `name`, `group`, `aliases`, `english`, `positive_sides`, `negative_sides`, `unresolved_sides`, `changed_pairs`, `observed_statuses`, `description`, `engine_source`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 1**

- `system` = `bazi`
- `rule` = `officer`
- `name` = `正官格`
- `positive_sides` = `12`
- `negative_sides` = `320`
- `unresolved_sides` = `4`

**判讀時要留意什麼** · 測試案例經過挑選，無法據此推估一般人符合正官格的比例。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("rules.parquet").resolve(strict=True)
digest = "7689c1d5421e56f4f5d689fec5b084784c34ed73463a9f876b568ee6547628fe"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 147
fields = [
    "system",
    "rule",
    "name",
    "positive_sides",
    "negative_sides",
    "unresolved_sides",
]
for i in [0]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 調整換日規則後，傷官格的判定也變了嗎？

FPX-001 的 A 盤符合傷官格規則，B 盤則不在適用條件內。

同一條規則在一組命盤中，對其中一張的判定。

[evaluations](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#evaluations) · [開啟對應工具](https://prcrecluse.github.io/fatepal/zh-tw/patterns/) · [範例筆記本](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- 檔案 · `fatepal-rule-evidence/evaluations.parquet`
- 資料筆數 49,392 · 資料分割 `test` · 設定名稱 `evaluations`
- 查詢欄位 · `id + side + system + rule`
- 欄位名稱 · `id`, `side`, `system`, `rule`, `name`, `status`, `outcome`, `basis`, `field_count`, `status_changed`, `other_status`, `is_witness`, `topic`, `date`, `time`, `offset`, `solar`, `midnight`, `instant`, `timing_warning`, `instance_count`, `has_closest`, `fields`, `scope`, `root_document`, `root_sha256`, `replay`, `result_json`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 8**

- `id` = `FPX-001`
- `side` = `a`
- `system` = `bazi`
- `rule` = `hurting`
- `name` = `傷官格`
- `status` = `match`
- `other_status` = `outside`
- `status_changed` = `true`

**列號 155**

- `id` = `FPX-001`
- `side` = `b`
- `system` = `bazi`
- `rule` = `hurting`
- `name` = `傷官格`
- `status` = `outside`
- `other_status` = `match`
- `status_changed` = `true`

**判讀時要留意什麼** · 同一次變動會在兩邊各留一筆紀錄。依命盤組別與規則統計時，只計一次。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("evaluations.parquet").resolve(strict=True)
digest = "cabf42d37f626b44c61e96b2289784667e69baded66d8939e88adb13b8c4727f"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 49392
fields = [
    "id",
    "side",
    "system",
    "rule",
    "name",
    "status",
    "other_status",
    "status_changed",
]
for i in [7, 154]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Chart Studies · 四柱反查、借星與分宮制

版本 `reports-v1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [欄位說明](https://github.com/PRCrecluse/fatepal/blob/reports-v1.0.0/huggingface/studies/FIELDS.md) · [原始碼](https://github.com/PRCrecluse/fatepal/tree/reports-v1.0.0/huggingface)

[下載 ZIP](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/SHA256SUMS)

SHA-256 · `fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b`

### 時間範圍只有 21 分鐘，為什麼兩次反查合計符合 41 次？

FPW-004.1 和 FPW-004.2 分別找到 20 和 21 個符合的鐘面分鐘，合計對應 42 個 UTC 時刻。

指定目標四柱與時間範圍的一次反查。

[pillar_reverse](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#pillar_reverse) · [開啟對應工具](https://prcrecluse.github.io/fatepal/zh-tw/reverse-bazi/) · [範例筆記本](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- 檔案 · `fatepal-chart-studies/pillar_reverse.parquet`
- 資料筆數 73 · 資料分割 `test` · 設定名稱 `pillar_reverse`
- 查詢欄位 · `id`
- 欄位名稱 · `id`, `source`, `window_id`, `query_json`, `status`, `error_code`, `cli_exit`, `target`, `solar`, `midnight`, `wall_minutes`, `gap_minutes`, `fold_minutes`, `instants`, `checked`, `unsupported`, `matching_minutes`, `matching_instants`, `probe_status`, `probe_candidates`, `segments`, `anomalies`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 16**

- `id` = `FPW-004.1`
- `target` = `辛丑 戊戌 己未 甲子`
- `wall_minutes` = `21`
- `instants` = `42`
- `matching_minutes` = `20`
- `matching_instants` = `20`

**列號 17**

- `id` = `FPW-004.2`
- `target` = `辛丑 戊戌 己未 乙丑`
- `wall_minutes` = `21`
- `instants` = `42`
- `matching_minutes` = `21`
- `matching_instants` = `22`

**判讀時要留意什麼** · 時鐘回撥前後，同一個鐘面分鐘可能分別符合兩組四柱。直接相加會重複計算。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("pillar_reverse.parquet").resolve(strict=True)
digest = "bc1046e44fb243e7b9679b88b6fba19206b9e3d5e23b0e2f37c45c83afca8ddd"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 73
fields = [
    "id",
    "target",
    "wall_minutes",
    "instants",
    "matching_minutes",
    "matching_instants",
]
for i in [15, 16]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 夫妻宮沒有主星，本宮也會有四化嗎？

FPX-002-B 和 FPX-020-B 的夫妻宮都借對宮主星，只有後者在本宮另有四化紀錄。

一個宮位及解讀時所借星曜的來源。

[ziwei_borrowing](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#ziwei_borrowing) · [開啟對應工具](https://prcrecluse.github.io/fatepal/zh-tw/palaces/) · [範例筆記本](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- 檔案 · `fatepal-chart-studies/ziwei_borrowing.parquet`
- 資料筆數 1,500 · 資料分割 `test` · 設定名稱 `ziwei_borrowing`
- 查詢欄位 · `chart_id + palace_index`
- 欄位名稱 · `chart_id`, `aliases`, `chart_sha256`, `palace_index`, `palace`, `native_name`, `stem`, `branch`, `is_life`, `is_body`, `empty`, `trines`, `opposite`, `major_stars`, `minor_stars`, `auxiliary_stars`, `local_change_refs`, `chapter`, `chapter_id`, `rule`, `mode`, `source_index`, `source_pointer`, `source_names`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 47**

- `chart_id` = `FPX-002-B`
- `palace_index` = `10`
- `palace` = `Partnership`
- `native_name` = `夫妻`
- `empty` = `true`
- `source_index` = `4`
- `source_names` = `["天同","太陰"]`
- `local_change_refs` = `[]`

**列號 472**

- `chart_id` = `FPX-020-B`
- `palace_index` = `3`
- `palace` = `Partnership`
- `native_name` = `夫妻`
- `empty` = `true`
- `source_index` = `9`
- `source_names` = `["廉貞","貪狼"]`
- `local_change_refs` = `["/palaces/3/minorStars/0/transformation"]`

**判讀時要留意什麼** · 請區分本宮四化和借星的來源，保留主星原本所在的宮位。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("ziwei_borrowing.parquet").resolve(strict=True)
digest = "4cd41e85b9869e7ef93d3b12046757aa7d7d6fc27ffb0cd1f7762018903bd02c"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1500
fields = [
    "chart_id",
    "palace_index",
    "palace",
    "native_name",
    "empty",
    "source_index",
    "source_names",
    "local_change_refs",
]
for i in [46, 471]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 土星在整宮制落入第 7 宮，為什麼換成等宮制卻在第 6 宮？

FPX-051-A 的土星依整宮制落在第 7 宮。改用等宮制時，土星還沒越過第 7 宮宮頭，仍在第 6 宮。

同一張星盤上，一個天體在兩種分宮制下的落宮紀錄。

[house_placements](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#house_placements) · [開啟對應工具](https://prcrecluse.github.io/fatepal/zh-tw/houses/) · [範例筆記本](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- 檔案 · `fatepal-chart-studies/house_placements.parquet`
- 資料筆數 2,880 · 資料分割 `test` · 設定名稱 `house_placements`
- 查詢欄位 · `chart_id + body`
- 欄位名稱 · `chart_id`, `aliases`, `utc`, `latitude`, `longitude`, `body`, `body_index`, `changed`, `asc_deg`, `body_deg`, `whole_house`, `equal_house`, `whole_margin_deg`, `equal_margin_deg`, `reference_asc_deg`, `reference_body_deg`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 527**

- `chart_id` = `FPX-051-A`
- `body` = `Saturn`
- `asc_deg` = `150.51489059931964`
- `body_deg` = `330.51340970589524`
- `whole_house` = `7`
- `equal_house` = `6`

**判讀時要留意什麼** · 判斷是否越過宮頭，請使用尚未四捨五入的黃經。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("house_placements.parquet").resolve(strict=True)
digest = "a4b5769ffb96b3f0afcf6a8ad3ab46f85729998de67feca11e35c3f906ad5d91"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 2880
fields = [
    "chart_id",
    "body",
    "asc_deg",
    "body_deg",
    "whole_house",
    "equal_house",
]
for i in [526]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Timing · 起運、流月與行運

版本 `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [欄位說明](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/huggingface/timing/FIELDS.md) · [原始碼](https://github.com/PRCrecluse/fatepal/tree/timing-data-v1.0.0/huggingface)

[下載 ZIP](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/SHA256SUMS)

SHA-256 · `f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684`

時間資料集統一以 2025 年 8 月 9 日 12:00（UTC+08:00）為準。只有逐秒表會調整出生時間的秒數。

### 只看年份會選錯大運嗎？

FPX-103-A 依年份查表已是第 2 步大運。對照實際交運時間，基準日仍在第 1 步大運。

一個出生時刻在共同基準日的行運紀錄。

[endpoints](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#endpoints) · [開啟對應工具](https://prcrecluse.github.io/fatepal/zh-tw/luck-cycle/) · [範例筆記本](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- 檔案 · `fatepal-timing/endpoints.parquet`
- 資料筆數 336 · 資料分割 `test` · 設定名稱 `endpoints`
- 查詢欄位 · `endpoint_id`
- 欄位名稱 · `endpoint_id`, `pair_id`, `side`, `topic`, `birth_date`, `birth_time`, `offset_min`, `zone`, `gender`, `longitude`, `latitude`, `solar`, `midnight`, `birth_utc`, `fold_occurrence`, `candidate_offsets_min`, `pillar_clock`, `pillars`, `seconds_calculated`, `distinct_onsets`, `runs`, `cycle_status`, `cycle_reason`, `first_onset`, `cycle_table`, `annual_pair`, `cycle_phase`, `cycle_index`, `active_cycle`, `year_cycle_index`, `year_label_matches`, `cycle_basis`, `branch_ids`, `ziwei_clock`, `placement_date`, `lunar_year`, `lunar_month`, `lunar_day`, `leap`, `hour_index`, `nominal_age`, `ziwei`, `natal`, `in_orb_count`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**[列號 205](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-103-A/cycle)**

- `endpoint_id` = `FPX-103-A`
- `first_onset` = `2015-09-05 16:22:00`
- `cycle_phase` = `ACTIVE`
- `year_cycle_index` = `2`
- `cycle_index` = `1`
- `active_cycle` = `甲申`

**判讀時要留意什麼** · 起始年份沒有標明交運的月、日與確切時間。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("endpoints.parquet").resolve(strict=True)
digest = "efda68c553ce91f5dd04630c42b915bb10d03c76a84acabbc3f3f44a06192624"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 336
fields = [
    "endpoint_id",
    "first_onset",
    "cycle_phase",
    "year_cycle_index",
    "cycle_index",
    "active_cycle",
]
for i in [204]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 晚一秒出生，起運時間怎麼提早了將近一小時？

FPX-002-A 從第 10 秒改成第 11 秒，換算出的起運時間從 20:08:10 提早到同一天的 19:08:11。

在出生的那一分鐘內，選定某一秒的試算結果。

[birth_seconds](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#birth_seconds) · [開啟對應工具](https://prcrecluse.github.io/fatepal/zh-tw/birth-seconds/) · [範例筆記本](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- 檔案 · `fatepal-timing/birth_seconds.parquet`
- 資料筆數 20,160 · 資料分割 `test` · 設定名稱 `birth_seconds`
- 查詢欄位 · `endpoint_id + second`
- 欄位名稱 · `endpoint_id`, `pair_id`, `side`, `second`, `run_index`, `local`, `utc`, `pillar_clock`, `pillars`, `status`, `reason`, `jie`, `jie_utc`, `interval_seconds`, `remainder_seconds`, `forward`, `years`, `months`, `days`, `hours`, `onset`, `first_cycle`, `engine_start_age`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**[列號 131](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-002-A/seconds/10)**

- `endpoint_id` = `FPX-002-A`
- `second` = `10`
- `interval_seconds` = `401670`
- `remainder_seconds` = `0`
- `onset` = `2001-09-15 20:08:10`

**[列號 132](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-002-A/seconds/11)**

- `endpoint_id` = `FPX-002-A`
- `second` = `11`
- `interval_seconds` = `401669`
- `remainder_seconds` = `29`
- `onset` = `2001-09-15 19:08:11`

**判讀時要留意什麼** · 這套換算法會捨去不足 30 秒的餘數。出生時間本身也晚了一秒。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("birth_seconds.parquet").resolve(strict=True)
digest = "949dc0d0489c5b0fbe1616c156cc2db89cba6170491e291ab225a4702e6ce3b1"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 20160
fields = [
    "endpoint_id",
    "second",
    "interval_seconds",
    "remainder_seconds",
    "onset",
]
for i in [130, 131]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 同一顆星在本命盤和流月盤的四化相同嗎？

FPX-002-A 的武曲在本命盤化權，在流月盤化科。

紫微斗數某個時間層的一筆四化紀錄。

[ziwei_layers](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#ziwei_layers) · [開啟對應工具](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-timing/) · [範例筆記本](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- 檔案 · `fatepal-timing/ziwei_layers.parquet`
- 資料筆數 6,720 · 資料分割 `test` · 設定名稱 `ziwei_layers`
- 查詢欄位 · `endpoint_id + layer + mark`
- 欄位名稱 · `endpoint_id`, `pair_id`, `side`, `target_date`, `nominal_age`, `layer`, `state`, `layer_pair`, `seat_index`, `seat_name`, `seat_branch`, `seat_ref`, `proof_json`, `mark`, `star`, `star_key`, `star_index`, `natal_palace`, `layer_palace`, `natal_mark`, `star_ref`, `natal_mark_ref`, `rule_ref`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**[列號 42](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-002-A/ziwei/natal/quan)**

- `endpoint_id` = `FPX-002-A`
- `layer` = `natal`
- `mark` = `權`
- `target_date` = `2025-08-09`
- `star` = `武曲`
- `natal_palace` = `命宮`
- `layer_palace` = `命宮`

**[列號 59](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-002-A/ziwei/monthly/ke)**

- `endpoint_id` = `FPX-002-A`
- `layer` = `monthly`
- `mark` = `科`
- `target_date` = `2025-08-09`
- `star` = `武曲`
- `natal_palace` = `命宮`
- `layer_palace` = `田宅`

**判讀時要留意什麼** · 比對宮位時，請同時記下星名與所屬的時間層。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("ziwei_layers.parquet").resolve(strict=True)
digest = "a85795aebdea695a8a7227d31d74f4d059a582fc2cc20266e1a5a0ce09e56180"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 6720
fields = [
    "endpoint_id",
    "layer",
    "mark",
    "target_date",
    "star",
    "natal_palace",
    "layer_palace",
]
for i in [41, 58]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 行運金星與本命土星的偏差在 6° 以內嗎？

FPX-082-B 的偏差略小於 6°，FPX-034-A 略大於 6°。兩者取到小數點後三位都會顯示為 6.000°。

一顆行運星與一個固定本命點的相位紀錄。

[transit_aspects](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#transit_aspects) · [開啟對應工具](https://prcrecluse.github.io/fatepal/zh-tw/transit-aspects/) · [範例筆記本](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- 檔案 · `fatepal-timing/transit_aspects.parquet`
- 資料筆數 40,320 · 資料分割 `test` · 設定名稱 `transit_aspects`
- 查詢欄位 · `endpoint_id + transit + natal`
- 欄位名稱 · `endpoint_id`, `pair_id`, `side`, `row_index`, `target_utc`, `transit`, `natal`, `aspect`, `angle_deg`, `transit_deg`, `natal_deg`, `separation_deg`, `signed_error_deg`, `deviation_deg`, `margin_deg`, `in_orb`, `nearest_tie`, `motion`, `speed_deg_day`, `orb_rate_deg_day`, `trend`, `phase`, `refs`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**[列號 19,590](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-082-B/transit/Venus/Saturn)**

- `endpoint_id` = `FPX-082-B`
- `transit` = `Venus`
- `natal` = `Saturn`
- `aspect` = `sextile`
- `deviation_deg` = `5.999993658385904`
- `in_orb` = `true`
- `phase` = `applying`

**[列號 7,944](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/#FPX-034-A/transit/Venus/Saturn)**

- `endpoint_id` = `FPX-034-A`
- `transit` = `Venus`
- `natal` = `Saturn`
- `aspect` = `sextile`
- `deviation_deg` = `6.000308333624105`
- `in_orb` = `false`
- `phase` = `null`

**判讀時要留意什麼** · 先用完整數值判斷偏差是否小於或等於上限，再依顯示精度四捨五入。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("transit_aspects.parquet").resolve(strict=True)
digest = "439fd5df15c9fc5b3d3b2734be22b47616302f8634f5e7ac4a25e4ff74b8a748"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 40320
fields = [
    "endpoint_id",
    "transit",
    "natal",
    "aspect",
    "deviation_deg",
    "in_orb",
    "phase",
]
for i in [19589, 7943]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Pillar Index · 四柱逐分索引

版本 `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [欄位說明](https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/FIELDS.md) · [原始碼](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0/huggingface)

[下載 ZIP](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/SHA256SUMS)

SHA-256 · `2491052e252f5969feaa967e8392eb84410fab93c05b075841f6093d49490467`

### 兩種計時方式各查到 123 分鐘，有幾分鐘重疊？

反查甲辰 丁卯 戊戌 庚申，按鐘錶時間和真太陽時各找到 123 分鐘。其中有 112 分鐘重疊，扣掉重複的部分後，共有 134 分鐘符合。

一段連續時間，四種設定各自排出的四柱都維持不變。

[intervals](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#intervals) · [開啟對應工具](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/#qingming) · [範例筆記本](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/FatePal-Clock-Overlap.ipynb)

- 檔案 · `fatepal-pillar-index/intervals.parquet`
- 資料筆數 1,866,256 · 資料分割 `test` · 設定名稱 `intervals`
- 查詢欄位 · `start`
- 欄位名稱 · `start`, `stop`, `minutes`, `solar_23`, `solar_00`, `civil_23`, `civil_00`

#### 比較兩種計時方式

1900–2099 年 · 東經 120° · UTC+08:00 · 23 點換日 · 不計日光節約時間

圖中一律顯示鐘錶時間，起訖的兩分鐘都算在內。

| 比較兩種計時方式 | 2024-04-04 | 2084-03-20 | 分鐘 |
| --- | --- | --- | ---: |
| 鐘錶時間 | 15:00–15:02 | 15:00–16:59 | 123 |
| 真太陽時 | 15:03–15:05 | 15:08–17:07 | 123 |
| 兩種都符合 | — | 15:08–16:59 | 112 |
| 至少一種符合 | 15:00–15:05 | 15:00–17:07 | 134 |
| 只符合一種 | 15:00–15:05 | 15:00–15:07 · 17:00–17:07 | 22 |

2024 年 4 月 4 日，兩個時段各有 3 分鐘，前後相接但沒有重疊。2084 年 3 月 20 日，兩種計時方式從 15:08 到 16:59 都符合，共 112 分鐘。

[比較兩種計時方式 · JSON](https://prcrecluse.github.io/fatepal/datasets/overlap.json)

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 1,159,606**

- `start` = `2024-04-04T15:00`
- `stop` = `2024-04-04T15:03`
- `minutes` = `3`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 己未`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 己未`

**列號 1,159,607**

- `start` = `2024-04-04T15:03`
- `stop` = `2024-04-04T15:06`
- `minutes` = `3`
- `civil_23` = `甲辰 戊辰 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 戊辰 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**列號 1,719,053**

- `start` = `2084-03-20T15:00`
- `stop` = `2084-03-20T15:08`
- `minutes` = `8`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 己未`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 己未`

**列號 1,719,054**

- `start` = `2084-03-20T15:08`
- `stop` = `2084-03-20T17:00`
- `minutes` = `112`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**列號 1,719,055**

- `start` = `2084-03-20T17:00`
- `stop` = `2084-03-20T17:08`
- `minutes` = `8`
- `civil_23` = `甲辰 丁卯 戊戌 辛酉`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 丁卯 戊戌 辛酉`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**判讀時要留意什麼** · 原表包含起點 start，不含終點 stop。2084 年 3 月 20 日 17:00，按鐘錶時間排出的時柱已經改變，按真太陽時則到 17:07 都還符合。

[兩種計時方式都查到 14 分鐘，怎麼連一分鐘都沒重疊？](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/#apart) · [檢核方式與資料](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/README.md)

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("intervals.parquet").resolve(strict=True)
digest = "2355fde83d117c7036f718edc829cb9b79eb5b4fd15719c90bb5595c017f48e2"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1866256
fields = [
    "start",
    "stop",
    "minutes",
    "civil_23",
    "solar_23",
    "civil_00",
    "solar_00",
]
for i in [1159605, 1159606, 1719052, 1719053, 1719054]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)

import pyarrow.compute as pc

table = ds.with_format("arrow")[:]
target = "甲辰 丁卯 戊戌 庚申"
civil = pc.equal(table["civil_23"], target)
solar = pc.equal(table["solar_23"], target)
either = pc.or_(civil, solar)
both = pc.and_(civil, solar)
assert pc.indices_nonzero(either).to_pylist() == [
    1159605, 1159606, 1719052, 1719053, 1719054
]
def minutes(mask):
    return pc.sum(pc.filter(table["minutes"], mask)).as_py()

counts = [
    minutes(civil), minutes(solar), minutes(both),
    minutes(either), minutes(pc.xor(civil, solar))
]
assert counts == [123, 123, 112, 134, 22]
print(counts)
```

## FatePal MCP Clock Settings for BaZi and Zi Wei · 排盤時間設定

版本 `1.1.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [欄位說明](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/CLOCKS.md) · [原始碼](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[下載 ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

請先解壓縮完整資料包。各資料集的資料夾都附有說明、授權資訊與檔案檢查碼。

### 八字與紫微用的是同一秒嗎？

FPX-001-A 採用 solar_23 時，八字用 23:42:36，紫微用 23:42:37，都在子時。將換日時間改成午夜，八字日柱也會改變。

一組固定輸入在四種時間設定之一的排盤結果。

[clock_settings](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#clock_settings) · [開啟對應工具](https://prcrecluse.github.io/fatepal-devkit/zh-tw/#FPX-001-A)

- 檔案 · `fatepal-mcp-clock-settings/settings.parquet`
- 資料筆數 1,236 · 資料分割 `test` · 設定名稱 `settings`
- 查詢欄位 · `input_id + profile`
- 欄位名稱 · `input_id`, `example`, `profile`, `date`, `time`, `offset`, `longitude`, `latitude`, `gender`, `utc`, `bazi_clock`, `ziwei_clock`, `ziwei_date`, `pillars`, `life`, `body`, `onset_status`, `ziwei_sha256`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 1**

- `input_id` = `da9caf5ac504`
- `profile` = `civil_00`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:55:00`
- `ziwei_clock` = `2024-02-29T23:55:00`
- `pillars` = `甲辰 丙寅 癸亥 甲子`
- `life` = `寅`
- `body` = `寅`

**列號 2**

- `input_id` = `da9caf5ac504`
- `profile` = `civil_23`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:55:00`
- `ziwei_clock` = `2024-02-29T23:55:00`
- `pillars` = `甲辰 丙寅 甲子 甲子`
- `life` = `寅`
- `body` = `寅`

**列號 3**

- `input_id` = `da9caf5ac504`
- `profile` = `solar_00`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:42:36`
- `ziwei_clock` = `2024-02-29T23:42:37`
- `pillars` = `甲辰 丙寅 癸亥 甲子`
- `life` = `寅`
- `body` = `寅`

**列號 4**

- `input_id` = `da9caf5ac504`
- `profile` = `solar_23`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:42:36`
- `ziwei_clock` = `2024-02-29T23:42:37`
- `pillars` = `甲辰 丙寅 甲子 甲子`
- `life` = `寅`
- `body` = `寅`

**判讀時要留意什麼** · 依時辰分組前請先核對完整時間。相同的時支可能看不出秒數的差異。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("settings.parquet").resolve(strict=True)
digest = "d23f8fe9595b74c810854cf134e432a93c27b8a5e1c268bf8c11794d958eb0b8"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1236
fields = [
    "input_id",
    "profile",
    "example",
    "bazi_clock",
    "ziwei_clock",
    "pillars",
    "life",
    "body",
]
for i in [0, 1, 2, 3]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 怎麼查對照範例中某一側的時間設定？

FPX-001-A 和 FPX-001-B 的輸入編號相同，A 採 civil_00，B 採 civil_23。連結設定表時，input_id 和 profile 兩個欄位都要符合。

從範例編號對應到輸入編號與時間設定的紀錄。

[clock_references](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#clock_references) · [開啟對應工具](https://prcrecluse.github.io/fatepal-devkit/zh-tw/#FPX-001-A)

- 檔案 · `fatepal-mcp-clock-settings/references.parquet`
- 資料筆數 371 · 資料分割 `test` · 設定名稱 `references`
- 查詢欄位 · `case`
- 欄位名稱 · `case`, `input_id`, `profile`, `zone`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 1**

- `case` = `FPX-001-A`
- `input_id` = `da9caf5ac504`
- `profile` = `civil_00`
- `zone` = `null`

**列號 2**

- `case` = `FPX-001-B`
- `input_id` = `da9caf5ac504`
- `profile` = `civil_23`
- `zone` = `null`

**判讀時要留意什麼** · zone 留白不代表採用 UTC。請查設定表中的 UTC 時差。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("references.parquet").resolve(strict=True)
digest = "fcd15f1b7a9b0ffbbe56650b8da0f867be9eba52bcae0ec0bb7fa45b19e2d8a2"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 371
fields = [
    "case",
    "input_id",
    "profile",
    "zone",
]
for i in [0, 1]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Repeated Birth Times for BaZi, Zi Wei and Western Astrology · 日光節約時間結束時的回撥

版本 `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [欄位說明](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/REPEATED.md) · [原始碼](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[下載 ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

請先解壓縮完整資料包。各資料集的資料夾都附有說明、授權資訊與檔案檢查碼。

### 時鐘往回調，同一時間會讓三張命盤都改變嗎？

FPX-049 的兩次 01:00 都依鐘錶時間排盤，四柱、命宮和身宮一致，上升星座卻變了。英文和中文解讀各有 13 章不同。

用同一組設定比對重複出現的同一分鐘。

[repeat_comparisons](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#repeat_comparisons) · [開啟對應工具](https://prcrecluse.github.io/fatepal/zh-tw/repeated-time/#repeat=FPX-049-0100-civil_00)

- 檔案 · `fatepal-repeated-birth-times/comparisons.parquet`
- 資料筆數 2,640 · 資料分割 `test` · 設定名稱 `comparisons`
- 查詢欄位 · `id + time + profile`
- 欄位名稱 · `id`, `time`, `profile`, `sample`, `pillars`, `life`, `body`, `rising`, `placement`, `angle`, `meridian`, `en_text`, `en_cited`, `en_evidence_only`, `en_chapters`, `zh_text`, `zh_cited`, `zh_evidence_only`, `zh_chapters`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `pillars` = `false`
- `life` = `false`
- `body` = `false`
- `rising` = `true`
- `zh_text` = `13`
- `en_text` = `13`

**列號 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `solar_00`
- `pillars` = `true`
- `life` = `true`
- `body` = `true`
- `rising` = `true`
- `zh_text` = `39`
- `en_text` = `37`

**判讀時要留意什麼** · 差異欄位的 false 代表兩側相同。統計解讀變化時要區分語言。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("comparisons.parquet").resolve(strict=True)
digest = "54bb6683d7a0605f989ef3baec4283191157718627a8a9ffa54cefe4b42a7f05"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 2640
fields = [
    "id",
    "time",
    "profile",
    "pillars",
    "life",
    "body",
    "rising",
    "zh_text",
    "en_text",
]
for i in [0, 1]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 時鐘往回調時，哪些分鐘會出現兩次？

紐約在 2021 年 11 月 7 日重複了 01:00 到 01:59。奧克蘭在 2024 年 4 月 7 日重複了 02:00 到 02:59。兩段各有 60 個分鐘刻度。

一個時區在指定日期重複出現的時段。

[repeat_windows](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#repeat_windows) · [開啟對應工具](https://prcrecluse.github.io/fatepal/zh-tw/repeated-time/#repeat=FPX-049-0100-civil_00) · [FPX-072 · 02:53](https://prcrecluse.github.io/fatepal/zh-tw/repeated-time/#repeat=FPX-072-0253-solar_00)

- 檔案 · `fatepal-repeated-birth-times/windows.parquet`
- 資料筆數 24 · 資料分割 `test` · 設定名稱 `windows`
- 查詢欄位 · `id`
- 欄位名稱 · `id`, `zone`, `date`, `latitude`, `longitude`, `gender`, `sample`, `first`, `last`, `minutes`, `earlier_offset`, `later_offset`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 1**

- `id` = `FPX-049`
- `zone` = `America/New_York`
- `date` = `2021-11-07`
- `first` = `01:00`
- `last` = `01:59`
- `minutes` = `60`
- `earlier_offset` = `-4`
- `later_offset` = `-5`

**列號 24**

- `id` = `FPX-072`
- `zone` = `Pacific/Auckland`
- `date` = `2024-04-07`
- `first` = `02:00`
- `last` = `02:59`
- `minutes` = `60`
- `earlier_offset` = `13`
- `later_offset` = `12`

**判讀時要留意什麼** · 第一分鐘和最後一分鐘都算在內。請使用當天當地的歷史時差。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("windows.parquet").resolve(strict=True)
digest = "6ce67fb5ad6cd2d3975ca445c06c328defc5ad8d2df44a6e19898bd08f8ad8f9"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 24
fields = [
    "id",
    "zone",
    "date",
    "first",
    "last",
    "minutes",
    "earlier_offset",
    "later_offset",
]
for i in [0, 23]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 排盤用的是第一次還是第二次 01:00？

FPX-049 第一次 01:00 對應 05:00 UTC，上升獅子座。第二次對應 06:00 UTC，上升處女座。兩次時柱都是乙丑。

同一鐘點的一次讀數、時間設定與排盤結果。

[repeat_readings](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#repeat_readings) · [開啟對應工具](https://prcrecluse.github.io/fatepal/zh-tw/repeated-time/#repeat=FPX-049-0100-civil_00)

- 檔案 · `fatepal-repeated-birth-times/readings.parquet`
- 資料筆數 5,280 · 資料分割 `test` · 設定名稱 `readings`
- 查詢欄位 · `id + time + profile + side`
- 欄位名稱 · `id`, `time`, `profile`, `side`, `zone`, `date`, `offset`, `utc`, `bazi_clock`, `ziwei_clock`, `placement_date`, `pillars`, `life`, `body`, `ascendant`, `rising`, `midheaven`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `side` = `A`
- `offset` = `-4`
- `utc` = `2021-11-07T05:00:00Z`
- `rising` = `Leo`
- `pillars` = `辛丑 戊戌 己未 乙丑`

**列號 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `side` = `B`
- `offset` = `-5`
- `utc` = `2021-11-07T06:00:00Z`
- `rising` = `Virgo`
- `pillars` = `辛丑 戊戌 己未 乙丑`

**判讀時要留意什麼** · 以 A、B 區分兩次讀數，並保留 UTC 時差。單看當地時間會找到兩筆紀錄。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("readings.parquet").resolve(strict=True)
digest = "0e1cd3dfe5f72475f271b6a03d5c45e2cf1d6ef643e2b34a5d51d1f652100467"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 5280
fields = [
    "id",
    "time",
    "profile",
    "side",
    "offset",
    "utc",
    "rising",
    "pillars",
]
for i in [0, 1]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 鐘錶時間相同，上升星座為什麼不同？

FPX-049 的兩次 01:00，上升點黃經約為 146.54° 和 158.35°，分別位於 150° 星座分界線的兩側。

針對其中一次讀數獨立計算的參考值。

[repeat_reference](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#repeat_reference) · [開啟對應工具](https://prcrecluse.github.io/fatepal/zh-tw/repeated-time/#repeat=FPX-049-0100-civil_00)

- 檔案 · `fatepal-repeated-birth-times/reference.parquet`
- 資料筆數 2,640 · 資料分割 `test` · 設定名稱 `reference`
- 查詢欄位 · `id + time + side`
- 欄位名稱 · `id`, `time`, `side`, `date`, `zone`, `offset`, `utc`, `solar_clock`, `sun_deg`, `asc_deg`, `mc_deg`, `rising`, `civil_pillars`, `solar_pillars`, `civil_date`, `solar_date`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `side` = `A`
- `utc` = `2021-11-07T05:00:00Z`
- `solar_clock` = `2021-11-07T00:20:18.497`
- `asc_deg` = `146.5379791`
- `rising` = `Leo`

**列號 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `side` = `B`
- `utc` = `2021-11-07T06:00:00Z`
- `solar_clock` = `2021-11-07T01:20:18.352`
- `asc_deg` = `158.3503945`
- `rising` = `Virgo`

**判讀時要留意什麼** · 請先核對兩個 UTC 時刻，再比較四捨五入後的角度。參考值與原始命盤分開計算。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("reference.parquet").resolve(strict=True)
digest = "ba78bea97854b3b94cadf69f8599db39f4478542060f5877f02d440727bec825"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 2640
fields = [
    "id",
    "time",
    "side",
    "utc",
    "solar_clock",
    "asc_deg",
    "rising",
]
for i in [0, 1]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Zi Wei Dou Shu Palaces and Star Placements · 紫微宮位與星曜

版本 `1.1.0` · [MIT](https://opensource.org/license/mit) · [欄位說明](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/PALACES.md) · [原始碼](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[下載 ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

請先解壓縮完整資料包。各資料集的資料夾都附有說明、授權資訊與檔案檢查碼。

### 已知安星月份和時支，怎麼查文昌的位置？

正月丑時文昌在酉，七月未時文昌在卯。兩組的財帛宮都在酉。

144 種安星組合中的一組月份與時辰。

[placements](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#placements) · [開啟對應工具](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-tw/#ZW-01-01) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-tw/#ZW-07-07)

- 檔案 · `fatepal-ziwei-palaces/placements.parquet`
- 資料筆數 144 · 資料分割 `test` · 設定名稱 `placements`
- 查詢欄位 · `id`
- 欄位名稱 · `id`, `month`, `hour`, `life`, `siblings`, `spouse`, `children`, `wealth`, `health`, `travel`, `friends`, `career`, `home`, `fortune`, `parents`, `body`, `zuofu`, `youbi`, `wenchang`, `wenqu`, `dikong`, `dijie`, `bodyIn`, `zuofuIn`, `youbiIn`, `wenchangIn`, `wenquIn`, `dikongIn`, `dijieIn`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 2**

- `id` = `ZW-01-01`
- `month` = `1`
- `hour` = `丑`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `wealth` = `酉`

**列號 80**

- `id` = `ZW-07-07`
- `month` = `7`
- `hour` = `未`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `卯`
- `wealth` = `酉`

**判讀時要留意什麼** · 請依原始命盤的農曆規則確認安星月份。只有國曆月份仍無法查表。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("placements.parquet").resolve(strict=True)
digest = "7625496e74de7d28b00a204f757407dd494a7718ced28af629c0b3e9dba65ca1"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 144
fields = [
    "id",
    "month",
    "hour",
    "life",
    "body",
    "wenchang",
    "wealth",
]
for i in [1, 79]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 只看命宮和身宮，能確定時辰嗎？

命宮在丑、身宮在卯，會找到兩種組合。把身宮改成辰，這套規則下就找不到符合的組合。

依序列出的命宮與身宮地支。

[life_body](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#life_body) · [開啟對應工具](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-tw/#pair) · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-tw/#ZW-01-01) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-tw/#ZW-07-07)

- 檔案 · `fatepal-ziwei-palaces/life_body.parquet`
- 資料筆數 144 · 資料分割 `test` · 設定名稱 `life_body`
- 查詢欄位 · `life + body`
- 欄位名稱 · `life`, `body`, `count`, `first`, `second`, `firstWenchang`, `secondWenchang`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 16**

- `life` = `丑`
- `body` = `卯`
- `count` = `2`
- `first` = `ZW-01-01`
- `second` = `ZW-07-07`
- `firstWenchang` = `酉`
- `secondWenchang` = `卯`

**列號 17**

- `life` = `丑`
- `body` = `辰`
- `count` = `0`
- `first` = `null`
- `second` = `null`
- `firstWenchang` = `null`
- `secondWenchang` = `null`

**判讀時要留意什麼** · 數量為零表示線索彼此衝突。候選欄位留白仍是有意義的比對結果。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("life_body.parquet").resolve(strict=True)
digest = "fdb2e49fb1bbd6cf98b3b0741df87fa87dcb5ea51a44324ee9d472ce72e44311"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 144
fields = [
    "life",
    "body",
    "count",
    "first",
    "second",
    "firstWenchang",
    "secondWenchang",
]
for i in [15, 16]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 加上文昌的位置，哪一組會留下？

命宮在丑、身宮在卯，文昌在酉時留下 ZW-01-01，在卯時留下 ZW-07-07。若文昌在未，兩組都要排除。

命宮、身宮與文昌各自所在的地支。

[triplets](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#triplets) · [開啟對應工具](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-tw/#resolved) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-tw/#ZW-07-07)

- 檔案 · `fatepal-ziwei-palaces/triplets.parquet`
- 資料筆數 1,728 · 資料分割 `test` · 設定名稱 `triplets`
- 查詢欄位 · `life + body + wenchang`
- 欄位名稱 · `life`, `body`, `wenchang`, `status`, `id`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 190**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `status` = `unique`
- `id` = `ZW-01-01`

**列號 184**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `卯`
- `status` = `unique`
- `id` = `ZW-07-07`

**列號 188**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `未`
- `status` = `wenchang-conflict`
- `id` = `null`

**判讀時要留意什麼** · 文昌是星曜。記錄線索時，請分清楚它所在的地支與宮名。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("triplets.parquet").resolve(strict=True)
digest = "dad19707b92e4fc224fd93081d24211add9b16448d0509feb2f63f10700743f3"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1728
fields = [
    "life",
    "body",
    "wenchang",
    "status",
    "id",
]
for i in [189, 183, 187]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 哪兩個欄位能區分全部 144 種安星組合？

命宮和兄弟宮只有 12 種排列，每種留下 12 個候選。命宮和左輔則有 144 種排列，每種只留一個。

兩項可見線索，以及每種觀察結果仍符合幾組資料。

[observation_pairs](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#observation_pairs) · [開啟對應工具](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-tw/#pair)

- 檔案 · `fatepal-ziwei-palaces/observation_pairs.parquet`
- 資料筆數 325 · 資料分割 `test` · 設定名稱 `observation_pairs`
- 查詢欄位 · `a + b`
- 欄位名稱 · `a`, `b`, `patterns`, `remaining`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 1**

- `a` = `life`
- `b` = `siblings`
- `patterns` = `12`
- `remaining` = `12`

**列號 13**

- `a` = `life`
- `b` = `zuofu`
- `patterns` = `144`
- `remaining` = `1`

**判讀時要留意什麼** · 排列數表示這套規則區分組合的能力，無法用來推算實際出現的頻率。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("observation_pairs.parquet").resolve(strict=True)
digest = "7dce08e0846f2bbd7632047fe37ab8be7c753af372f804245a2de7818381fb7b"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 325
fields = [
    "a",
    "b",
    "patterns",
    "remaining",
]
for i in [0, 12]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 什麼情況下三條線索缺一不可？

取 body、bodyIn、youbiIn，任選兩項會分別留下 2、3 或 4 種組合。三項一起用就只剩一種。

能區分所有組合、拿掉任何一項就無法完整區分的三個欄位。

[minimal_triples](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#minimal_triples) · [開啟對應工具](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-tw/#triple)

- 檔案 · `fatepal-ziwei-palaces/minimal_triples.parquet`
- 資料筆數 5 · 資料分割 `test` · 設定名稱 `minimal_triples`
- 查詢欄位 · `a + b + c`
- 欄位名稱 · `a`, `b`, `c`, `ab`, `ac`, `bc`, `abc`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 1**

- `a` = `body`
- `b` = `bodyIn`
- `c` = `youbiIn`
- `ab` = `2`
- `ac` = `3`
- `bc` = `4`
- `abc` = `1`

**判讀時要留意什麼** · body 記錄身宮的地支，bodyIn 與 youbiIn 分別記錄身宮和右弼所在的宮名。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("minimal_triples.parquet").resolve(strict=True)
digest = "b6d0aa3f4ef471e9820c4c29aa663b343f46d041c6f14db230d44d8079ca5786"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 5
fields = [
    "a",
    "b",
    "c",
    "ab",
    "ac",
    "bc",
    "abc",
]
for i in [0]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 時支一樣，安星月份還會變嗎？

FPX-009 兩側都是子時。紫微排盤採用的日期從 2007 年 9 月 10 日改為 11 日，安星月份從七月變成八月。

一筆帶有日期的範例與對應的安星組合。

[palace_reference](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#palace_reference) · [開啟對應工具](https://prcrecluse.github.io/fatepal-mcp/zh-tw/#FPX-009-A)

- 檔案 · `fatepal-ziwei-palaces/reference.parquet`
- 資料筆數 768 · 資料分割 `test` · 設定名稱 `reference`
- 查詢欄位 · `sample`
- 欄位名稱 · `sample`, `id`, `placementDate`, `hourIndex`, `rolledDate`, `lunarMonth`, `lunarDay`, `isLeap`, `leapRule`, `month`, `hour`, `life`, `body`, `wenchang`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 449**

- `sample` = `FPX-009-A`
- `id` = `ZW-07-00`
- `placementDate` = `2007-09-10`
- `month` = `7`
- `hour` = `子`
- `life` = `申`
- `body` = `申`
- `wenchang` = `戌`

**列號 450**

- `sample` = `FPX-009-B`
- `id` = `ZW-08-00`
- `placementDate` = `2007-09-11`
- `month` = `8`
- `hour` = `子`
- `life` = `酉`
- `body` = `酉`
- `wenchang` = `戌`

**判讀時要留意什麼** · 換算農曆前請先確認換日時間。這個範例的鐘錶時間並未改變。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("reference.parquet").resolve(strict=True)
digest = "bda7163e93a067f6c8dd9b7e73ede7d3ded6e2fcf3edb0d89e081d19d7a1207c"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 768
fields = [
    "sample",
    "id",
    "placementDate",
    "month",
    "hour",
    "life",
    "body",
    "wenchang",
]
for i in [448, 449]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 改變月份或時辰，哪一種會讓文昌移位？

FPX-009 改了月份，命宮和身宮移位，文昌不動。FPX-025 改了時辰，三者都移位。

一對原始範例的兩組安星編號與位置變化。

[palace_charts](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#palace_charts) · [開啟對應工具](https://prcrecluse.github.io/fatepal-mcp/zh-tw/#FPX-009-A) · [FPX-025-A](https://prcrecluse.github.io/fatepal-mcp/zh-tw/#FPX-025-A)

- 檔案 · `fatepal-ziwei-palaces/chart_pairs.parquet`
- 資料筆數 168 · 資料分割 `test` · 設定名稱 `chart_pairs`
- 查詢欄位 · `case`
- 欄位名稱 · `case`, `a_ref`, `b_ref`, `a_id`, `b_id`, `change`, `life_changed`, `body_changed`, `wenchang_changed`

下表僅列出部分欄位。列號依壓縮檔內的 Parquet 檔案順序，從 1 開始。

**列號 9**

- `case` = `FPX-009`
- `a_ref` = `449`
- `b_ref` = `450`
- `a_id` = `ZW-07-00`
- `b_id` = `ZW-08-00`
- `change` = `month`
- `life_changed` = `true`
- `body_changed` = `true`
- `wenchang_changed` = `false`

**列號 25**

- `case` = `FPX-025`
- `a_ref` = `481`
- `b_ref` = `482`
- `a_id` = `ZW-01-01`
- `b_id` = `ZW-01-00`
- `change` = `hour`
- `life_changed` = `true`
- `body_changed` = `true`
- `wenchang_changed` = `true`

**判讀時要留意什麼** · a_ref 和 b_ref 是從 1 開始編號的參考表列號。用 Python 讀取前請先減 1。

#### 重現範例結果

先安裝 Python 的 datasets 套件，將 ZIP 解壓縮後，切換到所選 Parquet 檔案的資料夾，再執行以下程式碼。讀取本機檔案時，列索引從 0 開始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("chart_pairs.parquet").resolve(strict=True)
digest = "c8687f728f10500dc71b8dbed4d7f4ffa3945d912174e3983ca98be3a20376c7"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 168
fields = [
    "case",
    "a_ref",
    "b_ref",
    "a_id",
    "b_id",
    "change",
    "life_changed",
    "body_changed",
    "wenchang_changed",
]
for i in [8, 24]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## 如何串接多張表

格局判定資料的 side 欄位使用小寫字母。串接起運等時間資料時，請先轉為大寫。串接命盤研究資料前，請逐項展開 aliases。出生時間範圍另有一套編號。

## 資料來源與使用方式

執行指令碼前，請先用 SHA256SUMS 核對壓縮檔，並詳閱第三方素材的使用說明。

引用時請註明資料集名稱、版本、設定名稱、紀錄編號及原始出處。涉及時間的計算，請一併註明時區與排盤設定。

[NOTICE.md](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/NOTICE.md) · [命盤實驗室](https://prcrecluse.github.io/fatepal/) · [原始碼](https://github.com/PRCrecluse/fatepal)
