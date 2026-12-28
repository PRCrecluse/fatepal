# 六个紫微斗数格局为什么在这套排盘中无法成立

[按格名查看](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-rules/#guide) · [查看全部 147 条规则](https://prcrecluse.github.io/fatepal/zh-cn/patterns/) · [English](https://prcrecluse.github.io/fatepal/ziwei-rules/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-rules/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-rules/index.md)

这六条紫微斗数规则各有互相冲突的宫位要求。把时钟拨快一分钟，看看哪些条件能分别满足，又为什么无法同时成立。

结论限于这里采用的中州派安星设置和判定式。其他流派对同一格名可能有不同解释。

七组都取所示年份的公历 6 月 15 日。统一使用女性合成输入、UTC+08:00、东经 120°、北纬 30°、民用时、午夜换日。每组只改变钟面时间。

01. [金舆扶驾 · 金輿扶駕](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-rules/#lights-emperor)
02. [财与囚仇 · 財與囚仇](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-rules/#wealth-prison)
03. [荫印拱身 · 蔭印拱身](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-rules/#shade-seal-body)
04. [马头带剑 · 馬頭帶劍](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-rules/#horse-and-blade)
05. [财印夹禄 · 財印夾祿](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-rules/#wealth-seal-lu)
06. [财荫夹印 · 財蔭夾印](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-rules/#wealth-shade-seal)
07. [马头带箭（午宫式） · 馬頭帶箭（午宮式）](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-rules/#blade-at-noon)

## 金舆扶驾 · 金輿扶駕

`lights-emperor` · [2004-06-15](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-rules/#lights-emperor) · [查这条规则](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lights-emperor)

18:59 紫微在申守命，太阴在隔壁的酉，太阳却在巳。19:00 命宫移到未，太阳在午、太阴在申，刚好分居两邻，紫微已到了酉。

| 宫位与星曜 | 18:59 | 19:00 |
| --- | --- | --- |
| 命宫 | 申 | 未 |
| 紫微 | 申 | 酉 |
| 太阳 | 巳 | 午 |
| 太阴 | 酉 | 申 |

**两项都要通过**

| 逐项判定 | 18:59 | 19:00 |
| --- | --- | --- |
| 紫微守命 | 通过 `matched` | 未通过 `miss` |
| 日月分夹命宫 | 未通过 `miss` | 通过 `matched` |
| **整条判定** | 未命中 `miss` | 未命中 `miss` |

太阳固定在紫微逆数第三位。只要紫微守命，太阳就无法紧邻命宫。

`太阳 = z − 3`

### 原始判定与盘面引用

每个 JSON Pointer 从完整本命盘根节点开始。原始检查项保留引擎用字。SHA-256 按 UTF-8 JSON 计算，缩进两个空格并保留末尾换行。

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

图解补充的宫位索引和地支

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

图解补充的宫位索引和地支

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

## 财与囚仇 · 財與囚仇

`wealth-prison` · [2019-06-15](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-rules/#wealth-prison) · [查这条规则](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-wealth-prison)

04:59 武曲在辰守命。05:00 换成廉贞在卯守命。单星是否在命宫的结果对调了，两组“同守”仍然都不成立。

| 宫位与星曜 | 04:59 | 05:00 |
| --- | --- | --- |
| 命宫 | 辰 | 卯 |
| 身宫 | 申 | 酉 |
| 武曲 | 辰 | 未 |
| 廉贞 | 子 | 卯 |

**同守命宫或同守身宫，满足一组即可**

| 逐项判定 | 04:59 | 05:00 |
| --- | --- | --- |
| 同守命宫 | 未通过 `miss` | 未通过 `miss` |
| ↳ 武曲在命宫 | 通过 `matched` | 未通过 `miss` |
| ↳ 廉贞在命宫 | 未通过 `miss` | 通过 `matched` |
| 同守身宫 | 未通过 `miss` | 未通过 `miss` |
| ↳ 武曲在身宫 | 未通过 `miss` | 未通过 `miss` |
| ↳ 廉贞在身宫 | 未通过 `miss` | 未通过 `miss` |
| **整条判定** | 未命中 `miss` | 未命中 `miss` |

武曲和廉贞同属紫微星系，分别从紫微逆数四位、八位。两星总相差四宫，无法同守命宫或身宫。

`武曲 = z − 4   ·   廉贞 = z − 8`

### 原始判定与盘面引用

每个 JSON Pointer 从完整本命盘根节点开始。原始检查项保留引擎用字。SHA-256 按 UTF-8 JSON 计算，缩进两个空格并保留末尾换行。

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

图解补充的宫位索引和地支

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

图解补充的宫位索引和地支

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

## 荫印拱身 · 蔭印拱身

`shade-seal-body` · [2020-06-15](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-rules/#shade-seal-body) · [查这条规则](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-shade-seal-body)

身宫和田宅宫在未、申之间互换。02:59 只有丑位天相会身，03:00 只有寅位天梁会身。两次身宫都避开了地空、地劫、天空、截空、旬空。

| 宫位与星曜 | 02:59 | 03:00 |
| --- | --- | --- |
| 身宫 | 未 | 申 |
| 田宅宫 | 申 | 未 |
| 天相 | 丑 | 丑 |
| 天梁 | 寅 | 寅 |

**三项都要通过**

| 逐项判定 | 02:59 | 03:00 |
| --- | --- | --- |
| 身宫落田宅 | 未通过 `miss` | 未通过 `miss` |
| 天梁、天相同时外会身宫 | 未通过 `miss` | 未通过 `miss` |
| 身宫避开五颗空曜 | 通过 `matched` | 通过 `matched` |
| **整条判定** | 未命中 `miss` | 未命中 `miss` |

田宅宫与命宫相差三位，身宫与命宫只可能相差 0、2、4、6、8、10 位。另一个条件也有冲突。身宫外会只取相差 4、6、8 位的宫，容不下相邻的天相、天梁。

**闰月口径** · 2020 年 6 月 15 日对应农历闰四月廿四。本例沿用 split-halves。若直接调用上游的 same-month 设置，身宫和田宅宫分别为午和未、未和午，仍都未命中。

### 原始判定与盘面引用

每个 JSON Pointer 从完整本命盘根节点开始。原始检查项保留引擎用字。SHA-256 按 UTF-8 JSON 计算，缩进两个空格并保留末尾换行。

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

图解补充的宫位索引和地支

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

图解补充的宫位索引和地支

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

## 马头带剑 · 馬頭帶劍

`horse-and-blade` · [2021-06-15](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-rules/#horse-and-blade) · [查这条规则](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-horse-and-blade)

天马在亥、擎羊在戌，位置没变。15:00 命宫从亥移到戌，两颗星各在一张盘上守命。

| 宫位与星曜 | 14:59 | 15:00 |
| --- | --- | --- |
| 命宫 | 亥 | 戌 |
| 天马 | 亥 | 亥 |
| 擎羊 | 戌 | 戌 |

**两项都要通过**

| 逐项判定 | 14:59 | 15:00 |
| --- | --- | --- |
| 天马在命宫 | 通过 `matched` | 未通过 `miss` |
| 擎羊在命宫 | 未通过 `miss` | 通过 `matched` |
| **整条判定** | 未命中 `miss` | 未命中 `miss` |

遍查六十个年干支，天马只落寅、巳、申、亥，擎羊只落卯、辰、午、未、酉、戌、子、丑。两组地支没有交集。

[马头带箭（午宫式） · 馬頭帶箭（午宮式）](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-rules/#blade-at-noon)

### 原始判定与盘面引用

每个 JSON Pointer 从完整本命盘根节点开始。原始检查项保留引擎用字。SHA-256 按 UTF-8 JSON 计算，缩进两个空格并保留末尾换行。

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

图解补充的宫位索引和地支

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

图解补充的宫位索引和地支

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

## 财印夹禄 · 財印夾祿

`wealth-seal-lu` · [2024-06-15](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-rules/#wealth-seal-lu) · [查这条规则](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-wealth-seal-lu)

08:59 禄存在寅守命。天相在卯，紧邻禄存，天梁却在辰，丑侧缺一颗。09:00 命宫移到丑，天相和禄存同在寅。

| 宫位与星曜 | 08:59 | 09:00 |
| --- | --- | --- |
| 命宫 | 寅 | 丑 |
| 财帛宫 | 戌 | 酉 |
| 禄存 | 寅 | 寅 |
| 天相 | 卯 | 寅 |
| 天梁 | 辰 | 卯 |

**两项都要通过**

| 逐项判定 | 08:59 | 09:00 |
| --- | --- | --- |
| 禄存在命宫或财帛宫 | 通过 `matched` | 未通过 `miss` |
| ↳ 禄存在命宫 | 通过 `matched` | 未通过 `miss` |
| ↳ 禄存在财帛宫 | 未通过 `miss` | 未通过 `miss` |
| 天梁、天相分夹禄存 | 未通过 `miss` | 未通过 `miss` |
| **整条判定** | 未命中 `miss` | 未命中 `miss` |

这条判定取天相、天梁分夹禄存。两星固定相邻，只差一位。分夹同一个宫需要隔着目标宫相差两位。

`天相 = f + 4   ·   天梁 = f + 5`

### 原始判定与盘面引用

每个 JSON Pointer 从完整本命盘根节点开始。原始检查项保留引擎用字。SHA-256 按 UTF-8 JSON 计算，缩进两个空格并保留末尾换行。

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

图解补充的宫位索引和地支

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

图解补充的宫位索引和地支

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

## 财荫夹印 · 財蔭夾印

`wealth-shade-seal` · [2025-06-15](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-rules/#wealth-shade-seal) · [查这条规则](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-wealth-shade-seal)

天相在卯，天梁在辰。若要分夹，武曲应在寅，实际在丑。07:00 命宫从卯转到寅，三颗星所在的地支都没有变。

| 宫位与星曜 | 06:59 | 07:00 |
| --- | --- | --- |
| 命宫 | 卯 | 寅 |
| 田宅宫 | 午 | 巳 |
| 天相 | 卯 | 卯 |
| 天梁 | 辰 | 辰 |
| 武曲 | 丑 | 丑 |

**两项都要通过**

| 逐项判定 | 06:59 | 07:00 |
| --- | --- | --- |
| 天相在命宫或田宅宫 | 通过 `matched` | 未通过 `miss` |
| ↳ 天相在命宫 | 通过 `matched` | 未通过 `miss` |
| ↳ 天相在田宅宫 | 未通过 `miss` | 未通过 `miss` |
| 武曲、天梁分夹天相 | 未通过 `miss` | 未通过 `miss` |
| **整条判定** | 未命中 `miss` | 未命中 `miss` |

武曲与天相的位置差恒为偶数，不可能正好相邻。即使天梁在天相一侧，武曲也到不了另一侧的邻宫。

`武曲 − 天相 = (z − 4) − (−z + 4) = 2z − 8`

### 原始判定与盘面引用

每个 JSON Pointer 从完整本命盘根节点开始。原始检查项保留引擎用字。SHA-256 按 UTF-8 JSON 计算，缩进两个空格并保留末尾换行。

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

图解补充的宫位索引和地支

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

图解补充的宫位索引和地支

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

## 马头带箭（午宫式） · 馬頭帶箭（午宮式）

`blade-at-noon` · [2026-06-15](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-rules/#blade-at-noon) · [查这条规则](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-blade-at-noon)

00:59 命宫、擎羊都在午。01:00 命宫移到巳，擎羊仍在午。天马两次都在申。

| 宫位与星曜 | 00:59 | 01:00 |
| --- | --- | --- |
| 命宫 | 午 | 巳 |
| 擎羊 | 午 | 午 |
| 天马 | 申 | 申 |

**两项都要通过**

| 逐项判定 | 00:59 | 01:00 |
| --- | --- | --- |
| 命宫在午 | 通过 `matched` | 未通过 `miss` |
| 擎羊在命宫 | 通过 `matched` | 未通过 `miss` |
| **整条判定** | 命中 `matched` | 未命中 `miss` |

“午”指命宫的地支，不要求出生在中午。午宫式只查命在午、擎羊守命。另一个格名“马头带剑”还要求天马同守，两次都未命中。

[马头带剑 · 馬頭帶劍](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-rules/#horse-and-blade)

### 原始判定与盘面引用

每个 JSON Pointer 从完整本命盘根节点开始。原始检查项保留引擎用字。SHA-256 按 UTF-8 JSON 计算，缩进两个空格并保留末尾换行。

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

图解补充的宫位索引和地支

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

图解补充的宫位索引和地支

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

## 为什么换个日期也不行

把寅记为 0，顺数至丑为 11。走满 12 位回到原处，以下都按这个圆周计算。记紫微在 z，天府在 f = −z。分夹要求两颗星各在目标的一个紧邻宫位。

12 紫微位置 × 12 命宫位置 × 6 身命偏移 × 60 年干支 × 2 身宫有无指定空曜 = 103,680 组必要条件取值

检验时允许各变量独立变化，实际历法中未必能出现的组合也算在内。即使放宽到这个范围，六条判定式仍各自无解。这些是逻辑组合，不能拿来估计出生频率。

### 怎样理解样本数

83 条紫微规则中，75 条在原有 336 次和补充 81 次计算中至少命中过一次，其中包括午宫式。上面六条在这 417 次计算中都返回 miss。另两条衣锦还乡和水上驾星需要出生输入以外的观察，返回 needs-input。

上游图鉴清单汇总 1,111,872 张盘，这六个 ID 各有 0 次命中。这是同一套安星算法的公开统计，零命中的原因可由上面的宫位约束解释。

结论限于这里采用的中州派安星设置和判定式。其他流派对同一格名可能有不同解释。

## 本地复算

使用含 experiments/ziwei-six 的 FatePal 本地源码与锁定的 Node 依赖。在项目根目录运行这两条命令，第一条重算 14 个输入，第二条遍查放宽后的条件组合。每个例子下的命令只查看指定 ID。

```sh
node experiments/ziwei-six/run.mjs . --all
node experiments/ziwei-six/run.mjs . --proof
```

只有原版 v1.5.0 源码时，也可以用公开的排盘函数重算第一组。在项目根目录运行以下示例。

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

## 来源与许可

[判定式](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/vendor/openfate/ziwei-engine/src/pattern-rules.cjs) · [判定程序](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/vendor/openfate/ziwei-engine/src/patterns.cjs) · [主星顺序](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/vendor/openfate/ziwei-engine/vendor/iztro/lib/star/majorStar.js) · [星位计算](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/vendor/openfate/ziwei-engine/vendor/iztro/lib/star/location.js) · [命身宫计算](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/vendor/openfate/ziwei-engine/vendor/iztro/lib/astro/palace.js) · [上游图鉴](https://github.com/openfate-ai/ziwei-engine/blob/94618605bd2cd21cc8cee7aaba0dfdf28e14fa42/atlas/manifest.json) · [原始实验](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/experiments/pattern-coverage/README.md) · [署名与来源](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/NOTICE.md)

合成示例用于传统文化与软件研究，无法据此判断预测效力。原始规则与格名来自 OpenFate，安星采用 SylarLong 的 iztro。FatePal 增加了分钟对照、图解和条件分析。

FatePal 1.5.0 · `openfate-ziwei-patterns/1` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [MIT](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/LICENSE)
