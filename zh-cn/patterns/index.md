# 八字、紫微斗数与西洋占星格局查询 · FatePal

一个格局是怎么判定的？

147 条规则中有 139 条同时提供命中和明确不符的例子。可以逐项核对判定条件与原盘字段。另有 6 条紫微规则只找到不符的例子，2 条需要本人补充经历。

[查询规则](https://prcrecluse.github.io/fatepal/zh-cn/patterns/) · [对照 39 章报告](https://prcrecluse.github.io/fatepal/zh-cn/compare/)

## 相差一分钟，结果会变吗？

1990 年 5 月 18 日 12:59，化火格的五项条件全部满足。13:00 有一项不符，状态为待核。第三个样本取 16:30，才得到明确不符。三次都用 UTC+08:00、东经 120°、北纬 30°、女性设置、民用时间和午夜换日。

168 组模拟盘为 106 条规则提供命中例。另选的 81 个时刻补上了 33 条，其中 32 条能在相邻一分钟里从命中到明确不符或反过来。每条规则的每种已观察状态各取一例，共 314 例。这些样本经过挑选，不能据此估计人群中的出现率或预测能力。

## 同组两张盘有多少条判定不同？

168 组模拟盘中有 63 组至少一条判定发生变化。在 455 次变化中，有 41 次是在待核与不符之间切换。只比较是否命中就会漏掉这 41 次。FPX-099 的上升点度数变了，147 条判定都没变。

[FPX-001](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-001) · [FPX-099](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-099)

[六个紫微格局在这套排盘设定下为何没有命中例](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-rules/index.md)

## 如何复算

在 FatePal 源码目录用 Node.js 20 或更高版本运行 npm ci --ignore-scripts，再执行各条命令。FPX 示例也支持 MCP 工具 explain_pattern。补充时刻仅支持在本地源码目录复算。

字段路径从标明的原盘文档开始，未通过条件的路径从整份命令输出开始。页面仅列一个起始字段，判定时要查看完整条件。

西占样本使用太阳、月亮到冥王星的十个天体。相位图形中，0°、60°、90°、120° 和 180° 的容许度为 6°，其余角度为 2°。全盘分布另按各自的弧长和间隙判断。

[JSON](https://prcrecluse.github.io/fatepal/patterns/index.json) · [JSON 结构](https://prcrecluse.github.io/fatepal/patterns/index.schema.json) · [314 个判定示例 · CSV](https://prcrecluse.github.io/fatepal/patterns/states.csv) · [314 份完整输出 · JSONL](https://prcrecluse.github.io/fatepal/patterns/replays.jsonl) · [49,392 个判定结果 · JSON](https://prcrecluse.github.io/fatepal/patterns/outcomes.json) · [455 次状态变化 · CSV](https://prcrecluse.github.io/fatepal/patterns/changes.csv) · [273 次 MCP 调用 · JSONL](https://prcrecluse.github.io/fatepal/patterns/requests.jsonl)

## [八字 · 正官格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-officer)

Direct Officer · officer

月令须先取此格。年干、月干、时干之中，至少有一干属财或印，且三干均不可见伤官或七杀。若月令符合而其余条件未全数通过，判为待核。

原盘文档 · systems.bazi.chart

- 命中 (match) · [FPX-003 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-003) · 2004-02-29 23:21 · /fourPillars = "甲申 丙寅 己卯 甲子"
  - node src/cli.mjs case-rule FPX-003 b bazi officer
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/0 取月令為正官格
  - node src/cli.mjs case-rule FPX-001 a bazi officer
- 待核 (review) · [FPX-059 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-059) · 2023-10-29 01:30 · /fourPillars = "癸卯 壬戌 庚申 丁丑" · 未通过的条件 /result/checks/1 年、月、時干取財或印，均未透
  - node src/cli.mjs case-rule FPX-059 a bazi officer

## [八字 · 七杀格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-killings)

Seven Killings · killings

月令须先取此格。年干、月干、时干之中，至少有一干属食神或印，且三干均不可见正官。若月令符合而其余条件未全数通过，判为待核。

原盘文档 · systems.bazi.chart

- 命中 (match) · [FPX-003 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-003) · 2004-02-29 23:21 · /fourPillars = "甲申 丙寅 戊寅 甲子"
  - node src/cli.mjs case-rule FPX-003 a bazi killings
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/0 取月令為七殺格
  - node src/cli.mjs case-rule FPX-001 a bazi killings
- 待核 (review) · [FPX-005 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-005) · 2003-05-06 23:47 · /fourPillars = "癸未 丁巳 庚辰 丙子" · 未通过的条件 /result/checks/1 年、月、時干取食神或印，均未透
  - node src/cli.mjs case-rule FPX-005 b bazi killings

## [八字 · 正财格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-wealth)

Direct Wealth · wealth

月令须先取此格。年干、月干、时干之中，至少有一干属食伤或官杀，且三干均不可见比劫。若月令符合而其余条件未全数通过，判为待核。

原盘文档 · systems.bazi.chart

- 命中 (match) · [FPX-010 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-010) · 2008-10-11 23:52 · /fourPillars = "戊子 壬戌 乙酉 丙子"
  - node src/cli.mjs case-rule FPX-010 b bazi wealth
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/0 取月令為正財格
  - node src/cli.mjs case-rule FPX-001 a bazi wealth
- 待核 (review) · [FPX-012 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-012) · 2010-12-13 23:18 · /fourPillars = "庚寅 戊子 戊戌 壬子" · 未通过的条件 /result/checks/2 查比劫，透出比肩
  - node src/cli.mjs case-rule FPX-012 b bazi wealth

## [八字 · 偏财格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-indirect-wealth)

Indirect Wealth · indirect-wealth

月令须先取此格。年干、月干、时干之中，至少有一干属食伤或官杀，且三干均不可见比劫。若月令符合而其余条件未全数通过，判为待核。

原盘文档 · systems.bazi.chart

- 命中 (match) · [FPX-010 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-010) · 2008-10-11 23:52 · /fourPillars = "戊子 壬戌 甲申 丙子"
  - node src/cli.mjs case-rule FPX-010 a bazi indirect-wealth
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/0 取月令為偏財格
  - node src/cli.mjs case-rule FPX-001 a bazi indirect-wealth
- 待核 (review) · [FPX-009 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-009) · 2007-09-10 23:39 · /fourPillars = "丁亥 己酉 丁未 壬子" · 未通过的条件 /result/checks/2 查比劫，透出比肩
  - node src/cli.mjs case-rule FPX-009 a bazi indirect-wealth

## [八字 · 正印格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-seal)

Direct Resource · seal

月令须先取此格。年干、月干、时干之中，至少有一干属官杀，且三干均不可见财。若月令符合而其余条件未全数通过，判为待核。

原盘文档 · systems.bazi.chart

- 命中 (match) · [FPX-008 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-008) · 2006-08-09 23:26 · /fourPillars = "丙戌 丙申 辛未 戊子"
  - node src/cli.mjs case-rule FPX-008 b bazi seal
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/0 取月令為正印格
  - node src/cli.mjs case-rule FPX-001 a bazi seal
- 待核 (review) · [FPX-005 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-005) · 2003-05-06 23:47 · /fourPillars = "癸未 丁巳 己卯 丙子" · 未通过的条件 /result/checks/1 年、月、時干取官殺，均未透
  - node src/cli.mjs case-rule FPX-005 a bazi seal

## [八字 · 偏印格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-indirect-seal)

Indirect Resource · indirect-seal

月令须先取此格。年干、月干、时干之中，至少有一干属官杀，且三干均不可见财或食神。若月令符合而其余条件未全数通过，判为待核。

原盘文档 · systems.bazi.chart

- 命中 (match) · [FPX-019 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-019) · 2017-07-20 23:49 · /fourPillars = "丁酉 丁未 己酉 甲子"
  - node src/cli.mjs case-rule FPX-019 b bazi indirect-seal
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/0 取月令為偏印格
  - node src/cli.mjs case-rule FPX-001 a bazi indirect-seal
- 待核 (review) · [FPX-014 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-014) · 2012-02-15 23:44 · /fourPillars = "壬辰 壬寅 丙午 庚子" · 未通过的条件 /result/checks/2 查財、食神，透出偏財
  - node src/cli.mjs case-rule FPX-014 a bazi indirect-seal

## [八字 · 食神格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-food)

Eating God · food

月令须先取此格。年干、月干、时干之中，至少有一干属财或七杀，且三干均不可见偏印。若月令符合而其余条件未全数通过，判为待核。

原盘文档 · systems.bazi.chart

- 命中 (match) · [FPX-020 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-020) · 2018-08-02 23:02 · /fourPillars = "戊戌 己未 丁卯 庚子"
  - node src/cli.mjs case-rule FPX-020 b bazi food
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/0 取月令為食神格
  - node src/cli.mjs case-rule FPX-001 a bazi food
- 待核 (review) · [FPX-007 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-007) · 2005-07-08 23:13 · /fourPillars = "乙酉 癸未 癸巳 甲子" · 未通过的条件 /result/checks/1 年、月、時干取財或七殺，均未透
  - node src/cli.mjs case-rule FPX-007 a bazi food

## [八字 · 伤官格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-hurting)

Hurting Officer · hurting

月令须先取此格。年干、月干、时干之中，至少有一干属印或财，且三干均不可见正官。若月令符合而其余条件未全数通过，判为待核。

原盘文档 · systems.bazi.chart

- 命中 (match) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子"
  - node src/cli.mjs case-rule FPX-001 a bazi hurting
- 不符 (outside) · [FPX-001 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 甲子 甲子" · 未通过的条件 /result/checks/0 取月令為傷官格
  - node src/cli.mjs case-rule FPX-001 b bazi hurting
- 待核 (review) · [FPX-002 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-002) · 2000-02-29 23:08 · /fourPillars = "庚辰 戊寅 丁巳 壬子" · 未通过的条件 /result/checks/2 查正官，透出正官
  - node src/cli.mjs case-rule FPX-002 a bazi hurting

## [八字 · 比肩月令](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-peer)

Peer in the month branch · peer

月令须先取此格。年干、月干、时干之中，至少有一干属官杀、食伤或财。若月令符合而其余条件未全数通过，判为待核。

原盘文档 · systems.bazi.chart

- 命中 (match) · [FPX-002 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-002) · 2000-02-29 23:08 · /fourPillars = "庚辰 戊寅 戊午 壬子"
  - node src/cli.mjs case-rule FPX-002 b bazi peer
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/0 取月令為比肩月令
  - node src/cli.mjs case-rule FPX-001 a bazi peer
- 待核 (review) · 本地补充例 · 1990-01-24 10:59 · /fourPillars = "己巳 丁丑 己丑 己巳" · 未通过的条件 /result/checks/1 年、月、時干取官殺或食傷或財，均未透
  - node scripts/rule-index.mjs minute follow-dominant earlier peer

## [八字 · 月劫格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-rob)

Rob Wealth in the month branch · rob

月令须先取此格。年干、月干、时干之中，至少有一干属官杀、食伤或财。若月令符合而其余条件未全数通过，判为待核。

原盘文档 · systems.bazi.chart

- 命中 (match) · [FPX-016 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-016) · 2014-04-17 23:10 · /fourPillars = "甲午 戊辰 己未 甲子"
  - node src/cli.mjs case-rule FPX-016 b bazi rob
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/0 取月令為月劫格
  - node src/cli.mjs case-rule FPX-001 a bazi rob
- 待核 (review) · [FPX-007 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-007) · 2005-07-08 23:13 · /fourPillars = "乙酉 癸未 甲午 甲子" · 未通过的条件 /result/checks/1 年、月、時干取官殺或食傷或財，均未透
  - node src/cli.mjs case-rule FPX-007 b bazi rob

## [八字 · 建禄格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-lu)

Established Lu · lu

月令须先取此格。年干、月干、时干之中，至少有一干属官杀、食伤或财。若月令符合而其余条件未全数通过，判为待核。

原盘文档 · systems.bazi.chart

- 命中 (match) · [FPX-001 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 甲子 甲子"
  - node src/cli.mjs case-rule FPX-001 b bazi lu
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/0 取月令為建祿格
  - node src/cli.mjs case-rule FPX-001 a bazi lu
- 待核 (review) · 本地补充例 · 1988-08-23 04:30 · /fourPillars = "戊辰 庚申 庚戌 戊寅" · 未通过的条件 /result/checks/1 年、月、時干取官殺或食傷或財，均未透
  - node scripts/rule-index.mjs minute dominant-metal third lu

## [八字 · 月刃格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-blade)

Month Blade · blade

月令须先取此格。年干、月干、时干之中，至少有一干属官杀。若月令符合而其余条件未全数通过，判为待核。

原盘文档 · systems.bazi.chart

- 命中 (match) · [FPX-006 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-006) · 2004-06-07 23:00 · /fourPillars = "甲申 庚午 戊午 壬子"
  - node src/cli.mjs case-rule FPX-006 b bazi blade
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/0 取月令為月刃格
  - node src/cli.mjs case-rule FPX-001 a bazi blade
- 待核 (review) · [FPX-022 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-022) · 2020-10-04 23:28 · /fourPillars = "庚子 乙酉 庚辰 戊子" · 未通过的条件 /result/checks/1 年、月、時干取官殺，均未透
  - node src/cli.mjs case-rule FPX-022 a bazi blade

## [八字 · 化木格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-transform-wood)

Transformation to Wood · transform-wood

丁壬两字在四柱天干中各出现一次，一字是日干，另一字是月干或时干。月支本气属木，四支藏干都不能与日干同五行。除合伴外，年干、月干、时干都不能克木。

原盘文档 · systems.bazi.chart

- 命中 (match) · 本地补充例 · 1989-02-11 14:59 · /fourPillars = "己巳 丙寅 壬寅 丁未"
  - node scripts/rule-index.mjs minute transform-wood earlier
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/0 日干參與丁壬合
  - node src/cli.mjs case-rule FPX-001 a bazi transform-wood
- 待核 (review) · 本地补充例 · 1989-02-11 04:30 · /fourPillars = "己巳 丙寅 壬寅 壬寅" · 未通过的条件 /result/checks/1 合伴在月干或時干，兩字均無爭合
  - node scripts/rule-index.mjs minute transform-wood third

同日不同时刻 · 14:59 命中 / 15:00 不符 / 04:30 待核 · node experiments/pattern-coverage/run.mjs transform-wood

## [八字 · 化火格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-transform-fire)

Transformation to Fire · transform-fire

戊癸两字在四柱天干中各出现一次，一字是日干，另一字是月干或时干。月支本气属火，四支藏干都不能与日干同五行。除合伴外，年干、月干、时干都不能克火。

原盘文档 · systems.bazi.chart

- 命中 (match) · 本地补充例 · 1990-05-18 12:59 · /fourPillars = "庚午 辛巳 癸未 戊午"
  - node scripts/rule-index.mjs minute transform-fire earlier
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/1 合伴在月干或時干，兩字均無爭合
  - node src/cli.mjs case-rule FPX-001 a bazi transform-fire
- 待核 (review) · 本地补充例 · 1990-05-18 13:00 · /fourPillars = "庚午 辛巳 癸未 己未" · 未通过的条件 /result/checks/1 合伴在月干或時干，兩字均無爭合
  - node scripts/rule-index.mjs minute transform-fire later

同日不同时刻 · 12:59 命中 / 13:00 待核 / 16:30 不符 · node experiments/pattern-coverage/run.mjs transform-fire

## [八字 · 化土格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-transform-earth)

Transformation to Earth · transform-earth

甲己两字在四柱天干中各出现一次，一字是日干，另一字是月干或时干。月支本气属土，四支藏干都不能与日干同五行。除合伴外，年干、月干、时干都不能克土。

原盘文档 · systems.bazi.chart

- 命中 (match) · [FPX-106 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-106) · 2008-10-11 09:22 · /fourPillars = "戊子 壬戌 甲申 己巳"
  - node src/cli.mjs case-rule FPX-106 a bazi transform-earth
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/0 日干參與甲己合
  - node src/cli.mjs case-rule FPX-001 a bazi transform-earth
- 待核 (review) · [FPX-010 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-010) · 2008-10-11 23:52 · /fourPillars = "戊子 壬戌 甲申 丙子" · 未通过的条件 /result/checks/1 合伴在月干或時干，兩字均無爭合
  - node src/cli.mjs case-rule FPX-010 a bazi transform-earth

## [八字 · 化金格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-transform-metal)

Transformation to Metal · transform-metal

乙庚两字在四柱天干中各出现一次，一字是日干，另一字是月干或时干。月支本气属金，四支藏干都不能与日干同五行。除合伴外，年干、月干、时干都不能克金。

原盘文档 · systems.bazi.chart

- 命中 (match) · 本地补充例 · 1978-08-11 09:00 · /fourPillars = "戊午 庚申 乙巳 辛巳"
  - node scripts/rule-index.mjs minute transform-metal later
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/0 日干參與乙庚合
  - node src/cli.mjs case-rule FPX-001 a bazi transform-metal
- 待核 (review) · 本地补充例 · 1978-08-11 00:30 · /fourPillars = "戊午 庚申 乙巳 丙子" · 未通过的条件 /result/checks/4 合伴以外無火干剋化神
  - node scripts/rule-index.mjs minute transform-metal third

同日不同时刻 · 08:59 不符 / 09:00 命中 / 00:30 待核 · node experiments/pattern-coverage/run.mjs transform-metal

## [八字 · 化水格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-transform-water)

Transformation to Water · transform-water

丙辛两字在四柱天干中各出现一次，一字是日干，另一字是月干或时干。月支本气属水，四支藏干都不能与日干同五行。除合伴外，年干、月干、时干都不能克水。

原盘文档 · systems.bazi.chart

- 命中 (match) · 本地补充例 · 1987-11-23 18:59 · /fourPillars = "丁卯 辛亥 丙子 丁酉"
  - node scripts/rule-index.mjs minute transform-water earlier
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/0 日干參與丙辛合
  - node src/cli.mjs case-rule FPX-001 a bazi transform-water
- 待核 (review) · 本地补充例 · 1987-11-23 00:30 · /fourPillars = "丁卯 辛亥 丙子 戊子" · 未通过的条件 /result/checks/4 合伴以外無土干剋化神
  - node scripts/rule-index.mjs minute transform-water third

同日不同时刻 · 18:59 命中 / 19:00 不符 / 00:30 待核 · node experiments/pattern-coverage/run.mjs transform-water

## [八字 · 从财格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-follow-wealth)

Following Wealth · follow-wealth

年干、月干、时干加上四支本气，共计七处。月支本气属财，七处中至少四处属财。年干、月干、时干和所有藏干都不能有印星或比劫。

原盘文档 · systems.bazi.chart

- 命中 (match) · 本地补充例 · 1987-06-22 14:59 · /fourPillars = "丁卯 丙午 壬寅 丁未"
  - node scripts/rule-index.mjs minute follow-wealth earlier
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/0 月支本氣屬財
  - node src/cli.mjs case-rule FPX-001 a bazi follow-wealth
- 待核 (review) · [FPX-042 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-042) · 2016-06-19 11:32 · /fourPillars = "丙申 甲午 壬申 丙午" · 未通过的条件 /result/checks/2 年、月、時干及所有藏干均無印比
  - node src/cli.mjs case-rule FPX-042 a bazi follow-wealth

同日不同时刻 · 14:59 命中 / 15:00 不符 / 10:30 待核 · node experiments/pattern-coverage/run.mjs follow-wealth

## [八字 · 从杀格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-follow-power)

Following Authority · Following Seven Killings · follow-power

年干、月干、时干加上四支本气，共计七处。月支本气属官杀，七处中至少四处属官杀，且七处都不能有食伤。正官、七杀合并计数。年干、月干、时干和所有藏干都不能有印星或比劫。

原盘文档 · systems.bazi.chart

- 命中 (match) · 本地补充例 · 1967-07-18 11:00 · /fourPillars = "丁未 丁未 癸未 戊午"
  - node scripts/rule-index.mjs minute follow-power later
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/0 月支本氣屬官殺
  - node src/cli.mjs case-rule FPX-001 a bazi follow-power
- 待核 (review) · [FPX-057 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-057) · 2021-10-31 01:30 · /fourPillars = "辛丑 戊戌 壬子 辛丑" · 未通过的条件 /result/checks/2 年、月、時干及所有藏干均無印比
  - node src/cli.mjs case-rule FPX-057 a bazi follow-power

同日不同时刻 · 10:59 不符 / 11:00 命中 / 02:30 待核 · node experiments/pattern-coverage/run.mjs follow-power

## [八字 · 从儿格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-follow-output)

Following Output · follow-output

年干、月干、时干加上四支本气，共计七处。月支本气属食伤，七处中至少四处属食伤，另须至少一处属财。年干、月干、时干和所有藏干都不能有印星或比劫。

原盘文档 · systems.bazi.chart

- 命中 (match) · 本地补充例 · 1990-05-29 09:00 · /fourPillars = "庚午 辛巳 甲午 己巳"
  - node scripts/rule-index.mjs minute follow-output later
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/1 七處至少四處屬食傷，實見3處
  - node src/cli.mjs case-rule FPX-001 a bazi follow-output
- 待核 (review) · [FPX-020 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-020) · 2018-08-02 23:02 · /fourPillars = "戊戌 己未 丙寅 庚子" · 未通过的条件 /result/checks/2 年、月、時干及所有藏干均無印比
  - node src/cli.mjs case-rule FPX-020 a bazi follow-output

同日不同时刻 · 08:59 不符 / 09:00 命中 / 12:30 待核 · node experiments/pattern-coverage/run.mjs follow-output

## [八字 · 从势格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-follow-mixed)

Following the prevailing flow · follow-mixed

年干、月干、时干加上四支本气，共计七处。七处只取食伤、财和官杀，三类各出现一至三次。四支藏干都不能有印星或比劫。

原盘文档 · systems.bazi.chart

- 命中 (match) · 本地补充例 · 1990-05-20 19:00 · /fourPillars = "庚午 辛巳 乙酉 丙戌"
  - node scripts/rule-index.mjs minute follow-mixed later
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/0 七處均屬食傷、財或官殺
  - node src/cli.mjs case-rule FPX-001 a bazi follow-mixed
- 待核 (review) · 本地补充例 · 1990-05-20 02:30 · /fourPillars = "庚午 辛巳 乙酉 丁丑" · 未通过的条件 /result/checks/2 其餘藏干無印比
  - node scripts/rule-index.mjs minute follow-mixed third

同日不同时刻 · 18:59 不符 / 19:00 命中 / 02:30 待核 · node experiments/pattern-coverage/run.mjs follow-mixed

## [八字 · 从强格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-follow-strength)

Following strength · follow-strength

年干、月干、时干加上四支本气，共计七处。月支本气属印星，七处全属印星或比劫，其中至少四处属印星。四支藏干都不能有正官或七杀。

原盘文档 · systems.bazi.chart

- 命中 (match) · 本地补充例 · 1983-11-22 00:59 · /fourPillars = "癸亥 癸亥 甲寅 甲子"
  - node scripts/rule-index.mjs minute follow-strength earlier
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/0 月支本氣屬印
  - node src/cli.mjs case-rule FPX-001 a bazi follow-strength
- 待核 (review) · [FPX-068 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-068) · 2024-04-07 01:45 · /fourPillars = "甲辰 戊辰 辛丑 己丑" · 未通过的条件 /result/checks/2 七處均屬印比
  - node src/cli.mjs case-rule FPX-068 a bazi follow-strength

同日不同时刻 · 00:59 命中 / 01:00 不符 / 04:30 待核 · node experiments/pattern-coverage/run.mjs follow-strength

## [八字 · 从旺格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-follow-dominant)

Following the dominant phase · follow-dominant

年干、月干、时干加上四支本气，共计七处。月支本气属比劫，七处全属印星或比劫，其中至少四处属比劫。四支藏干都不能有正官或七杀。

原盘文档 · systems.bazi.chart

- 命中 (match) · 本地补充例 · 1990-01-24 10:59 · /fourPillars = "己巳 丁丑 己丑 己巳"
  - node scripts/rule-index.mjs minute follow-dominant earlier
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/0 月支本氣屬比劫
  - node src/cli.mjs case-rule FPX-001 a bazi follow-dominant
- 待核 (review) · 本地补充例 · 1990-01-24 02:30 · /fourPillars = "己巳 丁丑 己丑 乙丑" · 未通过的条件 /result/checks/2 七處均屬印比
  - node scripts/rule-index.mjs minute follow-dominant third

同日不同时刻 · 10:59 命中 / 11:00 不符 / 02:30 待核 · node experiments/pattern-coverage/run.mjs follow-dominant

## [八字 · 曲直格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-dominant-wood)

Dominant Wood · dominant-wood

木日主，四支齐见亥卯未或寅卯辰，月支本气属木。年、月、时干无克日主的五行。本版取条件较窄的一组命例。

原盘文档 · systems.bazi.chart

- 命中 (match) · 本地补充例 · 1988-02-10 06:59 · /fourPillars = "戊辰 甲寅 乙未 己卯"
  - node scripts/rule-index.mjs minute dominant-wood earlier
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/0 日主屬木
  - node src/cli.mjs case-rule FPX-001 a bazi dominant-wood
- 待核 (review) · [FPX-001 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 甲子 甲子" · 未通过的条件 /result/checks/1 四支齊見亥卯未或寅卯辰
  - node src/cli.mjs case-rule FPX-001 b bazi dominant-wood

同日不同时刻 · 06:59 命中 / 07:00 不符 / 00:30 待核 · node experiments/pattern-coverage/run.mjs dominant-wood

## [八字 · 炎上格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-dominant-fire)

Dominant Fire · dominant-fire

火日主，四支齐见寅午戌或巳午未，月支本气属火。年、月、时干无克日主的五行。本版取条件较窄的一组命例。

原盘文档 · systems.bazi.chart

- 命中 (match) · 本地补充例 · 1979-05-19 11:00 · /fourPillars = "己未 己巳 丙戌 甲午"
  - node scripts/rule-index.mjs minute dominant-fire later
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/0 日主屬火
  - node src/cli.mjs case-rule FPX-001 a bazi dominant-fire
- 待核 (review) · [FPX-030 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-030) · 2004-06-07 11:04 · /fourPillars = "甲申 庚午 丁巳 丙午" · 未通过的条件 /result/checks/1 四支齊見寅午戌或巳午未
  - node src/cli.mjs case-rule FPX-030 a bazi dominant-fire

同日不同时刻 · 10:59 不符 / 11:00 命中 / 00:30 待核 · node experiments/pattern-coverage/run.mjs dominant-fire

## [八字 · 稼穑格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-dominant-earth)

Dominant Earth · dominant-earth

土日主，四支齐见辰戌丑未，月支本气属土。年、月、时干无克日主的五行。本版取条件较窄的一组命例。

原盘文档 · systems.bazi.chart

- 命中 (match) · 本地补充例 · 1980-01-26 07:00 · /fourPillars = "己未 丁丑 戊戌 丙辰"
  - node scripts/rule-index.mjs minute dominant-earth later
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/0 日主屬土
  - node src/cli.mjs case-rule FPX-001 a bazi dominant-earth
- 待核 (review) · [FPX-013 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-013) · 2011-01-14 23:31 · /fourPillars = "庚寅 己丑 己巳 丙子" · 未通过的条件 /result/checks/1 四支齊見辰戌丑未
  - node src/cli.mjs case-rule FPX-013 a bazi dominant-earth

同日不同时刻 · 06:59 不符 / 07:00 命中 / 00:30 待核 · node experiments/pattern-coverage/run.mjs dominant-earth

## [八字 · 从革格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-dominant-metal)

Dominant Metal · dominant-metal

金日主，四支齐见巳酉丑或申酉戌，月支本气属金。年、月、时干无克日主的五行。本版取条件较窄的一组命例。

原盘文档 · systems.bazi.chart

- 命中 (match) · 本地补充例 · 1988-08-23 18:59 · /fourPillars = "戊辰 庚申 庚戌 乙酉"
  - node scripts/rule-index.mjs minute dominant-metal earlier
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/0 日主屬金
  - node src/cli.mjs case-rule FPX-001 a bazi dominant-metal
- 待核 (review) · [FPX-022 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-022) · 2020-10-04 23:28 · /fourPillars = "庚子 乙酉 庚辰 戊子" · 未通过的条件 /result/checks/1 四支齊見巳酉丑或申酉戌
  - node src/cli.mjs case-rule FPX-022 a bazi dominant-metal

同日不同时刻 · 18:59 命中 / 19:00 不符 / 04:30 待核 · node experiments/pattern-coverage/run.mjs dominant-metal

## [八字 · 润下格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-dominant-water)

Dominant Water · dominant-water

水日主，四支齐见申子辰或亥子丑，月支本气属水。年、月、时干无克日主的五行。本版取条件较窄的一组命例。

原盘文档 · systems.bazi.chart

- 命中 (match) · 本地补充例 · 1976-12-17 15:00 · /fourPillars = "丙辰 庚子 癸卯 庚申"
  - node scripts/rule-index.mjs minute dominant-water later
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通过的条件 /result/checks/1 四支齊見申子辰或亥子丑
  - node src/cli.mjs case-rule FPX-001 a bazi dominant-water
- 待核 (review) · [FPX-011 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-011) · 2009-11-12 23:05 · /fourPillars = "己丑 乙亥 壬戌 庚子" · 未通过的条件 /result/checks/3 其餘三干無土剋身
  - node src/cli.mjs case-rule FPX-011 b bazi dominant-water

同日不同时刻 · 14:59 不符 / 15:00 命中 / 00:30 待核 · node experiments/pattern-coverage/run.mjs dominant-water

## [紫微斗数 · 财荫夹印](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-wealth-shade-seal)

Wealth and Shelter flanking the Seal · wealth-shade-seal

先找天相，再看武曲与天梁是否各占它隔壁一宫。命宫与田宅宫两种取法都验算。

天梁占天相一侧，十二种紫微起点都未把武曲排到另一侧。

原盘文档 · openfate-ziwei-natal/1

- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/9/majorStars/0/name = "天相" · 未通过的条件 /result/checks/children/0/children/0 命 會齊 天相
  - node src/cli.mjs case-rule FPX-001 a ziwei wealth-shade-seal

## [紫微斗数 · 日月夹财](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lights-flank-wealth)

Sun and Moon flanking Wealth · lights-flank-wealth

武曲落命或财帛，两邻宫分见太阳和太阴。隔一宫以上就不能称夹。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-044 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-044) · 2018-08-02 15:32 · /palaces/5/majorStars/0/name = "武曲"
  - node src/cli.mjs case-rule FPX-044 a ziwei lights-flank-wealth
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/name = "武曲" · 未通过的条件 /result/checks/children/0/children/0 命 會齊 武曲
  - node src/cli.mjs case-rule FPX-001 a ziwei lights-flank-wealth

## [紫微斗数 · 财禄夹马](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-wealth-lu-horse)

Wealth and Lu flanking the Horse · wealth-lu-horse

天马在命，武曲与禄存在它的前后邻宫各守一边。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · 本地补充例 · 1987-05-11 00:59 · /palaces/3/minorStars/0/name = "天馬"
  - node scripts/rule-index.mjs minute wealth-lu-horse earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/name = "武曲" · 未通过的条件 /result/checks/children/1 命 分夾兩鄰 武曲 祿存
  - node src/cli.mjs case-rule FPX-001 a ziwei wealth-lu-horse

同日不同时刻 · 00:59 命中 / 01:00 不符 · node experiments/pattern-coverage/run.mjs wealth-lu-horse

## [紫微斗数 · 荫印拱身](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-shade-seal-body)

Shelter and Seal supporting Body · shade-seal-body

身宫须落在田宅宫。天梁、天相都要落在身宫的两个三合宫或对宫。身宫本身不能有地空、地劫、天空、截空、旬空。

命身相隔偶数步，田宅宫与命宫相隔三步。

原盘文档 · openfate-ziwei-natal/1

- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/name = "命宮" · 未通过的条件 /result/checks/children/0 身 同一宮 田宅
  - node src/cli.mjs case-rule FPX-001 a ziwei shade-seal-body

## [紫微斗数 · 日月照璧](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lights-at-home)

Sun and Moon at Home · 日月照壁 · lights-at-home

在田宅宫直接找太阳、太阴。两星同度才成立。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-016 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-016) · 2014-04-17 23:10 · /palaces/5/majorStars/0/name = "太陽"
  - node src/cli.mjs case-rule FPX-016 b ziwei lights-at-home
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/name = "太陽" · 未通过的条件 /result/checks/children/0 田宅 會齊 太陽
  - node src/cli.mjs case-rule FPX-001 a ziwei lights-at-home

## [紫微斗数 · 金灿光辉](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-sun-at-noon)

Sun at Wu · sun-at-noon

命在午，太阳独坐。独坐只计十四主星，辅曜仍可同宫。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · 本地补充例 · 1984-06-15 00:59 · /palaces/4/majorStars/0/name = "太陽"
  - node scripts/rule-index.mjs minute sun-at-noon earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/branch = "寅" · 未通过的条件 /result/checks/children/0 命 地支 午
  - node src/cli.mjs case-rule FPX-001 a ziwei sun-at-noon

同日不同时刻 · 00:59 命中 / 01:00 不符 · node experiments/pattern-coverage/run.mjs sun-at-noon

## [紫微斗数 · 日月夹命](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lights-flank-life)

Sun and Moon flanking Life · lights-flank-life

太阳与太阴分居命宫两侧的相邻宫位。命宫须有左辅、右弼、文昌、文曲、天魁、天钺或禄存之中的至少一颗，且不能有地空、地劫、天空、截空、旬空。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-013 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-013) · 2011-01-14 23:31 · /palaces/10/majorStars/0/name = "太陽"
  - node src/cli.mjs case-rule FPX-013 b ziwei lights-flank-life
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/name = "太陽" · 未通过的条件 /result/checks/children/0 命 分夾兩鄰 太陽 太陰
  - node src/cli.mjs case-rule FPX-001 a ziwei lights-flank-life

## [紫微斗数 · 日出扶桑](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-sun-at-mao)

Sun at Mao · 日照雷門 · 日照雷门 · sun-at-mao

太阳须在卯位，该宫是命宫或官禄宫皆可。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-033 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-033) · 2007-09-10 17:04 · /palaces/1/majorStars/0/name = "太陽"
  - node src/cli.mjs case-rule FPX-033 a ziwei sun-at-mao
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/name = "太陽" · 未通过的条件 /result/checks/children/0 太陽 地支 卯
  - node src/cli.mjs case-rule FPX-001 a ziwei sun-at-mao

## [紫微斗数 · 月落亥宫](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-moon-at-hai)

Moon at Hai · 月朗天門 · 月朗天门 · moon-at-hai

命宫的地支须是亥，太阴也须坐守命宫。这里的亥指命宫地支，没有要求出生月份为亥月。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-033 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-033) · 2007-09-10 17:04 · /palaces/9/majorStars/0/name = "太陰"
  - node src/cli.mjs case-rule FPX-033 a ziwei moon-at-hai
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/branch = "寅" · 未通过的条件 /result/checks/children/0 命 地支 亥
  - node src/cli.mjs case-rule FPX-001 a ziwei moon-at-hai

