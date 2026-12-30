# 八字と紫微斗数を手元の MCP で検証 · FatePal

八字（四柱推命）、紫微斗数、西洋占星術のツールが 18 種類あります。Node.js で例を実行し、解説の根拠を出力項目ごとに確かめられます。

[ツールガイド](https://prcrecluse.github.io/fatepal/ja/local-tools/) · [オフライン版を入手](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip) · [JSON](https://prcrecluse.github.io/fatepal/local-tools/catalog.json) · [入力仕様](https://prcrecluse.github.io/fatepal/local-tools/tools.json)

## 出生時刻を 1 分ずつずらすとどうなる？

2024 年 4 月 4 日、東経 120°、UTC+08:00 で真太陽時を使います。候補は 10 通り。仕事を振り返る文は 3 種類あり、最後の問いは文が同じでも根拠が毎分変わります。

前回の引き継ぎで、どの作業が注目されましたか？

- A · 15:00–15:02 · 限られた資源を配分する / 信頼できる手引きで判断を確かめる
- B · 15:03–15:05 · 他の人が使える下書きを作る / 信頼できる手引きで判断を確かめる
- C · 15:06–15:09 · 他の人が使える下書きを作る / 同僚と作業を半分ずつ分ける

[この例を見る](https://prcrecluse.github.io/fatepal/ja/local-tools/#local_birth_time_report)

## プライバシーと注意点

例はすべて架空です。サーバーはオフラインで動きますが、クライアントが内容を保存、転送することがあります。信頼できるものを使い、本人の同意を得て氏名は省いてください。命盤は文化的な考察に使い、出生時刻の特定や将来の予測には使わないでください。

## 札幌で時刻を補正すると、どの柱が変わる？

札幌 · 2024-11-03 · Asia/Tokyo

22:35 は真太陽時で 23:16:53 になり、時柱が己亥から庚子に変わります。23:35 は翌日の 00:16:53 になり、時柱は庚子のまま日柱が辛未から壬申に移ります。

| 記録と設定 | 八字の時刻 | 四柱 | 命宮 |
| --- | --- | --- | --- |
| 22:35 · 標準時 | 22:35:00 | 甲辰 甲戌 辛未 己亥 | 子 |
| 22:35 · 真太陽時 | 23:16:53 | 甲辰 甲戌 辛未 庚子 | 亥 |
| 23:35 · 標準時 | 23:35:00 | 甲辰 甲戌 辛未 庚子 | 亥 |
| 23:35 · 真太陽時 | 2024-11-04 00:16:53 | 甲辰 甲戌 壬申 庚子 | 亥 |

この都市の例を試す

```sh
node check.mjs --city sapporo
```

[計算の解説を読む](https://prcrecluse.github.io/fatepal/ja/guides/) · [再生用ファイル · JSONL](https://prcrecluse.github.io/fatepal/local-tools/cities/sapporo.jsonl) · [リクエスト · JSON](https://prcrecluse.github.io/fatepal/local-tools/cities.json) · [コードとサンプルデータ](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/guides/cities.mjs)

## 使い方

ZIP を展開したフォルダーでターミナルを開き、Node.js 20 以降で例を 1 件ずつ、またはまとめて実行します。追加パッケージや API キーは不要です。

1 件試す

```sh
node check.mjs local_birth_time_report
```

全 18 件を検証

```sh
node check.mjs
```

パスの起点は result.structuredContent です。件数は配列の長さです。コマンドで構造化された結果全体を確認できます。出力の言語はリクエストと計算エンジンに従います。全 71 項目の検証対象は掲載例です。

## ツールを選ぶ

最初のオプションで入力を明示的に許可すると、基本の 7 ツールが使えます。必要なグループを追加してください。stdio クライアントには Node と fatepal.mjs の絶対パスを指定し、各オプションを別々の引数として渡します。このページはコマンドを表示するだけです。

```sh
node fatepal.mjs --allow-local-inputs
```

- 基本の命盤 (7) · `--allow-local-inputs`
- 個人レポートの比較 (+1) · `--allow-personal-reports`
- 命盤の検証 (+3) · `--allow-chart-studies`
- 運期と時刻 (+6) · `--allow-timing`
- 出生時刻が不明な場合 (+1) · `--allow-birth-time-report`

## 基本の命盤

### 01 · ニューヨークの 01:30 はいつ？

2021 年 11 月 7 日の 01:30 は 2 回あり、UTC では 05:30 と 06:30 です。時差を裏付ける資料がなければ両方を残します。

[`local_resolve_time`](https://prcrecluse.github.io/fatepal/ja/local-tools/#local_resolve_time)

1 件試す

```sh
node check.mjs local_resolve_time
```

期待する出力 · `result.structuredContent`

- `/status` → `"fold"`
- `/candidates/0/utc` → `"2021-11-07T05:30:00Z"`
- `/candidates/1/utc` → `"2021-11-07T06:30:00Z"`

リクエスト

```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "local_resolve_time",
    "arguments": {
      "local": "2021-11-07T01:30",
      "timeZone": "America/New_York"
    }
  }
}
```

最小構成のコマンド

```sh
node fatepal.mjs --allow-local-inputs
```

[元の入力行 5](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L5) · [再生用ファイル · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_resolve_time.jsonl)

### 02 · 出生情報なしで紫微斗数の章を探せる？

目録には 13 章と 83 個のルール ID があります。第 1 章の ID は life です。目録の取得に出生情報は要りません。

[`local_catalog`](https://prcrecluse.github.io/fatepal/ja/local-tools/#local_catalog)

1 件試す

```sh
node check.mjs local_catalog
```

期待する出力 · `result.structuredContent`

- `/system` → `"ziwei"`
- 件数 `/chapters` → `13`
- 件数 `/rules` → `83`
- `/chapters/0/id` → `"life"`

リクエスト

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_catalog",
    "arguments": {
      "system": "ziwei"
    }
  }
}
```

最小構成のコマンド

```sh
node fatepal.mjs --allow-local-inputs
```

[元の入力行 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L4) · [再生用ファイル · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_catalog.jsonl)

### 03 · 先に来る 01:30 を選ぶと？

UTC−04:00 で最初の時刻を指定できます。四柱は辛丑・戊戌・己未・乙丑、命宮は戌、アセンダントは乙女座です。

[`local_chart`](https://prcrecluse.github.io/fatepal/ja/local-tools/#local_chart)

1 件試す

```sh
node check.mjs local_chart
```

期待する出力 · `result.structuredContent`

- `/zoneChecks/input/occurrence` → `1`
- `/summary/pillars` → `"辛丑 戊戌 己未 乙丑"`
- `/summary/lifeBranch` → `"戌"`
- `/summary/ascendantSign` → `"Virgo"`

リクエスト

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "local_chart",
    "arguments": {
      "input": {
        "date": "2021-11-07",
        "time": "01:30",
        "gender": "female",
        "longitude": -74.006,
        "latitude": 40.7128,
        "offset": -4,
        "solar": false,
        "midnight": true,
        "timeZone": "America/New_York"
      },
      "includeClocks": true,
      "includeCycle": true
    }
  }
}
```

最小構成のコマンド

```sh
node fatepal.mjs --allow-local-inputs
```

[元の入力行 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L7) · [再生用ファイル · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_chart.jsonl)

### 04 · 第 1 章に二つの星が出る理由は？

丑の命宮に太陽と太陰が入ります。引用先の地支と星の一覧を確認すると、解説に使われたルールをたどれます。

[`local_chapter`](https://prcrecluse.github.io/fatepal/ja/local-tools/#local_chapter)

1 件試す

```sh
node check.mjs local_chapter
```

期待する出力 · `result.structuredContent`

- `/chapter` → `1`
- `/fields/~1palaces~111~1branch` → `"丑"`
- `/fields/~1palaces~111~1stars` → `["太陽","太陰"]`
- `/rule` → `"zw.life.seat.太陽+太陰.change"`

リクエスト

```json
{
  "jsonrpc": "2.0",
  "id": 7,
  "method": "tools/call",
  "params": {
    "name": "local_chapter",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "time": "09:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "system": "ziwei",
      "chapter": 1,
      "language": "both"
    }
  }
}
```

最小構成のコマンド

```sh
node fatepal.mjs --allow-local-inputs
```

[元の入力行 8](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L8) · [再生用ファイル · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_chapter.jsonl)

### 05 · グランドトラインは成立する？

該当する組み合わせは 0 件です。最も近い候補でも 3 項目が条件を満たしていません。失敗した判定を個別に確認できます。

[`local_rule`](https://prcrecluse.github.io/fatepal/ja/local-tools/#local_rule)

1 件試す

```sh
node check.mjs local_rule
```

期待する出力 · `result.structuredContent`

- `/result/id` → `"grand-trine"`
- `/result/status` → `"miss"`
- 件数 `/result/instances` → `0`
- 件数 `/evidence/failedChecks` → `3`

リクエスト

```json
{
  "jsonrpc": "2.0",
  "id": 8,
  "method": "tools/call",
  "params": {
    "name": "local_rule",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "time": "09:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "system": "western",
      "rule": "grand-trine"
    }
  }
}
```

最小構成のコマンド

```sh
node fatepal.mjs --allow-local-inputs
```

[元の入力行 9](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L9) · [再生用ファイル · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_rule.jsonl)

### 06 · 対人関係の問いはどの地支に基づく？

日支の丑と時支の未が冲の関係です。参照先は一人の命盤内の組み合わせで、二人の相性は評価しません。

[`local_relationship`](https://prcrecluse.github.io/fatepal/ja/local-tools/#local_relationship)

1 件試す

```sh
node check.mjs local_relationship
```

期待する出力 · `result.structuredContent`

- `/rule/ruleId` → `"day-hour-clash"`
- `/selected/0/id` → `"CLASH:day:丑|hour:未"`
- `/selected/0/pointer` → `"/interactions/0/id"`

リクエスト

```json
{
  "jsonrpc": "2.0",
  "id": 11,
  "method": "tools/call",
  "params": {
    "name": "local_relationship",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "time": "13:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      }
    }
  }
}
```

最小構成のコマンド

```sh
node fatepal.mjs --allow-local-inputs
```

[元の入力行 12](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L12) · [再生用ファイル · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_relationship.jsonl)

### 07 · 根拠が変わっても解説文が同じ場合はある？

09:37 から 13:37 に変えると、八字の恋愛の章では英語の本文が同じまま、参照先のパスと値がともに変わります。

[`local_compare_chapter`](https://prcrecluse.github.io/fatepal/ja/local-tools/#local_compare_chapter)

1 件試す

```sh
node check.mjs local_compare_chapter
```

期待する出力 · `result.structuredContent`

- `/id` → `"love"`
- `/readings/en/kind` → `"evidence-only"`
- `/readings/en/changed/reading` → `false`
- `/readings/en/changed/evidence` → `true`

リクエスト

```json
{
  "jsonrpc": "2.0",
  "id": 13,
  "method": "tools/call",
  "params": {
    "name": "local_compare_chapter",
    "arguments": {
      "left": {
        "date": "1995-06-15",
        "time": "09:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "right": {
        "date": "1995-06-15",
        "time": "13:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "system": "bazi",
      "chapter": 4,
      "language": "en"
    }
  }
}
```

最小構成のコマンド

```sh
node fatepal.mjs --allow-local-inputs
```

[元の入力行 14](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L14) · [再生用ファイル · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_compare_chapter.jsonl)

## 個人レポートの比較

### 08 · 日付の切り替えを 0 時から 23 時に変えると？

23:36 という同じ時点で仕事のレポートを比較します。5 項目が共通し、5 項目が変わります。日干は壬から癸に移ります。

[`local_personal_report`](https://prcrecluse.github.io/fatepal/ja/local-tools/#local_personal_report)

1 件試す

```sh
node check.mjs local_personal_report
```

期待する出力 · `result.structuredContent`

- `/comparison/changedInputs` → `["midnight"]`
- 件数 `/comparison/stable` → `5`
- 件数 `/comparison/changed` → `5`
- `/comparison/changed/0` → `"日干 · 壬 → 癸"`

リクエスト

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_personal_report",
    "arguments": {
      "topic": "work",
      "language": "zh-CN",
      "left": {
        "date": "2016-06-19",
        "time": "23:36",
        "gender": "male",
        "longitude": 120,
        "latitude": 30.25,
        "offset": 8,
        "solar": false,
        "midnight": true
      },
      "right": {
        "date": "2016-06-19",
        "time": "23:36",
        "gender": "male",
        "longitude": 120,
        "latitude": 30.25,
        "offset": 8,
        "solar": false,
        "midnight": false
      }
    }
  }
}
```

最小構成のコマンド

```sh
node fatepal.mjs --allow-local-inputs --allow-personal-reports
```

[元の入力行 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-personal-report.jsonl#L4) · [再生用ファイル · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_personal_report.jsonl)

## 命盤の検証

### 09 · 指定した四柱と一致するのは何分間？

08:30 から 11:30 まで両端を含む 181 分のうち 120 分です。0 から数えた 30 から 149 までが 09:00 から 10:59 に当たります。

[`local_reverse_pillars`](https://prcrecluse.github.io/fatepal/ja/local-tools/#local_reverse_pillars)

1 件試す

```sh
node check.mjs local_reverse_pillars
```

期待する出力 · `result.structuredContent`

- `/coverage/checked` → `181`
- `/coverage/matchingMinutes` → `120`
- `/matches/0/fromMinute` → `30`
- `/matches/0/toMinute` → `149`

リクエスト

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_reverse_pillars",
    "arguments": {
      "input": {
        "pillars": "乙亥 壬午 丁丑 乙巳",
        "from": "1995-06-15T08:30",
        "to": "1995-06-15T11:30",
        "longitude": 120,
        "solar": false,
        "midnight": false,
        "offset": 8,
        "probe": "1995-06-15T09:37"
      },
      "language": "en"
    }
  }
}
```

最小構成のコマンド

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[元の入力行 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L4) · [再生用ファイル · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_reverse_pillars.jsonl)

### 10 · 命宮と身宮は同じ宮にある？

どちらのインデックスも 4 です。配列の先頭は 0 なので 5 番目を見ると、地支は午、主星は七殺です。

[`local_ziwei_palaces`](https://prcrecluse.github.io/fatepal/ja/local-tools/#local_ziwei_palaces)

1 件試す

```sh
node check.mjs local_ziwei_palaces
```

期待する出力 · `result.structuredContent`

- `/lifePalaceIndex` → `4`
- `/bodyPalaceIndex` → `4`
- `/palaces/4/branch` → `"午"`
- `/palaces/4/majorStars/0/name` → `"七殺"`

リクエスト

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "local_ziwei_palaces",
    "arguments": {
      "input": {
        "date": "2016-06-19",
        "time": "23:36",
        "gender": "male",
        "longitude": 120,
        "latitude": 30.25,
        "offset": 8,
        "solar": false,
        "midnight": true
      },
      "language": "en"
    }
  }
}
```

最小構成のコマンド

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[元の入力行 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L7) · [再生用ファイル · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_ziwei_palaces.jsonl)

### 11 · ハウス方式を変えると金星は動く？

金星の黄経は一定です。第 1 ハウスの起点が異なるので、ホールサインでは第 3 ハウス、イコールでは第 2 ハウスに入ります。

[`local_compare_houses`](https://prcrecluse.github.io/fatepal/ja/local-tools/#local_compare_houses)

1 件試す

```sh
node check.mjs local_compare_houses
```

期待する出力 · `result.structuredContent`

- `/trace/body` → `"Venus"`
- `/trace/wholeSign/house` → `3`
- `/trace/equal/house` → `2`
- `/trace/changed` → `true`

リクエスト

```json
{
  "jsonrpc": "2.0",
  "id": 9,
  "method": "tools/call",
  "params": {
    "name": "local_compare_houses",
    "arguments": {
      "input": {
        "datetime": "2024-04-09T02:00:00+08:00",
        "latitude": 25.033,
        "longitude": 121.5654
      },
      "language": "en",
      "body": "Venus"
    }
  }
}
```

最小構成のコマンド

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[元の入力行 10](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L10) · [再生用ファイル · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_compare_houses.jsonl)

## 運期と時刻

### 12 · 2002 年の計算が三つに分かれるのはなぜ？

流年が辛巳から壬午に移った後、最初の大運である癸未が始まります。二つの境目があるため、年内を 3 区間に分けて読みます。

[`local_luck_cycle`](https://prcrecluse.github.io/fatepal/ja/local-tools/#local_luck_cycle)

1 件試す

```sh
node check.mjs local_luck_cycle
```

期待する出力 · `result.structuredContent`

- `/study/bazi/status` → `"CALCULATED"`
- `/study/bazi/first/ganZhi` → `"癸未"`
- `/study/bazi/first/version` → `"DAYUN_SECOND_V2"`
- 件数 `/study/bazi/segments` → `3`

リクエスト

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_luck_cycle",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "query": {
        "year": 2002,
        "termOffset": 8
      }
    }
  }
}
```

最小構成のコマンド

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[元の入力行 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L4) · [再生用ファイル · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_luck_cycle.jsonl)

### 13 · 2025 年 8 月 8 日の流月はどこを見る？

数え年 31 歳の例で流月のインデックスは 9、干支は癸未です。同じ番号の本命盤の宮とは区別して読みます。

[`local_ziwei_timing`](https://prcrecluse.github.io/fatepal/ja/local-tools/#local_ziwei_timing)

1 件試す

```sh
node check.mjs local_ziwei_timing
```

期待する出力 · `result.structuredContent`

- `/study/ziwei/nominalAge` → `31`
- `/study/ziwei/layers/monthly/index` → `9`
- `/study/ziwei/layers/monthly/stem` → `"癸"`
- `/study/ziwei/layers/monthly/branch` → `"未"`

リクエスト

```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "local_ziwei_timing",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "date": "2025-08-08",
      "language": "zh-TW"
    }
  }
}
```

最小構成のコマンド

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[元の入力行 5](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L5) · [再生用ファイル · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_ziwei_timing.jsonl)

### 14 · 運行中の太陽は出生図の木星に近づいている？

はい。合のオーブに入っており、位相は applying です。二つの天体の角距離は縮まっています。

[`local_transit_aspects`](https://prcrecluse.github.io/fatepal/ja/local-tools/#local_transit_aspects)

1 件試す

```sh
node check.mjs local_transit_aspects
```

期待する出力 · `result.structuredContent`

- `/study/western/rows/0/id` → `"Sun:conjunction:Jupiter"`
- `/study/western/rows/0/inOrb` → `true`
- `/study/western/rows/0/phase` → `"applying"`

リクエスト

```json
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "local_transit_aspects",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "target": {
        "date": "2002-12-01",
        "time": "13:00:00",
        "offset": 8,
        "transit": "Sun",
        "natal": "Jupiter",
        "aspect": "conjunction",
        "orb": 6
      },
      "language": "en"
    }
  }
}
```

最小構成のコマンド

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[元の入力行 6](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L6) · [再生用ファイル · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_transit_aspects.jsonl)

### 15 · 出生時刻を 4 時間ずらしても一致する項目は？

09:37 と 13:37 では四柱と紫微斗数の流月の番号が異なります。最初の大運と選んだアスペクトは一致します。

[`local_timing_report`](https://prcrecluse.github.io/fatepal/ja/local-tools/#local_timing_report)

1 件試す

```sh
node check.mjs local_timing_report
```

期待する出力 · `result.structuredContent`

- `/study/equal/pillars` → `false`
- `/study/equal/firstCycle` → `true`
- `/study/equal/monthlyIndex` → `false`
- `/study/equal/aspect` → `true`

リクエスト

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "local_timing_report",
    "arguments": {
      "left": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "right": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "13:37"
      },
      "target": {
        "date": "2002-12-01",
        "time": "13:00:00",
        "offset": 8,
        "transit": "Sun",
        "natal": "Jupiter",
        "aspect": "conjunction",
        "orb": 6
      },
      "language": "zh-CN"
    }
  }
}
```

最小構成のコマンド

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[元の入力行 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L7) · [再生用ファイル · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_timing_report.jsonl)

### 16 · 大運と流年の両方が必要な組み合わせはある？

六つの位置から得た 9 件のうち、インデックス 5 の 1 件です。同じ地支でも位置を分けて数えます。

[`local_branch_interactions`](https://prcrecluse.github.io/fatepal/ja/local-tools/#local_branch_interactions)

1 件試す

```sh
node check.mjs local_branch_interactions
```

期待する出力 · `result.structuredContent`

- 件数 `/study/branchStudy/supplied` → `6`
- 件数 `/study/branchStudy/interactions` → `9`
- 件数 `/study/branchStudy/indices/joint` → `1`
- `/study/branchStudy/indices/joint/0` → `5`

リクエスト

```json
{
  "jsonrpc": "2.0",
  "id": 9,
  "method": "tools/call",
  "params": {
    "name": "local_branch_interactions",
    "arguments": {
      "branches": {
        "yearBranch": "亥",
        "monthBranch": "午",
        "dayBranch": "丑",
        "hourBranch": "未",
        "dayunBranch": "未",
        "annualBranch": "午"
      },
      "language": "zh-CN"
    }
  }
}
```

最小構成のコマンド

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[元の入力行 10](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L10) · [再生用ファイル · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_branch_interactions.jsonl)

### 17 · 同じ分でも立運の時刻は変わる？

09:37 の 60 秒を調べると、四柱はすべて同じですが、大運の開始時刻は 60 通りあります。分だけでは一つに絞れません。

[`local_bazi_seconds`](https://prcrecluse.github.io/fatepal/ja/local-tools/#local_bazi_seconds)

1 件試す

```sh
node check.mjs local_bazi_seconds
```

期待する出力 · `result.structuredContent`

- `/study/precision/counts/seconds` → `60`
- `/study/precision/counts/calculated` → `60`
- `/study/precision/counts/distinctPillars` → `1`
- `/study/precision/counts/distinctOnsets` → `60`

リクエスト

```json
{
  "jsonrpc": "2.0",
  "id": 14,
  "method": "tools/call",
  "params": {
    "name": "local_bazi_seconds",
    "arguments": {
      "birth": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "language": "zh-CN",
      "includeClocks": true
    }
  }
}
```

最小構成のコマンド

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[元の入力行 15](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L15) · [再生用ファイル · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_bazi_seconds.jsonl)

## 出生時刻が不明な場合

### 18 · 15:00 から 15:09 の間で変わらない問いは？

仕事を振り返る文は 15:03 と 15:06 に変わります。最後の問いは文が 1 種類で、根拠は 10 通りです。長さや反復から出生時刻を推定することはできません。

[`local_birth_time_report`](https://prcrecluse.github.io/fatepal/ja/local-tools/#local_birth_time_report)

1 件試す

```sh
node check.mjs local_birth_time_report
```

期待する出力 · `result.structuredContent`

- `/coverage/calculated` → `10`
- `/prompts/1/id` → `"finding"`
- `/prompts/1/distinct` → `3`
- `/prompts/4/id` → `"check2"`
- `/prompts/4/distinct` → `1`
- `/prompts/4/bases` → `10`

リクエスト

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_birth_time_report",
    "arguments": {
      "input": {
        "date": "2024-04-04",
        "offset": 8,
        "latitude": 30.25,
        "longitude": 120,
        "gender": "female",
        "solar": true,
        "midnight": false,
        "from": "15:00",
        "to": "15:09"
      },
      "topic": "work",
      "language": "zh-CN",
      "line": "finding"
    }
  }
}
```

最小構成のコマンド

```sh
node fatepal.mjs --allow-local-inputs --allow-birth-time-report
```

[元の入力行 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-birth-time-report.jsonl#L4) · [再生用ファイル · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_birth_time_report.jsonl)

## 引用方法

引用にはツール名、該当バージョンの入力行と出力項目を添えてください。比較ではタイムゾーンと日付の切り替え方も記録します。配布版は 1.0.0、サーバーが返す共通アプリのバージョンは 1.5.0 です。

[出典とライセンス](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/local-tools/NOTICE.md) · [検証方法](https://github.com/PRCrecluse/fatepal/tree/local-guide-v1.0.0/web/local-tools) · [ツールガイド · JSON](https://prcrecluse.github.io/fatepal/local-tools/answers.json) · [再生用ファイル · 18](https://prcrecluse.github.io/fatepal/local-tools/requests.jsonl) · [開発者ガイド](https://fatepal.ai/ja/developers) · [データセット](https://prcrecluse.github.io/fatepal/ja/datasets/) · [MCP 2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle) · [stdio](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports) · [tools/call](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)

## 言語

[English](https://prcrecluse.github.io/fatepal/local-tools/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/local-tools/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/local-tools/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/local-tools/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/local-tools/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/local-tools/index.md) · [Português do Brasil](https://prcrecluse.github.io/fatepal/pt-br/local-tools/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/local-tools/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/local-tools/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/local-tools/index.md)
