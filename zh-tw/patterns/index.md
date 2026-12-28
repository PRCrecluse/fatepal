# 八字、紫微斗數與西洋占星格局查詢 · FatePal

怎麼看一張盤是否符合格局？

147 條規則中，有 139 條可以對照符合與明確不符的例子，逐項核對判定條件和原盤欄位。另有 6 條紫微規則只找到不符的例子，2 條需要當事人補充經歷。

[查詢規則](https://prcrecluse.github.io/fatepal/zh-tw/patterns/) · [比對 39 章報告](https://prcrecluse.github.io/fatepal/zh-tw/compare/)

## 差一分鐘，結果會變嗎？

1990 年 5 月 18 日 12:59，化火格的五項條件都符合。13:00 有一項不符，仍待確認。第三筆範例取 16:30，才判定為明確不符。三次都採 UTC+08:00、東經 120°、北緯 30°、女性設定、當地鐘錶時間及午夜換日。

168 組模擬盤中，有 106 條規則找到符合的範例。另選 81 個時刻，補上 33 條，其中 32 條只要差一分鐘，就能看到符合與明確不符兩種結果。每條規則的每種已知結果各取一筆，共 314 筆。範例經過挑選，無法據此推估實際比例或預測能力。

## 同一組的兩張盤有幾條判定不同？

168 組模擬盤中有 63 組至少一條判定有變動。455 次變動中，有 41 次是在待確認與不符之間切換。只比較是否符合，就會漏掉這 41 次。FPX-099 的上升點度數變了，147 條判定卻都相同。

[FPX-001](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-001) · [FPX-099](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-099)

[六種紫微格局在此排盤設定下為何沒有符合的範例](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-rules/index.md)

## 如何重算

在 FatePal 原始碼目錄使用 Node.js 20 以上版本執行 npm ci --ignore-scripts，再執行各項指令。FPX 範例也可用 MCP 工具 explain_pattern。補充的時刻只能在本機原始碼目錄重算。

欄位路徑從標示的原盤文件開始，未通過條件的路徑從指令輸出的最外層開始。頁面只列一個起始欄位，請查看所有條件再判讀。

西占範例採用太陽、月亮到冥王星共十個天體。相位圖形中，0°、60°、90°、120° 和 180° 的容許度為 6°，其餘角度為 2°。全盤分布另依各自的弧長和間隙判斷。

[JSON](https://prcrecluse.github.io/fatepal/patterns/index.json) · [JSON 結構](https://prcrecluse.github.io/fatepal/patterns/index.schema.json) · [314 筆判定範例 · CSV](https://prcrecluse.github.io/fatepal/patterns/states.csv) · [314 份完整輸出 · JSONL](https://prcrecluse.github.io/fatepal/patterns/replays.jsonl) · [49,392 筆判定結果 · JSON](https://prcrecluse.github.io/fatepal/patterns/outcomes.json) · [455 次狀態變動 · CSV](https://prcrecluse.github.io/fatepal/patterns/changes.csv) · [273 次 MCP 呼叫 · JSONL](https://prcrecluse.github.io/fatepal/patterns/requests.jsonl)

## [八字 · 正官格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-officer)

Direct Officer · officer

月令須先取此格。年干、月干、時干之中，至少有一干屬財或印，且三干均不可見傷官或七殺。若月令符合而其餘條件未全數通過，判為待確認。

原盤文件 · systems.bazi.chart

- 符合 (match) · [FPX-003 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-003) · 2004-02-29 23:21 · /fourPillars = "甲申 丙寅 己卯 甲子"
  - node src/cli.mjs case-rule FPX-003 b bazi officer
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/0 取月令為正官格
  - node src/cli.mjs case-rule FPX-001 a bazi officer
- 待確認 (review) · [FPX-059 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-059) · 2023-10-29 01:30 · /fourPillars = "癸卯 壬戌 庚申 丁丑" · 未通過的條件 /result/checks/1 年、月、時干取財或印，均未透
  - node src/cli.mjs case-rule FPX-059 a bazi officer

## [八字 · 七殺格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-killings)

Seven Killings · killings

月令須先取此格。年干、月干、時干之中，至少有一干屬食神或印，且三干均不可見正官。若月令符合而其餘條件未全數通過，判為待確認。

原盤文件 · systems.bazi.chart

- 符合 (match) · [FPX-003 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-003) · 2004-02-29 23:21 · /fourPillars = "甲申 丙寅 戊寅 甲子"
  - node src/cli.mjs case-rule FPX-003 a bazi killings
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/0 取月令為七殺格
  - node src/cli.mjs case-rule FPX-001 a bazi killings
- 待確認 (review) · [FPX-005 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-005) · 2003-05-06 23:47 · /fourPillars = "癸未 丁巳 庚辰 丙子" · 未通過的條件 /result/checks/1 年、月、時干取食神或印，均未透
  - node src/cli.mjs case-rule FPX-005 b bazi killings

## [八字 · 正財格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-wealth)

Direct Wealth · wealth

月令須先取此格。年干、月干、時干之中，至少有一干屬食傷或官殺，且三干均不可見比劫。若月令符合而其餘條件未全數通過，判為待確認。

原盤文件 · systems.bazi.chart

- 符合 (match) · [FPX-010 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-010) · 2008-10-11 23:52 · /fourPillars = "戊子 壬戌 乙酉 丙子"
  - node src/cli.mjs case-rule FPX-010 b bazi wealth
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/0 取月令為正財格
  - node src/cli.mjs case-rule FPX-001 a bazi wealth
- 待確認 (review) · [FPX-012 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-012) · 2010-12-13 23:18 · /fourPillars = "庚寅 戊子 戊戌 壬子" · 未通過的條件 /result/checks/2 查比劫，透出比肩
  - node src/cli.mjs case-rule FPX-012 b bazi wealth

## [八字 · 偏財格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-indirect-wealth)

Indirect Wealth · indirect-wealth

月令須先取此格。年干、月干、時干之中，至少有一干屬食傷或官殺，且三干均不可見比劫。若月令符合而其餘條件未全數通過，判為待確認。

原盤文件 · systems.bazi.chart

- 符合 (match) · [FPX-010 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-010) · 2008-10-11 23:52 · /fourPillars = "戊子 壬戌 甲申 丙子"
  - node src/cli.mjs case-rule FPX-010 a bazi indirect-wealth
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/0 取月令為偏財格
  - node src/cli.mjs case-rule FPX-001 a bazi indirect-wealth
- 待確認 (review) · [FPX-009 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-009) · 2007-09-10 23:39 · /fourPillars = "丁亥 己酉 丁未 壬子" · 未通過的條件 /result/checks/2 查比劫，透出比肩
  - node src/cli.mjs case-rule FPX-009 a bazi indirect-wealth

## [八字 · 正印格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-seal)

Direct Resource · seal

月令須先取此格。年干、月干、時干之中，至少有一干屬官殺，且三干均不可見財。若月令符合而其餘條件未全數通過，判為待確認。

原盤文件 · systems.bazi.chart

- 符合 (match) · [FPX-008 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-008) · 2006-08-09 23:26 · /fourPillars = "丙戌 丙申 辛未 戊子"
  - node src/cli.mjs case-rule FPX-008 b bazi seal
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/0 取月令為正印格
  - node src/cli.mjs case-rule FPX-001 a bazi seal
- 待確認 (review) · [FPX-005 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-005) · 2003-05-06 23:47 · /fourPillars = "癸未 丁巳 己卯 丙子" · 未通過的條件 /result/checks/1 年、月、時干取官殺，均未透
  - node src/cli.mjs case-rule FPX-005 a bazi seal

## [八字 · 偏印格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-indirect-seal)

Indirect Resource · indirect-seal

月令須先取此格。年干、月干、時干之中，至少有一干屬官殺，且三干均不可見財或食神。若月令符合而其餘條件未全數通過，判為待確認。

原盤文件 · systems.bazi.chart

- 符合 (match) · [FPX-019 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-019) · 2017-07-20 23:49 · /fourPillars = "丁酉 丁未 己酉 甲子"
  - node src/cli.mjs case-rule FPX-019 b bazi indirect-seal
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/0 取月令為偏印格
  - node src/cli.mjs case-rule FPX-001 a bazi indirect-seal
- 待確認 (review) · [FPX-014 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-014) · 2012-02-15 23:44 · /fourPillars = "壬辰 壬寅 丙午 庚子" · 未通過的條件 /result/checks/2 查財、食神，透出偏財
  - node src/cli.mjs case-rule FPX-014 a bazi indirect-seal

## [八字 · 食神格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-food)

Eating God · food

月令須先取此格。年干、月干、時干之中，至少有一干屬財或七殺，且三干均不可見偏印。若月令符合而其餘條件未全數通過，判為待確認。

原盤文件 · systems.bazi.chart

- 符合 (match) · [FPX-020 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-020) · 2018-08-02 23:02 · /fourPillars = "戊戌 己未 丁卯 庚子"
  - node src/cli.mjs case-rule FPX-020 b bazi food
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/0 取月令為食神格
  - node src/cli.mjs case-rule FPX-001 a bazi food
- 待確認 (review) · [FPX-007 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-007) · 2005-07-08 23:13 · /fourPillars = "乙酉 癸未 癸巳 甲子" · 未通過的條件 /result/checks/1 年、月、時干取財或七殺，均未透
  - node src/cli.mjs case-rule FPX-007 a bazi food

## [八字 · 傷官格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-hurting)

Hurting Officer · hurting

月令須先取此格。年干、月干、時干之中，至少有一干屬印或財，且三干均不可見正官。若月令符合而其餘條件未全數通過，判為待確認。

原盤文件 · systems.bazi.chart

- 符合 (match) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子"
  - node src/cli.mjs case-rule FPX-001 a bazi hurting
- 不符 (outside) · [FPX-001 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 甲子 甲子" · 未通過的條件 /result/checks/0 取月令為傷官格
  - node src/cli.mjs case-rule FPX-001 b bazi hurting
- 待確認 (review) · [FPX-002 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-002) · 2000-02-29 23:08 · /fourPillars = "庚辰 戊寅 丁巳 壬子" · 未通過的條件 /result/checks/2 查正官，透出正官
  - node src/cli.mjs case-rule FPX-002 a bazi hurting

## [八字 · 比肩月令](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-peer)

Peer in the month branch · peer

月令須先取此格。年干、月干、時干之中，至少有一干屬官殺、食傷或財。若月令符合而其餘條件未全數通過，判為待確認。

原盤文件 · systems.bazi.chart

- 符合 (match) · [FPX-002 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-002) · 2000-02-29 23:08 · /fourPillars = "庚辰 戊寅 戊午 壬子"
  - node src/cli.mjs case-rule FPX-002 b bazi peer
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/0 取月令為比肩月令
  - node src/cli.mjs case-rule FPX-001 a bazi peer
- 待確認 (review) · 本機補充範例 · 1990-01-24 10:59 · /fourPillars = "己巳 丁丑 己丑 己巳" · 未通過的條件 /result/checks/1 年、月、時干取官殺或食傷或財，均未透
  - node scripts/rule-index.mjs minute follow-dominant earlier peer

## [八字 · 月劫格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-rob)

Rob Wealth in the month branch · rob

月令須先取此格。年干、月干、時干之中，至少有一干屬官殺、食傷或財。若月令符合而其餘條件未全數通過，判為待確認。

原盤文件 · systems.bazi.chart

- 符合 (match) · [FPX-016 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-016) · 2014-04-17 23:10 · /fourPillars = "甲午 戊辰 己未 甲子"
  - node src/cli.mjs case-rule FPX-016 b bazi rob
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/0 取月令為月劫格
  - node src/cli.mjs case-rule FPX-001 a bazi rob
- 待確認 (review) · [FPX-007 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-007) · 2005-07-08 23:13 · /fourPillars = "乙酉 癸未 甲午 甲子" · 未通過的條件 /result/checks/1 年、月、時干取官殺或食傷或財，均未透
  - node src/cli.mjs case-rule FPX-007 b bazi rob

## [八字 · 建祿格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-lu)

Established Lu · lu

月令須先取此格。年干、月干、時干之中，至少有一干屬官殺、食傷或財。若月令符合而其餘條件未全數通過，判為待確認。

原盤文件 · systems.bazi.chart

- 符合 (match) · [FPX-001 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 甲子 甲子"
  - node src/cli.mjs case-rule FPX-001 b bazi lu
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/0 取月令為建祿格
  - node src/cli.mjs case-rule FPX-001 a bazi lu
- 待確認 (review) · 本機補充範例 · 1988-08-23 04:30 · /fourPillars = "戊辰 庚申 庚戌 戊寅" · 未通過的條件 /result/checks/1 年、月、時干取官殺或食傷或財，均未透
  - node scripts/rule-index.mjs minute dominant-metal third lu

## [八字 · 月刃格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-blade)

Month Blade · blade

月令須先取此格。年干、月干、時干之中，至少有一干屬官殺。若月令符合而其餘條件未全數通過，判為待確認。

原盤文件 · systems.bazi.chart

- 符合 (match) · [FPX-006 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-006) · 2004-06-07 23:00 · /fourPillars = "甲申 庚午 戊午 壬子"
  - node src/cli.mjs case-rule FPX-006 b bazi blade
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/0 取月令為月刃格
  - node src/cli.mjs case-rule FPX-001 a bazi blade
- 待確認 (review) · [FPX-022 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-022) · 2020-10-04 23:28 · /fourPillars = "庚子 乙酉 庚辰 戊子" · 未通過的條件 /result/checks/1 年、月、時干取官殺，均未透
  - node src/cli.mjs case-rule FPX-022 a bazi blade

## [八字 · 化木格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-transform-wood)

Transformation to Wood · transform-wood

丁壬兩字在四柱天干中各出現一次，一字是日干，另一字是月干或時干。月支本氣屬木，四支藏干都不能與日干同五行。除合伴外，年干、月干、時干都不能剋木。

原盤文件 · systems.bazi.chart

- 符合 (match) · 本機補充範例 · 1989-02-11 14:59 · /fourPillars = "己巳 丙寅 壬寅 丁未"
  - node scripts/rule-index.mjs minute transform-wood earlier
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/0 日干參與丁壬合
  - node src/cli.mjs case-rule FPX-001 a bazi transform-wood
- 待確認 (review) · 本機補充範例 · 1989-02-11 04:30 · /fourPillars = "己巳 丙寅 壬寅 壬寅" · 未通過的條件 /result/checks/1 合伴在月干或時干，兩字均無爭合
  - node scripts/rule-index.mjs minute transform-wood third

同一天的不同時刻 · 14:59 符合 / 15:00 不符 / 04:30 待確認 · node experiments/pattern-coverage/run.mjs transform-wood

## [八字 · 化火格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-transform-fire)

Transformation to Fire · transform-fire

戊癸兩字在四柱天干中各出現一次，一字是日干，另一字是月干或時干。月支本氣屬火，四支藏干都不能與日干同五行。除合伴外，年干、月干、時干都不能剋火。

原盤文件 · systems.bazi.chart

- 符合 (match) · 本機補充範例 · 1990-05-18 12:59 · /fourPillars = "庚午 辛巳 癸未 戊午"
  - node scripts/rule-index.mjs minute transform-fire earlier
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/1 合伴在月干或時干，兩字均無爭合
  - node src/cli.mjs case-rule FPX-001 a bazi transform-fire
- 待確認 (review) · 本機補充範例 · 1990-05-18 13:00 · /fourPillars = "庚午 辛巳 癸未 己未" · 未通過的條件 /result/checks/1 合伴在月干或時干，兩字均無爭合
  - node scripts/rule-index.mjs minute transform-fire later

同一天的不同時刻 · 12:59 符合 / 13:00 待確認 / 16:30 不符 · node experiments/pattern-coverage/run.mjs transform-fire

## [八字 · 化土格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-transform-earth)

Transformation to Earth · transform-earth

甲己兩字在四柱天干中各出現一次，一字是日干，另一字是月干或時干。月支本氣屬土，四支藏干都不能與日干同五行。除合伴外，年干、月干、時干都不能剋土。

原盤文件 · systems.bazi.chart

- 符合 (match) · [FPX-106 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-106) · 2008-10-11 09:22 · /fourPillars = "戊子 壬戌 甲申 己巳"
  - node src/cli.mjs case-rule FPX-106 a bazi transform-earth
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/0 日干參與甲己合
  - node src/cli.mjs case-rule FPX-001 a bazi transform-earth
- 待確認 (review) · [FPX-010 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-010) · 2008-10-11 23:52 · /fourPillars = "戊子 壬戌 甲申 丙子" · 未通過的條件 /result/checks/1 合伴在月干或時干，兩字均無爭合
  - node src/cli.mjs case-rule FPX-010 a bazi transform-earth

## [八字 · 化金格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-transform-metal)

Transformation to Metal · transform-metal

乙庚兩字在四柱天干中各出現一次，一字是日干，另一字是月干或時干。月支本氣屬金，四支藏干都不能與日干同五行。除合伴外，年干、月干、時干都不能剋金。

原盤文件 · systems.bazi.chart

- 符合 (match) · 本機補充範例 · 1978-08-11 09:00 · /fourPillars = "戊午 庚申 乙巳 辛巳"
  - node scripts/rule-index.mjs minute transform-metal later
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/0 日干參與乙庚合
  - node src/cli.mjs case-rule FPX-001 a bazi transform-metal
- 待確認 (review) · 本機補充範例 · 1978-08-11 00:30 · /fourPillars = "戊午 庚申 乙巳 丙子" · 未通過的條件 /result/checks/4 合伴以外無火干剋化神
  - node scripts/rule-index.mjs minute transform-metal third

同一天的不同時刻 · 08:59 不符 / 09:00 符合 / 00:30 待確認 · node experiments/pattern-coverage/run.mjs transform-metal

## [八字 · 化水格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-transform-water)

Transformation to Water · transform-water

丙辛兩字在四柱天干中各出現一次，一字是日干，另一字是月干或時干。月支本氣屬水，四支藏干都不能與日干同五行。除合伴外，年干、月干、時干都不能剋水。

原盤文件 · systems.bazi.chart

- 符合 (match) · 本機補充範例 · 1987-11-23 18:59 · /fourPillars = "丁卯 辛亥 丙子 丁酉"
  - node scripts/rule-index.mjs minute transform-water earlier
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/0 日干參與丙辛合
  - node src/cli.mjs case-rule FPX-001 a bazi transform-water
- 待確認 (review) · 本機補充範例 · 1987-11-23 00:30 · /fourPillars = "丁卯 辛亥 丙子 戊子" · 未通過的條件 /result/checks/4 合伴以外無土干剋化神
  - node scripts/rule-index.mjs minute transform-water third

同一天的不同時刻 · 18:59 符合 / 19:00 不符 / 00:30 待確認 · node experiments/pattern-coverage/run.mjs transform-water

## [八字 · 從財格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-follow-wealth)

Following Wealth · follow-wealth

年干、月干、時干加上四支本氣，共計七處。月支本氣屬財，七處中至少四處屬財。年干、月干、時干和所有藏干都不能有印星或比劫。

原盤文件 · systems.bazi.chart

- 符合 (match) · 本機補充範例 · 1987-06-22 14:59 · /fourPillars = "丁卯 丙午 壬寅 丁未"
  - node scripts/rule-index.mjs minute follow-wealth earlier
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/0 月支本氣屬財
  - node src/cli.mjs case-rule FPX-001 a bazi follow-wealth
- 待確認 (review) · [FPX-042 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-042) · 2016-06-19 11:32 · /fourPillars = "丙申 甲午 壬申 丙午" · 未通過的條件 /result/checks/2 年、月、時干及所有藏干均無印比
  - node src/cli.mjs case-rule FPX-042 a bazi follow-wealth

同一天的不同時刻 · 14:59 符合 / 15:00 不符 / 10:30 待確認 · node experiments/pattern-coverage/run.mjs follow-wealth

## [八字 · 從殺格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-follow-power)

Following Authority · Following Seven Killings · follow-power

年干、月干、時干加上四支本氣，共計七處。月支本氣屬官殺，七處中至少四處屬官殺，且七處都不能有食傷。正官、七殺合併計數。年干、月干、時干和所有藏干都不能有印星或比劫。

原盤文件 · systems.bazi.chart

- 符合 (match) · 本機補充範例 · 1967-07-18 11:00 · /fourPillars = "丁未 丁未 癸未 戊午"
  - node scripts/rule-index.mjs minute follow-power later
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/0 月支本氣屬官殺
  - node src/cli.mjs case-rule FPX-001 a bazi follow-power
- 待確認 (review) · [FPX-057 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-057) · 2021-10-31 01:30 · /fourPillars = "辛丑 戊戌 壬子 辛丑" · 未通過的條件 /result/checks/2 年、月、時干及所有藏干均無印比
  - node src/cli.mjs case-rule FPX-057 a bazi follow-power

同一天的不同時刻 · 10:59 不符 / 11:00 符合 / 02:30 待確認 · node experiments/pattern-coverage/run.mjs follow-power

## [八字 · 從兒格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-follow-output)

Following Output · follow-output

年干、月干、時干加上四支本氣，共計七處。月支本氣屬食傷，七處中至少四處屬食傷，另須至少一處屬財。年干、月干、時干和所有藏干都不能有印星或比劫。

原盤文件 · systems.bazi.chart

- 符合 (match) · 本機補充範例 · 1990-05-29 09:00 · /fourPillars = "庚午 辛巳 甲午 己巳"
  - node scripts/rule-index.mjs minute follow-output later
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/1 七處至少四處屬食傷，實見3處
  - node src/cli.mjs case-rule FPX-001 a bazi follow-output
- 待確認 (review) · [FPX-020 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-020) · 2018-08-02 23:02 · /fourPillars = "戊戌 己未 丙寅 庚子" · 未通過的條件 /result/checks/2 年、月、時干及所有藏干均無印比
  - node src/cli.mjs case-rule FPX-020 a bazi follow-output

同一天的不同時刻 · 08:59 不符 / 09:00 符合 / 12:30 待確認 · node experiments/pattern-coverage/run.mjs follow-output

## [八字 · 從勢格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-follow-mixed)

Following the prevailing flow · follow-mixed

年干、月干、時干加上四支本氣，共計七處。七處只取食傷、財和官殺，三類各出現一至三次。四支藏干都不能有印星或比劫。

原盤文件 · systems.bazi.chart

- 符合 (match) · 本機補充範例 · 1990-05-20 19:00 · /fourPillars = "庚午 辛巳 乙酉 丙戌"
  - node scripts/rule-index.mjs minute follow-mixed later
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/0 七處均屬食傷、財或官殺
  - node src/cli.mjs case-rule FPX-001 a bazi follow-mixed
- 待確認 (review) · 本機補充範例 · 1990-05-20 02:30 · /fourPillars = "庚午 辛巳 乙酉 丁丑" · 未通過的條件 /result/checks/2 其餘藏干無印比
  - node scripts/rule-index.mjs minute follow-mixed third

同一天的不同時刻 · 18:59 不符 / 19:00 符合 / 02:30 待確認 · node experiments/pattern-coverage/run.mjs follow-mixed

## [八字 · 從強格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-follow-strength)

Following strength · follow-strength

年干、月干、時干加上四支本氣，共計七處。月支本氣屬印星，七處全屬印星或比劫，其中至少四處屬印星。四支藏干都不能有正官或七殺。

原盤文件 · systems.bazi.chart

- 符合 (match) · 本機補充範例 · 1983-11-22 00:59 · /fourPillars = "癸亥 癸亥 甲寅 甲子"
  - node scripts/rule-index.mjs minute follow-strength earlier
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/0 月支本氣屬印
  - node src/cli.mjs case-rule FPX-001 a bazi follow-strength
- 待確認 (review) · [FPX-068 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-068) · 2024-04-07 01:45 · /fourPillars = "甲辰 戊辰 辛丑 己丑" · 未通過的條件 /result/checks/2 七處均屬印比
  - node src/cli.mjs case-rule FPX-068 a bazi follow-strength

同一天的不同時刻 · 00:59 符合 / 01:00 不符 / 04:30 待確認 · node experiments/pattern-coverage/run.mjs follow-strength

## [八字 · 從旺格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-follow-dominant)

Following the dominant phase · follow-dominant

年干、月干、時干加上四支本氣，共計七處。月支本氣屬比劫，七處全屬印星或比劫，其中至少四處屬比劫。四支藏干都不能有正官或七殺。

原盤文件 · systems.bazi.chart

- 符合 (match) · 本機補充範例 · 1990-01-24 10:59 · /fourPillars = "己巳 丁丑 己丑 己巳"
  - node scripts/rule-index.mjs minute follow-dominant earlier
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/0 月支本氣屬比劫
  - node src/cli.mjs case-rule FPX-001 a bazi follow-dominant
- 待確認 (review) · 本機補充範例 · 1990-01-24 02:30 · /fourPillars = "己巳 丁丑 己丑 乙丑" · 未通過的條件 /result/checks/2 七處均屬印比
  - node scripts/rule-index.mjs minute follow-dominant third

同一天的不同時刻 · 10:59 符合 / 11:00 不符 / 02:30 待確認 · node experiments/pattern-coverage/run.mjs follow-dominant

## [八字 · 曲直格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-dominant-wood)

Dominant Wood · dominant-wood

木日主，四支齊見亥卯未或寅卯辰，月支本氣屬木。年、月、時干無剋日主的五行。本版取條件較窄的一組命例。

原盤文件 · systems.bazi.chart

- 符合 (match) · 本機補充範例 · 1988-02-10 06:59 · /fourPillars = "戊辰 甲寅 乙未 己卯"
  - node scripts/rule-index.mjs minute dominant-wood earlier
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/0 日主屬木
  - node src/cli.mjs case-rule FPX-001 a bazi dominant-wood
- 待確認 (review) · [FPX-001 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 甲子 甲子" · 未通過的條件 /result/checks/1 四支齊見亥卯未或寅卯辰
  - node src/cli.mjs case-rule FPX-001 b bazi dominant-wood

同一天的不同時刻 · 06:59 符合 / 07:00 不符 / 00:30 待確認 · node experiments/pattern-coverage/run.mjs dominant-wood

## [八字 · 炎上格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-dominant-fire)

Dominant Fire · dominant-fire

火日主，四支齊見寅午戌或巳午未，月支本氣屬火。年、月、時干無剋日主的五行。本版取條件較窄的一組命例。

原盤文件 · systems.bazi.chart

- 符合 (match) · 本機補充範例 · 1979-05-19 11:00 · /fourPillars = "己未 己巳 丙戌 甲午"
  - node scripts/rule-index.mjs minute dominant-fire later
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/0 日主屬火
  - node src/cli.mjs case-rule FPX-001 a bazi dominant-fire
- 待確認 (review) · [FPX-030 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-030) · 2004-06-07 11:04 · /fourPillars = "甲申 庚午 丁巳 丙午" · 未通過的條件 /result/checks/1 四支齊見寅午戌或巳午未
  - node src/cli.mjs case-rule FPX-030 a bazi dominant-fire

同一天的不同時刻 · 10:59 不符 / 11:00 符合 / 00:30 待確認 · node experiments/pattern-coverage/run.mjs dominant-fire

## [八字 · 稼穡格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-dominant-earth)

Dominant Earth · dominant-earth

土日主，四支齊見辰戌丑未，月支本氣屬土。年、月、時干無剋日主的五行。本版取條件較窄的一組命例。

原盤文件 · systems.bazi.chart

- 符合 (match) · 本機補充範例 · 1980-01-26 07:00 · /fourPillars = "己未 丁丑 戊戌 丙辰"
  - node scripts/rule-index.mjs minute dominant-earth later
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/0 日主屬土
  - node src/cli.mjs case-rule FPX-001 a bazi dominant-earth
- 待確認 (review) · [FPX-013 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-013) · 2011-01-14 23:31 · /fourPillars = "庚寅 己丑 己巳 丙子" · 未通過的條件 /result/checks/1 四支齊見辰戌丑未
  - node src/cli.mjs case-rule FPX-013 a bazi dominant-earth

同一天的不同時刻 · 06:59 不符 / 07:00 符合 / 00:30 待確認 · node experiments/pattern-coverage/run.mjs dominant-earth

## [八字 · 從革格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-dominant-metal)

Dominant Metal · dominant-metal

金日主，四支齊見巳酉丑或申酉戌，月支本氣屬金。年、月、時干無剋日主的五行。本版取條件較窄的一組命例。

原盤文件 · systems.bazi.chart

- 符合 (match) · 本機補充範例 · 1988-08-23 18:59 · /fourPillars = "戊辰 庚申 庚戌 乙酉"
  - node scripts/rule-index.mjs minute dominant-metal earlier
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/0 日主屬金
  - node src/cli.mjs case-rule FPX-001 a bazi dominant-metal
- 待確認 (review) · [FPX-022 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-022) · 2020-10-04 23:28 · /fourPillars = "庚子 乙酉 庚辰 戊子" · 未通過的條件 /result/checks/1 四支齊見巳酉丑或申酉戌
  - node src/cli.mjs case-rule FPX-022 a bazi dominant-metal

同一天的不同時刻 · 18:59 符合 / 19:00 不符 / 04:30 待確認 · node experiments/pattern-coverage/run.mjs dominant-metal

## [八字 · 潤下格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-dominant-water)

Dominant Water · dominant-water

水日主，四支齊見申子辰或亥子丑，月支本氣屬水。年、月、時干無剋日主的五行。本版取條件較窄的一組命例。

原盤文件 · systems.bazi.chart

- 符合 (match) · 本機補充範例 · 1976-12-17 15:00 · /fourPillars = "丙辰 庚子 癸卯 庚申"
  - node scripts/rule-index.mjs minute dominant-water later
- 不符 (outside) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /fourPillars = "甲辰 丙寅 癸亥 甲子" · 未通過的條件 /result/checks/1 四支齊見申子辰或亥子丑
  - node src/cli.mjs case-rule FPX-001 a bazi dominant-water
- 待確認 (review) · [FPX-011 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-011) · 2009-11-12 23:05 · /fourPillars = "己丑 乙亥 壬戌 庚子" · 未通過的條件 /result/checks/3 其餘三干無土剋身
  - node src/cli.mjs case-rule FPX-011 b bazi dominant-water

同一天的不同時刻 · 14:59 不符 / 15:00 符合 / 00:30 待確認 · node experiments/pattern-coverage/run.mjs dominant-water

## [紫微斗數 · 財蔭夾印](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-wealth-shade-seal)

Wealth and Shelter flanking the Seal · wealth-shade-seal

先找天相，再看武曲與天梁是否各佔它隔壁一宮。命宮與田宅宮兩種取法都驗算。

天梁佔天相一側，十二種紫微起點都未把武曲排到另一側。

原盤文件 · openfate-ziwei-natal/1

- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/9/majorStars/0/name = "天相" · 未通過的條件 /result/checks/children/0/children/0 命 會齊 天相
  - node src/cli.mjs case-rule FPX-001 a ziwei wealth-shade-seal

## [紫微斗數 · 日月夾財](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lights-flank-wealth)

Sun and Moon flanking Wealth · lights-flank-wealth

武曲落命或財帛，兩鄰宮分見太陽和太陰。隔一宮以上就不能稱夾。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-044 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-044) · 2018-08-02 15:32 · /palaces/5/majorStars/0/name = "武曲"
  - node src/cli.mjs case-rule FPX-044 a ziwei lights-flank-wealth
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/name = "武曲" · 未通過的條件 /result/checks/children/0/children/0 命 會齊 武曲
  - node src/cli.mjs case-rule FPX-001 a ziwei lights-flank-wealth

## [紫微斗數 · 財祿夾馬](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-wealth-lu-horse)

Wealth and Lu flanking the Horse · wealth-lu-horse

天馬在命，武曲與祿存在它的前後鄰宮各守一邊。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · 本機補充範例 · 1987-05-11 00:59 · /palaces/3/minorStars/0/name = "天馬"
  - node scripts/rule-index.mjs minute wealth-lu-horse earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/name = "武曲" · 未通過的條件 /result/checks/children/1 命 分夾兩鄰 武曲 祿存
  - node src/cli.mjs case-rule FPX-001 a ziwei wealth-lu-horse

同一天的不同時刻 · 00:59 符合 / 01:00 不符 · node experiments/pattern-coverage/run.mjs wealth-lu-horse

## [紫微斗數 · 蔭印拱身](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-shade-seal-body)

Shelter and Seal supporting Body · shade-seal-body

身宮須落在田宅宮。天梁、天相都要落在身宮的兩個三合宮或對宮。身宮本身不能有地空、地劫、天空、截空、旬空。

命身相隔偶數步，田宅宮與命宮相隔三步。

原盤文件 · openfate-ziwei-natal/1

- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/name = "命宮" · 未通過的條件 /result/checks/children/0 身 同一宮 田宅
  - node src/cli.mjs case-rule FPX-001 a ziwei shade-seal-body

## [紫微斗數 · 日月照璧](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lights-at-home)

Sun and Moon at Home · 日月照壁 · lights-at-home

在田宅宮直接找太陽、太陰。兩星同度才成立。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-016 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-016) · 2014-04-17 23:10 · /palaces/5/majorStars/0/name = "太陽"
  - node src/cli.mjs case-rule FPX-016 b ziwei lights-at-home
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/name = "太陽" · 未通過的條件 /result/checks/children/0 田宅 會齊 太陽
  - node src/cli.mjs case-rule FPX-001 a ziwei lights-at-home

## [紫微斗數 · 金燦光輝](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-sun-at-noon)

Sun at Wu · sun-at-noon

命在午，太陽獨坐。獨坐只計十四主星，輔曜仍可同宮。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · 本機補充範例 · 1984-06-15 00:59 · /palaces/4/majorStars/0/name = "太陽"
  - node scripts/rule-index.mjs minute sun-at-noon earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/branch = "寅" · 未通過的條件 /result/checks/children/0 命 地支 午
  - node src/cli.mjs case-rule FPX-001 a ziwei sun-at-noon

同一天的不同時刻 · 00:59 符合 / 01:00 不符 · node experiments/pattern-coverage/run.mjs sun-at-noon

## [紫微斗數 · 日月夾命](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lights-flank-life)

Sun and Moon flanking Life · lights-flank-life

太陽與太陰分居命宮兩側的相鄰宮位。命宮須有左輔、右弼、文昌、文曲、天魁、天鉞或祿存之中的至少一顆，且不能有地空、地劫、天空、截空、旬空。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-013 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-013) · 2011-01-14 23:31 · /palaces/10/majorStars/0/name = "太陽"
  - node src/cli.mjs case-rule FPX-013 b ziwei lights-flank-life
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/name = "太陽" · 未通過的條件 /result/checks/children/0 命 分夾兩鄰 太陽 太陰
  - node src/cli.mjs case-rule FPX-001 a ziwei lights-flank-life

## [紫微斗數 · 日出扶桑](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-sun-at-mao)

Sun at Mao · 日照雷門 · 日照雷门 · sun-at-mao

太陽須在卯位，該宮是命宮或官祿宮皆可。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-033 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-033) · 2007-09-10 17:04 · /palaces/1/majorStars/0/name = "太陽"
  - node src/cli.mjs case-rule FPX-033 a ziwei sun-at-mao
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/name = "太陽" · 未通過的條件 /result/checks/children/0 太陽 地支 卯
  - node src/cli.mjs case-rule FPX-001 a ziwei sun-at-mao

## [紫微斗數 · 月落亥宮](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-moon-at-hai)

Moon at Hai · 月朗天門 · 月朗天门 · moon-at-hai

命宮的地支須是亥，太陰也須坐守命宮。這裡的亥指命宮地支，沒有要求出生月份為亥月。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-033 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-033) · 2007-09-10 17:04 · /palaces/9/majorStars/0/name = "太陰"
  - node src/cli.mjs case-rule FPX-033 a ziwei moon-at-hai
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/branch = "寅" · 未通過的條件 /result/checks/children/0 命 地支 亥
  - node src/cli.mjs case-rule FPX-001 a ziwei moon-at-hai

