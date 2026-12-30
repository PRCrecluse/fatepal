# FatePal のどのデータセットを使えばいい？

四柱推命・紫微斗数・西洋占星術の公開データセット10組を比較できます。表全体をダウンロードする前に、必要な行の内容を確かめられます。

調べたい計算を選んで、根拠となる行を見てみましょう。Python や Hugging Face Datasets で同じ結果を再現できます。例にはすべて架空のデータを使っています。

[データセット案内](https://prcrecluse.github.io/fatepal/ja/datasets/) · [ソースコード](https://github.com/PRCrecluse/fatepal) · [全表の参照情報をダウンロード](https://prcrecluse.github.io/fatepal/datasets/catalog.json) · [旧版のデータセット7組](https://github.com/PRCrecluse/fatepal/blob/repeated-time-v1.0.0/web/datasets/catalog.json) · [旧版の6データセット](https://github.com/PRCrecluse/fatepal/raw/timing-data-v1.0.0/web/datasets/catalog.json)

[English](https://prcrecluse.github.io/fatepal/datasets/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/datasets/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/datasets/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/datasets/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/datasets/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/datasets/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/datasets/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/datasets/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/datasets/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/datasets/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/datasets/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/datasets/index.md)

10 データセット数 · 31 test に含まれる表の数 · 2,008,589 全表の合計行数

同じ命式やチャートを複数の表で使っています。合計行数には重複分も含まれます。ソフトウェアの検証用データなので、占いの予測精度は判断できません。

[一つの命盤から元の 10 表を調べるには？](https://prcrecluse.github.io/fatepal/ja/case-rows/) · FPX-025-B

FatePal Pillar Index · [四柱推命の生年月日を逆引き、1900〜2099年 · 東経120度 · UTC+08:00 · 夏時間なし](https://prcrecluse.github.io/fatepal/ja/pillar-index/) · [元の表で5行を確認](https://prcrecluse.github.io/fatepal/ja/datasets/#intervals)

[同じ時柱なのに、候補が2通り残る場合とゼロになる場合があるのはなぜ？](https://prcrecluse.github.io/fatepal/ja/datasets/#mcp_checks) · [全10組のデータをダウンロード · ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [dataset-guide-v1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/dataset-guide-v1.0.0)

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
- [時辰が違っても命宮と身宮は同じになる？](https://prcrecluse.github.io/fatepal/ja/datasets/#hours) · `hours`
- [二つの命盤で時柱を入れ替えるとどうなる？](https://prcrecluse.github.io/fatepal/ja/datasets/#side_checks) · `side_checks`
- [八字の時柱で紫微斗数の候補を絞れるのはいつ？](https://prcrecluse.github.io/fatepal/ja/datasets/#mcp_checks) · `mcp_checks`
- [四柱推命と紫微斗数の時刻は秒まで一致する？](https://prcrecluse.github.io/fatepal/ja/datasets/#clock_settings) · `clock_settings`
- [対照例の片方で使った時刻設定を調べるには？](https://prcrecluse.github.io/fatepal/ja/datasets/#clock_references) · `clock_references`
- [時計を戻すと三つの命盤はすべて変わる？](https://prcrecluse.github.io/fatepal/ja/datasets/#repeat_comparisons) · `repeat_comparisons`
- [時計を戻す日に二度現れる時刻は？](https://prcrecluse.github.io/fatepal/ja/datasets/#repeat_windows) · `repeat_windows`
- [1回目と2回目、どちらの 01:00 を使った？](https://prcrecluse.github.io/fatepal/ja/datasets/#repeat_readings) · `repeat_readings`
- [時計の表示が同じなのに上昇星座が変わるのはなぜ？](https://prcrecluse.github.io/fatepal/ja/datasets/#repeat_reference) · `repeat_reference`
- [配置に使う月と時支から文昌の位置を調べるには？](https://prcrecluse.github.io/fatepal/ja/datasets/#placements) · `placements`
- [命宮と身宮だけで時辰は特定できる？](https://prcrecluse.github.io/fatepal/ja/datasets/#life_body) · `life_body`
- [文昌の位置を加えるとどの候補が残る？](https://prcrecluse.github.io/fatepal/ja/datasets/#triplets) · `triplets`
- [どの2項目で144通りの配置をすべて区別できる？](https://prcrecluse.github.io/fatepal/ja/datasets/#observation_pairs) · `observation_pairs`
- [手掛かりが三つとも必要なのはどんなとき？](https://prcrecluse.github.io/fatepal/ja/datasets/#minimal_triples) · `minimal_triples`
- [時支が同じでも、配置に使う月は変わる？](https://prcrecluse.github.io/fatepal/ja/datasets/#palace_reference) · `palace_reference`
- [月と時辰のどちらを変えると文昌が移動する？](https://prcrecluse.github.io/fatepal/ja/datasets/#palace_charts) · `palace_charts`

## FatePal Chart Pairs · 設定を変えたペアの比較

バージョン `1.2.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [各項目の説明を読む](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/HOURS.md) · [ソースコード](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[ZIP をダウンロード](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

まず一括ファイルを展開してください。各フォルダーにデータの説明、ライセンス情報、ファイルのチェックサムがあります。

[初版の対照表 · 1.0.0](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [各項目の説明を読む](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-chart-pairs.md.in) · [ソースコード](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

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

### 時辰が違っても命宮と身宮は同じになる？

命宮が丑、身宮が卯の場合、丑の刻なら ZW-01-01、未の刻なら ZW-07-07 が残ります。文昌が酉と分かれば後者を除けます。

既知の配置と、照合する時支一つの組み合わせ。

[hours](https://prcrecluse.github.io/fatepal/ja/datasets/#hours) · [対応するプログラムを開く](https://prcrecluse.github.io/fatepal-mcp/ja/#FPX-025-A) · [ノートブック](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb)

- ファイル · `fatepal-chart-pairs/hours.parquet`
- 行数 1,728 · 分割名 `test` · 構成名 `hours`
- 検索に使う項目 · `id`
- 列名 · `id`, `placement`, `month`, `hour`, `life`, `body`, `wenchang`, `probePillar`, `probeBranch`, `offset`, `result`, `selected`, `withWenchang`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 14**

- `id` = `ZW-01-01-01`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `乙丑`
- `result` = `original`
- `selected` = `ZW-01-01`
- `withWenchang` = `ZW-01-01`

**行番号 20**

- `id` = `ZW-01-01-07`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `辛未`
- `result` = `alternative`
- `selected` = `ZW-07-07`
- `withWenchang` = `null`

**行番号 15**

- `id` = `ZW-01-01-02`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `丙寅`
- `result` = `none`
- `selected` = `null`
- `withWenchang` = `null`

**確認のポイント** · 照合用の時柱の天干は例示です。時支だけを調べるため、日干の検証には使えません。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

### 二つの命盤で時柱を入れ替えるとどうなる？

FPX-025 は時計の 01:04 を真太陽時に直すと 00:31:26 になり、時柱が癸丑から壬子に変わります。区切りが同じと仮定して入れ替えると、どちらも一致しません。

一対の命盤の片方を、元の時柱と相手の時柱で照合した結果。

[side_checks](https://prcrecluse.github.io/fatepal/ja/datasets/#side_checks) · [対応するプログラムを開く](https://prcrecluse.github.io/fatepal-mcp/ja/#FPX-025-A) · [ノートブック](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb) · [FPX-025-B](https://prcrecluse.github.io/fatepal-mcp/ja/#FPX-025-B)

- ファイル · `fatepal-chart-pairs/side_checks.parquet`
- 行数 336 · 分割名 `test` · 構成名 `side_checks`
- 検索に使う項目 · `id`
- 列名 · `id`, `pair`, `side`, `topic`, `solar`, `dayBoundary`, `baziClock`, `ziweiClock`, `deltaSeconds`, `ziweiDate`, `pillars`, `hourPillar`, `printedOK`, `clockOK`, `placement`, `month`, `hour`, `life`, `body`, `wenchang`, `aligned`, `crossPillar`, `crossed`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 49**

- `id` = `FPX-025-A`
- `baziClock` = `2024-02-29T01:04:00`
- `ziweiClock` = `2024-02-29T01:04:00`
- `hourPillar` = `癸丑`
- `crossPillar` = `壬子`
- `aligned` = `ZW-01-01`
- `crossed` = `null`

**行番号 50**

- `id` = `FPX-025-B`
- `baziClock` = `2024-02-29T00:31:26`
- `ziweiClock` = `2024-02-29T00:31:26`
- `hourPillar` = `壬子`
- `crossPillar` = `癸丑`
- `aligned` = `ZW-01-00`
- `crossed` = `null`

**確認のポイント** · crossed が空なら、その前提で一致する組み合わせがありません。元の命盤は両方とも記録されています。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

### 八字の時柱で紫微斗数の候補を絞れるのはいつ？

命宮が丑、身宮が卯で、時柱が壬子の例です。時辰の区切りが未確認（FPH-646）または異なる場合（FPH-074）は、候補が2通り残ります。区切りが同じと仮定すると（FPH-360）、どちらも一致しません。

照合ツールに渡す一組の引数と、残るはずの候補。

[mcp_checks](https://prcrecluse.github.io/fatepal/ja/datasets/#mcp_checks) · [対応するプログラムを開く](https://prcrecluse.github.io/fatepal-mcp/ja/#FPX-025-A) · [ノートブック](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb)

- ファイル · `fatepal-chart-pairs/mcp_checks.parquet`
- 行数 858 · 分割名 `test` · 構成名 `mcp_checks`
- 検索に使う項目 · `id`
- 列名 · `id`, `group`, `pair_ids`, `source_calls`, `frequency`, `arguments_json`, `basis`, `life`, `body`, `wenchang`, `hour_pillar`, `status`, `applied`, `matches`, `same_branch`, `prior_count`, `count`

#### 同じ時柱なのに、候補が2通り残る場合とゼロになる場合があるのはなぜ？

命宮は丑、身宮は卯。照合する時柱は壬子 · [丑 + 卯](https://prcrecluse.github.io/fatepal-ziwei-palaces/ja/#pair)

二つの命盤での時辰の区切り

- 未確認 · [`FPH-646`](https://prcrecluse.github.io/fatepal/ja/datasets/#FPH-646) · 残る組み合わせ 2 · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/ja/#ZW-01-01), [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/ja/#ZW-07-07)
- 異なる · [`FPH-074`](https://prcrecluse.github.io/fatepal/ja/datasets/#FPH-074) · 残る組み合わせ 2 · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/ja/#ZW-01-01), [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/ja/#ZW-07-07)
- 同じ · [`FPH-360`](https://prcrecluse.github.io/fatepal/ja/datasets/#FPH-360) · 残る組み合わせ 0 · 該当なし

両方の候補を残します。時辰の区切りが同じと確認できなければ、時支だけで候補を除けません。

候補の時支は丑と未です。区切りが同じと仮定すると、子はどちらにも当てはまりません。

異なる入力858件のうち、常に時支で絞り込むと382件で候補を誤ります。合成例で二つの規則を比較した結果です。

[858件のリクエストを採点 · ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-Clock-Scoring-1.0.0.zip) · [Python](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/experiments/hour-policy)

#### ツールへのリクエストから元の命盤をたどる

架空の命盤336件から1件を選び、手がかり、時柱の出所、時辰の区切りを変えてみましょう。表示されるのはテスト時の記録です。

- [FPX-025-A](https://prcrecluse.github.io/fatepal/ja/datasets/#trace=FPX-025-A-2-swap-shared)
- [FPX-009-B](https://prcrecluse.github.io/fatepal/ja/datasets/#trace=FPX-009-B-2-swap-shared)
- [FPX-049-A](https://prcrecluse.github.io/fatepal/ja/datasets/#trace=FPX-049-A-2-swap-shared)

ここでは時辰の区切りが同じと仮定するため、時支の一致も必要です。

時辰の区切りが未確認または異なる場合、手がかりに合う候補はすべて残します。

行番号は1から始まります。表の名前を選ぶと項目の説明が開きます。正確な行番号はJSONファイルで確認できます。

[336件すべての照合記録をダウンロード · JSON](https://prcrecluse.github.io/fatepal/datasets/case-traces.json) · [各項目の説明を読む](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/TRACE.md)

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 646**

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

**行番号 74**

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

**行番号 360**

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

**確認のポイント** · 元の4,032回の呼び出しには重複があります。グループ別に評価する際は、同じ group の行をまとめてください。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

## FatePal MCP Clock Settings for BaZi and Zi Wei · 時刻と日付の設定

バージョン `1.1.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [各項目の説明を読む](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/CLOCKS.md) · [ソースコード](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[ZIP をダウンロード](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

まず一括ファイルを展開してください。各フォルダーにデータの説明、ライセンス情報、ファイルのチェックサムがあります。

### 四柱推命と紫微斗数の時刻は秒まで一致する？

FPX-001-A の solar_23 では、四柱推命が 23:42:36、紫微斗数が 23:42:37 です。どちらも子の刻ですが、日付の切り替えを午前0時に変えると日柱が変わります。

同じ入力を4種類の時刻設定のうち一つで計算した結果。

[clock_settings](https://prcrecluse.github.io/fatepal/ja/datasets/#clock_settings) · [対応するプログラムを開く (EN)](https://prcrecluse.github.io/fatepal-devkit/#FPX-001-A)

- ファイル · `fatepal-mcp-clock-settings/settings.parquet`
- 行数 1,236 · 分割名 `test` · 構成名 `settings`
- 検索に使う項目 · `input_id + profile`
- 列名 · `input_id`, `example`, `profile`, `date`, `time`, `offset`, `longitude`, `latitude`, `gender`, `utc`, `bazi_clock`, `ziwei_clock`, `ziwei_date`, `pillars`, `life`, `body`, `onset_status`, `ziwei_sha256`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 1**

- `input_id` = `da9caf5ac504`
- `profile` = `civil_00`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:55:00`
- `ziwei_clock` = `2024-02-29T23:55:00`
- `pillars` = `甲辰 丙寅 癸亥 甲子`
- `life` = `寅`
- `body` = `寅`

**行番号 2**

- `input_id` = `da9caf5ac504`
- `profile` = `civil_23`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:55:00`
- `ziwei_clock` = `2024-02-29T23:55:00`
- `pillars` = `甲辰 丙寅 甲子 甲子`
- `life` = `寅`
- `body` = `寅`

**行番号 3**

- `input_id` = `da9caf5ac504`
- `profile` = `solar_00`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:42:36`
- `ziwei_clock` = `2024-02-29T23:42:37`
- `pillars` = `甲辰 丙寅 癸亥 甲子`
- `life` = `寅`
- `body` = `寅`

**行番号 4**

- `input_id` = `da9caf5ac504`
- `profile` = `solar_23`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:42:36`
- `ziwei_clock` = `2024-02-29T23:42:37`
- `pillars` = `甲辰 丙寅 甲子 甲子`
- `life` = `寅`
- `body` = `寅`

**確認のポイント** · 時辰ごとに集計する前に、秒まで確認してください。時支が同じでも秒に差が出ます。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

### 対照例の片方で使った時刻設定を調べるには？

FPX-001-A と FPX-001-B の入力 ID は同じです。A は civil_00、B は civil_23 を使います。設定表とは input_id と profile の両方で結合します。

事例番号と入力 ID、時刻設定の対応。

[clock_references](https://prcrecluse.github.io/fatepal/ja/datasets/#clock_references) · [対応するプログラムを開く (EN)](https://prcrecluse.github.io/fatepal-devkit/#FPX-001-A)

- ファイル · `fatepal-mcp-clock-settings/references.parquet`
- 行数 371 · 分割名 `test` · 構成名 `references`
- 検索に使う項目 · `case`
- 列名 · `case`, `input_id`, `profile`, `zone`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 1**

- `case` = `FPX-001-A`
- `input_id` = `da9caf5ac504`
- `profile` = `civil_00`
- `zone` = `null`

**行番号 2**

- `case` = `FPX-001-B`
- `input_id` = `da9caf5ac504`
- `profile` = `civil_23`
- `zone` = `null`

**確認のポイント** · zone が空でも UTC とは限りません。設定表で UTC との時差を確認してください。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

## FatePal Repeated Birth Times for BaZi, Zi Wei and Western Astrology · 時計を戻す日の重複時刻

バージョン `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [各項目の説明を読む](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/REPEATED.md) · [ソースコード](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[ZIP をダウンロード](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

まず一括ファイルを展開してください。各フォルダーにデータの説明、ライセンス情報、ファイルのチェックサムがあります。

### 時計を戻すと三つの命盤はすべて変わる？

FPX-049 で時計の 01:00 を使うと、2回とも四柱、命宮、身宮は一致し、上昇星座が変わります。解説の差は英語と中国語でそれぞれ13章です。

同じ設定で、同じ時刻の1回目と2回目を比較した結果。

[repeat_comparisons](https://prcrecluse.github.io/fatepal/ja/datasets/#repeat_comparisons) · [対応するプログラムを開く](https://prcrecluse.github.io/fatepal/ja/repeated-time/#repeat=FPX-049-0100-civil_00)

- ファイル · `fatepal-repeated-birth-times/comparisons.parquet`
- 行数 2,640 · 分割名 `test` · 構成名 `comparisons`
- 検索に使う項目 · `id + time + profile`
- 列名 · `id`, `time`, `profile`, `sample`, `pillars`, `life`, `body`, `rising`, `placement`, `angle`, `meridian`, `en_text`, `en_cited`, `en_evidence_only`, `en_chapters`, `zh_text`, `zh_cited`, `zh_evidence_only`, `zh_chapters`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `pillars` = `false`
- `life` = `false`
- `body` = `false`
- `rising` = `true`
- `zh_text` = `13`
- `en_text` = `13`

**行番号 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `solar_00`
- `pillars` = `true`
- `life` = `true`
- `body` = `true`
- `rising` = `true`
- `zh_text` = `39`
- `en_text` = `37`

**確認のポイント** · 差分欄の false は両者が同じという意味です。章数は言語別に比べます。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

### 時計を戻す日に二度現れる時刻は？

ニューヨークでは2021年11月7日の 01:00 から 01:59、オークランドでは2024年4月7日の 02:00 から 02:59 が二度現れます。それぞれ60分です。

特定の日付とタイムゾーンで繰り返される時間帯。

[repeat_windows](https://prcrecluse.github.io/fatepal/ja/datasets/#repeat_windows) · [対応するプログラムを開く](https://prcrecluse.github.io/fatepal/ja/repeated-time/#repeat=FPX-049-0100-civil_00) · [FPX-072 · 02:53](https://prcrecluse.github.io/fatepal/ja/repeated-time/#repeat=FPX-072-0253-solar_00)

- ファイル · `fatepal-repeated-birth-times/windows.parquet`
- 行数 24 · 分割名 `test` · 構成名 `windows`
- 検索に使う項目 · `id`
- 列名 · `id`, `zone`, `date`, `latitude`, `longitude`, `gender`, `sample`, `first`, `last`, `minutes`, `earlier_offset`, `later_offset`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 1**

- `id` = `FPX-049`
- `zone` = `America/New_York`
- `date` = `2021-11-07`
- `first` = `01:00`
- `last` = `01:59`
- `minutes` = `60`
- `earlier_offset` = `-4`
- `later_offset` = `-5`

**行番号 24**

- `id` = `FPX-072`
- `zone` = `Pacific/Auckland`
- `date` = `2024-04-07`
- `first` = `02:00`
- `last` = `02:59`
- `minutes` = `60`
- `earlier_offset` = `13`
- `later_offset` = `12`

**確認のポイント** · 先頭と末尾の分を含みます。その地域で当日適用された時差を使います。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

### 1回目と2回目、どちらの 01:00 を使った？

FPX-049 の最初の 01:00 は 05:00 UTC で上昇星座は獅子座、2回目は 06:00 UTC で乙女座です。時柱はいずれも乙丑です。

二度現れる時刻の片方と、そのときの設定と計算結果。

[repeat_readings](https://prcrecluse.github.io/fatepal/ja/datasets/#repeat_readings) · [対応するプログラムを開く](https://prcrecluse.github.io/fatepal/ja/repeated-time/#repeat=FPX-049-0100-civil_00)

- ファイル · `fatepal-repeated-birth-times/readings.parquet`
- 行数 5,280 · 分割名 `test` · 構成名 `readings`
- 検索に使う項目 · `id + time + profile + side`
- 列名 · `id`, `time`, `profile`, `side`, `zone`, `date`, `offset`, `utc`, `bazi_clock`, `ziwei_clock`, `placement_date`, `pillars`, `life`, `body`, `ascendant`, `rising`, `midheaven`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `side` = `A`
- `offset` = `-4`
- `utc` = `2021-11-07T05:00:00Z`
- `rising` = `Leo`
- `pillars` = `辛丑 戊戌 己未 乙丑`

**行番号 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `side` = `B`
- `offset` = `-5`
- `utc` = `2021-11-07T06:00:00Z`
- `rising` = `Virgo`
- `pillars` = `辛丑 戊戌 己未 乙丑`

**確認のポイント** · A と B で区別し、UTC との時差を残します。現地時刻だけでは2行が該当します。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

### 時計の表示が同じなのに上昇星座が変わるのはなぜ？

FPX-049 の二つの 01:00 では、アセンダントの黄経は約 146.54° と 158.35° です。星座の境界 150° をまたぎます。

二つの瞬間のうち一方を別の方法で計算した参照値。

[repeat_reference](https://prcrecluse.github.io/fatepal/ja/datasets/#repeat_reference) · [対応するプログラムを開く](https://prcrecluse.github.io/fatepal/ja/repeated-time/#repeat=FPX-049-0100-civil_00)

- ファイル · `fatepal-repeated-birth-times/reference.parquet`
- 行数 2,640 · 分割名 `test` · 構成名 `reference`
- 検索に使う項目 · `id + time + side`
- 列名 · `id`, `time`, `side`, `date`, `zone`, `offset`, `utc`, `solar_clock`, `sun_deg`, `asc_deg`, `mc_deg`, `rising`, `civil_pillars`, `solar_pillars`, `civil_date`, `solar_date`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `side` = `A`
- `utc` = `2021-11-07T05:00:00Z`
- `solar_clock` = `2021-11-07T00:20:18.497`
- `asc_deg` = `146.5379791`
- `rising` = `Leo`

**行番号 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `side` = `B`
- `utc` = `2021-11-07T06:00:00Z`
- `solar_clock` = `2021-11-07T01:20:18.352`
- `asc_deg` = `158.3503945`
- `rising` = `Virgo`

**確認のポイント** · 丸めた角度を比べる前に UTC の時刻を確認します。参照値と命盤は別々に計算しています。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

## FatePal Zi Wei Dou Shu Palaces and Star Placements · 紫微斗数の宮と星

バージョン `1.1.0` · [MIT](https://opensource.org/license/mit) · [各項目の説明を読む](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/PALACES.md) · [ソースコード](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[ZIP をダウンロード](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

まず一括ファイルを展開してください。各フォルダーにデータの説明、ライセンス情報、ファイルのチェックサムがあります。

### 配置に使う月と時支から文昌の位置を調べるには？

正月の丑の刻では文昌が酉、七月の未の刻では卯に入ります。財帛宮はいずれも酉です。

144通りの配置のうち、月と時支の一組。

[placements](https://prcrecluse.github.io/fatepal/ja/datasets/#placements) · [対応するプログラムを開く](https://prcrecluse.github.io/fatepal-ziwei-palaces/ja/#ZW-01-01) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/ja/#ZW-07-07)

- ファイル · `fatepal-ziwei-palaces/placements.parquet`
- 行数 144 · 分割名 `test` · 構成名 `placements`
- 検索に使う項目 · `id`
- 列名 · `id`, `month`, `hour`, `life`, `siblings`, `spouse`, `children`, `wealth`, `health`, `travel`, `friends`, `career`, `home`, `fortune`, `parents`, `body`, `zuofu`, `youbi`, `wenchang`, `wenqu`, `dikong`, `dijie`, `bodyIn`, `zuofuIn`, `youbiIn`, `wenchangIn`, `wenquIn`, `dikongIn`, `dijieIn`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 2**

- `id` = `ZW-01-01`
- `month` = `1`
- `hour` = `丑`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `wealth` = `酉`

**行番号 80**

- `id` = `ZW-07-07`
- `month` = `7`
- `hour` = `未`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `卯`
- `wealth` = `酉`

**確認のポイント** · 元の命盤の旧暦の規則に従い、星の配置に使う月を求めます。新暦の月だけでは引けません。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

### 命宮と身宮だけで時辰は特定できる？

命宮が丑、身宮が卯なら2通りです。身宮を辰に変えると、この方式では該当する配置がありません。

命宮、身宮の順に記録した地支の組み合わせ。

[life_body](https://prcrecluse.github.io/fatepal/ja/datasets/#life_body) · [対応するプログラムを開く](https://prcrecluse.github.io/fatepal-ziwei-palaces/ja/#pair) · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/ja/#ZW-01-01) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/ja/#ZW-07-07)

- ファイル · `fatepal-ziwei-palaces/life_body.parquet`
- 行数 144 · 分割名 `test` · 構成名 `life_body`
- 検索に使う項目 · `life + body`
- 列名 · `life`, `body`, `count`, `first`, `second`, `firstWenchang`, `secondWenchang`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 16**

- `life` = `丑`
- `body` = `卯`
- `count` = `2`
- `first` = `ZW-01-01`
- `second` = `ZW-07-07`
- `firstWenchang` = `酉`
- `secondWenchang` = `卯`

**行番号 17**

- `life` = `丑`
- `body` = `辰`
- `count` = `0`
- `first` = `null`
- `second` = `null`
- `firstWenchang` = `null`
- `secondWenchang` = `null`

**確認のポイント** · ゼロは手掛かりの不一致を表します。候補欄の空白も照合結果の一つです。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

### 文昌の位置を加えるとどの候補が残る？

命宮が丑、身宮が卯のとき、文昌が酉なら ZW-01-01、卯なら ZW-07-07 が残ります。未ならどちらも該当しません。

命宮、身宮、文昌それぞれの地支。

[triplets](https://prcrecluse.github.io/fatepal/ja/datasets/#triplets) · [対応するプログラムを開く](https://prcrecluse.github.io/fatepal-ziwei-palaces/ja/#resolved) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/ja/#ZW-07-07)

- ファイル · `fatepal-ziwei-palaces/triplets.parquet`
- 行数 1,728 · 分割名 `test` · 構成名 `triplets`
- 検索に使う項目 · `life + body + wenchang`
- 列名 · `life`, `body`, `wenchang`, `status`, `id`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 190**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `status` = `unique`
- `id` = `ZW-01-01`

**行番号 184**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `卯`
- `status` = `unique`
- `id` = `ZW-07-07`

**行番号 188**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `未`
- `status` = `wenchang-conflict`
- `id` = `null`

**確認のポイント** · 文昌は星の名です。星がある地支と、その宮の名称を区別してください。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

### どの2項目で144通りの配置をすべて区別できる？

命宮と兄弟宮の組み合わせは12通りで、それぞれ12候補が残ります。命宮と左輔なら144通りになり、候補は一つずつです。

命盤上の2項目と、観測値ごとに残る候補数。

[observation_pairs](https://prcrecluse.github.io/fatepal/ja/datasets/#observation_pairs) · [対応するプログラムを開く](https://prcrecluse.github.io/fatepal-ziwei-palaces/ja/#pair)

- ファイル · `fatepal-ziwei-palaces/observation_pairs.parquet`
- 行数 325 · 分割名 `test` · 構成名 `observation_pairs`
- 検索に使う項目 · `a + b`
- 列名 · `a`, `b`, `patterns`, `remaining`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 1**

- `a` = `life`
- `b` = `siblings`
- `patterns` = `12`
- `remaining` = `12`

**行番号 13**

- `a` = `life`
- `b` = `zuofu`
- `patterns` = `144`
- `remaining` = `1`

**確認のポイント** · 組み合わせの数が示すのはこの方式の識別力です。現実の出現頻度は分かりません。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

### 手掛かりが三つとも必要なのはどんなとき？

body、bodyIn、youbiIn のうち2項目だけなら、組み合わせに応じて候補は2、3、4通りです。全部使うと一つに絞れます。

どれか一つを除くと全配置を区別できなくなる3項目。

[minimal_triples](https://prcrecluse.github.io/fatepal/ja/datasets/#minimal_triples) · [対応するプログラムを開く](https://prcrecluse.github.io/fatepal-ziwei-palaces/ja/#triple)

- ファイル · `fatepal-ziwei-palaces/minimal_triples.parquet`
- 行数 5 · 分割名 `test` · 構成名 `minimal_triples`
- 検索に使う項目 · `a + b + c`
- 列名 · `a`, `b`, `c`, `ab`, `ac`, `bc`, `abc`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 1**

- `a` = `body`
- `b` = `bodyIn`
- `c` = `youbiIn`
- `ab` = `2`
- `ac` = `3`
- `bc` = `4`
- `abc` = `1`

**確認のポイント** · body は身宮の地支です。bodyIn と youbiIn は身宮と右弼が位置する宮の名称です。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

### 時支が同じでも、配置に使う月は変わる？

FPX-009 は両方とも子の刻です。紫微斗数に使う日付が2007年9月10日から11日に変わり、配置に使う月が七月から八月に進みます。

日付のある事例と、それに対応する配置。

[palace_reference](https://prcrecluse.github.io/fatepal/ja/datasets/#palace_reference) · [対応するプログラムを開く](https://prcrecluse.github.io/fatepal-mcp/ja/#FPX-009-A)

- ファイル · `fatepal-ziwei-palaces/reference.parquet`
- 行数 768 · 分割名 `test` · 構成名 `reference`
- 検索に使う項目 · `sample`
- 列名 · `sample`, `id`, `placementDate`, `hourIndex`, `rolledDate`, `lunarMonth`, `lunarDay`, `isLeap`, `leapRule`, `month`, `hour`, `life`, `body`, `wenchang`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 449**

- `sample` = `FPX-009-A`
- `id` = `ZW-07-00`
- `placementDate` = `2007-09-10`
- `month` = `7`
- `hour` = `子`
- `life` = `申`
- `body` = `申`
- `wenchang` = `戌`

**行番号 450**

- `sample` = `FPX-009-B`
- `id` = `ZW-08-00`
- `placementDate` = `2007-09-11`
- `month` = `8`
- `hour` = `子`
- `life` = `酉`
- `body` = `酉`
- `wenchang` = `戌`

**確認のポイント** · 旧暦に直す前に日付の切り替え時刻を確認します。この例では時計の表示は同じです。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

### 月と時辰のどちらを変えると文昌が移動する？

月が変わる FPX-009 では命宮と身宮が移動し、文昌は同じです。時辰が変わる FPX-025 では三つとも移動します。

一対の事例の配置 ID と位置が変わった項目。

[palace_charts](https://prcrecluse.github.io/fatepal/ja/datasets/#palace_charts) · [対応するプログラムを開く](https://prcrecluse.github.io/fatepal-mcp/ja/#FPX-009-A) · [FPX-025-A](https://prcrecluse.github.io/fatepal-mcp/ja/#FPX-025-A)

- ファイル · `fatepal-ziwei-palaces/chart_pairs.parquet`
- 行数 168 · 分割名 `test` · 構成名 `chart_pairs`
- 検索に使う項目 · `case`
- 列名 · `case`, `a_ref`, `b_ref`, `a_id`, `b_id`, `change`, `life_changed`, `body_changed`, `wenchang_changed`

主な項目のみ表示しています。行番号は配布版の Parquet ファイルの先頭を 1 として数えます。

**行番号 9**

- `case` = `FPX-009`
- `a_ref` = `449`
- `b_ref` = `450`
- `a_id` = `ZW-07-00`
- `b_id` = `ZW-08-00`
- `change` = `month`
- `life_changed` = `true`
- `body_changed` = `true`
- `wenchang_changed` = `false`

**行番号 25**

- `case` = `FPX-025`
- `a_ref` = `481`
- `b_ref` = `482`
- `a_id` = `ZW-01-01`
- `b_id` = `ZW-01-00`
- `change` = `hour`
- `life_changed` = `true`
- `body_changed` = `true`
- `wenchang_changed` = `true`

**確認のポイント** · a_ref と b_ref は日付付き参照表の1始まりの行番号です。Python では1を引いてください。

#### 同じ結果を再現する

ZIP を展開し、Python の datasets パッケージを用意します。該当する Parquet ファイルと同じディレクトリでこのコードを実行してください。手元のファイルを読み込み、行のインデックスを 0 から数えます。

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

## 表の結合方法

Rule Evidence の side は小文字です。Timing の行と結合するときは大文字に変換します。Chart Studies では、先に aliases の各要素を別々の行に展開してください。Birth Time Windows は別の ID 体系を使います。

## 出典と再利用

スクリプトの実行前に SHA256SUMS で配布ファイルを照合してください。第三者の著作物については、同梱の権利表記もご確認ください。

引用時にはデータセット名、バージョン、構成名、行を特定する項目の値、原典を記載してください。時刻に関わる結果には、タイムゾーンと計算設定も添えてください。

[NOTICE.md](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/NOTICE.md) · [Chart Lab](https://prcrecluse.github.io/fatepal/) · [ソースコード](https://github.com/PRCrecluse/fatepal)