## [紫微斗数 · 月生沧海](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-moon-at-zi-property)

Moon at Zi in Home · moon-at-zi-property

田宅宫的地支须是子，太阴须坐守田宅宫。太阴在子位守命宫时，不符合这一条。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-021 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-021) · 2019-09-03 23:15 · /palaces/10/majorStars/1/name = "太陰"
  - node src/cli.mjs case-rule FPX-021 b ziwei moon-at-zi-property
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/branch = "巳" · 未通过的条件 /result/checks/children/0 田宅 地支 子
  - node src/cli.mjs case-rule FPX-001 a ziwei moon-at-zi-property

## [紫微斗数 · 辅弼拱主](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-assistants-emperor)

Assistants supporting Zi Wei · assistants-emperor

紫微守命，左辅右弼分夹或由两个三合宫拱照。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · 本地补充例 · 1984-03-03 04:59 · /palaces/11/majorStars/0/name = "紫微"
  - node scripts/rule-index.mjs minute assistants-emperor earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/majorStars/0/name = "紫微" · 未通过的条件 /result/checks/children/0 命 會齊 紫微
  - node src/cli.mjs case-rule FPX-001 a ziwei assistants-emperor

同日不同时刻 · 04:59 命中 / 05:00 不符 · node experiments/pattern-coverage/run.mjs assistants-emperor

