# 想比對命盤差異，該用哪份資料？ · FatePal

用八字、紫微斗數和西洋占星的七份開放資料集核對計算結果。先看原始紀錄，再決定要下載哪一份。

先選想釐清的問題，對照原始紀錄，再用 Python 和 Hugging Face Datasets 重現結果。範例全都採用模擬資料。

[資料集指南](https://prcrecluse.github.io/fatepal/zh-tw/datasets/) · [原始碼](https://github.com/PRCrecluse/fatepal) · [下載完整表格索引](https://prcrecluse.github.io/fatepal/datasets/catalog.json) · [舊版六份資料集](https://github.com/PRCrecluse/fatepal/raw/timing-data-v1.0.0/web/datasets/catalog.json)

[English](https://prcrecluse.github.io/fatepal/datasets/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/datasets/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/datasets/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/datasets/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/datasets/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/datasets/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/datasets/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/datasets/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/datasets/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/datasets/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/datasets/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/datasets/index.md)

7 份資料集 · 15 張測試表 · 1,990,194 筆資料

[交叉比對六套資料集，93 筆時柱提示為何只對應 61 個時間點？](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/)

同一張命盤可能出現在好幾張表。總筆數包含這些重複引用，無法當作獨立命盤數，也不能用來判斷預測準不準。

[如何從命盤查回十張原始資料表？](https://prcrecluse.github.io/fatepal/zh-tw/case-rows/) · FPX-025-B

FatePal Pillar Index · [八字反查出生日期與時段，1900 至 2099 年四柱對照 · 東經 120° · UTC+08:00 · 不採日光節約時間](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/) · [核對原表的 5 筆資料](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#intervals)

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

## FatePal Chart Pairs · 命盤比對

版本 `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [欄位說明](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-chart-pairs.md.in) · [原始碼](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[下載 ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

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

## 如何串接多張表

格局判定資料的 side 欄位使用小寫字母。串接起運等時間資料時，請先轉為大寫。串接命盤研究資料前，請逐項展開 aliases。出生時間範圍另有一套編號。

## 資料來源與使用方式

執行指令碼前，請先用 SHA256SUMS 核對壓縮檔，並詳閱第三方素材的使用說明。

引用時請註明資料集名稱、版本、設定名稱、紀錄編號及原始出處。涉及時間的計算，請一併註明時區與排盤設定。

[NOTICE.md](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/NOTICE.md) · [命盤實驗室](https://prcrecluse.github.io/fatepal/) · [原始碼](https://github.com/PRCrecluse/fatepal)