## [紫微斗數 · 月生滄海](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-moon-at-zi-property)

Moon at Zi in Home · moon-at-zi-property

田宅宮的地支須是子，太陰須坐守田宅宮。太陰在子位守命宮時，不符合這一條。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-021 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-021) · 2019-09-03 23:15 · /palaces/10/majorStars/1/name = "太陰"
  - node src/cli.mjs case-rule FPX-021 b ziwei moon-at-zi-property
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/branch = "巳" · 未通過的條件 /result/checks/children/0 田宅 地支 子
  - node src/cli.mjs case-rule FPX-001 a ziwei moon-at-zi-property

## [紫微斗數 · 輔弼拱主](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-assistants-emperor)

Assistants supporting Zi Wei · assistants-emperor

紫微守命，左輔右弼分夾或由兩個三合宮拱照。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · 本機補充範例 · 1984-03-03 04:59 · /palaces/11/majorStars/0/name = "紫微"
  - node scripts/rule-index.mjs minute assistants-emperor earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/majorStars/0/name = "紫微" · 未通過的條件 /result/checks/children/0 命 會齊 紫微
  - node src/cli.mjs case-rule FPX-001 a ziwei assistants-emperor

同一天的不同時刻 · 04:59 符合 / 05:00 不符 · node experiments/pattern-coverage/run.mjs assistants-emperor

