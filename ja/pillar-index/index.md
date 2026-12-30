# この四柱に当てはまるのはいつ？

四柱の干支から該当する日付と時刻を分単位で検索。東経120度、UTC+08:00で、真太陽時と時計の時刻、23時と午前0時の日替わりを比較します。

東経120度 · UTC+08:00 · 夏時間なし

[時間帯を検索](https://prcrecluse.github.io/fatepal/ja/pillar-index/)

[清明 · 3分](https://prcrecluse.github.io/fatepal/ja/pillar-index/#qingming) · [立春 · 1分](https://prcrecluse.github.io/fatepal/ja/pillar-index/#lichun) · [23時台の子の刻](https://prcrecluse.github.io/fatepal/ja/pillar-index/#zi) · [6月 · 2時間](https://prcrecluse.github.io/fatepal/ja/pillar-index/#june) · [14分ずつの例](https://prcrecluse.github.io/fatepal/ja/pillar-index/#apart)

検証 · 2024-04-04

## 2024年4月4日に一致するのはなぜ3分だけ？

**甲辰 丁卯 戊戌 庚申** · 真太陽時 · 23:00

- 2024-04-04 15:03 – 15:05 · 3 分
- 2084-03-20 15:08 – 17:07 · 120 分

時計の時刻で表示。最初と最後の分を含みます。

この暦での清明の節入りは15時02分17秒です。時計が15時03分を示すとき、真太陽時は15時00分07秒。すでに申の刻ですが、月柱はまだ丁卯です。15時05分でも真太陽時は15時02分07秒で、節入りの10秒前です。15時06分には月柱が戊辰に変わります。同じ四柱は2084年3月20日にも現れます。

| 時計の時刻 | 真太陽時 | 補正後の月柱 | 補正後の時柱 |
| --- | --- | --- | --- |
| 15:02 | 14:59:07 | 丁卯 | 己未 |
| 15:03 | 15:00:07 | 丁卯 | 庚申 |
| 15:04 | 15:01:07 | 丁卯 | 庚申 |
| 15:05 | 15:02:07 | 丁卯 | 庚申 |
| 15:06 | 15:03:07 | 戊辰 | 庚申 |

## 1日12回の抽出では何が抜ける？

1900年1月1日から2026年11月22日まで、東経120度、真太陽時の23時に日付が変わる条件で、OpenFateの公開資料と照合しました。代表時刻556,164件には402,736通りの四柱があります。全66,739,680分を調べると403,429通りです。増えた693通りのうち692通りは節入りに接し、1通りは比較期間の末尾にあります。比べたのは抽出時刻による網羅性だけです。

[OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0) · [追加の693件](https://prcrecluse.github.io/fatepal/pillar-index/additional.csv)

## どちらも14分間なのに、1分も重ならないのはなぜ？

1921年11月8日に辛酉 己亥 乙亥 己卯に一致するのは、真太陽時で調べると06:30〜06:43、標準時で調べると06:46〜06:59です。それぞれ14分間で、間に2分の空きがあります。

日付を23時に切り替えると、1900〜2099年の索引で両方の合計分数が等しい四柱の組み合わせは497,270通りです。このうち該当する時刻まで完全に同じなのは6,533通りです。

[14分ずつの例](https://prcrecluse.github.io/fatepal/ja/pillar-index/#apart) · [検証方法とデータ](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/README.md)

## どちらの時刻で調べても123分。重なるのは何分？

甲辰 丁卯 戊戌 庚申に一致する時刻は、標準時で調べても真太陽時で調べても計123分です。うち112分が重なるので、重複を除くと134分になります。

[元の表で5行を確認](https://prcrecluse.github.io/fatepal/ja/datasets/#intervals) · [JSON](https://prcrecluse.github.io/fatepal/datasets/overlap.json)

## 四柱から出生時刻を特定できる？

同じ四柱が数十年後に再び現れることがあります。この検索では時差を固定し、毎分00秒の値を使います。節入りの判定も選んだ時刻に基づきます。経度の違い、過去の標準時の変更、分の途中での変化には別の計算が必要です。結果から個人や実際の出生時刻を特定することはできません。

[FatePal で出生時刻による違いを確認](https://fatepal.ai/ja/tools/birth-hour)

## FatePal Pillar Index 1.0.0

4つの設定で105,190,560分を調べた表は1,866,256行です。1つの列で時間帯を数える際は、隣り合う一致区間を先につなげてください。

- [表をダウンロード](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip)
- [Parquet](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/intervals.parquet)
- [ソースとテスト](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0/experiments/pillar-index)
- [FatePal Pillar Index 1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/pillar-index-v1.0.0)
- [追加の693件](https://prcrecluse.github.io/fatepal/pillar-index/additional.csv)
- [JSON](https://prcrecluse.github.io/fatepal/pillar-index/summary.json)
- [OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0)
- [出典とライセンス](https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/attribution.txt)
- [別の地点で調べる](https://prcrecluse.github.io/fatepal/ja/reverse-bazi/)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

[English](https://prcrecluse.github.io/fatepal/pillar-index/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/) · [日本語](https://prcrecluse.github.io/fatepal/ja/pillar-index/) · [한국어](https://prcrecluse.github.io/fatepal/ko/pillar-index/) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/pillar-index/) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/pillar-index/) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/) · [Español](https://prcrecluse.github.io/fatepal/es/pillar-index/) · [Français](https://prcrecluse.github.io/fatepal/fr/pillar-index/) · [Deutsch](https://prcrecluse.github.io/fatepal/de/pillar-index/) · [Italiano](https://prcrecluse.github.io/fatepal/it/pillar-index/)
