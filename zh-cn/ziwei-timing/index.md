# 紫微时间层对照 · FatePal

从同一颗星出发，对照大限、小限、流年与流月。逐日查看命宫何时变化，弄清同一颗星为何会对应不同宫名。

[English](https://prcrecluse.github.io/fatepal/ziwei-timing/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-timing/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-timing/)

本页不发送、不保存输入，也不把输入写入链接。切换语言会重新载入示例。 本工具用于核对传统排盘规则，不能预测事件。日期和宫位可能让人辨认出命盘，分享前请留意隐私。

## 合成示例 · 闰月十五至十六

1995-06-15 · 09:37 UTC+08:00 · 女 · 民用时间 · 00:00 换日 · 2025-08-08 → 2025-08-09

### 紫微时间层 · 2025-08-08

农历2025年闰6月15日 · 虚岁 31

每一层都在原盘的某个宫位起命宫。第二列干支中的天干决定这一层的四化。

| 层次 | 干支 | 下标 | 对应本命宫位 | 该宫地支 |
| --- | --- | --- | --- | --- |
| 本命 | 乙亥 | 11 | 命宫 | 丑 |
| 大限 | 己卯 | 1 | 福德 | 卯 |
| 小限 | 癸未 | 5 | 迁移 | 未 |
| 流年 | 乙巳 | 3 | 官禄 | 巳 |
| 流月 | 癸未 | 9 | 夫妻 | 亥 |

大限虚岁 26–35 · `/palaces/1/decadeAges`

生年地支为亥，小限从虚岁一岁起算 · `(11 − 30) mod 12 = 5`

流月命宫下标，每 12 宫循环 · `(3 − 5 + 5 + 6) mod 12 = 9`

依次代入流年命宫下标、折算后的生月、出生时辰序号与折算后的目标月。闰月从十六起按下一个月计。

#### 四化落点

每格依次列出星名、原盘下标和这一层的宫名。

| 层次 | 禄 | 权 | 科 | 忌 |
| --- | --- | --- | --- | --- |
| 本命 | 天机 [1] 福德 | 天梁 [3] 官禄 | 紫微 [2] 田宅 | 太阴 [11] 命宫 |
| 大限 | 武曲 [10] 子女 | 贪狼 [0] 兄弟 | 天梁 [3] 福德 | 文曲 [7] 迁移 |
| 小限 | 破军 [8] 田宅 | 巨门 [1] 财帛 | 太阴 [11] 迁移 | 贪狼 [0] 疾厄 |
| 流年 | 天机 [1] 夫妻 | 天梁 [3] 命宫 | 紫微 [2] 兄弟 | 太阴 [11] 财帛 |
| 流月 | 破军 [8] 兄弟 | 巨门 [1] 官禄 | 太阴 [11] 福德 | 贪狼 [0] 田宅 |

#### 复核一颗星

两层天干相同，原盘下标 11 的太阴在两层都化科。两层命宫起点不同，因此这颗星对应的宫名也不同。

- 小限 癸未 [5] → 迁移
- 流月 癸未 [9] → 福德

- 本命星曜 · `/palaces/11/majorStars/1/name` = `太陰`
- 原盘四化 · `/palaces/11/majorStars/1/transformation` = `忌`
- 天干四化表 · `/heavenlyStems/guiHeavenly/mutagen/2` = `taiyinMaj`

### 逐日核对 · 2025-08-08 → 2025-08-09

共核对 2 个日期。首行是起点，此后每逢农历初一都列出，即使四层都没有改变。

| 日期 | 农历 | 分界 | 命宫下标变化 | 四化星曜变化 | 流月干支与下标 |
| --- | --- | --- | --- | --- | --- |
| 2025-08-08 | 农历2025年闰6月15日 | 起点 | — | — | 癸未 [9] |
| 2025-08-09 | 农历2025年闰6月16日 | 闰月十六 | 流月 | 流月 | 甲申 [10] |

仅比较首尾日期时有差异的层次 · 流月

即使宫位未动，首尾比较也会计入童限结束、超出表格范围等状态变化。每个日期都单独计算。

## 五个可以复算的问题

### [太阴为什么会有两个宫名？](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-timing/#case-leap)

2025-08-08，小限和流月同为癸未，都让原盘下标 11 的太阴化科。两层命宫分别从 5 和 9 算起，太阴便分别对应迁移和福德。原盘记录的太阴化忌仍然保留。

1995-06-15 · 09:37 UTC+08:00 · 女 · 民用时间 · 00:00 换日 · 2025-08-08 → 2025-08-09

### [每逢初一都换层吗？](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-timing/#case-month)

这 32 天里，7 月 25 日是闰六月初一，8 月 23 日是七月初一，两天都没有换层。实际变化发生在 8 月 9 日闰六月十六，流月从癸未 [9] 转为甲申 [10]。

1995-06-15 · 09:37 UTC+08:00 · 女 · 民用时间 · 00:00 换日 · 2025-07-24 → 2025-08-24

### [虚岁何时加一？](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-timing/#case-year)

2026-02-17 是农历新年，虚岁从 31 增至 32，流年由乙巳转为丙午。大限仍在下标 1，覆盖虚岁 26 至 35。小限、流月都换了位置。

1995-06-15 · 09:37 UTC+08:00 · 女 · 民用时间 · 00:00 换日 · 2026-02-16 → 2026-02-17

### [进入大限时，宫位会不动吗？](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-timing/#case-child)

1994 年出生的这张水二局命盘，童限和第一步大限都用丁丑 [11]。1995-01-31 进入虚岁 2，状态发生变化，这一层的命宫和四化星曜都没变。

1994-06-15 · 09:37 UTC+08:00 · 女 · 民用时间 · 00:00 换日 · 1995-01-30 → 1995-01-31

### [小限为何留空？](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-timing/#case-limit)

1901 年的合成盘在 2021-02-12 到了虚岁 121。小限表只到 120，这一层的四化留空。下标 9 的大限仍可查到虚岁 124。表格范围与寿命无关。

1901-06-15 · 09:37 UTC+08:00 · 女 · 民用时间 · 00:00 换日 · 2021-02-11 → 2021-02-12

## 如何复核

本命盘采用 OpenFate 中州派配置和 iztro 默认四化表。流年与虚岁按农历新年切换，闰月十六起按下月计算。这里只对照大限、小限、流年与流月，未推流日或流时。

命令行示例列出 8 月 8 日的盘面，并逐日核对 7 月 24 日至 8 月 24 日这 32 天。网页选择“两次初一”即可复算该区间。

```sh
node examples/ziwei-timing.mjs zh-CN
node experiments/ziwei-timing/verify.mjs
```

- [示例与公式](https://github.com/PRCrecluse/fatepal/blob/main/docs/ziwei-timing.md)
- [计算源码](https://github.com/PRCrecluse/fatepal/blob/main/src/ziwei-timing.mjs)
- [天干四化表](https://github.com/PRCrecluse/fatepal/blob/main/vendor/openfate/ziwei-engine/vendor/iztro/lib/data/heavenlyStems.js)
- [复算验证](https://github.com/PRCrecluse/fatepal/blob/main/experiments/ziwei-timing/README.md)
- [紫微十二宫](https://prcrecluse.github.io/fatepal/zh-cn/palaces/)
- [个人报告](https://prcrecluse.github.io/fatepal/zh-cn/personal-report/)
- [来源与许可](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)

OpenFate Zi Wei 0.3.0 · iztro 2.5.8 · Zhongzhou · split-halves · lunar-lite 0.2.9 · lunar-typescript 1.8.7

FatePal contributors · OpenFate Engineering · SylarLong · 6tail · MIT · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