## [紫微斗数 · 君臣庆会](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-court-assembly)

Gathering of the court · court-assembly

紫微、左辅、右弼三颗星都须坐守命宫。左辅与右弼只在命宫两旁分夹时，不符合这一条。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · 本地补充例 · 1984-05-06 20:59 · /palaces/5/majorStars/0/name = "紫微"
  - node scripts/rule-index.mjs minute court-assembly earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/majorStars/0/name = "紫微" · 未通过的条件 /result/checks/children/0 命 會齊 紫微
  - node src/cli.mjs case-rule FPX-001 a ziwei court-assembly

同日不同时刻 · 20:59 命中 / 21:00 不符 · node experiments/pattern-coverage/run.mjs court-assembly

## [紫微斗数 · 财印夹禄](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-wealth-seal-lu)

Wealth and Seal flanking Lu · wealth-seal-lu

本条的禄指禄存。禄存须在命宫或财帛宫，天梁、天相分别落在禄存左右相邻的两宫。

天相与天梁相邻，分夹禄存的两宫须相距两步。

原盘文档 · openfate-ziwei-natal/1

- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/minorStars/0/name = "祿存" · 未通过的条件 /result/checks/children/1 祿存 分夾兩鄰 天梁 天相
  - node src/cli.mjs case-rule FPX-001 a ziwei wealth-seal-lu

## [紫微斗数 · 禄马佩印](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lu-horse-seal)

Lu, Horse and Seal · lu-horse-seal

本版把「马前」取地支顺行下一宫。天马与天相同宫，禄存须在该宫的下一支。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-045 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-045) · 2019-09-03 17:32 · /palaces/3/minorStars/0/name = "天馬"
  - node src/cli.mjs case-rule FPX-045 a ziwei lu-horse-seal
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/minorStars/1/name = "天馬" · 未通过的条件 /result/checks/children/0 天馬 會齊 天相
  - node src/cli.mjs case-rule FPX-001 a ziwei lu-horse-seal

## [紫微斗数 · 坐贵向贵](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-opposite)

Noble stars in opposition · 天乙拱命 · nobles-opposite

天魁、天钺必须一颗坐命，另一颗在对宫。互换两颗星的位置也成立。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-013 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-013) · 2011-01-14 23:31 · /palaces/11/minorStars/0/name = "天魁"
  - node src/cli.mjs case-rule FPX-013 a ziwei nobles-opposite
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/minorStars/0/name = "天魁" · 未通过的条件 /result/checks/children/0/children/0 命 會齊 天魁
  - node src/cli.mjs case-rule FPX-001 a ziwei nobles-opposite

## [紫微斗数 · 马头带剑](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-horse-and-blade)

Horse and Blade · horse-and-blade

本条的「马」指天马，「剑」指擎羊，两星须同守命宫。另有「马头带箭（午宫式）」只查擎羊在午位守命。

按本版安星法逐一检查六十组年干支，天马与擎羊均未同宫。

原盘文档 · openfate-ziwei-natal/1

- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/1/minorStars/0/name = "擎羊" · 未通过的条件 /result/checks/children/1 命 會齊 擎羊
  - node src/cli.mjs case-rule FPX-001 a ziwei horse-and-blade

## [紫微斗数 · 七杀朝斗](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-seven-kill-north)

Qi Sha in Life at Yin, Shen, Zi or Wu · Qi Sha facing north · seven-kill-north

七杀须坐守命宫，命宫地支为寅、申、子、午之一。FPX-018 的 A 盘命宫在午，符合本条。判定只看星曜与地支，无须方位资料。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-018 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-018) · 2016-06-19 23:36 · /palaces/4/majorStars/0/name = "七殺"
  - node src/cli.mjs case-rule FPX-018 a ziwei seven-kill-north
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/1/name = "七殺" · 未通过的条件 /result/checks/children/0 命 會齊 七殺
  - node src/cli.mjs case-rule FPX-001 a ziwei seven-kill-north

## [紫微斗数 · 日月并明](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lights-both-bright)

Both lights bright · lights-both-bright

太阳须在巳，太阴须在酉，命宫在巳或酉皆可。这一条直接核对三个位置，没有额外的亮度门槛。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-006 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-006) · 2004-06-07 23:00 · /palaces/3/majorStars/0/name = "太陽"
  - node src/cli.mjs case-rule FPX-006 b ziwei lights-both-bright
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/name = "太陽" · 未通过的条件 /result/checks/children/0 太陽 地支 巳
  - node src/cli.mjs case-rule FPX-001 a ziwei lights-both-bright

## [紫微斗数 · 明珠出海](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-pearl-at-sea)

Pearl at sea · pearl-at-sea

命宫在未，十四主星都不在命宫。太阳在卯，太阴在亥。这里的空宫只看主星，命宫仍可有其他星曜。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · 本地补充例 · 1984-06-29 00:59 · /palaces/5/majorStars = []
  - node scripts/rule-index.mjs minute pearl-at-sea earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/branch = "寅" · 未通过的条件 /result/checks/children/0 命 地支 未
  - node src/cli.mjs case-rule FPX-001 a ziwei pearl-at-sea

同日不同时刻 · 00:59 命中 / 01:00 不符 · node experiments/pattern-coverage/run.mjs pearl-at-sea

## [紫微斗数 · 日月同临](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lights-together)

Sun and Moon together · 日月同宮 · 日月同宫 · lights-together

太阳与太阴同坐命宫，两颗主星都必须出现在命宫清单。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-042 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-042) · 2016-06-19 11:32 · /palaces/11/majorStars/0/name = "太陽"
  - node src/cli.mjs case-rule FPX-042 b ziwei lights-together
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/name = "太陽" · 未通过的条件 /result/checks/children/0 命 會齊 太陽
  - node src/cli.mjs case-rule FPX-001 a ziwei lights-together

## [紫微斗数 · 刑囚夹印](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-punishment-prison)

Punishment and Prison · punishment-prison

廉贞与天刑须同在命宫，或同在身宫。格名虽有「夹」字，这一条以两星同宫为准。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-043 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-043) · 2017-07-20 13:32 · /palaces/0/auxiliaryStars/4/name = "天刑"
  - node src/cli.mjs case-rule FPX-043 a ziwei punishment-prison
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/auxiliaryStars/3/name = "天刑" · 未通过的条件 /result/checks/children/0/children/0 命 會齊 天刑
  - node src/cli.mjs case-rule FPX-001 a ziwei punishment-prison

## [紫微斗数 · 科权禄拱](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-three-transformations)

Three transformations · 三奇嘉會 · 三奇嘉会 · 三奇加會 · 三奇加会 · three-transformations

将生年化科、化权、化禄定位，三者都要进命宫三方四正。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-033 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-033) · 2007-09-10 17:04 · /palaces/7/majorStars/0/transformation = "科"
  - node src/cli.mjs case-rule FPX-033 b ziwei three-transformations
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/transformation = "科" · 未通过的条件 /result/checks/children/0 命:四正 會齊 化科
  - node src/cli.mjs case-rule FPX-001 a ziwei three-transformations

## [紫微斗数 · 贪火相逢](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-fire-greedy)

Fire meeting Tan Lang · 火貪廟旺 · 火贪庙旺 · fire-greedy

贪狼与火星同守命宫，两颗星的亮度各自须为庙或旺。另有「火贪同宫」只查两星是否同守命宫。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · 本地补充例 · 1984-10-01 08:59 · /palaces/4/majorStars/0/brightness = "旺"
  - node scripts/rule-index.mjs minute fire-greedy earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/majorStars/1/name = "貪狼" · 未通过的条件 /result/checks/children/0 命 會齊 貪狼
  - node src/cli.mjs case-rule FPX-001 a ziwei fire-greedy

同日不同时刻 · 08:59 命中 / 09:00 不符 · node experiments/pattern-coverage/run.mjs fire-greedy

## [紫微斗数 · 武曲守垣](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-martial-at-mao)

Wu Qu at Mao · 將星得地 · 将星得地 · martial-at-mao

武曲须坐命，命宫的地支须是卯。若武曲坐命而命宫落在其他地支，则不符合本条。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · 本地补充例 · 1984-03-10 00:59 · /palaces/1/majorStars/0/name = "武曲"
  - node scripts/rule-index.mjs minute martial-at-mao earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/name = "武曲" · 未通过的条件 /result/checks/children/0 命 會齊 武曲
  - node src/cli.mjs case-rule FPX-001 a ziwei martial-at-mao

同日不同时刻 · 00:59 命中 / 01:00 不符 · node experiments/pattern-coverage/run.mjs martial-at-mao

## [紫微斗数 · 府相朝垣](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-treasury-minister)

Tian Fu and Tian Xiang · treasury-minister

采天府、天相分居财帛与官禄，两宫分别从三合会命的读法。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-005 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-005) · 2003-05-06 23:47 · /palaces/7/majorStars/0/name = "天府"
  - node src/cli.mjs case-rule FPX-005 a ziwei treasury-minister
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/5/majorStars/0/name = "天府" · 未通过的条件 /result/checks/children/0/children/0 財帛 會齊 天府
  - node src/cli.mjs case-rule FPX-001 a ziwei treasury-minister

## [紫微斗数 · 紫府朝垣](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-emperor-treasury-court)

Zi Wei and Tian Fu in attendance · emperor-treasury-court

紫微、天府两星各自须在财帛宫、官禄宫或迁移宫。这三宫是命宫的两个三合宫和对宫，不含命宫本身。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-002 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-002) · 2000-02-29 23:08 · /palaces/4/majorStars/0/name = "紫微"
  - node src/cli.mjs case-rule FPX-002 a ziwei emperor-treasury-court
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/majorStars/0/name = "紫微" · 未通过的条件 /result/checks/children/0 命:外會 會齊 紫微
  - node src/cli.mjs case-rule FPX-001 a ziwei emperor-treasury-court

## [紫微斗数 · 文星暗拱](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-hidden-literary)

Hidden literary stars · 昌曲夾命 · 昌曲夹命 · hidden-literary

本版把暗拱解为昌曲分夹命宫。文昌在前或文曲在前都可。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-045 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-045) · 2019-09-03 17:32 · /palaces/0/minorStars/0/name = "文昌"
  - node src/cli.mjs case-rule FPX-045 b ziwei hidden-literary
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/8/minorStars/1/name = "文昌" · 未通过的条件 /result/checks 命 分夾兩鄰 文昌 文曲
  - node src/cli.mjs case-rule FPX-001 a ziwei hidden-literary

## [紫微斗数 · 权禄生逢](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-power-lu-in-life)

Quan and Lu in Life · power-lu-in-life

两颗带生年权、禄的星同在命宫，并检查各自亮度达庙旺。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · 本地补充例 · 1987-12-24 00:59 · /palaces/10/majorStars/0/transformation = "權"
  - node scripts/rule-index.mjs minute power-lu-in-life earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/1/transformation = "權" · 未通过的条件 /result/checks/children/0 命 會齊 化權
  - node src/cli.mjs case-rule FPX-001 a ziwei power-lu-in-life

同日不同时刻 · 00:59 命中 / 01:00 不符 · node experiments/pattern-coverage/run.mjs power-lu-in-life

## [紫微斗数 · 羊刃入庙](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-blade-temple)

Blade in a strong position · blade-temple

命宫地支为辰、戌、丑、未之一，擎羊坐命。命宫三方四正须见左辅、右弼、文昌、文曲、天魁、天钺或禄存之中的至少一颗。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-019 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-019) · 2017-07-20 23:49 · /palaces/5/minorStars/0/name = "擎羊"
  - node src/cli.mjs case-rule FPX-019 a ziwei blade-temple
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/branch = "寅" · 未通过的条件 /result/checks/children/0 命 地支 辰戌丑未
  - node src/cli.mjs case-rule FPX-001 a ziwei blade-temple

## [紫微斗数 · 巨机居卯](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-gate-machine-mao)

Ju Men and Tian Ji at Mao · gate-machine-mao

巨门与天机都须坐守命宫，命宫地支须是卯。两星在其他地支同宫时，仍不符合本条。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-015 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-015) · 2013-03-16 23:57 · /palaces/1/majorStars/1/name = "巨門"
  - node src/cli.mjs case-rule FPX-015 b ziwei gate-machine-mao
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/8/majorStars/0/name = "巨門" · 未通过的条件 /result/checks/children/0 命 會齊 巨門
  - node src/cli.mjs case-rule FPX-001 a ziwei gate-machine-mao

