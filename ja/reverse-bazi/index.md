# 四柱から日時を逆引き

同じ八字になる時刻は、ほかにもあるでしょうか。指定した期間を1分ずつ調べ、一致した区間の両端で命式を計算し直します。

[逆引きツールを開く](https://prcrecluse.github.io/fatepal/ja/reverse-bazi/) · [English](https://prcrecluse.github.io/fatepal/reverse-bazi/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/reverse-bazi/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/reverse-bazi/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/reverse-bazi/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/reverse-bazi/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/reverse-bazi/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/reverse-bazi/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/reverse-bazi/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/reverse-bazi/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/reverse-bazi/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/reverse-bazi/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/reverse-bazi/index.md)

FatePal Pillar Index · [四柱推命の生年月日を逆引き、1900〜2099年 · 東経120度 · UTC+08:00 · 夏時間なし](https://prcrecluse.github.io/fatepal/ja/pillar-index/)

## 検索条件

年柱、月柱、日柱、時柱の順に干支を入力します。経度は−180度から180度までで、西経にはマイナスを付けます。タイムゾーンは固定の時差（例は +09:00、夏時間を含む）か地域名（例は Asia/Tokyo）のどちらかで指定してください。

開始と終了の両方を含みます。1901年から2098年までのうち、最長366日間です。 個別に調べる場合は、検索範囲内の時刻を分単位で指定してください。

検索範囲と個別に調べる時刻は、現地の時計の表示で指定します。四柱を求めるときは、計算に使う時刻の設定に従います。日付が変わるのは、その時計で午前0時または23時です。同じ時辰の途中でも、節入りで年柱や月柱が変わることがあります。

一致した区間は UTC 順です。時差、同じ時刻が現れる順番、候補数のどれかが変わると区間を分けます。各区間の両端と、個別に指定した計算可能な時刻で chart() を呼び、UTC、計算時刻、四柱を確かめます。関数に必要な性別と緯度には固定のテスト値を使います。この2項目はここでの四柱の計算には影響しません。

現地の時計に同じ時刻が2回現れても、時刻表示としては1回と数えます。対応する協定世界時（UTC）の時刻は2つです。時計が飛ばした時刻に対応する UTC はありません。

## 札幌の22時35分が子の刻に入るのはどんなとき？

2024年11月3日、札幌の東経141.35度の地点を想定します。日本標準時（JST、UTC+09:00）の22:00から翌日00:15まで、日付の切り替えは午前0時のまま、甲辰 甲戌 辛未 庚子 に一致する時刻を探します。

| 計算に使う時刻 | 最初の一致（JST） | 最後の一致（JST） |
| --- | --- | --- |
| 日本標準時 | 23:00 | 23:59 |
| 真太陽時 | 22:19 | 23:18 |

いずれも11月3日の60分間です。日本標準時の22:35では時柱が己亥です。経度差と均時差を反映すると真太陽時は23:16:53になり、時柱が庚子に変わります。この設定では22:35も候補に入ります。表に示すのは補正前の時計の読みです。

### 札幌の2通りを手元で確かめる（Bash）

ロックファイルどおりに依存パッケージを導入した FatePal のルートディレクトリで、Node.js 20 以上を使って次のコマンドを実行します。

```bash
node experiments/pillar-reverse/run.mjs <<'JSON'
{
  "pillars": "甲辰 甲戌 辛未 庚子",
  "from": "2024-11-03T22:00",
  "to": "2024-11-04T00:15",
  "timeZone": "Asia/Tokyo",
  "longitude": 141.35,
  "solar": false,
  "midnight": true,
  "probe": "2024-11-03T22:35"
}
JSON

node experiments/pillar-reverse/run.mjs <<'JSON'
{
  "pillars": "甲辰 甲戌 辛未 庚子",
  "from": "2024-11-03T22:00",
  "to": "2024-11-04T00:15",
  "timeZone": "Asia/Tokyo",
  "longitude": 141.35,
  "solar": true,
  "midnight": true,
  "probe": "2024-11-03T22:35"
}
JSON
```

## 計算例

1995年6月15日、東経120度、UTC+08:00 の例です。現地の09:37は真太陽時で09:36:44です。日付は23時に切り替え、乙亥 壬午 丁丑 乙巳 に一致する時刻を探します。

```json
{
  "pillars": "乙亥 壬午 丁丑 乙巳",
  "from": "1995-06-15T08:30",
  "to": "1995-06-15T11:30",
  "longitude": 120,
  "solar": false,
  "midnight": false,
  "offset": 8,
  "probe": "1995-06-15T09:37"
}
```

### 区間の両端で命式を再計算

| 現地時刻 | UTC | 計算に使った時刻 | 四柱 |
| --- | --- | --- | --- |
| 1995-06-15 09:00 | 1995-06-15 01:00:00Z | 1995-06-15 09:00:00 | 乙亥 壬午 丁丑 乙巳 |
| 1995-06-15 10:59 | 1995-06-15 02:59:00Z | 1995-06-15 10:59:00 | 乙亥 壬午 丁丑 乙巳 |

## 条件を変えるとどうなる？

### わずか16秒の差で、最初の候補が1分動く

| 四柱の計算に使う時刻 | 一致する現地時刻 | 09:37の計算時刻 |
| --- | --- | --- |
| 現地時刻 | 09:00–10:59 | 09:37:00 |
| 真太陽時 | 09:01–11:00 | 09:36:44 |

照合するのは各分の0秒です。1995年の1年間を現地時刻で検索し、毎時ちょうどに限ると09:00と10:00の2件です。分単位では120件あります。四柱だけを見ても、例に選んだ09:37を優先する根拠はありません。

### 01:30が2度あるのはなぜ？

2024年11月3日のニューヨークでは、01:30が2回ありました。現地の時計を使うと、どちらも甲辰 甲戌 辛未 己丑 になります。西経74.006度で真太陽時に直すと、1回目の時柱だけが変わります。

| UTC との時差 | UTC | 真太陽時 | 時柱 |
| --- | --- | --- | --- |
| UTC−04:00 | 05:30 | 00:50:27 | 戊子 |
| UTC−05:00 | 06:30 | 01:50:27 | 己丑 |

00:30から03:15までの間で、現地時刻を使うと一致する時刻表示は120件、対応する UTC の時刻は180件です。真太陽時を使うとそれぞれ100件と120件です。同じ年の3月10日には02:30が飛ばされました。時差を固定すると、時計のこうした変更を検出できません。

## タイムゾーンデータと精度

ブラウザーに組み込まれた過去の時差データを使います。バージョン番号は取得できず、端末によって結果が異なることがあります。再計算時に同じバージョンを指定したい場合は、コマンドラインで requiredTzdb を使ってください。各時刻の前後36時間を30分間隔で調べるため、ごく短い期間だけ使われた時差を見落とす可能性があります。

計算できる時差は UTC−12 から UTC+14 までの分単位です。秒を含む過去の時差は丸めず、その時刻の命式は計算しません。経度や地域は入力された値を使い、所在地との整合性は確認しません。ある分の0秒に一致しても、その後の秒まで一致するとは限りません。

## オフライン利用とプライバシー

入力前に元の HTML ファイルを保存すれば、オフラインで使えます。計算はブラウザーのバックグラウンドで行います。画面を共有する場合は、使い終わったら入力を消してください。言語、Markdown、ソースコードへのリンクで別のページに移動しても、入力値は引き継がれません。

例はすべて架空のものです。暦の上で一致しても、出生時刻を分単位で決めたり、個人を特定したりすることはできません。暦や文化を学ぶためにご利用ください。

## 1年間の検索例を再現する

ロックファイルどおりに依存パッケージを導入した FatePal のルートディレクトリで、Node.js 20 以上を使って次のコマンドを実行します。

```sh
node experiments/pillar-reverse/run.mjs < experiments/pillar-reverse/example.json
node experiments/pillar-reverse/verify.mjs
```

## 出典とオープンソースの表記

FatePal の開発者が OpenFate の1時間刻みの検索例を1分刻みに拡張し、各区間の両端で命式を再計算しています。コードのライセンスは MIT です。例、解説、改変した命式の項目には CC BY 4.0 が適用されます。

FatePal Chart Lab 1.5.0 · OpenFate Engineering / OpenFate · BaZi Engine 2.2.0 · True Solar Time 4.0.2 · 6tail / lunar-javascript 1.7.7

- [ソースコード · reversePillars](https://github.com/PRCrecluse/fatepal/tree/main/experiments/pillar-reverse)
- [計算例の記録](https://github.com/PRCrecluse/fatepal/blob/main/experiments/pillar-reverse/observations.json)
- [札幌の元の計算例（日本語）](https://github.com/PRCrecluse/fatepal/blob/main/README.ja.md)
- [OpenFate MCP 0.8.0](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L138-L184)
- [FatePal · NOTICE](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)
- [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [出生時刻の幅を比較する（英語）](https://prcrecluse.github.io/fatepal/birth-time/)
