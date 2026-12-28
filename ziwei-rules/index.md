# Why six Zi Wei Dou Shu patterns never match in this profile

[Choose a pattern](https://prcrecluse.github.io/fatepal/ziwei-rules/#guide) · [All 147 rules](https://prcrecluse.github.io/fatepal/patterns/) · [English](https://prcrecluse.github.io/fatepal/ziwei-rules/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-rules/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-rules/index.md)

For each of six Zi Wei Dou Shu rules, the required placements conflict. Move the clock by one minute to see which checks pass separately and why they cannot all pass together.

The conclusion applies to the Zhongzhou placement settings and rule definitions used here. Other schools may read the same names differently.

All seven pairs use June 15 in the year shown. Each uses a synthetic female input, the Gregorian calendar, UTC+08:00, 120° E, 30° N, civil time and a midnight day boundary. Only the clock changes.

01. [The lights and Zi Wei · 金輿扶駕](https://prcrecluse.github.io/fatepal/ziwei-rules/#lights-emperor)
02. [Wealth and Prison · 財與囚仇](https://prcrecluse.github.io/fatepal/ziwei-rules/#wealth-prison)
03. [Shelter and Seal supporting Body · 蔭印拱身](https://prcrecluse.github.io/fatepal/ziwei-rules/#shade-seal-body)
04. [Horse and Blade · 馬頭帶劍](https://prcrecluse.github.io/fatepal/ziwei-rules/#horse-and-blade)
05. [Wealth and Seal flanking Lu · 財印夾祿](https://prcrecluse.github.io/fatepal/ziwei-rules/#wealth-seal-lu)
06. [Wealth and Shelter flanking the Seal · 財蔭夾印](https://prcrecluse.github.io/fatepal/ziwei-rules/#wealth-shade-seal)
07. [Arrow at Wu · 馬頭帶箭（午宮式）](https://prcrecluse.github.io/fatepal/ziwei-rules/#blade-at-noon)

## The lights and Zi Wei · 金輿扶駕

`lights-emperor` · [2004-06-15](https://prcrecluse.github.io/fatepal/ziwei-rules/#lights-emperor) · [Find this rule](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lights-emperor)

At 18:59, Zi Wei occupies Life at 申. The Moon is next door at 酉, but the Sun is at 巳. At 19:00 the Sun at 午 and the Moon at 申 flank Life at 未. Zi Wei is now at 酉.

| Placements | 18:59 | 19:00 |
| --- | --- | --- |
| Life 命 | 申 | 未 |
| Zi Wei 紫微 | 申 | 酉 |
| Sun 太陽 | 巳 | 午 |
| Moon 太陰 | 酉 | 申 |

**Both checks must pass**

| Checks | 18:59 | 19:00 |
| --- | --- | --- |
| Zi Wei in Life | Pass `matched` | Fail `miss` |
| Sun and Moon flank Life | Fail `miss` | Pass `matched` |
| **Full rule** | No match `miss` | No match `miss` |

The Sun is always three places behind Zi Wei. Whenever Zi Wei occupies Life, the Sun cannot be one of its two immediate neighbors.

`太陽 = z − 3`

### Original checks and chart references

Each JSON Pointer starts at the full natal chart. Native check labels retain their original spelling. SHA-256 covers the UTF-8 JSON with two-space indentation and a final newline.

#### 18:59 · 2004-06-15T10:59:00.000Z

`openfate-ziwei-natal/1` · SHA-256 `8d3418e7346b1ac05b74d3f1e1a39c4ebc9b645d5c04e41fed1a2a54efcc7620`

```text
全部條件 = miss
  命 會齊 紫微 = matched
  命 分夾兩鄰 太陽 太陰 = miss
```

Engine references

```text
/palaces/6/name = "命宮"
/palaces/6/majorStars/0/name = "紫微"
/palaces/5/name = "兄弟"
/palaces/7/name = "父母"
/palaces/3/majorStars/0/name = "太陽"
/palaces/7/majorStars/0/name = "太陰"
```

Additional palace indices and branches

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

Engine references

```text
/palaces/5/name = "命宮"
/palaces/7/majorStars/0/name = "紫微"
/palaces/4/name = "兄弟"
/palaces/6/name = "父母"
/palaces/4/majorStars/0/name = "太陽"
/palaces/6/majorStars/1/name = "太陰"
```

Additional palace indices and branches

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

## Wealth and Prison · 財與囚仇

`wealth-prison` · [2019-06-15](https://prcrecluse.github.io/fatepal/ziwei-rules/#wealth-prison) · [Find this rule](https://prcrecluse.github.io/fatepal/patterns/#ziwei-wealth-prison)

At 04:59, Wu Qu occupies Life at 辰. At 05:00, Lian Zhen occupies Life at 卯. The individual checks switch, while both “together” checks still fail.

| Placements | 04:59 | 05:00 |
| --- | --- | --- |
| Life 命 | 辰 | 卯 |
| Body 身 | 申 | 酉 |
| Wu Qu 武曲 | 辰 | 未 |
| Lian Zhen 廉貞 | 子 | 卯 |

**Both stars in Life or both in Body**

| Checks | 04:59 | 05:00 |
| --- | --- | --- |
| Together in Life | Fail `miss` | Fail `miss` |
| ↳ Wu Qu in Life | Pass `matched` | Fail `miss` |
| ↳ Lian Zhen in Life | Fail `miss` | Pass `matched` |
| Together in Body | Fail `miss` | Fail `miss` |
| ↳ Wu Qu in Body | Fail `miss` | Fail `miss` |
| ↳ Lian Zhen in Body | Fail `miss` | Fail `miss` |
| **Full rule** | No match `miss` | No match `miss` |

Both stars follow Zi Wei. Wu Qu is four places back and Lian Zhen eight. The four-place gap rules out sharing any palace, including Life or Body.

`武曲 = z − 4   ·   廉貞 = z − 8`

### Original checks and chart references

Each JSON Pointer starts at the full natal chart. Native check labels retain their original spelling. SHA-256 covers the UTF-8 JSON with two-space indentation and a final newline.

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

Engine references

```text
/palaces/2/name = "命宮"
/palaces/2/majorStars/0/name = "武曲"
/palaces/10/majorStars/0/name = "廉貞"
/palaces/6/name = "官祿"
```

Additional palace indices and branches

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

Engine references

```text
/palaces/1/name = "命宮"
/palaces/5/majorStars/0/name = "武曲"
/palaces/1/majorStars/0/name = "廉貞"
/palaces/7/name = "遷移"
```

Additional palace indices and branches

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

## Shelter and Seal supporting Body · 蔭印拱身

`shade-seal-body` · [2020-06-15](https://prcrecluse.github.io/fatepal/ziwei-rules/#shade-seal-body) · [Find this rule](https://prcrecluse.github.io/fatepal/patterns/#ziwei-shade-seal-body)

Body and Property switch between 未 and 申. Only Tian Xiang at 丑 meets Body at 02:59, only Tian Liang at 寅 at 03:00. Both charts keep 地空, 地劫, 天空, 截空 and 旬空 out of Body.

| Placements | 02:59 | 03:00 |
| --- | --- | --- |
| Body 身 | 未 | 申 |
| Property 田宅 | 申 | 未 |
| Tian Xiang 天相 | 丑 | 丑 |
| Tian Liang 天梁 | 寅 | 寅 |

**All three checks must pass**

| Checks | 02:59 | 03:00 |
| --- | --- | --- |
| Body in Property | Fail `miss` | Fail `miss` |
| Both stars meet Body externally | Fail `miss` | Fail `miss` |
| Body clear of all five empty stars | Pass `matched` | Pass `matched` |
| **Full rule** | No match `miss` | No match `miss` |

Property is three steps from Life. Body can be only 0, 2, 4, 6, 8 or 10 steps away. A second check also fails. The external meeting positions are 4, 6 and 8 steps from Body. Two adjacent stars cannot both occupy them.

**Leap month** · June 15, 2020 was day 24 of the leap fourth lunar month. These charts use split-halves. Under the upstream same-month setting the Body and Property pairs are 午/未 and 未/午. The rule still misses both times.

### Original checks and chart references

Each JSON Pointer starts at the full natal chart. Native check labels retain their original spelling. SHA-256 covers the UTF-8 JSON with two-space indentation and a final newline.

#### 02:59 · 2020-06-14T18:59:00.000Z

`openfate-ziwei-natal/1` · SHA-256 `ad94c000cb8c3e44b7b96b9dbb88b9c8be9cb266f48c132752b633a630fdd919`

```text
全部條件 = miss
  身 同一宮 田宅 = miss
  身:外會 會齊 天梁 天相 = miss
  身 避開 地空 地劫 天空 截空 旬空 = matched
```

Engine references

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

Additional palace indices and branches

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

Engine references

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

Additional palace indices and branches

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

## Horse and Blade · 馬頭帶劍

`horse-and-blade` · [2021-06-15](https://prcrecluse.github.io/fatepal/ziwei-rules/#horse-and-blade) · [Find this rule](https://prcrecluse.github.io/fatepal/patterns/#ziwei-horse-and-blade)

The Horse stays at 亥 and the Blade stays at 戌. Life moves from 亥 to 戌 at 15:00. Each star occupies Life once, on a different chart.

| Placements | 14:59 | 15:00 |
| --- | --- | --- |
| Life 命 | 亥 | 戌 |
| Horse 天馬 | 亥 | 亥 |
| Blade 擎羊 | 戌 | 戌 |

**Both checks must pass**

| Checks | 14:59 | 15:00 |
| --- | --- | --- |
| Horse in Life | Pass `matched` | Fail `miss` |
| Blade in Life | Fail `miss` | Pass `matched` |
| **Full rule** | No match `miss` | No match `miss` |

Across all 60 year stem–branch pairs the Horse occupies 寅, 巳, 申 or 亥. The Blade occupies 卯, 辰, 午, 未, 酉, 戌, 子 or 丑. The sets have no common branch.

[Arrow at Wu · 馬頭帶箭（午宮式）](https://prcrecluse.github.io/fatepal/ziwei-rules/#blade-at-noon)

### Original checks and chart references

Each JSON Pointer starts at the full natal chart. Native check labels retain their original spelling. SHA-256 covers the UTF-8 JSON with two-space indentation and a final newline.

#### 14:59 · 2021-06-15T06:59:00.000Z

`openfate-ziwei-natal/1` · SHA-256 `a5c103da0e336eefcf616105d850c950bd4e074491b9401c4b9c180d90680cef`

```text
全部條件 = miss
  命 會齊 天馬 = matched
  命 會齊 擎羊 = miss
```

Engine references

```text
/palaces/9/name = "命宮"
/palaces/9/minorStars/1/name = "天馬"
/palaces/8/minorStars/1/name = "擎羊"
```

Additional palace indices and branches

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

Engine references

```text
/palaces/8/name = "命宮"
/palaces/9/minorStars/0/name = "天馬"
/palaces/8/minorStars/0/name = "擎羊"
```

Additional palace indices and branches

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

## Wealth and Seal flanking Lu · 財印夾祿

`wealth-seal-lu` · [2024-06-15](https://prcrecluse.github.io/fatepal/ziwei-rules/#wealth-seal-lu) · [Find this rule](https://prcrecluse.github.io/fatepal/patterns/#ziwei-wealth-seal-lu)

At 08:59 Lu Cun is in Life at 寅. Tian Xiang at 卯 is next door, but Tian Liang sits at 辰, leaving the flank at 丑 unfilled. At 09:00 Life moves to 丑 and Tian Xiang joins Lu Cun at 寅.

| Placements | 08:59 | 09:00 |
| --- | --- | --- |
| Life 命 | 寅 | 丑 |
| Wealth 財帛 | 戌 | 酉 |
| Lu Cun 祿存 | 寅 | 寅 |
| Tian Xiang 天相 | 卯 | 寅 |
| Tian Liang 天梁 | 辰 | 卯 |

**Both checks must pass**

| Checks | 08:59 | 09:00 |
| --- | --- | --- |
| Lu Cun in either palace | Pass `matched` | Fail `miss` |
| ↳ Lu Cun in Life | Pass `matched` | Fail `miss` |
| ↳ Lu Cun in Wealth | Fail `miss` | Fail `miss` |
| Tian Liang and Tian Xiang flank Lu Cun | Fail `miss` | Fail `miss` |
| **Full rule** | No match `miss` | No match `miss` |

In this definition the two flanking stars are Tian Xiang and Tian Liang. They are one step apart. Stars flanking a central palace must be two steps apart across it.

`天相 = f + 4   ·   天梁 = f + 5`

### Original checks and chart references

Each JSON Pointer starts at the full natal chart. Native check labels retain their original spelling. SHA-256 covers the UTF-8 JSON with two-space indentation and a final newline.

#### 08:59 · 2024-06-15T00:59:00.000Z

`openfate-ziwei-natal/1` · SHA-256 `2e0ea8560afe940f3ab5f4e05f73d4ea7ef922ea4f754a560ab5c45ffcd928ed`

```text
全部條件 = miss
  任一組成立 = matched
    命 會齊 祿存 = matched
    財帛 會齊 祿存 = miss
  祿存 分夾兩鄰 天梁 天相 = miss
```

Engine references

```text
/palaces/0/name = "命宮"
/palaces/0/minorStars/0/name = "祿存"
/palaces/8/name = "財帛"
/palaces/1/name = "父母"
/palaces/11/name = "兄弟"
/palaces/2/majorStars/1/name = "天梁"
/palaces/1/majorStars/0/name = "天相"
```

Additional palace indices and branches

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

Engine references

```text
/palaces/11/name = "命宮"
/palaces/0/minorStars/0/name = "祿存"
/palaces/7/name = "財帛"
/palaces/0/name = "父母"
/palaces/1/name = "福德"
/palaces/1/majorStars/1/name = "天梁"
/palaces/0/majorStars/1/name = "天相"
```

Additional palace indices and branches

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

## Wealth and Shelter flanking the Seal · 財蔭夾印

`wealth-shade-seal` · [2025-06-15](https://prcrecluse.github.io/fatepal/ziwei-rules/#wealth-shade-seal) · [Find this rule](https://prcrecluse.github.io/fatepal/patterns/#ziwei-wealth-shade-seal)

Tian Xiang is at 卯 and Tian Liang at 辰. Wu Qu would have to occupy 寅, but it is at 丑. Life leaves 卯 at 07:00 while the three stars keep their branches.

| Placements | 06:59 | 07:00 |
| --- | --- | --- |
| Life 命 | 卯 | 寅 |
| Property 田宅 | 午 | 巳 |
| Tian Xiang 天相 | 卯 | 卯 |
| Tian Liang 天梁 | 辰 | 辰 |
| Wu Qu 武曲 | 丑 | 丑 |

**Both checks must pass**

| Checks | 06:59 | 07:00 |
| --- | --- | --- |
| Tian Xiang in either palace | Pass `matched` | Fail `miss` |
| ↳ Tian Xiang in Life | Pass `matched` | Fail `miss` |
| ↳ Tian Xiang in Property | Fail `miss` | Fail `miss` |
| Wu Qu and Tian Liang flank Tian Xiang | Fail `miss` | Fail `miss` |
| **Full rule** | No match `miss` | No match `miss` |

The difference between the positions of Wu Qu and Tian Xiang is always even. It can never be one step in either direction.

`武曲 − 天相 = (z − 4) − (−z + 4) = 2z − 8`

### Original checks and chart references

Each JSON Pointer starts at the full natal chart. Native check labels retain their original spelling. SHA-256 covers the UTF-8 JSON with two-space indentation and a final newline.

#### 06:59 · 2025-06-14T22:59:00.000Z

`openfate-ziwei-natal/1` · SHA-256 `fd6c680259cbfe7a97339ea9246a391f9d256b31da83efd6f9440770bdce26ca`

```text
全部條件 = miss
  任一組成立 = matched
    命 會齊 天相 = matched
    田宅 會齊 天相 = miss
  天相 分夾兩鄰 武曲 天梁 = miss
```

Engine references

```text
/palaces/1/name = "命宮"
/palaces/1/majorStars/0/name = "天相"
/palaces/4/name = "田宅"
/palaces/0/name = "兄弟"
/palaces/2/name = "父母"
/palaces/11/majorStars/0/name = "武曲"
/palaces/2/majorStars/1/name = "天梁"
```

Additional palace indices and branches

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

Engine references

```text
/palaces/0/name = "命宮"
/palaces/1/majorStars/0/name = "天相"
/palaces/3/name = "田宅"
/palaces/1/name = "父母"
/palaces/2/name = "福德"
/palaces/11/majorStars/0/name = "武曲"
/palaces/2/majorStars/1/name = "天梁"
```

Additional palace indices and branches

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

## Arrow at Wu · 馬頭帶箭（午宮式）

`blade-at-noon` · [2026-06-15](https://prcrecluse.github.io/fatepal/ziwei-rules/#blade-at-noon) · [Find this rule](https://prcrecluse.github.io/fatepal/patterns/#ziwei-blade-at-noon)

At 00:59, Life and the Blade occupy 午. At 01:00 Life moves to 巳. The Blade stays at 午, and the Horse remains at 申 both times.

| Placements | 00:59 | 01:00 |
| --- | --- | --- |
| Life 命 | 午 | 巳 |
| Blade 擎羊 | 午 | 午 |
| Horse 天馬 | 申 | 申 |

**Both checks must pass**

| Checks | 00:59 | 01:00 |
| --- | --- | --- |
| Life at Wu (午) | Pass `matched` | Fail `miss` |
| Blade in Life | Pass `matched` | Fail `miss` |
| **Full rule** | Match `matched` | No match `miss` |

Wu (午) names the branch of Life. A birth at noon is not required. This variant checks only that Life is at 午 and contains the Blade. The similarly named 馬頭帶劍 requires the Horse as well and misses both charts.

[Horse and Blade · 馬頭帶劍](https://prcrecluse.github.io/fatepal/ziwei-rules/#horse-and-blade)

### Original checks and chart references

Each JSON Pointer starts at the full natal chart. Native check labels retain their original spelling. SHA-256 covers the UTF-8 JSON with two-space indentation and a final newline.

#### 00:59 · 2026-06-14T16:59:00.000Z

`openfate-ziwei-natal/1` · SHA-256 `3200982eb17abb922236a454d30b5432e9a40f79a7d817acc4c9a9c52b709d33`

```text
全部條件 = matched
  命 地支 午 = matched
  命 會齊 擎羊 = matched
```

Engine references

```text
/palaces/4/name = "命宮"
/palaces/4/branch = "午"
/palaces/4/minorStars/1/name = "擎羊"
```

Additional palace indices and branches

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

Engine references

```text
/palaces/3/name = "命宮"
/palaces/3/branch = "巳"
/palaces/4/minorStars/1/name = "擎羊"
```

Additional palace indices and branches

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

## Why more dates cannot help

Number the twelve places from 寅 at 0 to 丑 at 11. Adding 12 returns to the same place. Let z be the position of Zi Wei (紫微) and f = −z the position of Tian Fu (天府). Flanking means occupying both immediate neighbors, one star on each side.

12 Zi Wei positions × 12 Life positions × 6 Body offsets × 60 Year pairs × 2 Empty-star cases = 103,680 possible combinations to check

Allow the variables to vary independently, even when the calendar might exclude some combinations. None of the six rule trees can pass in this larger set. These are logical combinations, so their count cannot be used as a birth frequency.

### Scope of the comparison

Of the 83 Zi Wei rules, 75 match at least once in 336 original and 81 supplemental calculations. The six above return miss on all 417 charts. The two remaining rules, 衣錦還鄉 and 水上駕星, require observations beyond birth data and return needs-input. The noon comparison belongs to the 75.

The upstream atlas records 1,111,872 charts and zero matches for each of the six IDs. This is a published count from the same placement algorithm. The constraints above explain the zero.

The conclusion applies to the Zhongzhou placement settings and rule definitions used here. Other schools may read the same names differently.

## Reproduce the examples

Use a local FatePal checkout containing experiments/ziwei-six and the locked Node dependencies. Run these commands from the project root. The first recomputes the 14 inputs. The second checks the conditions over the expanded set. The commands on each example select one rule by its ID.

```sh
node experiments/ziwei-six/run.mjs . --all
node experiments/ziwei-six/run.mjs . --proof
```

With the original v1.5.0 code alone, the public chart API can also replay the opening pair. Use this example from the project root.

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

## Sources and reuse

[Rule definitions](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/vendor/openfate/ziwei-engine/src/pattern-rules.cjs) · [Evaluation logic](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/vendor/openfate/ziwei-engine/src/patterns.cjs) · [Major-star order](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/vendor/openfate/ziwei-engine/vendor/iztro/lib/star/majorStar.js) · [Star positions](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/vendor/openfate/ziwei-engine/vendor/iztro/lib/star/location.js) · [Body and Life](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/vendor/openfate/ziwei-engine/vendor/iztro/lib/astro/palace.js) · [Upstream atlas](https://github.com/openfate-ai/ziwei-engine/blob/94618605bd2cd21cc8cee7aaba0dfdf28e14fa42/atlas/manifest.json) · [Original study](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/experiments/pattern-coverage/README.md) · [Credits](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/NOTICE.md)

The examples use synthetic inputs for cultural and software study. They establish no predictive validity. Original rules and labels by OpenFate. Placements use SylarLong’s iztro. FatePal adds the minute comparisons, diagrams and constraint analysis.

FatePal 1.5.0 · `openfate-ziwei-patterns/1` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [MIT](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/LICENSE)
