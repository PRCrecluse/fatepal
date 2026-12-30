# 命盤の根拠を行ごとにたどる · FatePal

架空の比較例で A または B を選ぶと、同じ入力が四柱推命、紫微斗数、西洋占星術でどの記録に対応するかを確認できます。引用には Parquet のファイル名と行番号を使えます。

[元データの行](https://prcrecluse.github.io/fatepal/ja/case-rows/) · [データセット案内](https://prcrecluse.github.io/fatepal/ja/datasets/) · [JSON](https://prcrecluse.github.io/fatepal/case-rows/index.json) · [CSV](https://prcrecluse.github.io/fatepal/case-rows/rows.csv)

## 元になった 10 表 · FPX-025-B

入力は比較例の ID と A または B、時刻は末尾に A または B が付いた ID で探します。宮とハウスはそれぞれの aliases を調べ、規則の定義と判定は system と rule で結合します。

範囲は両端を含みます。Python のオフセットは 0、データセットガイドの行番号は 1 から始まります。

[FPX-025-B](https://prcrecluse.github.io/fatepal/ja/case-rows/#FPX-025-B) · [命盤を開く (en)](https://prcrecluse.github.io/fatepal/#case=FPX-025&lang=en&side=B) · [時刻の詳細 (en)](https://prcrecluse.github.io/fatepal/timing-data/#FPX-025-B/cycle)

現地時刻 · 2024-02-29 01:04 UTC+08:00 · 2024-02-28T17:04:00Z

四柱推命の時刻 · 2024-02-29T00:31:26 · 甲辰 丙寅 癸亥 壬子

| Parquet | 検索に使う項目 | 0 始まりのオフセット | 1 始まりの行番号 |
|---|---|---|---|
| [pairs](https://prcrecluse.github.io/fatepal/ja/datasets/#pairs) | FPX-025 | 24 | 25 |
| [inputs](https://prcrecluse.github.io/fatepal/ja/datasets/#inputs) | FPX-025 · b | 49 | 50 |
| [rules](https://prcrecluse.github.io/fatepal/ja/datasets/#rules) | system + rule | 0–146 | 1–147 |
| [evaluations](https://prcrecluse.github.io/fatepal/ja/datasets/#evaluations) | FPX-025 · b | 7203–7349 | 7204–7350 |
| [endpoints](https://prcrecluse.github.io/fatepal/ja/datasets/#endpoints) | FPX-025-B | 49 | 50 |
| [birth_seconds](https://prcrecluse.github.io/fatepal/ja/datasets/#birth_seconds) | FPX-025-B | 2940–2999 | 2941–3000 |
| [ziwei_layers](https://prcrecluse.github.io/fatepal/ja/datasets/#ziwei_layers) | FPX-025-B | 980–999 | 981–1000 |
| [transit_aspects](https://prcrecluse.github.io/fatepal/ja/datasets/#transit_aspects) | FPX-025-B | 5880–5999 | 5881–6000 |
| [ziwei_borrowing](https://prcrecluse.github.io/fatepal/ja/datasets/#ziwei_borrowing) | FPX-001-A | 0–11 | 1–12 |
| [house_placements](https://prcrecluse.github.io/fatepal/ja/datasets/#house_placements) | FPX-025-A | 240–249 | 241–250 |

## 見落としやすい四つの例

### 一つの入力に二つの命盤 ID がある理由は？

各表の aliases から FPX-025-B を探します。紫微斗数の表では FPX-001-A のオフセット 0–11、西洋占星術では FPX-025-A の 240–249 にあります。両方の chart_id に直接一致する入力は 336 件中 88 件です。各表の別名を個別に展開すれば 336 件すべてを確認できます。

[FPX-025-B](https://prcrecluse.github.io/fatepal/ja/case-rows/#FPX-025-B)

### 要約が同じでも星の位置が違うことはありますか？

FPX-022 で日付の境界を 0 時から 23 時に変えると、紫微斗数で使う日付が 2020 年 10 月 4 日から 5 日になります。時刻表の要約では主星は同じですが、雑曜が四つ移り、七つの宮で星の配置が変わります。恩光はオフセット 504 の僕役宮から 517 の遷移宮へ移ります。要約で区別できる命盤は 124 枚、元の表では 125 枚です。

[FPX-022-B](https://prcrecluse.github.io/fatepal/ja/case-rows/#FPX-022-B)

### どちらの時刻が 1 秒進んでいますか？

FPX-026-B の記録時刻は 03:04 です。inputs のオフセット 51 では四柱推命が 02:57:15、紫微斗数が 02:57:16 です。clock_delta_seconds の 1 はこの時刻差を示します。同じ差が 11 件の入力にあります。

[FPX-026-B](https://prcrecluse.github.io/fatepal/ja/case-rows/#FPX-026-B)

### 起運時刻の空欄はゼロですか？

ニューヨークでは 2021 年 11 月 7 日に 01:30 が 2 回ありました。FPX-049 の UTC 05:30 と 06:30 はどちらも月柱が戊戌と己亥に分かれるため、起運時刻は空欄のままにします。FPX-049 と FPX-053 の入力 4 件で、計算できない秒単位の記録は計 240 件です。

[FPX-049-B](https://prcrecluse.github.io/fatepal/ja/case-rows/#FPX-049-B)

## 手元で再現する

キットを展開し、PyArrow をインストールします。元の ZIP 4 個を archives に入れ、キットのルートで次のコマンドを実行します。展開済みの各データフォルダーの親を --data で指定することもできます。

[オフラインキット](https://github.com/PRCrecluse/fatepal/releases/download/case-rows-v1.0.0/FatePal-Case-Rows-1.0.0.zip) · [Python](https://github.com/PRCrecluse/fatepal/tree/case-rows-v1.0.0/huggingface/case-rows)

```sh
python case_rows.py --archives archives --endpoint FPX-025-B
python case_rows.py --archives archives --endpoint FPX-025-B --table ziwei_borrowing --row 0
python audit_rows.py --archives archives index.json
```

- [FatePal Chart Pairs](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · v1.5.0 · SHA-256 79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669
- [FatePal Rule Evidence](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · v1.5.0 · SHA-256 9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640
- [FatePal Timing](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · timing-data-v1.0.0 · SHA-256 f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684
- [FatePal Chart Studies](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · reports-v1.0.0 · SHA-256 fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b

スクリプトの実行前に SHA256SUMS で配布ファイルを照合してください。第三者の著作物については、同梱の権利表記もご確認ください。

## 出典と再利用

168 組の比較例では規則や命盤の行を共有します。10 表にある 121,959 行は、重複を含めて 174,384 回参照されます。架空の記録は計算の検証用で、予測精度は評価できません。

FatePal の貢献者が記載の出典をもとに比較資料を作成しました。プログラムは MIT、派生データは CC BY 4.0 です。

FatePal · OpenFate Engineering · OpenFate · SylarLong & iztro contributors · 6tail · Donald Cross

[NOTICE](https://github.com/PRCrecluse/fatepal/blob/case-rows-v1.0.0/huggingface/case-rows/NOTICE.md) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [GitHub](https://github.com/PRCrecluse/fatepal)

- [English · Source rows](https://prcrecluse.github.io/fatepal/case-rows/index.md)
- [简体中文 · 原始行号](https://prcrecluse.github.io/fatepal/zh-cn/case-rows/index.md)
- [繁體中文 · 原始列號](https://prcrecluse.github.io/fatepal/zh-tw/case-rows/index.md)
- [日本語 · 元データの行](https://prcrecluse.github.io/fatepal/ja/case-rows/index.md)
- [한국어 · 원본 행 찾기](https://prcrecluse.github.io/fatepal/ko/case-rows/index.md)
- [Tiếng Việt · Dòng dữ liệu gốc](https://prcrecluse.github.io/fatepal/vi/case-rows/index.md)
- [Bahasa Indonesia · Baris sumber](https://prcrecluse.github.io/fatepal/id/case-rows/index.md)
- [Deutsch · Quellzeilen](https://prcrecluse.github.io/fatepal/de/case-rows/index.md)
- [Português (Brasil) · Linhas de origem](https://prcrecluse.github.io/fatepal/pt-br/case-rows/index.md)
- [Español · Filas de origen](https://prcrecluse.github.io/fatepal/es/case-rows/index.md)
- [Français · Lignes sources](https://prcrecluse.github.io/fatepal/fr/case-rows/index.md)
- [Italiano · Righe di origine](https://prcrecluse.github.io/fatepal/it/case-rows/index.md)