## [紫微斗数 · 明禄暗禄](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-visible-hidden-lu)

Visible and hidden Lu · visible-hidden-lu

本版以命宫明见禄存或化禄，地支六合的暗合宫见另一禄。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-014 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-014) · 2012-02-15 23:44 · /palaces/0/majorStars/1/transformation = "祿"
  - node src/cli.mjs case-rule FPX-014 a ziwei visible-hidden-lu
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/0/transformation = "祿" · 未通过的条件 /result/checks/children/0/children/1 命:六合 會齊 化祿
  - node src/cli.mjs case-rule FPX-001 a ziwei visible-hidden-lu

## [紫微斗数 · 科明暗禄](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-visible-ke-hidden-lu)

Visible Ke and hidden Lu · visible-ke-hidden-lu

带生年化科的星坐命宫。与命宫地支六合的宫位须有禄存，或有带生年化禄的星。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · 本地补充例 · 1984-11-04 00:59 · /palaces/9/majorStars/0/transformation = "科"
  - node scripts/rule-index.mjs minute visible-ke-hidden-lu earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/transformation = "科" · 未通过的条件 /result/checks/children/0 命 會齊 化科
  - node src/cli.mjs case-rule FPX-001 a ziwei visible-ke-hidden-lu

同日不同时刻 · 00:59 命中 / 01:00 不符 · node experiments/pattern-coverage/run.mjs visible-ke-hidden-lu

## [紫微斗数 · 金舆扶驾](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lights-emperor)

The lights and Zi Wei · lights-emperor

紫微须坐命宫，太阳与太阴须分居命宫左右相邻的两宫。

太阳与紫微相距三宫，本条要求相邻。

原盘文档 · openfate-ziwei-natal/1

- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/majorStars/0/name = "紫微" · 未通过的条件 /result/checks/children/0 命 會齊 紫微
  - node src/cli.mjs case-rule FPX-001 a ziwei lights-emperor

## [紫微斗数 · 生不逢时](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lianzhen-void)

Lian Zhen and Void · lianzhen-void

只辨廉贞守命及空曜同宫的组合。古格名保留作检索，盘面的辨认不涉及个人境遇。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-021 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-021) · 2019-09-03 23:15 · /palaces/7/majorStars/0/name = "廉貞"
  - node src/cli.mjs case-rule FPX-021 b ziwei lianzhen-void
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/0/name = "廉貞" · 未通过的条件 /result/checks/children/0 命 會齊 廉貞
  - node src/cli.mjs case-rule FPX-001 a ziwei lianzhen-void

## [紫微斗数 · 禄逢两杀](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lu-two-malefics)

Lu with two challenging stars · lu-two-malefics

禄存守命，命宫还须有地空、地劫、天空、截空、旬空之中的至少一颗。命宫三方四正又须见擎羊、陀罗、火星、铃星、地空、地劫之中的至少两颗。地空或地劫坐命时，可同时计入两项条件。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/minorStars/0/name = "祿存"
  - node src/cli.mjs case-rule FPX-001 a ziwei lu-two-malefics
- 不符 (miss) · [FPX-002 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-002) · 2000-02-29 23:08 · /palaces/6/minorStars/0/name = "祿存" · 未通过的条件 /result/checks/children/0 命 會齊 祿存
  - node src/cli.mjs case-rule FPX-002 a ziwei lu-two-malefics

## [紫微斗数 · 马落空亡](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-horse-void)

Horse and Void · horse-void

先定位天马，再查同一宫的空曜。可由盘面核对哪一颗空曜使条件成立。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/minorStars/1/name = "天馬"
  - node src/cli.mjs case-rule FPX-001 a ziwei horse-void
- 不符 (miss) · [FPX-002 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-002) · 2000-02-29 23:08 · /palaces/0/minorStars/0/name = "天馬" · 未通过的条件 /result/checks 天馬 至少一顆 地空 地劫 天空 截空 旬空
  - node src/cli.mjs case-rule FPX-002 a ziwei horse-void

## [紫微斗数 · 日月藏辉](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lights-obscured)

Obscured Sun and Moon · lights-obscured

以本命盘记录的亮度为准，太阳与太阴都须落陷。巨门须在命宫、财帛宫、官禄宫或迁移宫。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-004 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-004) · 2020-02-29 23:34 · /palaces/7/majorStars/0/brightness = "陷"
  - node src/cli.mjs case-rule FPX-004 a ziwei lights-obscured
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/brightness = "旺" · 未通过的条件 /result/checks/children/0 太陽 亮度 陷
  - node src/cli.mjs case-rule FPX-001 a ziwei lights-obscured

## [紫微斗数 · 财与囚仇](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-wealth-prison)

Wealth and Prison · wealth-prison

逐宫找武曲、廉贞能否同守命或身。符合与否由安星实算。

武曲与廉贞相距四步，本条要求同宫。

原盘文档 · openfate-ziwei-natal/1

- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/name = "武曲" · 未通过的条件 /result/checks/children/0/children/0 命 會齊 武曲
  - node src/cli.mjs case-rule FPX-001 a ziwei wealth-prison

## [紫微斗数 · 一生孤贫](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-broken-army-fallen)

Po Jun in a weak position · broken-army-fallen

本条只核对破军是否坐命且亮度为陷。「一生孤贫」是沿用的格名，不能据此推断个人的财务或人际处境。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-021 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-021) · 2019-09-03 23:15 · /palaces/7/majorStars/1/brightness = "陷"
  - node src/cli.mjs case-rule FPX-021 b ziwei broken-army-fallen
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/1/name = "破軍" · 未通过的条件 /result/checks/children/0 命 會齊 破軍
  - node src/cli.mjs case-rule FPX-001 a ziwei broken-army-fallen

## [紫微斗数 · 君子在野](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-four-malefics)

Four challenging stars · four-malefics

以命宫或身宫为本宫，该宫须有至少一颗落陷的主星。再合看本宫、两个三合宫和对宫，须会齐擎羊、陀罗、火星、铃星。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · 本地补充例 · 1984-06-12 02:59 · /palaces/1/minorStars/1/name = "擎羊"
  - node scripts/rule-index.mjs minute four-malefics earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/1/minorStars/0/name = "擎羊" · 未通过的条件 /result/checks/children/0/children/0 命:四正 會齊 擎羊 陀羅 火星 鈴星
  - node src/cli.mjs case-rule FPX-001 a ziwei four-malefics

同日不同时刻 · 02:59 命中 / 03:00 不符 · node experiments/pattern-coverage/run.mjs four-malefics

## [紫微斗数 · 两重华盖](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-two-lu-void)

Two Lu and Void · two-lu-void

禄存与带生年化禄的星同守命宫，命宫还须有地空或地劫。「两重华盖」是格名，华盖星本身并非判定条件。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · 本地补充例 · 1984-05-07 06:59 · /palaces/0/majorStars/0/transformation = "祿"
  - node scripts/rule-index.mjs minute two-lu-void earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/0/transformation = "祿" · 未通过的条件 /result/checks/children/1 命 會齊 化祿
  - node src/cli.mjs case-rule FPX-001 a ziwei two-lu-void

同日不同时刻 · 06:59 命中 / 07:00 不符 · node experiments/pattern-coverage/run.mjs two-lu-void

## [紫微斗数 · 风云际会](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-wind-cloud)

Wind and cloud · wind-cloud

命宫、身宫都须是弱宫。大限命宫的三方四正须见本命天马，并见禄存或生年化禄。该大限内还须有至少一年的流年命宫符合相同条件。弱宫指没有主星，或有主星落陷且没有任何主星达庙或旺的宫位。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/decadeAges = [6,15]
  - node src/cli.mjs case-rule FPX-001 a ziwei wind-cloud
- 不符 (miss) · [FPX-001 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/decadeAges = [6,15] · 未通过的条件 /result/checks 命、身底盤偏弱，大限與其中某一流年的命宮四正都能會到本命祿馬。
  - node src/cli.mjs case-rule FPX-001 b ziwei wind-cloud

## [紫微斗数 · 锦上添花](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-brocade)

Brocade · brocade

大限命宫须为强宫，本宫还须有擎羊、陀罗、火星、铃星、地空、地劫之中的至少一颗。强宫须有亮度为庙或旺的主星，且三方四正须见左辅、右弼、文昌、文曲、天魁、天钺之中的至少一颗。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/decadeAges = [16,25]
  - node src/cli.mjs case-rule FPX-001 a ziwei brocade
- 不符 (miss) · [FPX-011 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-011) · 2009-11-12 23:05 · /palaces/8/decadeAges = [6,15] · 未通过的条件 /result/checks 同一大限見煞星守本位，也有廟旺主星與吉曜照會。
  - node src/cli.mjs case-rule FPX-011 a ziwei brocade

## [紫微斗数 · 禄衰马困](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-horse-weary)

The weary horse · horse-weary

大限四正见七杀，本命禄存、天马所在的宫位各见空曜。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/decadeAges = [16,25]
  - node src/cli.mjs case-rule FPX-001 a ziwei horse-weary
- 不符 (miss) · [FPX-002 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-002) · 2000-02-29 23:08 · /palaces/0/decadeAges = [5,14] · 未通过的条件 /result/checks 大限四正見七殺，本命祿存、天馬所在的宮位各見空曜。
  - node src/cli.mjs case-rule FPX-002 a ziwei horse-weary

## [紫微斗数 · 衣锦还乡](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-return-in-glory)

Homecoming · return-in-glory

某个大限的命宫须在辰、戌、丑、未之一，且该大限结束时的虚岁须超过四十。还须有本人确认的少年受挫经历。公开样本没有这项资料，仅凭大限无法判定。

大限符合年龄和地支条件，仍缺少当事人对少年经历的说明。

原盘文档 · openfate-ziwei-natal/1

- 待补经历 (needs-input) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/8/decadeAges = [46,55]
  - node src/cli.mjs case-rule FPX-001 a ziwei return-in-glory

## [紫微斗数 · 步数无依](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-successive-limits)

Successive periods · successive-limits

相邻两个大限的命宫都须为弱宫。弱宫指没有主星，或有主星落陷且没有任何主星达庙或旺的宫位。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-002 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-002) · 2000-02-29 23:08 · /palaces/0/decadeAges = [5,14]
  - node src/cli.mjs case-rule FPX-002 b ziwei successive-limits
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/decadeAges = [6,15] · 未通过的条件 /result/checks 本版把「接限」讀作連續兩個大限均落弱宮，列出相鄰的兩段虛歲。
  - node src/cli.mjs case-rule FPX-001 a ziwei successive-limits

## [紫微斗数 · 水上驾星](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-water-stars)

Stars on water · water-stars

依本人逐年自评，寻找连续三个虚岁呈现「顺、逆、顺」或「逆、顺、逆」的情形。若没有连续三年的资料，则为待补经历。

没有连续三个虚岁的逐年评记。本条未引用本命盘栏位。

原盘文档 · openfate-ziwei-natal/1

- 待补经历 (needs-input) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · 本例无字段引用。
  - node src/cli.mjs case-rule FPX-001 a ziwei water-stars

## [紫微斗数 · 吉凶相伴](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits)

Mixed periods · mixed-limits

命宫须有主星，两个相邻大限的命宫依序为强宫、弱宫。强宫须有亮度为庙或旺的主星，且三方四正须见左辅、右弼、文昌、文曲、天魁、天钺之中的至少一颗。弱宫指没有主星，或有主星落陷且没有任何主星达庙或旺的宫位。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-001 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/decadeAges = [6,15]
  - node src/cli.mjs case-rule FPX-001 b ziwei mixed-limits
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/decadeAges = [6,15] · 未通过的条件 /result/checks 本版檢查命有主星且連續兩個大限由強宮走入弱宮，列出涉及的宮位。
  - node src/cli.mjs case-rule FPX-001 a ziwei mixed-limits

## [紫微斗数 · 枯木逢春](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter)

Spring after winter · spring-after-winter

本命命宫须为弱宫。从第二个大限起，至少有一个大限的命宫须为强宫。弱宫指没有主星，或有主星落陷且没有任何主星达庙或旺的宫位。强宫须有亮度为庙或旺的主星，且三方四正须见左辅、右弼、文昌、文曲、天魁、天钺之中的至少一颗。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/decadeAges = [16,25]
  - node src/cli.mjs case-rule FPX-001 a ziwei spring-after-winter
- 不符 (miss) · [FPX-001 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/decadeAges = [6,15] · 未通过的条件 /result/checks 本命命宮偏弱，後來某步大限行至廟旺主星並會吉的宮位。
  - node src/cli.mjs case-rule FPX-001 b ziwei spring-after-winter

## [紫微斗数 · 紫府同宫](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-emperor-treasury)

Zi Wei and Tian Fu together · emperor-treasury

命宫有紫微与天府同坐。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-001 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/majorStars/0/name = "紫微"
  - node src/cli.mjs case-rule FPX-001 b ziwei emperor-treasury
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/majorStars/0/name = "紫微" · 未通过的条件 /result/checks/children/0 命 會齊 紫微
  - node src/cli.mjs case-rule FPX-001 a ziwei emperor-treasury

## [紫微斗数 · 杀破狼](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf)

Qi Sha, Po Jun and Tan Lang · war-wolf

七杀、破军、贪狼分布于命、财、官的三合结构。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-008 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-008) · 2006-08-09 23:26 · /palaces/2/majorStars/0/name = "七殺"
  - node src/cli.mjs case-rule FPX-008 a ziwei war-wolf
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/1/name = "七殺" · 未通过的条件 /result/checks/children/0 命:三合 會齊 七殺
  - node src/cli.mjs case-rule FPX-001 a ziwei war-wolf

## [紫微斗数 · 机月同梁](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon)

Tian Ji, Tai Yin, Tian Tong and Tian Liang · machine-moon

天机、太阴、天同、天梁四星都入命宫三方四正。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-002 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-002) · 2000-02-29 23:08 · /palaces/8/majorStars/0/name = "天機"
  - node src/cli.mjs case-rule FPX-002 b ziwei machine-moon
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/2/majorStars/0/name = "天同" · 未通过的条件 /result/checks/children/2 命:四正 會齊 天同
  - node src/cli.mjs case-rule FPX-001 a ziwei machine-moon

## [紫微斗数 · 阳梁昌禄](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-sun-beam-literary-lu)

Sun, Tian Liang, literary star and Lu · sun-beam-literary-lu

太阳、天梁、文昌、禄存四者都在命宫四正。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-002 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-002) · 2000-02-29 23:08 · /palaces/6/majorStars/0/name = "太陽"
  - node src/cli.mjs case-rule FPX-002 b ziwei sun-beam-literary-lu
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/10/majorStars/0/name = "天梁" · 未通过的条件 /result/checks/children/1 命:四正 會齊 天梁
  - node src/cli.mjs case-rule FPX-001 a ziwei sun-beam-literary-lu

## [紫微斗数 · 巨日同宫](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-sun-gate)

Sun and Ju Men together · sun-gate

太阳和巨门同守命宫。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-014 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-014) · 2012-02-15 23:44 · /palaces/0/majorStars/0/name = "太陽"
  - node src/cli.mjs case-rule FPX-014 b ziwei sun-gate
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/name = "太陽" · 未通过的条件 /result/checks/children/0 命 會齊 太陽
  - node src/cli.mjs case-rule FPX-001 a ziwei sun-gate

## [紫微斗数 · 石中隐玉](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-jade-in-stone)

Jade in stone · jade-in-stone

采子午巨门独坐命，再查四正有生年禄、权或科的读法。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-012 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-012) · 2010-12-13 23:18 · /palaces/2/majorStars/0/transformation = "祿"
  - node src/cli.mjs case-rule FPX-012 a ziwei jade-in-stone
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/8/majorStars/0/name = "巨門" · 未通过的条件 /result/checks/children/0 命 會齊 巨門
  - node src/cli.mjs case-rule FPX-001 a ziwei jade-in-stone

## [紫微斗数 · 武贪同行](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-martial-greedy)

Wu Qu and Tan Lang · 武貪格 · 武贪格 · martial-greedy

武曲、贪狼在命宫同度。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-077 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-077) · 2003-05-06 08:59 · /palaces/11/majorStars/0/name = "武曲"
  - node src/cli.mjs case-rule FPX-077 a ziwei martial-greedy
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/name = "武曲" · 未通过的条件 /result/checks/children/0 命 會齊 武曲
  - node src/cli.mjs case-rule FPX-001 a ziwei martial-greedy