## [紫微斗數 · 君臣慶會](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-court-assembly)

Gathering of the court · court-assembly

紫微、左輔、右弼三顆星都須坐守命宮。左輔與右弼只在命宮兩旁分夾時，不符合這一條。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · 本機補充範例 · 1984-05-06 20:59 · /palaces/5/majorStars/0/name = "紫微"
  - node scripts/rule-index.mjs minute court-assembly earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/majorStars/0/name = "紫微" · 未通過的條件 /result/checks/children/0 命 會齊 紫微
  - node src/cli.mjs case-rule FPX-001 a ziwei court-assembly

同一天的不同時刻 · 20:59 符合 / 21:00 不符 · node experiments/pattern-coverage/run.mjs court-assembly

## [紫微斗數 · 財印夾祿](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-wealth-seal-lu)

Wealth and Seal flanking Lu · wealth-seal-lu

本條的祿指祿存。祿存須在命宮或財帛宮，天梁、天相分別落在祿存左右相鄰的兩宮。

天相與天梁相鄰，分夾祿存的兩宮須相距兩步。

原盤文件 · openfate-ziwei-natal/1

- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/minorStars/0/name = "祿存" · 未通過的條件 /result/checks/children/1 祿存 分夾兩鄰 天梁 天相
  - node src/cli.mjs case-rule FPX-001 a ziwei wealth-seal-lu

## [紫微斗數 · 祿馬佩印](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lu-horse-seal)

Lu, Horse and Seal · lu-horse-seal

本版把「馬前」取地支順行下一宮。天馬與天相同宮，祿存須在該宮的下一支。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-045 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-045) · 2019-09-03 17:32 · /palaces/3/minorStars/0/name = "天馬"
  - node src/cli.mjs case-rule FPX-045 a ziwei lu-horse-seal
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/minorStars/1/name = "天馬" · 未通過的條件 /result/checks/children/0 天馬 會齊 天相
  - node src/cli.mjs case-rule FPX-001 a ziwei lu-horse-seal

## [紫微斗數 · 坐貴向貴](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-opposite)

Noble stars in opposition · 天乙拱命 · nobles-opposite

天魁、天鉞必須一顆坐命，另一顆在對宮。互換兩顆星的位置也成立。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-013 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-013) · 2011-01-14 23:31 · /palaces/11/minorStars/0/name = "天魁"
  - node src/cli.mjs case-rule FPX-013 a ziwei nobles-opposite
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/minorStars/0/name = "天魁" · 未通過的條件 /result/checks/children/0/children/0 命 會齊 天魁
  - node src/cli.mjs case-rule FPX-001 a ziwei nobles-opposite

## [紫微斗數 · 馬頭帶劍](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-horse-and-blade)

Horse and Blade · horse-and-blade

本條的「馬」指天馬，「劍」指擎羊，兩星須同守命宮。另有「馬頭帶箭（午宮式）」只查擎羊在午位守命。

按本版安星法逐一檢查六十組年干支，天馬與擎羊均未同宮。

原盤文件 · openfate-ziwei-natal/1

- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/1/minorStars/0/name = "擎羊" · 未通過的條件 /result/checks/children/1 命 會齊 擎羊
  - node src/cli.mjs case-rule FPX-001 a ziwei horse-and-blade

## [紫微斗數 · 七殺朝斗](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-seven-kill-north)

Qi Sha in Life at Yin, Shen, Zi or Wu · Qi Sha facing north · seven-kill-north

七殺須坐守命宮，命宮地支為寅、申、子、午之一。FPX-018 的 A 盤命宮在午，符合本條。判定只看星曜與地支，無須方位資料。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-018 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-018) · 2016-06-19 23:36 · /palaces/4/majorStars/0/name = "七殺"
  - node src/cli.mjs case-rule FPX-018 a ziwei seven-kill-north
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/1/name = "七殺" · 未通過的條件 /result/checks/children/0 命 會齊 七殺
  - node src/cli.mjs case-rule FPX-001 a ziwei seven-kill-north

## [紫微斗數 · 日月並明](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lights-both-bright)

Both lights bright · lights-both-bright

太陽須在巳，太陰須在酉，命宮在巳或酉皆可。這一條直接核對三個位置，沒有額外的亮度門檻。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-006 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-006) · 2004-06-07 23:00 · /palaces/3/majorStars/0/name = "太陽"
  - node src/cli.mjs case-rule FPX-006 b ziwei lights-both-bright
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/name = "太陽" · 未通過的條件 /result/checks/children/0 太陽 地支 巳
  - node src/cli.mjs case-rule FPX-001 a ziwei lights-both-bright

## [紫微斗數 · 明珠出海](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-pearl-at-sea)

Pearl at sea · pearl-at-sea

命宮在未，十四主星都不在命宮。太陽在卯，太陰在亥。這裡的空宮只看主星，命宮仍可有其他星曜。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · 本機補充範例 · 1984-06-29 00:59 · /palaces/5/majorStars = []
  - node scripts/rule-index.mjs minute pearl-at-sea earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/branch = "寅" · 未通過的條件 /result/checks/children/0 命 地支 未
  - node src/cli.mjs case-rule FPX-001 a ziwei pearl-at-sea

同一天的不同時刻 · 00:59 符合 / 01:00 不符 · node experiments/pattern-coverage/run.mjs pearl-at-sea

## [紫微斗數 · 日月同臨](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lights-together)

Sun and Moon together · 日月同宮 · 日月同宫 · lights-together

太陽與太陰同坐命宮，兩顆主星都必須出現在命宮清單。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-042 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-042) · 2016-06-19 11:32 · /palaces/11/majorStars/0/name = "太陽"
  - node src/cli.mjs case-rule FPX-042 b ziwei lights-together
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/name = "太陽" · 未通過的條件 /result/checks/children/0 命 會齊 太陽
  - node src/cli.mjs case-rule FPX-001 a ziwei lights-together

## [紫微斗數 · 刑囚夾印](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-punishment-prison)

Punishment and Prison · punishment-prison

廉貞與天刑須同在命宮，或同在身宮。格名雖有「夾」字，這一條以兩星同宮為準。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-043 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-043) · 2017-07-20 13:32 · /palaces/0/auxiliaryStars/4/name = "天刑"
  - node src/cli.mjs case-rule FPX-043 a ziwei punishment-prison
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/auxiliaryStars/3/name = "天刑" · 未通過的條件 /result/checks/children/0/children/0 命 會齊 天刑
  - node src/cli.mjs case-rule FPX-001 a ziwei punishment-prison

## [紫微斗數 · 科權祿拱](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-three-transformations)

Three transformations · 三奇嘉會 · 三奇嘉会 · 三奇加會 · 三奇加会 · three-transformations

將生年化科、化權、化祿定位，三者都要進命宮三方四正。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-033 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-033) · 2007-09-10 17:04 · /palaces/7/majorStars/0/transformation = "科"
  - node src/cli.mjs case-rule FPX-033 b ziwei three-transformations
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/transformation = "科" · 未通過的條件 /result/checks/children/0 命:四正 會齊 化科
  - node src/cli.mjs case-rule FPX-001 a ziwei three-transformations

## [紫微斗數 · 貪火相逢](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-fire-greedy)

Fire meeting Tan Lang · 火貪廟旺 · 火贪庙旺 · fire-greedy

貪狼與火星同守命宮，兩顆星的亮度各自須為廟或旺。另有「火貪同宮」只查兩星是否同守命宮。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · 本機補充範例 · 1984-10-01 08:59 · /palaces/4/majorStars/0/brightness = "旺"
  - node scripts/rule-index.mjs minute fire-greedy earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/majorStars/1/name = "貪狼" · 未通過的條件 /result/checks/children/0 命 會齊 貪狼
  - node src/cli.mjs case-rule FPX-001 a ziwei fire-greedy

同一天的不同時刻 · 08:59 符合 / 09:00 不符 · node experiments/pattern-coverage/run.mjs fire-greedy

## [紫微斗數 · 武曲守垣](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-martial-at-mao)

Wu Qu at Mao · 將星得地 · 将星得地 · martial-at-mao

武曲須坐命，命宮的地支須是卯。若武曲坐命而命宮落在其他地支，則不符合本條。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · 本機補充範例 · 1984-03-10 00:59 · /palaces/1/majorStars/0/name = "武曲"
  - node scripts/rule-index.mjs minute martial-at-mao earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/name = "武曲" · 未通過的條件 /result/checks/children/0 命 會齊 武曲
  - node src/cli.mjs case-rule FPX-001 a ziwei martial-at-mao

同一天的不同時刻 · 00:59 符合 / 01:00 不符 · node experiments/pattern-coverage/run.mjs martial-at-mao

## [紫微斗數 · 府相朝垣](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-treasury-minister)

Tian Fu and Tian Xiang · treasury-minister

採天府、天相分居財帛與官祿，兩宮分別從三合會命的讀法。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-005 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-005) · 2003-05-06 23:47 · /palaces/7/majorStars/0/name = "天府"
  - node src/cli.mjs case-rule FPX-005 a ziwei treasury-minister
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/5/majorStars/0/name = "天府" · 未通過的條件 /result/checks/children/0/children/0 財帛 會齊 天府
  - node src/cli.mjs case-rule FPX-001 a ziwei treasury-minister

## [紫微斗數 · 紫府朝垣](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-emperor-treasury-court)

Zi Wei and Tian Fu in attendance · emperor-treasury-court

紫微、天府兩星各自須在財帛宮、官祿宮或遷移宮。這三宮是命宮的兩個三合宮和對宮，不含命宮本身。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-002 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-002) · 2000-02-29 23:08 · /palaces/4/majorStars/0/name = "紫微"
  - node src/cli.mjs case-rule FPX-002 a ziwei emperor-treasury-court
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/majorStars/0/name = "紫微" · 未通過的條件 /result/checks/children/0 命:外會 會齊 紫微
  - node src/cli.mjs case-rule FPX-001 a ziwei emperor-treasury-court

## [紫微斗數 · 文星暗拱](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-hidden-literary)

Hidden literary stars · 昌曲夾命 · 昌曲夹命 · hidden-literary

本版把暗拱解為昌曲分夾命宮。文昌在前或文曲在前都可。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-045 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-045) · 2019-09-03 17:32 · /palaces/0/minorStars/0/name = "文昌"
  - node src/cli.mjs case-rule FPX-045 b ziwei hidden-literary
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/8/minorStars/1/name = "文昌" · 未通過的條件 /result/checks 命 分夾兩鄰 文昌 文曲
  - node src/cli.mjs case-rule FPX-001 a ziwei hidden-literary

## [紫微斗數 · 權祿生逢](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-power-lu-in-life)

Quan and Lu in Life · power-lu-in-life

兩顆帶生年權、祿的星同在命宮，並檢查各自亮度達廟旺。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · 本機補充範例 · 1987-12-24 00:59 · /palaces/10/majorStars/0/transformation = "權"
  - node scripts/rule-index.mjs minute power-lu-in-life earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/1/transformation = "權" · 未通過的條件 /result/checks/children/0 命 會齊 化權
  - node src/cli.mjs case-rule FPX-001 a ziwei power-lu-in-life

同一天的不同時刻 · 00:59 符合 / 01:00 不符 · node experiments/pattern-coverage/run.mjs power-lu-in-life

## [紫微斗數 · 羊刃入廟](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-blade-temple)

Blade in a strong position · blade-temple

命宮地支為辰、戌、丑、未之一，擎羊坐命。命宮三方四正須見左輔、右弼、文昌、文曲、天魁、天鉞或祿存之中的至少一顆。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-019 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-019) · 2017-07-20 23:49 · /palaces/5/minorStars/0/name = "擎羊"
  - node src/cli.mjs case-rule FPX-019 a ziwei blade-temple
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/branch = "寅" · 未通過的條件 /result/checks/children/0 命 地支 辰戌丑未
  - node src/cli.mjs case-rule FPX-001 a ziwei blade-temple

## [紫微斗數 · 巨機居卯](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-gate-machine-mao)

Ju Men and Tian Ji at Mao · gate-machine-mao

巨門與天機都須坐守命宮，命宮地支須是卯。兩星在其他地支同宮時，仍不符合本條。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-015 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-015) · 2013-03-16 23:57 · /palaces/1/majorStars/1/name = "巨門"
  - node src/cli.mjs case-rule FPX-015 b ziwei gate-machine-mao
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/8/majorStars/0/name = "巨門" · 未通過的條件 /result/checks/children/0 命 會齊 巨門
  - node src/cli.mjs case-rule FPX-001 a ziwei gate-machine-mao

