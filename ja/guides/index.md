# 札幌で同じ補正をしても、変わる柱が違うのはなぜ？

FatePal Chart Lab 1.5.0 · 札幌 · Asia/Tokyo

札幌の例では同じ41分53秒の補正でも、22時35分なら時柱が、23時35分なら日柱が変わります。

[計算結果 · JSON](https://prcrecluse.github.io/fatepal/ja/guides/example.json) · [解説のソース](https://github.com/PRCrecluse/fatepal/blob/main/README.ja.md)

[比較画面を開く（英語）](https://prcrecluse.github.io/fatepal/#case=FPX-025&lang=en)

FatePal Chart Lab では、時刻の設定を一つずつ変えて、**四柱推命（八字）・紫微斗数・西洋占星術**の計算結果を比べられます。比較画面で選べる言語は英語と中国語（簡体字・繁体字）です。ここでは日本語で出力の読み方を説明します。


2024年11月3日の札幌を想定し、東経141.35度、北緯43.06度で試します。日付は午前0時に切り替えます（`midnight: true`）。日本標準時（JST、UTC+09:00）から、経度差と均時差を反映した真太陽時に切り替えると、この日はどちらの例でも時刻が **41分53秒** 進みます。

| 記録した時刻 | 真太陽時 | 日柱（補正前 → 補正後） | 時柱（補正前 → 補正後） |
| --- | --- | --- | --- |
| 11月3日 22:35 | 11月3日 23:16:53 | 辛未 → 辛未 | 己亥 → 庚子 |
| 11月3日 23:35 | 11月4日 00:16:53 | 辛未 → 壬申 | 庚子 → 庚子 |

22:35 の例では、補正後の時刻が23時を過ぎ、亥の刻から子の刻に移ります。紫微斗数でも命宮の地支（`lifeBranch`）が子から亥に変わります。23:35 の例では、補正の前後とも子の刻です。午前0時をまたぐので、日柱と紫微斗数で星を配置する基準日（`ziweiDate`）が翌日のものになります。

[**八字・紫微斗数・西洋占星術のローカル MCP ツール**](https://prcrecluse.github.io/fatepal/ja/local-tools/) · [オフライン版を入手](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip) · [入力仕様](https://prcrecluse.github.io/fatepal/local-tools/tools.json)

[この都市の例を試す](https://prcrecluse.github.io/fatepal/ja/local-tools/#region) · `node check.mjs --city sapporo` · [全 18 件を検証](https://prcrecluse.github.io/fatepal/ja/local-tools/#start)

西洋占星術のアセンダント（上昇点）も確認しましょう。黄経を表す `ascendant` の値は、最初の例で **132.5744°**、次の例で **144.0899°** です。それぞれの例で補正前後の値は一致します。[計算コード](https://github.com/PRCrecluse/fatepal/blob/main/src/engines.mjs)をたどると、西洋占星術には補正前の日時と時差、同じ座標が渡されることが分かります。

**[主星のない宮にも四化はある？](https://prcrecluse.github.io/fatepal/ja/datasets/#ziwei_borrowing)** 夫妻宮を二つの命盤で比べ、借りた主星と、その宮にある四化を区別します。 [10 組のデータセットと 31 の表から選ぶ](https://prcrecluse.github.io/fatepal/ja/datasets/)。

[**一つの命盤から元の 10 表を調べるには？**](https://prcrecluse.github.io/fatepal/ja/case-rows/#FPX-025-B) FPX-025-B は紫微斗数で `FPX-001-A`、ハウスで `FPX-025-A` を参照します。別名をたどって 10 表の行番号を確認できます。

[**八字の時柱で紫微斗数の候補を絞れるのはいつ？**](https://prcrecluse.github.io/fatepal/ja/datasets/#mcp_checks) 命宮が丑、身宮が卯で、時柱が壬子の例です。時辰の区切りが未確認（[FPH-646](https://prcrecluse.github.io/fatepal/ja/datasets/#FPH-646)）または異なる場合（[FPH-074](https://prcrecluse.github.io/fatepal/ja/datasets/#FPH-074)）は、候補が2通り残ります。区切りが同じと仮定すると（[FPH-360](https://prcrecluse.github.io/fatepal/ja/datasets/#FPH-360)）、どちらも一致しません。 [ツールへのリクエストから元の命盤をたどる](https://prcrecluse.github.io/fatepal/ja/datasets/#trace=FPX-025-A-2-swap-shared) · [858件のリクエストを採点](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-Clock-Scoring-1.0.0.zip) · [全10組のデータをダウンロード](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

[**時計を戻す日に生まれると、命盤はどう変わる？**](https://prcrecluse.github.io/fatepal/ja/repeated-time/#repeat=FPX-050-0130-solar_00) 24回の時計の巻き戻しで、計1,320分が2回現れました。現地の時計では時柱に差がなく、真太陽時では624分で時柱が分かれました。時刻を選ぶと該当する章を読み比べられます。 [方法とデータ](https://github.com/PRCrecluse/fatepal/blob/main/experiments/repeated-time/README.md) · [オフライン版](https://github.com/PRCrecluse/fatepal/releases/download/repeated-time-v1.0.0/FatePal-Repeated-Time-1.0.0.zip)

**[どちらの時刻で調べても123分。重なるのは何分？](https://prcrecluse.github.io/fatepal/ja/datasets/#intervals)** 甲辰 丁卯 戊戌 庚申に一致する時刻は、標準時で調べても真太陽時で調べても計123分です。うち112分が重なるので、重複を除くと134分になります。 1900〜2099年 · 東経120度 · UTC+08:00 · 23時に日付を切り替え · 夏時間なし。

## 手元で確かめる

タイムゾーン情報を含む Node.js 20 以上と npm を用意し、[初回の準備](https://github.com/PRCrecluse/fatepal/blob/main/docs/places/README.md#run)に従って `main` ブランチの依存パッケージをインストールします。リポジトリのルートで、次のブロックを **Bash** にまとめて貼り付けてください。`female` は、大運の計算規則を選ぶために固定した仮の値です。

```bash
node src/cli.mjs time 2024-11-03T22:35 Asia/Tokyo
node src/cli.mjs time 2024-11-03T23:35 Asia/Tokyo

fatepal_sapporo() {
  printf '{"date":"2024-11-03","time":"%s","offset":9,
    "longitude":141.35,"latitude":43.06,"gender":"female",
    "solar":%s,"midnight":true}\n' "$1" "$2"
}
node src/cli.mjs compare <(fatepal_sapporo 22:35 false) <(fatepal_sapporo 22:35 true)
node src/cli.mjs compare <(fatepal_sapporo 23:35 false) <(fatepal_sapporo 23:35 true)
```

`time` の出力で、どちらも `status` が `unique`、`offset` が `+09:00` であることを確認します。`compare` の `changedInputs` が `["solar"]` なら、`left` が標準時、`right` が真太陽時です。`baziClock` を確かめてから `day` と `hour` を比べてください。補正済みの時刻を再入力すると、補正が二重にかかります。[入力仕様](https://github.com/PRCrecluse/fatepal/blob/main/docs/api.md#reproduce-a-chart) · [比較する項目](https://github.com/PRCrecluse/fatepal/blob/main/src/index.mjs)

## 同じ参照先なら、解釈も同じですか？

23:35 の例で、日支と時支の関係を調べます。上の関数を定義した同じ Bash で実行してください。

```bash
fatepal_sapporo 23:35 false | node src/cli.mjs relationship -
fatepal_sapporo 23:35 true | node src/cli.mjs relationship -
```

両方とも `selected[0].pointer` は `/interactions/3/id` です。これは各命式の `basis` の中で、どこを読めばよいかを示します。補正前は日支の未と時支の子による「害」です。補正後は年支の辰、日支の申、時支の子による「三合」に変わり、`other` には日支の申と時支の子の「半合」も残ります。

別の命式を比べるときは、参照先の番号に加えて `id` と `roles` を確認してください。こうした分類だけで人間関係の良し悪しは判断できません。[同じ地支が二度出る例（英語）](https://github.com/PRCrecluse/fatepal/blob/main/docs/relationship-reading.md)

## 公開例でもう一度比べる

```bash
node src/cli.mjs case FPX-025
node src/cli.mjs case FPX-001
```

[FPX-025](https://github.com/PRCrecluse/fatepal/blob/main/docs/guide.md#fpx-025) では、東経115度、UTC+08:00 で 01:04 が 00:31:26 に補正され、時柱が癸丑から壬子に変わります。[FPX-001](https://github.com/PRCrecluse/fatepal/blob/main/docs/guide.md#fpx-001) では、同じ UTC+08:00 で時刻を 23:55 に固定し、日付を切り替える時刻だけを午前0時から23時に変えます。[東京の例](https://github.com/PRCrecluse/fatepal/blob/main/docs/places/ja.md)でもこの設定を試せます。

札幌の2例は[公開データ168組](https://github.com/PRCrecluse/fatepal/blob/main/data/README.md)とは別の架空の入力です。結果は採用した流派や計算規則に依存します。これらの比較から占いの予測精度は判断できません。

## ローカルの MCP サーバーで解説の根拠を確かめる

札幌の 23:35 の例を [`local_relationship`（使い方は英語）](https://prcrecluse.github.io/fatepal/local-mcp/) で試すときは、上の関数が返す JSON を `input` に渡します。補正の前後で `selected[0].pointer` は同じでも、`selected[0].roles` は日支・時支の 2 件から年支を含む 3 件に増えます。

[リリースページ](https://github.com/PRCrecluse/fatepal/releases/tag/local-mcp-v1.5.0) から `FatePal-Local-MCP-1.5.0.zip` をダウンロードし、展開したフォルダーで Bash を開きます。`shasum` と Node.js 20 以上で、付属のサンプルを実行できます。

```bash
shasum -a 256 -c SHA256SUMS
node fatepal-local.mjs --allow-local-inputs < requests.jsonl
```

応答の `id` が 13 の例では、四柱推命の第 4 章の英文が同じでも、`fields` の `/pillars/hour/stemTenGod` は偏印から比肩に変わります。紫微斗数の [金輿扶駕の例（英語）](https://prcrecluse.github.io/fatepal/ziwei-rules/#lights-emperor) では、18:59 と 19:00 で満たす条件が入れ替わります。同じ命盤で両方を満たす必要があるため、判定はどちらも `miss` です。

各章には中国語の原文と、別途執筆した英語の解説があります。MCP クライアントが入力や結果を保存・転送するかどうかも確認してください。

## プライバシーと出典

依存パッケージの導入後は、[コマンドライン版](https://github.com/PRCrecluse/fatepal/blob/main/src/cli.mjs)をオフラインで使えます。実際の生年月日や座標をシェルの履歴に残さないようにし、入力を含むレポートは公開しないでください。

比較機能と検証例は FatePal contributors が作成しました。3種類の計算エンジンと中国語の解説の基になった規則は OpenFate によるものです。ソフトウェアは [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE)、[Chart Pairs](https://github.com/PRCrecluse/fatepal/blob/main/data/attribution.txt)・規則集・翻案した解説は [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) です。再配布の際は [NOTICE.md](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md) に従い、出典、ライセンス、変更点を明記してください。

## 子の刻なのに、時柱の照合で差が出るのはなぜ？

札幌の22時35分を真太陽時に直すと23時16分53秒です。[経度差と均時差の計算](https://fatepal.ai/ja/learn/calendar/mean-apparent-solar-time)を確認してから、次の四柱を[FatePalの入力チェック](https://fatepal.ai/ja/developers/examples)に貼り付けてください。

```text
甲辰 甲戌 辛未 庚子
```

表示された日干の辛から子の刻を求めると、照合結果は戊子です。この例では日柱を午前0時に切り替えますが、時干は23時から翌日の壬を使うため庚子になります。標準時23時35分の例を真太陽時に直すと翌日の0時16分53秒です。日柱が壬申に替わり、時柱は庚子のままで照合結果と一致します。

## 時刻や流派の違いを確かめる三つの例

- [四柱推命の生年月日を逆引き、1900〜2099年](https://prcrecluse.github.io/fatepal/ja/pillar-index/#qingming) 東経120度で真太陽時を使うと、甲辰 丁卯 戊戌 庚申に一致するのは2024年4月4日の3分間と2084年3月20日の2時間です。
- [四柱から時刻を逆引き](https://prcrecluse.github.io/fatepal/ja/reverse-bazi/)　東経120度、UTC+08:00の標準時で計算すると、1995年6月15日に「乙亥 壬午 丁丑 乙巳」となるのは09:00から10:59まで。09:37もその一つです。
- [紫微斗数の十二宮](https://prcrecluse.github.io/fatepal/ja/palaces/)　FPX-018のBでは官禄宮に主星がなくても文昌化科が残ります。対宮から借りる天機・天梁とは分けて確認できます。
- [ハウス方式を比較](https://prcrecluse.github.io/fatepal/ja/houses/)　台北の例では金星の黄経は変わりません。ホールサインでは第3ハウス、アセンダントを起点とするイコールハウスでは第2ハウスです。

札幌では、22時35分に太陽時の補正を加えると、四柱の時支や紫微斗数の命宮はどう変わるでしょうか。東京の例では、二つのハウスシステムで海王星のハウスだけが変わらない理由を確かめられます。いずれも架空の出生データを使った例です。

[FatePal.ai · Developer examples](https://fatepal.ai/en/developers/examples)

## 各地の例

- [한국어 · 부산](https://prcrecluse.github.io/fatepal/ko/guides/index.md)
- [Tiếng Việt · TP.HCM](https://prcrecluse.github.io/fatepal/vi/guides/index.md)
- [Bahasa Indonesia · Jakarta](https://prcrecluse.github.io/fatepal/id/guides/index.md)
- [Deutsch · Berlin](https://prcrecluse.github.io/fatepal/de/guides/index.md)
- [Português (Brasil) · Cuiabá](https://prcrecluse.github.io/fatepal/pt-br/guides/index.md)
- [Español · Las Palmas](https://prcrecluse.github.io/fatepal/es/guides/index.md)
- [Français · Brest](https://prcrecluse.github.io/fatepal/fr/guides/index.md)
- [Italiano · Napoli](https://prcrecluse.github.io/fatepal/it/guides/index.md)