## [紫微斗数 · 武杀同宫](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-martial-seven-kill)

Wu Qu and Qi Sha · martial-seven-kill

武曲、七杀同居命宫。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-113 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-113) · 2015-05-18 16:22 · /palaces/7/majorStars/0/name = "武曲"
  - node src/cli.mjs case-rule FPX-113 a ziwei martial-seven-kill
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/name = "武曲" · 未通过的条件 /result/checks/children/0 命 會齊 武曲
  - node src/cli.mjs case-rule FPX-001 a ziwei martial-seven-kill

## [紫微斗数 · 廉相同宫](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lian-minister)

Lian Zhen and Tian Xiang · lian-minister

廉贞与天相同守命宫。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-024 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-024) · 2022-12-06 23:54 · /palaces/10/majorStars/0/name = "廉貞"
  - node src/cli.mjs case-rule FPX-024 a ziwei lian-minister
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/0/name = "廉貞" · 未通过的条件 /result/checks/children/0 命 會齊 廉貞
  - node src/cli.mjs case-rule FPX-001 a ziwei lian-minister

## [紫微斗数 · 同梁同宫](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-companion-beam)

Tian Tong and Tian Liang · companion-beam

天同与天梁同守命宫。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-014 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-014) · 2012-02-15 23:44 · /palaces/0/majorStars/0/name = "天同"
  - node src/cli.mjs case-rule FPX-014 a ziwei companion-beam
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/2/majorStars/0/name = "天同" · 未通过的条件 /result/checks/children/0 命 會齊 天同
  - node src/cli.mjs case-rule FPX-001 a ziwei companion-beam

## [紫微斗数 · 火贪同宫](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-fire-greedy-seated)

Fire and Tan Lang together · 火貪格 · 火贪格 · fire-greedy-seated

火星与贪狼同守命宫即可，这一条没有亮度门槛。「贪火相逢」另要求两星的亮度各自达庙或旺。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-015 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-015) · 2013-03-16 23:57 · /palaces/1/majorStars/1/name = "貪狼"
  - node src/cli.mjs case-rule FPX-015 a ziwei fire-greedy-seated
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/majorStars/1/name = "貪狼" · 未通过的条件 /result/checks/children/0 命 會齊 貪狼
  - node src/cli.mjs case-rule FPX-001 a ziwei fire-greedy-seated

## [紫微斗数 · 铃贪同宫](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-bell-greedy)

Bell and Tan Lang · 鈴貪格 · 铃贪格 · bell-greedy

铃星、贪狼同守命宫，不以三方见铃代替同宫。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-010 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-010) · 2008-10-11 23:52 · /palaces/8/minorStars/1/name = "鈴星"
  - node src/cli.mjs case-rule FPX-010 b ziwei bell-greedy
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/8/minorStars/2/name = "鈴星" · 未通过的条件 /result/checks/children/0 命 會齊 鈴星
  - node src/cli.mjs case-rule FPX-001 a ziwei bell-greedy

## [紫微斗数 · 左右夹命](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-flanking-assistants)

Assistants flanking Life · flanking-assistants

左辅、右弼分居命宫两邻。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-034 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-034) · 2008-10-11 19:04 · /palaces/10/minorStars/0/name = "左輔"
  - node src/cli.mjs case-rule FPX-034 b ziwei flanking-assistants
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/2/minorStars/0/name = "左輔" · 未通过的条件 /result/checks 命 分夾兩鄰 左輔 右弼
  - node src/cli.mjs case-rule FPX-001 a ziwei flanking-assistants

## [紫微斗数 · 魁钺夹命](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-flanking-nobles)

Noble stars flanking Life · flanking-nobles

天魁、天钺分居命宫两邻。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-115 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-115) · 2017-07-20 18:22 · /palaces/9/minorStars/0/name = "天魁"
  - node src/cli.mjs case-rule FPX-115 a ziwei flanking-nobles
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/minorStars/0/name = "天魁" · 未通过的条件 /result/checks 命 分夾兩鄰 天魁 天鉞
  - node src/cli.mjs case-rule FPX-001 a ziwei flanking-nobles

## [紫微斗数 · 火铃夹命](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-flanking-fire-bell)

Fire and Bell flanking Life · flanking-fire-bell

火星、铃星分居命宫两邻。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-036 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-036) · 2010-12-13 23:04 · /palaces/10/minorStars/2/name = "火星"
  - node src/cli.mjs case-rule FPX-036 b ziwei flanking-fire-bell
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/minorStars/2/name = "火星" · 未通过的条件 /result/checks 命 分夾兩鄰 火星 鈴星
  - node src/cli.mjs case-rule FPX-001 a ziwei flanking-fire-bell

## [紫微斗数 · 空劫夹命](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-flanking-void)

Void and Robbery flanking Life · flanking-void

地空、地劫分居命宫两邻。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-035 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-035) · 2009-11-12 21:04 · /palaces/10/minorStars/2/name = "地空"
  - node src/cli.mjs case-rule FPX-035 a ziwei flanking-void
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/9/minorStars/0/name = "地空" · 未通过的条件 /result/checks 命 分夾兩鄰 地空 地劫
  - node src/cli.mjs case-rule FPX-001 a ziwei flanking-void

## [紫微斗数 · 羊陀夹忌](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-blade-flanks-ji)

Blades flanking Ji · blade-flanks-ji

化忌在命，擎羊陀罗分居两邻。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-027 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-027) · 2004-02-29 05:04 · /palaces/0/majorStars/0/transformation = "忌"
  - node src/cli.mjs case-rule FPX-027 b ziwei blade-flanks-ji
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/transformation = "忌" · 未通过的条件 /result/checks/children/0 命 會齊 化忌
  - node src/cli.mjs case-rule FPX-001 a ziwei blade-flanks-ji

## [紫微斗数 · 双禄朝垣](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-double-lu)

Two Lu in attendance · double-lu

禄存与生年化禄都进命宫四正。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-001 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/transformation = "祿"
  - node src/cli.mjs case-rule FPX-001 b ziwei double-lu
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/0/transformation = "祿" · 未通过的条件 /result/checks/children/1 命:四正 會齊 化祿
  - node src/cli.mjs case-rule FPX-001 a ziwei double-lu

## [紫微斗数 · 禄马交驰](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lu-horse)

Lu and Horse · lu-horse

禄与天马分坐命迁，或两者同坐命宫。本版的禄取禄存或生年化禄。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/0/transformation = "祿"
  - node src/cli.mjs case-rule FPX-001 a ziwei lu-horse
- 不符 (miss) · [FPX-003 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-003) · 2004-02-29 23:21 · /palaces/0/minorStars/1/name = "天馬" · 未通过的条件 /result/checks/children/0/children/0 命 會齊 天馬
  - node src/cli.mjs case-rule FPX-003 a ziwei lu-horse

## [紫微斗数 · 马头带箭（午宫式）](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-blade-at-noon)

Arrow at Wu · 馬頭帶箭 · 马头带箭 · blade-at-noon

午宫式只要求命宫在午、擎羊坐命，没有天马同宫的条件。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-018 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-018) · 2016-06-19 23:36 · /palaces/4/minorStars/1/name = "擎羊"
  - node src/cli.mjs case-rule FPX-018 a ziwei blade-at-noon
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/branch = "寅" · 未通过的条件 /result/checks/children/0 命 地支 午
  - node src/cli.mjs case-rule FPX-001 a ziwei blade-at-noon

## [紫微斗数 · 廉杀羊](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lian-kill-blade)

Lian Zhen, Qi Sha and Blade · lian-kill-blade

廉贞、七杀、擎羊三者同守命宫。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-019 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-019) · 2017-07-20 23:49 · /palaces/5/majorStars/0/name = "廉貞"
  - node src/cli.mjs case-rule FPX-019 b ziwei lian-kill-blade
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/0/name = "廉貞" · 未通过的条件 /result/checks/children/0 命 會齊 廉貞
  - node src/cli.mjs case-rule FPX-001 a ziwei lian-kill-blade

## [紫微斗数 · 巨火羊](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-gate-fire-blade)

Ju Men, Fire and Blade · gate-fire-blade

巨门、火星、擎羊三者同守命宫。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · 本地补充例 · 1984-04-04 02:59 · /palaces/1/majorStars/1/name = "巨門"
  - node scripts/rule-index.mjs minute gate-fire-blade earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/8/majorStars/0/name = "巨門" · 未通过的条件 /result/checks/children/0 命 會齊 巨門
  - node src/cli.mjs case-rule FPX-001 a ziwei gate-fire-blade

同日不同时刻 · 02:59 命中 / 03:00 不符 · node experiments/pattern-coverage/run.mjs gate-fire-blade

## [紫微斗数 · 铃昌陀武](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-bell-chang-tuo-wu)

Ling, Chang, Tuo and Wu · bell-chang-tuo-wu

采命宫四正会齐铃星、文昌、陀罗、武曲的读法。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-010 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-010) · 2008-10-11 23:52 · /palaces/8/minorStars/1/name = "鈴星"
  - node src/cli.mjs case-rule FPX-010 b ziwei bell-chang-tuo-wu
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/minorStars/1/name = "陀羅" · 未通过的条件 /result/checks/children/2 命:四正 會齊 陀羅
  - node src/cli.mjs case-rule FPX-001 a ziwei bell-chang-tuo-wu

## [紫微斗数 · 文桂文华](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-literary-pair)

Literary pair · literary-pair

文昌与文曲同守命宫。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-034 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-034) · 2008-10-11 19:04 · /palaces/11/minorStars/0/name = "文昌"
  - node src/cli.mjs case-rule FPX-034 b ziwei literary-pair
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/8/minorStars/1/name = "文昌" · 未通过的条件 /result/checks/children/0 命 會齊 文昌
  - node src/cli.mjs case-rule FPX-001 a ziwei literary-pair

## [紫微斗数 · 左右同宫](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-assisting-pair)

Both assistants together · assisting-pair

左辅与右弼同守命宫。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-095 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-095) · 2021-11-05 20:59 · /palaces/11/minorStars/0/name = "左輔"
  - node src/cli.mjs case-rule FPX-095 a ziwei assisting-pair
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/2/minorStars/0/name = "左輔" · 未通过的条件 /result/checks/children/0 命 會齊 左輔
  - node src/cli.mjs case-rule FPX-001 a ziwei assisting-pair

## [紫微斗数 · 日梁同宫](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-sun-beam-at-mao)

Tai Yang and Tian Liang in Life · Sun and Tian Liang at Mao · sun-beam-at-mao

太阳与天梁同守命宫即可。规则代号虽含 mao，判定不限定卯宫。FPX-021 的 A 盘命宫在酉，两星同坐，仍符合本条。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-021 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-021) · 2019-09-03 23:15 · /palaces/7/majorStars/0/name = "太陽"
  - node src/cli.mjs case-rule FPX-021 a ziwei sun-beam-at-mao
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/name = "太陽" · 未通过的条件 /result/checks/children/0 命 會齊 太陽
  - node src/cli.mjs case-rule FPX-001 a ziwei sun-beam-at-mao

## [紫微斗数 · 极向离明](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-emperor-noon)

Zi Wei at Wu · emperor-noon

命在午，紫微独坐。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · 本地补充例 · 1984-05-31 00:59 · /palaces/4/majorStars/0/name = "紫微"
  - node scripts/rule-index.mjs minute emperor-noon earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/branch = "寅" · 未通过的条件 /result/checks/children/0 命 地支 午
  - node src/cli.mjs case-rule FPX-001 a ziwei emperor-noon

同日不同时刻 · 00:59 命中 / 01:00 不符 · node experiments/pattern-coverage/run.mjs emperor-noon

## [紫微斗数 · 紫微入命](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-emperor-life)

Zi Wei in Life · emperor-life

直接查命宫的主星清单是否列有紫微。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-001 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/majorStars/0/name = "紫微"
  - node src/cli.mjs case-rule FPX-001 b ziwei emperor-life
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/majorStars/0/name = "紫微" · 未通过的条件 /result/checks 命 會齊 紫微
  - node src/cli.mjs case-rule FPX-001 a ziwei emperor-life

## [紫微斗数 · 化禄入财](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-born-lu-wealth)

Hua Lu in Wealth · born-lu-wealth

带生年化禄的星坐财帛宫。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-011 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-011) · 2009-11-12 23:05 · /palaces/4/majorStars/0/transformation = "祿"
  - node src/cli.mjs case-rule FPX-011 a ziwei born-lu-wealth
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/0/transformation = "祿" · 未通过的条件 /result/checks 財帛 會齊 化祿
  - node src/cli.mjs case-rule FPX-001 a ziwei born-lu-wealth

## [紫微斗数 · 化权入官](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-born-power-career)

Hua Quan in Career · born-power-career

带生年化权的星坐官禄宫。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-009 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-009) · 2007-09-10 23:39 · /palaces/11/majorStars/0/transformation = "權"
  - node src/cli.mjs case-rule FPX-009 b ziwei born-power-career
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/1/transformation = "權" · 未通过的条件 /result/checks 官祿 會齊 化權
  - node src/cli.mjs case-rule FPX-001 a ziwei born-power-career

## [紫微斗数 · 机月同梁三星会](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon-three)

Three of the Ji Yue Tong Liang group · machine-moon-three

命宫四正恰有天机、太阴、天同、天梁其中三颗。四颗到齐另见机月同梁。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-003 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-003) · 2004-02-29 23:21 · /palaces/11/majorStars/0/name = "天機"
  - node src/cli.mjs case-rule FPX-003 b ziwei machine-moon-three
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/6/majorStars/0/name = "天機" · 未通过的条件 /result/checks/children/0 命:四正 至少 3 天機 太陰 天同 天梁
  - node src/cli.mjs case-rule FPX-001 a ziwei machine-moon-three

## [紫微斗数 · 辅弼同会](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-assistants-meet)

Meeting of the assistants · assistants-meet

左辅与右弼都在命宫四正。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-030 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-030) · 2004-06-07 11:04 · /palaces/5/minorStars/0/name = "左輔"
  - node src/cli.mjs case-rule FPX-030 a ziwei assistants-meet
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/2/minorStars/0/name = "左輔" · 未通过的条件 /result/checks 命:四正 會齊 左輔 右弼
  - node src/cli.mjs case-rule FPX-001 a ziwei assistants-meet

## [紫微斗数 · 魁钺同会](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-meet)

Meeting of noble stars · nobles-meet

天魁与天钺都在命宫四正。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-013 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-013) · 2011-01-14 23:31 · /palaces/11/minorStars/0/name = "天魁"
  - node src/cli.mjs case-rule FPX-013 a ziwei nobles-meet
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/minorStars/0/name = "天魁" · 未通过的条件 /result/checks 命:四正 會齊 天魁 天鉞
  - node src/cli.mjs case-rule FPX-001 a ziwei nobles-meet

## [紫微斗数 · 科权双会](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-ke-power)

Ke and Quan around Life · Ke and Quan together · ke-power

带生年化科和化权的星都须落在命宫三方四正，两星可以分居不同宫位。FPX-009 的 B 盘化科在财帛宫，化权在官禄宫。

原盘文档 · openfate-ziwei-natal/1

- 命中 (matched) · [FPX-009 B](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-009) · 2007-09-10 23:39 · /palaces/3/majorStars/0/transformation = "科"
  - node src/cli.mjs case-rule FPX-009 b ziwei ke-power
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/transformation = "科" · 未通过的条件 /result/checks 命:四正 會齊 化科 化權
  - node src/cli.mjs case-rule FPX-001 a ziwei ke-power

## [西洋占星 · 大三角](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-grand-trine)

Grand Trine · grand-trine

三颗天体两两成三分相。三组角距都须接近 120°，每一组与 120° 的差距都不能超过 6°。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-040 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-040) · 2014-04-17 07:32 · /positions/1/longitude = 227.3905117053639
  - node src/cli.mjs case-rule FPX-040 a western grand-trine
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通过的条件 /result/closest/checks/0 Moon · Venus 120°
  - node src/cli.mjs case-rule FPX-001 a western grand-trine

## [西洋占星 · T 三角](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-t-square)

T-Square · t-square

