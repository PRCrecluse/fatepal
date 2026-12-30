# 出生时辰不详的个人报告｜八字、紫微斗数与西洋占星 · FatePal

只记得日期就看一整天，记得大概时段就缩小范围。逐分对照提示和排盘依据，无须猜一个出生时辰。

[时辰不详，哪些解读还成立？](https://prcrecluse.github.io/fatepal/zh-cn/birth-time-report/)

[English](https://prcrecluse.github.io/fatepal/birth-time-report/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/birth-time-report/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/birth-time-report/index.md)

## 只知道日期，前三柱都能保留吗？

月柱和日柱也可能变化。以 2024 年 4 月 4 日、东经 120°、UTC+08:00 为例，按民用时排盘，15:02 还是丁卯月，15:03 起为戊辰月。若在 23:00 换日，最后一小时的日柱又从戊戌变为己亥。

上方清明示例使用真太阳时。按钟表读数，15:03 先换时柱，15:06 才换月柱。另一份节气表按实际 UTC 时刻查，15:03 至 15:05 这三分钟要保留两种结果。

## 五条提示文字相同，依据也相同吗？

把工作示例缩到 15:03 至 15:05。三个时刻的四柱都是甲辰 丁卯 戊戌 庚申。四条提示的文字和依据都没变。最后一条仍在问别人如何评价这份工作，但对应段落引用的天顶黄经依次为 60.9813°、61.2214° 和 61.4613°。

## 为什么一个 01:30 会有两份结果？

2024 年 11 月 3 日纽约时钟回拨。按示例坐标和真太阳时计算，UTC−04:00 的 01:30 对应戊子时，UTC−05:00 的 01:30 对应己丑时。要查有时区偏移的记录，不能凭哪条解读更像自己来选。

## 只比较文字，会漏掉多少变化？

FatePal 复算了 17 个模拟时段。两个时段在当地没有出现，余下 15 个各看三个主题、五条提示，共 225 项。110 项文字相同，其中 26 项至少有一处引用发生变化。简中、繁中和英文的分类一致，每项只计一次。

试试 2021 年 11 月 7 日纽约 01:20 至 01:40。21 个钟面分钟各出现两次。按民用时，约定主题的五条提示和依据都相同。改用真太阳时，五条文字都随时间变化。另做的练习只取水星所在星座，全程在天蝎座，宫位仍要分开看。

## 怎样复算？

对照实验选了三个模拟日期。调用 OpenFate MCP 0.8.0 的关系工具时，若省略时辰，工具返回 unknown-hour，时柱留空。逐分提供具体时刻后，4,320 组四柱、关系规则和引用值均与 FatePal 一致。双方使用同一八字引擎。

导出 JSON 可查看全部引用路径。按说明逐分重跑单时刻报告，或用四柱索引核对东经 120° 的示例。

[FPW-003 · 民用时](https://prcrecluse.github.io/fatepal/zh-cn/birth-time-report/#FPW-003) · [FPW-004 · 真太阳时](https://prcrecluse.github.io/fatepal/zh-cn/birth-time-report/#FPW-004)

## 模拟案例 · 清明交节

最近一项工作里，别人在哪一步看见了我的贡献？

2024-04-04 · 15:00–15:09 · UTC+08:00 · 120°, 30.25° · 女 · 真太阳时 · 换日时间 23:00

10 个时刻中，年柱 甲辰、日柱 戊戌 始终相同。
五条提示中，1 条文字相同但依据有变，4 条文字随时刻而变。
可以先查出生记录，看时间是否早于 15:06。月柱在 15:05 是丁卯，到 15:06 变为戊辰。

- 钟面分钟数 · 10
- 可计算的时刻 · 10
- 跳过的分钟 · 0
- 回拨多出的时刻 · 0
- 未支持的时刻 · 0
- 3 个时刻的年柱或月柱与另一份节气表不同。这里沿用八字引擎的结果，请同时核对两种读法。

包括首尾两个整分，均取第 0 秒。只有提示文字和相关段落引用的每个字段都相同，才归为保持不变。

这些问题只供文化体验和自我回顾。时段长短不能说明哪一条更可能，也不能用来推定出生时辰或预测事件。

### 只用部分依据，还能问什么？ · 随时间变化

这道练习单独列出，不计入原来的五条提示。

这题只看月干，以及它相对于日干的十神。没有用到时柱。

#### 月干丁对日干戊 · 正印

15:00–15:05

在初稿里找找「查阅可信的指引来核对决定」这一步。交接时有没有提到是谁做的？如果根本没做过这件事，就略过。

- 八字 · /pillars/day/stem = 戊
- 八字 · /pillars/month/stem = 丁
- 八字 · /pillars/month/stemTenGod = 正印

#### 月干戊对日干戊 · 比肩

15:06–15:09

在初稿里找找「与同伴平分一项工作」这一步。交接时有没有提到是谁做的？如果根本没做过这件事，就略过。

- 八字 · /pillars/day/stem = 戊
- 八字 · /pillars/month/stem = 戊
- 八字 · /pillars/month/stemTenGod = 比肩

### 排盘依据

| 排盘依据 | 结果 | 取值数 | 时段数 | 内容 |
| --- | --- | --- | --- | --- |
| 四柱 | 随时间变化 | 3 | 3 | — |
| 年柱 | 保持不变 | 1 | 1 | 甲辰 |
| 月柱 | 随时间变化 | 2 | 2 | — |
| 日柱 | 保持不变 | 1 | 1 | 戊戌 |
| 时柱 | 随时间变化 | 2 | 2 | — |
| 紫微安星日期 | 保持不变 | 1 | 1 | 2024-04-04 |
| 日干 | 保持不变 | 1 | 1 | 戊 |
| 月干与十神 | 随时间变化 | 2 | 2 | — |
| 时干与十神 | 随时间变化 | 2 | 2 | — |
| 本宫与地支 | 随时间变化 | 2 | 2 | — |
| 主星读法 | 随时间变化 | 2 | 2 | — |
| 本宫四化 | 保持不变 | 1 | 1 | 无 |
| 对宫四化 | 随时间变化 | 2 | 2 | — |
| 天顶 | 保持不变 | 1 | 1 | 双子座 · 第 10 宫 |
| 天顶黄经 | 随时间变化 | 10 | 10 | — |
| 整宫制第 10 宫 | 保持不变 | 1 | 1 | 双子座 · 十个天体均未落入 |

### 四柱在哪一分钟变化

| 当地时间 | 四柱在哪一分钟变化 | 可计算的时刻 |
| --- | --- | --- |
| 15:00–15:02 | 甲辰 丁卯 戊戌 己未 | 3 |
| 15:03–15:05 | 甲辰 丁卯 戊戌 庚申 | 3 |
| 15:06–15:09 | 甲辰 戊辰 戊戌 庚申 | 4 |

### 回看五条提示

#### 先想一想 · 随时间变化

紫微斗数 · 2 种文字，2 组依据

| 当地时间 | 内容 |
| --- | --- |
| 15:00–15:02 | 从官禄宫回想「在压力下作决定」这一步。同伴看得见的付出，验收成果的人也看得到吗？ |
| 15:03–15:09 | 从官禄宫回想「排出先后顺序、在压力下作决定」这一步。同伴看得见的付出，验收成果的人也看得到吗？ |

#### 回想一件事 · 随时间变化

八字 · 3 种文字，3 组依据

| 当地时间 | 内容 |
| --- | --- |
| 15:00–15:02 | 上一次交接里，试着找出「分配有限的资源」这一步。它和「查阅可信的指引来核对决定」一样受人注意吗？ |
| 15:03–15:05 | 上一次交接里，试着找出「做出别人能沿用的初稿」这一步。它和「查阅可信的指引来核对决定」一样受人注意吗？ |
| 15:06–15:09 | 上一次交接里，试着找出「做出别人能沿用的初稿」这一步。它和「与同伴平分一项工作」一样受人注意吗？ |

#### 另一种解释 · 随时间变化

紫微斗数 · 2 种文字，2 组依据

| 当地时间 | 内容 |
| --- | --- |
| 15:00–15:02 | 给反馈的人也许只看过定稿。先核对「在压力下作决定」那一步谁在场，再想想没有被提到的原因。 |
| 15:03–15:09 | 给反馈的人也许只看过定稿。先核对「排出先后顺序、在压力下作决定」那一步谁在场，再想想没有被提到的原因。 |

#### 先核对这一点 · 随时间变化

八字 · 3 种文字，3 组依据

| 当地时间 | 内容 |
| --- | --- |
| 15:00–15:02 | 翻一份初稿或交接记录。「查阅可信的指引来核对决定」和「分配有限的资源」各留下了什么痕迹？两者都没有也可以。 |
| 15:03–15:05 | 翻一份初稿或交接记录。「查阅可信的指引来核对决定」和「做出别人能沿用的初稿」各留下了什么痕迹？两者都没有也可以。 |
| 15:06–15:09 | 翻一份初稿或交接记录。「与同伴平分一项工作」和「做出别人能沿用的初稿」各留下了什么痕迹？两者都没有也可以。 |

#### 再核对这一点 · 文字相同，依据有变

西洋占星 · 1 种文字，10 组依据

| 当地时间 | 内容 |
| --- | --- |
| 15:00–15:09 | 回想一句具体的反馈。对方提到的是「比对不同说法」、最后的成果，还是别的事？ |

### 用两个时刻核对

2024-04-04 15:05 UTC+08:00 · 2024-04-04T07:05:00Z

2024-04-04 15:06 UTC+08:00 · 2024-04-04T07:06:00Z

#### 八字

| JSON Pointer | 15:05 | 15:06 |
| --- | --- | --- |
| /pillars/month/stem | "丁" | "戊" |
| /pillars/month/stemTenGod | "正印" | "比肩" |

#### 西洋占星

| JSON Pointer | 15:05 | 15:06 |
| --- | --- | --- |
| /midheaven/longitude | 61.4613 | 61.7011 |

### 计时核对

| UTC | 八字 | 紫微斗数 | 四柱在哪一分钟变化 | lunar-javascript 1.7.7, UTC+08:00 |
| --- | --- | --- | --- | --- |
| 2024-04-04T07:03:00Z | 2024-04-04T15:00:07 | 2024-04-04T15:00:07 | 甲辰 丁卯 戊戌 庚申 | 甲辰 戊辰 |
| 2024-04-04T07:04:00Z | 2024-04-04T15:01:07 | 2024-04-04T15:01:07 | 甲辰 丁卯 戊戌 庚申 | 甲辰 戊辰 |
| 2024-04-04T07:05:00Z | 2024-04-04T15:02:07 | 2024-04-04T15:02:07 | 甲辰 丁卯 戊戌 庚申 | 甲辰 戊辰 |

JSON 保留每份依据，CSV 逐分列出可计算的时刻。

### 方法与来源

fatepal-birth-time-report/1 · 1.0.0 · zh-CN

FatePal contributors · https://github.com/PRCrecluse/fatepal · MIT

OpenFate · adapted selection, presentation and optional script conversion · CC BY 4.0

- <https://github.com/PRCrecluse/fatepal/blob/main/experiments/time-report/README.md>
- <https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0>
- <https://github.com/openfate-ai/ziwei-engine/releases/tag/corpus-v1.0.0>
- <https://github.com/openfate-ai/astrology-engine/releases/tag/corpus-v1.0.0>
- <https://github.com/openfate-ai/bazi-engine>
- <https://creativecommons.org/licenses/by/4.0/>

## 如何理解结果

- [已知时分，做完整报告](https://prcrecluse.github.io/fatepal/zh-cn/personal-report/)
- [核对 39 章和 147 条规则](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/)
- [用四柱反查时间](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/)
- [FatePal 官网时辰工具](https://fatepal.ai/tools/birth-hour)
- [官网午夜复算案例](https://fatepal.ai/developers/examples#check-FPW-017-1)
- [方法、命令行和本地 MCP](https://github.com/PRCrecluse/fatepal/blob/main/experiments/time-report/README.zh-CN.md)
- [225 项核对 · CSV](https://github.com/PRCrecluse/fatepal/blob/main/experiments/time-report/decisions.csv)
- [复核 Hugging Face 数据表](https://github.com/PRCrecluse/fatepal/blob/main/experiments/time-report/hub.py)
- [4,320 组对照 · JSON](https://github.com/PRCrecluse/fatepal/blob/main/experiments/time-report/pair.json)
- [逐分复算脚本](https://github.com/PRCrecluse/fatepal/blob/main/experiments/time-report/replay.mjs)

FatePal 使用 OpenFate 引擎。对照代码按 MIT 许可发布，改编的解读和观测数据采用 CC BY 4.0。

- [来源说明](https://github.com/PRCrecluse/fatepal/blob/main/experiments/time-report/NOTICE.md)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [GitHub](https://github.com/PRCrecluse/fatepal)
