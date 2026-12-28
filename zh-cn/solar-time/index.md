# 真太阳时会改变八字时柱吗？

FatePal Solar Time Comparisons 1.0.0 · [FatePal](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/) · [源码与复算步骤](https://github.com/PRCrecluse/fatepal/blob/main/experiments/solar/README.md)

时钟往回拨时，同一个钟点会出现两次。24 组这样的样例按钟表时间排盘，两次的时柱都相同。两边都改用真太阳时后，有 12 组的时柱不同，紫微斗数的命宫地支也随之改变。

## 同一天的两个 01:30 · 纽约 · 2021 年 11 月 7 日

按钟表时间，两次都是乙丑时。校正后，一个在 01:00 前，一个在 01:00 后。

| FPX-049 | A | B |
| --- | --- | --- |
| 钟表时间 | 01:30:00 · 乙丑 | 01:30:00 · 乙丑 |
| 真太阳时 | 00:50:20 · 甲子 | 01:50:20 · 乙丑 |

这四盘按排盘时间查表都得戊戌月。用 UTC 比较，两个时刻均已过立冬，得己亥月。计算时应分别沿用各自的口径。

## 哪些设置会让两边的结果不同？

每组有 24 对合成样例，A、B 之间只改一个输入。先用钟表时间算两边，再用真太阳时重算两边。每根横条表示同一种时间下，所选字段在 A、B 两边不同的样例数。

| 时柱 | 钟表时间 | 真太阳时 |
| --- | --- | --- |
| 换日规则 | 0 / 24 | 0 / 24 |
| 时区回拨 | 0 / 24 | 12 / 24 |
| 跨时辰的一分钟 | 24 / 24 | 2 / 24 |
| 相差十五分钟 | 0 / 24 | 0 / 24 |
| 纬度 | 0 / 24 | 0 / 24 |
| 经度 | 0 / 24 | 12 / 24 |

## 23:08 一定已经过了子初吗？

2000 年 2 月 29 日，东经 120° 的 23:08 校正后为 22:55:32。此时把换日从午夜改为 23:00，两边仍是丁巳日。若直接用钟表时间，两边分别是丁巳日和戊午日。 [FPX-002](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-002)

## 时区回拨会改变紫微斗数命宫吗？

伦敦的两个 01:30 相差一小时。启用真太阳时后，命宫地支分别为戌和酉。无论是否校正，西占上升星座都从狮子座变为处女座。 [FPX-057](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-057)

## 只差一分钟，时柱会变吗？

00:59 与 01:00 正好跨过时辰边界。校正后是 00:46:26 与 00:47:26，都属壬子时。24 组一分钟对照按钟表时间算，时柱全都改变。改用真太阳时后只剩 2 组改变。 [FPX-073](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-073)

## 为什么紫微安星日期会退回前一天？

同一瞬间，紫微取时在东经 111° 为 2 月 28 日 23:20:26，在东经 126° 为 29 日 00:20:26。两边都以午夜换日，只有前一个落在前一天。 [FPX-145](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-145)

## 复算这组实验

从 FatePal Chart Pairs 1.0.0 的 168 对合成样例出发。FPX-025 至 FPX-048 已经在切换真太阳时，单独保留在原始数据里。剩下 144 对各算四次，共 576 行。样例刻意选在边界附近，统计结果不能代表真实人群比例，也不能证明解读有预测效力。

另用 Python、Skyfield 和 JPL DE421 复核，576 行的日柱、时柱、紫微安星日期和上升星座都吻合。8 行月柱差异集中在 FPX-049 和 FPX-053。288 行真太阳时中有 151 行的紫微取时比八字晚 1 秒，表内分别保留。命宫排法和规则命中没有独立复算。

```sh
npm ci --ignore-scripts
node experiments/solar/run.mjs FPX-049
node experiments/solar/run.mjs
```

[CSV · 576](https://prcrecluse.github.io/fatepal/solar-time/clocks.csv) · [JSONL · 144](https://prcrecluse.github.io/fatepal/solar-time/comparisons.jsonl) · [JSON · 6 × 18](https://prcrecluse.github.io/fatepal/solar-time/summary.json) · [SHA-256](https://prcrecluse.github.io/fatepal/solar-time/SHA256SUMS)

[独立复核](https://prcrecluse.github.io/fatepal/zh-cn/verification/) · [原始对照](https://prcrecluse.github.io/fatepal/zh-cn/data/) · [真太阳时](https://fatepal.ai/learn/calendar/mean-apparent-solar-time) · [源码与复算步骤](https://github.com/PRCrecluse/fatepal/blob/main/experiments/solar/README.md) · [OpenFate · 原始来源与改动](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 方法与案例索引

| ID | 比较字段 | 钟表时间 · 时柱 A → B | 真太阳时 · 时柱 A → B | 真太阳时 · 命宫地支 A → B |
| --- | --- | --- | --- | --- |
| [FPX-001](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-001) | 换日规则 | 甲子 → 甲子 | 甲子 → 甲子 | 寅 → 寅 |
| [FPX-002](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-002) | 换日规则 | 壬子 → 壬子 | 辛亥 → 辛亥 | 卯 → 卯 |
| [FPX-003](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-003) | 换日规则 | 甲子 → 甲子 | 甲子 → 甲子 | 卯 → 卯 |
| [FPX-004](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-004) | 换日规则 | 壬子 → 壬子 | 壬子 → 壬子 | 卯 → 卯 |
| [FPX-005](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-005) | 换日规则 | 丙子 → 丙子 | 丙子 → 丙子 | 巳 → 巳 |
| [FPX-006](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-006) | 换日规则 | 壬子 → 壬子 | 壬子 → 壬子 | 巳 → 巳 |
| [FPX-007](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-007) | 换日规则 | 甲子 → 甲子 | 甲子 → 甲子 | 未 → 未 |
| [FPX-008](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-008) | 换日规则 | 戊子 → 戊子 | 戊子 → 戊子 | 申 → 申 |
| [FPX-009](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-009) | 换日规则 | 壬子 → 壬子 | 壬子 → 壬子 | 申 → 酉 |
| [FPX-010](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-010) | 换日规则 | 丙子 → 丙子 | 丙子 → 丙子 | 戌 → 戌 |
| [FPX-011](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-011) | 换日规则 | 庚子 → 庚子 | 庚子 → 庚子 | 戌 → 戌 |
| [FPX-012](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-012) | 换日规则 | 壬子 → 壬子 | 壬子 → 壬子 | 子 → 子 |
| [FPX-013](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-013) | 换日规则 | 丙子 → 丙子 | 丙子 → 丙子 | 丑 → 丑 |
| [FPX-014](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-014) | 换日规则 | 庚子 → 庚子 | 庚子 → 庚子 | 寅 → 寅 |
| [FPX-015](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-015) | 换日规则 | 庚子 → 庚子 | 庚子 → 庚子 | 卯 → 卯 |
| [FPX-016](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-016) | 换日规则 | 甲子 → 甲子 | 甲子 → 甲子 | 辰 → 辰 |
| [FPX-017](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-017) | 换日规则 | 丙子 → 丙子 | 丙子 → 丙子 | 巳 → 巳 |
| [FPX-018](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-018) | 换日规则 | 壬子 → 壬子 | 壬子 → 壬子 | 午 → 午 |
| [FPX-019](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-019) | 换日规则 | 甲子 → 甲子 | 甲子 → 甲子 | 未 → 未 |
| [FPX-020](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-020) | 换日规则 | 庚子 → 庚子 | 己亥 → 己亥 | 申 → 申 |
| [FPX-021](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-021) | 换日规则 | 甲子 → 甲子 | 甲子 → 甲子 | 酉 → 酉 |
| [FPX-022](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-022) | 换日规则 | 戊子 → 戊子 | 戊子 → 戊子 | 酉 → 酉 |
| [FPX-023](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-023) | 换日规则 | 壬子 → 壬子 | 壬子 → 壬子 | 亥 → 亥 |
| [FPX-024](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-024) | 换日规则 | 甲子 → 甲子 | 甲子 → 甲子 | 子 → 子 |
| [FPX-049](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-049) | 时区回拨 | 乙丑 → 乙丑 | 甲子 → 乙丑 | 亥 → 戌 |
| [FPX-050](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-050) | 时区回拨 | 癸丑 → 癸丑 | 壬子 → 癸丑 | 亥 → 戌 |
| [FPX-051](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-051) | 时区回拨 | 辛丑 → 辛丑 | 庚子 → 辛丑 | 戌 → 酉 |
| [FPX-052](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-052) | 时区回拨 | 己丑 → 己丑 | 戊子 → 己丑 | 亥 → 戌 |
| [FPX-053](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-053) | 时区回拨 | 乙丑 → 乙丑 | 甲子 → 乙丑 | 亥 → 戌 |
| [FPX-054](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-054) | 时区回拨 | 癸丑 → 癸丑 | 壬子 → 癸丑 | 亥 → 戌 |
| [FPX-055](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-055) | 时区回拨 | 辛丑 → 辛丑 | 庚子 → 辛丑 | 戌 → 酉 |
| [FPX-056](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-056) | 时区回拨 | 己丑 → 己丑 | 戊子 → 己丑 | 亥 → 戌 |
| [FPX-057](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-057) | 时区回拨 | 辛丑 → 辛丑 | 庚子 → 辛丑 | 戌 → 酉 |
| [FPX-058](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-058) | 时区回拨 | 己丑 → 己丑 | 戊子 → 己丑 | 亥 → 戌 |
| [FPX-059](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-059) | 时区回拨 | 丁丑 → 丁丑 | 丙子 → 丁丑 | 戌 → 酉 |
| [FPX-060](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-060) | 时区回拨 | 乙丑 → 乙丑 | 甲子 → 乙丑 | 戌 → 酉 |
| [FPX-061](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-061) | 时区回拨 | 辛丑 → 辛丑 | 辛丑 → 辛丑 | 酉 → 酉 |
| [FPX-062](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-062) | 时区回拨 | 己丑 → 己丑 | 己丑 → 己丑 | 戌 → 戌 |
| [FPX-063](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-063) | 时区回拨 | 丁丑 → 丁丑 | 丁丑 → 丁丑 | 酉 → 酉 |
| [FPX-064](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-064) | 时区回拨 | 乙丑 → 乙丑 | 乙丑 → 乙丑 | 酉 → 酉 |
| [FPX-065](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-065) | 时区回拨 | 辛丑 → 辛丑 | 辛丑 → 辛丑 | 寅 → 寅 |
| [FPX-066](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-066) | 时区回拨 | 己丑 → 己丑 | 己丑 → 己丑 | 卯 → 卯 |
| [FPX-067](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-067) | 时区回拨 | 丁丑 → 丁丑 | 丁丑 → 丁丑 | 寅 → 寅 |
| [FPX-068](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-068) | 时区回拨 | 己丑 → 己丑 | 己丑 → 己丑 | 寅 → 寅 |
| [FPX-069](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-069) | 时区回拨 | 辛丑 → 辛丑 | 辛丑 → 辛丑 | 寅 → 寅 |
| [FPX-070](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-070) | 时区回拨 | 己丑 → 己丑 | 己丑 → 己丑 | 卯 → 卯 |
| [FPX-071](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-071) | 时区回拨 | 丁丑 → 丁丑 | 丁丑 → 丁丑 | 寅 → 寅 |
| [FPX-072](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-072) | 时区回拨 | 己丑 → 己丑 | 己丑 → 己丑 | 寅 → 寅 |
| [FPX-073](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-073) | 跨时辰的一分钟 | 壬子 → 癸丑 | 壬子 → 壬子 | 寅 → 寅 |
| [FPX-074](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-074) | 跨时辰的一分钟 | 辛丑 → 壬寅 | 辛丑 → 辛丑 | 丑 → 丑 |
| [FPX-075](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-075) | 跨时辰的一分钟 | 甲寅 → 乙卯 | 甲寅 → 甲寅 | 丑 → 丑 |
| [FPX-076](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-076) | 跨时辰的一分钟 | 癸卯 → 甲辰 | 癸卯 → 癸卯 | 子 → 子 |
| [FPX-077](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-077) | 跨时辰的一分钟 | 戊辰 → 己巳 | 己巳 → 己巳 | 子 → 子 |
| [FPX-078](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-078) | 跨时辰的一分钟 | 乙巳 → 丙午 | 丙午 → 丙午 | 亥 → 亥 |
| [FPX-079](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-079) | 跨时辰的一分钟 | 戊午 → 己未 | 戊午 → 戊午 | 丑 → 丑 |
| [FPX-080](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-080) | 跨时辰的一分钟 | 癸未 → 甲申 | 癸未 → 癸未 | 丑 → 丑 |
| [FPX-081](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-081) | 跨时辰的一分钟 | 戊申 → 己酉 | 己酉 → 己酉 | 亥 → 亥 |
| [FPX-082](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-082) | 跨时辰的一分钟 | 癸酉 → 甲戌 | 甲戌 → 甲戌 | 子 → 子 |
| [FPX-083](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-083) | 跨时辰的一分钟 | 戊戌 → 己亥 | 己亥 → 己亥 | 亥 → 亥 |
| [FPX-084](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-084) | 跨时辰的一分钟 | 辛亥 → 壬子 | 壬子 → 壬子 | 子 → 子 |
| [FPX-085](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-085) | 跨时辰的一分钟 | 甲子 → 乙丑 | 甲子 → 甲子 | 丑 → 丑 |
| [FPX-086](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-086) | 跨时辰的一分钟 | 己丑 → 庚寅 | 己丑 → 己丑 | 丑 → 丑 |
| [FPX-087](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-087) | 跨时辰的一分钟 | 庚寅 → 辛卯 | 庚寅 → 庚寅 | 丑 → 丑 |
| [FPX-088](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-088) | 跨时辰的一分钟 | 乙卯 → 丙辰 | 乙卯 → 丙辰 | 丑 → 子 |
| [FPX-089](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-089) | 跨时辰的一分钟 | 戊辰 → 己巳 | 己巳 → 己巳 | 子 → 子 |
| [FPX-090](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-090) | 跨时辰的一分钟 | 乙巳 → 丙午 | 乙巳 → 乙巳 | 丑 → 丑 |
| [FPX-091](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-091) | 跨时辰的一分钟 | 戊午 → 己未 | 戊午 → 戊午 | 丑 → 丑 |
| [FPX-092](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-092) | 跨时辰的一分钟 | 乙未 → 丙申 | 乙未 → 乙未 | 子 → 子 |
| [FPX-093](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-093) | 跨时辰的一分钟 | 庚申 → 辛酉 | 庚申 → 辛酉 | 丑 → 子 |
| [FPX-094](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-094) | 跨时辰的一分钟 | 乙酉 → 丙戌 | 丙戌 → 丙戌 | 亥 → 亥 |
| [FPX-095](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-095) | 跨时辰的一分钟 | 庚戌 → 辛亥 | 辛亥 → 辛亥 | 子 → 子 |
| [FPX-096](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-096) | 跨时辰的一分钟 | 癸亥 → 甲子 | 甲子 → 甲子 | 子 → 子 |
| [FPX-097](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-097) | 相差十五分钟 | 壬子 → 壬子 | 壬子 → 壬子 | 寅 → 寅 |
| [FPX-098](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-098) | 相差十五分钟 | 辛丑 → 辛丑 | 辛丑 → 辛丑 | 丑 → 丑 |
| [FPX-099](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-099) | 相差十五分钟 | 癸丑 → 癸丑 | 癸丑 → 癸丑 | 寅 → 寅 |
| [FPX-100](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-100) | 相差十五分钟 | 壬寅 → 壬寅 | 壬寅 → 壬寅 | 丑 → 丑 |
| [FPX-101](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-101) | 相差十五分钟 | 丙寅 → 丙寅 | 丙寅 → 丙寅 | 卯 → 卯 |
| [FPX-102](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-102) | 相差十五分钟 | 癸卯 → 癸卯 | 癸卯 → 癸卯 | 寅 → 寅 |
| [FPX-103](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-103) | 相差十五分钟 | 乙卯 → 乙卯 | 乙卯 → 乙卯 | 辰 → 辰 |
| [FPX-104](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-104) | 相差十五分钟 | 庚辰 → 庚辰 | 庚辰 → 庚辰 | 辰 → 辰 |
| [FPX-105](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-105) | 相差十五分钟 | 甲辰 → 甲辰 | 甲辰 → 甲辰 | 辰 → 辰 |
| [FPX-106](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-106) | 相差十五分钟 | 己巳 → 己巳 | 己巳 → 己巳 | 巳 → 巳 |
| [FPX-107](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-107) | 相差十五分钟 | 癸巳 → 癸巳 | 癸巳 → 癸巳 | 巳 → 巳 |
| [FPX-108](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-108) | 相差十五分钟 | 丙午 → 丙午 | 丙午 → 丙午 | 午 → 午 |
| [FPX-109](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-109) | 相差十五分钟 | 庚午 → 庚午 | 庚午 → 庚午 | 未 → 未 |
| [FPX-110](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-110) | 相差十五分钟 | 乙未 → 乙未 | 乙未 → 乙未 | 未 → 未 |
| [FPX-111](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-111) | 相差十五分钟 | 乙未 → 乙未 | 乙未 → 乙未 | 申 → 申 |
| [FPX-112](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-112) | 相差十五分钟 | 庚申 → 庚申 | 庚申 → 庚申 | 申 → 申 |
| [FPX-113](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-113) | 相差十五分钟 | 壬申 → 壬申 | 壬申 → 壬申 | 酉 → 酉 |
| [FPX-114](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-114) | 相差十五分钟 | 己酉 → 己酉 | 己酉 → 己酉 | 酉 → 酉 |
| [FPX-115](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-115) | 相差十五分钟 | 辛酉 → 辛酉 | 辛酉 → 辛酉 | 戌 → 戌 |
| [FPX-116](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-116) | 相差十五分钟 | 戊戌 → 戊戌 | 戊戌 → 戊戌 | 酉 → 酉 |
| [FPX-117](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-117) | 相差十五分钟 | 壬戌 → 壬戌 | 壬戌 → 壬戌 | 亥 → 亥 |
| [FPX-118](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-118) | 相差十五分钟 | 丁亥 → 丁亥 | 丁亥 → 丁亥 | 戌 → 戌 |
| [FPX-119](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-119) | 相差十五分钟 | 辛亥 → 辛亥 | 辛亥 → 辛亥 | 子 → 子 |
| [FPX-120](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-120) | 相差十五分钟 | 甲子 → 甲子 | 甲子 → 甲子 | 子 → 子 |
| [FPX-121](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-121) | 纬度 | 壬子 → 壬子 | 壬子 → 壬子 | 寅 → 寅 |
| [FPX-122](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-122) | 纬度 | 辛丑 → 辛丑 | 辛丑 → 辛丑 | 丑 → 丑 |
| [FPX-123](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-123) | 纬度 | 癸丑 → 癸丑 | 癸丑 → 癸丑 | 寅 → 寅 |
| [FPX-124](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-124) | 纬度 | 壬寅 → 壬寅 | 壬寅 → 壬寅 | 丑 → 丑 |
| [FPX-125](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-125) | 纬度 | 丙寅 → 丙寅 | 丙寅 → 丙寅 | 卯 → 卯 |
| [FPX-126](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-126) | 纬度 | 癸卯 → 癸卯 | 癸卯 → 癸卯 | 寅 → 寅 |
| [FPX-127](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-127) | 纬度 | 乙卯 → 乙卯 | 乙卯 → 乙卯 | 辰 → 辰 |
| [FPX-128](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-128) | 纬度 | 庚辰 → 庚辰 | 庚辰 → 庚辰 | 辰 → 辰 |
| [FPX-129](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-129) | 纬度 | 甲辰 → 甲辰 | 甲辰 → 甲辰 | 辰 → 辰 |
| [FPX-130](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-130) | 纬度 | 己巳 → 己巳 | 己巳 → 己巳 | 巳 → 巳 |
| [FPX-131](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-131) | 纬度 | 癸巳 → 癸巳 | 癸巳 → 癸巳 | 巳 → 巳 |
| [FPX-132](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-132) | 纬度 | 丙午 → 丙午 | 丙午 → 丙午 | 午 → 午 |
| [FPX-133](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-133) | 纬度 | 庚午 → 庚午 | 庚午 → 庚午 | 未 → 未 |
| [FPX-134](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-134) | 纬度 | 乙未 → 乙未 | 乙未 → 乙未 | 未 → 未 |
| [FPX-135](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-135) | 纬度 | 乙未 → 乙未 | 乙未 → 乙未 | 申 → 申 |
| [FPX-136](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-136) | 纬度 | 庚申 → 庚申 | 庚申 → 庚申 | 申 → 申 |
| [FPX-137](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-137) | 纬度 | 壬申 → 壬申 | 壬申 → 壬申 | 酉 → 酉 |
| [FPX-138](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-138) | 纬度 | 己酉 → 己酉 | 己酉 → 己酉 | 酉 → 酉 |
| [FPX-139](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-139) | 纬度 | 辛酉 → 辛酉 | 辛酉 → 辛酉 | 戌 → 戌 |
| [FPX-140](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-140) | 纬度 | 戊戌 → 戊戌 | 戊戌 → 戊戌 | 酉 → 酉 |
| [FPX-141](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-141) | 纬度 | 壬戌 → 壬戌 | 壬戌 → 壬戌 | 亥 → 亥 |
| [FPX-142](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-142) | 纬度 | 丁亥 → 丁亥 | 丁亥 → 丁亥 | 戌 → 戌 |
| [FPX-143](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-143) | 纬度 | 辛亥 → 辛亥 | 辛亥 → 辛亥 | 子 → 子 |
| [FPX-144](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-144) | 纬度 | 甲子 → 甲子 | 甲子 → 甲子 | 子 → 子 |
| [FPX-145](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-145) | 经度 | 壬子 → 壬子 | 壬子 → 壬子 | 寅 → 寅 |
| [FPX-146](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-146) | 经度 | 辛丑 → 辛丑 | 庚子 → 辛丑 | 寅 → 丑 |
| [FPX-147](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-147) | 经度 | 癸丑 → 癸丑 | 癸丑 → 癸丑 | 寅 → 寅 |
| [FPX-148](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-148) | 经度 | 壬寅 → 壬寅 | 辛丑 → 壬寅 | 寅 → 丑 |
| [FPX-149](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-149) | 经度 | 丙寅 → 丙寅 | 丙寅 → 丙寅 | 卯 → 卯 |
| [FPX-150](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-150) | 经度 | 癸卯 → 癸卯 | 壬寅 → 癸卯 | 卯 → 寅 |
| [FPX-151](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-151) | 经度 | 乙卯 → 乙卯 | 乙卯 → 乙卯 | 辰 → 辰 |
| [FPX-152](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-152) | 经度 | 庚辰 → 庚辰 | 己卯 → 庚辰 | 巳 → 辰 |
| [FPX-153](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-153) | 经度 | 甲辰 → 甲辰 | 甲辰 → 甲辰 | 辰 → 辰 |
| [FPX-154](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-154) | 经度 | 己巳 → 己巳 | 戊辰 → 己巳 | 午 → 巳 |
| [FPX-155](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-155) | 经度 | 癸巳 → 癸巳 | 癸巳 → 癸巳 | 巳 → 巳 |
| [FPX-156](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-156) | 经度 | 丙午 → 丙午 | 乙巳 → 丙午 | 未 → 午 |
| [FPX-157](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-157) | 经度 | 庚午 → 庚午 | 庚午 → 庚午 | 未 → 未 |
| [FPX-158](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-158) | 经度 | 乙未 → 乙未 | 甲午 → 乙未 | 申 → 未 |
| [FPX-159](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-159) | 经度 | 乙未 → 乙未 | 乙未 → 乙未 | 申 → 申 |
| [FPX-160](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-160) | 经度 | 庚申 → 庚申 | 己未 → 庚申 | 酉 → 申 |
| [FPX-161](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-161) | 经度 | 壬申 → 壬申 | 壬申 → 壬申 | 酉 → 酉 |
| [FPX-162](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-162) | 经度 | 己酉 → 己酉 | 戊申 → 己酉 | 戌 → 酉 |
| [FPX-163](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-163) | 经度 | 辛酉 → 辛酉 | 辛酉 → 辛酉 | 戌 → 戌 |
| [FPX-164](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-164) | 经度 | 戊戌 → 戊戌 | 丁酉 → 戊戌 | 戌 → 酉 |
| [FPX-165](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-165) | 经度 | 壬戌 → 壬戌 | 壬戌 → 壬戌 | 亥 → 亥 |
| [FPX-166](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-166) | 经度 | 丁亥 → 丁亥 | 丙戌 → 丁亥 | 亥 → 戌 |
| [FPX-167](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-167) | 经度 | 辛亥 → 辛亥 | 辛亥 → 辛亥 | 子 → 子 |
| [FPX-168](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-168) | 经度 | 甲子 → 甲子 | 癸亥 → 甲子 | 丑 → 子 |