两颗行星对分，同时与第三颗形成四分相。两条 90° 的交点就是顶点。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-009 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-009) · 2007-09-10 23:39 · /positions/0/longitude = 167.55662038359674
  - node src/cli.mjs case-rule FPX-009 a western t-square
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通过的条件 /result/closest/checks/0 Moon · Mars 90°
  - node src/cli.mjs case-rule FPX-001 a western t-square

## [西洋占星 · 小三角](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-minor-grand-trine)

Minor Grand Trine · minor-grand-trine

两颗行星相距约 120°，第三颗分别与它们形成 60°。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-002 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-002) · 2000-02-29 23:08 · /positions/1/longitude = 277.08016734668206
  - node src/cli.mjs case-rule FPX-002 a western minor-grand-trine
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/7/longitude = 49.56962139545669 · 未通过的条件 /result/closest/checks/0 Uranus · Neptune 60°
  - node src/cli.mjs case-rule FPX-001 a western minor-grand-trine

## [西洋占星 · 调停三角](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-wedge)

Wedge · wedge

先找到对分的两端，第三颗行星要对其中一端成 60°、对另一端成 120°。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578
  - node src/cli.mjs case-rule FPX-001 a western wedge
- 不符 (miss) · [FPX-002 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-002) · 2000-02-29 23:08 · /positions/9/longitude = 252.83905573480706 · 未通过的条件 /result/closest/checks/0 Pluto · Neptune 60°
  - node src/cli.mjs case-rule FPX-002 a western wedge

## [西洋占星 · 大十字](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-grand-cross)

Grand Cross · grand-cross

四颗行星组成两条对分轴与四条四分相。六条边全部列入验算。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-016 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-016) · 2014-04-17 23:10 · /positions/2/longitude = 18.32225938579643
  - node src/cli.mjs case-rule FPX-016 a western grand-cross
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通过的条件 /result/closest/checks/0 Moon · Uranus 90°
  - node src/cli.mjs case-rule FPX-001 a western grand-cross

## [西洋占星 · 风筝](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-kite)

Kite · kite

先找大三角，再找第四颗行星。它须对分其中一个顶点，并与另外两个顶点各成 60°。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-040 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-040) · 2014-04-17 07:32 · /positions/5/longitude = 103.0748048050661
  - node src/cli.mjs case-rule FPX-040 a western kite
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通过的条件 /result/closest/checks/0 Moon · Uranus 120°
  - node src/cli.mjs case-rule FPX-001 a western kite

## [西洋占星 · 神秘矩形](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-mystic-rectangle)

Mystic Rectangle · mystic-rectangle

两条对分轴构成对角线，四条外边由两个 60° 与两个 120° 组成。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-051 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-051) · 2023-11-05 01:30 · /positions/2/longitude = 232.29945928315374
  - node src/cli.mjs case-rule FPX-051 a western mystic-rectangle
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通过的条件 /result/closest/checks/0 Moon · Pluto 60°
  - node src/cli.mjs case-rule FPX-001 a western mystic-rectangle

## [西洋占星 · 摇篮](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-cradle)

Cradle · cradle

四颗行星沿半圈排开。外侧两端对分，中间有三条 60° 边与两条 120° 边。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-051 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-051) · 2023-11-05 01:30 · /positions/3/longitude = 176.57742284456265
  - node src/cli.mjs case-rule FPX-051 a western cradle
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通过的条件 /result/closest/checks/0 Moon · Pluto 60°
  - node src/cli.mjs case-rule FPX-001 a western cradle

## [西洋占星 · 大六分相](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-grand-sextile)

Grand Sextile · grand-sextile

六颗行星形成六角形。逐一检查六条 60°、六条 120° 及三条 180° 的连线。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · 本地补充例 · 2013-07-29 19:41 · /positions/1/longitude = 33.63270745669627
  - node scripts/rule-index.mjs minute grand-sextile later
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通过的条件 /result/closest/checks/0 Moon · Uranus 60°
  - node src/cli.mjs case-rule FPX-001 a western grand-sextile

同日不同时刻 · 19:40 不符 / 19:41 命中 · node experiments/pattern-coverage/run.mjs grand-sextile

## [西洋占星 · 上帝之指](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-yod)

Yod · yod

底边是 60°，两端各以 150° 接到同一颗顶点行星。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-006 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-006) · 2004-06-07 23:00 · /positions/1/longitude = 319.15445099755755
  - node src/cli.mjs case-rule FPX-006 a western yod
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/7/longitude = 49.56962139545669 · 未通过的条件 /result/closest/checks/0 Uranus · Neptune 60°
  - node src/cli.mjs case-rule FPX-001 a western yod

## [西洋占星 · 回力镖](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-boomerang)

Boomerang Yod · boomerang

两颗天体形成 60°，再各与同一颗顶点天体形成 150°。第四颗天体与顶点相隔 180°。本条只检查这四条连线。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · 本地补充例 · 1983-06-14 15:23 · /positions/6/longitude = 207.96284631319213
  - node scripts/rule-index.mjs minute boomerang earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/7/longitude = 49.56962139545669 · 未通过的条件 /result/closest/checks/0 Uranus · Neptune 60°
  - node src/cli.mjs case-rule FPX-001 a western boomerang

同日不同时刻 · 15:23 命中 / 15:24 不符 · node experiments/pattern-coverage/run.mjs boomerang

## [西洋占星 · 雷神之锤](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-thors-hammer)

Thor’s Hammer · thors-hammer

两颗行星互成 90°，第三颗与两端各成 135°。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-060 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-060) · 2024-10-27 01:30 · /positions/3/longitude = 251.1148683140625
  - node src/cli.mjs case-rule FPX-060 a western thors-hammer
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/0/longitude = 340.5515537629732 · 未通过的条件 /result/closest/checks/0 Sun · Uranus 90°
  - node src/cli.mjs case-rule FPX-001 a western thors-hammer

## [西洋占星 · 黄金指向](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-golden-yod)

Golden Yod · golden-yod

两颗行星相距 72°，第三颗到两端各为 144°。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-020 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-020) · 2018-08-02 23:02 · /positions/6/longitude = 273.47713287019974
  - node src/cli.mjs case-rule FPX-020 a western golden-yod
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/0/longitude = 340.5515537629732 · 未通过的条件 /result/closest/checks/0 Sun · Uranus 72°
  - node src/cli.mjs case-rule FPX-001 a western golden-yod

## [西洋占星 · 眼形三角](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-eye)

Eye · eye

一条 60° 底边与两条 30° 短边形成窄三角。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-002 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-002) · 2000-02-29 23:08 · /positions/2/longitude = 342.37531588965896
  - node src/cli.mjs case-rule FPX-002 a western eye
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/8/longitude = 356.7314078085187 · 未通过的条件 /result/closest/checks/0 Neptune · Saturn 30°
  - node src/cli.mjs case-rule FPX-001 a western eye

## [西洋占星 · 刺激三角](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-irritation-triangle)

Irritation Triangle · irritation-triangle

沿对分轴找第三颗行星，两端与它形成 30°、150°。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-006 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-006) · 2004-06-07 23:00 · /positions/3/longitude = 78.35328692431625
  - node src/cli.mjs case-rule FPX-006 a western irritation-triangle
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578 · 未通过的条件 /result/closest/checks/0 Jupiter · Neptune 30°
  - node src/cli.mjs case-rule FPX-001 a western irritation-triangle

## [西洋占星 · 小学习三角](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-small-learning)

Small Learning Triangle · small-learning

三条边各为 30°、60°、90°。本版只辨几何，不区分行星行进方向。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/4/longitude = 312.65644012240887
  - node src/cli.mjs case-rule FPX-001 a western small-learning
- 不符 (miss) · [FPX-003 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-003) · 2004-02-29 23:21 · /positions/8/longitude = 313.87803688911197 · 未通过的条件 /result/closest/checks/0 Neptune · Sun 30°
  - node src/cli.mjs case-rule FPX-003 a western small-learning

## [西洋占星 · 中学习三角（30° 式）](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-medium-learning)

Medium Learning Triangle · medium-learning

三颗天体的三组角距分别接近 30°、90°、120°。其中 30° 的容许度为 2°，其余两组为 6°。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-002 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-002) · 2000-02-29 23:08 · /positions/1/longitude = 277.08016734668206
  - node src/cli.mjs case-rule FPX-002 a western medium-learning
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/4/longitude = 312.65644012240887 · 未通过的条件 /result/closest/checks/2 Mars · Moon 90°
  - node src/cli.mjs case-rule FPX-001 a western medium-learning

## [西洋占星 · 学习三角（60° 式）](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-learning-60-90-150)

60–90–150 Learning Triangle · learning-60-90-150

这个三角由 60°、90°、150° 组成，与 30° 的一式分开辨认。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-002 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-002) · 2000-02-29 23:08 · /positions/6/longitude = 42.377215827041255
  - node src/cli.mjs case-rule FPX-002 a western learning-60-90-150
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/8/longitude = 356.7314078085187 · 未通过的条件 /result/closest/checks/1 Neptune · Moon 150°
  - node src/cli.mjs case-rule FPX-001 a western learning-60-90-150

## [西洋占星 · 寻索三角](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-search-triangle)

Search Triangle · search-triangle

两颗行星相距 30°，第三颗分别离它们 120° 和 150°。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-002 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-002) · 2000-02-29 23:08 · /positions/6/longitude = 42.377215827041255
  - node src/cli.mjs case-rule FPX-002 a western search-triangle
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/8/longitude = 356.7314078085187 · 未通过的条件 /result/closest/checks/0 Neptune · Saturn 30°
  - node src/cli.mjs case-rule FPX-001 a western search-triangle

## [西洋占星 · 梯形](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-trapeze)

Trapeze · trapeze

四颗行星构成一条 60°、两条 90°、一条 120° 与两条 150°。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-019 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-019) · 2017-07-20 23:49 · /positions/1/longitude = 79.85024804062829
  - node src/cli.mjs case-rule FPX-019 a western trapeze
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通过的条件 /result/closest/checks/0 Moon · Uranus 120°
  - node src/cli.mjs case-rule FPX-001 a western trapeze

## [西洋占星 · 刺激矩形](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-irritation-rectangle)

Irritation Rectangle · irritation-rectangle

四颗天体形成两组 180° 对分相。其余四条连线中，两条为 30°，另两条为 150°。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · 本地补充例 · 1962-10-21 20:52 · /positions/4/longitude = 124.9218975779628
  - node scripts/rule-index.mjs minute irritation-rectangle earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通过的条件 /result/closest/checks/0 Moon · Pluto 30°
  - node src/cli.mjs case-rule FPX-001 a western irritation-rectangle

同日不同时刻 · 20:52 命中 / 20:53 不符 · node experiments/pattern-coverage/run.mjs irritation-rectangle

## [西洋占星 · 奋进形](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-striving)

Striving Figure · striving

一对天体相隔 180°。其余两颗各与对分轴的同一端相隔 30°，与另一端相隔 150°，两者彼此相隔 60°。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · 本地补充例 · 1943-12-13 13:44 · /positions/2/longitude = 277.633167577982
  - node scripts/rule-index.mjs minute striving earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通过的条件 /result/closest/checks/0 Moon · Uranus 150°
  - node src/cli.mjs case-rule FPX-001 a western striving

同日不同时刻 · 13:44 命中 / 13:45 不符 · node experiments/pattern-coverage/run.mjs striving

## [西洋占星 · 双重调停形](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-double-ambivalence)

Double Ambivalence Figure · double-ambivalence

先找一对相隔 180° 的天体。第三颗与两端各成 90°，第四颗与两端分别成 60° 和 120°。第三颗与第四颗之间还须形成 150°。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-040 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-040) · 2014-04-17 07:32 · /positions/5/longitude = 103.0748048050661
  - node src/cli.mjs case-rule FPX-040 a western double-ambivalence
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通过的条件 /result/closest/checks/0 Moon · Uranus 120°
  - node src/cli.mjs case-rule FPX-001 a western double-ambivalence

## [西洋占星 · 大学习三角](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-large-learning)

Large Learning Triangle · large-learning

三条边各为 90°、120°、150°。顶点互换后，仍以同一组行星计数。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-003 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-003) · 2004-02-29 23:21 · /positions/8/longitude = 313.87803688911197
  - node src/cli.mjs case-rule FPX-003 a western large-learning
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通过的条件 /result/closest/checks/1 Moon · Uranus 150°
  - node src/cli.mjs case-rule FPX-001 a western large-learning

## [西洋占星 · 五分相三角](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-quintile-triangle)

Quintile Triangle · quintile-triangle

两条 72° 边与一条 144° 边。五分相与倍五分相共用小相位容许度。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-003 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-003) · 2004-02-29 23:21 · /positions/4/longitude = 46.74697062605571
  - node src/cli.mjs case-rule FPX-003 a western quintile-triangle
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通过的条件 /result/closest/checks/0 Moon · Pluto 72°
  - node src/cli.mjs case-rule FPX-001 a western quintile-triangle

## [西洋占星 · 五芒星](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-pentagram)

Grand Quintile · pentagram

五颗行星接近正五边形，同时计入五条 72° 外边与五条 144° 对角线。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · 本地补充例 · 1909-04-08 18:23 · /positions/1/longitude = 226.6714893099138
  - node scripts/rule-index.mjs minute pentagram later
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通过的条件 /result/closest/checks/0 Moon · Neptune 72°
  - node src/cli.mjs case-rule FPX-001 a western pentagram

同日不同时刻 · 18:22 不符 / 18:23 命中 · node experiments/pattern-coverage/run.mjs pentagram

## [西洋占星 · 同星座群星](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-sign-stellium)

Sign Stellium · sign-stellium

同一星座至少有三颗行星，可同时出现两组。这条只查星座归属。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/0/sign = "Pisces"
  - node src/cli.mjs case-rule FPX-001 a western sign-stellium
- 不符 (miss) · [FPX-005 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-005) · 2003-05-06 23:47 · /positions/0/sign = "Taurus" · 未通过的条件 /result/closest/checks/0 同星座至少三顆
  - node src/cli.mjs case-rule FPX-005 a western sign-stellium

## [西洋占星 · 同宫群星](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-house-stellium)

House Stellium · house-stellium

同一宫位须有至少三颗天体。这些样本提供出生地经纬度，并采用整宫制计算宫位。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/0/house = 5
  - node src/cli.mjs case-rule FPX-001 a western house-stellium
- 不符 (miss) · [FPX-005 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-005) · 2003-05-06 23:47 · /positions/0/house = 5 · 未通过的条件 /result/closest/checks/0 同宮至少三顆
  - node src/cli.mjs case-rule FPX-005 a western house-stellium

## [西洋占星 · 紧密合相群](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-conjunction-cluster)

Conjunction Cluster · conjunction-cluster

至少三颗天体，任两颗的角距都不得超过 6°。直到无法再加入一颗同时符合条件的天体，才算完整一组。各组的天体数可以不同。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/0/longitude = 340.5515537629732
  - node src/cli.mjs case-rule FPX-001 a western conjunction-cluster
- 不符 (miss) · [FPX-002 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-002) · 2000-02-29 23:08 · /positions/3/longitude = 314.1177010412961 · 未通过的条件 /result/closest/checks/1 Venus · Neptune 0°
  - node src/cli.mjs case-rule FPX-002 a western conjunction-cluster

## [西洋占星 · 束状](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-bundle)

Bundle · bundle

十颗行星能放进不超过 120° 的连续圆弧。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-028 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-028) · 2020-02-29 07:04 · /positions/3/longitude = 24.274627379306935
  - node src/cli.mjs case-rule FPX-028 a western bundle
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578 · 未通过的条件 /result/checks/0 覆蓋弧 ≤ 120°
  - node src/cli.mjs case-rule FPX-001 a western bundle

## [西洋占星 · 碗状](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-bowl)

Bowl · bowl

最短覆盖弧为 150° 至 180°，其余九段相邻空隙各小于 60°。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-012 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-012) · 2010-12-13 23:18 · /positions/6/longitude = 195.5813192402569
  - node src/cli.mjs case-rule FPX-012 a western bowl
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578 · 未通过的条件 /result/checks/0 覆蓋弧 150°–180°
  - node src/cli.mjs case-rule FPX-001 a western bowl

## [西洋占星 · 桶状](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-bucket)

Bucket · bucket

