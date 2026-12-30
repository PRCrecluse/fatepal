# 个人命盘报告 · FatePal

从八字、紫微斗数和西洋占星看同一个问题，再用亲身经历核对。

[English](https://prcrecluse.github.io/fatepal/personal-report/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/personal-report/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/personal-report/)

[时辰不详的个人报告](https://prcrecluse.github.io/fatepal/zh-cn/birth-time-report/)

计算时不上传资料，不保存历史。导出的文件可能包含可识别信息。 传统解读仅供回顾经历，不能用来预测结果或推断出生时间。

## 四个可以复算的时间问题

### 23 点换日会改变什么？

2016 年 6 月 19 日 23:36，时差为 UTC+08:00。若在 23 点换日，紫微安星日期推到 6 月 20 日。官禄宫的主星读法改变，文昌化科仍在本宫。两盘对应同一个 UTC 时刻。

[合成示例 FPX-018](https://prcrecluse.github.io/fatepal/zh-cn/personal-report/#midnight)

```sh
node examples/personal-report.mjs work zh-CN FPX-018 both
```

### 凌晨 01:30 也会出现两次吗？

纽约在 2021 年 11 月 7 日回拨时钟。当地 01:30 分别对应 05:30Z 和 06:30Z，时差为 −04:00 和 −05:00。本题选取的盘面标签一致，仍要分开检查文字和依据。判断是哪一次要靠独立记录。

[合成示例 FPX-049](https://prcrecluse.github.io/fatepal/zh-cn/personal-report/#fold)

```sh
node examples/personal-report.mjs connection zh-CN FPX-049 both
```

### 真太阳时会跨时辰吗？

东经 115°、UTC+08:00，2024 年 2 月 29 日 01:04 在这组算法下换成八字真太阳时为 00:31:26，跨过 01:00 的子丑交界。两张西洋占星盘使用同一个 UTC 时刻。

[合成示例 FPX-025](https://prcrecluse.github.io/fatepal/zh-cn/personal-report/#solar)

```sh
node examples/personal-report.mjs rhythm zh-CN FPX-025 both
```

### 立春前后四分钟，哪两柱会变？

北京，2024 年 2 月 4 日。16:25 和 16:29 分别在 16:27 立春的前后。按实际瞬间查表，年柱和月柱从癸卯、乙丑变为甲辰、丙寅。两次校正的真太阳时都早于 16:27。打开报告，核对工作解读引用的年月。第二组改用钟表时重排，起运时间为 19:29。

[合成示例 FPJ-001](https://prcrecluse.github.io/fatepal/zh-cn/personal-report/#lichun)

```sh
node examples/personal-report.mjs work zh-CN FPJ-001 both
```

## 合成示例 · FPX-018

### 最近一项工作里，别人在哪一步看见了我的贡献？

两组输入对应同一个 UTC 时刻。A 的官禄宫由破军坐守，B 的官禄宫借对宫的天机、天梁。两边的官禄宫都保留文昌化科。

> 这些传统读法用来提出可回想的问题，无法证明经历、预测结果或反推出生时刻。

#### 两组输入的差异

选读的 5 章中文原文中，3 章文字有变，0 章只有引用依据改变。这次只比较两组输入。

改动的排盘输入 · `midnight`

##### 有变化

- 日干 · 壬 → 癸
- 月干与十神 · 甲 · 食神 → 甲 · 伤官
- 时干与十神 · 壬 · 比肩 → 壬 · 劫财
- 主星读法 · 本宫 · 破军 → 借对宫 · 天机、天梁
- 对宫四化 · 无 → 天机化权

##### 相同

- 本宫与地支 · 官禄宫在戌
- 本宫四化 · 文昌化科
- 天顶 · 射手座 · 第 10 宫
- 天顶黄经 · 262.9198°
- 整宫制第 10 宫 · 射手座 · 月亮、土星

##### 原章比对

- bazi 2 · `work` · 文字和依据均改变
- bazi 8 · `voice` · 文字和依据均改变
- ziwei 9 · `work` · 文字和依据均改变
- western 11 · `ascendant` · 文字和依据相同
- western 12 · `midheaven` · 文字和依据相同

#### A

上一次交接里，试着找出「与同伴平分一项工作」这一步。它和「做出别人能沿用的初稿」一样受人注意吗？

**另一种解释** · 给反馈的人也许只看过定稿。先核对「重新安排原有的分工」那一步谁在场，再想想没有被提到的原因。

- 当地 · `2016-06-19T23:36+08:00`
- UTC · `2016-06-19T15:36:00.000Z`
- 民用时间 · 换日 00:00
- 八字时钟 · `2016-06-19T23:36:00`
- 紫微时钟 · `2016-06-19T23:36:00` · 安星日期 2016-06-19

##### 八字 · 交代的任务和多做的一步

以日干壬为准，月干甲是食神，时干壬是比肩。把同一件工作拆开来看。「做出别人能沿用的初稿」有没有写进最初的要求？「与同伴平分一项工作」是否做到一半才冒出来？

##### 紫微 · 官禄宫

官禄宫在戌，主星为破军，这一章直接读本宫。对宫夫妻宫在辰。本宫四化为「文昌化科」，对宫四化为「无」。成果亮相之前，有谁看见了「重新安排原有的分工」这部分工作？

##### 西占 · 天顶与公开的工作

天顶在射手座第 10 宫，黄经 262.9198°。上升在双鱼座，按整宫制顺数，第 10 宫是射手座。盘中落在第 10 宫的天体有月亮、土星。天顶和第 10 宫同星座，这个重合只算一次观察。别人描述你的工作时，有没有特别提到「提出范围更大的问题」？

#### B

上一次交接里，试着找出「分配有限的资源」这一步。它和「指出惯用流程的问题」一样受人注意吗？

**另一种解释** · 「按变化调整计划、守住共同认可的标准」也可能是协调交接的人做的。借来的主星无法分配功劳，还要核对谁做了哪一步。

- 当地 · `2016-06-19T23:36+08:00`
- UTC · `2016-06-19T15:36:00.000Z`
- 民用时间 · 换日 23:00
- 八字时钟 · `2016-06-19T23:36:00`
- 紫微时钟 · `2016-06-19T23:36:00` · 安星日期 2016-06-20

##### 八字 · 交代的任务和多做的一步

以日干癸为准，月干甲是伤官，时干壬是劫财。把同一件工作拆开来看。「指出惯用流程的问题」有没有写进最初的要求？「分配有限的资源」是否做到一半才冒出来？

##### 紫微 · 官禄宫

官禄宫在戌，没有主星。对宫夫妻宫在辰，这一章借读对宫的天机、天梁。四化仍各留在原宫。本宫四化为「文昌化科」，对宫四化为「天机化权」。成果亮相之前，有谁看见了「按变化调整计划、守住共同认可的标准」这部分工作？

##### 西占 · 天顶与公开的工作

天顶在射手座第 10 宫，黄经 262.9198°。上升在双鱼座，按整宫制顺数，第 10 宫是射手座。盘中落在第 10 宫的天体有月亮、土星。天顶和第 10 宫同星座，这个重合只算一次观察。别人描述你的工作时，有没有特别提到「提出范围更大的问题」？

#### 回到实际经历核对

1. 翻一份初稿或交接记录。「做出别人能沿用的初稿」和「与同伴平分一项工作」各留下了什么痕迹？两者都没有也可以。
2. 回想一句具体的反馈。对方提到的是「提出范围更大的问题」、最后的成果，还是别的事？
3. 翻一份初稿或交接记录。「指出惯用流程的问题」和「分配有限的资源」各留下了什么痕迹？两者都没有也可以。
4. 用同一份记录核对两种读法，哪一点两边都有依据？其余差异先留白。

#### 读法限制

- 只填 UTC 偏移无法查出跳时或回拨。需要核对时，请一并提供当地适用的历史时区。
- B · 按 23:00 换日，紫微安星日期为 2016-06-20，需和钟面日期分开看。
- 时间与盘面细节可能让别人辨认出这份记录，分享前请先核对导出内容。

#### 来源栏位

原章指标与这些问题选取的栏位可能不同。各指标均从该侧标明的盘面根节点读取。

##### A · 八字 · 交代的任务和多做的一步

**原章引用**

- bazi 2 · 工作与职涯选择 · `work` · `/pillars/month/stemTenGod` `/pillars/year` `/pillars/month` `/pillars/day` `/pillars/hour` `/pillars/year/hiddenStems/2` `/pillars/hour/stemTenGod` `/interactions/0` `/pillars/month/hiddenStems/1` `/pillars/day/hiddenStems/2` `/pillars/year/hiddenStems/0` `/pillars/month/hiddenStems/0` `/pillars/year/stem` `/pillars/month/stem` `/pillars/hour/stem`
- bazi 8 · 表达、创作与被听见 · `voice` · `/pillars/month/stemTenGod` `/pillars/year` `/pillars/month` `/pillars/day` `/pillars/hour` `/pillars/year/hiddenStems/2` `/pillars/hour/stemTenGod` `/pillars/month/hiddenStems/0` `/interactions/0` `/interactions/1` `/pillars/month/hiddenStems/1` `/pillars/day/hiddenStems/2` `/pillars/year/stemTenGod` `/pillars/year/hiddenStems/0`

**此处采用的栏位** · `systems.bazi.chart`

- `/pillars/day/stem` = `"壬"`
- `/pillars/month/stem` = `"甲"`
- `/pillars/month/stemTenGod` = `"食神"`
- `/pillars/hour/stem` = `"壬"`
- `/pillars/hour/stemTenGod` = `"比肩"`

##### A · 紫微 · 官禄宫

**原章引用**

- ziwei 9 · 官禄宫｜工作里最常接下什么责任 · `work` · `zw.work.seat.破軍.change` · `/palaces/8/name` `/palaces/8/branch` `/palaces/8/stars` `/palaces/8/opposite` `/palaces/2/name` `/palaces/2/stars` `/palaces/8/changes`

**此处采用的栏位** · `systems.ziwei.chart`

- `/palaces/8/name` = `"官祿"`
- `/palaces/8/branch` = `"戌"`
- `/palaces/8/stars` = `["破軍"]`
- `/palaces/8/changes` = `["文昌化科"]`
- `/palaces/8/opposite` = `2`
- `/palaces/2/name` = `"夫妻"`
- `/palaces/2/branch` = `"辰"`
- `/palaces/2/stars` = `["紫微","天相"]`
- `/palaces/2/changes` = `[]`
- `/palaces/2/opposite` = `8`

##### A · 西占 · 天顶与公开的工作

**原章引用**

- western 11 · 上升｜第一次见面 · `ascendant` · `we.ascendant.Pisces` · `/ascendant/sign` `/ascendant/longitude`
- western 12 · 天顶｜别人怎么记得你的工作 · `midheaven` · `we.midheaven.Sagittarius` · `/midheaven/sign` `/midheaven/longitude`

**此处采用的栏位** · `systems.western.chart`

- `/houseSystem` = `"whole-sign"`
- `/ascendant/sign` = `"Pisces"`
- `/midheaven/sign` = `"Sagittarius"`
- `/midheaven/longitude` = `262.9198`
- `/positions/0/house` = `4`
- `/positions/1/house` = `10`
- `/positions/1/body` = `"Moon"`
- `/positions/2/house` = `4`
- `/positions/3/house` = `5`
- `/positions/4/house` = `9`
- `/positions/5/house` = `7`
- `/positions/6/house` = `10`
- `/positions/6/body` = `"Saturn"`
- `/positions/7/house` = `2`
- `/positions/8/house` = `1`
- `/positions/9/house` = `11`

##### B · 八字 · 交代的任务和多做的一步

**原章引用**

- bazi 2 · 工作与职涯选择 · `work` · `/pillars/month/stemTenGod` `/pillars/year` `/pillars/month` `/pillars/day` `/pillars/hour` `/pillars/year/hiddenStems/2` `/pillars/hour/stemTenGod` `/interactions/0` `/pillars/month/hiddenStems/1` `/pillars/year/hiddenStems/0` `/pillars/month/hiddenStems/0` `/pillars/year/stem` `/pillars/month/stem` `/pillars/hour/stem`
- bazi 8 · 表达、创作与被听见 · `voice` · `/pillars/month/stemTenGod` `/pillars/year` `/pillars/month` `/pillars/day` `/pillars/hour` `/pillars/year/hiddenStems/2` `/pillars/hour/stemTenGod` `/pillars/month/hiddenStems/0` `/interactions/0` `/interactions/1` `/pillars/month/hiddenStems/1` `/pillars/year/stemTenGod` `/pillars/year/hiddenStems/0`

**此处采用的栏位** · `systems.bazi.chart`

- `/pillars/day/stem` = `"癸"`
- `/pillars/month/stem` = `"甲"`
- `/pillars/month/stemTenGod` = `"伤官"`
- `/pillars/hour/stem` = `"壬"`
- `/pillars/hour/stemTenGod` = `"劫财"`

##### B · 紫微 · 官禄宫

**原章引用**

- ziwei 9 · 官禄宫｜工作里最常接下什么责任 · `work` · `zw.work.borrow.天機+天梁.change` · `/palaces/8/name` `/palaces/8/branch` `/palaces/8/stars` `/palaces/8/opposite` `/palaces/2/name` `/palaces/2/stars` `/palaces/8/changes`

**此处采用的栏位** · `systems.ziwei.chart`

- `/palaces/8/name` = `"官祿"`
- `/palaces/8/branch` = `"戌"`
- `/palaces/8/stars` = `[]`
- `/palaces/8/changes` = `["文昌化科"]`
- `/palaces/8/opposite` = `2`
- `/palaces/2/name` = `"夫妻"`
- `/palaces/2/branch` = `"辰"`
- `/palaces/2/stars` = `["天機","天梁"]`
- `/palaces/2/changes` = `["天機化權"]`
- `/palaces/2/opposite` = `8`

##### B · 西占 · 天顶与公开的工作

**原章引用**

- western 11 · 上升｜第一次见面 · `ascendant` · `we.ascendant.Pisces` · `/ascendant/sign` `/ascendant/longitude`
- western 12 · 天顶｜别人怎么记得你的工作 · `midheaven` · `we.midheaven.Sagittarius` · `/midheaven/sign` `/midheaven/longitude`

**此处采用的栏位** · `systems.western.chart`

- `/houseSystem` = `"whole-sign"`
- `/ascendant/sign` = `"Pisces"`
- `/midheaven/sign` = `"Sagittarius"`
- `/midheaven/longitude` = `262.9198`
- `/positions/0/house` = `4`
- `/positions/1/house` = `10`
- `/positions/1/body` = `"Moon"`
- `/positions/2/house` = `4`
- `/positions/3/house` = `5`
- `/positions/4/house` = `9`
- `/positions/5/house` = `7`
- `/positions/6/house` = `10`
- `/positions/6/body` = `"Saturn"`
- `/positions/7/house` = `2`
- `/positions/8/house` = `1`
- `/positions/9/house` = `11`

#### 来源与授权

- FatePal 1.5.0 · `fatepal-personal-report/1` · `1.0.0`
- FatePal contributors · https://github.com/PRCrecluse/fatepal · MIT
- OpenFate · adapted selection, presentation and optional script conversion
- Chart computation and chapter topics adapted from OpenFate Engineering. English notes by FatePal contributors. CC BY 4.0.
- <https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0>
- <https://github.com/openfate-ai/ziwei-engine/releases/tag/corpus-v1.0.0>
- <https://github.com/openfate-ai/astrology-engine/releases/tag/corpus-v1.0.0>
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 方法与来源

- [复算说明](https://github.com/PRCrecluse/fatepal/blob/main/docs/personal-report.md)
- [报告源码](https://github.com/PRCrecluse/fatepal/blob/main/src/personal-report.mjs)
- [立春复算步骤](https://github.com/PRCrecluse/fatepal/blob/main/docs/start-of-spring.md)
- [香港天文台 2024 年 2 月历](https://www.hko.gov.hk/en/gts/astron2024/files/2024cal02.pdf)
- [验证用例](https://github.com/PRCrecluse/fatepal/blob/main/test/personal-report.test.mjs)
- [对照 39 章](https://prcrecluse.github.io/fatepal/zh-cn/compare/)
- [紫微十二宫](https://prcrecluse.github.io/fatepal/zh-cn/palaces/)
- [时区检查](https://prcrecluse.github.io/fatepal/zh-cn/local-mcp/#fold)
- [按分钟反查四柱](https://prcrecluse.github.io/fatepal/zh-cn/reverse-bazi/)
- [宫制对照](https://prcrecluse.github.io/fatepal/zh-cn/houses/)
- [来源与许可](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)
