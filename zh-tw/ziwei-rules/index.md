# 六種紫微斗數格局為何在這套排盤中無法成立

[按格名查閱](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-rules/#guide) · [查看全部 147 條規則](https://prcrecluse.github.io/fatepal/zh-tw/patterns/) · [English](https://prcrecluse.github.io/fatepal/ziwei-rules/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-rules/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-rules/index.md)

這六條紫微斗數規則各有互相衝突的宮位要求。把時間往後調一分鐘，看看哪些條件能分別符合，又為什麼無法同時成立。

結論限於此處採用的中州派安星設定與判定式。其他流派對同一格名可能有不同解讀。

七組都取表列年份的西曆 6 月 15 日。統一使用女性模擬輸入、UTC+08:00、東經 120°、北緯 30°、民用時間、午夜換日。每組只調整鐘面時間。

01. [金輿扶駕](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-rules/#lights-emperor)
02. [財與囚仇](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-rules/#wealth-prison)
03. [蔭印拱身](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-rules/#shade-seal-body)
04. [馬頭帶劍](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-rules/#horse-and-blade)
05. [財印夾祿](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-rules/#wealth-seal-lu)
06. [財蔭夾印](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-rules/#wealth-shade-seal)
07. [馬頭帶箭（午宮式）](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-rules/#blade-at-noon)

## 金輿扶駕

`lights-emperor` · [2004-06-15](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-rules/#lights-emperor) · [查詢這條規則](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lights-emperor)

18:59 紫微坐命於申，太陰在隔壁的酉，太陽卻在巳。19:00 命宮移至未，太陽在午、太陰在申，剛好分居兩鄰，紫微已到酉。

| 宮位與星曜 | 18:59 | 19:00 |
| --- | --- | --- |
| 命宮 | 申 | 未 |
| 紫微 | 申 | 酉 |
| 太陽 | 巳 | 午 |
| 太陰 | 酉 | 申 |

**兩項都須符合**

| 逐項判定 | 18:59 | 19:00 |
| --- | --- | --- |
| 紫微坐命 | 符合 `matched` | 未符合 `miss` |
| 日月分夾命宮 | 未符合 `miss` | 符合 `matched` |
| **整條判定** | 未成立 `miss` | 未成立 `miss` |

太陽固定在紫微逆數第三位。只要紫微坐命，太陽就無法緊鄰命宮。

`太陽 = z − 3`

### 原始判定與命盤引用

每個 JSON Pointer 都從完整本命盤的根節點開始。原始檢查項目保留引擎用字。SHA-256 依 UTF-8 JSON 計算，縮排兩個空格並保留末尾換行。

#### 18:59 · 2004-06-15T10:59:00.000Z

`openfate-ziwei-natal/1` · SHA-256 `8d3418e7346b1ac05b74d3f1e1a39c4ebc9b645d5c04e41fed1a2a54efcc7620`

```text
全部條件 = miss
  命 會齊 紫微 = matched
  命 分夾兩鄰 太陽 太陰 = miss
```

引擎原始引用

```text
/palaces/6/name = "命宮"
/palaces/6/majorStars/0/name = "紫微"
/palaces/5/name = "兄弟"
/palaces/7/name = "父母"
/palaces/3/majorStars/0/name = "太陽"
/palaces/7/majorStars/0/name = "太陰"
```

圖解補充的宮位索引與地支

```text
/lifePalaceIndex = 6
/bodyPalaceIndex = 0
/palaces/6/branch = "申"
/palaces/0/branch = "寅"
/palaces/9/branch = "亥"
/palaces/2/branch = "辰"
/palaces/3/branch = "巳"
/palaces/7/branch = "酉"
/palaces/10/branch = "子"
/palaces/11/branch = "丑"
/palaces/1/branch = "卯"
```

#### 19:00 · 2004-06-15T11:00:00.000Z

`openfate-ziwei-natal/1` · SHA-256 `06a3638ce494438c0238da21c282ceafd55613ebb44e0cec192067e5aa9a1260`

```text
全部條件 = miss
  命 會齊 紫微 = miss
  命 分夾兩鄰 太陽 太陰 = matched
```

引擎原始引用

```text
/palaces/5/name = "命宮"
/palaces/7/majorStars/0/name = "紫微"
/palaces/4/name = "兄弟"
/palaces/6/name = "父母"
/palaces/4/majorStars/0/name = "太陽"
/palaces/6/majorStars/1/name = "太陰"
```

圖解補充的宮位索引與地支

```text
/lifePalaceIndex = 5
/bodyPalaceIndex = 1
/palaces/5/branch = "未"
/palaces/1/branch = "卯"
/palaces/8/branch = "戌"
/palaces/7/branch = "酉"
/palaces/4/branch = "午"
/palaces/6/branch = "申"
/palaces/9/branch = "亥"
/palaces/10/branch = "子"
/palaces/3/branch = "巳"
/palaces/11/branch = "丑"
/palaces/0/branch = "寅"
```

```sh
node experiments/ziwei-six/run.mjs . lights-emperor
```

## 財與囚仇

`wealth-prison` · [2019-06-15](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-rules/#wealth-prison) · [查詢這條規則](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-wealth-prison)

04:59 武曲坐命於辰，05:00 換成廉貞坐命於卯。單星是否坐命的結果互換，兩組「同坐」仍然都不成立。

| 宮位與星曜 | 04:59 | 05:00 |
| --- | --- | --- |
| 命宮 | 辰 | 卯 |
| 身宮 | 申 | 酉 |
| 武曲 | 辰 | 未 |
| 廉貞 | 子 | 卯 |

**同守命宮或同守身宮，符合一組即可**

| 逐項判定 | 04:59 | 05:00 |
| --- | --- | --- |
| 同坐命宮 | 未符合 `miss` | 未符合 `miss` |
| ↳ 武曲在命宮 | 符合 `matched` | 未符合 `miss` |
| ↳ 廉貞在命宮 | 未符合 `miss` | 符合 `matched` |
| 同坐身宮 | 未符合 `miss` | 未符合 `miss` |
| ↳ 武曲在身宮 | 未符合 `miss` | 未符合 `miss` |
| ↳ 廉貞在身宮 | 未符合 `miss` | 未符合 `miss` |
| **整條判定** | 未成立 `miss` | 未成立 `miss` |

武曲、廉貞都屬紫微星系，分別從紫微逆數四位、八位。兩星始終相差四宮，無法同坐命宮或身宮。

`武曲 = z − 4   ·   廉貞 = z − 8`

### 原始判定與命盤引用

每個 JSON Pointer 都從完整本命盤的根節點開始。原始檢查項目保留引擎用字。SHA-256 依 UTF-8 JSON 計算，縮排兩個空格並保留末尾換行。

#### 04:59 · 2019-06-14T20:59:00.000Z

`openfate-ziwei-natal/1` · SHA-256 `e06aa38860519077e5bd69cba6441be882169b1b44e556ddde9e8aeb605859e2`

```text
任一組成立 = miss
  全部條件 = miss
    命 會齊 武曲 = matched
    命 會齊 廉貞 = miss
  全部條件 = miss
    身 會齊 武曲 = miss
    身 會齊 廉貞 = miss
```

引擎原始引用

```text
/palaces/2/name = "命宮"
/palaces/2/majorStars/0/name = "武曲"
/palaces/10/majorStars/0/name = "廉貞"
/palaces/6/name = "官祿"
```

圖解補充的宮位索引與地支

```text
/lifePalaceIndex = 2
/bodyPalaceIndex = 6
/palaces/2/branch = "辰"
/palaces/6/branch = "申"
/palaces/5/branch = "未"
/palaces/10/branch = "子"
/palaces/3/branch = "巳"
/palaces/7/branch = "酉"
/palaces/11/branch = "丑"
/palaces/4/branch = "午"
```

#### 05:00 · 2019-06-14T21:00:00.000Z

`openfate-ziwei-natal/1` · SHA-256 `c7b7756ae367c2e1140f25d98d25422b27a974c2f962d7fa89806219add3ddb9`

```text
任一組成立 = miss
  全部條件 = miss
    命 會齊 武曲 = miss
    命 會齊 廉貞 = matched
  全部條件 = miss
    身 會齊 武曲 = miss
    身 會齊 廉貞 = miss
```

引擎原始引用

```text
/palaces/1/name = "命宮"
/palaces/5/majorStars/0/name = "武曲"
/palaces/1/majorStars/0/name = "廉貞"
/palaces/7/name = "遷移"
```

圖解補充的宮位索引與地支

```text
/lifePalaceIndex = 1
/bodyPalaceIndex = 7
/palaces/1/branch = "卯"
/palaces/7/branch = "酉"
/palaces/4/branch = "午"
/palaces/9/branch = "亥"
/palaces/3/branch = "巳"
/palaces/6/branch = "申"
/palaces/8/branch = "戌"
/palaces/5/branch = "未"
```

```sh
node experiments/ziwei-six/run.mjs . wealth-prison
```

## 蔭印拱身

`shade-seal-body` · [2020-06-15](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-rules/#shade-seal-body) · [查詢這條規則](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-shade-seal-body)

身宮與田宅宮在未、申之間對調。02:59 只有丑位天相會身，03:00 只有寅位天梁會身。兩次身宮都避開了地空、地劫、天空、截空、旬空。

| 宮位與星曜 | 02:59 | 03:00 |
| --- | --- | --- |
| 身宮 | 未 | 申 |
| 田宅宮 | 申 | 未 |
| 天相 | 丑 | 丑 |
| 天梁 | 寅 | 寅 |

**三項都須符合**

| 逐項判定 | 02:59 | 03:00 |
| --- | --- | --- |
| 身宮落田宅 | 未符合 `miss` | 未符合 `miss` |
| 天梁、天相同時外會身宮 | 未符合 `miss` | 未符合 `miss` |
| 身宮避開五顆空曜 | 符合 `matched` | 符合 `matched` |
| **整條判定** | 未成立 `miss` | 未成立 `miss` |

田宅宮距命宮三位，身宮與命宮只會相差 0、2、4、6、8、10 位。另一個條件也有衝突。身宮外會只取相差 4、6、8 位的宮，放不下彼此相鄰的天相、天梁。

**閏月設定** · 2020 年 6 月 15 日是農曆閏四月廿四。此例沿用 split-halves。直接採用上游的 same-month 設定時，身宮與田宅宮分別落在午與未、未與午，兩次仍都不成立。

### 原始判定與命盤引用

每個 JSON Pointer 都從完整本命盤的根節點開始。原始檢查項目保留引擎用字。SHA-256 依 UTF-8 JSON 計算，縮排兩個空格並保留末尾換行。

#### 02:59 · 2020-06-14T18:59:00.000Z

`openfate-ziwei-natal/1` · SHA-256 `ad94c000cb8c3e44b7b96b9dbb88b9c8be9cb266f48c132752b633a630fdd919`

```text
全部條件 = miss
  身 同一宮 田宅 = miss
  身:外會 會齊 天梁 天相 = miss
  身 避開 地空 地劫 天空 截空 旬空 = matched
```

引擎原始引用

```text
/palaces/5/name = "福德"
/palaces/6/name = "田宅"
/palaces/1/name = "夫妻"
/palaces/9/name = "遷移"
/palaces/11/name = "財帛"
/palaces/0/majorStars/1/name = "天梁"
/palaces/11/majorStars/0/name = "天相"
/palaces/8/minorStars/0/name = "地空"
/palaces/10/minorStars/0/name = "地劫"
/palaces/11/auxiliaryStars/0/name = "天空"
/palaces/4/auxiliaryStars/1/name = "截空"
/palaces/2/auxiliaryStars/2/name = "旬空"
```

圖解補充的宮位索引與地支

```text
/lifePalaceIndex = 3
/bodyPalaceIndex = 5
/palaces/3/branch = "巳"
/palaces/5/branch = "未"
/palaces/6/branch = "申"
/palaces/11/branch = "丑"
/palaces/7/branch = "酉"
/palaces/2/branch = "辰"
/palaces/8/branch = "戌"
/palaces/0/branch = "寅"
/palaces/1/branch = "卯"
/palaces/9/branch = "亥"
```

#### 03:00 · 2020-06-14T19:00:00.000Z

`openfate-ziwei-natal/1` · SHA-256 `938b8412173b6b5b911e5143fc392978571b21c3ee40fae7e5f2c61669f946bc`

```text
全部條件 = miss
  身 同一宮 田宅 = miss
  身:外會 會齊 天梁 天相 = miss
  身 避開 地空 地劫 天空 截空 旬空 = matched
```

引擎原始引用

```text
/palaces/6/name = "官祿"
/palaces/5/name = "田宅"
/palaces/0/name = "夫妻"
/palaces/2/name = "命宮"
/palaces/10/name = "財帛"
/palaces/0/majorStars/1/name = "天梁"
/palaces/11/majorStars/0/name = "天相"
/palaces/7/minorStars/0/name = "地空"
/palaces/11/minorStars/1/name = "地劫"
/palaces/11/auxiliaryStars/0/name = "天空"
/palaces/4/auxiliaryStars/2/name = "截空"
/palaces/2/auxiliaryStars/5/name = "旬空"
```

圖解補充的宮位索引與地支

```text
/lifePalaceIndex = 2
/bodyPalaceIndex = 6
/palaces/2/branch = "辰"
/palaces/6/branch = "申"
/palaces/5/branch = "未"
/palaces/10/branch = "子"
/palaces/7/branch = "酉"
/palaces/8/branch = "戌"
/palaces/11/branch = "丑"
/palaces/0/branch = "寅"
/palaces/1/branch = "卯"
/palaces/9/branch = "亥"
```

```sh
node experiments/ziwei-six/run.mjs . shade-seal-body
```

## 馬頭帶劍

`horse-and-blade` · [2021-06-15](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-rules/#horse-and-blade) · [查詢這條規則](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-horse-and-blade)

天馬在亥、擎羊在戌，位置不變。15:00 命宮從亥移至戌，兩顆星分別在兩張盤上坐命。

| 宮位與星曜 | 14:59 | 15:00 |
| --- | --- | --- |
| 命宮 | 亥 | 戌 |
| 天馬 | 亥 | 亥 |
| 擎羊 | 戌 | 戌 |

**兩項都須符合**

| 逐項判定 | 14:59 | 15:00 |
| --- | --- | --- |
| 天馬在命宮 | 符合 `matched` | 未符合 `miss` |
| 擎羊在命宮 | 未符合 `miss` | 符合 `matched` |
| **整條判定** | 未成立 `miss` | 未成立 `miss` |

逐一檢查六十組年干支，天馬只落寅、巳、申、亥，擎羊只落卯、辰、午、未、酉、戌、子、丑。兩組地支沒有交集。

[馬頭帶箭（午宮式）](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-rules/#blade-at-noon)

### 原始判定與命盤引用

每個 JSON Pointer 都從完整本命盤的根節點開始。原始檢查項目保留引擎用字。SHA-256 依 UTF-8 JSON 計算，縮排兩個空格並保留末尾換行。

#### 14:59 · 2021-06-15T06:59:00.000Z

`openfate-ziwei-natal/1` · SHA-256 `a5c103da0e336eefcf616105d850c950bd4e074491b9401c4b9c180d90680cef`

```text
全部條件 = miss
  命 會齊 天馬 = matched
  命 會齊 擎羊 = miss
```

引擎原始引用

```text
/palaces/9/name = "命宮"
/palaces/9/minorStars/1/name = "天馬"
/palaces/8/minorStars/1/name = "擎羊"
```

圖解補充的宮位索引與地支

```text
/lifePalaceIndex = 9
/bodyPalaceIndex = 11
/palaces/9/branch = "亥"
/palaces/11/branch = "丑"
/palaces/0/branch = "寅"
/palaces/5/branch = "未"
/palaces/1/branch = "卯"
/palaces/10/branch = "子"
/palaces/3/branch = "巳"
/palaces/4/branch = "午"
/palaces/7/branch = "酉"
/palaces/8/branch = "戌"
```

#### 15:00 · 2021-06-15T07:00:00.000Z

`openfate-ziwei-natal/1` · SHA-256 `6e8fcb3713cd6b62ede7a3f320c285791f038e4b9821f904b7b1f93cb996d135`

```text
全部條件 = miss
  命 會齊 天馬 = miss
  命 會齊 擎羊 = matched
```

引擎原始引用

```text
/palaces/8/name = "命宮"
/palaces/9/minorStars/0/name = "天馬"
/palaces/8/minorStars/0/name = "擎羊"
```

圖解補充的宮位索引與地支

```text
/lifePalaceIndex = 8
/bodyPalaceIndex = 0
/palaces/8/branch = "戌"
/palaces/0/branch = "寅"
/palaces/11/branch = "丑"
/palaces/4/branch = "午"
/palaces/1/branch = "卯"
/palaces/10/branch = "子"
/palaces/3/branch = "巳"
/palaces/9/branch = "亥"
/palaces/5/branch = "未"
/palaces/7/branch = "酉"
```

```sh
node experiments/ziwei-six/run.mjs . horse-and-blade
```

## 財印夾祿

`wealth-seal-lu` · [2024-06-15](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-rules/#wealth-seal-lu) · [查詢這條規則](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-wealth-seal-lu)

08:59 祿存坐命於寅。天相在卯，緊鄰祿存，天梁卻在辰，丑側少了一顆。09:00 命宮移到丑，天相與祿存同在寅。

| 宮位與星曜 | 08:59 | 09:00 |
| --- | --- | --- |
| 命宮 | 寅 | 丑 |
| 財帛宮 | 戌 | 酉 |
| 祿存 | 寅 | 寅 |
| 天相 | 卯 | 寅 |
| 天梁 | 辰 | 卯 |

**兩項都須符合**

| 逐項判定 | 08:59 | 09:00 |
| --- | --- | --- |
| 祿存在命宮或財帛宮 | 符合 `matched` | 未符合 `miss` |
| ↳ 祿存在命宮 | 符合 `matched` | 未符合 `miss` |
| ↳ 祿存在財帛宮 | 未符合 `miss` | 未符合 `miss` |
| 天梁、天相分夾祿存 | 未符合 `miss` | 未符合 `miss` |
| **整條判定** | 未成立 `miss` | 未成立 `miss` |

這條判定取天相、天梁分夾祿存。兩星固定相鄰，只差一位。要分夾同一宮，必須隔著目標宮相差兩位。

`天相 = f + 4   ·   天梁 = f + 5`

### 原始判定與命盤引用

每個 JSON Pointer 都從完整本命盤的根節點開始。原始檢查項目保留引擎用字。SHA-256 依 UTF-8 JSON 計算，縮排兩個空格並保留末尾換行。

#### 08:59 · 2024-06-15T00:59:00.000Z

`openfate-ziwei-natal/1` · SHA-256 `2e0ea8560afe940f3ab5f4e05f73d4ea7ef922ea4f754a560ab5c45ffcd928ed`

```text
全部條件 = miss
  任一組成立 = matched
    命 會齊 祿存 = matched
    財帛 會齊 祿存 = miss
  祿存 分夾兩鄰 天梁 天相 = miss
```

引擎原始引用

```text
/palaces/0/name = "命宮"
/palaces/0/minorStars/0/name = "祿存"
/palaces/8/name = "財帛"
/palaces/1/name = "父母"
/palaces/11/name = "兄弟"
/palaces/2/majorStars/1/name = "天梁"
/palaces/1/majorStars/0/name = "天相"
```

圖解補充的宮位索引與地支

```text
/lifePalaceIndex = 0
/bodyPalaceIndex = 8
/palaces/0/branch = "寅"
/palaces/8/branch = "戌"
/palaces/3/branch = "巳"
/palaces/9/branch = "亥"
/palaces/10/branch = "子"
/palaces/1/branch = "卯"
/palaces/2/branch = "辰"
/palaces/11/branch = "丑"
/palaces/7/branch = "酉"
```

#### 09:00 · 2024-06-15T01:00:00.000Z

`openfate-ziwei-natal/1` · SHA-256 `b6d9dbe18bdcb168a0e911b20f8d9a9dd464c5ee546a05810b43a806344dcf97`

```text
全部條件 = miss
  任一組成立 = miss
    命 會齊 祿存 = miss
    財帛 會齊 祿存 = miss
  祿存 分夾兩鄰 天梁 天相 = miss
```

引擎原始引用

```text
/palaces/11/name = "命宮"
/palaces/0/minorStars/0/name = "祿存"
/palaces/7/name = "財帛"
/palaces/0/name = "父母"
/palaces/1/name = "福德"
/palaces/1/majorStars/1/name = "天梁"
/palaces/0/majorStars/1/name = "天相"
```

圖解補充的宮位索引與地支

```text
/lifePalaceIndex = 11
/bodyPalaceIndex = 9
/palaces/11/branch = "丑"
/palaces/9/branch = "亥"
/palaces/2/branch = "辰"
/palaces/7/branch = "酉"
/palaces/4/branch = "午"
/palaces/8/branch = "戌"
/palaces/1/branch = "卯"
/palaces/0/branch = "寅"
```

```sh
node experiments/ziwei-six/run.mjs . wealth-seal-lu
```

## 財蔭夾印

`wealth-shade-seal` · [2025-06-15](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-rules/#wealth-shade-seal) · [查詢這條規則](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-wealth-shade-seal)

天相在卯，天梁在辰。要分夾，武曲應在寅，實際卻在丑。07:00 命宮從卯移至寅，三顆星所在的地支都沒變。

| 宮位與星曜 | 06:59 | 07:00 |
| --- | --- | --- |
| 命宮 | 卯 | 寅 |
| 田宅宮 | 午 | 巳 |
| 天相 | 卯 | 卯 |
| 天梁 | 辰 | 辰 |
| 武曲 | 丑 | 丑 |

**兩項都須符合**

| 逐項判定 | 06:59 | 07:00 |
| --- | --- | --- |
| 天相在命宮或田宅宮 | 符合 `matched` | 未符合 `miss` |
| ↳ 天相在命宮 | 符合 `matched` | 未符合 `miss` |
| ↳ 天相在田宅宮 | 未符合 `miss` | 未符合 `miss` |
| 武曲、天梁分夾天相 | 未符合 `miss` | 未符合 `miss` |
| **整條判定** | 未成立 `miss` | 未成立 `miss` |

武曲與天相的位置差必為偶數，兩星無法緊鄰。即使天梁在天相一側，武曲也到不了另一側的鄰宮。

`武曲 − 天相 = (z − 4) − (−z + 4) = 2z − 8`

### 原始判定與命盤引用

每個 JSON Pointer 都從完整本命盤的根節點開始。原始檢查項目保留引擎用字。SHA-256 依 UTF-8 JSON 計算，縮排兩個空格並保留末尾換行。

#### 06:59 · 2025-06-14T22:59:00.000Z

`openfate-ziwei-natal/1` · SHA-256 `fd6c680259cbfe7a97339ea9246a391f9d256b31da83efd6f9440770bdce26ca`

```text
全部條件 = miss
  任一組成立 = matched
    命 會齊 天相 = matched
    田宅 會齊 天相 = miss
  天相 分夾兩鄰 武曲 天梁 = miss
```

引擎原始引用

```text
/palaces/1/name = "命宮"
/palaces/1/majorStars/0/name = "天相"
/palaces/4/name = "田宅"
/palaces/0/name = "兄弟"
/palaces/2/name = "父母"
/palaces/11/majorStars/0/name = "武曲"
/palaces/2/majorStars/1/name = "天梁"
```

圖解補充的宮位索引與地支

```text
/lifePalaceIndex = 1
/bodyPalaceIndex = 7
/palaces/1/branch = "卯"
/palaces/7/branch = "酉"
/palaces/4/branch = "午"
/palaces/9/branch = "亥"
/palaces/3/branch = "巳"
/palaces/0/branch = "寅"
/palaces/10/branch = "子"
/palaces/2/branch = "辰"
/palaces/11/branch = "丑"
```

#### 07:00 · 2025-06-14T23:00:00.000Z

`openfate-ziwei-natal/1` · SHA-256 `c52a08412e337635ba013164062116b19adbff3b53554f670f8051ece51e2240`

```text
全部條件 = miss
  任一組成立 = miss
    命 會齊 天相 = miss
    田宅 會齊 天相 = miss
  天相 分夾兩鄰 武曲 天梁 = miss
```

引擎原始引用

```text
/palaces/0/name = "命宮"
/palaces/1/majorStars/0/name = "天相"
/palaces/3/name = "田宅"
/palaces/1/name = "父母"
/palaces/2/name = "福德"
/palaces/11/majorStars/0/name = "武曲"
/palaces/2/majorStars/1/name = "天梁"
```

圖解補充的宮位索引與地支

```text
/lifePalaceIndex = 0
/bodyPalaceIndex = 8
/palaces/0/branch = "寅"
/palaces/8/branch = "戌"
/palaces/3/branch = "巳"
/palaces/9/branch = "亥"
/palaces/10/branch = "子"
/palaces/1/branch = "卯"
/palaces/2/branch = "辰"
/palaces/11/branch = "丑"
/palaces/7/branch = "酉"
```

```sh
node experiments/ziwei-six/run.mjs . wealth-shade-seal
```

## 馬頭帶箭（午宮式）

`blade-at-noon` · [2026-06-15](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-rules/#blade-at-noon) · [查詢這條規則](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-blade-at-noon)

00:59 命宮與擎羊同在午。01:00 命宮移到巳，擎羊留在午。天馬兩次都在申。

| 宮位與星曜 | 00:59 | 01:00 |
| --- | --- | --- |
| 命宮 | 午 | 巳 |
| 擎羊 | 午 | 午 |
| 天馬 | 申 | 申 |

**兩項都須符合**

| 逐項判定 | 00:59 | 01:00 |
| --- | --- | --- |
| 命宮在午 | 符合 `matched` | 未符合 `miss` |
| 擎羊在命宮 | 符合 `matched` | 未符合 `miss` |
| **整條判定** | 成立 `matched` | 未成立 `miss` |

「午」指的是命宮地支，出生時間不必在中午。午宮式只看命在午、擎羊坐命。另一個格名「馬頭帶劍」還要求天馬同坐，兩次都不成立。

[馬頭帶劍](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-rules/#horse-and-blade)

### 原始判定與命盤引用

每個 JSON Pointer 都從完整本命盤的根節點開始。原始檢查項目保留引擎用字。SHA-256 依 UTF-8 JSON 計算，縮排兩個空格並保留末尾換行。

#### 00:59 · 2026-06-14T16:59:00.000Z

`openfate-ziwei-natal/1` · SHA-256 `3200982eb17abb922236a454d30b5432e9a40f79a7d817acc4c9a9c52b709d33`

```text
全部條件 = matched
  命 地支 午 = matched
  命 會齊 擎羊 = matched
```

引擎原始引用

```text
/palaces/4/name = "命宮"
/palaces/4/branch = "午"
/palaces/4/minorStars/1/name = "擎羊"
```

圖解補充的宮位索引與地支

```text
/lifePalaceIndex = 4
/bodyPalaceIndex = 4
/palaces/4/branch = "午"
/palaces/7/branch = "酉"
/palaces/0/branch = "寅"
/palaces/9/branch = "亥"
/palaces/3/branch = "巳"
/palaces/6/branch = "申"
/palaces/8/branch = "戌"
/palaces/5/branch = "未"
/palaces/1/branch = "卯"
```

#### 01:00 · 2026-06-14T17:00:00.000Z

`openfate-ziwei-natal/1` · SHA-256 `ee18b4e7f99dd936731964628b277fe7876933ba6d726f1a3929fecdebee132a`

```text
全部條件 = miss
  命 地支 午 = miss
  命 會齊 擎羊 = miss
```

引擎原始引用

```text
/palaces/3/name = "命宮"
/palaces/3/branch = "巳"
/palaces/4/minorStars/1/name = "擎羊"
```

圖解補充的宮位索引與地支

```text
/lifePalaceIndex = 3
/bodyPalaceIndex = 5
/palaces/3/branch = "巳"
/palaces/5/branch = "未"
/palaces/6/branch = "申"
/palaces/11/branch = "丑"
/palaces/1/branch = "卯"
/palaces/8/branch = "戌"
/palaces/2/branch = "辰"
/palaces/7/branch = "酉"
/palaces/4/branch = "午"
```

```sh
node experiments/ziwei-six/run.mjs . blade-at-noon
```

## 為什麼換個日期也不成立

從寅記作 0，依序數到丑為 11。走滿 12 位就回到原處，以下都沿著這個圓周計算。設紫微在 z，天府在 f = −z。分夾要求兩顆星各在目標一側的相鄰宮位。

12 紫微位置 × 12 命宮位置 × 6 身命位差 × 60 年干支 × 2 身宮有無指定空曜 = 103,680 組必要條件取值

檢驗時讓各變數獨立變化，連曆法上未必會出現的組合也納入。即使放寬到這個範圍，六條判定式仍各自無解。這些是邏輯組合，無法用來估計出生頻率。

### 如何看待樣本數

83 條紫微規則中，75 條在原有 336 次與補充 81 次計算中至少成立過一次，午宮式也算在內。上面六條在這 417 次計算都回傳 miss。另兩條衣錦還鄉、水上駕星需要出生資料以外的觀察，回傳 needs-input。

上游圖鑑清單彙整 1,111,872 張盤，這六個 ID 各有 0 次成立。這是同一套安星演算法的公開統計，前述宮位限制解釋了為何會是零。

結論限於此處採用的中州派安星設定與判定式。其他流派對同一格名可能有不同解讀。

## 在本機重算

準備含 experiments/ziwei-six 的 FatePal 原始碼和鎖定的 Node 相依套件。在專案根目錄執行以下兩行指令，第一行重算 14 組輸入，第二行遍查放寬後的條件組合。各例下方的指令只查看指定的 ID。

```sh
node experiments/ziwei-six/run.mjs . --all
node experiments/ziwei-six/run.mjs . --proof
```

只有 v1.5.0 原始碼時，也能透過公開的排盤函式重算第一組。請在專案根目錄執行以下範例。

```sh
node --input-type=module - <<'JS'
import { chart } from './src/index.mjs'
import { ziweiRuleEvidence } from './src/ziwei-evidence.mjs'
for (const time of ['18:59', '19:00']) {
  const report = chart({ date: '2004-06-15', time, gender: 'female',
    offset: 8, longitude: 120, latitude: 30, solar: false, midnight: true })
  const { rule } = ziweiRuleEvidence(report, 'lights-emperor')
  console.log(time, rule.status, rule.checks.children.map(c => c.status))
}
JS
```

## 來源與授權

[判定式](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/vendor/openfate/ziwei-engine/src/pattern-rules.cjs) · [判定程式](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/vendor/openfate/ziwei-engine/src/patterns.cjs) · [主星順序](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/vendor/openfate/ziwei-engine/vendor/iztro/lib/star/majorStar.js) · [星位計算](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/vendor/openfate/ziwei-engine/vendor/iztro/lib/star/location.js) · [命身宮計算](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/vendor/openfate/ziwei-engine/vendor/iztro/lib/astro/palace.js) · [上游圖鑑](https://github.com/openfate-ai/ziwei-engine/blob/94618605bd2cd21cc8cee7aaba0dfdf28e14fa42/atlas/manifest.json) · [原始實驗](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/experiments/pattern-coverage/README.md) · [署名與來源](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/NOTICE.md)

模擬範例供傳統文化與軟體研究，無法據此判斷預測效力。原始規則與格名來自 OpenFate，安星採用 SylarLong 的 iztro。FatePal 補充了分鐘比對、圖解與條件分析。

FatePal 1.5.0 · `openfate-ziwei-patterns/1` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [MIT](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/LICENSE)