选一颗天体作桶柄，两侧与相邻天体的角距各至少 60°。涵盖其余九颗天体的最短圆弧须介于 120° 与 180° 之间。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-015 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-015) · 2013-03-16 23:57 · /positions/4/longitude = 3.4147448812068433
  - node src/cli.mjs case-rule FPX-015 a western bucket
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578 · 未通过的条件 /result/checks/1 其餘九顆覆蓋弧 120°–180°
  - node src/cli.mjs case-rule FPX-001 a western bucket

## [西洋占星 · 火车头](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-locomotive)

Locomotive · locomotive

最大空隙介于 105° 与 135°，其余每段均小于 60°。空隙的两端可以由圆周次序查出。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-005 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-005) · 2003-05-06 23:47 · /positions/3/longitude = 18.12357753657335
  - node src/cli.mjs case-rule FPX-005 a western locomotive
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578 · 未通过的条件 /result/checks/0 最大空隙 105°–135°
  - node src/cli.mjs case-rule FPX-001 a western locomotive

## [西洋占星 · 跷跷板](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-seesaw)

Seesaw · seesaw

恰有两段至少 60° 的空隙，将天体分成两群，每群至少两颗。两群之间至少要有一对天体的角距与 180° 相差不超过 6°。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-006 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-006) · 2004-06-07 23:00 · /positions/2/longitude = 64.04306955170927
  - node src/cli.mjs case-rule FPX-006 a western seesaw
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578 · 未通过的条件 /result/checks/1 每群至少兩顆
  - node src/cli.mjs case-rule FPX-001 a western seesaw

## [西洋占星 · 三足形](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-splay)

Splay · splay

以至少 50° 的空隙切出恰好三群，每群至少两颗。这是本版辨认三个聚点的门槛。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-008 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-008) · 2006-08-09 23:26 · /positions/3/longitude = 116.09000044882805
  - node src/cli.mjs case-rule FPX-008 a western splay
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578 · 未通过的条件 /result/checks/0 三段空隙 ≥ 50°
  - node src/cli.mjs case-rule FPX-001 a western splay

## [西洋占星 · 散点形](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-splash)

Splash · splash

十颗行星散在至少八个星座，最大相邻空隙不超过 60°。

原盘文档 · openfate-western-natal/1

- 命中 (matched) · [FPX-060 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-060) · 2024-10-27 01:30 · /positions/7/longitude = 56.09236646122281
  - node src/cli.mjs case-rule FPX-060 a western splash
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-cn/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578 · 未通过的条件 /result/checks/0 至少八個星座
  - node src/cli.mjs case-rule FPX-001 a western splash

## 同组两张盘有多少条判定不同？ · 168

- [FPX-001](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-001) · 换日规则 · 9 / 147 条发生变化
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-hurting) · match → outside
  - [bazi/lu](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-lu) · outside → match
  - [bazi/dominant-wood](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-dominant-wood) · outside → review
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-wind-cloud) · matched → miss
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/emperor-treasury](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-emperor-treasury) · miss → matched
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-double-lu) · miss → matched
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-emperor-life) · miss → matched
- [FPX-002](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-002) · 换日规则 · 10 / 147 条发生变化
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-hurting) · review → outside
  - [bazi/peer](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-peer) · outside → match
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-emperor-treasury-court) · matched → miss
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon) · miss → matched
  - [ziwei/sun-beam-literary-lu](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-sun-beam-literary-lu) · miss → matched
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-double-lu) · miss → matched
- [FPX-003](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-003) · 换日规则 · 5 / 147 条发生变化
  - [bazi/officer](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-officer) · outside → match
  - [bazi/killings](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-killings) · match → outside
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-successive-limits) · matched → miss
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon-three) · miss → matched
- [FPX-004](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-004) · 换日规则 · 6 / 147 条发生变化
  - [bazi/officer](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-officer) · outside → match
  - [bazi/killings](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-killings) · match → outside
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lights-obscured) · matched → miss
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon-three) · matched → miss
- [FPX-005](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-005) · 换日规则 · 6 / 147 条发生变化
  - [bazi/killings](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-killings) · outside → review
  - [bazi/seal](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-seal) · review → outside
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-treasury-minister) · matched → miss
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-wind-cloud) · matched → miss
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon-three) · miss → matched
- [FPX-006](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-006) · 换日规则 · 7 / 147 条发生变化
  - [bazi/lu](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-lu) · match → outside
  - [bazi/blade](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-blade) · outside → match
  - [ziwei/lights-both-bright](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lights-both-bright) · miss → matched
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-treasury-minister) · matched → miss
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-wind-cloud) · matched → miss
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · matched → miss
- [FPX-007](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-007) · 换日规则 · 9 / 147 条发生变化
  - [bazi/food](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-food) · review → outside
  - [bazi/rob](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-rob) · outside → review
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-treasury-minister) · miss → matched
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-double-lu) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon-three) · matched → miss
- [FPX-008](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-008) · 换日规则 · 7 / 147 条发生变化
  - [bazi/seal](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-seal) · outside → match
  - [bazi/lu](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-lu) · match → outside
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · matched → miss
- [FPX-009](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-009) · 换日规则 · 9 / 147 条发生变化
  - [bazi/indirect-wealth](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-indirect-wealth) · review → outside
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-hurting) · outside → match
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-born-power-career) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon-three) · miss → matched
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-ke-power) · miss → matched
- [FPX-010](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-010) · 换日规则 · 8 / 147 条发生变化
  - [bazi/wealth](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-wealth) · outside → match
  - [bazi/indirect-wealth](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-indirect-wealth) · match → outside
  - [bazi/transform-earth](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-transform-earth) · review → outside
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon) · matched → miss
  - [ziwei/bell-greedy](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-bell-greedy) · miss → matched
  - [ziwei/bell-chang-tuo-wu](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-bell-chang-tuo-wu) · miss → matched
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-ke-power) · matched → miss
- [FPX-011](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-011) · 换日规则 · 9 / 147 条发生变化
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-hurting) · match → outside
  - [bazi/lu](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-lu) · outside → match
  - [bazi/dominant-water](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-dominant-water) · outside → review
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon) · miss → matched
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-double-lu) · matched → miss
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-emperor-life) · matched → miss
  - [ziwei/born-lu-wealth](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-born-lu-wealth) · matched → miss
- [FPX-012](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-012) · 换日规则 · 7 / 147 条发生变化
  - [bazi/killings](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-killings) · review → outside
  - [bazi/wealth](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-wealth) · outside → review
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-treasury-minister) · miss → matched
  - [ziwei/brocade](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-brocade) · matched → miss
  - [ziwei/jade-in-stone](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-jade-in-stone) · matched → miss
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-double-lu) · matched → miss
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-emperor-life) · miss → matched
- [FPX-013](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-013) · 换日规则 · 9 / 147 条发生变化
  - [bazi/seal](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-seal) · outside → match
  - [bazi/peer](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-peer) · match → outside
  - [bazi/dominant-earth](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-dominant-earth) · review → outside
  - [ziwei/lights-flank-life](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lights-flank-life) · miss → matched
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lights-obscured) · matched → miss
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-wind-cloud) · matched → miss
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon-three) · matched → miss
- [FPX-014](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-014) · 换日规则 · 8 / 147 条发生变化
  - [bazi/seal](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-seal) · outside → review
  - [bazi/indirect-seal](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-indirect-seal) · review → outside
  - [ziwei/visible-hidden-lu](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-visible-hidden-lu) · matched → miss
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon) · matched → miss
  - [ziwei/sun-gate](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-sun-gate) · miss → matched
  - [ziwei/companion-beam](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-companion-beam) · matched → miss
  - [ziwei/lu-horse](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lu-horse) · matched → miss
- [FPX-015](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-015) · 换日规则 · 8 / 147 条发生变化
  - [bazi/indirect-wealth](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-indirect-wealth) · review → outside
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-hurting) · outside → match
  - [ziwei/gate-machine-mao](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-gate-machine-mao) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-successive-limits) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/fire-greedy-seated](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-fire-greedy-seated) · matched → miss
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-emperor-life) · matched → miss
  - [ziwei/born-lu-wealth](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-born-lu-wealth) · matched → miss
- [FPX-016](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-016) · 换日规则 · 5 / 147 条发生变化
  - [bazi/peer](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-peer) · match → outside
  - [bazi/rob](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-rob) · outside → match
  - [ziwei/lights-at-home](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lights-at-home) · miss → matched
  - [ziwei/brocade](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-brocade) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · miss → matched
- [FPX-017](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-017) · 换日规则 · 6 / 147 条发生变化
  - [bazi/food](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-food) · review → outside
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-hurting) · outside → review
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-successive-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon-three) · miss → matched
- [FPX-018](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-018) · 换日规则 · 8 / 147 条发生变化
  - [bazi/wealth](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-wealth) · review → outside
  - [bazi/indirect-wealth](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-indirect-wealth) · outside → review
  - [ziwei/seven-kill-north](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-seven-kill-north) · matched → miss
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · matched → miss
- [FPX-019](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-019) · 换日规则 · 9 / 147 条发生变化
  - [bazi/seal](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-seal) · match → outside
  - [bazi/indirect-seal](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-indirect-seal) · outside → match
  - [bazi/transform-earth](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-transform-earth) · outside → review
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-emperor-treasury-court) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/lian-kill-blade](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lian-kill-blade) · miss → matched
  - [ziwei/born-lu-wealth](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-born-lu-wealth) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon-three) · matched → miss
- [FPX-020](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-020) · 换日规则 · 5 / 147 条发生变化
  - [bazi/food](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-food) · outside → match
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-hurting) · match → outside
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-emperor-life) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon-three) · matched → miss
- [FPX-021](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-021) · 换日规则 · 10 / 147 条发生变化
  - [bazi/indirect-seal](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-indirect-seal) · outside → review
  - [bazi/rob](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-rob) · match → outside
  - [ziwei/moon-at-zi-property](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-moon-at-zi-property) · miss → matched
  - [ziwei/lianzhen-void](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lianzhen-void) · miss → matched
  - [ziwei/broken-army-fallen](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-broken-army-fallen) · miss → matched
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/sun-beam-at-mao](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-sun-beam-at-mao) · matched → miss
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-born-power-career) · miss → matched
- [FPX-022](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-022) · 换日规则 · 2 / 147 条发生变化
  - [bazi/lu](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-lu) · outside → match
  - [bazi/blade](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-blade) · review → outside
- [FPX-023](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-023) · 换日规则 · 9 / 147 条发生变化
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-hurting) · review → outside
  - [bazi/peer](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-peer) · outside → match
  - [bazi/dominant-earth](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-dominant-earth) · outside → review
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-treasury-minister) · miss → matched
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon-three) · matched → miss
- [FPX-024](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-024) · 换日规则 · 7 / 147 条发生变化
  - [bazi/indirect-seal](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-indirect-seal) · outside → match
  - [bazi/rob](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-rob) · match → outside
  - [bazi/dominant-water](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-dominant-water) · review → outside
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-emperor-treasury-court) · matched → miss
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon) · miss → matched
  - [ziwei/lian-minister](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lian-minister) · matched → miss
- [FPX-025](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-025) · 真太阳时 · 6 / 147 条发生变化
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-opposite) · matched → miss
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-treasury-minister) · matched → miss
  - [ziwei/lu-two-malefics](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lu-two-malefics) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-successive-limits) · matched → miss
  - [ziwei/lu-horse](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lu-horse) · miss → matched
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-026](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-026) · 真太阳时 · 6 / 147 条发生变化
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-hurting) · review → match
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-opposite) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon) · matched → miss
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-emperor-life) · miss → matched
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-meet) · miss → matched
- [FPX-027](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-027) · 真太阳时 · 8 / 147 条发生变化
  - [bazi/killings](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-killings) · review → match
  - [ziwei/horse-void](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-horse-void) · matched → miss
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-horse-weary) · matched → miss
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/sun-gate](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-sun-gate) · miss → matched
  - [ziwei/blade-flanks-ji](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-blade-flanks-ji) · miss → matched
  - [ziwei/lu-horse](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lu-horse) · miss → matched
- [FPX-028](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-028) · 真太阳时 · 9 / 147 条发生变化
  - [bazi/killings](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-killings) · outside → match
  - [bazi/food](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-food) · review → outside
  - [ziwei/seven-kill-north](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-seven-kill-north) · miss → matched
  - [ziwei/horse-void](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-horse-void) · miss → matched
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lights-obscured) · matched → miss
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-horse-weary) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon-three) · matched → miss
- [FPX-029](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-029) · 真太阳时 · 0 / 147 条发生变化
- [FPX-030](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-030) · 真太阳时 · 4 / 147 条发生变化
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-assistants-meet) · matched → miss
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-ke-power) · matched → miss
- [FPX-031](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-031) · 真太阳时 · 5 / 147 条发生变化
  - [bazi/killings](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-killings) · match → outside
  - [bazi/food](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-food) · outside → review
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-treasury-minister) · miss → matched
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-assistants-meet) · miss → matched
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-032](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-032) · 真太阳时 · 0 / 147 条发生变化
- [FPX-033](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-033) · 真太阳时 · 9 / 147 条发生变化
  - [ziwei/sun-at-mao](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-sun-at-mao) · matched → miss
  - [ziwei/moon-at-hai](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-moon-at-hai) · matched → miss
  - [ziwei/three-transformations](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-three-transformations) · miss → matched
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/lu-horse](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lu-horse) · matched → miss
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-born-power-career) · miss → matched
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-ke-power) · miss → matched
- [FPX-034](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-034) · 真太阳时 · 10 / 147 条发生变化
  - [bazi/transform-earth](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-transform-earth) · outside → review
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-opposite) · miss → matched
  - [ziwei/horse-void](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-horse-void) · miss → matched
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lights-obscured) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/flanking-assistants](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-flanking-assistants) · miss → matched
  - [ziwei/literary-pair](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-literary-pair) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon-three) · miss → matched
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-meet) · miss → matched
- [FPX-035](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-035) · 真太阳时 · 0 / 147 条发生变化
- [FPX-036](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-036) · 真太阳时 · 7 / 147 条发生变化
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-opposite) · miss → matched
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-emperor-treasury-court) · miss → matched
  - [ziwei/jade-in-stone](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-jade-in-stone) · matched → miss
  - [ziwei/flanking-assistants](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-flanking-assistants) · miss → matched
  - [ziwei/flanking-fire-bell](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-flanking-fire-bell) · miss → matched
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-double-lu) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-meet) · miss → matched
- [FPX-037](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-037) · 真太阳时 · 0 / 147 条发生变化
- [FPX-038](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-038) · 真太阳时 · 0 / 147 条发生变化
- [FPX-039](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-039) · 真太阳时 · 8 / 147 条发生变化
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-treasury-minister) · matched → miss
  - [ziwei/blade-temple](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-blade-temple) · miss → matched
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lights-obscured) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-emperor-life) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon-three) · miss → matched
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-assistants-meet) · miss → matched
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-ke-power) · miss → matched
- [FPX-040](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-040) · 真太阳时 · 11 / 147 条发生变化
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-opposite) · miss → matched
  - [ziwei/seven-kill-north](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-seven-kill-north) · matched → miss
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-horse-weary) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-born-power-career) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon-three) · miss → matched
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-assistants-meet) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-meet) · miss → matched
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-ke-power) · matched → miss
- [FPX-041](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-041) · 真太阳时 · 0 / 147 条发生变化
- [FPX-042](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-042) · 真太阳时 · 5 / 147 条发生变化
  - [bazi/follow-wealth](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-follow-wealth) · review → outside
  - [ziwei/lights-together](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lights-together) · miss → matched
  - [ziwei/sun-beam-literary-lu](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-sun-beam-literary-lu) · miss → matched
  - [ziwei/bell-chang-tuo-wu](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-bell-chang-tuo-wu) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-assistants-meet) · matched → miss
