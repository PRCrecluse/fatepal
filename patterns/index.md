# BaZi, Zi Wei Dou Shu and Western astrology pattern finder · FatePal

What makes a chart match a pattern?

Compare a match with a failed check for 139 of 147 rules. See the fields each calculation uses. Six Zi Wei rules have only negative examples and two require personal observations.

[Find a rule](https://prcrecluse.github.io/fatepal/patterns/) · [Compare 39 chapters](https://prcrecluse.github.io/fatepal/compare/)

## Can one minute change the result?

For Transformation to Fire on 18 May 1990, all five checks pass at 12:59. At 13:00 one fails and the status is review. Only at the third sampled time, 16:30, does the rule return outside. All three times use UTC+08:00, 120° E, 30° N, the female setting, the civil clock and a midnight day boundary.

The 168 synthetic FPX pairs contain a positive example for 106 rules. Another 81 times add 33 rules. For 32 of those, one minute separates a match from a definite negative. The table shows one example per observed outcome, 314 in all. The frequency of a pattern in these selected examples says nothing about its prevalence or predictive power.

## How often did the two charts disagree?

Across 168 pairs, 63 had at least one change. Of the 455 changes, 41 switched between review and outside. A simple yes or no comparison would miss those 41. In FPX-099 the Ascendant moves and all 147 rule outcomes stay fixed.

[FPX-001](https://prcrecluse.github.io/fatepal/patterns/#FPX-001) · [FPX-099](https://prcrecluse.github.io/fatepal/patterns/#FPX-099)

[Why six Zi Wei patterns have no positive example in this profile](https://prcrecluse.github.io/fatepal/ziwei-rules/index.md)

## How to check a result

Run the commands in the FatePal source folder with Node.js 20+ after npm ci --ignore-scripts. FPX examples also work with the MCP tool explain_pattern. Supplemental times run locally in the source checkout.

Read the field path from the named chart document. A failed check path starts at the complete command output. The displayed field is a starting point. Inspect all checks before drawing a conclusion.

The Western examples use ten bodies from the Sun through Pluto. Aspect diagrams allow 6° for 0°, 60°, 90°, 120° and 180°, and 2° for other angles. Distribution patterns use their own arcs and gaps.

[JSON](https://prcrecluse.github.io/fatepal/patterns/index.json) · [JSON Schema](https://prcrecluse.github.io/fatepal/patterns/index.schema.json) · [314 examples · CSV](https://prcrecluse.github.io/fatepal/patterns/states.csv) · [314 full outputs · JSONL](https://prcrecluse.github.io/fatepal/patterns/replays.jsonl) · [49,392 outcomes · JSON](https://prcrecluse.github.io/fatepal/patterns/outcomes.json) · [455 status changes · CSV](https://prcrecluse.github.io/fatepal/patterns/changes.csv) · [273 MCP calls · JSONL](https://prcrecluse.github.io/fatepal/patterns/requests.jsonl)

## [BaZi · Direct Officer](https://prcrecluse.github.io/fatepal/patterns/#bazi-officer)

正官格 · officer

For this month pattern to match, at least one of the year, month and hour stems must give Wealth or Resource. None of those stems may give Hurting Officer or Seven Killings. A failed stem check leaves the result under review.

Document · systems.bazi.chart

- Match (match) · [FPX-003 B](https://prcrecluse.github.io/fatepal/compare/#FPX-003) · 2004-02-29 23:21 · /fourPillars = "甲申 丙寅 己卯 甲子"
  - node src/cli.mjs case-rule FPX-003 b bazi officer
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/0 取月令為正官格
  - node src/cli.mjs case-rule FPX-001 a bazi officer
- Review (review) · [FPX-059 A](https://prcrecluse.github.io/fatepal/compare/#FPX-059) · 2023-10-29 01:30 · /fourPillars = "癸卯 壬戌 庚申 丁丑" · Failed check /result/checks/1 年、月、時干取財或印，均未透
  - node src/cli.mjs case-rule FPX-059 a bazi officer

## [BaZi · Seven Killings](https://prcrecluse.github.io/fatepal/patterns/#bazi-killings)

七殺格 · killings

For this month pattern to match, at least one of the year, month and hour stems must give Eating God or Resource. None of those stems may give Direct Officer. A failed stem check leaves the result under review.

Document · systems.bazi.chart

- Match (match) · [FPX-003 A](https://prcrecluse.github.io/fatepal/compare/#FPX-003) · 2004-02-29 23:21 · /fourPillars = "甲申 丙寅 戊寅 甲子"
  - node src/cli.mjs case-rule FPX-003 a bazi killings
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/0 取月令為七殺格
  - node src/cli.mjs case-rule FPX-001 a bazi killings
- Review (review) · [FPX-005 B](https://prcrecluse.github.io/fatepal/compare/#FPX-005) · 2003-05-06 23:47 · /fourPillars = "癸未 丁巳 庚辰 丙子" · Failed check /result/checks/1 年、月、時干取食神或印，均未透
  - node src/cli.mjs case-rule FPX-005 b bazi killings

## [BaZi · Direct Wealth](https://prcrecluse.github.io/fatepal/patterns/#bazi-wealth)

正財格 · wealth

For this month pattern to match, at least one of the year, month and hour stems must give Output or Authority. None of those stems may give a peer role. A failed stem check leaves the result under review.

Document · systems.bazi.chart

- Match (match) · [FPX-010 B](https://prcrecluse.github.io/fatepal/compare/#FPX-010) · 2008-10-11 23:52 · /fourPillars = "戊子 壬戌 乙酉 丙子"
  - node src/cli.mjs case-rule FPX-010 b bazi wealth
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/0 取月令為正財格
  - node src/cli.mjs case-rule FPX-001 a bazi wealth
- Review (review) · [FPX-012 B](https://prcrecluse.github.io/fatepal/compare/#FPX-012) · 2010-12-13 23:18 · /fourPillars = "庚寅 戊子 戊戌 壬子" · Failed check /result/checks/2 查比劫，透出比肩
  - node src/cli.mjs case-rule FPX-012 b bazi wealth

## [BaZi · Indirect Wealth](https://prcrecluse.github.io/fatepal/patterns/#bazi-indirect-wealth)

偏財格 · indirect-wealth

For this month pattern to match, at least one of the year, month and hour stems must give Output or Authority. None of those stems may give a peer role. A failed stem check leaves the result under review.

Document · systems.bazi.chart

- Match (match) · [FPX-010 A](https://prcrecluse.github.io/fatepal/compare/#FPX-010) · 2008-10-11 23:52 · /fourPillars = "戊子 壬戌 甲申 丙子"
  - node src/cli.mjs case-rule FPX-010 a bazi indirect-wealth
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/0 取月令為偏財格
  - node src/cli.mjs case-rule FPX-001 a bazi indirect-wealth
- Review (review) · [FPX-009 A](https://prcrecluse.github.io/fatepal/compare/#FPX-009) · 2007-09-10 23:39 · /fourPillars = "丁亥 己酉 丁未 壬子" · Failed check /result/checks/2 查比劫，透出比肩
  - node src/cli.mjs case-rule FPX-009 a bazi indirect-wealth

## [BaZi · Direct Resource](https://prcrecluse.github.io/fatepal/patterns/#bazi-seal)

正印格 · seal

For this month pattern to match, at least one of the year, month and hour stems must give Authority. None of those stems may give Wealth. A failed stem check leaves the result under review.

Document · systems.bazi.chart

- Match (match) · [FPX-008 B](https://prcrecluse.github.io/fatepal/compare/#FPX-008) · 2006-08-09 23:26 · /fourPillars = "丙戌 丙申 辛未 戊子"
  - node src/cli.mjs case-rule FPX-008 b bazi seal
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/0 取月令為正印格
  - node src/cli.mjs case-rule FPX-001 a bazi seal
- Review (review) · [FPX-005 A](https://prcrecluse.github.io/fatepal/compare/#FPX-005) · 2003-05-06 23:47 · /fourPillars = "癸未 丁巳 己卯 丙子" · Failed check /result/checks/1 年、月、時干取官殺，均未透
  - node src/cli.mjs case-rule FPX-005 a bazi seal

## [BaZi · Indirect Resource](https://prcrecluse.github.io/fatepal/patterns/#bazi-indirect-seal)

偏印格 · indirect-seal

For this month pattern to match, at least one of the year, month and hour stems must give Authority. None of those stems may give Wealth or Eating God. A failed stem check leaves the result under review.

Document · systems.bazi.chart

- Match (match) · [FPX-019 B](https://prcrecluse.github.io/fatepal/compare/#FPX-019) · 2017-07-20 23:49 · /fourPillars = "丁酉 丁未 己酉 甲子"
  - node src/cli.mjs case-rule FPX-019 b bazi indirect-seal
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/0 取月令為偏印格
  - node src/cli.mjs case-rule FPX-001 a bazi indirect-seal
- Review (review) · [FPX-014 A](https://prcrecluse.github.io/fatepal/compare/#FPX-014) · 2012-02-15 23:44 · /fourPillars = "壬辰 壬寅 丙午 庚子" · Failed check /result/checks/2 查財、食神，透出偏財
  - node src/cli.mjs case-rule FPX-014 a bazi indirect-seal

## [BaZi · Eating God](https://prcrecluse.github.io/fatepal/patterns/#bazi-food)

食神格 · food

For this month pattern to match, at least one of the year, month and hour stems must give Wealth or Seven Killings. None of those stems may give Indirect Resource. A failed stem check leaves the result under review.

Document · systems.bazi.chart

- Match (match) · [FPX-020 B](https://prcrecluse.github.io/fatepal/compare/#FPX-020) · 2018-08-02 23:02 · /fourPillars = "戊戌 己未 丁卯 庚子"
  - node src/cli.mjs case-rule FPX-020 b bazi food
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/0 取月令為食神格
  - node src/cli.mjs case-rule FPX-001 a bazi food
- Review (review) · [FPX-007 A](https://prcrecluse.github.io/fatepal/compare/#FPX-007) · 2005-07-08 23:13 · /fourPillars = "乙酉 癸未 癸巳 甲子" · Failed check /result/checks/1 年、月、時干取財或七殺，均未透
  - node src/cli.mjs case-rule FPX-007 a bazi food

## [BaZi · Hurting Officer](https://prcrecluse.github.io/fatepal/patterns/#bazi-hurting)

傷官格 · hurting

For this month pattern to match, at least one of the year, month and hour stems must give Resource or Wealth. None of those stems may give Direct Officer. A failed stem check leaves the result under review.

Document · systems.bazi.chart

- Match (match) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子"
  - node src/cli.mjs case-rule FPX-001 a bazi hurting
- Outside (outside) · [FPX-001 B](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 甲子 甲子" · Failed check /result/checks/0 取月令為傷官格
  - node src/cli.mjs case-rule FPX-001 b bazi hurting
- Review (review) · [FPX-002 A](https://prcrecluse.github.io/fatepal/compare/#FPX-002) · 2000-02-29 23:08 · /fourPillars = "庚辰 戊寅 丁巳 壬子" · Failed check /result/checks/2 查正官，透出正官
  - node src/cli.mjs case-rule FPX-002 a bazi hurting

## [BaZi · Peer in the month branch](https://prcrecluse.github.io/fatepal/patterns/#bazi-peer)

比肩月令 · peer

For this month pattern to match, at least one of the year, month and hour stems must give Authority, Output or Wealth. A failed stem check leaves the result under review.

Document · systems.bazi.chart

- Match (match) · [FPX-002 B](https://prcrecluse.github.io/fatepal/compare/#FPX-002) · 2000-02-29 23:08 · /fourPillars = "庚辰 戊寅 戊午 壬子"
  - node src/cli.mjs case-rule FPX-002 b bazi peer
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/0 取月令為比肩月令
  - node src/cli.mjs case-rule FPX-001 a bazi peer
- Review (review) · Local example · 1990-01-24 10:59 · /fourPillars = "己巳 丁丑 己丑 己巳" · Failed check /result/checks/1 年、月、時干取官殺或食傷或財，均未透
  - node scripts/rule-index.mjs minute follow-dominant earlier peer

## [BaZi · Rob Wealth in the month branch](https://prcrecluse.github.io/fatepal/patterns/#bazi-rob)

月劫格 · rob

For this month pattern to match, at least one of the year, month and hour stems must give Authority, Output or Wealth. A failed stem check leaves the result under review.

Document · systems.bazi.chart

- Match (match) · [FPX-016 B](https://prcrecluse.github.io/fatepal/compare/#FPX-016) · 2014-04-17 23:10 · /fourPillars = "甲午 戊辰 己未 甲子"
  - node src/cli.mjs case-rule FPX-016 b bazi rob
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/0 取月令為月劫格
  - node src/cli.mjs case-rule FPX-001 a bazi rob
- Review (review) · [FPX-007 B](https://prcrecluse.github.io/fatepal/compare/#FPX-007) · 2005-07-08 23:13 · /fourPillars = "乙酉 癸未 甲午 甲子" · Failed check /result/checks/1 年、月、時干取官殺或食傷或財，均未透
  - node src/cli.mjs case-rule FPX-007 b bazi rob

## [BaZi · Established Lu](https://prcrecluse.github.io/fatepal/patterns/#bazi-lu)

建祿格 · lu

For this month pattern to match, at least one of the year, month and hour stems must give Authority, Output or Wealth. A failed stem check leaves the result under review.

Document · systems.bazi.chart

- Match (match) · [FPX-001 B](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 甲子 甲子"
  - node src/cli.mjs case-rule FPX-001 b bazi lu
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/0 取月令為建祿格
  - node src/cli.mjs case-rule FPX-001 a bazi lu
- Review (review) · Local example · 1988-08-23 04:30 · /fourPillars = "戊辰 庚申 庚戌 戊寅" · Failed check /result/checks/1 年、月、時干取官殺或食傷或財，均未透
  - node scripts/rule-index.mjs minute dominant-metal third lu

## [BaZi · Month Blade](https://prcrecluse.github.io/fatepal/patterns/#bazi-blade)

月刃格 · blade

For this month pattern to match, at least one of the year, month and hour stems must give Authority. A failed stem check leaves the result under review.

Document · systems.bazi.chart

- Match (match) · [FPX-006 B](https://prcrecluse.github.io/fatepal/compare/#FPX-006) · 2004-06-07 23:00 · /fourPillars = "甲申 庚午 戊午 壬子"
  - node src/cli.mjs case-rule FPX-006 b bazi blade
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/0 取月令為月刃格
  - node src/cli.mjs case-rule FPX-001 a bazi blade
- Review (review) · [FPX-022 A](https://prcrecluse.github.io/fatepal/compare/#FPX-022) · 2020-10-04 23:28 · /fourPillars = "庚子 乙酉 庚辰 戊子" · Failed check /result/checks/1 年、月、時干取官殺，均未透
  - node src/cli.mjs case-rule FPX-022 a bazi blade

## [BaZi · Transformation to Wood](https://prcrecluse.github.io/fatepal/patterns/#bazi-transform-wood)

化木格 · transform-wood

The day stem pairs with the month or hour stem to form 丁壬. Each must occur exactly once among the four stems. Wood must lead the month branch. No hidden stem may share the day stem’s element. Apart from the partner, no year, month or hour stem may control Wood.

Document · systems.bazi.chart

- Match (match) · Local example · 1989-02-11 14:59 · /fourPillars = "己巳 丙寅 壬寅 丁未"
  - node scripts/rule-index.mjs minute transform-wood earlier
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/0 日干參與丁壬合
  - node src/cli.mjs case-rule FPX-001 a bazi transform-wood
- Review (review) · Local example · 1989-02-11 04:30 · /fourPillars = "己巳 丙寅 壬寅 壬寅" · Failed check /result/checks/1 合伴在月干或時干，兩字均無爭合
  - node scripts/rule-index.mjs minute transform-wood third

Other times on the same date · 14:59 Match / 15:00 Outside / 04:30 Review · node experiments/pattern-coverage/run.mjs transform-wood

## [BaZi · Transformation to Fire](https://prcrecluse.github.io/fatepal/patterns/#bazi-transform-fire)

化火格 · transform-fire

The day stem pairs with the month or hour stem to form 戊癸. Each must occur exactly once among the four stems. Fire must lead the month branch. No hidden stem may share the day stem’s element. Apart from the partner, no year, month or hour stem may control Fire.

Document · systems.bazi.chart

- Match (match) · Local example · 1990-05-18 12:59 · /fourPillars = "庚午 辛巳 癸未 戊午"
  - node scripts/rule-index.mjs minute transform-fire earlier
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/1 合伴在月干或時干，兩字均無爭合
  - node src/cli.mjs case-rule FPX-001 a bazi transform-fire
- Review (review) · Local example · 1990-05-18 13:00 · /fourPillars = "庚午 辛巳 癸未 己未" · Failed check /result/checks/1 合伴在月干或時干，兩字均無爭合
  - node scripts/rule-index.mjs minute transform-fire later

Other times on the same date · 12:59 Match / 13:00 Review / 16:30 Outside · node experiments/pattern-coverage/run.mjs transform-fire

## [BaZi · Transformation to Earth](https://prcrecluse.github.io/fatepal/patterns/#bazi-transform-earth)

化土格 · transform-earth

The day stem pairs with the month or hour stem to form 甲己. Each must occur exactly once among the four stems. Earth must lead the month branch. No hidden stem may share the day stem’s element. Apart from the partner, no year, month or hour stem may control Earth.

Document · systems.bazi.chart

- Match (match) · [FPX-106 A](https://prcrecluse.github.io/fatepal/compare/#FPX-106) · 2008-10-11 09:22 · /fourPillars = "戊子 壬戌 甲申 己巳"
  - node src/cli.mjs case-rule FPX-106 a bazi transform-earth
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/0 日干參與甲己合
  - node src/cli.mjs case-rule FPX-001 a bazi transform-earth
- Review (review) · [FPX-010 A](https://prcrecluse.github.io/fatepal/compare/#FPX-010) · 2008-10-11 23:52 · /fourPillars = "戊子 壬戌 甲申 丙子" · Failed check /result/checks/1 合伴在月干或時干，兩字均無爭合
  - node src/cli.mjs case-rule FPX-010 a bazi transform-earth

## [BaZi · Transformation to Metal](https://prcrecluse.github.io/fatepal/patterns/#bazi-transform-metal)

化金格 · transform-metal

The day stem pairs with the month or hour stem to form 乙庚. Each must occur exactly once among the four stems. Metal must lead the month branch. No hidden stem may share the day stem’s element. Apart from the partner, no year, month or hour stem may control Metal.

Document · systems.bazi.chart

- Match (match) · Local example · 1978-08-11 09:00 · /fourPillars = "戊午 庚申 乙巳 辛巳"
  - node scripts/rule-index.mjs minute transform-metal later
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/0 日干參與乙庚合
  - node src/cli.mjs case-rule FPX-001 a bazi transform-metal
- Review (review) · Local example · 1978-08-11 00:30 · /fourPillars = "戊午 庚申 乙巳 丙子" · Failed check /result/checks/4 合伴以外無火干剋化神
  - node scripts/rule-index.mjs minute transform-metal third

Other times on the same date · 08:59 Outside / 09:00 Match / 00:30 Review · node experiments/pattern-coverage/run.mjs transform-metal

## [BaZi · Transformation to Water](https://prcrecluse.github.io/fatepal/patterns/#bazi-transform-water)

化水格 · transform-water

The day stem pairs with the month or hour stem to form 丙辛. Each must occur exactly once among the four stems. Water must lead the month branch. No hidden stem may share the day stem’s element. Apart from the partner, no year, month or hour stem may control Water.

Document · systems.bazi.chart

- Match (match) · Local example · 1987-11-23 18:59 · /fourPillars = "丁卯 辛亥 丙子 丁酉"
  - node scripts/rule-index.mjs minute transform-water earlier
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/0 日干參與丙辛合
  - node src/cli.mjs case-rule FPX-001 a bazi transform-water
- Review (review) · Local example · 1987-11-23 00:30 · /fourPillars = "丁卯 辛亥 丙子 戊子" · Failed check /result/checks/4 合伴以外無土干剋化神
  - node scripts/rule-index.mjs minute transform-water third

Other times on the same date · 18:59 Match / 19:00 Outside / 00:30 Review · node experiments/pattern-coverage/run.mjs transform-water

## [BaZi · Following Wealth](https://prcrecluse.github.io/fatepal/patterns/#bazi-follow-wealth)

從財格 · follow-wealth

Count the year, month and hour stems and the main hidden stem of each branch. Wealth must lead the month branch and occupy at least four of the seven positions. Exclude Resource and peers from the three visible stems and all hidden stems.

Document · systems.bazi.chart

- Match (match) · Local example · 1987-06-22 14:59 · /fourPillars = "丁卯 丙午 壬寅 丁未"
  - node scripts/rule-index.mjs minute follow-wealth earlier
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/0 月支本氣屬財
  - node src/cli.mjs case-rule FPX-001 a bazi follow-wealth
- Review (review) · [FPX-042 A](https://prcrecluse.github.io/fatepal/compare/#FPX-042) · 2016-06-19 11:32 · /fourPillars = "丙申 甲午 壬申 丙午" · Failed check /result/checks/2 年、月、時干及所有藏干均無印比
  - node src/cli.mjs case-rule FPX-042 a bazi follow-wealth

Other times on the same date · 14:59 Match / 15:00 Outside / 10:30 Review · node experiments/pattern-coverage/run.mjs follow-wealth

## [BaZi · Following Authority](https://prcrecluse.github.io/fatepal/patterns/#bazi-follow-power)

從殺格 · Following Seven Killings · follow-power

Count the year, month and hour stems and the main hidden stem of each branch. Authority must lead the month branch and occupy at least four positions. Direct Officer and Seven Killings both count. No position may give Output. Exclude Resource and peers from the three visible stems and all hidden stems.

Document · systems.bazi.chart

- Match (match) · Local example · 1967-07-18 11:00 · /fourPillars = "丁未 丁未 癸未 戊午"
  - node scripts/rule-index.mjs minute follow-power later
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/0 月支本氣屬官殺
  - node src/cli.mjs case-rule FPX-001 a bazi follow-power
- Review (review) · [FPX-057 A](https://prcrecluse.github.io/fatepal/compare/#FPX-057) · 2021-10-31 01:30 · /fourPillars = "辛丑 戊戌 壬子 辛丑" · Failed check /result/checks/2 年、月、時干及所有藏干均無印比
  - node src/cli.mjs case-rule FPX-057 a bazi follow-power

Other times on the same date · 10:59 Outside / 11:00 Match / 02:30 Review · node experiments/pattern-coverage/run.mjs follow-power

## [BaZi · Following Output](https://prcrecluse.github.io/fatepal/patterns/#bazi-follow-output)

從兒格 · follow-output

Count the year, month and hour stems and the main hidden stem of each branch. Output must lead the month branch and occupy at least four positions. At least one position must give Wealth. Exclude Resource and peers from the three visible stems and all hidden stems.

Document · systems.bazi.chart

- Match (match) · Local example · 1990-05-29 09:00 · /fourPillars = "庚午 辛巳 甲午 己巳"
  - node scripts/rule-index.mjs minute follow-output later
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/1 七處至少四處屬食傷，實見3處
  - node src/cli.mjs case-rule FPX-001 a bazi follow-output
- Review (review) · [FPX-020 A](https://prcrecluse.github.io/fatepal/compare/#FPX-020) · 2018-08-02 23:02 · /fourPillars = "戊戌 己未 丙寅 庚子" · Failed check /result/checks/2 年、月、時干及所有藏干均無印比
  - node src/cli.mjs case-rule FPX-020 a bazi follow-output

Other times on the same date · 08:59 Outside / 09:00 Match / 12:30 Review · node experiments/pattern-coverage/run.mjs follow-output

## [BaZi · Following the prevailing flow](https://prcrecluse.github.io/fatepal/patterns/#bazi-follow-mixed)

從勢格 · follow-mixed

Count the year, month and hour stems and the main hidden stem of each branch. All seven positions must fall into Output, Wealth or Authority. Each group occurs one to three times. No hidden stem may give Resource or a peer role.

Document · systems.bazi.chart

- Match (match) · Local example · 1990-05-20 19:00 · /fourPillars = "庚午 辛巳 乙酉 丙戌"
  - node scripts/rule-index.mjs minute follow-mixed later
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/0 七處均屬食傷、財或官殺
  - node src/cli.mjs case-rule FPX-001 a bazi follow-mixed
- Review (review) · Local example · 1990-05-20 02:30 · /fourPillars = "庚午 辛巳 乙酉 丁丑" · Failed check /result/checks/2 其餘藏干無印比
  - node scripts/rule-index.mjs minute follow-mixed third

Other times on the same date · 18:59 Outside / 19:00 Match / 02:30 Review · node experiments/pattern-coverage/run.mjs follow-mixed

## [BaZi · Following strength](https://prcrecluse.github.io/fatepal/patterns/#bazi-follow-strength)

從強格 · follow-strength

Count the year, month and hour stems and the main hidden stem of each branch. Resource must lead the month branch and account for at least four positions. All seven must be Resource or peer roles. No hidden stem may give Direct Officer or Seven Killings.

Document · systems.bazi.chart

- Match (match) · Local example · 1983-11-22 00:59 · /fourPillars = "癸亥 癸亥 甲寅 甲子"
  - node scripts/rule-index.mjs minute follow-strength earlier
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/0 月支本氣屬印
  - node src/cli.mjs case-rule FPX-001 a bazi follow-strength
- Review (review) · [FPX-068 A](https://prcrecluse.github.io/fatepal/compare/#FPX-068) · 2024-04-07 01:45 · /fourPillars = "甲辰 戊辰 辛丑 己丑" · Failed check /result/checks/2 七處均屬印比
  - node src/cli.mjs case-rule FPX-068 a bazi follow-strength

Other times on the same date · 00:59 Match / 01:00 Outside / 04:30 Review · node experiments/pattern-coverage/run.mjs follow-strength

## [BaZi · Following the dominant phase](https://prcrecluse.github.io/fatepal/patterns/#bazi-follow-dominant)

從旺格 · follow-dominant

Count the year, month and hour stems and the main hidden stem of each branch. A peer role must lead the month branch and account for at least four positions. All seven must be Resource or peer roles. No hidden stem may give Direct Officer or Seven Killings.

Document · systems.bazi.chart

- Match (match) · Local example · 1990-01-24 10:59 · /fourPillars = "己巳 丁丑 己丑 己巳"
  - node scripts/rule-index.mjs minute follow-dominant earlier
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/0 月支本氣屬比劫
  - node src/cli.mjs case-rule FPX-001 a bazi follow-dominant
- Review (review) · Local example · 1990-01-24 02:30 · /fourPillars = "己巳 丁丑 己丑 乙丑" · Failed check /result/checks/2 七處均屬印比
  - node scripts/rule-index.mjs minute follow-dominant third

Other times on the same date · 10:59 Match / 11:00 Outside / 02:30 Review · node experiments/pattern-coverage/run.mjs follow-dominant

## [BaZi · Dominant Wood](https://prcrecluse.github.io/fatepal/patterns/#bazi-dominant-wood)

曲直格 · dominant-wood

The day stem and the main element of the month branch must both be Wood. Check for 亥卯未 or 寅卯辰 and no controlling stems.

Document · systems.bazi.chart

- Match (match) · Local example · 1988-02-10 06:59 · /fourPillars = "戊辰 甲寅 乙未 己卯"
  - node scripts/rule-index.mjs minute dominant-wood earlier
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/0 日主屬木
  - node src/cli.mjs case-rule FPX-001 a bazi dominant-wood
- Review (review) · [FPX-001 B](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 甲子 甲子" · Failed check /result/checks/1 四支齊見亥卯未或寅卯辰
  - node src/cli.mjs case-rule FPX-001 b bazi dominant-wood

Other times on the same date · 06:59 Match / 07:00 Outside / 00:30 Review · node experiments/pattern-coverage/run.mjs dominant-wood

## [BaZi · Dominant Fire](https://prcrecluse.github.io/fatepal/patterns/#bazi-dominant-fire)

炎上格 · dominant-fire

The day stem and the main element of the month branch must both be Fire. Check for 寅午戌 or 巳午未 and no controlling stems.

Document · systems.bazi.chart

- Match (match) · Local example · 1979-05-19 11:00 · /fourPillars = "己未 己巳 丙戌 甲午"
  - node scripts/rule-index.mjs minute dominant-fire later
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/0 日主屬火
  - node src/cli.mjs case-rule FPX-001 a bazi dominant-fire
- Review (review) · [FPX-030 A](https://prcrecluse.github.io/fatepal/compare/#FPX-030) · 2004-06-07 11:04 · /fourPillars = "甲申 庚午 丁巳 丙午" · Failed check /result/checks/1 四支齊見寅午戌或巳午未
  - node src/cli.mjs case-rule FPX-030 a bazi dominant-fire

Other times on the same date · 10:59 Outside / 11:00 Match / 00:30 Review · node experiments/pattern-coverage/run.mjs dominant-fire

## [BaZi · Dominant Earth](https://prcrecluse.github.io/fatepal/patterns/#bazi-dominant-earth)

稼穡格 · dominant-earth

The day stem and the main element of the month branch must both be Earth. Check for 辰戌丑未 and no controlling stems.

Document · systems.bazi.chart

- Match (match) · Local example · 1980-01-26 07:00 · /fourPillars = "己未 丁丑 戊戌 丙辰"
  - node scripts/rule-index.mjs minute dominant-earth later
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/0 日主屬土
  - node src/cli.mjs case-rule FPX-001 a bazi dominant-earth
- Review (review) · [FPX-013 A](https://prcrecluse.github.io/fatepal/compare/#FPX-013) · 2011-01-14 23:31 · /fourPillars = "庚寅 己丑 己巳 丙子" · Failed check /result/checks/1 四支齊見辰戌丑未
  - node src/cli.mjs case-rule FPX-013 a bazi dominant-earth

Other times on the same date · 06:59 Outside / 07:00 Match / 00:30 Review · node experiments/pattern-coverage/run.mjs dominant-earth

## [BaZi · Dominant Metal](https://prcrecluse.github.io/fatepal/patterns/#bazi-dominant-metal)

從革格 · dominant-metal

The day stem and the main element of the month branch must both be Metal. Check for 巳酉丑 or 申酉戌 and no controlling stems.

Document · systems.bazi.chart

- Match (match) · Local example · 1988-08-23 18:59 · /fourPillars = "戊辰 庚申 庚戌 乙酉"
  - node scripts/rule-index.mjs minute dominant-metal earlier
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/0 日主屬金
  - node src/cli.mjs case-rule FPX-001 a bazi dominant-metal
- Review (review) · [FPX-022 A](https://prcrecluse.github.io/fatepal/compare/#FPX-022) · 2020-10-04 23:28 · /fourPillars = "庚子 乙酉 庚辰 戊子" · Failed check /result/checks/1 四支齊見巳酉丑或申酉戌
  - node src/cli.mjs case-rule FPX-022 a bazi dominant-metal

Other times on the same date · 18:59 Match / 19:00 Outside / 04:30 Review · node experiments/pattern-coverage/run.mjs dominant-metal

## [BaZi · Dominant Water](https://prcrecluse.github.io/fatepal/patterns/#bazi-dominant-water)

潤下格 · dominant-water

The day stem and the main element of the month branch must both be Water. Check for 申子辰 or 亥子丑 and no controlling stems.

Document · systems.bazi.chart

- Match (match) · Local example · 1976-12-17 15:00 · /fourPillars = "丙辰 庚子 癸卯 庚申"
  - node scripts/rule-index.mjs minute dominant-water later
- Outside (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · Failed check /result/checks/1 四支齊見申子辰或亥子丑
  - node src/cli.mjs case-rule FPX-001 a bazi dominant-water
- Review (review) · [FPX-011 B](https://prcrecluse.github.io/fatepal/compare/#FPX-011) · 2009-11-12 23:05 · /fourPillars = "己丑 乙亥 壬戌 庚子" · Failed check /result/checks/3 其餘三干無土剋身
  - node src/cli.mjs case-rule FPX-011 b bazi dominant-water

Other times on the same date · 14:59 Outside / 15:00 Match / 00:30 Review · node experiments/pattern-coverage/run.mjs dominant-water

## [Zi Wei Dou Shu · Wealth and Shelter flanking the Seal](https://prcrecluse.github.io/fatepal/patterns/#ziwei-wealth-shade-seal)

財蔭夾印 · wealth-shade-seal

Wu Qu and Tian Liang must flank Tian Xiang in Life or Property.

With Tian Liang on one side of Tian Xiang, Wu Qu never reaches the required other side in the 12 tested placements.

Document · openfate-ziwei-natal/1

- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/9/majorStars/0/name = "天相" · Failed check /result/checks/children/0/children/0 命 會齊 天相
  - node src/cli.mjs case-rule FPX-001 a ziwei wealth-shade-seal

## [Zi Wei Dou Shu · Sun and Moon flanking Wealth](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lights-flank-wealth)

日月夾財 · lights-flank-wealth

Tai Yang and Tai Yin must flank Wu Qu in Life or Wealth.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-044 A](https://prcrecluse.github.io/fatepal/compare/#FPX-044) · 2018-08-02 15:32 · /palaces/5/majorStars/0/name = "武曲"
  - node src/cli.mjs case-rule FPX-044 a ziwei lights-flank-wealth
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/name = "武曲" · Failed check /result/checks/children/0/children/0 命 會齊 武曲
  - node src/cli.mjs case-rule FPX-001 a ziwei lights-flank-wealth

## [Zi Wei Dou Shu · Wealth and Lu flanking the Horse](https://prcrecluse.github.io/fatepal/patterns/#ziwei-wealth-lu-horse)

財祿夾馬 · wealth-lu-horse

With Tian Ma in Life, Wu Qu and Lu Cun must occupy its two neighbors.

Document · openfate-ziwei-natal/1

- Match (matched) · Local example · 1987-05-11 00:59 · /palaces/3/minorStars/0/name = "天馬"
  - node scripts/rule-index.mjs minute wealth-lu-horse earlier
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/name = "武曲" · Failed check /result/checks/children/1 命 分夾兩鄰 武曲 祿存
  - node src/cli.mjs case-rule FPX-001 a ziwei wealth-lu-horse

Other times on the same date · 00:59 Match / 01:00 Failed · node experiments/pattern-coverage/run.mjs wealth-lu-horse

## [Zi Wei Dou Shu · Shelter and Seal supporting Body](https://prcrecluse.github.io/fatepal/patterns/#ziwei-shade-seal-body)

蔭印拱身 · shade-seal-body

Body must fall in Property. Tian Liang and Tian Xiang must both be in its two trines or opposite. The Body palace must have none of the five void stars (地空, 地劫, 天空, 截空, 旬空).

Body falls an even number of steps from Life. Property is three steps away.

Document · openfate-ziwei-natal/1

- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/name = "命宮" · Failed check /result/checks/children/0 身 同一宮 田宅
  - node src/cli.mjs case-rule FPX-001 a ziwei shade-seal-body

## [Zi Wei Dou Shu · Sun and Moon at Home](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lights-at-home)

日月照璧 · 日月照壁 · lights-at-home

Find both Tai Yang and Tai Yin in Property.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-016 B](https://prcrecluse.github.io/fatepal/compare/#FPX-016) · 2014-04-17 23:10 · /palaces/5/majorStars/0/name = "太陽"
  - node src/cli.mjs case-rule FPX-016 b ziwei lights-at-home
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/name = "太陽" · Failed check /result/checks/children/0 田宅 會齊 太陽
  - node src/cli.mjs case-rule FPX-001 a ziwei lights-at-home

## [Zi Wei Dou Shu · Sun at Wu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-sun-at-noon)

金燦光輝 · sun-at-noon

At Wu (午), Tai Yang must be the only major star in Life.

Document · openfate-ziwei-natal/1

- Match (matched) · Local example · 1984-06-15 00:59 · /palaces/4/majorStars/0/name = "太陽"
  - node scripts/rule-index.mjs minute sun-at-noon earlier
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/branch = "寅" · Failed check /result/checks/children/0 命 地支 午
  - node src/cli.mjs case-rule FPX-001 a ziwei sun-at-noon

Other times on the same date · 00:59 Match / 01:00 Failed · node experiments/pattern-coverage/run.mjs sun-at-noon

## [Zi Wei Dou Shu · Sun and Moon flanking Life](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lights-flank-life)

日月夾命 · lights-flank-life

Tai Yang and Tai Yin flank Life. Life must hold at least one supporting star or Lu Cun, and none of 地空, 地劫, 天空, 截空 or 旬空.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-013 B](https://prcrecluse.github.io/fatepal/compare/#FPX-013) · 2011-01-14 23:31 · /palaces/10/majorStars/0/name = "太陽"
  - node src/cli.mjs case-rule FPX-013 b ziwei lights-flank-life
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/name = "太陽" · Failed check /result/checks/children/0 命 分夾兩鄰 太陽 太陰
  - node src/cli.mjs case-rule FPX-001 a ziwei lights-flank-life

## [Zi Wei Dou Shu · Sun at Mao](https://prcrecluse.github.io/fatepal/patterns/#ziwei-sun-at-mao)

日出扶桑 · 日照雷門 · 日照雷门 · sun-at-mao

Tai Yang must be at Mao (卯) in either Life or Career.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-033 A](https://prcrecluse.github.io/fatepal/compare/#FPX-033) · 2007-09-10 17:04 · /palaces/1/majorStars/0/name = "太陽"
  - node src/cli.mjs case-rule FPX-033 a ziwei sun-at-mao
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/name = "太陽" · Failed check /result/checks/children/0 太陽 地支 卯
  - node src/cli.mjs case-rule FPX-001 a ziwei sun-at-mao

## [Zi Wei Dou Shu · Moon at Hai](https://prcrecluse.github.io/fatepal/patterns/#ziwei-moon-at-hai)

月落亥宮 · 月朗天門 · 月朗天门 · moon-at-hai

Life must be at Hai (亥) and contain Tai Yin. Hai refers to the palace branch.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-033 A](https://prcrecluse.github.io/fatepal/compare/#FPX-033) · 2007-09-10 17:04 · /palaces/9/majorStars/0/name = "太陰"
  - node src/cli.mjs case-rule FPX-033 a ziwei moon-at-hai
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/branch = "寅" · Failed check /result/checks/children/0 命 地支 亥
  - node src/cli.mjs case-rule FPX-001 a ziwei moon-at-hai

## [Zi Wei Dou Shu · Moon at Zi in Home](https://prcrecluse.github.io/fatepal/patterns/#ziwei-moon-at-zi-property)

月生滄海 · moon-at-zi-property

Property must be at Zi (子) and contain Tai Yin. Tai Yin at Zi in Life does not pass this check.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-021 B](https://prcrecluse.github.io/fatepal/compare/#FPX-021) · 2019-09-03 23:15 · /palaces/10/majorStars/1/name = "太陰"
  - node src/cli.mjs case-rule FPX-021 b ziwei moon-at-zi-property
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/branch = "巳" · Failed check /result/checks/children/0 田宅 地支 子
  - node src/cli.mjs case-rule FPX-001 a ziwei moon-at-zi-property

## [Zi Wei Dou Shu · Assistants supporting Zi Wei](https://prcrecluse.github.io/fatepal/patterns/#ziwei-assistants-emperor)

輔弼拱主 · assistants-emperor

Zi Wei occupies Life. Zuo Fu and You Bi flank Life or occupy its two trines.

Document · openfate-ziwei-natal/1

- Match (matched) · Local example · 1984-03-03 04:59 · /palaces/11/majorStars/0/name = "紫微"
  - node scripts/rule-index.mjs minute assistants-emperor earlier
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/majorStars/0/name = "紫微" · Failed check /result/checks/children/0 命 會齊 紫微
  - node src/cli.mjs case-rule FPX-001 a ziwei assistants-emperor

Other times on the same date · 04:59 Match / 05:00 Failed · node experiments/pattern-coverage/run.mjs assistants-emperor

## [Zi Wei Dou Shu · Gathering of the court](https://prcrecluse.github.io/fatepal/patterns/#ziwei-court-assembly)

君臣慶會 · court-assembly

Zi Wei, Zuo Fu and You Bi must all occupy Life. Flanking Life does not satisfy this check.

Document · openfate-ziwei-natal/1

- Match (matched) · Local example · 1984-05-06 20:59 · /palaces/5/majorStars/0/name = "紫微"
  - node scripts/rule-index.mjs minute court-assembly earlier
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/majorStars/0/name = "紫微" · Failed check /result/checks/children/0 命 會齊 紫微
  - node src/cli.mjs case-rule FPX-001 a ziwei court-assembly

Other times on the same date · 20:59 Match / 21:00 Failed · node experiments/pattern-coverage/run.mjs court-assembly

## [Zi Wei Dou Shu · Wealth and Seal flanking Lu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-wealth-seal-lu)

財印夾祿 · wealth-seal-lu

Lu Cun must be in Life or Wealth, with Tian Liang and Tian Xiang in the two adjacent palaces, one on each side.

Tian Xiang and Tian Liang are neighbors. Two stars flanking Lu Cun would sit two steps apart.

Document · openfate-ziwei-natal/1

- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/minorStars/0/name = "祿存" · Failed check /result/checks/children/1 祿存 分夾兩鄰 天梁 天相
  - node src/cli.mjs case-rule FPX-001 a ziwei wealth-seal-lu

## [Zi Wei Dou Shu · Lu, Horse and Seal](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lu-horse-seal)

祿馬佩印 · lu-horse-seal

Tian Ma and Tian Xiang share a palace. Lu Cun occupies the next branch.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-045 A](https://prcrecluse.github.io/fatepal/compare/#FPX-045) · 2019-09-03 17:32 · /palaces/3/minorStars/0/name = "天馬"
  - node src/cli.mjs case-rule FPX-045 a ziwei lu-horse-seal
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/minorStars/1/name = "天馬" · Failed check /result/checks/children/0 天馬 會齊 天相
  - node src/cli.mjs case-rule FPX-001 a ziwei lu-horse-seal

## [Zi Wei Dou Shu · Noble stars in opposition](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-opposite)

坐貴向貴 · 天乙拱命 · nobles-opposite

Tian Kui and Tian Yue occupy Life and its opposite, in either order.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-013 A](https://prcrecluse.github.io/fatepal/compare/#FPX-013) · 2011-01-14 23:31 · /palaces/11/minorStars/0/name = "天魁"
  - node src/cli.mjs case-rule FPX-013 a ziwei nobles-opposite
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/minorStars/0/name = "天魁" · Failed check /result/checks/children/0/children/0 命 會齊 天魁
  - node src/cli.mjs case-rule FPX-001 a ziwei nobles-opposite

## [Zi Wei Dou Shu · Horse and Blade](https://prcrecluse.github.io/fatepal/patterns/#ziwei-horse-and-blade)

馬頭帶劍 · horse-and-blade

Tian Ma and Qing Yang must both be in Life. The separate Arrow at Wu rule checks Qing Yang at 午 without requiring Tian Ma.

The placement helper kept Tian Ma and Qing Yang apart for all 60 year stem and branch pairs.

Document · openfate-ziwei-natal/1

- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/1/minorStars/0/name = "擎羊" · Failed check /result/checks/children/1 命 會齊 擎羊
  - node src/cli.mjs case-rule FPX-001 a ziwei horse-and-blade

## [Zi Wei Dou Shu · Qi Sha in Life at Yin, Shen, Zi or Wu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-seven-kill-north)

七殺朝斗 · Qi Sha facing north · seven-kill-north

Qi Sha must occupy Life at Yin, Shen, Zi or Wu. In FPX-018 A, Life is at Wu (午). No compass direction enters the test.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-018 A](https://prcrecluse.github.io/fatepal/compare/#FPX-018) · 2016-06-19 23:36 · /palaces/4/majorStars/0/name = "七殺"
  - node src/cli.mjs case-rule FPX-018 a ziwei seven-kill-north
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/1/name = "七殺" · Failed check /result/checks/children/0 命 會齊 七殺
  - node src/cli.mjs case-rule FPX-001 a ziwei seven-kill-north

## [Zi Wei Dou Shu · Both lights bright](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lights-both-bright)

日月並明 · lights-both-bright

Tai Yang must be at 巳 and Tai Yin at 酉, with Life at either branch. The rule tests these positions directly.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-006 B](https://prcrecluse.github.io/fatepal/compare/#FPX-006) · 2004-06-07 23:00 · /palaces/3/majorStars/0/name = "太陽"
  - node src/cli.mjs case-rule FPX-006 b ziwei lights-both-bright
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/name = "太陽" · Failed check /result/checks/children/0 太陽 地支 巳
  - node src/cli.mjs case-rule FPX-001 a ziwei lights-both-bright

## [Zi Wei Dou Shu · Pearl at sea](https://prcrecluse.github.io/fatepal/patterns/#ziwei-pearl-at-sea)

明珠出海 · pearl-at-sea

Life at Wei (未) has no major star. Tai Yang must be at 卯 and Tai Yin at 亥. Minor stars may still occupy Life.

Document · openfate-ziwei-natal/1

- Match (matched) · Local example · 1984-06-29 00:59 · /palaces/5/majorStars = []
  - node scripts/rule-index.mjs minute pearl-at-sea earlier
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/branch = "寅" · Failed check /result/checks/children/0 命 地支 未
  - node src/cli.mjs case-rule FPX-001 a ziwei pearl-at-sea

Other times on the same date · 00:59 Match / 01:00 Failed · node experiments/pattern-coverage/run.mjs pearl-at-sea

## [Zi Wei Dou Shu · Sun and Moon together](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lights-together)

日月同臨 · 日月同宮 · 日月同宫 · lights-together

Both Tai Yang and Tai Yin must be in Life.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-042 B](https://prcrecluse.github.io/fatepal/compare/#FPX-042) · 2016-06-19 11:32 · /palaces/11/majorStars/0/name = "太陽"
  - node src/cli.mjs case-rule FPX-042 b ziwei lights-together
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/name = "太陽" · Failed check /result/checks/children/0 命 會齊 太陽
  - node src/cli.mjs case-rule FPX-001 a ziwei lights-together

## [Zi Wei Dou Shu · Punishment and Prison](https://prcrecluse.github.io/fatepal/patterns/#ziwei-punishment-prison)

刑囚夾印 · punishment-prison

Lian Zhen and Tian Xing must be together in Life or together in Body. The rule does not test two flanking palaces.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-043 A](https://prcrecluse.github.io/fatepal/compare/#FPX-043) · 2017-07-20 13:32 · /palaces/0/auxiliaryStars/4/name = "天刑"
  - node src/cli.mjs case-rule FPX-043 a ziwei punishment-prison
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/auxiliaryStars/3/name = "天刑" · Failed check /result/checks/children/0/children/0 命 會齊 天刑
  - node src/cli.mjs case-rule FPX-001 a ziwei punishment-prison

## [Zi Wei Dou Shu · Three transformations](https://prcrecluse.github.io/fatepal/patterns/#ziwei-three-transformations)

科權祿拱 · 三奇嘉會 · 三奇嘉会 · 三奇加會 · 三奇加会 · three-transformations

Find all three birth-year markers Ke, Quan and Lu in Life, its trines or its opposite.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-033 B](https://prcrecluse.github.io/fatepal/compare/#FPX-033) · 2007-09-10 17:04 · /palaces/7/majorStars/0/transformation = "科"
  - node src/cli.mjs case-rule FPX-033 b ziwei three-transformations
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/transformation = "科" · Failed check /result/checks/children/0 命:四正 會齊 化科
  - node src/cli.mjs case-rule FPX-001 a ziwei three-transformations

## [Zi Wei Dou Shu · Fire meeting Tan Lang](https://prcrecluse.github.io/fatepal/patterns/#ziwei-fire-greedy)

貪火相逢 · 火貪廟旺 · 火贪庙旺 · fire-greedy

Tan Lang and Huo Xing must both be in Life and each must be rated 廟 or 旺. The separate Fire and Tan Lang together rule omits this brightness test.

Document · openfate-ziwei-natal/1

- Match (matched) · Local example · 1984-10-01 08:59 · /palaces/4/majorStars/0/brightness = "旺"
  - node scripts/rule-index.mjs minute fire-greedy earlier
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/majorStars/1/name = "貪狼" · Failed check /result/checks/children/0 命 會齊 貪狼
  - node src/cli.mjs case-rule FPX-001 a ziwei fire-greedy

Other times on the same date · 08:59 Match / 09:00 Failed · node experiments/pattern-coverage/run.mjs fire-greedy

## [Zi Wei Dou Shu · Wu Qu at Mao](https://prcrecluse.github.io/fatepal/patterns/#ziwei-martial-at-mao)

武曲守垣 · 將星得地 · 将星得地 · martial-at-mao

Wu Qu occupies Life at Mao (卯). A different branch produces a miss even if Wu Qu remains in Life.

Document · openfate-ziwei-natal/1

- Match (matched) · Local example · 1984-03-10 00:59 · /palaces/1/majorStars/0/name = "武曲"
  - node scripts/rule-index.mjs minute martial-at-mao earlier
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/name = "武曲" · Failed check /result/checks/children/0 命 會齊 武曲
  - node src/cli.mjs case-rule FPX-001 a ziwei martial-at-mao

Other times on the same date · 00:59 Match / 01:00 Failed · node experiments/pattern-coverage/run.mjs martial-at-mao

## [Zi Wei Dou Shu · Tian Fu and Tian Xiang](https://prcrecluse.github.io/fatepal/patterns/#ziwei-treasury-minister)

府相朝垣 · treasury-minister

Tian Fu and Tian Xiang occupy Wealth and Career, in either order.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-005 A](https://prcrecluse.github.io/fatepal/compare/#FPX-005) · 2003-05-06 23:47 · /palaces/7/majorStars/0/name = "天府"
  - node src/cli.mjs case-rule FPX-005 a ziwei treasury-minister
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/5/majorStars/0/name = "天府" · Failed check /result/checks/children/0/children/0 財帛 會齊 天府
  - node src/cli.mjs case-rule FPX-001 a ziwei treasury-minister

## [Zi Wei Dou Shu · Zi Wei and Tian Fu in attendance](https://prcrecluse.github.io/fatepal/patterns/#ziwei-emperor-treasury-court)

紫府朝垣 · emperor-treasury-court

Zi Wei and Tian Fu must each be in Wealth, Career or Travel. Life itself is outside this test.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-002 A](https://prcrecluse.github.io/fatepal/compare/#FPX-002) · 2000-02-29 23:08 · /palaces/4/majorStars/0/name = "紫微"
  - node src/cli.mjs case-rule FPX-002 a ziwei emperor-treasury-court
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/majorStars/0/name = "紫微" · Failed check /result/checks/children/0 命:外會 會齊 紫微
  - node src/cli.mjs case-rule FPX-001 a ziwei emperor-treasury-court

## [Zi Wei Dou Shu · Hidden literary stars](https://prcrecluse.github.io/fatepal/patterns/#ziwei-hidden-literary)

文星暗拱 · 昌曲夾命 · 昌曲夹命 · hidden-literary

Wen Chang and Wen Qu occupy the two palaces next to Life.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-045 B](https://prcrecluse.github.io/fatepal/compare/#FPX-045) · 2019-09-03 17:32 · /palaces/0/minorStars/0/name = "文昌"
  - node src/cli.mjs case-rule FPX-045 b ziwei hidden-literary
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/8/minorStars/1/name = "文昌" · Failed check /result/checks 命 分夾兩鄰 文昌 文曲
  - node src/cli.mjs case-rule FPX-001 a ziwei hidden-literary

## [Zi Wei Dou Shu · Quan and Lu in Life](https://prcrecluse.github.io/fatepal/patterns/#ziwei-power-lu-in-life)

權祿生逢 · power-lu-in-life

The birth-year Quan and Lu stars share Life and both are rated 廟 or 旺.

Document · openfate-ziwei-natal/1

- Match (matched) · Local example · 1987-12-24 00:59 · /palaces/10/majorStars/0/transformation = "權"
  - node scripts/rule-index.mjs minute power-lu-in-life earlier
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/1/transformation = "權" · Failed check /result/checks/children/0 命 會齊 化權
  - node src/cli.mjs case-rule FPX-001 a ziwei power-lu-in-life

Other times on the same date · 00:59 Match / 01:00 Failed · node experiments/pattern-coverage/run.mjs power-lu-in-life

## [Zi Wei Dou Shu · Blade in a strong position](https://prcrecluse.github.io/fatepal/patterns/#ziwei-blade-temple)

羊刃入廟 · blade-temple

Life must contain Qing Yang at 辰, 戌, 丑 or 未. Life, its trines and its opposite must include a supporting star or Lu Cun.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-019 A](https://prcrecluse.github.io/fatepal/compare/#FPX-019) · 2017-07-20 23:49 · /palaces/5/minorStars/0/name = "擎羊"
  - node src/cli.mjs case-rule FPX-019 a ziwei blade-temple
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/branch = "寅" · Failed check /result/checks/children/0 命 地支 辰戌丑未
  - node src/cli.mjs case-rule FPX-001 a ziwei blade-temple

## [Zi Wei Dou Shu · Ju Men and Tian Ji at Mao](https://prcrecluse.github.io/fatepal/patterns/#ziwei-gate-machine-mao)

巨機居卯 · gate-machine-mao

Ju Men and Tian Ji must both be in Life at Mao (卯).

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-015 B](https://prcrecluse.github.io/fatepal/compare/#FPX-015) · 2013-03-16 23:57 · /palaces/1/majorStars/1/name = "巨門"
  - node src/cli.mjs case-rule FPX-015 b ziwei gate-machine-mao
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/8/majorStars/0/name = "巨門" · Failed check /result/checks/children/0 命 會齊 巨門
  - node src/cli.mjs case-rule FPX-001 a ziwei gate-machine-mao

## [Zi Wei Dou Shu · Visible and hidden Lu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-visible-hidden-lu)

明祿暗祿 · visible-hidden-lu

Lu Cun and the birth-year Lu star divide between Life and its paired branch (六合).

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-014 A](https://prcrecluse.github.io/fatepal/compare/#FPX-014) · 2012-02-15 23:44 · /palaces/0/majorStars/1/transformation = "祿"
  - node src/cli.mjs case-rule FPX-014 a ziwei visible-hidden-lu
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/0/transformation = "祿" · Failed check /result/checks/children/0/children/1 命:六合 會齊 化祿
  - node src/cli.mjs case-rule FPX-001 a ziwei visible-hidden-lu

## [Zi Wei Dou Shu · Visible Ke and hidden Lu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-visible-ke-hidden-lu)

科明暗祿 · visible-ke-hidden-lu

The birth-year Ke star occupies Life. The palace paired with Life by branch (六合) must hold Lu Cun or the birth-year Lu star.

Document · openfate-ziwei-natal/1

- Match (matched) · Local example · 1984-11-04 00:59 · /palaces/9/majorStars/0/transformation = "科"
  - node scripts/rule-index.mjs minute visible-ke-hidden-lu earlier
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/transformation = "科" · Failed check /result/checks/children/0 命 會齊 化科
  - node src/cli.mjs case-rule FPX-001 a ziwei visible-ke-hidden-lu

Other times on the same date · 00:59 Match / 01:00 Failed · node experiments/pattern-coverage/run.mjs visible-ke-hidden-lu

## [Zi Wei Dou Shu · The lights and Zi Wei](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lights-emperor)

金輿扶駕 · lights-emperor

Zi Wei must occupy Life. Tai Yang and Tai Yin must be in the two neighboring palaces, one on each side.

Tai Yang sits three palaces from Zi Wei. This test requires a neighbor.

Document · openfate-ziwei-natal/1

- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/majorStars/0/name = "紫微" · Failed check /result/checks/children/0 命 會齊 紫微
  - node src/cli.mjs case-rule FPX-001 a ziwei lights-emperor

## [Zi Wei Dou Shu · Lian Zhen and Void](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lianzhen-void)

生不逢時 · lianzhen-void

Lian Zhen shares Life with a listed void star.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-021 B](https://prcrecluse.github.io/fatepal/compare/#FPX-021) · 2019-09-03 23:15 · /palaces/7/majorStars/0/name = "廉貞"
  - node src/cli.mjs case-rule FPX-021 b ziwei lianzhen-void
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/0/name = "廉貞" · Failed check /result/checks/children/0 命 會齊 廉貞
  - node src/cli.mjs case-rule FPX-001 a ziwei lianzhen-void

## [Zi Wei Dou Shu · Lu with two challenging stars](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lu-two-malefics)

祿逢兩殺 · lu-two-malefics

Life must hold Lu Cun and a listed void star. At least two of the six challenging stars must appear across Life, its trines and its opposite. Di Kong or Di Jie in Life can count toward both conditions.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/minorStars/0/name = "祿存"
  - node src/cli.mjs case-rule FPX-001 a ziwei lu-two-malefics
- Failed (miss) · [FPX-002 A](https://prcrecluse.github.io/fatepal/compare/#FPX-002) · 2000-02-29 23:08 · /palaces/6/minorStars/0/name = "祿存" · Failed check /result/checks/children/0 命 會齊 祿存
  - node src/cli.mjs case-rule FPX-002 a ziwei lu-two-malefics

## [Zi Wei Dou Shu · Horse and Void](https://prcrecluse.github.io/fatepal/patterns/#ziwei-horse-void)

馬落空亡 · horse-void

Locate a listed void star in the same palace as Tian Ma.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/minorStars/1/name = "天馬"
  - node src/cli.mjs case-rule FPX-001 a ziwei horse-void
- Failed (miss) · [FPX-002 A](https://prcrecluse.github.io/fatepal/compare/#FPX-002) · 2000-02-29 23:08 · /palaces/0/minorStars/0/name = "天馬" · Failed check /result/checks 天馬 至少一顆 地空 地劫 天空 截空 旬空
  - node src/cli.mjs case-rule FPX-002 a ziwei horse-void

## [Zi Wei Dou Shu · Obscured Sun and Moon](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lights-obscured)

日月藏輝 · lights-obscured

The natal chart must rate both Tai Yang and Tai Yin as 陷. Ju Men must be in Life, its trines or its opposite.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-004 A](https://prcrecluse.github.io/fatepal/compare/#FPX-004) · 2020-02-29 23:34 · /palaces/7/majorStars/0/brightness = "陷"
  - node src/cli.mjs case-rule FPX-004 a ziwei lights-obscured
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/brightness = "旺" · Failed check /result/checks/children/0 太陽 亮度 陷
  - node src/cli.mjs case-rule FPX-001 a ziwei lights-obscured

## [Zi Wei Dou Shu · Wealth and Prison](https://prcrecluse.github.io/fatepal/patterns/#ziwei-wealth-prison)

財與囚仇 · wealth-prison

Wu Qu and Lian Zhen must share Life or share Body.

Wu Qu and Lian Zhen sit four steps apart. The rule requires one palace.

Document · openfate-ziwei-natal/1

- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/name = "武曲" · Failed check /result/checks/children/0/children/0 命 會齊 武曲
  - node src/cli.mjs case-rule FPX-001 a ziwei wealth-prison

## [Zi Wei Dou Shu · Po Jun in a weak position](https://prcrecluse.github.io/fatepal/patterns/#ziwei-broken-army-fallen)

一生孤貧 · broken-army-fallen

Po Jun must occupy Life with brightness 陷. The result cannot establish a person’s financial or social circumstances.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-021 B](https://prcrecluse.github.io/fatepal/compare/#FPX-021) · 2019-09-03 23:15 · /palaces/7/majorStars/1/brightness = "陷"
  - node src/cli.mjs case-rule FPX-021 b ziwei broken-army-fallen
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/1/name = "破軍" · Failed check /result/checks/children/0 命 會齊 破軍
  - node src/cli.mjs case-rule FPX-001 a ziwei broken-army-fallen

## [Zi Wei Dou Shu · Four challenging stars](https://prcrecluse.github.io/fatepal/patterns/#ziwei-four-malefics)

君子在野 · four-malefics

Use Life or Body as the starting palace. It must have a major star rated 陷. That palace, its two trines and its opposite together must contain Qing Yang, Tuo Luo, Huo Xing and Ling Xing.

Document · openfate-ziwei-natal/1

- Match (matched) · Local example · 1984-06-12 02:59 · /palaces/1/minorStars/1/name = "擎羊"
  - node scripts/rule-index.mjs minute four-malefics earlier
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/1/minorStars/0/name = "擎羊" · Failed check /result/checks/children/0/children/0 命:四正 會齊 擎羊 陀羅 火星 鈴星
  - node src/cli.mjs case-rule FPX-001 a ziwei four-malefics

Other times on the same date · 02:59 Match / 03:00 Failed · node experiments/pattern-coverage/run.mjs four-malefics

## [Zi Wei Dou Shu · Two Lu and Void](https://prcrecluse.github.io/fatepal/patterns/#ziwei-two-lu-void)

兩重華蓋 · two-lu-void

Life must hold Lu Cun, the birth-year Lu star and at least one of Di Kong or Di Jie. The historical name does not add a Hua Gai test.

Document · openfate-ziwei-natal/1

- Match (matched) · Local example · 1984-05-07 06:59 · /palaces/0/majorStars/0/transformation = "祿"
  - node scripts/rule-index.mjs minute two-lu-void earlier
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/0/transformation = "祿" · Failed check /result/checks/children/1 命 會齊 化祿
  - node src/cli.mjs case-rule FPX-001 a ziwei two-lu-void

Other times on the same date · 06:59 Match / 07:00 Failed · node experiments/pattern-coverage/run.mjs two-lu-void

## [Zi Wei Dou Shu · Wind and cloud](https://prcrecluse.github.io/fatepal/patterns/#ziwei-wind-cloud)

風雲際會 · wind-cloud

Life and Body must both be weak. A decade and a year within it must each include Tian Ma and either Lu Cun or the birth-year Lu star across the relevant palace, its trines and opposite. A weak palace has no major star, or it has a major star rated 陷 and none rated 廟 or 旺.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/decadeAges = [6,15]
  - node src/cli.mjs case-rule FPX-001 a ziwei wind-cloud
- Failed (miss) · [FPX-001 B](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/decadeAges = [6,15] · Failed check /result/checks 命、身底盤偏弱，大限與其中某一流年的命宮四正都能會到本命祿馬。
  - node src/cli.mjs case-rule FPX-001 b ziwei wind-cloud

## [Zi Wei Dou Shu · Brocade](https://prcrecluse.github.io/fatepal/patterns/#ziwei-brocade)

錦上添花 · brocade

A strong decade palace must itself hold at least one of Qing Yang, Tuo Luo, Huo Xing, Ling Xing, Di Kong or Di Jie. A strong palace has a major star rated 廟 or 旺 and a supporting star in the palace, its trines or opposite.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/decadeAges = [16,25]
  - node src/cli.mjs case-rule FPX-001 a ziwei brocade
- Failed (miss) · [FPX-011 A](https://prcrecluse.github.io/fatepal/compare/#FPX-011) · 2009-11-12 23:05 · /palaces/8/decadeAges = [6,15] · Failed check /result/checks 同一大限見煞星守本位，也有廟旺主星與吉曜照會。
  - node src/cli.mjs case-rule FPX-011 a ziwei brocade

## [Zi Wei Dou Shu · The weary horse](https://prcrecluse.github.io/fatepal/patterns/#ziwei-horse-weary)

祿衰馬困 · horse-weary

Check Qi Sha in the decade, trines or opposite, plus void stars at both Lu Cun and Tian Ma.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/decadeAges = [16,25]
  - node src/cli.mjs case-rule FPX-001 a ziwei horse-weary
- Failed (miss) · [FPX-002 A](https://prcrecluse.github.io/fatepal/compare/#FPX-002) · 2000-02-29 23:08 · /palaces/0/decadeAges = [5,14] · Failed check /result/checks 大限四正見七殺，本命祿存、天馬所在的宮位各見空曜。
  - node src/cli.mjs case-rule FPX-002 a ziwei horse-weary

## [Zi Wei Dou Shu · Homecoming](https://prcrecluse.github.io/fatepal/patterns/#ziwei-return-in-glory)

衣錦還鄉 · return-in-glory

A decade in 辰, 戌, 丑 or 未 must end after nominal age 40. A match also requires a reported setback in youth. The public examples supply no such observation.

An eligible decade does not establish whether a setback occurred in youth. The examples contain no such observation.

Document · openfate-ziwei-natal/1

- Needs observations (needs-input) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/8/decadeAges = [46,55]
  - node src/cli.mjs case-rule FPX-001 a ziwei return-in-glory

## [Zi Wei Dou Shu · Successive periods](https://prcrecluse.github.io/fatepal/patterns/#ziwei-successive-limits)

步數無依 · successive-limits

The palaces of two consecutive decades must both be weak. A weak palace has no major star, or it has a major star rated 陷 and none rated 廟 or 旺.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-002 B](https://prcrecluse.github.io/fatepal/compare/#FPX-002) · 2000-02-29 23:08 · /palaces/0/decadeAges = [5,14]
  - node src/cli.mjs case-rule FPX-002 b ziwei successive-limits
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/decadeAges = [6,15] · Failed check /result/checks 本版把「接限」讀作連續兩個大限均落弱宮，列出相鄰的兩段虛歲。
  - node src/cli.mjs case-rule FPX-001 a ziwei successive-limits

## [Zi Wei Dou Shu · Stars on water](https://prcrecluse.github.io/fatepal/patterns/#ziwei-water-stars)

水上駕星 · water-stars

Look for alternating favorable and difficult reports at three consecutive nominal ages. Without a complete three-year sequence, the rule needs more observations.

No assessments at three consecutive nominal ages were supplied. This rule cites no natal field.

Document · openfate-ziwei-natal/1

- Needs observations (needs-input) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · No field cited for this result.
  - node src/cli.mjs case-rule FPX-001 a ziwei water-stars

## [Zi Wei Dou Shu · Mixed periods](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits)

吉凶相伴 · mixed-limits

Life must contain a major star. Two consecutive decades must move from a strong palace to a weak one. A strong palace has a major star rated 廟 or 旺 and a supporting star in the palace, its trines or opposite. A weak palace has no major star, or it has a major star rated 陷 and none rated 廟 or 旺.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-001 B](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/decadeAges = [6,15]
  - node src/cli.mjs case-rule FPX-001 b ziwei mixed-limits
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/decadeAges = [6,15] · Failed check /result/checks 本版檢查命有主星且連續兩個大限由強宮走入弱宮，列出涉及的宮位。
  - node src/cli.mjs case-rule FPX-001 a ziwei mixed-limits

## [Zi Wei Dou Shu · Spring after winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter)

枯木逢春 · spring-after-winter

Life must be weak. At least one decade after the first must have a strong palace. A weak palace has no major star, or it has a major star rated 陷 and none rated 廟 or 旺. A strong palace has a major star rated 廟 or 旺 and a supporting star in the palace, its trines or opposite.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/decadeAges = [16,25]
  - node src/cli.mjs case-rule FPX-001 a ziwei spring-after-winter
- Failed (miss) · [FPX-001 B](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/decadeAges = [6,15] · Failed check /result/checks 本命命宮偏弱，後來某步大限行至廟旺主星並會吉的宮位。
  - node src/cli.mjs case-rule FPX-001 b ziwei spring-after-winter

## [Zi Wei Dou Shu · Zi Wei and Tian Fu together](https://prcrecluse.github.io/fatepal/patterns/#ziwei-emperor-treasury)

紫府同宮 · emperor-treasury

Zi Wei and Tian Fu share Life.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-001 B](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/majorStars/0/name = "紫微"
  - node src/cli.mjs case-rule FPX-001 b ziwei emperor-treasury
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/majorStars/0/name = "紫微" · Failed check /result/checks/children/0 命 會齊 紫微
  - node src/cli.mjs case-rule FPX-001 a ziwei emperor-treasury

## [Zi Wei Dou Shu · Qi Sha, Po Jun and Tan Lang](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf)

殺破狼 · war-wolf

Look across Life, Wealth and Career for Qi Sha, Po Jun and Tan Lang.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-008 A](https://prcrecluse.github.io/fatepal/compare/#FPX-008) · 2006-08-09 23:26 · /palaces/2/majorStars/0/name = "七殺"
  - node src/cli.mjs case-rule FPX-008 a ziwei war-wolf
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/1/name = "七殺" · Failed check /result/checks/children/0 命:三合 會齊 七殺
  - node src/cli.mjs case-rule FPX-001 a ziwei war-wolf

## [Zi Wei Dou Shu · Tian Ji, Tai Yin, Tian Tong and Tian Liang](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon)

機月同梁 · machine-moon

Find Tian Ji, Tai Yin, Tian Tong and Tian Liang in Life, its trines or its opposite.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-002 B](https://prcrecluse.github.io/fatepal/compare/#FPX-002) · 2000-02-29 23:08 · /palaces/8/majorStars/0/name = "天機"
  - node src/cli.mjs case-rule FPX-002 b ziwei machine-moon
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/2/majorStars/0/name = "天同" · Failed check /result/checks/children/2 命:四正 會齊 天同
  - node src/cli.mjs case-rule FPX-001 a ziwei machine-moon

## [Zi Wei Dou Shu · Sun, Tian Liang, literary star and Lu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-sun-beam-literary-lu)

陽梁昌祿 · sun-beam-literary-lu

Find Tai Yang, Tian Liang, Wen Chang and Lu Cun in Life, its trines or its opposite.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-002 B](https://prcrecluse.github.io/fatepal/compare/#FPX-002) · 2000-02-29 23:08 · /palaces/6/majorStars/0/name = "太陽"
  - node src/cli.mjs case-rule FPX-002 b ziwei sun-beam-literary-lu
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/10/majorStars/0/name = "天梁" · Failed check /result/checks/children/1 命:四正 會齊 天梁
  - node src/cli.mjs case-rule FPX-001 a ziwei sun-beam-literary-lu

## [Zi Wei Dou Shu · Sun and Ju Men together](https://prcrecluse.github.io/fatepal/patterns/#ziwei-sun-gate)

巨日同宮 · sun-gate

Tai Yang and Ju Men share Life.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-014 B](https://prcrecluse.github.io/fatepal/compare/#FPX-014) · 2012-02-15 23:44 · /palaces/0/majorStars/0/name = "太陽"
  - node src/cli.mjs case-rule FPX-014 b ziwei sun-gate
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/name = "太陽" · Failed check /result/checks/children/0 命 會齊 太陽
  - node src/cli.mjs case-rule FPX-001 a ziwei sun-gate

## [Zi Wei Dou Shu · Jade in stone](https://prcrecluse.github.io/fatepal/patterns/#ziwei-jade-in-stone)

石中隱玉 · jade-in-stone

Ju Men is the only major star in Life at 子 or 午. Check Lu, Quan or Ke in Life, its trines or its opposite.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-012 A](https://prcrecluse.github.io/fatepal/compare/#FPX-012) · 2010-12-13 23:18 · /palaces/2/majorStars/0/transformation = "祿"
  - node src/cli.mjs case-rule FPX-012 a ziwei jade-in-stone
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/8/majorStars/0/name = "巨門" · Failed check /result/checks/children/0 命 會齊 巨門
  - node src/cli.mjs case-rule FPX-001 a ziwei jade-in-stone

## [Zi Wei Dou Shu · Wu Qu and Tan Lang](https://prcrecluse.github.io/fatepal/patterns/#ziwei-martial-greedy)

武貪同行 · 武貪格 · 武贪格 · martial-greedy

Wu Qu and Tan Lang share Life.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-077 A](https://prcrecluse.github.io/fatepal/compare/#FPX-077) · 2003-05-06 08:59 · /palaces/11/majorStars/0/name = "武曲"
  - node src/cli.mjs case-rule FPX-077 a ziwei martial-greedy
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/name = "武曲" · Failed check /result/checks/children/0 命 會齊 武曲
  - node src/cli.mjs case-rule FPX-001 a ziwei martial-greedy

## [Zi Wei Dou Shu · Wu Qu and Qi Sha](https://prcrecluse.github.io/fatepal/patterns/#ziwei-martial-seven-kill)

武殺同宮 · martial-seven-kill

Wu Qu and Qi Sha share Life.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-113 A](https://prcrecluse.github.io/fatepal/compare/#FPX-113) · 2015-05-18 16:22 · /palaces/7/majorStars/0/name = "武曲"
  - node src/cli.mjs case-rule FPX-113 a ziwei martial-seven-kill
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/name = "武曲" · Failed check /result/checks/children/0 命 會齊 武曲
  - node src/cli.mjs case-rule FPX-001 a ziwei martial-seven-kill

## [Zi Wei Dou Shu · Lian Zhen and Tian Xiang](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lian-minister)

廉相同宮 · lian-minister

Lian Zhen and Tian Xiang share Life.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-024 A](https://prcrecluse.github.io/fatepal/compare/#FPX-024) · 2022-12-06 23:54 · /palaces/10/majorStars/0/name = "廉貞"
  - node src/cli.mjs case-rule FPX-024 a ziwei lian-minister
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/0/name = "廉貞" · Failed check /result/checks/children/0 命 會齊 廉貞
  - node src/cli.mjs case-rule FPX-001 a ziwei lian-minister

## [Zi Wei Dou Shu · Tian Tong and Tian Liang](https://prcrecluse.github.io/fatepal/patterns/#ziwei-companion-beam)

同梁同宮 · companion-beam

Tian Tong and Tian Liang share Life.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-014 A](https://prcrecluse.github.io/fatepal/compare/#FPX-014) · 2012-02-15 23:44 · /palaces/0/majorStars/0/name = "天同"
  - node src/cli.mjs case-rule FPX-014 a ziwei companion-beam
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/2/majorStars/0/name = "天同" · Failed check /result/checks/children/0 命 會齊 天同
  - node src/cli.mjs case-rule FPX-001 a ziwei companion-beam

## [Zi Wei Dou Shu · Fire and Tan Lang together](https://prcrecluse.github.io/fatepal/patterns/#ziwei-fire-greedy-seated)

火貪同宮 · 火貪格 · 火贪格 · fire-greedy-seated

Huo Xing and Tan Lang share Life. A brightness rating below 廟 or 旺 does not disqualify this version.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-015 A](https://prcrecluse.github.io/fatepal/compare/#FPX-015) · 2013-03-16 23:57 · /palaces/1/majorStars/1/name = "貪狼"
  - node src/cli.mjs case-rule FPX-015 a ziwei fire-greedy-seated
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/majorStars/1/name = "貪狼" · Failed check /result/checks/children/0 命 會齊 貪狼
  - node src/cli.mjs case-rule FPX-001 a ziwei fire-greedy-seated

## [Zi Wei Dou Shu · Bell and Tan Lang](https://prcrecluse.github.io/fatepal/patterns/#ziwei-bell-greedy)

鈴貪同宮 · 鈴貪格 · 铃贪格 · bell-greedy

Ling Xing and Tan Lang share Life.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-010 B](https://prcrecluse.github.io/fatepal/compare/#FPX-010) · 2008-10-11 23:52 · /palaces/8/minorStars/1/name = "鈴星"
  - node src/cli.mjs case-rule FPX-010 b ziwei bell-greedy
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/8/minorStars/2/name = "鈴星" · Failed check /result/checks/children/0 命 會齊 鈴星
  - node src/cli.mjs case-rule FPX-001 a ziwei bell-greedy

## [Zi Wei Dou Shu · Assistants flanking Life](https://prcrecluse.github.io/fatepal/patterns/#ziwei-flanking-assistants)

左右夾命 · flanking-assistants

Zuo Fu and You Bi flank Life.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-034 B](https://prcrecluse.github.io/fatepal/compare/#FPX-034) · 2008-10-11 19:04 · /palaces/10/minorStars/0/name = "左輔"
  - node src/cli.mjs case-rule FPX-034 b ziwei flanking-assistants
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/2/minorStars/0/name = "左輔" · Failed check /result/checks 命 分夾兩鄰 左輔 右弼
  - node src/cli.mjs case-rule FPX-001 a ziwei flanking-assistants

## [Zi Wei Dou Shu · Noble stars flanking Life](https://prcrecluse.github.io/fatepal/patterns/#ziwei-flanking-nobles)

魁鉞夾命 · flanking-nobles

Tian Kui and Tian Yue flank Life.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-115 A](https://prcrecluse.github.io/fatepal/compare/#FPX-115) · 2017-07-20 18:22 · /palaces/9/minorStars/0/name = "天魁"
  - node src/cli.mjs case-rule FPX-115 a ziwei flanking-nobles
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/minorStars/0/name = "天魁" · Failed check /result/checks 命 分夾兩鄰 天魁 天鉞
  - node src/cli.mjs case-rule FPX-001 a ziwei flanking-nobles

## [Zi Wei Dou Shu · Fire and Bell flanking Life](https://prcrecluse.github.io/fatepal/patterns/#ziwei-flanking-fire-bell)

火鈴夾命 · flanking-fire-bell

Huo Xing and Ling Xing flank Life.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-036 B](https://prcrecluse.github.io/fatepal/compare/#FPX-036) · 2010-12-13 23:04 · /palaces/10/minorStars/2/name = "火星"
  - node src/cli.mjs case-rule FPX-036 b ziwei flanking-fire-bell
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/minorStars/2/name = "火星" · Failed check /result/checks 命 分夾兩鄰 火星 鈴星
  - node src/cli.mjs case-rule FPX-001 a ziwei flanking-fire-bell

## [Zi Wei Dou Shu · Void and Robbery flanking Life](https://prcrecluse.github.io/fatepal/patterns/#ziwei-flanking-void)

空劫夾命 · flanking-void

Di Kong and Di Jie flank Life.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-035 A](https://prcrecluse.github.io/fatepal/compare/#FPX-035) · 2009-11-12 21:04 · /palaces/10/minorStars/2/name = "地空"
  - node src/cli.mjs case-rule FPX-035 a ziwei flanking-void
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/9/minorStars/0/name = "地空" · Failed check /result/checks 命 分夾兩鄰 地空 地劫
  - node src/cli.mjs case-rule FPX-001 a ziwei flanking-void

## [Zi Wei Dou Shu · Blades flanking Ji](https://prcrecluse.github.io/fatepal/patterns/#ziwei-blade-flanks-ji)

羊陀夾忌 · blade-flanks-ji

The Ji star occupies Life. Qing Yang and Tuo Luo flank it.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-027 B](https://prcrecluse.github.io/fatepal/compare/#FPX-027) · 2004-02-29 05:04 · /palaces/0/majorStars/0/transformation = "忌"
  - node src/cli.mjs case-rule FPX-027 b ziwei blade-flanks-ji
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/transformation = "忌" · Failed check /result/checks/children/0 命 會齊 化忌
  - node src/cli.mjs case-rule FPX-001 a ziwei blade-flanks-ji

## [Zi Wei Dou Shu · Two Lu in attendance](https://prcrecluse.github.io/fatepal/patterns/#ziwei-double-lu)

雙祿朝垣 · double-lu

Find Lu Cun and the birth-year Lu star in Life, its trines or its opposite.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-001 B](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/transformation = "祿"
  - node src/cli.mjs case-rule FPX-001 b ziwei double-lu
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/0/transformation = "祿" · Failed check /result/checks/children/1 命:四正 會齊 化祿
  - node src/cli.mjs case-rule FPX-001 a ziwei double-lu

## [Zi Wei Dou Shu · Lu and Horse](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lu-horse)

祿馬交馳 · lu-horse

Tian Ma and either Lu Cun or the Lu star share Life or split between Life and Travel.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/0/transformation = "祿"
  - node src/cli.mjs case-rule FPX-001 a ziwei lu-horse
- Failed (miss) · [FPX-003 A](https://prcrecluse.github.io/fatepal/compare/#FPX-003) · 2004-02-29 23:21 · /palaces/0/minorStars/1/name = "天馬" · Failed check /result/checks/children/0/children/0 命 會齊 天馬
  - node src/cli.mjs case-rule FPX-003 a ziwei lu-horse

## [Zi Wei Dou Shu · Arrow at Wu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-blade-at-noon)

馬頭帶箭（午宮式） · 馬頭帶箭 · 马头带箭 · blade-at-noon

Life must be at Wu (午) and contain Qing Yang. This version does not require Tian Ma.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-018 A](https://prcrecluse.github.io/fatepal/compare/#FPX-018) · 2016-06-19 23:36 · /palaces/4/minorStars/1/name = "擎羊"
  - node src/cli.mjs case-rule FPX-018 a ziwei blade-at-noon
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/branch = "寅" · Failed check /result/checks/children/0 命 地支 午
  - node src/cli.mjs case-rule FPX-001 a ziwei blade-at-noon

## [Zi Wei Dou Shu · Lian Zhen, Qi Sha and Blade](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lian-kill-blade)

廉殺羊 · lian-kill-blade

Lian Zhen, Qi Sha and Qing Yang must all occupy Life.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-019 B](https://prcrecluse.github.io/fatepal/compare/#FPX-019) · 2017-07-20 23:49 · /palaces/5/majorStars/0/name = "廉貞"
  - node src/cli.mjs case-rule FPX-019 b ziwei lian-kill-blade
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/0/name = "廉貞" · Failed check /result/checks/children/0 命 會齊 廉貞
  - node src/cli.mjs case-rule FPX-001 a ziwei lian-kill-blade

## [Zi Wei Dou Shu · Ju Men, Fire and Blade](https://prcrecluse.github.io/fatepal/patterns/#ziwei-gate-fire-blade)

巨火羊 · gate-fire-blade

Ju Men, Huo Xing and Qing Yang must all occupy Life.

Document · openfate-ziwei-natal/1

- Match (matched) · Local example · 1984-04-04 02:59 · /palaces/1/majorStars/1/name = "巨門"
  - node scripts/rule-index.mjs minute gate-fire-blade earlier
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/8/majorStars/0/name = "巨門" · Failed check /result/checks/children/0 命 會齊 巨門
  - node src/cli.mjs case-rule FPX-001 a ziwei gate-fire-blade

Other times on the same date · 02:59 Match / 03:00 Failed · node experiments/pattern-coverage/run.mjs gate-fire-blade

## [Zi Wei Dou Shu · Ling, Chang, Tuo and Wu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-bell-chang-tuo-wu)

鈴昌陀武 · bell-chang-tuo-wu

Find Ling Xing, Wen Chang, Tuo Luo and Wu Qu in Life, its trines or its opposite.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-010 B](https://prcrecluse.github.io/fatepal/compare/#FPX-010) · 2008-10-11 23:52 · /palaces/8/minorStars/1/name = "鈴星"
  - node src/cli.mjs case-rule FPX-010 b ziwei bell-chang-tuo-wu
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/minorStars/1/name = "陀羅" · Failed check /result/checks/children/2 命:四正 會齊 陀羅
  - node src/cli.mjs case-rule FPX-001 a ziwei bell-chang-tuo-wu

## [Zi Wei Dou Shu · Literary pair](https://prcrecluse.github.io/fatepal/patterns/#ziwei-literary-pair)

文桂文華 · literary-pair

Wen Chang and Wen Qu share Life.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-034 B](https://prcrecluse.github.io/fatepal/compare/#FPX-034) · 2008-10-11 19:04 · /palaces/11/minorStars/0/name = "文昌"
  - node src/cli.mjs case-rule FPX-034 b ziwei literary-pair
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/8/minorStars/1/name = "文昌" · Failed check /result/checks/children/0 命 會齊 文昌
  - node src/cli.mjs case-rule FPX-001 a ziwei literary-pair

## [Zi Wei Dou Shu · Both assistants together](https://prcrecluse.github.io/fatepal/patterns/#ziwei-assisting-pair)

左右同宮 · assisting-pair

Zuo Fu and You Bi share Life.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-095 A](https://prcrecluse.github.io/fatepal/compare/#FPX-095) · 2021-11-05 20:59 · /palaces/11/minorStars/0/name = "左輔"
  - node src/cli.mjs case-rule FPX-095 a ziwei assisting-pair
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/2/minorStars/0/name = "左輔" · Failed check /result/checks/children/0 命 會齊 左輔
  - node src/cli.mjs case-rule FPX-001 a ziwei assisting-pair

## [Zi Wei Dou Shu · Tai Yang and Tian Liang in Life](https://prcrecluse.github.io/fatepal/patterns/#ziwei-sun-beam-at-mao)

日梁同宮 · Sun and Tian Liang at Mao · sun-beam-at-mao

Tai Yang and Tian Liang must share Life. The ID mentions Mao. The check has no branch restriction, and FPX-021 A matches at You (酉).

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-021 A](https://prcrecluse.github.io/fatepal/compare/#FPX-021) · 2019-09-03 23:15 · /palaces/7/majorStars/0/name = "太陽"
  - node src/cli.mjs case-rule FPX-021 a ziwei sun-beam-at-mao
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/name = "太陽" · Failed check /result/checks/children/0 命 會齊 太陽
  - node src/cli.mjs case-rule FPX-001 a ziwei sun-beam-at-mao

## [Zi Wei Dou Shu · Zi Wei at Wu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-emperor-noon)

極向離明 · emperor-noon

Zi Wei is the only major star in Life at Wu (午).

Document · openfate-ziwei-natal/1

- Match (matched) · Local example · 1984-05-31 00:59 · /palaces/4/majorStars/0/name = "紫微"
  - node scripts/rule-index.mjs minute emperor-noon earlier
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/branch = "寅" · Failed check /result/checks/children/0 命 地支 午
  - node src/cli.mjs case-rule FPX-001 a ziwei emperor-noon

Other times on the same date · 00:59 Match / 01:00 Failed · node experiments/pattern-coverage/run.mjs emperor-noon

## [Zi Wei Dou Shu · Zi Wei in Life](https://prcrecluse.github.io/fatepal/patterns/#ziwei-emperor-life)

紫微入命 · emperor-life

Look for Zi Wei among the major stars in Life.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-001 B](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/majorStars/0/name = "紫微"
  - node src/cli.mjs case-rule FPX-001 b ziwei emperor-life
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/majorStars/0/name = "紫微" · Failed check /result/checks 命 會齊 紫微
  - node src/cli.mjs case-rule FPX-001 a ziwei emperor-life

## [Zi Wei Dou Shu · Hua Lu in Wealth](https://prcrecluse.github.io/fatepal/patterns/#ziwei-born-lu-wealth)

化祿入財 · born-lu-wealth

Find the star carrying the birth-year Lu marker in Wealth.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-011 A](https://prcrecluse.github.io/fatepal/compare/#FPX-011) · 2009-11-12 23:05 · /palaces/4/majorStars/0/transformation = "祿"
  - node src/cli.mjs case-rule FPX-011 a ziwei born-lu-wealth
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/0/transformation = "祿" · Failed check /result/checks 財帛 會齊 化祿
  - node src/cli.mjs case-rule FPX-001 a ziwei born-lu-wealth

## [Zi Wei Dou Shu · Hua Quan in Career](https://prcrecluse.github.io/fatepal/patterns/#ziwei-born-power-career)

化權入官 · born-power-career

Find the star carrying the birth-year Quan marker in Career.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-009 B](https://prcrecluse.github.io/fatepal/compare/#FPX-009) · 2007-09-10 23:39 · /palaces/11/majorStars/0/transformation = "權"
  - node src/cli.mjs case-rule FPX-009 b ziwei born-power-career
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/1/transformation = "權" · Failed check /result/checks 官祿 會齊 化權
  - node src/cli.mjs case-rule FPX-001 a ziwei born-power-career

## [Zi Wei Dou Shu · Three of the Ji Yue Tong Liang group](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon-three)

機月同梁三星會 · machine-moon-three

Exactly three of Tian Ji, Tai Yin, Tian Tong and Tian Liang occur in Life, its trines or its opposite.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-003 B](https://prcrecluse.github.io/fatepal/compare/#FPX-003) · 2004-02-29 23:21 · /palaces/11/majorStars/0/name = "天機"
  - node src/cli.mjs case-rule FPX-003 b ziwei machine-moon-three
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/6/majorStars/0/name = "天機" · Failed check /result/checks/children/0 命:四正 至少 3 天機 太陰 天同 天梁
  - node src/cli.mjs case-rule FPX-001 a ziwei machine-moon-three

## [Zi Wei Dou Shu · Meeting of the assistants](https://prcrecluse.github.io/fatepal/patterns/#ziwei-assistants-meet)

輔弼同會 · assistants-meet

Find both Zuo Fu and You Bi in Life, its trines or its opposite.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-030 A](https://prcrecluse.github.io/fatepal/compare/#FPX-030) · 2004-06-07 11:04 · /palaces/5/minorStars/0/name = "左輔"
  - node src/cli.mjs case-rule FPX-030 a ziwei assistants-meet
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/2/minorStars/0/name = "左輔" · Failed check /result/checks 命:四正 會齊 左輔 右弼
  - node src/cli.mjs case-rule FPX-001 a ziwei assistants-meet

## [Zi Wei Dou Shu · Meeting of noble stars](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-meet)

魁鉞同會 · nobles-meet

Find both Tian Kui and Tian Yue in Life, its trines or its opposite.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-013 A](https://prcrecluse.github.io/fatepal/compare/#FPX-013) · 2011-01-14 23:31 · /palaces/11/minorStars/0/name = "天魁"
  - node src/cli.mjs case-rule FPX-013 a ziwei nobles-meet
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/minorStars/0/name = "天魁" · Failed check /result/checks 命:四正 會齊 天魁 天鉞
  - node src/cli.mjs case-rule FPX-001 a ziwei nobles-meet

## [Zi Wei Dou Shu · Ke and Quan around Life](https://prcrecluse.github.io/fatepal/patterns/#ziwei-ke-power)

科權雙會 · Ke and Quan together · ke-power

Both birth-year markers Ke and Quan must be in Life, its trines or its opposite. In FPX-009 B, Ke is in Wealth and Quan in Career.

Document · openfate-ziwei-natal/1

- Match (matched) · [FPX-009 B](https://prcrecluse.github.io/fatepal/compare/#FPX-009) · 2007-09-10 23:39 · /palaces/3/majorStars/0/transformation = "科"
  - node src/cli.mjs case-rule FPX-009 b ziwei ke-power
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/transformation = "科" · Failed check /result/checks 命:四正 會齊 化科 化權
  - node src/cli.mjs case-rule FPX-001 a ziwei ke-power

## [Western astrology · Grand Trine](https://prcrecluse.github.io/fatepal/patterns/#western-grand-trine)

大三角 · grand-trine

All three pairs among three bodies must fall within 6° of 120°.

Document · openfate-western-natal/1

- Match (matched) · [FPX-040 A](https://prcrecluse.github.io/fatepal/compare/#FPX-040) · 2014-04-17 07:32 · /positions/1/longitude = 227.3905117053639
  - node src/cli.mjs case-rule FPX-040 a western grand-trine
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · Failed check /result/closest/checks/0 Moon · Venus 120°
  - node src/cli.mjs case-rule FPX-001 a western grand-trine

## [Western astrology · T-Square](https://prcrecluse.github.io/fatepal/patterns/#western-t-square)

T 三角 · t-square

3 bodies with 3 required links (2 × 90°, 180°).

Document · openfate-western-natal/1

- Match (matched) · [FPX-009 A](https://prcrecluse.github.io/fatepal/compare/#FPX-009) · 2007-09-10 23:39 · /positions/0/longitude = 167.55662038359674
  - node src/cli.mjs case-rule FPX-009 a western t-square
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · Failed check /result/closest/checks/0 Moon · Mars 90°
  - node src/cli.mjs case-rule FPX-001 a western t-square

## [Western astrology · Minor Grand Trine](https://prcrecluse.github.io/fatepal/patterns/#western-minor-grand-trine)

小三角 · minor-grand-trine

3 bodies with 3 required links (2 × 60°, 120°).

Document · openfate-western-natal/1

- Match (matched) · [FPX-002 A](https://prcrecluse.github.io/fatepal/compare/#FPX-002) · 2000-02-29 23:08 · /positions/1/longitude = 277.08016734668206
  - node src/cli.mjs case-rule FPX-002 a western minor-grand-trine
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/7/longitude = 49.56962139545669 · Failed check /result/closest/checks/0 Uranus · Neptune 60°
  - node src/cli.mjs case-rule FPX-001 a western minor-grand-trine

## [Western astrology · Wedge](https://prcrecluse.github.io/fatepal/patterns/#western-wedge)

調停三角 · wedge

3 bodies with 3 required links (60°, 120°, 180°).

Document · openfate-western-natal/1

- Match (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578
  - node src/cli.mjs case-rule FPX-001 a western wedge
- Failed (miss) · [FPX-002 A](https://prcrecluse.github.io/fatepal/compare/#FPX-002) · 2000-02-29 23:08 · /positions/9/longitude = 252.83905573480706 · Failed check /result/closest/checks/0 Pluto · Neptune 60°
  - node src/cli.mjs case-rule FPX-002 a western wedge

## [Western astrology · Grand Cross](https://prcrecluse.github.io/fatepal/patterns/#western-grand-cross)

大十字 · grand-cross

4 bodies with 6 required links (4 × 90°, 2 × 180°).

Document · openfate-western-natal/1

- Match (matched) · [FPX-016 A](https://prcrecluse.github.io/fatepal/compare/#FPX-016) · 2014-04-17 23:10 · /positions/2/longitude = 18.32225938579643
  - node src/cli.mjs case-rule FPX-016 a western grand-cross
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · Failed check /result/closest/checks/0 Moon · Uranus 90°
  - node src/cli.mjs case-rule FPX-001 a western grand-cross

## [Western astrology · Kite](https://prcrecluse.github.io/fatepal/patterns/#western-kite)

風箏 · kite

4 bodies with 6 required links (2 × 60°, 3 × 120°, 180°).

Document · openfate-western-natal/1

- Match (matched) · [FPX-040 A](https://prcrecluse.github.io/fatepal/compare/#FPX-040) · 2014-04-17 07:32 · /positions/5/longitude = 103.0748048050661
  - node src/cli.mjs case-rule FPX-040 a western kite
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · Failed check /result/closest/checks/0 Moon · Uranus 120°
  - node src/cli.mjs case-rule FPX-001 a western kite

## [Western astrology · Mystic Rectangle](https://prcrecluse.github.io/fatepal/patterns/#western-mystic-rectangle)

神祕矩形 · mystic-rectangle

4 bodies with 6 required links (2 × 60°, 2 × 120°, 2 × 180°).

Document · openfate-western-natal/1

- Match (matched) · [FPX-051 A](https://prcrecluse.github.io/fatepal/compare/#FPX-051) · 2023-11-05 01:30 · /positions/2/longitude = 232.29945928315374
  - node src/cli.mjs case-rule FPX-051 a western mystic-rectangle
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · Failed check /result/closest/checks/0 Moon · Pluto 60°
  - node src/cli.mjs case-rule FPX-001 a western mystic-rectangle

## [Western astrology · Cradle](https://prcrecluse.github.io/fatepal/patterns/#western-cradle)

搖籃 · cradle

4 bodies with 6 required links (3 × 60°, 2 × 120°, 180°).

Document · openfate-western-natal/1

- Match (matched) · [FPX-051 A](https://prcrecluse.github.io/fatepal/compare/#FPX-051) · 2023-11-05 01:30 · /positions/3/longitude = 176.57742284456265
  - node src/cli.mjs case-rule FPX-051 a western cradle
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · Failed check /result/closest/checks/0 Moon · Pluto 60°
  - node src/cli.mjs case-rule FPX-001 a western cradle

## [Western astrology · Grand Sextile](https://prcrecluse.github.io/fatepal/patterns/#western-grand-sextile)

大六分相 · grand-sextile

6 bodies with 15 required links (6 × 60°, 6 × 120°, 3 × 180°).

Document · openfate-western-natal/1

- Match (matched) · Local example · 2013-07-29 19:41 · /positions/1/longitude = 33.63270745669627
  - node scripts/rule-index.mjs minute grand-sextile later
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · Failed check /result/closest/checks/0 Moon · Uranus 60°
  - node src/cli.mjs case-rule FPX-001 a western grand-sextile

Other times on the same date · 19:40 Failed / 19:41 Match · node experiments/pattern-coverage/run.mjs grand-sextile

## [Western astrology · Yod](https://prcrecluse.github.io/fatepal/patterns/#western-yod)

上帝之指 · yod

3 bodies with 3 required links (60°, 2 × 150°).

Document · openfate-western-natal/1

- Match (matched) · [FPX-006 A](https://prcrecluse.github.io/fatepal/compare/#FPX-006) · 2004-06-07 23:00 · /positions/1/longitude = 319.15445099755755
  - node src/cli.mjs case-rule FPX-006 a western yod
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/7/longitude = 49.56962139545669 · Failed check /result/closest/checks/0 Uranus · Neptune 60°
  - node src/cli.mjs case-rule FPX-001 a western yod

## [Western astrology · Boomerang Yod](https://prcrecluse.github.io/fatepal/patterns/#western-boomerang)

迴力鏢 · boomerang

A 60° pair forms two 150° links to the same apex. The fourth body opposes that apex at 180°. Only these four links enter the test.

Document · openfate-western-natal/1

- Match (matched) · Local example · 1983-06-14 15:23 · /positions/6/longitude = 207.96284631319213
  - node scripts/rule-index.mjs minute boomerang earlier
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/7/longitude = 49.56962139545669 · Failed check /result/closest/checks/0 Uranus · Neptune 60°
  - node src/cli.mjs case-rule FPX-001 a western boomerang

Other times on the same date · 15:23 Match / 15:24 Failed · node experiments/pattern-coverage/run.mjs boomerang

## [Western astrology · Thor’s Hammer](https://prcrecluse.github.io/fatepal/patterns/#western-thors-hammer)

雷神之鎚 · thors-hammer

3 bodies with 3 required links (90°, 2 × 135°).

Document · openfate-western-natal/1

- Match (matched) · [FPX-060 A](https://prcrecluse.github.io/fatepal/compare/#FPX-060) · 2024-10-27 01:30 · /positions/3/longitude = 251.1148683140625
  - node src/cli.mjs case-rule FPX-060 a western thors-hammer
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/0/longitude = 340.5515537629732 · Failed check /result/closest/checks/0 Sun · Uranus 90°
  - node src/cli.mjs case-rule FPX-001 a western thors-hammer

## [Western astrology · Golden Yod](https://prcrecluse.github.io/fatepal/patterns/#western-golden-yod)

黃金指向 · golden-yod

3 bodies with 3 required links (72°, 2 × 144°).

Document · openfate-western-natal/1

- Match (matched) · [FPX-020 A](https://prcrecluse.github.io/fatepal/compare/#FPX-020) · 2018-08-02 23:02 · /positions/6/longitude = 273.47713287019974
  - node src/cli.mjs case-rule FPX-020 a western golden-yod
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/0/longitude = 340.5515537629732 · Failed check /result/closest/checks/0 Sun · Uranus 72°
  - node src/cli.mjs case-rule FPX-001 a western golden-yod

## [Western astrology · Eye](https://prcrecluse.github.io/fatepal/patterns/#western-eye)

眼形三角 · eye

3 bodies with 3 required links (2 × 30°, 60°).

Document · openfate-western-natal/1

- Match (matched) · [FPX-002 A](https://prcrecluse.github.io/fatepal/compare/#FPX-002) · 2000-02-29 23:08 · /positions/2/longitude = 342.37531588965896
  - node src/cli.mjs case-rule FPX-002 a western eye
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/8/longitude = 356.7314078085187 · Failed check /result/closest/checks/0 Neptune · Saturn 30°
  - node src/cli.mjs case-rule FPX-001 a western eye

## [Western astrology · Irritation Triangle](https://prcrecluse.github.io/fatepal/patterns/#western-irritation-triangle)

刺激三角 · irritation-triangle

3 bodies with 3 required links (30°, 150°, 180°).

Document · openfate-western-natal/1

- Match (matched) · [FPX-006 A](https://prcrecluse.github.io/fatepal/compare/#FPX-006) · 2004-06-07 23:00 · /positions/3/longitude = 78.35328692431625
  - node src/cli.mjs case-rule FPX-006 a western irritation-triangle
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578 · Failed check /result/closest/checks/0 Jupiter · Neptune 30°
  - node src/cli.mjs case-rule FPX-001 a western irritation-triangle

## [Western astrology · Small Learning Triangle](https://prcrecluse.github.io/fatepal/patterns/#western-small-learning)

小學習三角 · small-learning

3 bodies with 3 required links (30°, 60°, 90°).

Document · openfate-western-natal/1

- Match (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/4/longitude = 312.65644012240887
  - node src/cli.mjs case-rule FPX-001 a western small-learning
- Failed (miss) · [FPX-003 A](https://prcrecluse.github.io/fatepal/compare/#FPX-003) · 2004-02-29 23:21 · /positions/8/longitude = 313.87803688911197 · Failed check /result/closest/checks/0 Neptune · Sun 30°
  - node src/cli.mjs case-rule FPX-003 a western small-learning

## [Western astrology · Medium Learning Triangle](https://prcrecluse.github.io/fatepal/patterns/#western-medium-learning)

中學習三角（30° 式） · medium-learning

Three bodies must form one 30°, one 90° and one 120° link. The 30° link has a 2° allowance. The other two have 6°.

Document · openfate-western-natal/1

- Match (matched) · [FPX-002 A](https://prcrecluse.github.io/fatepal/compare/#FPX-002) · 2000-02-29 23:08 · /positions/1/longitude = 277.08016734668206
  - node src/cli.mjs case-rule FPX-002 a western medium-learning
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/4/longitude = 312.65644012240887 · Failed check /result/closest/checks/2 Mars · Moon 90°
  - node src/cli.mjs case-rule FPX-001 a western medium-learning

## [Western astrology · 60–90–150 Learning Triangle](https://prcrecluse.github.io/fatepal/patterns/#western-learning-60-90-150)

學習三角（60° 式） · learning-60-90-150

3 bodies with 3 required links (60°, 90°, 150°).

Document · openfate-western-natal/1

- Match (matched) · [FPX-002 A](https://prcrecluse.github.io/fatepal/compare/#FPX-002) · 2000-02-29 23:08 · /positions/6/longitude = 42.377215827041255
  - node src/cli.mjs case-rule FPX-002 a western learning-60-90-150
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/8/longitude = 356.7314078085187 · Failed check /result/closest/checks/1 Neptune · Moon 150°
  - node src/cli.mjs case-rule FPX-001 a western learning-60-90-150

## [Western astrology · Search Triangle](https://prcrecluse.github.io/fatepal/patterns/#western-search-triangle)

尋索三角 · search-triangle

3 bodies with 3 required links (30°, 120°, 150°).

Document · openfate-western-natal/1

- Match (matched) · [FPX-002 A](https://prcrecluse.github.io/fatepal/compare/#FPX-002) · 2000-02-29 23:08 · /positions/6/longitude = 42.377215827041255
  - node src/cli.mjs case-rule FPX-002 a western search-triangle
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/8/longitude = 356.7314078085187 · Failed check /result/closest/checks/0 Neptune · Saturn 30°
  - node src/cli.mjs case-rule FPX-001 a western search-triangle

## [Western astrology · Trapeze](https://prcrecluse.github.io/fatepal/patterns/#western-trapeze)

梯形 · trapeze

4 bodies with 6 required links (60°, 2 × 90°, 120°, 2 × 150°).

Document · openfate-western-natal/1

- Match (matched) · [FPX-019 A](https://prcrecluse.github.io/fatepal/compare/#FPX-019) · 2017-07-20 23:49 · /positions/1/longitude = 79.85024804062829
  - node src/cli.mjs case-rule FPX-019 a western trapeze
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · Failed check /result/closest/checks/0 Moon · Uranus 120°
  - node src/cli.mjs case-rule FPX-001 a western trapeze

## [Western astrology · Irritation Rectangle](https://prcrecluse.github.io/fatepal/patterns/#western-irritation-rectangle)

刺激矩形 · irritation-rectangle

Four bodies form two oppositions at 180°. Their remaining links are two at 30° and two at 150°.

Document · openfate-western-natal/1

- Match (matched) · Local example · 1962-10-21 20:52 · /positions/4/longitude = 124.9218975779628
  - node scripts/rule-index.mjs minute irritation-rectangle earlier
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · Failed check /result/closest/checks/0 Moon · Pluto 30°
  - node src/cli.mjs case-rule FPX-001 a western irritation-rectangle

Other times on the same date · 20:52 Match / 20:53 Failed · node experiments/pattern-coverage/run.mjs irritation-rectangle

## [Western astrology · Striving Figure](https://prcrecluse.github.io/fatepal/patterns/#western-striving)

奮進形 · striving

Start with a 180° pair. The other two bodies must both be 30° from the same end and 150° from the other. Those two bodies are 60° apart.

Document · openfate-western-natal/1

- Match (matched) · Local example · 1943-12-13 13:44 · /positions/2/longitude = 277.633167577982
  - node scripts/rule-index.mjs minute striving earlier
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · Failed check /result/closest/checks/0 Moon · Uranus 150°
  - node src/cli.mjs case-rule FPX-001 a western striving

Other times on the same date · 13:44 Match / 13:45 Failed · node experiments/pattern-coverage/run.mjs striving

## [Western astrology · Double Ambivalence Figure](https://prcrecluse.github.io/fatepal/patterns/#western-double-ambivalence)

雙重調停形 · double-ambivalence

One body forms 90° links to both ends of a 180° pair. A fourth body links to the pair at 60° and 120° and to the third body at 150°.

Document · openfate-western-natal/1

- Match (matched) · [FPX-040 A](https://prcrecluse.github.io/fatepal/compare/#FPX-040) · 2014-04-17 07:32 · /positions/5/longitude = 103.0748048050661
  - node src/cli.mjs case-rule FPX-040 a western double-ambivalence
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · Failed check /result/closest/checks/0 Moon · Uranus 120°
  - node src/cli.mjs case-rule FPX-001 a western double-ambivalence

## [Western astrology · Large Learning Triangle](https://prcrecluse.github.io/fatepal/patterns/#western-large-learning)

大學習三角 · large-learning

3 bodies with 3 required links (90°, 120°, 150°).

Document · openfate-western-natal/1

- Match (matched) · [FPX-003 A](https://prcrecluse.github.io/fatepal/compare/#FPX-003) · 2004-02-29 23:21 · /positions/8/longitude = 313.87803688911197
  - node src/cli.mjs case-rule FPX-003 a western large-learning
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · Failed check /result/closest/checks/1 Moon · Uranus 150°
  - node src/cli.mjs case-rule FPX-001 a western large-learning

## [Western astrology · Quintile Triangle](https://prcrecluse.github.io/fatepal/patterns/#western-quintile-triangle)

五分相三角 · quintile-triangle

3 bodies with 3 required links (2 × 72°, 144°).

Document · openfate-western-natal/1

- Match (matched) · [FPX-003 A](https://prcrecluse.github.io/fatepal/compare/#FPX-003) · 2004-02-29 23:21 · /positions/4/longitude = 46.74697062605571
  - node src/cli.mjs case-rule FPX-003 a western quintile-triangle
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · Failed check /result/closest/checks/0 Moon · Pluto 72°
  - node src/cli.mjs case-rule FPX-001 a western quintile-triangle

## [Western astrology · Grand Quintile](https://prcrecluse.github.io/fatepal/patterns/#western-pentagram)

五芒星 · pentagram

5 bodies with 10 required links (5 × 72°, 5 × 144°).

Document · openfate-western-natal/1

- Match (matched) · Local example · 1909-04-08 18:23 · /positions/1/longitude = 226.6714893099138
  - node scripts/rule-index.mjs minute pentagram later
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · Failed check /result/closest/checks/0 Moon · Neptune 72°
  - node src/cli.mjs case-rule FPX-001 a western pentagram

Other times on the same date · 18:22 Failed / 18:23 Match · node experiments/pattern-coverage/run.mjs pentagram

## [Western astrology · Sign Stellium](https://prcrecluse.github.io/fatepal/patterns/#western-sign-stellium)

同星座群星 · sign-stellium

At least three bodies share a sign.

Document · openfate-western-natal/1

- Match (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/0/sign = "Pisces"
  - node src/cli.mjs case-rule FPX-001 a western sign-stellium
- Failed (miss) · [FPX-005 A](https://prcrecluse.github.io/fatepal/compare/#FPX-005) · 2003-05-06 23:47 · /positions/0/sign = "Taurus" · Failed check /result/closest/checks/0 同星座至少三顆
  - node src/cli.mjs case-rule FPX-005 a western sign-stellium

## [Western astrology · House Stellium](https://prcrecluse.github.io/fatepal/patterns/#western-house-stellium)

同宮群星 · house-stellium

At least three bodies must share a house. The examples use whole-sign houses calculated with the supplied coordinates.

Document · openfate-western-natal/1

- Match (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/0/house = 5
  - node src/cli.mjs case-rule FPX-001 a western house-stellium
- Failed (miss) · [FPX-005 A](https://prcrecluse.github.io/fatepal/compare/#FPX-005) · 2003-05-06 23:47 · /positions/0/house = 5 · Failed check /result/closest/checks/0 同宮至少三顆
  - node src/cli.mjs case-rule FPX-005 a western house-stellium

## [Western astrology · Conjunction Cluster](https://prcrecluse.github.io/fatepal/patterns/#western-conjunction-cluster)

緊密合相群 · conjunction-cluster

At least three bodies must lie within 6° of one another, pair by pair. The engine returns every group that cannot include another body while keeping that limit.

Document · openfate-western-natal/1

- Match (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/0/longitude = 340.5515537629732
  - node src/cli.mjs case-rule FPX-001 a western conjunction-cluster
- Failed (miss) · [FPX-002 A](https://prcrecluse.github.io/fatepal/compare/#FPX-002) · 2000-02-29 23:08 · /positions/3/longitude = 314.1177010412961 · Failed check /result/closest/checks/1 Venus · Neptune 0°
  - node src/cli.mjs case-rule FPX-002 a western conjunction-cluster

## [Western astrology · Bundle](https://prcrecluse.github.io/fatepal/patterns/#western-bundle)

束狀 · bundle

All ten bodies fit into an arc of at most 120°.

Document · openfate-western-natal/1

- Match (matched) · [FPX-028 A](https://prcrecluse.github.io/fatepal/compare/#FPX-028) · 2020-02-29 07:04 · /positions/3/longitude = 24.274627379306935
  - node src/cli.mjs case-rule FPX-028 a western bundle
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578 · Failed check /result/checks/0 覆蓋弧 ≤ 120°
  - node src/cli.mjs case-rule FPX-001 a western bundle

## [Western astrology · Bowl](https://prcrecluse.github.io/fatepal/patterns/#western-bowl)

碗狀 · bowl

The shortest enclosing arc spans 150° to 180°. Each of the other nine gaps is below 60°.

Document · openfate-western-natal/1

- Match (matched) · [FPX-012 A](https://prcrecluse.github.io/fatepal/compare/#FPX-012) · 2010-12-13 23:18 · /positions/6/longitude = 195.5813192402569
  - node src/cli.mjs case-rule FPX-012 a western bowl
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578 · Failed check /result/checks/0 覆蓋弧 150°–180°
  - node src/cli.mjs case-rule FPX-001 a western bowl

## [Western astrology · Bucket](https://prcrecluse.github.io/fatepal/patterns/#western-bucket)

桶狀 · bucket

One body has a gap of at least 60° on each side. The shortest arc covering the other nine must span 120° to 180°.

Document · openfate-western-natal/1

- Match (matched) · [FPX-015 A](https://prcrecluse.github.io/fatepal/compare/#FPX-015) · 2013-03-16 23:57 · /positions/4/longitude = 3.4147448812068433
  - node src/cli.mjs case-rule FPX-015 a western bucket
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578 · Failed check /result/checks/1 其餘九顆覆蓋弧 120°–180°
  - node src/cli.mjs case-rule FPX-001 a western bucket

## [Western astrology · Locomotive](https://prcrecluse.github.io/fatepal/patterns/#western-locomotive)

火車頭 · locomotive

The largest gap is 105° to 135°. Every other gap is below 60°.

Document · openfate-western-natal/1

- Match (matched) · [FPX-005 A](https://prcrecluse.github.io/fatepal/compare/#FPX-005) · 2003-05-06 23:47 · /positions/3/longitude = 18.12357753657335
  - node src/cli.mjs case-rule FPX-005 a western locomotive
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578 · Failed check /result/checks/0 最大空隙 105°–135°
  - node src/cli.mjs case-rule FPX-001 a western locomotive

## [Western astrology · Seesaw](https://prcrecluse.github.io/fatepal/patterns/#western-seesaw)

蹺蹺板 · seesaw

Exactly two gaps of 60° or more split the bodies into two groups of at least two. At least one pair across the groups must be within 6° of 180°.

Document · openfate-western-natal/1

- Match (matched) · [FPX-006 A](https://prcrecluse.github.io/fatepal/compare/#FPX-006) · 2004-06-07 23:00 · /positions/2/longitude = 64.04306955170927
  - node src/cli.mjs case-rule FPX-006 a western seesaw
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578 · Failed check /result/checks/1 每群至少兩顆
  - node src/cli.mjs case-rule FPX-001 a western seesaw

## [Western astrology · Splay](https://prcrecluse.github.io/fatepal/patterns/#western-splay)

三足形 · splay

Exactly three gaps of 50° or more separate three groups of at least two bodies each.

Document · openfate-western-natal/1

- Match (matched) · [FPX-008 A](https://prcrecluse.github.io/fatepal/compare/#FPX-008) · 2006-08-09 23:26 · /positions/3/longitude = 116.09000044882805
  - node src/cli.mjs case-rule FPX-008 a western splay
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578 · Failed check /result/checks/0 三段空隙 ≥ 50°
  - node src/cli.mjs case-rule FPX-001 a western splay

## [Western astrology · Splash](https://prcrecluse.github.io/fatepal/patterns/#western-splash)

散點形 · splash

The bodies span at least eight signs. No gap exceeds 60°.

Document · openfate-western-natal/1

- Match (matched) · [FPX-060 A](https://prcrecluse.github.io/fatepal/compare/#FPX-060) · 2024-10-27 01:30 · /positions/7/longitude = 56.09236646122281
  - node src/cli.mjs case-rule FPX-060 a western splash
- Failed (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578 · Failed check /result/checks/0 至少八個星座
  - node src/cli.mjs case-rule FPX-001 a western splash

## How often did the two charts disagree? · 168

- [FPX-001](https://prcrecluse.github.io/fatepal/patterns/#FPX-001) · Day boundary · 9 / 147 changed
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/patterns/#bazi-hurting) · match → outside
  - [bazi/lu](https://prcrecluse.github.io/fatepal/patterns/#bazi-lu) · outside → match
  - [bazi/dominant-wood](https://prcrecluse.github.io/fatepal/patterns/#bazi-dominant-wood) · outside → review
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/patterns/#ziwei-wind-cloud) · matched → miss
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/emperor-treasury](https://prcrecluse.github.io/fatepal/patterns/#ziwei-emperor-treasury) · miss → matched
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-double-lu) · miss → matched
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/patterns/#ziwei-emperor-life) · miss → matched
- [FPX-002](https://prcrecluse.github.io/fatepal/patterns/#FPX-002) · Day boundary · 10 / 147 changed
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/patterns/#bazi-hurting) · review → outside
  - [bazi/peer](https://prcrecluse.github.io/fatepal/patterns/#bazi-peer) · outside → match
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/patterns/#ziwei-emperor-treasury-court) · matched → miss
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon) · miss → matched
  - [ziwei/sun-beam-literary-lu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-sun-beam-literary-lu) · miss → matched
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-double-lu) · miss → matched
- [FPX-003](https://prcrecluse.github.io/fatepal/patterns/#FPX-003) · Day boundary · 5 / 147 changed
  - [bazi/officer](https://prcrecluse.github.io/fatepal/patterns/#bazi-officer) · outside → match
  - [bazi/killings](https://prcrecluse.github.io/fatepal/patterns/#bazi-killings) · match → outside
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-successive-limits) · matched → miss
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon-three) · miss → matched
- [FPX-004](https://prcrecluse.github.io/fatepal/patterns/#FPX-004) · Day boundary · 6 / 147 changed
  - [bazi/officer](https://prcrecluse.github.io/fatepal/patterns/#bazi-officer) · outside → match
  - [bazi/killings](https://prcrecluse.github.io/fatepal/patterns/#bazi-killings) · match → outside
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lights-obscured) · matched → miss
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon-three) · matched → miss
- [FPX-005](https://prcrecluse.github.io/fatepal/patterns/#FPX-005) · Day boundary · 6 / 147 changed
  - [bazi/killings](https://prcrecluse.github.io/fatepal/patterns/#bazi-killings) · outside → review
  - [bazi/seal](https://prcrecluse.github.io/fatepal/patterns/#bazi-seal) · review → outside
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/patterns/#ziwei-treasury-minister) · matched → miss
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/patterns/#ziwei-wind-cloud) · matched → miss
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon-three) · miss → matched
- [FPX-006](https://prcrecluse.github.io/fatepal/patterns/#FPX-006) · Day boundary · 7 / 147 changed
  - [bazi/lu](https://prcrecluse.github.io/fatepal/patterns/#bazi-lu) · match → outside
  - [bazi/blade](https://prcrecluse.github.io/fatepal/patterns/#bazi-blade) · outside → match
  - [ziwei/lights-both-bright](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lights-both-bright) · miss → matched
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/patterns/#ziwei-treasury-minister) · matched → miss
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/patterns/#ziwei-wind-cloud) · matched → miss
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · matched → miss
- [FPX-007](https://prcrecluse.github.io/fatepal/patterns/#FPX-007) · Day boundary · 9 / 147 changed
  - [bazi/food](https://prcrecluse.github.io/fatepal/patterns/#bazi-food) · review → outside
  - [bazi/rob](https://prcrecluse.github.io/fatepal/patterns/#bazi-rob) · outside → review
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/patterns/#ziwei-treasury-minister) · miss → matched
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-double-lu) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon-three) · matched → miss
- [FPX-008](https://prcrecluse.github.io/fatepal/patterns/#FPX-008) · Day boundary · 7 / 147 changed
  - [bazi/seal](https://prcrecluse.github.io/fatepal/patterns/#bazi-seal) · outside → match
  - [bazi/lu](https://prcrecluse.github.io/fatepal/patterns/#bazi-lu) · match → outside
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · matched → miss
- [FPX-009](https://prcrecluse.github.io/fatepal/patterns/#FPX-009) · Day boundary · 9 / 147 changed
  - [bazi/indirect-wealth](https://prcrecluse.github.io/fatepal/patterns/#bazi-indirect-wealth) · review → outside
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/patterns/#bazi-hurting) · outside → match
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/patterns/#ziwei-born-power-career) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon-three) · miss → matched
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/patterns/#ziwei-ke-power) · miss → matched
- [FPX-010](https://prcrecluse.github.io/fatepal/patterns/#FPX-010) · Day boundary · 8 / 147 changed
  - [bazi/wealth](https://prcrecluse.github.io/fatepal/patterns/#bazi-wealth) · outside → match
  - [bazi/indirect-wealth](https://prcrecluse.github.io/fatepal/patterns/#bazi-indirect-wealth) · match → outside
  - [bazi/transform-earth](https://prcrecluse.github.io/fatepal/patterns/#bazi-transform-earth) · review → outside
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon) · matched → miss
  - [ziwei/bell-greedy](https://prcrecluse.github.io/fatepal/patterns/#ziwei-bell-greedy) · miss → matched
  - [ziwei/bell-chang-tuo-wu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-bell-chang-tuo-wu) · miss → matched
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/patterns/#ziwei-ke-power) · matched → miss
- [FPX-011](https://prcrecluse.github.io/fatepal/patterns/#FPX-011) · Day boundary · 9 / 147 changed
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/patterns/#bazi-hurting) · match → outside
  - [bazi/lu](https://prcrecluse.github.io/fatepal/patterns/#bazi-lu) · outside → match
  - [bazi/dominant-water](https://prcrecluse.github.io/fatepal/patterns/#bazi-dominant-water) · outside → review
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon) · miss → matched
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-double-lu) · matched → miss
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/patterns/#ziwei-emperor-life) · matched → miss
  - [ziwei/born-lu-wealth](https://prcrecluse.github.io/fatepal/patterns/#ziwei-born-lu-wealth) · matched → miss
- [FPX-012](https://prcrecluse.github.io/fatepal/patterns/#FPX-012) · Day boundary · 7 / 147 changed
  - [bazi/killings](https://prcrecluse.github.io/fatepal/patterns/#bazi-killings) · review → outside
  - [bazi/wealth](https://prcrecluse.github.io/fatepal/patterns/#bazi-wealth) · outside → review
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/patterns/#ziwei-treasury-minister) · miss → matched
  - [ziwei/brocade](https://prcrecluse.github.io/fatepal/patterns/#ziwei-brocade) · matched → miss
  - [ziwei/jade-in-stone](https://prcrecluse.github.io/fatepal/patterns/#ziwei-jade-in-stone) · matched → miss
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-double-lu) · matched → miss
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/patterns/#ziwei-emperor-life) · miss → matched
- [FPX-013](https://prcrecluse.github.io/fatepal/patterns/#FPX-013) · Day boundary · 9 / 147 changed
  - [bazi/seal](https://prcrecluse.github.io/fatepal/patterns/#bazi-seal) · outside → match
  - [bazi/peer](https://prcrecluse.github.io/fatepal/patterns/#bazi-peer) · match → outside
  - [bazi/dominant-earth](https://prcrecluse.github.io/fatepal/patterns/#bazi-dominant-earth) · review → outside
  - [ziwei/lights-flank-life](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lights-flank-life) · miss → matched
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lights-obscured) · matched → miss
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/patterns/#ziwei-wind-cloud) · matched → miss
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon-three) · matched → miss
- [FPX-014](https://prcrecluse.github.io/fatepal/patterns/#FPX-014) · Day boundary · 8 / 147 changed
  - [bazi/seal](https://prcrecluse.github.io/fatepal/patterns/#bazi-seal) · outside → review
  - [bazi/indirect-seal](https://prcrecluse.github.io/fatepal/patterns/#bazi-indirect-seal) · review → outside
  - [ziwei/visible-hidden-lu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-visible-hidden-lu) · matched → miss
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon) · matched → miss
  - [ziwei/sun-gate](https://prcrecluse.github.io/fatepal/patterns/#ziwei-sun-gate) · miss → matched
  - [ziwei/companion-beam](https://prcrecluse.github.io/fatepal/patterns/#ziwei-companion-beam) · matched → miss
  - [ziwei/lu-horse](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lu-horse) · matched → miss
- [FPX-015](https://prcrecluse.github.io/fatepal/patterns/#FPX-015) · Day boundary · 8 / 147 changed
  - [bazi/indirect-wealth](https://prcrecluse.github.io/fatepal/patterns/#bazi-indirect-wealth) · review → outside
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/patterns/#bazi-hurting) · outside → match
  - [ziwei/gate-machine-mao](https://prcrecluse.github.io/fatepal/patterns/#ziwei-gate-machine-mao) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-successive-limits) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/fire-greedy-seated](https://prcrecluse.github.io/fatepal/patterns/#ziwei-fire-greedy-seated) · matched → miss
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/patterns/#ziwei-emperor-life) · matched → miss
  - [ziwei/born-lu-wealth](https://prcrecluse.github.io/fatepal/patterns/#ziwei-born-lu-wealth) · matched → miss
- [FPX-016](https://prcrecluse.github.io/fatepal/patterns/#FPX-016) · Day boundary · 5 / 147 changed
  - [bazi/peer](https://prcrecluse.github.io/fatepal/patterns/#bazi-peer) · match → outside
  - [bazi/rob](https://prcrecluse.github.io/fatepal/patterns/#bazi-rob) · outside → match
  - [ziwei/lights-at-home](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lights-at-home) · miss → matched
  - [ziwei/brocade](https://prcrecluse.github.io/fatepal/patterns/#ziwei-brocade) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · miss → matched
- [FPX-017](https://prcrecluse.github.io/fatepal/patterns/#FPX-017) · Day boundary · 6 / 147 changed
  - [bazi/food](https://prcrecluse.github.io/fatepal/patterns/#bazi-food) · review → outside
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/patterns/#bazi-hurting) · outside → review
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-successive-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon-three) · miss → matched
- [FPX-018](https://prcrecluse.github.io/fatepal/patterns/#FPX-018) · Day boundary · 8 / 147 changed
  - [bazi/wealth](https://prcrecluse.github.io/fatepal/patterns/#bazi-wealth) · review → outside
  - [bazi/indirect-wealth](https://prcrecluse.github.io/fatepal/patterns/#bazi-indirect-wealth) · outside → review
  - [ziwei/seven-kill-north](https://prcrecluse.github.io/fatepal/patterns/#ziwei-seven-kill-north) · matched → miss
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · matched → miss
- [FPX-019](https://prcrecluse.github.io/fatepal/patterns/#FPX-019) · Day boundary · 9 / 147 changed
  - [bazi/seal](https://prcrecluse.github.io/fatepal/patterns/#bazi-seal) · match → outside
  - [bazi/indirect-seal](https://prcrecluse.github.io/fatepal/patterns/#bazi-indirect-seal) · outside → match
  - [bazi/transform-earth](https://prcrecluse.github.io/fatepal/patterns/#bazi-transform-earth) · outside → review
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/patterns/#ziwei-emperor-treasury-court) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/lian-kill-blade](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lian-kill-blade) · miss → matched
  - [ziwei/born-lu-wealth](https://prcrecluse.github.io/fatepal/patterns/#ziwei-born-lu-wealth) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon-three) · matched → miss
- [FPX-020](https://prcrecluse.github.io/fatepal/patterns/#FPX-020) · Day boundary · 5 / 147 changed
  - [bazi/food](https://prcrecluse.github.io/fatepal/patterns/#bazi-food) · outside → match
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/patterns/#bazi-hurting) · match → outside
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/patterns/#ziwei-emperor-life) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon-three) · matched → miss
- [FPX-021](https://prcrecluse.github.io/fatepal/patterns/#FPX-021) · Day boundary · 10 / 147 changed
  - [bazi/indirect-seal](https://prcrecluse.github.io/fatepal/patterns/#bazi-indirect-seal) · outside → review
  - [bazi/rob](https://prcrecluse.github.io/fatepal/patterns/#bazi-rob) · match → outside
  - [ziwei/moon-at-zi-property](https://prcrecluse.github.io/fatepal/patterns/#ziwei-moon-at-zi-property) · miss → matched
  - [ziwei/lianzhen-void](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lianzhen-void) · miss → matched
  - [ziwei/broken-army-fallen](https://prcrecluse.github.io/fatepal/patterns/#ziwei-broken-army-fallen) · miss → matched
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/sun-beam-at-mao](https://prcrecluse.github.io/fatepal/patterns/#ziwei-sun-beam-at-mao) · matched → miss
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/patterns/#ziwei-born-power-career) · miss → matched
- [FPX-022](https://prcrecluse.github.io/fatepal/patterns/#FPX-022) · Day boundary · 2 / 147 changed
  - [bazi/lu](https://prcrecluse.github.io/fatepal/patterns/#bazi-lu) · outside → match
  - [bazi/blade](https://prcrecluse.github.io/fatepal/patterns/#bazi-blade) · review → outside
- [FPX-023](https://prcrecluse.github.io/fatepal/patterns/#FPX-023) · Day boundary · 9 / 147 changed
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/patterns/#bazi-hurting) · review → outside
  - [bazi/peer](https://prcrecluse.github.io/fatepal/patterns/#bazi-peer) · outside → match
  - [bazi/dominant-earth](https://prcrecluse.github.io/fatepal/patterns/#bazi-dominant-earth) · outside → review
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/patterns/#ziwei-treasury-minister) · miss → matched
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon-three) · matched → miss
- [FPX-024](https://prcrecluse.github.io/fatepal/patterns/#FPX-024) · Day boundary · 7 / 147 changed
  - [bazi/indirect-seal](https://prcrecluse.github.io/fatepal/patterns/#bazi-indirect-seal) · outside → match
  - [bazi/rob](https://prcrecluse.github.io/fatepal/patterns/#bazi-rob) · match → outside
  - [bazi/dominant-water](https://prcrecluse.github.io/fatepal/patterns/#bazi-dominant-water) · review → outside
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/patterns/#ziwei-emperor-treasury-court) · matched → miss
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon) · miss → matched
  - [ziwei/lian-minister](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lian-minister) · matched → miss
- [FPX-025](https://prcrecluse.github.io/fatepal/patterns/#FPX-025) · Solar time · 6 / 147 changed
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-opposite) · matched → miss
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/patterns/#ziwei-treasury-minister) · matched → miss
  - [ziwei/lu-two-malefics](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lu-two-malefics) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-successive-limits) · matched → miss
  - [ziwei/lu-horse](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lu-horse) · miss → matched
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-026](https://prcrecluse.github.io/fatepal/patterns/#FPX-026) · Solar time · 6 / 147 changed
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/patterns/#bazi-hurting) · review → match
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-opposite) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon) · matched → miss
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/patterns/#ziwei-emperor-life) · miss → matched
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-meet) · miss → matched
- [FPX-027](https://prcrecluse.github.io/fatepal/patterns/#FPX-027) · Solar time · 8 / 147 changed
  - [bazi/killings](https://prcrecluse.github.io/fatepal/patterns/#bazi-killings) · review → match
  - [ziwei/horse-void](https://prcrecluse.github.io/fatepal/patterns/#ziwei-horse-void) · matched → miss
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/patterns/#ziwei-horse-weary) · matched → miss
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/sun-gate](https://prcrecluse.github.io/fatepal/patterns/#ziwei-sun-gate) · miss → matched
  - [ziwei/blade-flanks-ji](https://prcrecluse.github.io/fatepal/patterns/#ziwei-blade-flanks-ji) · miss → matched
  - [ziwei/lu-horse](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lu-horse) · miss → matched
- [FPX-028](https://prcrecluse.github.io/fatepal/patterns/#FPX-028) · Solar time · 9 / 147 changed
  - [bazi/killings](https://prcrecluse.github.io/fatepal/patterns/#bazi-killings) · outside → match
  - [bazi/food](https://prcrecluse.github.io/fatepal/patterns/#bazi-food) · review → outside
  - [ziwei/seven-kill-north](https://prcrecluse.github.io/fatepal/patterns/#ziwei-seven-kill-north) · miss → matched
  - [ziwei/horse-void](https://prcrecluse.github.io/fatepal/patterns/#ziwei-horse-void) · miss → matched
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lights-obscured) · matched → miss
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/patterns/#ziwei-horse-weary) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon-three) · matched → miss
- [FPX-029](https://prcrecluse.github.io/fatepal/patterns/#FPX-029) · Solar time · 0 / 147 changed
- [FPX-030](https://prcrecluse.github.io/fatepal/patterns/#FPX-030) · Solar time · 4 / 147 changed
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-assistants-meet) · matched → miss
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/patterns/#ziwei-ke-power) · matched → miss
- [FPX-031](https://prcrecluse.github.io/fatepal/patterns/#FPX-031) · Solar time · 5 / 147 changed
  - [bazi/killings](https://prcrecluse.github.io/fatepal/patterns/#bazi-killings) · match → outside
  - [bazi/food](https://prcrecluse.github.io/fatepal/patterns/#bazi-food) · outside → review
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/patterns/#ziwei-treasury-minister) · miss → matched
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-assistants-meet) · miss → matched
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-032](https://prcrecluse.github.io/fatepal/patterns/#FPX-032) · Solar time · 0 / 147 changed
- [FPX-033](https://prcrecluse.github.io/fatepal/patterns/#FPX-033) · Solar time · 9 / 147 changed
  - [ziwei/sun-at-mao](https://prcrecluse.github.io/fatepal/patterns/#ziwei-sun-at-mao) · matched → miss
  - [ziwei/moon-at-hai](https://prcrecluse.github.io/fatepal/patterns/#ziwei-moon-at-hai) · matched → miss
  - [ziwei/three-transformations](https://prcrecluse.github.io/fatepal/patterns/#ziwei-three-transformations) · miss → matched
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/lu-horse](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lu-horse) · matched → miss
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/patterns/#ziwei-born-power-career) · miss → matched
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/patterns/#ziwei-ke-power) · miss → matched
- [FPX-034](https://prcrecluse.github.io/fatepal/patterns/#FPX-034) · Solar time · 10 / 147 changed
  - [bazi/transform-earth](https://prcrecluse.github.io/fatepal/patterns/#bazi-transform-earth) · outside → review
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-opposite) · miss → matched
  - [ziwei/horse-void](https://prcrecluse.github.io/fatepal/patterns/#ziwei-horse-void) · miss → matched
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lights-obscured) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/flanking-assistants](https://prcrecluse.github.io/fatepal/patterns/#ziwei-flanking-assistants) · miss → matched
  - [ziwei/literary-pair](https://prcrecluse.github.io/fatepal/patterns/#ziwei-literary-pair) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon-three) · miss → matched
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-meet) · miss → matched
- [FPX-035](https://prcrecluse.github.io/fatepal/patterns/#FPX-035) · Solar time · 0 / 147 changed
- [FPX-036](https://prcrecluse.github.io/fatepal/patterns/#FPX-036) · Solar time · 7 / 147 changed
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-opposite) · miss → matched
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/patterns/#ziwei-emperor-treasury-court) · miss → matched
  - [ziwei/jade-in-stone](https://prcrecluse.github.io/fatepal/patterns/#ziwei-jade-in-stone) · matched → miss
  - [ziwei/flanking-assistants](https://prcrecluse.github.io/fatepal/patterns/#ziwei-flanking-assistants) · miss → matched
  - [ziwei/flanking-fire-bell](https://prcrecluse.github.io/fatepal/patterns/#ziwei-flanking-fire-bell) · miss → matched
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-double-lu) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-meet) · miss → matched
- [FPX-037](https://prcrecluse.github.io/fatepal/patterns/#FPX-037) · Solar time · 0 / 147 changed
- [FPX-038](https://prcrecluse.github.io/fatepal/patterns/#FPX-038) · Solar time · 0 / 147 changed
- [FPX-039](https://prcrecluse.github.io/fatepal/patterns/#FPX-039) · Solar time · 8 / 147 changed
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/patterns/#ziwei-treasury-minister) · matched → miss
  - [ziwei/blade-temple](https://prcrecluse.github.io/fatepal/patterns/#ziwei-blade-temple) · miss → matched
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lights-obscured) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/patterns/#ziwei-emperor-life) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon-three) · miss → matched
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-assistants-meet) · miss → matched
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/patterns/#ziwei-ke-power) · miss → matched
- [FPX-040](https://prcrecluse.github.io/fatepal/patterns/#FPX-040) · Solar time · 11 / 147 changed
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-opposite) · miss → matched
  - [ziwei/seven-kill-north](https://prcrecluse.github.io/fatepal/patterns/#ziwei-seven-kill-north) · matched → miss
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/patterns/#ziwei-horse-weary) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/patterns/#ziwei-born-power-career) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon-three) · miss → matched
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-assistants-meet) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-meet) · miss → matched
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/patterns/#ziwei-ke-power) · matched → miss
- [FPX-041](https://prcrecluse.github.io/fatepal/patterns/#FPX-041) · Solar time · 0 / 147 changed
- [FPX-042](https://prcrecluse.github.io/fatepal/patterns/#FPX-042) · Solar time · 5 / 147 changed
  - [bazi/follow-wealth](https://prcrecluse.github.io/fatepal/patterns/#bazi-follow-wealth) · review → outside
  - [ziwei/lights-together](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lights-together) · miss → matched
  - [ziwei/sun-beam-literary-lu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-sun-beam-literary-lu) · miss → matched
  - [ziwei/bell-chang-tuo-wu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-bell-chang-tuo-wu) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-assistants-meet) · matched → miss
- [FPX-043](https://prcrecluse.github.io/fatepal/patterns/#FPX-043) · Solar time · 0 / 147 changed
- [FPX-044](https://prcrecluse.github.io/fatepal/patterns/#FPX-044) · Solar time · 0 / 147 changed
- [FPX-045](https://prcrecluse.github.io/fatepal/patterns/#FPX-045) · Solar time · 5 / 147 changed
  - [bazi/seal](https://prcrecluse.github.io/fatepal/patterns/#bazi-seal) · outside → match
  - [bazi/rob](https://prcrecluse.github.io/fatepal/patterns/#bazi-rob) · match → outside
  - [ziwei/hidden-literary](https://prcrecluse.github.io/fatepal/patterns/#ziwei-hidden-literary) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-046](https://prcrecluse.github.io/fatepal/patterns/#FPX-046) · Solar time · 9 / 147 changed
  - [bazi/blade](https://prcrecluse.github.io/fatepal/patterns/#bazi-blade) · match → review
  - [bazi/dominant-metal](https://prcrecluse.github.io/fatepal/patterns/#bazi-dominant-metal) · outside → review
  - [ziwei/horse-void](https://prcrecluse.github.io/fatepal/patterns/#ziwei-horse-void) · miss → matched
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/patterns/#ziwei-horse-weary) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/patterns/#ziwei-born-power-career) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-assistants-meet) · matched → miss
- [FPX-047](https://prcrecluse.github.io/fatepal/patterns/#FPX-047) · Solar time · 0 / 147 changed
- [FPX-048](https://prcrecluse.github.io/fatepal/patterns/#FPX-048) · Solar time · 0 / 147 changed
- [FPX-049](https://prcrecluse.github.io/fatepal/patterns/#FPX-049) · Repeated hour · 0 / 147 changed
- [FPX-050](https://prcrecluse.github.io/fatepal/patterns/#FPX-050) · Repeated hour · 0 / 147 changed
- [FPX-051](https://prcrecluse.github.io/fatepal/patterns/#FPX-051) · Repeated hour · 0 / 147 changed
- [FPX-052](https://prcrecluse.github.io/fatepal/patterns/#FPX-052) · Repeated hour · 0 / 147 changed
- [FPX-053](https://prcrecluse.github.io/fatepal/patterns/#FPX-053) · Repeated hour · 0 / 147 changed
- [FPX-054](https://prcrecluse.github.io/fatepal/patterns/#FPX-054) · Repeated hour · 2 / 147 changed
  - [western/irritation-triangle](https://prcrecluse.github.io/fatepal/patterns/#western-irritation-triangle) · matched → miss
  - [western/small-learning](https://prcrecluse.github.io/fatepal/patterns/#western-small-learning) · matched → miss
- [FPX-055](https://prcrecluse.github.io/fatepal/patterns/#FPX-055) · Repeated hour · 0 / 147 changed
- [FPX-056](https://prcrecluse.github.io/fatepal/patterns/#FPX-056) · Repeated hour · 0 / 147 changed
- [FPX-057](https://prcrecluse.github.io/fatepal/patterns/#FPX-057) · Repeated hour · 0 / 147 changed
- [FPX-058](https://prcrecluse.github.io/fatepal/patterns/#FPX-058) · Repeated hour · 0 / 147 changed
- [FPX-059](https://prcrecluse.github.io/fatepal/patterns/#FPX-059) · Repeated hour · 0 / 147 changed
- [FPX-060](https://prcrecluse.github.io/fatepal/patterns/#FPX-060) · Repeated hour · 0 / 147 changed
- [FPX-061](https://prcrecluse.github.io/fatepal/patterns/#FPX-061) · Repeated hour · 0 / 147 changed
- [FPX-062](https://prcrecluse.github.io/fatepal/patterns/#FPX-062) · Repeated hour · 0 / 147 changed
- [FPX-063](https://prcrecluse.github.io/fatepal/patterns/#FPX-063) · Repeated hour · 0 / 147 changed
- [FPX-064](https://prcrecluse.github.io/fatepal/patterns/#FPX-064) · Repeated hour · 0 / 147 changed
- [FPX-065](https://prcrecluse.github.io/fatepal/patterns/#FPX-065) · Repeated hour · 0 / 147 changed
- [FPX-066](https://prcrecluse.github.io/fatepal/patterns/#FPX-066) · Repeated hour · 0 / 147 changed
- [FPX-067](https://prcrecluse.github.io/fatepal/patterns/#FPX-067) · Repeated hour · 0 / 147 changed
- [FPX-068](https://prcrecluse.github.io/fatepal/patterns/#FPX-068) · Repeated hour · 0 / 147 changed
- [FPX-069](https://prcrecluse.github.io/fatepal/patterns/#FPX-069) · Repeated hour · 0 / 147 changed
- [FPX-070](https://prcrecluse.github.io/fatepal/patterns/#FPX-070) · Repeated hour · 0 / 147 changed
- [FPX-071](https://prcrecluse.github.io/fatepal/patterns/#FPX-071) · Repeated hour · 0 / 147 changed
- [FPX-072](https://prcrecluse.github.io/fatepal/patterns/#FPX-072) · Repeated hour · 0 / 147 changed
- [FPX-073](https://prcrecluse.github.io/fatepal/patterns/#FPX-073) · Hour branch · 6 / 147 changed
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-opposite) · miss → matched
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/patterns/#ziwei-treasury-minister) · miss → matched
  - [ziwei/lu-two-malefics](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lu-two-malefics) · matched → miss
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/lu-horse](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lu-horse) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-meet) · miss → matched
- [FPX-074](https://prcrecluse.github.io/fatepal/patterns/#FPX-074) · Hour branch · 6 / 147 changed
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/patterns/#bazi-hurting) · match → review
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-opposite) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon) · miss → matched
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/patterns/#ziwei-emperor-life) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-075](https://prcrecluse.github.io/fatepal/patterns/#FPX-075) · Hour branch · 8 / 147 changed
  - [bazi/killings](https://prcrecluse.github.io/fatepal/patterns/#bazi-killings) · match → review
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-opposite) · matched → miss
  - [ziwei/horse-void](https://prcrecluse.github.io/fatepal/patterns/#ziwei-horse-void) · miss → matched
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/patterns/#ziwei-horse-weary) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-assistants-meet) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-076](https://prcrecluse.github.io/fatepal/patterns/#FPX-076) · Hour branch · 9 / 147 changed
  - [bazi/killings](https://prcrecluse.github.io/fatepal/patterns/#bazi-killings) · match → outside
  - [bazi/food](https://prcrecluse.github.io/fatepal/patterns/#bazi-food) · outside → review
  - [ziwei/seven-kill-north](https://prcrecluse.github.io/fatepal/patterns/#ziwei-seven-kill-north) · matched → miss
  - [ziwei/horse-void](https://prcrecluse.github.io/fatepal/patterns/#ziwei-horse-void) · matched → miss
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lights-obscured) · miss → matched
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/patterns/#ziwei-horse-weary) · matched → miss
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon-three) · miss → matched
- [FPX-077](https://prcrecluse.github.io/fatepal/patterns/#FPX-077) · Hour branch · 10 / 147 changed
  - [bazi/seal](https://prcrecluse.github.io/fatepal/patterns/#bazi-seal) · outside → review
  - [bazi/rob](https://prcrecluse.github.io/fatepal/patterns/#bazi-rob) · match → outside
  - [ziwei/lights-flank-wealth](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lights-flank-wealth) · matched → miss
  - [ziwei/blade-temple](https://prcrecluse.github.io/fatepal/patterns/#ziwei-blade-temple) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon) · miss → matched
  - [ziwei/martial-greedy](https://prcrecluse.github.io/fatepal/patterns/#ziwei-martial-greedy) · matched → miss
  - [ziwei/fire-greedy-seated](https://prcrecluse.github.io/fatepal/patterns/#ziwei-fire-greedy-seated) · matched → miss
  - [ziwei/born-lu-wealth](https://prcrecluse.github.io/fatepal/patterns/#ziwei-born-lu-wealth) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-assistants-meet) · matched → miss
- [FPX-078](https://prcrecluse.github.io/fatepal/patterns/#FPX-078) · Hour branch · 4 / 147 changed
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-assistants-meet) · miss → matched
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/patterns/#ziwei-ke-power) · miss → matched
- [FPX-079](https://prcrecluse.github.io/fatepal/patterns/#FPX-079) · Hour branch · 5 / 147 changed
  - [bazi/killings](https://prcrecluse.github.io/fatepal/patterns/#bazi-killings) · outside → match
  - [bazi/food](https://prcrecluse.github.io/fatepal/patterns/#bazi-food) · review → outside
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/patterns/#ziwei-treasury-minister) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-assistants-meet) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-meet) · miss → matched
- [FPX-080](https://prcrecluse.github.io/fatepal/patterns/#FPX-080) · Hour branch · 3 / 147 changed
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/patterns/#ziwei-emperor-treasury-court) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon) · miss → matched
- [FPX-081](https://prcrecluse.github.io/fatepal/patterns/#FPX-081) · Hour branch · 6 / 147 changed
  - [ziwei/sun-at-mao](https://prcrecluse.github.io/fatepal/patterns/#ziwei-sun-at-mao) · miss → matched
  - [ziwei/moon-at-hai](https://prcrecluse.github.io/fatepal/patterns/#ziwei-moon-at-hai) · miss → matched
  - [ziwei/seven-kill-north](https://prcrecluse.github.io/fatepal/patterns/#ziwei-seven-kill-north) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/lu-horse](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lu-horse) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon-three) · miss → matched
- [FPX-082](https://prcrecluse.github.io/fatepal/patterns/#FPX-082) · Hour branch · 10 / 147 changed
  - [bazi/transform-earth](https://prcrecluse.github.io/fatepal/patterns/#bazi-transform-earth) · review → outside
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-opposite) · matched → miss
  - [ziwei/horse-void](https://prcrecluse.github.io/fatepal/patterns/#ziwei-horse-void) · matched → miss
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lights-obscured) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/flanking-assistants](https://prcrecluse.github.io/fatepal/patterns/#ziwei-flanking-assistants) · matched → miss
  - [ziwei/literary-pair](https://prcrecluse.github.io/fatepal/patterns/#ziwei-literary-pair) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon-three) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-083](https://prcrecluse.github.io/fatepal/patterns/#FPX-083) · Hour branch · 6 / 147 changed
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/flanking-void](https://prcrecluse.github.io/fatepal/patterns/#ziwei-flanking-void) · miss → matched
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/patterns/#ziwei-born-power-career) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon-three) · miss → matched
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-084](https://prcrecluse.github.io/fatepal/patterns/#FPX-084) · Hour branch · 7 / 147 changed
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-opposite) · matched → miss
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/patterns/#ziwei-emperor-treasury-court) · matched → miss
  - [ziwei/jade-in-stone](https://prcrecluse.github.io/fatepal/patterns/#ziwei-jade-in-stone) · miss → matched
  - [ziwei/flanking-assistants](https://prcrecluse.github.io/fatepal/patterns/#ziwei-flanking-assistants) · matched → miss
  - [ziwei/flanking-fire-bell](https://prcrecluse.github.io/fatepal/patterns/#ziwei-flanking-fire-bell) · matched → miss
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-double-lu) · miss → matched
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-085](https://prcrecluse.github.io/fatepal/patterns/#FPX-085) · Hour branch · 8 / 147 changed
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-opposite) · matched → miss
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lights-obscured) · matched → miss
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/patterns/#ziwei-wind-cloud) · matched → miss
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon-three) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-086](https://prcrecluse.github.io/fatepal/patterns/#FPX-086) · Hour branch · 4 / 147 changed
  - [bazi/indirect-seal](https://prcrecluse.github.io/fatepal/patterns/#bazi-indirect-seal) · match → review
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/patterns/#ziwei-emperor-treasury-court) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon) · miss → matched
- [FPX-087](https://prcrecluse.github.io/fatepal/patterns/#FPX-087) · Hour branch · 8 / 147 changed
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/patterns/#ziwei-treasury-minister) · miss → matched
  - [ziwei/blade-temple](https://prcrecluse.github.io/fatepal/patterns/#ziwei-blade-temple) · matched → miss
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lights-obscured) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/patterns/#ziwei-emperor-life) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon-three) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-assistants-meet) · matched → miss
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/patterns/#ziwei-ke-power) · matched → miss
- [FPX-088](https://prcrecluse.github.io/fatepal/patterns/#FPX-088) · Hour branch · 11 / 147 changed
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-opposite) · matched → miss
  - [ziwei/seven-kill-north](https://prcrecluse.github.io/fatepal/patterns/#ziwei-seven-kill-north) · miss → matched
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/patterns/#ziwei-horse-weary) · matched → miss
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/patterns/#ziwei-born-power-career) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon-three) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-assistants-meet) · miss → matched
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-meet) · matched → miss
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/patterns/#ziwei-ke-power) · miss → matched
- [FPX-089](https://prcrecluse.github.io/fatepal/patterns/#FPX-089) · Hour branch · 9 / 147 changed
  - [bazi/indirect-wealth](https://prcrecluse.github.io/fatepal/patterns/#bazi-indirect-wealth) · review → outside
  - [bazi/food](https://prcrecluse.github.io/fatepal/patterns/#bazi-food) · outside → match
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/patterns/#ziwei-emperor-treasury-court) · matched → miss
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/patterns/#ziwei-horse-weary) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon) · miss → matched
  - [ziwei/born-lu-wealth](https://prcrecluse.github.io/fatepal/patterns/#ziwei-born-lu-wealth) · miss → matched
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-assistants-meet) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-meet) · miss → matched
- [FPX-090](https://prcrecluse.github.io/fatepal/patterns/#FPX-090) · Hour branch · 5 / 147 changed
  - [bazi/follow-wealth](https://prcrecluse.github.io/fatepal/patterns/#bazi-follow-wealth) · outside → review
  - [ziwei/lights-together](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lights-together) · matched → miss
  - [ziwei/sun-beam-literary-lu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-sun-beam-literary-lu) · matched → miss
  - [ziwei/bell-chang-tuo-wu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-bell-chang-tuo-wu) · miss → matched
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-assistants-meet) · miss → matched
- [FPX-091](https://prcrecluse.github.io/fatepal/patterns/#FPX-091) · Hour branch · 12 / 147 changed
  - [bazi/seal](https://prcrecluse.github.io/fatepal/patterns/#bazi-seal) · review → outside
  - [bazi/rob](https://prcrecluse.github.io/fatepal/patterns/#bazi-rob) · outside → review
  - [ziwei/seven-kill-north](https://prcrecluse.github.io/fatepal/patterns/#ziwei-seven-kill-north) · miss → matched
  - [ziwei/punishment-prison](https://prcrecluse.github.io/fatepal/patterns/#ziwei-punishment-prison) · miss → matched
  - [ziwei/three-transformations](https://prcrecluse.github.io/fatepal/patterns/#ziwei-three-transformations) · matched → miss
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/patterns/#ziwei-wind-cloud) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/patterns/#ziwei-born-power-career) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon-three) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-assistants-meet) · matched → miss
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/patterns/#ziwei-ke-power) · matched → miss
- [FPX-092](https://prcrecluse.github.io/fatepal/patterns/#FPX-092) · Hour branch · 10 / 147 changed
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/patterns/#bazi-hurting) · match → review
  - [bazi/follow-output](https://prcrecluse.github.io/fatepal/patterns/#bazi-follow-output) · outside → review
  - [ziwei/lights-flank-wealth](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lights-flank-wealth) · miss → matched
  - [ziwei/brocade](https://prcrecluse.github.io/fatepal/patterns/#ziwei-brocade) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-double-lu) · miss → matched
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/patterns/#ziwei-emperor-life) · miss → matched
  - [ziwei/born-lu-wealth](https://prcrecluse.github.io/fatepal/patterns/#ziwei-born-lu-wealth) · miss → matched
- [FPX-093](https://prcrecluse.github.io/fatepal/patterns/#FPX-093) · Hour branch · 5 / 147 changed
  - [bazi/seal](https://prcrecluse.github.io/fatepal/patterns/#bazi-seal) · match → outside
  - [bazi/rob](https://prcrecluse.github.io/fatepal/patterns/#bazi-rob) · outside → match
  - [ziwei/hidden-literary](https://prcrecluse.github.io/fatepal/patterns/#ziwei-hidden-literary) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-nobles-meet) · miss → matched
- [FPX-094](https://prcrecluse.github.io/fatepal/patterns/#FPX-094) · Hour branch · 9 / 147 changed
  - [bazi/blade](https://prcrecluse.github.io/fatepal/patterns/#bazi-blade) · review → match
  - [bazi/dominant-metal](https://prcrecluse.github.io/fatepal/patterns/#bazi-dominant-metal) · review → outside
  - [ziwei/horse-void](https://prcrecluse.github.io/fatepal/patterns/#ziwei-horse-void) · matched → miss
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/patterns/#ziwei-horse-weary) · matched → miss
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/patterns/#ziwei-born-power-career) · miss → matched
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-assistants-meet) · miss → matched
- [FPX-095](https://prcrecluse.github.io/fatepal/patterns/#FPX-095) · Hour branch · 6 / 147 changed
  - [bazi/follow-output](https://prcrecluse.github.io/fatepal/patterns/#bazi-follow-output) · review → outside
  - [ziwei/hidden-literary](https://prcrecluse.github.io/fatepal/patterns/#ziwei-hidden-literary) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/patterns/#ziwei-double-lu) · matched → miss
  - [ziwei/assisting-pair](https://prcrecluse.github.io/fatepal/patterns/#ziwei-assisting-pair) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/patterns/#ziwei-assistants-meet) · matched → miss
- [FPX-096](https://prcrecluse.github.io/fatepal/patterns/#FPX-096) · Hour branch · 6 / 147 changed
  - [bazi/rob](https://prcrecluse.github.io/fatepal/patterns/#bazi-rob) · review → match
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/patterns/#ziwei-emperor-treasury-court) · miss → matched
  - [ziwei/lian-minister](https://prcrecluse.github.io/fatepal/patterns/#ziwei-lian-minister) · miss → matched
  - [ziwei/flanking-assistants](https://prcrecluse.github.io/fatepal/patterns/#ziwei-flanking-assistants) · matched → miss
  - [ziwei/flanking-fire-bell](https://prcrecluse.github.io/fatepal/patterns/#ziwei-flanking-fire-bell) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/patterns/#ziwei-machine-moon-three) · matched → miss
- [FPX-097](https://prcrecluse.github.io/fatepal/patterns/#FPX-097) · 15 minutes · 0 / 147 changed
- [FPX-098](https://prcrecluse.github.io/fatepal/patterns/#FPX-098) · 15 minutes · 0 / 147 changed
- [FPX-099](https://prcrecluse.github.io/fatepal/patterns/#FPX-099) · 15 minutes · 0 / 147 changed
- [FPX-100](https://prcrecluse.github.io/fatepal/patterns/#FPX-100) · 15 minutes · 0 / 147 changed
- [FPX-101](https://prcrecluse.github.io/fatepal/patterns/#FPX-101) · 15 minutes · 0 / 147 changed
- [FPX-102](https://prcrecluse.github.io/fatepal/patterns/#FPX-102) · 15 minutes · 0 / 147 changed
- [FPX-103](https://prcrecluse.github.io/fatepal/patterns/#FPX-103) · 15 minutes · 0 / 147 changed
- [FPX-104](https://prcrecluse.github.io/fatepal/patterns/#FPX-104) · 15 minutes · 0 / 147 changed
- [FPX-105](https://prcrecluse.github.io/fatepal/patterns/#FPX-105) · 15 minutes · 0 / 147 changed
- [FPX-106](https://prcrecluse.github.io/fatepal/patterns/#FPX-106) · 15 minutes · 0 / 147 changed
- [FPX-107](https://prcrecluse.github.io/fatepal/patterns/#FPX-107) · 15 minutes · 0 / 147 changed
- [FPX-108](https://prcrecluse.github.io/fatepal/patterns/#FPX-108) · 15 minutes · 0 / 147 changed
- [FPX-109](https://prcrecluse.github.io/fatepal/patterns/#FPX-109) · 15 minutes · 0 / 147 changed
- [FPX-110](https://prcrecluse.github.io/fatepal/patterns/#FPX-110) · 15 minutes · 0 / 147 changed
- [FPX-111](https://prcrecluse.github.io/fatepal/patterns/#FPX-111) · 15 minutes · 0 / 147 changed
- [FPX-112](https://prcrecluse.github.io/fatepal/patterns/#FPX-112) · 15 minutes · 0 / 147 changed
- [FPX-113](https://prcrecluse.github.io/fatepal/patterns/#FPX-113) · 15 minutes · 0 / 147 changed
- [FPX-114](https://prcrecluse.github.io/fatepal/patterns/#FPX-114) · 15 minutes · 0 / 147 changed
- [FPX-115](https://prcrecluse.github.io/fatepal/patterns/#FPX-115) · 15 minutes · 0 / 147 changed
- [FPX-116](https://prcrecluse.github.io/fatepal/patterns/#FPX-116) · 15 minutes · 0 / 147 changed
- [FPX-117](https://prcrecluse.github.io/fatepal/patterns/#FPX-117) · 15 minutes · 0 / 147 changed
- [FPX-118](https://prcrecluse.github.io/fatepal/patterns/#FPX-118) · 15 minutes · 0 / 147 changed
- [FPX-119](https://prcrecluse.github.io/fatepal/patterns/#FPX-119) · 15 minutes · 0 / 147 changed
- [FPX-120](https://prcrecluse.github.io/fatepal/patterns/#FPX-120) · 15 minutes · 0 / 147 changed
- [FPX-121](https://prcrecluse.github.io/fatepal/patterns/#FPX-121) · Latitude · 0 / 147 changed
- [FPX-122](https://prcrecluse.github.io/fatepal/patterns/#FPX-122) · Latitude · 0 / 147 changed
- [FPX-123](https://prcrecluse.github.io/fatepal/patterns/#FPX-123) · Latitude · 0 / 147 changed
- [FPX-124](https://prcrecluse.github.io/fatepal/patterns/#FPX-124) · Latitude · 0 / 147 changed
- [FPX-125](https://prcrecluse.github.io/fatepal/patterns/#FPX-125) · Latitude · 0 / 147 changed
- [FPX-126](https://prcrecluse.github.io/fatepal/patterns/#FPX-126) · Latitude · 0 / 147 changed
- [FPX-127](https://prcrecluse.github.io/fatepal/patterns/#FPX-127) · Latitude · 0 / 147 changed
- [FPX-128](https://prcrecluse.github.io/fatepal/patterns/#FPX-128) · Latitude · 0 / 147 changed
- [FPX-129](https://prcrecluse.github.io/fatepal/patterns/#FPX-129) · Latitude · 0 / 147 changed
- [FPX-130](https://prcrecluse.github.io/fatepal/patterns/#FPX-130) · Latitude · 0 / 147 changed
- [FPX-131](https://prcrecluse.github.io/fatepal/patterns/#FPX-131) · Latitude · 0 / 147 changed
- [FPX-132](https://prcrecluse.github.io/fatepal/patterns/#FPX-132) · Latitude · 0 / 147 changed
- [FPX-133](https://prcrecluse.github.io/fatepal/patterns/#FPX-133) · Latitude · 0 / 147 changed
- [FPX-134](https://prcrecluse.github.io/fatepal/patterns/#FPX-134) · Latitude · 0 / 147 changed
- [FPX-135](https://prcrecluse.github.io/fatepal/patterns/#FPX-135) · Latitude · 0 / 147 changed
- [FPX-136](https://prcrecluse.github.io/fatepal/patterns/#FPX-136) · Latitude · 0 / 147 changed
- [FPX-137](https://prcrecluse.github.io/fatepal/patterns/#FPX-137) · Latitude · 0 / 147 changed
- [FPX-138](https://prcrecluse.github.io/fatepal/patterns/#FPX-138) · Latitude · 0 / 147 changed
- [FPX-139](https://prcrecluse.github.io/fatepal/patterns/#FPX-139) · Latitude · 0 / 147 changed
- [FPX-140](https://prcrecluse.github.io/fatepal/patterns/#FPX-140) · Latitude · 0 / 147 changed
- [FPX-141](https://prcrecluse.github.io/fatepal/patterns/#FPX-141) · Latitude · 0 / 147 changed
- [FPX-142](https://prcrecluse.github.io/fatepal/patterns/#FPX-142) · Latitude · 0 / 147 changed
- [FPX-143](https://prcrecluse.github.io/fatepal/patterns/#FPX-143) · Latitude · 0 / 147 changed
- [FPX-144](https://prcrecluse.github.io/fatepal/patterns/#FPX-144) · Latitude · 0 / 147 changed
- [FPX-145](https://prcrecluse.github.io/fatepal/patterns/#FPX-145) · Longitude · 0 / 147 changed
- [FPX-146](https://prcrecluse.github.io/fatepal/patterns/#FPX-146) · Longitude · 0 / 147 changed
- [FPX-147](https://prcrecluse.github.io/fatepal/patterns/#FPX-147) · Longitude · 0 / 147 changed
- [FPX-148](https://prcrecluse.github.io/fatepal/patterns/#FPX-148) · Longitude · 0 / 147 changed
- [FPX-149](https://prcrecluse.github.io/fatepal/patterns/#FPX-149) · Longitude · 0 / 147 changed
- [FPX-150](https://prcrecluse.github.io/fatepal/patterns/#FPX-150) · Longitude · 0 / 147 changed
- [FPX-151](https://prcrecluse.github.io/fatepal/patterns/#FPX-151) · Longitude · 0 / 147 changed
- [FPX-152](https://prcrecluse.github.io/fatepal/patterns/#FPX-152) · Longitude · 0 / 147 changed
- [FPX-153](https://prcrecluse.github.io/fatepal/patterns/#FPX-153) · Longitude · 0 / 147 changed
- [FPX-154](https://prcrecluse.github.io/fatepal/patterns/#FPX-154) · Longitude · 0 / 147 changed
- [FPX-155](https://prcrecluse.github.io/fatepal/patterns/#FPX-155) · Longitude · 0 / 147 changed
- [FPX-156](https://prcrecluse.github.io/fatepal/patterns/#FPX-156) · Longitude · 0 / 147 changed
- [FPX-157](https://prcrecluse.github.io/fatepal/patterns/#FPX-157) · Longitude · 0 / 147 changed
- [FPX-158](https://prcrecluse.github.io/fatepal/patterns/#FPX-158) · Longitude · 0 / 147 changed
- [FPX-159](https://prcrecluse.github.io/fatepal/patterns/#FPX-159) · Longitude · 0 / 147 changed
- [FPX-160](https://prcrecluse.github.io/fatepal/patterns/#FPX-160) · Longitude · 0 / 147 changed
- [FPX-161](https://prcrecluse.github.io/fatepal/patterns/#FPX-161) · Longitude · 0 / 147 changed
- [FPX-162](https://prcrecluse.github.io/fatepal/patterns/#FPX-162) · Longitude · 0 / 147 changed
- [FPX-163](https://prcrecluse.github.io/fatepal/patterns/#FPX-163) · Longitude · 0 / 147 changed
- [FPX-164](https://prcrecluse.github.io/fatepal/patterns/#FPX-164) · Longitude · 0 / 147 changed
- [FPX-165](https://prcrecluse.github.io/fatepal/patterns/#FPX-165) · Longitude · 0 / 147 changed
- [FPX-166](https://prcrecluse.github.io/fatepal/patterns/#FPX-166) · Longitude · 0 / 147 changed
- [FPX-167](https://prcrecluse.github.io/fatepal/patterns/#FPX-167) · Longitude · 0 / 147 changed
- [FPX-168](https://prcrecluse.github.io/fatepal/patterns/#FPX-168) · Longitude · 0 / 147 changed

[Sources and licenses](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md) · FatePal · OpenFate Engineering · OpenFate · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

[English](https://prcrecluse.github.io/fatepal/patterns/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/patterns/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/patterns/index.md)