## [紫微斗數 · 明祿暗祿](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-visible-hidden-lu)

Visible and hidden Lu · visible-hidden-lu

本版以命宮明見祿存或化祿，地支六合的暗合宮見另一祿。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-014 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-014) · 2012-02-15 23:44 · /palaces/0/majorStars/1/transformation = "祿"
  - node src/cli.mjs case-rule FPX-014 a ziwei visible-hidden-lu
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/0/transformation = "祿" · 未通過的條件 /result/checks/children/0/children/1 命:六合 會齊 化祿
  - node src/cli.mjs case-rule FPX-001 a ziwei visible-hidden-lu

## [紫微斗數 · 科明暗祿](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-visible-ke-hidden-lu)

Visible Ke and hidden Lu · visible-ke-hidden-lu

帶生年化科的星坐命宮。與命宮地支六合的宮位須有祿存，或有帶生年化祿的星。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · 本機補充範例 · 1984-11-04 00:59 · /palaces/9/majorStars/0/transformation = "科"
  - node scripts/rule-index.mjs minute visible-ke-hidden-lu earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/transformation = "科" · 未通過的條件 /result/checks/children/0 命 會齊 化科
  - node src/cli.mjs case-rule FPX-001 a ziwei visible-ke-hidden-lu

同一天的不同時刻 · 00:59 符合 / 01:00 不符 · node experiments/pattern-coverage/run.mjs visible-ke-hidden-lu

## [紫微斗數 · 金輿扶駕](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lights-emperor)

The lights and Zi Wei · lights-emperor

紫微須坐命宮，太陽與太陰須分居命宮左右相鄰的兩宮。

太陽與紫微相距三宮，本條要求相鄰。

原盤文件 · openfate-ziwei-natal/1

- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/majorStars/0/name = "紫微" · 未通過的條件 /result/checks/children/0 命 會齊 紫微
  - node src/cli.mjs case-rule FPX-001 a ziwei lights-emperor

## [紫微斗數 · 生不逢時](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lianzhen-void)

Lian Zhen and Void · lianzhen-void

只辨廉貞守命及空曜同宮的組合。古格名保留作檢索，盤面的辨認不涉及個人境遇。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-021 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-021) · 2019-09-03 23:15 · /palaces/7/majorStars/0/name = "廉貞"
  - node src/cli.mjs case-rule FPX-021 b ziwei lianzhen-void
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/0/name = "廉貞" · 未通過的條件 /result/checks/children/0 命 會齊 廉貞
  - node src/cli.mjs case-rule FPX-001 a ziwei lianzhen-void

## [紫微斗數 · 祿逢兩殺](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lu-two-malefics)

Lu with two challenging stars · lu-two-malefics

祿存守命，命宮還須有地空、地劫、天空、截空、旬空之中的至少一顆。命宮三方四正又須見擎羊、陀羅、火星、鈴星、地空、地劫之中的至少兩顆。地空或地劫坐命時，可同時計入兩項條件。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/minorStars/0/name = "祿存"
  - node src/cli.mjs case-rule FPX-001 a ziwei lu-two-malefics
- 不符 (miss) · [FPX-002 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-002) · 2000-02-29 23:08 · /palaces/6/minorStars/0/name = "祿存" · 未通過的條件 /result/checks/children/0 命 會齊 祿存
  - node src/cli.mjs case-rule FPX-002 a ziwei lu-two-malefics

## [紫微斗數 · 馬落空亡](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-horse-void)

Horse and Void · horse-void

先定位天馬，再查同一宮的空曜。可由盤面核對哪一顆空曜使條件成立。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/minorStars/1/name = "天馬"
  - node src/cli.mjs case-rule FPX-001 a ziwei horse-void
- 不符 (miss) · [FPX-002 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-002) · 2000-02-29 23:08 · /palaces/0/minorStars/0/name = "天馬" · 未通過的條件 /result/checks 天馬 至少一顆 地空 地劫 天空 截空 旬空
  - node src/cli.mjs case-rule FPX-002 a ziwei horse-void

## [紫微斗數 · 日月藏輝](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lights-obscured)

Obscured Sun and Moon · lights-obscured

以本命盤記錄的亮度為準，太陽與太陰都須落陷。巨門須在命宮、財帛宮、官祿宮或遷移宮。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-004 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-004) · 2020-02-29 23:34 · /palaces/7/majorStars/0/brightness = "陷"
  - node src/cli.mjs case-rule FPX-004 a ziwei lights-obscured
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/brightness = "旺" · 未通過的條件 /result/checks/children/0 太陽 亮度 陷
  - node src/cli.mjs case-rule FPX-001 a ziwei lights-obscured

## [紫微斗數 · 財與囚仇](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-wealth-prison)

Wealth and Prison · wealth-prison

逐宮找武曲、廉貞能否同守命或身。符合與否由安星實算。

武曲與廉貞相距四步，本條要求同宮。

原盤文件 · openfate-ziwei-natal/1

- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/name = "武曲" · 未通過的條件 /result/checks/children/0/children/0 命 會齊 武曲
  - node src/cli.mjs case-rule FPX-001 a ziwei wealth-prison

## [紫微斗數 · 一生孤貧](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-broken-army-fallen)

Po Jun in a weak position · broken-army-fallen

本條只核對破軍是否坐命且亮度為陷。「一生孤貧」是沿用的格名，不能據此推斷個人的財務或人際處境。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-021 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-021) · 2019-09-03 23:15 · /palaces/7/majorStars/1/brightness = "陷"
  - node src/cli.mjs case-rule FPX-021 b ziwei broken-army-fallen
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/1/name = "破軍" · 未通過的條件 /result/checks/children/0 命 會齊 破軍
  - node src/cli.mjs case-rule FPX-001 a ziwei broken-army-fallen

## [紫微斗數 · 君子在野](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-four-malefics)

Four challenging stars · four-malefics

以命宮或身宮為本宮，該宮須有至少一顆落陷的主星。再合看本宮、兩個三合宮和對宮，須會齊擎羊、陀羅、火星、鈴星。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · 本機補充範例 · 1984-06-12 02:59 · /palaces/1/minorStars/1/name = "擎羊"
  - node scripts/rule-index.mjs minute four-malefics earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/1/minorStars/0/name = "擎羊" · 未通過的條件 /result/checks/children/0/children/0 命:四正 會齊 擎羊 陀羅 火星 鈴星
  - node src/cli.mjs case-rule FPX-001 a ziwei four-malefics

同一天的不同時刻 · 02:59 符合 / 03:00 不符 · node experiments/pattern-coverage/run.mjs four-malefics

## [紫微斗數 · 兩重華蓋](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-two-lu-void)

Two Lu and Void · two-lu-void

祿存與帶生年化祿的星同守命宮，命宮還須有地空或地劫。「兩重華蓋」是格名，華蓋星本身並非判定條件。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · 本機補充範例 · 1984-05-07 06:59 · /palaces/0/majorStars/0/transformation = "祿"
  - node scripts/rule-index.mjs minute two-lu-void earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/0/transformation = "祿" · 未通過的條件 /result/checks/children/1 命 會齊 化祿
  - node src/cli.mjs case-rule FPX-001 a ziwei two-lu-void

同一天的不同時刻 · 06:59 符合 / 07:00 不符 · node experiments/pattern-coverage/run.mjs two-lu-void

## [紫微斗數 · 風雲際會](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-wind-cloud)

Wind and cloud · wind-cloud

命宮、身宮都須是弱宮。大限命宮的三方四正須見本命天馬，並見祿存或生年化祿。該大限內還須有至少一年的流年命宮符合相同條件。弱宮指沒有主星，或有主星落陷且沒有任何主星達廟或旺的宮位。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/decadeAges = [6,15]
  - node src/cli.mjs case-rule FPX-001 a ziwei wind-cloud
- 不符 (miss) · [FPX-001 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/decadeAges = [6,15] · 未通過的條件 /result/checks 命、身底盤偏弱，大限與其中某一流年的命宮四正都能會到本命祿馬。
  - node src/cli.mjs case-rule FPX-001 b ziwei wind-cloud

## [紫微斗數 · 錦上添花](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-brocade)

Brocade · brocade

大限命宮須為強宮，本宮還須有擎羊、陀羅、火星、鈴星、地空、地劫之中的至少一顆。強宮須有亮度為廟或旺的主星，且三方四正須見左輔、右弼、文昌、文曲、天魁、天鉞之中的至少一顆。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/decadeAges = [16,25]
  - node src/cli.mjs case-rule FPX-001 a ziwei brocade
- 不符 (miss) · [FPX-011 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-011) · 2009-11-12 23:05 · /palaces/8/decadeAges = [6,15] · 未通過的條件 /result/checks 同一大限見煞星守本位，也有廟旺主星與吉曜照會。
  - node src/cli.mjs case-rule FPX-011 a ziwei brocade

## [紫微斗數 · 祿衰馬困](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-horse-weary)

The weary horse · horse-weary

大限四正見七殺，本命祿存、天馬所在的宮位各見空曜。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/decadeAges = [16,25]
  - node src/cli.mjs case-rule FPX-001 a ziwei horse-weary
- 不符 (miss) · [FPX-002 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-002) · 2000-02-29 23:08 · /palaces/0/decadeAges = [5,14] · 未通過的條件 /result/checks 大限四正見七殺，本命祿存、天馬所在的宮位各見空曜。
  - node src/cli.mjs case-rule FPX-002 a ziwei horse-weary

## [紫微斗數 · 衣錦還鄉](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-return-in-glory)

Homecoming · return-in-glory

某個大限的命宮須在辰、戌、丑、未之一，且該大限結束時的虛歲須超過四十。還須有本人確認的少年受挫經歷。公開範例沒有這項資料，僅憑大限無法判定。

大限符合年齡和地支條件，仍缺少當事人對少年經歷的說明。

原盤文件 · openfate-ziwei-natal/1

- 待補經歷 (needs-input) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/8/decadeAges = [46,55]
  - node src/cli.mjs case-rule FPX-001 a ziwei return-in-glory

## [紫微斗數 · 步數無依](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-successive-limits)

Successive periods · successive-limits

相鄰兩個大限的命宮都須為弱宮。弱宮指沒有主星，或有主星落陷且沒有任何主星達廟或旺的宮位。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-002 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-002) · 2000-02-29 23:08 · /palaces/0/decadeAges = [5,14]
  - node src/cli.mjs case-rule FPX-002 b ziwei successive-limits
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/decadeAges = [6,15] · 未通過的條件 /result/checks 本版把「接限」讀作連續兩個大限均落弱宮，列出相鄰的兩段虛歲。
  - node src/cli.mjs case-rule FPX-001 a ziwei successive-limits

## [紫微斗數 · 水上駕星](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-water-stars)

Stars on water · water-stars

依本人逐年自評，尋找連續三個虛歲呈現「順、逆、順」或「逆、順、逆」的情形。若沒有連續三年的資料，則為待補經歷。

沒有連續三個虛歲的逐年評記。本條未引用本命盤欄位。

原盤文件 · openfate-ziwei-natal/1

- 待補經歷 (needs-input) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · 本例沒有引用欄位。
  - node src/cli.mjs case-rule FPX-001 a ziwei water-stars

## [紫微斗數 · 吉凶相伴](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits)

Mixed periods · mixed-limits

命宮須有主星，兩個相鄰大限的命宮依序為強宮、弱宮。強宮須有亮度為廟或旺的主星，且三方四正須見左輔、右弼、文昌、文曲、天魁、天鉞之中的至少一顆。弱宮指沒有主星，或有主星落陷且沒有任何主星達廟或旺的宮位。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-001 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/decadeAges = [6,15]
  - node src/cli.mjs case-rule FPX-001 b ziwei mixed-limits
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/decadeAges = [6,15] · 未通過的條件 /result/checks 本版檢查命有主星且連續兩個大限由強宮走入弱宮，列出涉及的宮位。
  - node src/cli.mjs case-rule FPX-001 a ziwei mixed-limits

## [紫微斗數 · 枯木逢春](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter)

Spring after winter · spring-after-winter

本命命宮須為弱宮。從第二個大限起，至少有一個大限的命宮須為強宮。弱宮指沒有主星，或有主星落陷且沒有任何主星達廟或旺的宮位。強宮須有亮度為廟或旺的主星，且三方四正須見左輔、右弼、文昌、文曲、天魁、天鉞之中的至少一顆。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/decadeAges = [16,25]
  - node src/cli.mjs case-rule FPX-001 a ziwei spring-after-winter
- 不符 (miss) · [FPX-001 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/decadeAges = [6,15] · 未通過的條件 /result/checks 本命命宮偏弱，後來某步大限行至廟旺主星並會吉的宮位。
  - node src/cli.mjs case-rule FPX-001 b ziwei spring-after-winter

## [紫微斗數 · 紫府同宮](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-emperor-treasury)

Zi Wei and Tian Fu together · emperor-treasury

命宮有紫微與天府同坐。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-001 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/majorStars/0/name = "紫微"
  - node src/cli.mjs case-rule FPX-001 b ziwei emperor-treasury
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/majorStars/0/name = "紫微" · 未通過的條件 /result/checks/children/0 命 會齊 紫微
  - node src/cli.mjs case-rule FPX-001 a ziwei emperor-treasury

## [紫微斗數 · 殺破狼](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf)

Qi Sha, Po Jun and Tan Lang · war-wolf

七殺、破軍、貪狼分布於命、財、官的三合結構。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-008 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-008) · 2006-08-09 23:26 · /palaces/2/majorStars/0/name = "七殺"
  - node src/cli.mjs case-rule FPX-008 a ziwei war-wolf
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/1/name = "七殺" · 未通過的條件 /result/checks/children/0 命:三合 會齊 七殺
  - node src/cli.mjs case-rule FPX-001 a ziwei war-wolf

## [紫微斗數 · 機月同梁](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon)

Tian Ji, Tai Yin, Tian Tong and Tian Liang · machine-moon

天機、太陰、天同、天梁四星都入命宮三方四正。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-002 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-002) · 2000-02-29 23:08 · /palaces/8/majorStars/0/name = "天機"
  - node src/cli.mjs case-rule FPX-002 b ziwei machine-moon
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/2/majorStars/0/name = "天同" · 未通過的條件 /result/checks/children/2 命:四正 會齊 天同
  - node src/cli.mjs case-rule FPX-001 a ziwei machine-moon

## [紫微斗數 · 陽梁昌祿](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-sun-beam-literary-lu)

Sun, Tian Liang, literary star and Lu · sun-beam-literary-lu

太陽、天梁、文昌、祿存四者都在命宮四正。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-002 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-002) · 2000-02-29 23:08 · /palaces/6/majorStars/0/name = "太陽"
  - node src/cli.mjs case-rule FPX-002 b ziwei sun-beam-literary-lu
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/10/majorStars/0/name = "天梁" · 未通過的條件 /result/checks/children/1 命:四正 會齊 天梁
  - node src/cli.mjs case-rule FPX-001 a ziwei sun-beam-literary-lu

## [紫微斗數 · 巨日同宮](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-sun-gate)

Sun and Ju Men together · sun-gate

太陽和巨門同守命宮。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-014 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-014) · 2012-02-15 23:44 · /palaces/0/majorStars/0/name = "太陽"
  - node src/cli.mjs case-rule FPX-014 b ziwei sun-gate
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/name = "太陽" · 未通過的條件 /result/checks/children/0 命 會齊 太陽
  - node src/cli.mjs case-rule FPX-001 a ziwei sun-gate

## [紫微斗數 · 石中隱玉](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-jade-in-stone)

Jade in stone · jade-in-stone

採子午巨門獨坐命，再查四正有生年祿、權或科的讀法。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-012 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-012) · 2010-12-13 23:18 · /palaces/2/majorStars/0/transformation = "祿"
  - node src/cli.mjs case-rule FPX-012 a ziwei jade-in-stone
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/8/majorStars/0/name = "巨門" · 未通過的條件 /result/checks/children/0 命 會齊 巨門
  - node src/cli.mjs case-rule FPX-001 a ziwei jade-in-stone

## [紫微斗數 · 武貪同行](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-martial-greedy)

Wu Qu and Tan Lang · 武貪格 · 武贪格 · martial-greedy

武曲、貪狼在命宮同度。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-077 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-077) · 2003-05-06 08:59 · /palaces/11/majorStars/0/name = "武曲"
  - node src/cli.mjs case-rule FPX-077 a ziwei martial-greedy
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/name = "武曲" · 未通過的條件 /result/checks/children/0 命 會齊 武曲
  - node src/cli.mjs case-rule FPX-001 a ziwei martial-greedy

