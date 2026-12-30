# FatePal のどのデータセットを使えばいい？

四柱推命・紫微斗数・西洋占星術の公開データセット七つを比較できます。表全体をダウンロードする前に、必要な行の内容を確かめられます。

調べたい計算を選んで、根拠となる行を見てみましょう。Python や Hugging Face Datasets で同じ結果を再現できます。例にはすべて架空のデータを使っています。

[データセット案内](https://prcrecluse.github.io/fatepal/ja/datasets/) · [ソースコード](https://github.com/PRCrecluse/fatepal) · [全表の参照情報をダウンロード](https://prcrecluse.github.io/fatepal/datasets/catalog.json) · [旧版の6データセット](https://github.com/PRCrecluse/fatepal/raw/timing-data-v1.0.0/web/datasets/catalog.json)

[English](https://prcrecluse.github.io/fatepal/datasets/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/datasets/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/datasets/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/datasets/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/datasets/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/datasets/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/datasets/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/datasets/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/datasets/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/datasets/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/datasets/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/datasets/index.md)

7 データセット数 · 15 test に含まれる表の数 · 1,990,194 全表の合計行数

同じ命式やチャートを複数の表で使っています。合計行数には重複分も含まれます。ソフトウェアの検証用データなので、占いの予測精度は判断できません。

[一つの命盤から元の 10 表を調べるには？](https://prcrecluse.github.io/fatepal/ja/case-rows/) · FPX-025-B

FatePal Pillar Index · [四柱推命の生年月日を逆引き、1900〜2099年 · 東経120度 · UTC+08:00 · 夏時間なし](https://prcrecluse.github.io/fatepal/ja/pillar-index/) · [元の表で5行を確認](https://prcrecluse.github.io/fatepal/ja/datasets/#intervals)

## 質問から探す

- [日付の切り替えを23:00にすると、何が変わる？](https://prcrecluse.github.io/fatepal/ja/datasets/#pairs) · `pairs`
- [四柱のうち三柱だけ入力しても読み込める？](https://prcrecluse.github.io/fatepal/ja/datasets/#checks) · `checks`
- [現地時刻で指定した範囲に、分単位の観測記録は何件ある？](https://prcrecluse.github.io/fatepal/ja/datasets/#windows) · `windows`
- [ニューヨークで二度ある01:30のうち、この行はどちら？](https://prcrecluse.github.io/fatepal/ja/datasets/#observations) · `observations`
- [命式が出ていても大運の開始日時が分からないのはなぜ？](https://prcrecluse.github.io/fatepal/ja/datasets/#inputs) · `inputs`
- [正官格の判定が保留になったのは何件？](https://prcrecluse.github.io/fatepal/ja/datasets/#rules) · `rules`
- [日付の切り替えを変えると、格局の判定も変わる？](https://prcrecluse.github.io/fatepal/ja/datasets/#evaluations) · `evaluations`
- [21分の範囲で二通りの四柱を逆引きすると、なぜ合計41件も一致する？](https://prcrecluse.github.io/fatepal/ja/datasets/#pillar_reverse) · `pillar_reverse`
- [主星のない宮にも、四化を持つ星はある？](https://prcrecluse.github.io/fatepal/ja/datasets/#ziwei_borrowing) · `ziwei_borrowing`
- [方式によって土星が第7ハウスに入ったり第6ハウスに入ったりするのはなぜ？](https://prcrecluse.github.io/fatepal/ja/datasets/#house_placements) · `house_placements`
- [年だけで調べると、大運を取り違えることがある？](https://prcrecluse.github.io/fatepal/ja/datasets/#endpoints) · `endpoints`
- [出生が一秒遅いと、計算上の大運の開始が一時間近く早まる？](https://prcrecluse.github.io/fatepal/ja/datasets/#birth_seconds) · `birth_seconds`
- [同じ星なら、命盤と流月盤で四化も同じ？](https://prcrecluse.github.io/fatepal/ja/datasets/#ziwei_layers) · `ziwei_layers`
- [金星はオーブ6°の範囲に入る？](https://prcrecluse.github.io/fatepal/ja/datasets/#transit_aspects) · `transit_aspects`
- [どちらの時刻で調べても123分。重なるのは何分？](https://prcrecluse.github.io/fatepal/ja/datasets/#intervals) · `intervals`

## FatePal Chart Pairs · 設定を変えたペアの比較

バージョン `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [各項目の説明を読む](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-chart-pairs.md.in) · [ソースコード](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[ZIP をダウンロード](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669`

### 日付の切り替えを23:00にすると、何が変わる？

FPX-001 は出生時刻を23:55に固定しています。日付の切り替えを変えると、日柱と、紫微斗数で星を配置する基準日が変わります。

設定を一つだけ変えた一組の比較です。

[pairs](https://prcrecluse.github.io/fatepal/ja/datasets/#pairs) · [対応するプログラムを開く (EN)](https://prcrecluse.github.io/fatepal/compare/)

- ファイル · `fatepal-chart-pairs/test.parquet`
- 行数 168 · 分割名 `test` · 構成名 `default`
- 検索に使う項目 · `id`
- 列名 · `id`, `topic`, `a`, `b`, `zone`, `guide`, `version`, `changedInputs`, `left`, `right`, `changed`, `stable`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 1**

- `id` = `FPX-001`
- `a.time` = `23:55`
- `changedInputs` = `["midnight"]`
- `left.day` = `癸亥`
- `right.day` = `甲子`
- `left.ziweiDate` = `2024-02-29`
- `right.ziweiDate` = `2024-03-01`

**確認のポイント** · 時刻の影響と判断する前に、両方の入力と計算結果を見比べてください。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

## FatePal Four Pillars Checks · 四柱の入力チェック

バージョン `1.0.0` · [MIT](https://opensource.org/license/mit) · [各項目の説明を読む](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-four-pillars-checks.md.in) · [ソースコード](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[ZIP をダウンロード](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669`

### 四柱のうち三柱だけ入力しても読み込める？

FP-013 にあるのは三柱だけです。形式のチェックでエラーになり、月柱や時柱のチェックに進みません。

入力した文字列とその検証結果です。

[checks](https://prcrecluse.github.io/fatepal/ja/datasets/#checks) · [対応するプログラムを開く (EN)](https://prcrecluse.github.io/fatepal/data/four-pillars/)

- ファイル · `fatepal-four-pillars-checks/test.parquet`
- 行数 48 · 分割名 `test` · 構成名 `default`
- 検索に使う項目 · `id`
- 列名 · `id`, `synthetic`, `category`, `title`, `input`, `pillars`, `ok`, `exit_code`, `failed`, `skipped`, `expected_month`, `expected_hour`, `note`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 13**

- `id` = `FP-013`
- `input` = `壬午 庚戌 壬申`
- `ok` = `false`
- `failed` = `["format"]`
- `skipped` = `[]`
- `expected_month` = `null`
- `expected_hour` = `null`

**確認のポイント** · 実行されなかったチェックと、実行してエラーになったチェックを区別してください。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

## FatePal Birth Time Windows · 出生時刻の範囲

バージョン `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [各項目の説明を読む](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/windows/fields.md.in) · [ソースコード](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[ZIP をダウンロード](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Birth-Time-Windows.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `a21f4aa55ce0dd7abe89c5ea7ec9344f22c7caf67e0c8c26bc57079867aed2ab`

### 現地時刻で指定した範囲に、分単位の観測記録は何件ある？

FPW-003 では、ニューヨークの時計が示す時刻は分単位で21通りです。時計を戻すため、どの時刻も二度ずつ現れ、観測記録は42行になります。

現地時刻で指定した範囲と、その計算設定・集計結果です。

[windows](https://prcrecluse.github.io/fatepal/ja/datasets/#windows) · [対応するプログラムを開く (EN)](https://prcrecluse.github.io/fatepal/birth-time/)

- ファイル · `fatepal-birth-time-windows/windows.parquet`
- 行数 17 · 分割名 `test` · 構成名 `windows`
- 検索に使う項目 · `id`
- 列名 · `id`, `version`, `input`, `clock`, `stats`, `segments`, `chapters`, `values`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 3**

- `id` = `FPW-003`
- `input.date` = `2021-11-07`
- `input.zone` = `America/New_York`
- `input.from` = `01:20`
- `input.to` = `01:40`
- `clock.wallMinutes` = `21`
- `stats.observations` = `42`

**確認のポイント** · 時計に表示される分単位の時刻と、UTC で区別できる瞬間は別々に数えます。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

### ニューヨークで二度ある01:30のうち、この行はどちら？

FPW-003 では、最初の01:30が UTC の05:30、二度目が UTC の06:30に当たります。

分単位で記録した現地時刻と、そのときの UTC との時差です。同じ時刻が二度現れた場合は別の行に分かれます。

[observations](https://prcrecluse.github.io/fatepal/ja/datasets/#observations) · [対応するプログラムを開く (EN)](https://prcrecluse.github.io/fatepal/birth-time/)

- ファイル · `fatepal-birth-time-windows/observations.parquet`
- 行数 1,841 · 分割名 `test` · 構成名 `observations`
- 検索に使う項目 · `case + row`
- 列名 · `case`, `row`, `local`, `offset`, `utc`, `occurrence`, `candidates`, `year`, `month`, `day`, `hour`, `ziweiDate`, `lifeBranch`, `lifeStars`, `bodyBranch`, `ascendantSign`, `mcSign`, `sunSign`, `moonSign`, `ascendant`, `midheaven`, `sun`, `moon`, `baziClock`, `ziweiClock`, `clockDeltaSeconds`, `daySplit`, `hourSplit`, `termDifferences`, `instantYear`, `instantMonth`, `onsetStatus`, `onsetReason`, `cycleStart`, `cycleDirection`, `firstCycle`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 73**

- `case` = `FPW-003`
- `row` = `10`
- `local` = `2021-11-07T01:30`
- `offset` = `-04:00`
- `utc` = `2021-11-07T05:30:00Z`
- `occurrence` = `1`
- `candidates` = `2`

**行番号 94**

- `case` = `FPW-003`
- `row` = `31`
- `local` = `2021-11-07T01:30`
- `offset` = `-05:00`
- `utc` = `2021-11-07T06:30:00Z`
- `occurrence` = `2`
- `candidates` = `2`

**確認のポイント** · 現地時刻で行をまとめるときは、UTC との時差と、その時刻が何度目に現れたかを残してください。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

## FatePal Rule Evidence · 格局の判定条件と根拠

バージョン `v1.5.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [各項目の説明を読む](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/rule-evidence/FIELDS.md) · [ソースコード](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[ZIP をダウンロード](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640`

### 命式が出ていても大運の開始日時が分からないのはなぜ？

FPX-049 では、命式の作成に使う時刻で求めた月柱は戊戌です。実際の瞬間は節入りの後なので己亥になります。計算エンジンは大運の開始日時を返しません。

比較する一組のうち片方の入力と、二つの計算用時刻です。

[inputs](https://prcrecluse.github.io/fatepal/ja/datasets/#inputs) · [対応するプログラムを開く (EN)](https://prcrecluse.github.io/fatepal/compare/) · [ノートブック](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- ファイル · `fatepal-rule-evidence/inputs.parquet`
- 行数 336 · 分割名 `test` · 構成名 `inputs`
- 検索に使う項目 · `id + side`
- 列名 · `id`, `side`, `topic`, `changed_input`, `date`, `time`, `gender`, `longitude`, `latitude`, `offset`, `zone`, `fold`, `solar`, `midnight`, `instant`, `bazi_clock`, `ziwei_clock`, `ziwei_date`, `clock_delta_seconds`, `four_pillars`, `instant_pillars`, `term_differences`, `onset_status`, `onset_reason`, `onset_fallback`, `source_resource`, `input_pointer`, `case_url`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 97**

- `id` = `FPX-049`
- `side` = `a`
- `instant` = `2021-11-07T05:30:00.000Z`
- `four_pillars` = `辛丑 戊戌 己未 乙丑`
- `instant_pillars` = `辛丑 己亥 己未 乙丑`
- `onset_status` = `UNAVAILABLE`
- `onset_reason` = `PILLAR_TERM_BOUNDARY_MISMATCH`

**行番号 98**

- `id` = `FPX-049`
- `side` = `b`
- `instant` = `2021-11-07T06:30:00.000Z`
- `four_pillars` = `辛丑 戊戌 己未 乙丑`
- `instant_pillars` = `辛丑 己亥 己未 乙丑`
- `onset_status` = `UNAVAILABLE`
- `onset_reason` = `PILLAR_TERM_BOUNDARY_MISMATCH`

**確認のポイント** · 開始日時が空欄なら、まず理由を示す onset_reason を確認してください。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

### 正官格の判定が保留になったのは何件？

四柱推命の正官格の判定では、該当が12件、非該当が320件、判定保留が4件です。

一つの格局の判定条件と、入力した全命式の集計結果です。

[rules](https://prcrecluse.github.io/fatepal/ja/datasets/#rules) · [対応するプログラムを開く (EN)](https://prcrecluse.github.io/fatepal/patterns/) · [ノートブック](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- ファイル · `fatepal-rule-evidence/rules.parquet`
- 行数 147 · 分割名 `test` · 構成名 `rules`
- 検索に使う項目 · `system + rule`
- 列名 · `system`, `rule`, `name`, `group`, `aliases`, `english`, `positive_sides`, `negative_sides`, `unresolved_sides`, `changed_pairs`, `observed_statuses`, `description`, `engine_source`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 1**

- `system` = `bazi`
- `rule` = `officer`
- `name` = `正官格`
- `positive_sides` = `12`
- `negative_sides` = `320`
- `unresolved_sides` = `4`

**確認のポイント** · 検証用に選んだ命式での件数です。一般に正官格がどれほど多いかは推定できません。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

### 日付の切り替えを変えると、格局の判定も変わる？

FPX-001 では、A は傷官格の条件を満たしますが、B は条件から外れます。

一組のうち片方の命式に、一つのルールを適用した結果です。

[evaluations](https://prcrecluse.github.io/fatepal/ja/datasets/#evaluations) · [対応するプログラムを開く (EN)](https://prcrecluse.github.io/fatepal/patterns/) · [ノートブック](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- ファイル · `fatepal-rule-evidence/evaluations.parquet`
- 行数 49,392 · 分割名 `test` · 構成名 `evaluations`
- 検索に使う項目 · `id + side + system + rule`
- 列名 · `id`, `side`, `system`, `rule`, `name`, `status`, `outcome`, `basis`, `field_count`, `status_changed`, `other_status`, `is_witness`, `topic`, `date`, `time`, `offset`, `solar`, `midnight`, `instant`, `timing_warning`, `instance_count`, `has_closest`, `fields`, `scope`, `root_document`, `root_sha256`, `replay`, `result_json`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 8**

- `id` = `FPX-001`
- `side` = `a`
- `system` = `bazi`
- `rule` = `hurting`
- `name` = `傷官格`
- `status` = `match`
- `other_status` = `outside`
- `status_changed` = `true`

**行番号 155**

- `id` = `FPX-001`
- `side` = `b`
- `system` = `bazi`
- `rule` = `hurting`
- `name` = `傷官格`
- `status` = `outside`
- `other_status` = `match`
- `status_changed` = `true`

**確認のポイント** · 同じ変化が両方の行に記録されます。比較ペアと判定ルールの組み合わせごとに一度だけ数えてください。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

## FatePal Chart Studies · 時刻の逆引き・宮・ハウス

バージョン `reports-v1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [各項目の説明を読む](https://github.com/PRCrecluse/fatepal/blob/reports-v1.0.0/huggingface/studies/FIELDS.md) · [ソースコード](https://github.com/PRCrecluse/fatepal/tree/reports-v1.0.0/huggingface)

[ZIP をダウンロード](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/SHA256SUMS)

SHA-256 · `fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b`

### 21分の範囲で二通りの四柱を逆引きすると、なぜ合計41件も一致する？

現地の時計で一致した時刻は FPW-004.1 が20通り、FPW-004.2 が21通りです。UTC で区別すると、合わせて42の瞬間に当たります。

探す四柱と時刻の範囲を指定した、一回分の逆引き結果です。

[pillar_reverse](https://prcrecluse.github.io/fatepal/ja/datasets/#pillar_reverse) · [対応するプログラムを開く](https://prcrecluse.github.io/fatepal/ja/reverse-bazi/) · [ノートブック](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- ファイル · `fatepal-chart-studies/pillar_reverse.parquet`
- 行数 73 · 分割名 `test` · 構成名 `pillar_reverse`
- 検索に使う項目 · `id`
- 列名 · `id`, `source`, `window_id`, `query_json`, `status`, `error_code`, `cli_exit`, `target`, `solar`, `midnight`, `wall_minutes`, `gap_minutes`, `fold_minutes`, `instants`, `checked`, `unsupported`, `matching_minutes`, `matching_instants`, `probe_status`, `probe_candidates`, `segments`, `anomalies`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 16**

- `id` = `FPW-004.1`
- `target` = `辛丑 戊戌 己未 甲子`
- `wall_minutes` = `21`
- `instants` = `42`
- `matching_minutes` = `20`
- `matching_instants` = `20`

**行番号 17**

- `id` = `FPW-004.2`
- `target` = `辛丑 戊戌 己未 乙丑`
- `wall_minutes` = `21`
- `instants` = `42`
- `matching_minutes` = `21`
- `matching_instants` = `22`

**確認のポイント** · 同じ現地時刻が両方の検索に一致することがあります。単純に足すと、重なる分を二度数えてしまいます。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

### 主星のない宮にも、四化を持つ星はある？

FPX-002-B と FPX-020-B の夫妻宮は、どちらも対宮の主星を借ります。夫妻宮そのものに四化があるのは後者だけです。

一つの宮と、その解釈がどの宮の星を参照するかを示します。

[ziwei_borrowing](https://prcrecluse.github.io/fatepal/ja/datasets/#ziwei_borrowing) · [対応するプログラムを開く](https://prcrecluse.github.io/fatepal/ja/palaces/) · [ノートブック](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- ファイル · `fatepal-chart-studies/ziwei_borrowing.parquet`
- 行数 1,500 · 分割名 `test` · 構成名 `ziwei_borrowing`
- 検索に使う項目 · `chart_id + palace_index`
- 列名 · `chart_id`, `aliases`, `chart_sha256`, `palace_index`, `palace`, `native_name`, `stem`, `branch`, `is_life`, `is_body`, `empty`, `trines`, `opposite`, `major_stars`, `minor_stars`, `auxiliary_stars`, `local_change_refs`, `chapter`, `chapter_id`, `rule`, `mode`, `source_index`, `source_pointer`, `source_names`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 47**

- `chart_id` = `FPX-002-B`
- `palace_index` = `10`
- `palace` = `Partnership`
- `native_name` = `夫妻`
- `empty` = `true`
- `source_index` = `4`
- `source_names` = `["天同","太陰"]`
- `local_change_refs` = `[]`

**行番号 472**

- `chart_id` = `FPX-020-B`
- `palace_index` = `3`
- `palace` = `Partnership`
- `native_name` = `夫妻`
- `empty` = `true`
- `source_index` = `9`
- `source_names` = `["廉貞","貪狼"]`
- `local_change_refs` = `["/palaces/3/minorStars/0/transformation"]`

**確認のポイント** · 調べている本宮と、主星を借りる相手の宮を分けて確認してください。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

### 方式によって土星が第7ハウスに入ったり第6ハウスに入ったりするのはなぜ？

FPX-051-A の土星は、ホールサインでは第7ハウスにあります。イコールハウスでは、次のカスプのすぐ手前にあり、まだ第6ハウスです。

一つのチャートで、同じ天体の位置を二つのハウス方式で比較します。

[house_placements](https://prcrecluse.github.io/fatepal/ja/datasets/#house_placements) · [対応するプログラムを開く](https://prcrecluse.github.io/fatepal/ja/houses/) · [ノートブック](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- ファイル · `fatepal-chart-studies/house_placements.parquet`
- 行数 2,880 · 分割名 `test` · 構成名 `house_placements`
- 検索に使う項目 · `chart_id + body`
- 列名 · `chart_id`, `aliases`, `utc`, `latitude`, `longitude`, `body`, `body_index`, `changed`, `asc_deg`, `body_deg`, `whole_house`, `equal_house`, `whole_margin_deg`, `equal_margin_deg`, `reference_asc_deg`, `reference_body_deg`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 527**

- `chart_id` = `FPX-051-A`
- `body` = `Saturn`
- `asc_deg` = `150.51489059931964`
- `body_deg` = `330.51340970589524`
- `whole_house` = `7`
- `equal_house` = `6`

**確認のポイント** · 天体がカスプを越えたかどうかは、丸める前の黄経で判定してください。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

## FatePal Timing · 大運・紫微斗数の時期別比較・トランジット

バージョン `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [各項目の説明を読む](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/huggingface/timing/FIELDS.md) · [ソースコード](https://github.com/PRCrecluse/fatepal/tree/timing-data-v1.0.0/huggingface)

[ZIP をダウンロード](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/SHA256SUMS)

SHA-256 · `f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684`

Timing の各表で調べる日時は、いずれも2025年8月9日 12:00（UTC+08:00）です。出生時刻の秒を変えて計算するのは、秒ごとの比較表だけです。

### 年だけで調べると、大運を取り違えることがある？

FPX-103-A は年表では2番目の大運に当たります。切り替えの日時まで確かめると、基準日時にはまだ1番目の大運です。

一件の出生データについて、共通の基準日時にどの大運に当たるかを調べた結果です。

[endpoints](https://prcrecluse.github.io/fatepal/ja/datasets/#endpoints) · [対応するプログラムを開く (EN)](https://prcrecluse.github.io/fatepal/luck-cycle/) · [ノートブック](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- ファイル · `fatepal-timing/endpoints.parquet`
- 行数 336 · 分割名 `test` · 構成名 `endpoints`
- 検索に使う項目 · `endpoint_id`
- 列名 · `endpoint_id`, `pair_id`, `side`, `topic`, `birth_date`, `birth_time`, `offset_min`, `zone`, `gender`, `longitude`, `latitude`, `solar`, `midnight`, `birth_utc`, `fold_occurrence`, `candidate_offsets_min`, `pillar_clock`, `pillars`, `seconds_calculated`, `distinct_onsets`, `runs`, `cycle_status`, `cycle_reason`, `first_onset`, `cycle_table`, `annual_pair`, `cycle_phase`, `cycle_index`, `active_cycle`, `year_cycle_index`, `year_label_matches`, `cycle_basis`, `branch_ids`, `ziwei_clock`, `placement_date`, `lunar_year`, `lunar_month`, `lunar_day`, `leap`, `hour_index`, `nominal_age`, `ziwei`, `natal`, `in_orb_count`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**[行番号 205](https://prcrecluse.github.io/fatepal/timing-data/#FPX-103-A/cycle)**

- `endpoint_id` = `FPX-103-A`
- `first_onset` = `2015-09-05 16:22:00`
- `cycle_phase` = `ACTIVE`
- `year_cycle_index` = `2`
- `cycle_index` = `1`
- `active_cycle` = `甲申`

**確認のポイント** · 大運の開始年だけでは、切り替わる月日や時刻までは分かりません。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

### 出生が一秒遅いと、計算上の大運の開始が一時間近く早まる？

FPX-002-A で出生時刻の秒の部分を10から11に変えると、大運の開始は同じ日の20:08:10から19:08:11に早まります。

分まで記録された出生時刻に対して、秒の値を一つ仮定した計算結果です。

[birth_seconds](https://prcrecluse.github.io/fatepal/ja/datasets/#birth_seconds) · [対応するプログラムを開く (EN)](https://prcrecluse.github.io/fatepal/birth-seconds/) · [ノートブック](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- ファイル · `fatepal-timing/birth_seconds.parquet`
- 行数 20,160 · 分割名 `test` · 構成名 `birth_seconds`
- 検索に使う項目 · `endpoint_id + second`
- 列名 · `endpoint_id`, `pair_id`, `side`, `second`, `run_index`, `local`, `utc`, `pillar_clock`, `pillars`, `status`, `reason`, `jie`, `jie_utc`, `interval_seconds`, `remainder_seconds`, `forward`, `years`, `months`, `days`, `hours`, `onset`, `first_cycle`, `engine_start_age`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**[行番号 131](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/seconds/10)**

- `endpoint_id` = `FPX-002-A`
- `second` = `10`
- `interval_seconds` = `401670`
- `remainder_seconds` = `0`
- `onset` = `2001-09-15 20:08:10`

**[行番号 132](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/seconds/11)**

- `endpoint_id` = `FPX-002-A`
- `second` = `11`
- `interval_seconds` = `401669`
- `remainder_seconds` = `29`
- `onset` = `2001-09-15 19:08:11`

**確認のポイント** · 換算時に30秒未満の余りは切り捨てます。起点となる出生時刻も一秒進みます。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

### 同じ星なら、命盤と流月盤で四化も同じ？

FPX-002-A の武曲は、生年では化權、流月では化科です。

紫微斗数の命盤や流月盤などで、四化の一つを示します。

[ziwei_layers](https://prcrecluse.github.io/fatepal/ja/datasets/#ziwei_layers) · [対応するプログラムを開く (EN)](https://prcrecluse.github.io/fatepal/ziwei-timing/) · [ノートブック](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- ファイル · `fatepal-timing/ziwei_layers.parquet`
- 行数 6,720 · 分割名 `test` · 構成名 `ziwei_layers`
- 検索に使う項目 · `endpoint_id + layer + mark`
- 列名 · `endpoint_id`, `pair_id`, `side`, `target_date`, `nominal_age`, `layer`, `state`, `layer_pair`, `seat_index`, `seat_name`, `seat_branch`, `seat_ref`, `proof_json`, `mark`, `star`, `star_key`, `star_index`, `natal_palace`, `layer_palace`, `natal_mark`, `star_ref`, `natal_mark_ref`, `rule_ref`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**[行番号 42](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/ziwei/natal/quan)**

- `endpoint_id` = `FPX-002-A`
- `layer` = `natal`
- `mark` = `權`
- `target_date` = `2025-08-09`
- `star` = `武曲`
- `natal_palace` = `命宮`
- `layer_palace` = `命宮`

**[行番号 59](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/ziwei/monthly/ke)**

- `endpoint_id` = `FPX-002-A`
- `layer` = `monthly`
- `mark` = `科`
- `target_date` = `2025-08-09`
- `star` = `武曲`
- `natal_palace` = `命宮`
- `layer_palace` = `田宅`

**確認のポイント** · 宮の名前を比較するときは、星の名前と、どの時期の盤を見ているかを一緒に記録してください。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

### 金星はオーブ6°の範囲に入る？

金星と出生図の土星のアスペクトは、FPX-082-B ではわずかに範囲内、FPX-034-A ではわずかに範囲外です。角度のずれは、どちらも丸めると6.000°になります。

トランジットの天体と、出生図上の位置を固定した天体や感受点との組み合わせです。

[transit_aspects](https://prcrecluse.github.io/fatepal/ja/datasets/#transit_aspects) · [対応するプログラムを開く (EN)](https://prcrecluse.github.io/fatepal/transit-aspects/) · [ノートブック](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- ファイル · `fatepal-timing/transit_aspects.parquet`
- 行数 40,320 · 分割名 `test` · 構成名 `transit_aspects`
- 検索に使う項目 · `endpoint_id + transit + natal`
- 列名 · `endpoint_id`, `pair_id`, `side`, `row_index`, `target_utc`, `transit`, `natal`, `aspect`, `angle_deg`, `transit_deg`, `natal_deg`, `separation_deg`, `signed_error_deg`, `deviation_deg`, `margin_deg`, `in_orb`, `nearest_tie`, `motion`, `speed_deg_day`, `orb_rate_deg_day`, `trend`, `phase`, `refs`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**[行番号 19,590](https://prcrecluse.github.io/fatepal/timing-data/#FPX-082-B/transit/Venus/Saturn)**

- `endpoint_id` = `FPX-082-B`
- `transit` = `Venus`
- `natal` = `Saturn`
- `aspect` = `sextile`
- `deviation_deg` = `5.999993658385904`
- `in_orb` = `true`
- `phase` = `applying`

**[行番号 7,944](https://prcrecluse.github.io/fatepal/timing-data/#FPX-034-A/transit/Venus/Saturn)**

- `endpoint_id` = `FPX-034-A`
- `transit` = `Venus`
- `natal` = `Saturn`
- `aspect` = `sextile`
- `deviation_deg` = `6.000308333624105`
- `in_orb` = `false`
- `phase` = `null`

**確認のポイント** · 表示用に丸める前のずれで判定します。上限と等しい値も範囲に含めます。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

## FatePal Pillar Index · 四柱推命の日時を分単位で逆引き

バージョン `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [各項目の説明を読む](https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/FIELDS.md) · [ソースコード](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0/huggingface)

[ZIP をダウンロード](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/SHA256SUMS)

SHA-256 · `2491052e252f5969feaa967e8392eb84410fab93c05b075841f6093d49490467`

### どちらの時刻で調べても123分。重なるのは何分？

甲辰 丁卯 戊戌 庚申に一致する時刻は、標準時で調べても真太陽時で調べても計123分です。うち112分が重なるので、重複を除くと134分になります。

4通りの設定で、それぞれの四柱が変わらずに続く時間帯。

[intervals](https://prcrecluse.github.io/fatepal/ja/datasets/#intervals) · [対応するプログラムを開く](https://prcrecluse.github.io/fatepal/ja/pillar-index/#qingming) · [ノートブック](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/FatePal-Clock-Overlap.ipynb)

- ファイル · `fatepal-pillar-index/intervals.parquet`
- 行数 1,866,256 · 分割名 `test` · 構成名 `intervals`
- 検索に使う項目 · `start`
- 列名 · `start`, `stop`, `minutes`, `solar_23`, `solar_00`, `civil_23`, `civil_00`

#### 2通りの時刻で比較

1900〜2099年 · 東経120度 · UTC+08:00 · 23時に日付を切り替え · 夏時間なし

図はすべて標準時で、最初の分と最後の分を含みます。

| 2通りの時刻で比較 | 2024-04-04 | 2084-03-20 | 分 |
| --- | --- | --- | ---: |
| 標準時 | 15:00–15:02 | 15:00–16:59 | 123 |
| 真太陽時 | 15:03–15:05 | 15:08–17:07 | 123 |
| 両方に一致 | — | 15:08–16:59 | 112 |
| 少なくとも一方に一致 | 15:00–15:05 | 15:00–17:07 | 134 |
| 片方だけに一致 | 15:00–15:05 | 15:00–15:07 · 17:00–17:07 | 22 |

2024年4月4日は各3分の時間帯が前後に並び、重なりません。2084年3月20日は15:08から16:59までの112分が重なります。

[2通りの時刻で比較 · JSON](https://prcrecluse.github.io/fatepal/datasets/overlap.json)

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 1,159,606**

- `start` = `2024-04-04T15:00`
- `stop` = `2024-04-04T15:03`
- `minutes` = `3`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 己未`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 己未`

**行番号 1,159,607**

- `start` = `2024-04-04T15:03`
- `stop` = `2024-04-04T15:06`
- `minutes` = `3`
- `civil_23` = `甲辰 戊辰 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 戊辰 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**行番号 1,719,053**

- `start` = `2084-03-20T15:00`
- `stop` = `2084-03-20T15:08`
- `minutes` = `8`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 己未`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 己未`

**行番号 1,719,054**

- `start` = `2084-03-20T15:08`
- `stop` = `2084-03-20T17:00`
- `minutes` = `112`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**行番号 1,719,055**

- `start` = `2084-03-20T17:00`
- `stop` = `2084-03-20T17:08`
- `minutes` = `8`
- `civil_23` = `甲辰 丁卯 戊戌 辛酉`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 丁卯 戊戌 辛酉`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**確認のポイント** · 元の表では start を含み、stop は含みません。2084年3月20日17:00に標準時の時柱が変わりますが、真太陽時では17:07まで一致します。

[どちらも14分間なのに、1分も重ならないのはなぜ？](https://prcrecluse.github.io/fatepal/ja/pillar-index/#apart) · [検証方法とデータ](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/README.md)

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

## 表の結合方法

Rule Evidence の side は小文字です。Timing の行と結合するときは大文字に変換します。Chart Studies では、先に aliases の各要素を別々の行に展開してください。Birth Time Windows は別の ID 体系を使います。

## 出典と再利用

スクリプトの実行前に SHA256SUMS で配布ファイルを照合してください。第三者の著作物については、同梱の権利表記もご確認ください。

引用時にはデータセット名、バージョン、構成名、行を特定する項目の値、原典を記載してください。時刻に関わる結果には、タイムゾーンと計算設定も添えてください。

[NOTICE.md](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/NOTICE.md) · [Chart Lab](https://prcrecluse.github.io/fatepal/) · [ソースコード](https://github.com/PRCrecluse/fatepal)
