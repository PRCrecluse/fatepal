# ホールサインとイコールハウス

UTCの日時と緯度・経度を入力し、同じホロスコープでホールサインとイコールハウスを比較できます。10天体のハウスと12のカスプを表示し、場所がわからない場合は地心黄経を計算します。計算はブラウザー内で完結します。

[ホールサインとイコールハウスの比較計算 · FatePal](https://prcrecluse.github.io/fatepal/ja/houses/) · [English](https://prcrecluse.github.io/fatepal/houses/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/houses/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/houses/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/houses/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/houses/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/houses/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/houses/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/houses/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/houses/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/houses/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/houses/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/houses/index.md)

現地時刻をUTCに直し、日付も確認してください。時計を戻す日に同じ時刻が2回ある場合は、どちらかを先に確かめます。 このページ内で計算します。入力内容を保存したり、URLに含めたりしません。

## 台北 · 金星が1つ前のハウスに入るのはなぜ？

台北の2024年4月9日午前2時（UTC+08:00）は、UTCでは前日の4月8日18:00:00です。北緯25.033°、東経121.5654°でのアセンダントの黄経は307.73473863°、みずがめ座の7.73473863°です。ホールサインではみずがめ座の始点の300°、イコールハウスではアセンダントが第1ハウスの始点になります。

金星の黄経はどちらも4.42743609°です。ホールサインの第3ハウスは0°から始まります。イコールハウスの第2ハウスは337.73473863°から0°をまたいで7.73473863°の直前まで続くので、金星はこの区間に入ります。冥王星は第1ハウスから第12ハウスへ移り、他の8天体のハウスは変わりません。

| 天体 | 黄経 | サイン | ホールサイン | イコール |
| --- | --- | --- | --- | --- |
| 太陽 | 19.386169234202555° | おひつじ座 | 3 | 3 |
| 月 | 19.183407417781382° | おひつじ座 | 3 | 3 |
| 水星 | 24.804845298367695° | おひつじ座 | 3 | 3 |
| 金星 | 4.427436087322974° | おひつじ座 | 3 | 2 |
| 火星 | 343.0402106413709° | うお座 | 2 | 2 |
| 木星 | 49.04157185247101° | おうし座 | 4 | 4 |
| 土星 | 344.45219616504414° | うお座 | 2 | 2 |
| 天王星 | 51.170277139901884° | おうし座 | 4 | 4 |
| 海王星 | 358.1927736424227° | うお座 | 2 | 2 |
| 冥王星 | 301.9671437120037° | みずがめ座 | 1 | 12 |

アセンダント 307.7347386321086° · MC（ミッドヘブン） 231.47417551575214°

### 12ハウスのカスプ

おひつじ座の0°から測った黄経です。各区間は始点を含み、終点を含みません。

| ハウス | ホールサイン | イコール |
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

### 金星 · 参照フィールド

traceのパスはJSON全体の先頭が起点です。chart内のアスペクトの参照先はchartが起点です。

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

## 東京で海王星だけハウスが変わらないのはなぜ？

東京の計算例は北緯35.6812°、東経139.7671°、2024年4月9日午前3時（日本標準時、UTC+09:00）です。入力するのは前日の4月8日18:00 UTCで、台北の例と同じ瞬間です。

アセンダントはみずがめ座の25.397166°です。海王星はうお座の28.192773°にあり、イコールハウスの第2カスプをすでに過ぎています。海王星だけが第2ハウスに残り、他の9天体は1つ前のハウスに入ります。

### 東京 03:00

2024-04-09T03:00:00+09:00 = 2024-04-08T18:00:00Z

- アセンダント · 325.3971660862776°

- 海王星 · 黄経 · 358.1927736424227°

- ホールサイン → イコール · 2 → 2

- 変化あり · 9 / 10

```
printf '%s\n' '{"datetime":"2024-04-08T18:00:00Z","latitude":35.6812,"longitude":139.7671}' | node experiments/house-comparison/run.mjs --trace Neptune
```

## ハウスの求め方

天体とアセンダントが、それぞれのサインの始点から何度進んでいるかを比べます。天体の度数のほうが小さければ、イコールハウスでは1つ前のハウスに入ります。第1の前は第12です。カスプ付近では表示桁数を減らす前の数値で確認してください。

Aはアセンダントの黄経、Lは天体の黄経、hは1から12までのハウス番号です。角度の単位は度です。地平線と黄道が東側で交わる点をアセンダントとします。MC（ミッドヘブン）は別に計算するため、第10ハウスのカスプと一致しない場合があります。

```
wrap(x) = ((x % 360) + 360) % 360
ホールサイン · B = 30 × floor(A / 30)
イコール · B = A
cusp(h) = wrap(B + 30 × (h − 1))
house(L) = 1 + floor(wrap(L − cusp(1)) / 30)
```

## UTCの日時しかわからない場合

場所の指定をオフにしてください。10天体の地心黄経、運行、アスペクトは引き続き確認できます。アセンダント、MC、ハウスは求められません。緯度と経度に両方とも0を入力すると、赤道と本初子午線が交わる場所を指定したことになります。

日付は1900年から2099年のグレゴリオ暦で入力してください。緯度と経度は度単位の小数で、北緯と東経を正とします。緯度は−90°と＋90°の両端を除き、経度は−180°と＋180°の両端を含みます。東側の交点が定まらない場合、場所を使う計算は停止します。

### 日付変更線

北緯5°で、2024年1月1日00:25（UTC+14:00）と2023年12月31日00:25（UTC−10:00）はどちらも2023年12月31日10:25 UTCです。この時刻に経度を＋180°と−180°で試すと、同じ子午線なので各天体のハウスが一致します。方式を変えると4天体のハウスが変わります。

## 小数第4位までの表示で境界がわからないとき

台北の例と同じUTCの日時で、緯度を0°にします。東経166.5794380492573°と166.5794400492573°では、リーダーに表示されるアセンダントはどちらも4.4274°です。イコールハウスの金星は前者が第1ハウス、後者が第12ハウスに入ります。数値の境界を試すために設定した2地点です。

カスプ上の点は、そこから始まるハウスに入ります。360°は0°に戻ります。一覧の黄経は小数第5位以下を切り捨てています。計算には元の値を使い、別途、区間に含まれるかを確認します。浮動小数点数の精度の限界では、2つの判定が異なる場合があります。カスプまで0.0001°未満という注意は表示精度に関するものです。

## 336件の公開例から選んで再計算

計算用に作成した168組には、UTCで232通りの時刻があります。中国暦の設定だけが異なる組も両方を残すと336件になります。日時と緯度・経度の組み合わせで重複を除くと288枚のホロスコープになり、各10天体を比較できます。

| 対象 | 件数 | 配置数 | 変化あり | 同じ |
| --- | --- | --- | --- | --- |
| 全件 | 336 | 3360 | 1659 | 1701 |
| 重複を除く | 288 | 2880 | 1375 | 1505 |

336件のうち、FPX-007-Aを含む42件では全ての天体のハウスが同じです。FPX-001-Aを含む37件では10天体全てのハウスが変わります。これらは今回の計算例に限った集計です。

保存済みのSkyfieldとDE421によるアセンダント、太陽、月の参照値を使うと、両方式で太陽と月を確認した全1,344件のハウスが一致しました。他の8天体では計算エンジンと区間判定だけを照合しました。これは配置計算の検証です。予測の正確さは評価していません。

## 出典とオフラインでの使い方

トロピカル方式で、日付に対応する真黄道を基準に地心座標を求めます。主要な5種類のアスペクトのオーブは6°です。元のリーダーはホールサインを維持し、このページでイコールハウスとの比較を追加しています。イコールハウスで解釈文やパターン判定を作り直す機能はありません。

個人の情報を入力する前に「HTMLのみ」でページを保存し、JavaScriptを有効にした新しいブラウザーで開いてください。オフラインでも計算できます。言語を切り替えると別のページが開き、台北の例に戻ります。

ソースのルートディレクトリでNode.js 20以降を使い、ロックファイルに指定された依存パッケージをインストールしてから以下を実行してください。

```
node experiments/house-comparison/run.mjs --trace Venus < experiments/house-comparison/example.json
node experiments/house-comparison/run.mjs < experiments/house-comparison/instant.json
node experiments/house-comparison/verify.mjs
```

FatePal contributorsがChart Pairs 1.0.0の架空の日時と座標を使ってハウス比較を作成しました。データと解説はCC BY 4.0です。FatePal contributors、OpenFate Engineering、OpenFate、Donald Crossのクレジットを表示してください。ソフトウェアはMITライセンスです。

[ソースコード](https://github.com/PRCrecluse/fatepal/tree/main/experiments/house-comparison) · [JSON](https://github.com/PRCrecluse/fatepal/blob/main/experiments/house-comparison/observations.json) · [CSV](https://github.com/PRCrecluse/fatepal/blob/main/experiments/house-comparison/placements.csv) · [Chart Pairs 1.0.0](https://prcrecluse.github.io/fatepal/data/) · [天体位置の検証（英語）](https://prcrecluse.github.io/fatepal/verification/) · [現地時刻の例を見る（英語）](https://prcrecluse.github.io/fatepal/birth-time/) · [OpenFate 0.3.0](https://github.com/openfate-ai/astrology-engine/tree/665ff8193a59697414b33fb12a11a54989b194b6) · [Astronomy Engine 2.1.19](https://github.com/cosinekitty/astronomy) · [NOTICE](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md) · [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