## [紫微斗數 · 武殺同宮](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-martial-seven-kill)

Wu Qu and Qi Sha · martial-seven-kill

武曲、七殺同居命宮。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-113 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-113) · 2015-05-18 16:22 · /palaces/7/majorStars/0/name = "武曲"
  - node src/cli.mjs case-rule FPX-113 a ziwei martial-seven-kill
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/name = "武曲" · 未通過的條件 /result/checks/children/0 命 會齊 武曲
  - node src/cli.mjs case-rule FPX-001 a ziwei martial-seven-kill

## [紫微斗數 · 廉相同宮](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lian-minister)

Lian Zhen and Tian Xiang · lian-minister

廉貞與天相同守命宮。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-024 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-024) · 2022-12-06 23:54 · /palaces/10/majorStars/0/name = "廉貞"
  - node src/cli.mjs case-rule FPX-024 a ziwei lian-minister
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/0/name = "廉貞" · 未通過的條件 /result/checks/children/0 命 會齊 廉貞
  - node src/cli.mjs case-rule FPX-001 a ziwei lian-minister

## [紫微斗數 · 同梁同宮](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-companion-beam)

Tian Tong and Tian Liang · companion-beam

天同與天梁同守命宮。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-014 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-014) · 2012-02-15 23:44 · /palaces/0/majorStars/0/name = "天同"
  - node src/cli.mjs case-rule FPX-014 a ziwei companion-beam
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/2/majorStars/0/name = "天同" · 未通過的條件 /result/checks/children/0 命 會齊 天同
  - node src/cli.mjs case-rule FPX-001 a ziwei companion-beam

## [紫微斗數 · 火貪同宮](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-fire-greedy-seated)

Fire and Tan Lang together · 火貪格 · 火贪格 · fire-greedy-seated

火星與貪狼同守命宮即可，這一條沒有亮度門檻。「貪火相逢」另要求兩星的亮度各自達廟或旺。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-015 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-015) · 2013-03-16 23:57 · /palaces/1/majorStars/1/name = "貪狼"
  - node src/cli.mjs case-rule FPX-015 a ziwei fire-greedy-seated
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/majorStars/1/name = "貪狼" · 未通過的條件 /result/checks/children/0 命 會齊 貪狼
  - node src/cli.mjs case-rule FPX-001 a ziwei fire-greedy-seated

## [紫微斗數 · 鈴貪同宮](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-bell-greedy)

Bell and Tan Lang · 鈴貪格 · 铃贪格 · bell-greedy

鈴星、貪狼同守命宮，不以三方見鈴代替同宮。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-010 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-010) · 2008-10-11 23:52 · /palaces/8/minorStars/1/name = "鈴星"
  - node src/cli.mjs case-rule FPX-010 b ziwei bell-greedy
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/8/minorStars/2/name = "鈴星" · 未通過的條件 /result/checks/children/0 命 會齊 鈴星
  - node src/cli.mjs case-rule FPX-001 a ziwei bell-greedy

## [紫微斗數 · 左右夾命](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-flanking-assistants)

Assistants flanking Life · flanking-assistants

左輔、右弼分居命宮兩鄰。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-034 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-034) · 2008-10-11 19:04 · /palaces/10/minorStars/0/name = "左輔"
  - node src/cli.mjs case-rule FPX-034 b ziwei flanking-assistants
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/2/minorStars/0/name = "左輔" · 未通過的條件 /result/checks 命 分夾兩鄰 左輔 右弼
  - node src/cli.mjs case-rule FPX-001 a ziwei flanking-assistants

## [紫微斗數 · 魁鉞夾命](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-flanking-nobles)

Noble stars flanking Life · flanking-nobles

天魁、天鉞分居命宮兩鄰。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-115 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-115) · 2017-07-20 18:22 · /palaces/9/minorStars/0/name = "天魁"
  - node src/cli.mjs case-rule FPX-115 a ziwei flanking-nobles
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/minorStars/0/name = "天魁" · 未通過的條件 /result/checks 命 分夾兩鄰 天魁 天鉞
  - node src/cli.mjs case-rule FPX-001 a ziwei flanking-nobles

## [紫微斗數 · 火鈴夾命](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-flanking-fire-bell)

Fire and Bell flanking Life · flanking-fire-bell

火星、鈴星分居命宮兩鄰。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-036 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-036) · 2010-12-13 23:04 · /palaces/10/minorStars/2/name = "火星"
  - node src/cli.mjs case-rule FPX-036 b ziwei flanking-fire-bell
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/minorStars/2/name = "火星" · 未通過的條件 /result/checks 命 分夾兩鄰 火星 鈴星
  - node src/cli.mjs case-rule FPX-001 a ziwei flanking-fire-bell

## [紫微斗數 · 空劫夾命](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-flanking-void)

Void and Robbery flanking Life · flanking-void

地空、地劫分居命宮兩鄰。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-035 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-035) · 2009-11-12 21:04 · /palaces/10/minorStars/2/name = "地空"
  - node src/cli.mjs case-rule FPX-035 a ziwei flanking-void
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/9/minorStars/0/name = "地空" · 未通過的條件 /result/checks 命 分夾兩鄰 地空 地劫
  - node src/cli.mjs case-rule FPX-001 a ziwei flanking-void

## [紫微斗數 · 羊陀夾忌](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-blade-flanks-ji)

Blades flanking Ji · blade-flanks-ji

化忌在命，擎羊陀羅分居兩鄰。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-027 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-027) · 2004-02-29 05:04 · /palaces/0/majorStars/0/transformation = "忌"
  - node src/cli.mjs case-rule FPX-027 b ziwei blade-flanks-ji
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/transformation = "忌" · 未通過的條件 /result/checks/children/0 命 會齊 化忌
  - node src/cli.mjs case-rule FPX-001 a ziwei blade-flanks-ji

## [紫微斗數 · 雙祿朝垣](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-double-lu)

Two Lu in attendance · double-lu

祿存與生年化祿都進命宮四正。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-001 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/transformation = "祿"
  - node src/cli.mjs case-rule FPX-001 b ziwei double-lu
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/0/transformation = "祿" · 未通過的條件 /result/checks/children/1 命:四正 會齊 化祿
  - node src/cli.mjs case-rule FPX-001 a ziwei double-lu

## [紫微斗數 · 祿馬交馳](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lu-horse)

Lu and Horse · lu-horse

祿與天馬分坐命遷，或兩者同坐命宮。本版的祿取祿存或生年化祿。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/0/transformation = "祿"
  - node src/cli.mjs case-rule FPX-001 a ziwei lu-horse
- 不符 (miss) · [FPX-003 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-003) · 2004-02-29 23:21 · /palaces/0/minorStars/1/name = "天馬" · 未通過的條件 /result/checks/children/0/children/0 命 會齊 天馬
  - node src/cli.mjs case-rule FPX-003 a ziwei lu-horse

## [紫微斗數 · 馬頭帶箭（午宮式）](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-blade-at-noon)

Arrow at Wu · 馬頭帶箭 · 马头带箭 · blade-at-noon

午宮式只要求命宮在午、擎羊坐命，沒有天馬同宮的條件。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-018 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-018) · 2016-06-19 23:36 · /palaces/4/minorStars/1/name = "擎羊"
  - node src/cli.mjs case-rule FPX-018 a ziwei blade-at-noon
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/branch = "寅" · 未通過的條件 /result/checks/children/0 命 地支 午
  - node src/cli.mjs case-rule FPX-001 a ziwei blade-at-noon

## [紫微斗數 · 廉殺羊](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lian-kill-blade)

Lian Zhen, Qi Sha and Blade · lian-kill-blade

廉貞、七殺、擎羊三者同守命宮。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-019 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-019) · 2017-07-20 23:49 · /palaces/5/majorStars/0/name = "廉貞"
  - node src/cli.mjs case-rule FPX-019 b ziwei lian-kill-blade
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/0/name = "廉貞" · 未通過的條件 /result/checks/children/0 命 會齊 廉貞
  - node src/cli.mjs case-rule FPX-001 a ziwei lian-kill-blade

## [紫微斗數 · 巨火羊](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-gate-fire-blade)

Ju Men, Fire and Blade · gate-fire-blade

巨門、火星、擎羊三者同守命宮。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · 本機補充範例 · 1984-04-04 02:59 · /palaces/1/majorStars/1/name = "巨門"
  - node scripts/rule-index.mjs minute gate-fire-blade earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/8/majorStars/0/name = "巨門" · 未通過的條件 /result/checks/children/0 命 會齊 巨門
  - node src/cli.mjs case-rule FPX-001 a ziwei gate-fire-blade

同一天的不同時刻 · 02:59 符合 / 03:00 不符 · node experiments/pattern-coverage/run.mjs gate-fire-blade

## [紫微斗數 · 鈴昌陀武](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-bell-chang-tuo-wu)

Ling, Chang, Tuo and Wu · bell-chang-tuo-wu

採命宮四正會齊鈴星、文昌、陀羅、武曲的讀法。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-010 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-010) · 2008-10-11 23:52 · /palaces/8/minorStars/1/name = "鈴星"
  - node src/cli.mjs case-rule FPX-010 b ziwei bell-chang-tuo-wu
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/minorStars/1/name = "陀羅" · 未通過的條件 /result/checks/children/2 命:四正 會齊 陀羅
  - node src/cli.mjs case-rule FPX-001 a ziwei bell-chang-tuo-wu

## [紫微斗數 · 文桂文華](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-literary-pair)

Literary pair · literary-pair

文昌與文曲同守命宮。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-034 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-034) · 2008-10-11 19:04 · /palaces/11/minorStars/0/name = "文昌"
  - node src/cli.mjs case-rule FPX-034 b ziwei literary-pair
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/8/minorStars/1/name = "文昌" · 未通過的條件 /result/checks/children/0 命 會齊 文昌
  - node src/cli.mjs case-rule FPX-001 a ziwei literary-pair

## [紫微斗數 · 左右同宮](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-assisting-pair)

Both assistants together · assisting-pair

左輔與右弼同守命宮。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-095 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-095) · 2021-11-05 20:59 · /palaces/11/minorStars/0/name = "左輔"
  - node src/cli.mjs case-rule FPX-095 a ziwei assisting-pair
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/2/minorStars/0/name = "左輔" · 未通過的條件 /result/checks/children/0 命 會齊 左輔
  - node src/cli.mjs case-rule FPX-001 a ziwei assisting-pair

## [紫微斗數 · 日梁同宮](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-sun-beam-at-mao)

Tai Yang and Tian Liang in Life · Sun and Tian Liang at Mao · sun-beam-at-mao

太陽與天梁同守命宮即可。規則代號雖含 mao，判定不限定卯宮。FPX-021 的 A 盤命宮在酉，兩星同坐，仍符合本條。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-021 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-021) · 2019-09-03 23:15 · /palaces/7/majorStars/0/name = "太陽"
  - node src/cli.mjs case-rule FPX-021 a ziwei sun-beam-at-mao
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/4/majorStars/0/name = "太陽" · 未通過的條件 /result/checks/children/0 命 會齊 太陽
  - node src/cli.mjs case-rule FPX-001 a ziwei sun-beam-at-mao

## [紫微斗數 · 極向離明](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-emperor-noon)

Zi Wei at Wu · emperor-noon

命在午，紫微獨坐。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · 本機補充範例 · 1984-05-31 00:59 · /palaces/4/majorStars/0/name = "紫微"
  - node scripts/rule-index.mjs minute emperor-noon earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/branch = "寅" · 未通過的條件 /result/checks/children/0 命 地支 午
  - node src/cli.mjs case-rule FPX-001 a ziwei emperor-noon

同一天的不同時刻 · 00:59 符合 / 01:00 不符 · node experiments/pattern-coverage/run.mjs emperor-noon

## [紫微斗數 · 紫微入命](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-emperor-life)

Zi Wei in Life · emperor-life

直接查命宮的主星清單是否列有紫微。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-001 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/0/majorStars/0/name = "紫微"
  - node src/cli.mjs case-rule FPX-001 b ziwei emperor-life
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/7/majorStars/0/name = "紫微" · 未通過的條件 /result/checks 命 會齊 紫微
  - node src/cli.mjs case-rule FPX-001 a ziwei emperor-life

## [紫微斗數 · 化祿入財](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-born-lu-wealth)

Hua Lu in Wealth · born-lu-wealth

帶生年化祿的星坐財帛宮。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-011 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-011) · 2009-11-12 23:05 · /palaces/4/majorStars/0/transformation = "祿"
  - node src/cli.mjs case-rule FPX-011 a ziwei born-lu-wealth
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/majorStars/0/transformation = "祿" · 未通過的條件 /result/checks 財帛 會齊 化祿
  - node src/cli.mjs case-rule FPX-001 a ziwei born-lu-wealth

## [紫微斗數 · 化權入官](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-born-power-career)

Hua Quan in Career · born-power-career

帶生年化權的星坐官祿宮。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-009 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-009) · 2007-09-10 23:39 · /palaces/11/majorStars/0/transformation = "權"
  - node src/cli.mjs case-rule FPX-009 b ziwei born-power-career
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/1/transformation = "權" · 未通過的條件 /result/checks 官祿 會齊 化權
  - node src/cli.mjs case-rule FPX-001 a ziwei born-power-career

## [紫微斗數 · 機月同梁三星會](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon-three)

Three of the Ji Yue Tong Liang group · machine-moon-three

命宮四正恰有天機、太陰、天同、天梁其中三顆。四顆到齊另見機月同梁。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-003 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-003) · 2004-02-29 23:21 · /palaces/11/majorStars/0/name = "天機"
  - node src/cli.mjs case-rule FPX-003 b ziwei machine-moon-three
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/6/majorStars/0/name = "天機" · 未通過的條件 /result/checks/children/0 命:四正 至少 3 天機 太陰 天同 天梁
  - node src/cli.mjs case-rule FPX-001 a ziwei machine-moon-three

## [紫微斗數 · 輔弼同會](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-assistants-meet)

Meeting of the assistants · assistants-meet

左輔與右弼都在命宮四正。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-030 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-030) · 2004-06-07 11:04 · /palaces/5/minorStars/0/name = "左輔"
  - node src/cli.mjs case-rule FPX-030 a ziwei assistants-meet
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/2/minorStars/0/name = "左輔" · 未通過的條件 /result/checks 命:四正 會齊 左輔 右弼
  - node src/cli.mjs case-rule FPX-001 a ziwei assistants-meet

## [紫微斗數 · 魁鉞同會](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-meet)

Meeting of noble stars · nobles-meet

天魁與天鉞都在命宮四正。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-013 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-013) · 2011-01-14 23:31 · /palaces/11/minorStars/0/name = "天魁"
  - node src/cli.mjs case-rule FPX-013 a ziwei nobles-meet
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/11/minorStars/0/name = "天魁" · 未通過的條件 /result/checks 命:四正 會齊 天魁 天鉞
  - node src/cli.mjs case-rule FPX-001 a ziwei nobles-meet

## [紫微斗數 · 科權雙會](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-ke-power)

Ke and Quan around Life · Ke and Quan together · ke-power

帶生年化科和化權的星都須落在命宮三方四正，兩星可以分居不同宮位。FPX-009 的 B 盤化科在財帛宮，化權在官祿宮。

原盤文件 · openfate-ziwei-natal/1

- 符合 (matched) · [FPX-009 B](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-009) · 2007-09-10 23:39 · /palaces/3/majorStars/0/transformation = "科"
  - node src/cli.mjs case-rule FPX-009 b ziwei ke-power
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /palaces/3/majorStars/0/transformation = "科" · 未通過的條件 /result/checks 命:四正 會齊 化科 化權
  - node src/cli.mjs case-rule FPX-001 a ziwei ke-power

## [西洋占星 · 大三角](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-grand-trine)

Grand Trine · grand-trine

三顆天體兩兩成三分相。三組角距都須接近 120°，每一組與 120° 的差距都不能超過 6°。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-040 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-040) · 2014-04-17 07:32 · /positions/1/longitude = 227.3905117053639
  - node src/cli.mjs case-rule FPX-040 a western grand-trine
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通過的條件 /result/closest/checks/0 Moon · Venus 120°
  - node src/cli.mjs case-rule FPX-001 a western grand-trine

## [西洋占星 · T 三角](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-t-square)

T-Square · t-square

兩顆行星對分，同時與第三顆形成四分相。兩條 90° 的交點就是頂點。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-009 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-009) · 2007-09-10 23:39 · /positions/0/longitude = 167.55662038359674
  - node src/cli.mjs case-rule FPX-009 a western t-square
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通過的條件 /result/closest/checks/0 Moon · Mars 90°
  - node src/cli.mjs case-rule FPX-001 a western t-square