- [FPX-043](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-043) · 真太阳时 · 0 / 147 条发生变化
- [FPX-044](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-044) · 真太阳时 · 0 / 147 条发生变化
- [FPX-045](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-045) · 真太阳时 · 5 / 147 条发生变化
  - [bazi/seal](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-seal) · outside → match
  - [bazi/rob](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-rob) · match → outside
  - [ziwei/hidden-literary](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-hidden-literary) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-046](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-046) · 真太阳时 · 9 / 147 条发生变化
  - [bazi/blade](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-blade) · match → review
  - [bazi/dominant-metal](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-dominant-metal) · outside → review
  - [ziwei/horse-void](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-horse-void) · miss → matched
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-horse-weary) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-born-power-career) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-assistants-meet) · matched → miss
- [FPX-047](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-047) · 真太阳时 · 0 / 147 条发生变化
- [FPX-048](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-048) · 真太阳时 · 0 / 147 条发生变化
- [FPX-049](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-049) · 回拨时刻 · 0 / 147 条发生变化
- [FPX-050](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-050) · 回拨时刻 · 0 / 147 条发生变化
- [FPX-051](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-051) · 回拨时刻 · 0 / 147 条发生变化
- [FPX-052](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-052) · 回拨时刻 · 0 / 147 条发生变化
- [FPX-053](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-053) · 回拨时刻 · 0 / 147 条发生变化
- [FPX-054](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-054) · 回拨时刻 · 2 / 147 条发生变化
  - [western/irritation-triangle](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-irritation-triangle) · matched → miss
  - [western/small-learning](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#western-small-learning) · matched → miss
- [FPX-055](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-055) · 回拨时刻 · 0 / 147 条发生变化
- [FPX-056](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-056) · 回拨时刻 · 0 / 147 条发生变化
- [FPX-057](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-057) · 回拨时刻 · 0 / 147 条发生变化
- [FPX-058](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-058) · 回拨时刻 · 0 / 147 条发生变化
- [FPX-059](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-059) · 回拨时刻 · 0 / 147 条发生变化
- [FPX-060](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-060) · 回拨时刻 · 0 / 147 条发生变化
- [FPX-061](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-061) · 回拨时刻 · 0 / 147 条发生变化
- [FPX-062](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-062) · 回拨时刻 · 0 / 147 条发生变化
- [FPX-063](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-063) · 回拨时刻 · 0 / 147 条发生变化
- [FPX-064](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-064) · 回拨时刻 · 0 / 147 条发生变化
- [FPX-065](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-065) · 回拨时刻 · 0 / 147 条发生变化
- [FPX-066](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-066) · 回拨时刻 · 0 / 147 条发生变化
- [FPX-067](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-067) · 回拨时刻 · 0 / 147 条发生变化
- [FPX-068](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-068) · 回拨时刻 · 0 / 147 条发生变化
- [FPX-069](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-069) · 回拨时刻 · 0 / 147 条发生变化
- [FPX-070](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-070) · 回拨时刻 · 0 / 147 条发生变化
- [FPX-071](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-071) · 回拨时刻 · 0 / 147 条发生变化
- [FPX-072](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-072) · 回拨时刻 · 0 / 147 条发生变化
- [FPX-073](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-073) · 时辰 · 6 / 147 条发生变化
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-opposite) · miss → matched
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-treasury-minister) · miss → matched
  - [ziwei/lu-two-malefics](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lu-two-malefics) · matched → miss
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/lu-horse](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lu-horse) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-meet) · miss → matched
- [FPX-074](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-074) · 时辰 · 6 / 147 条发生变化
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-hurting) · match → review
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-opposite) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon) · miss → matched
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-emperor-life) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-075](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-075) · 时辰 · 8 / 147 条发生变化
  - [bazi/killings](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-killings) · match → review
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-opposite) · matched → miss
  - [ziwei/horse-void](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-horse-void) · miss → matched
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-horse-weary) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-assistants-meet) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-076](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-076) · 时辰 · 9 / 147 条发生变化
  - [bazi/killings](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-killings) · match → outside
  - [bazi/food](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-food) · outside → review
  - [ziwei/seven-kill-north](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-seven-kill-north) · matched → miss
  - [ziwei/horse-void](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-horse-void) · matched → miss
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lights-obscured) · miss → matched
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-horse-weary) · matched → miss
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon-three) · miss → matched
- [FPX-077](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-077) · 时辰 · 10 / 147 条发生变化
  - [bazi/seal](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-seal) · outside → review
  - [bazi/rob](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-rob) · match → outside
  - [ziwei/lights-flank-wealth](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lights-flank-wealth) · matched → miss
  - [ziwei/blade-temple](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-blade-temple) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon) · miss → matched
  - [ziwei/martial-greedy](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-martial-greedy) · matched → miss
  - [ziwei/fire-greedy-seated](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-fire-greedy-seated) · matched → miss
  - [ziwei/born-lu-wealth](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-born-lu-wealth) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-assistants-meet) · matched → miss
- [FPX-078](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-078) · 时辰 · 4 / 147 条发生变化
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-assistants-meet) · miss → matched
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-ke-power) · miss → matched
- [FPX-079](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-079) · 时辰 · 5 / 147 条发生变化
  - [bazi/killings](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-killings) · outside → match
  - [bazi/food](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-food) · review → outside
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-treasury-minister) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-assistants-meet) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-meet) · miss → matched
- [FPX-080](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-080) · 时辰 · 3 / 147 条发生变化
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-emperor-treasury-court) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon) · miss → matched
- [FPX-081](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-081) · 时辰 · 6 / 147 条发生变化
  - [ziwei/sun-at-mao](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-sun-at-mao) · miss → matched
  - [ziwei/moon-at-hai](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-moon-at-hai) · miss → matched
  - [ziwei/seven-kill-north](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-seven-kill-north) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/lu-horse](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lu-horse) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon-three) · miss → matched
- [FPX-082](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-082) · 时辰 · 10 / 147 条发生变化
  - [bazi/transform-earth](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-transform-earth) · review → outside
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-opposite) · matched → miss
  - [ziwei/horse-void](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-horse-void) · matched → miss
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lights-obscured) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/flanking-assistants](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-flanking-assistants) · matched → miss
  - [ziwei/literary-pair](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-literary-pair) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon-three) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-083](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-083) · 时辰 · 6 / 147 条发生变化
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/flanking-void](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-flanking-void) · miss → matched
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-born-power-career) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon-three) · miss → matched
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-084](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-084) · 时辰 · 7 / 147 条发生变化
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-opposite) · matched → miss
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-emperor-treasury-court) · matched → miss
  - [ziwei/jade-in-stone](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-jade-in-stone) · miss → matched
  - [ziwei/flanking-assistants](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-flanking-assistants) · matched → miss
  - [ziwei/flanking-fire-bell](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-flanking-fire-bell) · matched → miss
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-double-lu) · miss → matched
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-085](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-085) · 时辰 · 8 / 147 条发生变化
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-opposite) · matched → miss
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lights-obscured) · matched → miss
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-wind-cloud) · matched → miss
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon-three) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-086](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-086) · 时辰 · 4 / 147 条发生变化
  - [bazi/indirect-seal](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-indirect-seal) · match → review
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-emperor-treasury-court) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon) · miss → matched
- [FPX-087](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-087) · 时辰 · 8 / 147 条发生变化
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-treasury-minister) · miss → matched
  - [ziwei/blade-temple](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-blade-temple) · matched → miss
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lights-obscured) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-emperor-life) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon-three) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-assistants-meet) · matched → miss
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-ke-power) · matched → miss
- [FPX-088](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-088) · 时辰 · 11 / 147 条发生变化
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-opposite) · matched → miss
  - [ziwei/seven-kill-north](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-seven-kill-north) · miss → matched
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-horse-weary) · matched → miss
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-born-power-career) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon-three) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-assistants-meet) · miss → matched
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-meet) · matched → miss
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-ke-power) · miss → matched
- [FPX-089](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-089) · 时辰 · 9 / 147 条发生变化
  - [bazi/indirect-wealth](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-indirect-wealth) · review → outside
  - [bazi/food](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-food) · outside → match
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-emperor-treasury-court) · matched → miss
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-horse-weary) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon) · miss → matched
  - [ziwei/born-lu-wealth](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-born-lu-wealth) · miss → matched
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-assistants-meet) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-meet) · miss → matched
- [FPX-090](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-090) · 时辰 · 5 / 147 条发生变化
  - [bazi/follow-wealth](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-follow-wealth) · outside → review
  - [ziwei/lights-together](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lights-together) · matched → miss
  - [ziwei/sun-beam-literary-lu](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-sun-beam-literary-lu) · matched → miss
  - [ziwei/bell-chang-tuo-wu](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-bell-chang-tuo-wu) · miss → matched
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-assistants-meet) · miss → matched
- [FPX-091](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-091) · 时辰 · 12 / 147 条发生变化
  - [bazi/seal](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-seal) · review → outside
  - [bazi/rob](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-rob) · outside → review
  - [ziwei/seven-kill-north](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-seven-kill-north) · miss → matched
  - [ziwei/punishment-prison](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-punishment-prison) · miss → matched
  - [ziwei/three-transformations](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-three-transformations) · matched → miss
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-wind-cloud) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-born-power-career) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon-three) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-assistants-meet) · matched → miss
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-ke-power) · matched → miss
- [FPX-092](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-092) · 时辰 · 10 / 147 条发生变化
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-hurting) · match → review
  - [bazi/follow-output](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-follow-output) · outside → review
  - [ziwei/lights-flank-wealth](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lights-flank-wealth) · miss → matched
  - [ziwei/brocade](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-brocade) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-double-lu) · miss → matched
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-emperor-life) · miss → matched
  - [ziwei/born-lu-wealth](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-born-lu-wealth) · miss → matched
- [FPX-093](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-093) · 时辰 · 5 / 147 条发生变化
  - [bazi/seal](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-seal) · match → outside
  - [bazi/rob](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-rob) · outside → match
  - [ziwei/hidden-literary](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-hidden-literary) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-nobles-meet) · miss → matched
- [FPX-094](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-094) · 时辰 · 9 / 147 条发生变化
  - [bazi/blade](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-blade) · review → match
  - [bazi/dominant-metal](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-dominant-metal) · review → outside
  - [ziwei/horse-void](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-horse-void) · matched → miss
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-horse-weary) · matched → miss
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-born-power-career) · miss → matched
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-assistants-meet) · miss → matched
- [FPX-095](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-095) · 时辰 · 6 / 147 条发生变化
  - [bazi/follow-output](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-follow-output) · review → outside
  - [ziwei/hidden-literary](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-hidden-literary) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-double-lu) · matched → miss
  - [ziwei/assisting-pair](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-assisting-pair) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-assistants-meet) · matched → miss
- [FPX-096](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-096) · 时辰 · 6 / 147 条发生变化
  - [bazi/rob](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-rob) · review → match
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-emperor-treasury-court) · miss → matched
  - [ziwei/lian-minister](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-lian-minister) · miss → matched
  - [ziwei/flanking-assistants](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-flanking-assistants) · matched → miss
  - [ziwei/flanking-fire-bell](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-flanking-fire-bell) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#ziwei-machine-moon-three) · matched → miss
- [FPX-097](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-097) · 15 分钟 · 0 / 147 条发生变化
- [FPX-098](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-098) · 15 分钟 · 0 / 147 条发生变化
- [FPX-099](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-099) · 15 分钟 · 0 / 147 条发生变化
- [FPX-100](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-100) · 15 分钟 · 0 / 147 条发生变化
- [FPX-101](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-101) · 15 分钟 · 0 / 147 条发生变化
- [FPX-102](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-102) · 15 分钟 · 0 / 147 条发生变化
- [FPX-103](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-103) · 15 分钟 · 0 / 147 条发生变化
- [FPX-104](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-104) · 15 分钟 · 0 / 147 条发生变化
- [FPX-105](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-105) · 15 分钟 · 0 / 147 条发生变化
- [FPX-106](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-106) · 15 分钟 · 0 / 147 条发生变化
- [FPX-107](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-107) · 15 分钟 · 0 / 147 条发生变化
- [FPX-108](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-108) · 15 分钟 · 0 / 147 条发生变化
- [FPX-109](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-109) · 15 分钟 · 0 / 147 条发生变化
- [FPX-110](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-110) · 15 分钟 · 0 / 147 条发生变化
- [FPX-111](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-111) · 15 分钟 · 0 / 147 条发生变化
- [FPX-112](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-112) · 15 分钟 · 0 / 147 条发生变化
- [FPX-113](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-113) · 15 分钟 · 0 / 147 条发生变化
- [FPX-114](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-114) · 15 分钟 · 0 / 147 条发生变化
- [FPX-115](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-115) · 15 分钟 · 0 / 147 条发生变化
- [FPX-116](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-116) · 15 分钟 · 0 / 147 条发生变化
- [FPX-117](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-117) · 15 分钟 · 0 / 147 条发生变化
- [FPX-118](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-118) · 15 分钟 · 0 / 147 条发生变化
- [FPX-119](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-119) · 15 分钟 · 0 / 147 条发生变化
- [FPX-120](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-120) · 15 分钟 · 0 / 147 条发生变化
- [FPX-121](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-121) · 纬度 · 0 / 147 条发生变化
- [FPX-122](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-122) · 纬度 · 0 / 147 条发生变化
- [FPX-123](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-123) · 纬度 · 0 / 147 条发生变化
- [FPX-124](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-124) · 纬度 · 0 / 147 条发生变化
- [FPX-125](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-125) · 纬度 · 0 / 147 条发生变化
- [FPX-126](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-126) · 纬度 · 0 / 147 条发生变化
- [FPX-127](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-127) · 纬度 · 0 / 147 条发生变化
- [FPX-128](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-128) · 纬度 · 0 / 147 条发生变化
- [FPX-129](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-129) · 纬度 · 0 / 147 条发生变化
- [FPX-130](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-130) · 纬度 · 0 / 147 条发生变化
- [FPX-131](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-131) · 纬度 · 0 / 147 条发生变化
- [FPX-132](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-132) · 纬度 · 0 / 147 条发生变化
- [FPX-133](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-133) · 纬度 · 0 / 147 条发生变化
- [FPX-134](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-134) · 纬度 · 0 / 147 条发生变化
- [FPX-135](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-135) · 纬度 · 0 / 147 条发生变化
- [FPX-136](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-136) · 纬度 · 0 / 147 条发生变化
- [FPX-137](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-137) · 纬度 · 0 / 147 条发生变化
- [FPX-138](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-138) · 纬度 · 0 / 147 条发生变化
- [FPX-139](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-139) · 纬度 · 0 / 147 条发生变化
- [FPX-140](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-140) · 纬度 · 0 / 147 条发生变化
- [FPX-141](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-141) · 纬度 · 0 / 147 条发生变化
- [FPX-142](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-142) · 纬度 · 0 / 147 条发生变化
- [FPX-143](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-143) · 纬度 · 0 / 147 条发生变化
- [FPX-144](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-144) · 纬度 · 0 / 147 条发生变化
- [FPX-145](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-145) · 经度 · 0 / 147 条发生变化
- [FPX-146](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-146) · 经度 · 0 / 147 条发生变化
- [FPX-147](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-147) · 经度 · 0 / 147 条发生变化
- [FPX-148](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-148) · 经度 · 0 / 147 条发生变化
- [FPX-149](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-149) · 经度 · 0 / 147 条发生变化
- [FPX-150](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-150) · 经度 · 0 / 147 条发生变化
- [FPX-151](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-151) · 经度 · 0 / 147 条发生变化
- [FPX-152](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-152) · 经度 · 0 / 147 条发生变化
- [FPX-153](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-153) · 经度 · 0 / 147 条发生变化
- [FPX-154](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-154) · 经度 · 0 / 147 条发生变化
- [FPX-155](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-155) · 经度 · 0 / 147 条发生变化
- [FPX-156](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-156) · 经度 · 0 / 147 条发生变化
- [FPX-157](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-157) · 经度 · 0 / 147 条发生变化
- [FPX-158](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-158) · 经度 · 0 / 147 条发生变化
- [FPX-159](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-159) · 经度 · 0 / 147 条发生变化
- [FPX-160](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-160) · 经度 · 0 / 147 条发生变化
- [FPX-161](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-161) · 经度 · 0 / 147 条发生变化
- [FPX-162](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-162) · 经度 · 0 / 147 条发生变化
- [FPX-163](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-163) · 经度 · 0 / 147 条发生变化
- [FPX-164](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-164) · 经度 · 0 / 147 条发生变化
- [FPX-165](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-165) · 经度 · 0 / 147 条发生变化
- [FPX-166](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-166) · 经度 · 0 / 147 条发生变化
- [FPX-167](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-167) · 经度 · 0 / 147 条发生变化
- [FPX-168](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-168) · 经度 · 0 / 147 条发生变化

[来源与许可](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md) · FatePal · OpenFate Engineering · OpenFate · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

[English](https://prcrecluse.github.io/fatepal/patterns/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/patterns/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/patterns/index.md)