## [西洋占星 · 小三角](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-minor-grand-trine)

Minor Grand Trine · minor-grand-trine

兩顆行星相距約 120°，第三顆分別與它們形成 60°。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-002 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-002) · 2000-02-29 23:08 · /positions/1/longitude = 277.08016734668206
  - node src/cli.mjs case-rule FPX-002 a western minor-grand-trine
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/7/longitude = 49.56962139545669 · 未通過的條件 /result/closest/checks/0 Uranus · Neptune 60°
  - node src/cli.mjs case-rule FPX-001 a western minor-grand-trine

## [西洋占星 · 調停三角](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-wedge)

Wedge · wedge

先找到對分的兩端，第三顆行星要對其中一端成 60°、對另一端成 120°。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578
  - node src/cli.mjs case-rule FPX-001 a western wedge
- 不符 (miss) · [FPX-002 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-002) · 2000-02-29 23:08 · /positions/9/longitude = 252.83905573480706 · 未通過的條件 /result/closest/checks/0 Pluto · Neptune 60°
  - node src/cli.mjs case-rule FPX-002 a western wedge

## [西洋占星 · 大十字](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-grand-cross)

Grand Cross · grand-cross

四顆行星組成兩條對分軸與四條四分相。六條邊全部列入驗算。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-016 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-016) · 2014-04-17 23:10 · /positions/2/longitude = 18.32225938579643
  - node src/cli.mjs case-rule FPX-016 a western grand-cross
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通過的條件 /result/closest/checks/0 Moon · Uranus 90°
  - node src/cli.mjs case-rule FPX-001 a western grand-cross

## [西洋占星 · 風箏](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-kite)

Kite · kite

先找大三角，再找第四顆行星。它須對分其中一個頂點，並與另外兩個頂點各成 60°。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-040 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-040) · 2014-04-17 07:32 · /positions/5/longitude = 103.0748048050661
  - node src/cli.mjs case-rule FPX-040 a western kite
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通過的條件 /result/closest/checks/0 Moon · Uranus 120°
  - node src/cli.mjs case-rule FPX-001 a western kite

## [西洋占星 · 神祕矩形](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-mystic-rectangle)

Mystic Rectangle · mystic-rectangle

兩條對分軸構成對角線，四條外邊由兩個 60° 與兩個 120° 組成。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-051 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-051) · 2023-11-05 01:30 · /positions/2/longitude = 232.29945928315374
  - node src/cli.mjs case-rule FPX-051 a western mystic-rectangle
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通過的條件 /result/closest/checks/0 Moon · Pluto 60°
  - node src/cli.mjs case-rule FPX-001 a western mystic-rectangle

## [西洋占星 · 搖籃](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-cradle)

Cradle · cradle

四顆行星沿半圈排開。外側兩端對分，中間有三條 60° 邊與兩條 120° 邊。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-051 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-051) · 2023-11-05 01:30 · /positions/3/longitude = 176.57742284456265
  - node src/cli.mjs case-rule FPX-051 a western cradle
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通過的條件 /result/closest/checks/0 Moon · Pluto 60°
  - node src/cli.mjs case-rule FPX-001 a western cradle

## [西洋占星 · 大六分相](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-grand-sextile)

Grand Sextile · grand-sextile

六顆行星形成六角形。逐一檢查六條 60°、六條 120° 及三條 180° 的連線。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · 本機補充範例 · 2013-07-29 19:41 · /positions/1/longitude = 33.63270745669627
  - node scripts/rule-index.mjs minute grand-sextile later
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通過的條件 /result/closest/checks/0 Moon · Uranus 60°
  - node src/cli.mjs case-rule FPX-001 a western grand-sextile

同一天的不同時刻 · 19:40 不符 / 19:41 符合 · node experiments/pattern-coverage/run.mjs grand-sextile

## [西洋占星 · 上帝之指](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-yod)

Yod · yod

底邊是 60°，兩端各以 150° 接到同一顆頂點行星。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-006 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-006) · 2004-06-07 23:00 · /positions/1/longitude = 319.15445099755755
  - node src/cli.mjs case-rule FPX-006 a western yod
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/7/longitude = 49.56962139545669 · 未通過的條件 /result/closest/checks/0 Uranus · Neptune 60°
  - node src/cli.mjs case-rule FPX-001 a western yod

## [西洋占星 · 迴力鏢](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-boomerang)

Boomerang Yod · boomerang

兩顆天體形成 60°，再各與同一顆頂點天體形成 150°。第四顆天體與頂點相隔 180°。本條只檢查這四條連線。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · 本機補充範例 · 1983-06-14 15:23 · /positions/6/longitude = 207.96284631319213
  - node scripts/rule-index.mjs minute boomerang earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/7/longitude = 49.56962139545669 · 未通過的條件 /result/closest/checks/0 Uranus · Neptune 60°
  - node src/cli.mjs case-rule FPX-001 a western boomerang

同一天的不同時刻 · 15:23 符合 / 15:24 不符 · node experiments/pattern-coverage/run.mjs boomerang

## [西洋占星 · 雷神之鎚](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-thors-hammer)

Thor’s Hammer · thors-hammer

兩顆行星互成 90°，第三顆與兩端各成 135°。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-060 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-060) · 2024-10-27 01:30 · /positions/3/longitude = 251.1148683140625
  - node src/cli.mjs case-rule FPX-060 a western thors-hammer
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/0/longitude = 340.5515537629732 · 未通過的條件 /result/closest/checks/0 Sun · Uranus 90°
  - node src/cli.mjs case-rule FPX-001 a western thors-hammer

## [西洋占星 · 黃金指向](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-golden-yod)

Golden Yod · golden-yod

兩顆行星相距 72°，第三顆到兩端各為 144°。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-020 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-020) · 2018-08-02 23:02 · /positions/6/longitude = 273.47713287019974
  - node src/cli.mjs case-rule FPX-020 a western golden-yod
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/0/longitude = 340.5515537629732 · 未通過的條件 /result/closest/checks/0 Sun · Uranus 72°
  - node src/cli.mjs case-rule FPX-001 a western golden-yod

## [西洋占星 · 眼形三角](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-eye)

Eye · eye

一條 60° 底邊與兩條 30° 短邊形成窄三角。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-002 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-002) · 2000-02-29 23:08 · /positions/2/longitude = 342.37531588965896
  - node src/cli.mjs case-rule FPX-002 a western eye
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/8/longitude = 356.7314078085187 · 未通過的條件 /result/closest/checks/0 Neptune · Saturn 30°
  - node src/cli.mjs case-rule FPX-001 a western eye

## [西洋占星 · 刺激三角](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-irritation-triangle)

Irritation Triangle · irritation-triangle

沿對分軸找第三顆行星，兩端與它形成 30°、150°。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-006 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-006) · 2004-06-07 23:00 · /positions/3/longitude = 78.35328692431625
  - node src/cli.mjs case-rule FPX-006 a western irritation-triangle
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578 · 未通過的條件 /result/closest/checks/0 Jupiter · Neptune 30°
  - node src/cli.mjs case-rule FPX-001 a western irritation-triangle

## [西洋占星 · 小學習三角](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-small-learning)

Small Learning Triangle · small-learning

三條邊各為 30°、60°、90°。本版只辨幾何，不區分行星行進方向。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/4/longitude = 312.65644012240887
  - node src/cli.mjs case-rule FPX-001 a western small-learning
- 不符 (miss) · [FPX-003 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-003) · 2004-02-29 23:21 · /positions/8/longitude = 313.87803688911197 · 未通過的條件 /result/closest/checks/0 Neptune · Sun 30°
  - node src/cli.mjs case-rule FPX-003 a western small-learning

## [西洋占星 · 中學習三角（30° 式）](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-medium-learning)

Medium Learning Triangle · medium-learning

三顆天體的三組角距分別接近 30°、90°、120°。其中 30° 的容許度為 2°，其餘兩組為 6°。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-002 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-002) · 2000-02-29 23:08 · /positions/1/longitude = 277.08016734668206
  - node src/cli.mjs case-rule FPX-002 a western medium-learning
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/4/longitude = 312.65644012240887 · 未通過的條件 /result/closest/checks/2 Mars · Moon 90°
  - node src/cli.mjs case-rule FPX-001 a western medium-learning

## [西洋占星 · 學習三角（60° 式）](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-learning-60-90-150)

60–90–150 Learning Triangle · learning-60-90-150

這個三角由 60°、90°、150° 組成，與 30° 的一式分開辨認。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-002 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-002) · 2000-02-29 23:08 · /positions/6/longitude = 42.377215827041255
  - node src/cli.mjs case-rule FPX-002 a western learning-60-90-150
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/8/longitude = 356.7314078085187 · 未通過的條件 /result/closest/checks/1 Neptune · Moon 150°
  - node src/cli.mjs case-rule FPX-001 a western learning-60-90-150

## [西洋占星 · 尋索三角](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-search-triangle)

Search Triangle · search-triangle

兩顆行星相距 30°，第三顆分別離它們 120° 和 150°。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-002 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-002) · 2000-02-29 23:08 · /positions/6/longitude = 42.377215827041255
  - node src/cli.mjs case-rule FPX-002 a western search-triangle
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/8/longitude = 356.7314078085187 · 未通過的條件 /result/closest/checks/0 Neptune · Saturn 30°
  - node src/cli.mjs case-rule FPX-001 a western search-triangle

## [西洋占星 · 梯形](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-trapeze)

Trapeze · trapeze

四顆行星構成一條 60°、兩條 90°、一條 120° 與兩條 150°。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-019 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-019) · 2017-07-20 23:49 · /positions/1/longitude = 79.85024804062829
  - node src/cli.mjs case-rule FPX-019 a western trapeze
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通過的條件 /result/closest/checks/0 Moon · Uranus 120°
  - node src/cli.mjs case-rule FPX-001 a western trapeze

## [西洋占星 · 刺激矩形](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-irritation-rectangle)

Irritation Rectangle · irritation-rectangle

四顆天體形成兩組 180° 對分相。其餘四條連線中，兩條為 30°，另兩條為 150°。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · 本機補充範例 · 1962-10-21 20:52 · /positions/4/longitude = 124.9218975779628
  - node scripts/rule-index.mjs minute irritation-rectangle earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通過的條件 /result/closest/checks/0 Moon · Pluto 30°
  - node src/cli.mjs case-rule FPX-001 a western irritation-rectangle

同一天的不同時刻 · 20:52 符合 / 20:53 不符 · node experiments/pattern-coverage/run.mjs irritation-rectangle

## [西洋占星 · 奮進形](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-striving)

Striving Figure · striving

一對天體相隔 180°。其餘兩顆各與對分軸的同一端相隔 30°，與另一端相隔 150°，兩者彼此相隔 60°。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · 本機補充範例 · 1943-12-13 13:44 · /positions/2/longitude = 277.633167577982
  - node scripts/rule-index.mjs minute striving earlier
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通過的條件 /result/closest/checks/0 Moon · Uranus 150°
  - node src/cli.mjs case-rule FPX-001 a western striving

同一天的不同時刻 · 13:44 符合 / 13:45 不符 · node experiments/pattern-coverage/run.mjs striving

## [西洋占星 · 雙重調停形](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-double-ambivalence)

Double Ambivalence Figure · double-ambivalence

先找一對相隔 180° 的天體。第三顆與兩端各成 90°，第四顆與兩端分別成 60° 和 120°。第三顆與第四顆之間還須形成 150°。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-040 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-040) · 2014-04-17 07:32 · /positions/5/longitude = 103.0748048050661
  - node src/cli.mjs case-rule FPX-040 a western double-ambivalence
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通過的條件 /result/closest/checks/0 Moon · Uranus 120°
  - node src/cli.mjs case-rule FPX-001 a western double-ambivalence

## [西洋占星 · 大學習三角](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-large-learning)

Large Learning Triangle · large-learning

三條邊各為 90°、120°、150°。頂點互換後，仍以同一組行星計數。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-003 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-003) · 2004-02-29 23:21 · /positions/8/longitude = 313.87803688911197
  - node src/cli.mjs case-rule FPX-003 a western large-learning
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通過的條件 /result/closest/checks/1 Moon · Uranus 150°
  - node src/cli.mjs case-rule FPX-001 a western large-learning

## [西洋占星 · 五分相三角](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-quintile-triangle)

Quintile Triangle · quintile-triangle

兩條 72° 邊與一條 144° 邊。五分相與倍五分相共用小相位容許度。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-003 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-003) · 2004-02-29 23:21 · /positions/4/longitude = 46.74697062605571
  - node src/cli.mjs case-rule FPX-003 a western quintile-triangle
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通過的條件 /result/closest/checks/0 Moon · Pluto 72°
  - node src/cli.mjs case-rule FPX-001 a western quintile-triangle

## [西洋占星 · 五芒星](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-pentagram)

Grand Quintile · pentagram

五顆行星接近正五邊形，同時計入五條 72° 外邊與五條 144° 對角線。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · 本機補充範例 · 1909-04-08 18:23 · /positions/1/longitude = 226.6714893099138
  - node scripts/rule-index.mjs minute pentagram later
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/1/longitude = 216.40180013041652 · 未通過的條件 /result/closest/checks/0 Moon · Neptune 72°
  - node src/cli.mjs case-rule FPX-001 a western pentagram

同一天的不同時刻 · 18:22 不符 / 18:23 符合 · node experiments/pattern-coverage/run.mjs pentagram

## [西洋占星 · 同星座群星](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-sign-stellium)

Sign Stellium · sign-stellium

同一星座至少有三顆行星，可同時出現兩組。這條只查星座歸屬。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/0/sign = "Pisces"
  - node src/cli.mjs case-rule FPX-001 a western sign-stellium
- 不符 (miss) · [FPX-005 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-005) · 2003-05-06 23:47 · /positions/0/sign = "Taurus" · 未通過的條件 /result/closest/checks/0 同星座至少三顆
  - node src/cli.mjs case-rule FPX-005 a western sign-stellium

## [西洋占星 · 同宮群星](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-house-stellium)

House Stellium · house-stellium

同一宮位須有至少三顆天體。這些範例提供出生地經緯度，並採用整宮制計算宮位。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/0/house = 5
  - node src/cli.mjs case-rule FPX-001 a western house-stellium
- 不符 (miss) · [FPX-005 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-005) · 2003-05-06 23:47 · /positions/0/house = 5 · 未通過的條件 /result/closest/checks/0 同宮至少三顆
  - node src/cli.mjs case-rule FPX-005 a western house-stellium

## [西洋占星 · 緊密合相群](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-conjunction-cluster)

Conjunction Cluster · conjunction-cluster

至少三顆天體，任兩顆的角距都不得超過 6°。直到無法再加入一顆同時符合條件的天體，才算完整一組。各組的天體數可以不同。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/0/longitude = 340.5515537629732
  - node src/cli.mjs case-rule FPX-001 a western conjunction-cluster
- 不符 (miss) · [FPX-002 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-002) · 2000-02-29 23:08 · /positions/3/longitude = 314.1177010412961 · 未通過的條件 /result/closest/checks/1 Venus · Neptune 0°
  - node src/cli.mjs case-rule FPX-002 a western conjunction-cluster

## [西洋占星 · 束狀](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-bundle)

Bundle · bundle

十顆行星能放進不超過 120° 的連續圓弧。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-028 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-028) · 2020-02-29 07:04 · /positions/3/longitude = 24.274627379306935
  - node src/cli.mjs case-rule FPX-028 a western bundle
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578 · 未通過的條件 /result/checks/0 覆蓋弧 ≤ 120°
  - node src/cli.mjs case-rule FPX-001 a western bundle

## [西洋占星 · 碗狀](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-bowl)

Bowl · bowl

最短覆蓋弧為 150° 至 180°，其餘九段相鄰空隙各小於 60°。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-012 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-012) · 2010-12-13 23:18 · /positions/6/longitude = 195.5813192402569
  - node src/cli.mjs case-rule FPX-012 a western bowl
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578 · 未通過的條件 /result/checks/0 覆蓋弧 150°–180°
  - node src/cli.mjs case-rule FPX-001 a western bowl

## [西洋占星 · 桶狀](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-bucket)

Bucket · bucket

選一顆天體作桶柄，兩側與相鄰天體的角距各至少 60°。涵蓋其餘九顆天體的最短圓弧須介於 120° 與 180° 之間。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-015 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-015) · 2013-03-16 23:57 · /positions/4/longitude = 3.4147448812068433
  - node src/cli.mjs case-rule FPX-015 a western bucket
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578 · 未通過的條件 /result/checks/1 其餘九顆覆蓋弧 120°–180°
  - node src/cli.mjs case-rule FPX-001 a western bucket

## [西洋占星 · 火車頭](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-locomotive)

Locomotive · locomotive

最大空隙介於 105° 與 135°，其餘每段均小於 60°。空隙的兩端可以由圓周次序查出。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-005 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-005) · 2003-05-06 23:47 · /positions/3/longitude = 18.12357753657335
  - node src/cli.mjs case-rule FPX-005 a western locomotive
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578 · 未通過的條件 /result/checks/0 最大空隙 105°–135°
  - node src/cli.mjs case-rule FPX-001 a western locomotive

## [西洋占星 · 蹺蹺板](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-seesaw)

Seesaw · seesaw

恰有兩段至少 60° 的空隙，將天體分成兩群，每群至少兩顆。兩群之間至少要有一對天體的角距與 180° 相差不超過 6°。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-006 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-006) · 2004-06-07 23:00 · /positions/2/longitude = 64.04306955170927
  - node src/cli.mjs case-rule FPX-006 a western seesaw
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578 · 未通過的條件 /result/checks/1 每群至少兩顆
  - node src/cli.mjs case-rule FPX-001 a western seesaw

## [西洋占星 · 三足形](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-splay)

Splay · splay

以至少 50° 的空隙切出恰好三群，每群至少兩顆。這是本版辨認三個聚點的門檻。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-008 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-008) · 2006-08-09 23:26 · /positions/3/longitude = 116.09000044882805
  - node src/cli.mjs case-rule FPX-008 a western splay
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578 · 未通過的條件 /result/checks/0 三段空隙 ≥ 50°
  - node src/cli.mjs case-rule FPX-001 a western splay

## [西洋占星 · 散點形](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-splash)

Splash · splash

十顆行星散在至少八個星座，最大相鄰空隙不超過 60°。

原盤文件 · openfate-western-natal/1

- 符合 (matched) · [FPX-060 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-060) · 2024-10-27 01:30 · /positions/7/longitude = 56.09236646122281
  - node src/cli.mjs case-rule FPX-060 a western splash
- 不符 (miss) · [FPX-001 A](https://prcrecluse.github.io/fatepal/zh-tw/compare/#FPX-001) · 2024-02-29 23:55 · /positions/5/longitude = 41.25571157850578 · 未通過的條件 /result/checks/0 至少八個星座
  - node src/cli.mjs case-rule FPX-001 a western splash

## 同一組的兩張盤有幾條判定不同？ · 168

- [FPX-001](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-001) · 換日規則 · 9 / 147 條有變動
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-hurting) · match → outside
  - [bazi/lu](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-lu) · outside → match
  - [bazi/dominant-wood](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-dominant-wood) · outside → review
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-wind-cloud) · matched → miss
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/emperor-treasury](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-emperor-treasury) · miss → matched
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-double-lu) · miss → matched
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-emperor-life) · miss → matched
- [FPX-002](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-002) · 換日規則 · 10 / 147 條有變動
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-hurting) · review → outside
  - [bazi/peer](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-peer) · outside → match
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-emperor-treasury-court) · matched → miss
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon) · miss → matched
  - [ziwei/sun-beam-literary-lu](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-sun-beam-literary-lu) · miss → matched
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-double-lu) · miss → matched
- [FPX-003](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-003) · 換日規則 · 5 / 147 條有變動
  - [bazi/officer](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-officer) · outside → match
  - [bazi/killings](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-killings) · match → outside
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-successive-limits) · matched → miss
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon-three) · miss → matched
- [FPX-004](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-004) · 換日規則 · 6 / 147 條有變動
  - [bazi/officer](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-officer) · outside → match
  - [bazi/killings](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-killings) · match → outside
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lights-obscured) · matched → miss
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon-three) · matched → miss
- [FPX-005](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-005) · 換日規則 · 6 / 147 條有變動
  - [bazi/killings](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-killings) · outside → review
  - [bazi/seal](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-seal) · review → outside
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-treasury-minister) · matched → miss
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-wind-cloud) · matched → miss
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon-three) · miss → matched
- [FPX-006](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-006) · 換日規則 · 7 / 147 條有變動
  - [bazi/lu](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-lu) · match → outside
  - [bazi/blade](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-blade) · outside → match
  - [ziwei/lights-both-bright](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lights-both-bright) · miss → matched
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-treasury-minister) · matched → miss
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-wind-cloud) · matched → miss
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · matched → miss
- [FPX-007](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-007) · 換日規則 · 9 / 147 條有變動
  - [bazi/food](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-food) · review → outside
  - [bazi/rob](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-rob) · outside → review
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-treasury-minister) · miss → matched
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-double-lu) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon-three) · matched → miss
- [FPX-008](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-008) · 換日規則 · 7 / 147 條有變動
  - [bazi/seal](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-seal) · outside → match
  - [bazi/lu](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-lu) · match → outside
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · matched → miss
- [FPX-009](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-009) · 換日規則 · 9 / 147 條有變動
  - [bazi/indirect-wealth](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-indirect-wealth) · review → outside
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-hurting) · outside → match
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-born-power-career) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon-three) · miss → matched
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-ke-power) · miss → matched
- [FPX-010](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-010) · 換日規則 · 8 / 147 條有變動
  - [bazi/wealth](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-wealth) · outside → match
  - [bazi/indirect-wealth](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-indirect-wealth) · match → outside
  - [bazi/transform-earth](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-transform-earth) · review → outside
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon) · matched → miss
  - [ziwei/bell-greedy](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-bell-greedy) · miss → matched
  - [ziwei/bell-chang-tuo-wu](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-bell-chang-tuo-wu) · miss → matched
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-ke-power) · matched → miss
- [FPX-011](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-011) · 換日規則 · 9 / 147 條有變動
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-hurting) · match → outside
  - [bazi/lu](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-lu) · outside → match
  - [bazi/dominant-water](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-dominant-water) · outside → review
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon) · miss → matched
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-double-lu) · matched → miss
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-emperor-life) · matched → miss
  - [ziwei/born-lu-wealth](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-born-lu-wealth) · matched → miss
- [FPX-012](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-012) · 換日規則 · 7 / 147 條有變動
  - [bazi/killings](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-killings) · review → outside
  - [bazi/wealth](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-wealth) · outside → review
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-treasury-minister) · miss → matched
  - [ziwei/brocade](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-brocade) · matched → miss
  - [ziwei/jade-in-stone](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-jade-in-stone) · matched → miss
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-double-lu) · matched → miss
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-emperor-life) · miss → matched
- [FPX-013](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-013) · 換日規則 · 9 / 147 條有變動
  - [bazi/seal](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-seal) · outside → match
  - [bazi/peer](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-peer) · match → outside
  - [bazi/dominant-earth](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-dominant-earth) · review → outside
  - [ziwei/lights-flank-life](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lights-flank-life) · miss → matched
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lights-obscured) · matched → miss
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-wind-cloud) · matched → miss
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon-three) · matched → miss
- [FPX-014](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-014) · 換日規則 · 8 / 147 條有變動
  - [bazi/seal](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-seal) · outside → review
  - [bazi/indirect-seal](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-indirect-seal) · review → outside
  - [ziwei/visible-hidden-lu](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-visible-hidden-lu) · matched → miss
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon) · matched → miss
  - [ziwei/sun-gate](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-sun-gate) · miss → matched
  - [ziwei/companion-beam](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-companion-beam) · matched → miss
  - [ziwei/lu-horse](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lu-horse) · matched → miss
- [FPX-015](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-015) · 換日規則 · 8 / 147 條有變動
  - [bazi/indirect-wealth](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-indirect-wealth) · review → outside
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-hurting) · outside → match
  - [ziwei/gate-machine-mao](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-gate-machine-mao) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-successive-limits) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/fire-greedy-seated](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-fire-greedy-seated) · matched → miss
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-emperor-life) · matched → miss
  - [ziwei/born-lu-wealth](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-born-lu-wealth) · matched → miss
- [FPX-016](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-016) · 換日規則 · 5 / 147 條有變動
  - [bazi/peer](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-peer) · match → outside
  - [bazi/rob](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-rob) · outside → match
  - [ziwei/lights-at-home](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lights-at-home) · miss → matched
  - [ziwei/brocade](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-brocade) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · miss → matched
- [FPX-017](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-017) · 換日規則 · 6 / 147 條有變動
  - [bazi/food](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-food) · review → outside
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-hurting) · outside → review
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-successive-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon-three) · miss → matched
- [FPX-018](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-018) · 換日規則 · 8 / 147 條有變動
  - [bazi/wealth](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-wealth) · review → outside
  - [bazi/indirect-wealth](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-indirect-wealth) · outside → review
  - [ziwei/seven-kill-north](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-seven-kill-north) · matched → miss
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · matched → miss
- [FPX-019](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-019) · 換日規則 · 9 / 147 條有變動
  - [bazi/seal](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-seal) · match → outside
  - [bazi/indirect-seal](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-indirect-seal) · outside → match
  - [bazi/transform-earth](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-transform-earth) · outside → review
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-emperor-treasury-court) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/lian-kill-blade](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lian-kill-blade) · miss → matched
  - [ziwei/born-lu-wealth](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-born-lu-wealth) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon-three) · matched → miss
- [FPX-020](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-020) · 換日規則 · 5 / 147 條有變動
  - [bazi/food](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-food) · outside → match
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-hurting) · match → outside
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-emperor-life) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon-three) · matched → miss
- [FPX-021](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-021) · 換日規則 · 10 / 147 條有變動
  - [bazi/indirect-seal](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-indirect-seal) · outside → review
  - [bazi/rob](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-rob) · match → outside
  - [ziwei/moon-at-zi-property](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-moon-at-zi-property) · miss → matched
  - [ziwei/lianzhen-void](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lianzhen-void) · miss → matched
  - [ziwei/broken-army-fallen](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-broken-army-fallen) · miss → matched
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/sun-beam-at-mao](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-sun-beam-at-mao) · matched → miss
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-born-power-career) · miss → matched
- [FPX-022](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-022) · 換日規則 · 2 / 147 條有變動
  - [bazi/lu](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-lu) · outside → match
  - [bazi/blade](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-blade) · review → outside
- [FPX-023](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-023) · 換日規則 · 9 / 147 條有變動
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-hurting) · review → outside
  - [bazi/peer](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-peer) · outside → match
  - [bazi/dominant-earth](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-dominant-earth) · outside → review
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-treasury-minister) · miss → matched
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon-three) · matched → miss
- [FPX-024](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-024) · 換日規則 · 7 / 147 條有變動
  - [bazi/indirect-seal](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-indirect-seal) · outside → match
  - [bazi/rob](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-rob) · match → outside
  - [bazi/dominant-water](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-dominant-water) · review → outside
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-emperor-treasury-court) · matched → miss
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon) · miss → matched
  - [ziwei/lian-minister](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lian-minister) · matched → miss
- [FPX-025](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-025) · 真太陽時 · 6 / 147 條有變動
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-opposite) · matched → miss
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-treasury-minister) · matched → miss
  - [ziwei/lu-two-malefics](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lu-two-malefics) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-successive-limits) · matched → miss
  - [ziwei/lu-horse](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lu-horse) · miss → matched
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-026](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-026) · 真太陽時 · 6 / 147 條有變動
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-hurting) · review → match
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-opposite) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon) · matched → miss
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-emperor-life) · miss → matched
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-meet) · miss → matched
- [FPX-027](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-027) · 真太陽時 · 8 / 147 條有變動
  - [bazi/killings](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-killings) · review → match
  - [ziwei/horse-void](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-horse-void) · matched → miss
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-horse-weary) · matched → miss
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/sun-gate](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-sun-gate) · miss → matched
  - [ziwei/blade-flanks-ji](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-blade-flanks-ji) · miss → matched
  - [ziwei/lu-horse](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lu-horse) · miss → matched
- [FPX-028](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-028) · 真太陽時 · 9 / 147 條有變動
  - [bazi/killings](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-killings) · outside → match
  - [bazi/food](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-food) · review → outside
  - [ziwei/seven-kill-north](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-seven-kill-north) · miss → matched
  - [ziwei/horse-void](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-horse-void) · miss → matched
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lights-obscured) · matched → miss
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-horse-weary) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon-three) · matched → miss
- [FPX-029](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-029) · 真太陽時 · 0 / 147 條有變動
- [FPX-030](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-030) · 真太陽時 · 4 / 147 條有變動
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-assistants-meet) · matched → miss
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-ke-power) · matched → miss
- [FPX-031](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-031) · 真太陽時 · 5 / 147 條有變動
  - [bazi/killings](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-killings) · match → outside
  - [bazi/food](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-food) · outside → review
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-treasury-minister) · miss → matched
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-assistants-meet) · miss → matched
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-032](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-032) · 真太陽時 · 0 / 147 條有變動
- [FPX-033](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-033) · 真太陽時 · 9 / 147 條有變動
  - [ziwei/sun-at-mao](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-sun-at-mao) · matched → miss
  - [ziwei/moon-at-hai](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-moon-at-hai) · matched → miss
  - [ziwei/three-transformations](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-three-transformations) · miss → matched
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-wind-cloud) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/lu-horse](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lu-horse) · matched → miss
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-born-power-career) · miss → matched
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-ke-power) · miss → matched
- [FPX-034](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-034) · 真太陽時 · 10 / 147 條有變動
  - [bazi/transform-earth](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-transform-earth) · outside → review
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-opposite) · miss → matched
  - [ziwei/horse-void](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-horse-void) · miss → matched
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lights-obscured) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/flanking-assistants](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-flanking-assistants) · miss → matched
  - [ziwei/literary-pair](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-literary-pair) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon-three) · miss → matched
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-meet) · miss → matched
- [FPX-035](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-035) · 真太陽時 · 0 / 147 條有變動
- [FPX-036](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-036) · 真太陽時 · 7 / 147 條有變動
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-opposite) · miss → matched
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-emperor-treasury-court) · miss → matched
  - [ziwei/jade-in-stone](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-jade-in-stone) · matched → miss
  - [ziwei/flanking-assistants](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-flanking-assistants) · miss → matched
  - [ziwei/flanking-fire-bell](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-flanking-fire-bell) · miss → matched
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-double-lu) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-meet) · miss → matched
- [FPX-037](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-037) · 真太陽時 · 0 / 147 條有變動
- [FPX-038](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-038) · 真太陽時 · 0 / 147 條有變動
- [FPX-039](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-039) · 真太陽時 · 8 / 147 條有變動
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-treasury-minister) · matched → miss
  - [ziwei/blade-temple](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-blade-temple) · miss → matched
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lights-obscured) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-emperor-life) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon-three) · miss → matched
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-assistants-meet) · miss → matched
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-ke-power) · miss → matched
- [FPX-040](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-040) · 真太陽時 · 11 / 147 條有變動
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-opposite) · miss → matched
  - [ziwei/seven-kill-north](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-seven-kill-north) · matched → miss
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-horse-weary) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-born-power-career) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon-three) · miss → matched
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-assistants-meet) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-meet) · miss → matched
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-ke-power) · matched → miss
- [FPX-041](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-041) · 真太陽時 · 0 / 147 條有變動
- [FPX-042](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-042) · 真太陽時 · 5 / 147 條有變動
  - [bazi/follow-wealth](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-follow-wealth) · review → outside
  - [ziwei/lights-together](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lights-together) · miss → matched
  - [ziwei/sun-beam-literary-lu](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-sun-beam-literary-lu) · miss → matched
  - [ziwei/bell-chang-tuo-wu](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-bell-chang-tuo-wu) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-assistants-meet) · matched → miss
- [FPX-043](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-043) · 真太陽時 · 0 / 147 條有變動
- [FPX-044](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-044) · 真太陽時 · 0 / 147 條有變動
- [FPX-045](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-045) · 真太陽時 · 5 / 147 條有變動
  - [bazi/seal](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-seal) · outside → match
  - [bazi/rob](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-rob) · match → outside
  - [ziwei/hidden-literary](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-hidden-literary) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-046](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-046) · 真太陽時 · 9 / 147 條有變動
  - [bazi/blade](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-blade) · match → review
  - [bazi/dominant-metal](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-dominant-metal) · outside → review
  - [ziwei/horse-void](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-horse-void) · miss → matched
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-horse-weary) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-born-power-career) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-assistants-meet) · matched → miss
- [FPX-047](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-047) · 真太陽時 · 0 / 147 條有變動
- [FPX-048](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-048) · 真太陽時 · 0 / 147 條有變動
- [FPX-049](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-049) · 回撥時刻 · 0 / 147 條有變動
- [FPX-050](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-050) · 回撥時刻 · 0 / 147 條有變動
- [FPX-051](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-051) · 回撥時刻 · 0 / 147 條有變動
- [FPX-052](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-052) · 回撥時刻 · 0 / 147 條有變動
- [FPX-053](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-053) · 回撥時刻 · 0 / 147 條有變動
- [FPX-054](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-054) · 回撥時刻 · 2 / 147 條有變動
  - [western/irritation-triangle](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-irritation-triangle) · matched → miss
  - [western/small-learning](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#western-small-learning) · matched → miss
- [FPX-055](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-055) · 回撥時刻 · 0 / 147 條有變動
- [FPX-056](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-056) · 回撥時刻 · 0 / 147 條有變動
- [FPX-057](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-057) · 回撥時刻 · 0 / 147 條有變動
- [FPX-058](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-058) · 回撥時刻 · 0 / 147 條有變動
- [FPX-059](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-059) · 回撥時刻 · 0 / 147 條有變動
- [FPX-060](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-060) · 回撥時刻 · 0 / 147 條有變動
- [FPX-061](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-061) · 回撥時刻 · 0 / 147 條有變動
- [FPX-062](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-062) · 回撥時刻 · 0 / 147 條有變動
- [FPX-063](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-063) · 回撥時刻 · 0 / 147 條有變動
- [FPX-064](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-064) · 回撥時刻 · 0 / 147 條有變動
- [FPX-065](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-065) · 回撥時刻 · 0 / 147 條有變動
- [FPX-066](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-066) · 回撥時刻 · 0 / 147 條有變動
- [FPX-067](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-067) · 回撥時刻 · 0 / 147 條有變動
- [FPX-068](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-068) · 回撥時刻 · 0 / 147 條有變動
- [FPX-069](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-069) · 回撥時刻 · 0 / 147 條有變動
- [FPX-070](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-070) · 回撥時刻 · 0 / 147 條有變動
- [FPX-071](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-071) · 回撥時刻 · 0 / 147 條有變動
- [FPX-072](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-072) · 回撥時刻 · 0 / 147 條有變動
- [FPX-073](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-073) · 時辰 · 6 / 147 條有變動
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-opposite) · miss → matched
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-treasury-minister) · miss → matched
  - [ziwei/lu-two-malefics](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lu-two-malefics) · matched → miss
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/lu-horse](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lu-horse) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-meet) · miss → matched
- [FPX-074](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-074) · 時辰 · 6 / 147 條有變動
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-hurting) · match → review
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-opposite) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon) · miss → matched
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-emperor-life) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-075](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-075) · 時辰 · 8 / 147 條有變動
  - [bazi/killings](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-killings) · match → review
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-opposite) · matched → miss
  - [ziwei/horse-void](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-horse-void) · miss → matched
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-horse-weary) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-assistants-meet) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-076](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-076) · 時辰 · 9 / 147 條有變動
  - [bazi/killings](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-killings) · match → outside
  - [bazi/food](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-food) · outside → review
  - [ziwei/seven-kill-north](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-seven-kill-north) · matched → miss
  - [ziwei/horse-void](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-horse-void) · matched → miss
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lights-obscured) · miss → matched
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-horse-weary) · matched → miss
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon-three) · miss → matched
- [FPX-077](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-077) · 時辰 · 10 / 147 條有變動
  - [bazi/seal](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-seal) · outside → review
  - [bazi/rob](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-rob) · match → outside
  - [ziwei/lights-flank-wealth](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lights-flank-wealth) · matched → miss
  - [ziwei/blade-temple](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-blade-temple) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon) · miss → matched
  - [ziwei/martial-greedy](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-martial-greedy) · matched → miss
  - [ziwei/fire-greedy-seated](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-fire-greedy-seated) · matched → miss
  - [ziwei/born-lu-wealth](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-born-lu-wealth) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-assistants-meet) · matched → miss
- [FPX-078](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-078) · 時辰 · 4 / 147 條有變動
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-assistants-meet) · miss → matched
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-ke-power) · miss → matched
- [FPX-079](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-079) · 時辰 · 5 / 147 條有變動
  - [bazi/killings](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-killings) · outside → match
  - [bazi/food](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-food) · review → outside
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-treasury-minister) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-assistants-meet) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-meet) · miss → matched
- [FPX-080](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-080) · 時辰 · 3 / 147 條有變動
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-emperor-treasury-court) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon) · miss → matched
- [FPX-081](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-081) · 時辰 · 6 / 147 條有變動
  - [ziwei/sun-at-mao](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-sun-at-mao) · miss → matched
  - [ziwei/moon-at-hai](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-moon-at-hai) · miss → matched
  - [ziwei/seven-kill-north](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-seven-kill-north) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/lu-horse](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lu-horse) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon-three) · miss → matched
- [FPX-082](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-082) · 時辰 · 10 / 147 條有變動
  - [bazi/transform-earth](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-transform-earth) · review → outside
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-opposite) · matched → miss
  - [ziwei/horse-void](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-horse-void) · matched → miss
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lights-obscured) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/flanking-assistants](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-flanking-assistants) · matched → miss
  - [ziwei/literary-pair](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-literary-pair) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon-three) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-083](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-083) · 時辰 · 6 / 147 條有變動
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/flanking-void](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-flanking-void) · miss → matched
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-born-power-career) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon-three) · miss → matched
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-084](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-084) · 時辰 · 7 / 147 條有變動
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-opposite) · matched → miss
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-emperor-treasury-court) · matched → miss
  - [ziwei/jade-in-stone](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-jade-in-stone) · miss → matched
  - [ziwei/flanking-assistants](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-flanking-assistants) · matched → miss
  - [ziwei/flanking-fire-bell](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-flanking-fire-bell) · matched → miss
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-double-lu) · miss → matched
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-085](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-085) · 時辰 · 8 / 147 條有變動
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-opposite) · matched → miss
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lights-obscured) · matched → miss
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-wind-cloud) · matched → miss
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon-three) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-meet) · matched → miss
- [FPX-086](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-086) · 時辰 · 4 / 147 條有變動
  - [bazi/indirect-seal](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-indirect-seal) · match → review
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-emperor-treasury-court) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon) · miss → matched
- [FPX-087](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-087) · 時辰 · 8 / 147 條有變動
  - [ziwei/treasury-minister](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-treasury-minister) · miss → matched
  - [ziwei/blade-temple](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-blade-temple) · matched → miss
  - [ziwei/lights-obscured](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lights-obscured) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-emperor-life) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon-three) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-assistants-meet) · matched → miss
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-ke-power) · matched → miss
- [FPX-088](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-088) · 時辰 · 11 / 147 條有變動
  - [ziwei/nobles-opposite](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-opposite) · matched → miss
  - [ziwei/seven-kill-north](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-seven-kill-north) · miss → matched
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-horse-weary) · matched → miss
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-born-power-career) · miss → matched
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon-three) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-assistants-meet) · miss → matched
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-meet) · matched → miss
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-ke-power) · miss → matched
- [FPX-089](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-089) · 時辰 · 9 / 147 條有變動
  - [bazi/indirect-wealth](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-indirect-wealth) · review → outside
  - [bazi/food](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-food) · outside → match
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-emperor-treasury-court) · matched → miss
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-horse-weary) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · matched → miss
  - [ziwei/machine-moon](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon) · miss → matched
  - [ziwei/born-lu-wealth](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-born-lu-wealth) · miss → matched
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-assistants-meet) · matched → miss
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-meet) · miss → matched
- [FPX-090](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-090) · 時辰 · 5 / 147 條有變動
  - [bazi/follow-wealth](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-follow-wealth) · outside → review
  - [ziwei/lights-together](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lights-together) · matched → miss
  - [ziwei/sun-beam-literary-lu](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-sun-beam-literary-lu) · matched → miss
  - [ziwei/bell-chang-tuo-wu](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-bell-chang-tuo-wu) · miss → matched
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-assistants-meet) · miss → matched
- [FPX-091](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-091) · 時辰 · 12 / 147 條有變動
  - [bazi/seal](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-seal) · review → outside
  - [bazi/rob](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-rob) · outside → review
  - [ziwei/seven-kill-north](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-seven-kill-north) · miss → matched
  - [ziwei/punishment-prison](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-punishment-prison) · miss → matched
  - [ziwei/three-transformations](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-three-transformations) · matched → miss
  - [ziwei/wind-cloud](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-wind-cloud) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-born-power-career) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon-three) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-assistants-meet) · matched → miss
  - [ziwei/ke-power](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-ke-power) · matched → miss
- [FPX-092](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-092) · 時辰 · 10 / 147 條有變動
  - [bazi/hurting](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-hurting) · match → review
  - [bazi/follow-output](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-follow-output) · outside → review
  - [ziwei/lights-flank-wealth](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lights-flank-wealth) · miss → matched
  - [ziwei/brocade](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-brocade) · miss → matched
  - [ziwei/successive-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-successive-limits) · miss → matched
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-double-lu) · miss → matched
  - [ziwei/emperor-life](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-emperor-life) · miss → matched
  - [ziwei/born-lu-wealth](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-born-lu-wealth) · miss → matched
- [FPX-093](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-093) · 時辰 · 5 / 147 條有變動
  - [bazi/seal](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-seal) · match → outside
  - [bazi/rob](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-rob) · outside → match
  - [ziwei/hidden-literary](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-hidden-literary) · matched → miss
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/nobles-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-nobles-meet) · miss → matched
- [FPX-094](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-094) · 時辰 · 9 / 147 條有變動
  - [bazi/blade](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-blade) · review → match
  - [bazi/dominant-metal](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-dominant-metal) · review → outside
  - [ziwei/horse-void](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-horse-void) · matched → miss
  - [ziwei/horse-weary](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-horse-weary) · matched → miss
  - [ziwei/mixed-limits](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-mixed-limits) · miss → matched
  - [ziwei/spring-after-winter](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-spring-after-winter) · miss → matched
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/born-power-career](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-born-power-career) · miss → matched
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-assistants-meet) · miss → matched
- [FPX-095](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-095) · 時辰 · 6 / 147 條有變動
  - [bazi/follow-output](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-follow-output) · review → outside
  - [ziwei/hidden-literary](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-hidden-literary) · matched → miss
  - [ziwei/war-wolf](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-war-wolf) · miss → matched
  - [ziwei/double-lu](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-double-lu) · matched → miss
  - [ziwei/assisting-pair](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-assisting-pair) · matched → miss
  - [ziwei/assistants-meet](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-assistants-meet) · matched → miss
- [FPX-096](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-096) · 時辰 · 6 / 147 條有變動
  - [bazi/rob](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-rob) · review → match
  - [ziwei/emperor-treasury-court](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-emperor-treasury-court) · miss → matched
  - [ziwei/lian-minister](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-lian-minister) · miss → matched
  - [ziwei/flanking-assistants](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-flanking-assistants) · matched → miss
  - [ziwei/flanking-fire-bell](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-flanking-fire-bell) · matched → miss
  - [ziwei/machine-moon-three](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#ziwei-machine-moon-three) · matched → miss
- [FPX-097](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-097) · 15 分鐘 · 0 / 147 條有變動
- [FPX-098](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-098) · 15 分鐘 · 0 / 147 條有變動
- [FPX-099](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-099) · 15 分鐘 · 0 / 147 條有變動
- [FPX-100](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-100) · 15 分鐘 · 0 / 147 條有變動
- [FPX-101](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-101) · 15 分鐘 · 0 / 147 條有變動
- [FPX-102](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-102) · 15 分鐘 · 0 / 147 條有變動
- [FPX-103](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-103) · 15 分鐘 · 0 / 147 條有變動
- [FPX-104](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-104) · 15 分鐘 · 0 / 147 條有變動
- [FPX-105](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-105) · 15 分鐘 · 0 / 147 條有變動
- [FPX-106](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-106) · 15 分鐘 · 0 / 147 條有變動
- [FPX-107](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-107) · 15 分鐘 · 0 / 147 條有變動
- [FPX-108](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-108) · 15 分鐘 · 0 / 147 條有變動
- [FPX-109](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-109) · 15 分鐘 · 0 / 147 條有變動
- [FPX-110](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-110) · 15 分鐘 · 0 / 147 條有變動
- [FPX-111](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-111) · 15 分鐘 · 0 / 147 條有變動
- [FPX-112](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-112) · 15 分鐘 · 0 / 147 條有變動
- [FPX-113](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-113) · 15 分鐘 · 0 / 147 條有變動
- [FPX-114](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-114) · 15 分鐘 · 0 / 147 條有變動
- [FPX-115](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-115) · 15 分鐘 · 0 / 147 條有變動
- [FPX-116](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-116) · 15 分鐘 · 0 / 147 條有變動
- [FPX-117](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-117) · 15 分鐘 · 0 / 147 條有變動
- [FPX-118](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-118) · 15 分鐘 · 0 / 147 條有變動
- [FPX-119](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-119) · 15 分鐘 · 0 / 147 條有變動
- [FPX-120](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-120) · 15 分鐘 · 0 / 147 條有變動
- [FPX-121](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-121) · 緯度 · 0 / 147 條有變動
- [FPX-122](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-122) · 緯度 · 0 / 147 條有變動
- [FPX-123](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-123) · 緯度 · 0 / 147 條有變動
- [FPX-124](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-124) · 緯度 · 0 / 147 條有變動
- [FPX-125](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-125) · 緯度 · 0 / 147 條有變動
- [FPX-126](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-126) · 緯度 · 0 / 147 條有變動
- [FPX-127](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-127) · 緯度 · 0 / 147 條有變動
- [FPX-128](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-128) · 緯度 · 0 / 147 條有變動
- [FPX-129](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-129) · 緯度 · 0 / 147 條有變動
- [FPX-130](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-130) · 緯度 · 0 / 147 條有變動
- [FPX-131](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-131) · 緯度 · 0 / 147 條有變動
- [FPX-132](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-132) · 緯度 · 0 / 147 條有變動
- [FPX-133](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-133) · 緯度 · 0 / 147 條有變動
- [FPX-134](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-134) · 緯度 · 0 / 147 條有變動
- [FPX-135](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-135) · 緯度 · 0 / 147 條有變動
- [FPX-136](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-136) · 緯度 · 0 / 147 條有變動
- [FPX-137](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-137) · 緯度 · 0 / 147 條有變動
- [FPX-138](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-138) · 緯度 · 0 / 147 條有變動
- [FPX-139](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-139) · 緯度 · 0 / 147 條有變動
- [FPX-140](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-140) · 緯度 · 0 / 147 條有變動
- [FPX-141](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-141) · 緯度 · 0 / 147 條有變動
- [FPX-142](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-142) · 緯度 · 0 / 147 條有變動
- [FPX-143](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-143) · 緯度 · 0 / 147 條有變動
- [FPX-144](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-144) · 緯度 · 0 / 147 條有變動
- [FPX-145](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-145) · 經度 · 0 / 147 條有變動
- [FPX-146](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-146) · 經度 · 0 / 147 條有變動
- [FPX-147](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-147) · 經度 · 0 / 147 條有變動
- [FPX-148](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-148) · 經度 · 0 / 147 條有變動
- [FPX-149](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-149) · 經度 · 0 / 147 條有變動
- [FPX-150](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-150) · 經度 · 0 / 147 條有變動
- [FPX-151](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-151) · 經度 · 0 / 147 條有變動
- [FPX-152](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-152) · 經度 · 0 / 147 條有變動
- [FPX-153](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-153) · 經度 · 0 / 147 條有變動
- [FPX-154](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-154) · 經度 · 0 / 147 條有變動
- [FPX-155](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-155) · 經度 · 0 / 147 條有變動
- [FPX-156](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-156) · 經度 · 0 / 147 條有變動
- [FPX-157](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-157) · 經度 · 0 / 147 條有變動
- [FPX-158](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-158) · 經度 · 0 / 147 條有變動
- [FPX-159](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-159) · 經度 · 0 / 147 條有變動
- [FPX-160](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-160) · 經度 · 0 / 147 條有變動
- [FPX-161](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-161) · 經度 · 0 / 147 條有變動
- [FPX-162](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-162) · 經度 · 0 / 147 條有變動
- [FPX-163](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-163) · 經度 · 0 / 147 條有變動
- [FPX-164](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-164) · 經度 · 0 / 147 條有變動
- [FPX-165](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-165) · 經度 · 0 / 147 條有變動
- [FPX-166](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-166) · 經度 · 0 / 147 條有變動
- [FPX-167](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-167) · 經度 · 0 / 147 條有變動
- [FPX-168](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-168) · 經度 · 0 / 147 條有變動

[來源與授權](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md) · FatePal · OpenFate Engineering · OpenFate · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

[English](https://prcrecluse.github.io/fatepal/patterns/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/patterns/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/patterns/index.md)
