# Why do two BaZi charts disagree at the Start of Spring?

[Try the two times](https://prcrecluse.github.io/fatepal/personal-report/#lichun) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/personal-report/#lichun) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/personal-report/#lichun)

**First check which clock supplied the year and month.** In this example, 16:29 in Beijing is after the February 2024 boundary. The apparent solar reading for that instant is 16:00:42. Looking up these two clock readings against the same UTC+08 table gives different pillars. The day and hour are 戊戌 and 庚申 in both inputs.

## Two times, one boundary

FPJ-001 is a synthetic comparison. Both inputs use 4 February 2024, Asia/Shanghai, UTC+08, 116.39° E, 39.907° N, the female chart setting, apparent solar time and a 23:00 day boundary. The times are entered to the minute and calculated at second zero.

|Recorded time|UTC|From the term instant|Chart clock|Chart year · month|Year · month at the instant|
|---|---|---:|---|---|---|
|16:25|08:25Z|−127 s|15:56:42|癸卯 · 乙丑|癸卯 · 乙丑|
|16:29|08:29Z|+113 s|16:00:42|癸卯 · 乙丑|甲辰 · 丙寅|

1. The [Hong Kong Observatory calendar for February 2024](https://www.hko.gov.hk/en/gts/astron2024/files/2024cal02.pdf) lists Spring Commences at 16:27 on 4 February. Its Solar Terms column is precise to the minute.
2. The [term lookup](../src/timing.mjs) uses lunar-javascript 1.7.7. The boundary in that model is 16:27:07 at UTC+08. The seven seconds come from the model. Subtract 08:27:07Z from both UTC inputs to reproduce the signed intervals.
3. The chart uses its own clock for the original reading. The second column of pillar values looks up the recorded instant on the UTC+08 clock. Switching the clock changes which side of the term the second input lands on. To isolate this, edit only B and switch apparent solar time to civil time.
4. Hold the day stem 戊 fixed. The original month stem 乙 yields Direct Officer (正官). The alternative 丙 would yield Indirect Resource (偏印). Read the work question with both labels in mind. Was the recorded contribution a completion criterion, a fresh explanation, both or neither? The comparison does not merge two charts or establish events in a person's life.

For B, the engine marks the precise start of the ten-year cycle as unavailable under the chart-clock convention. See `PILLAR_TERM_BOUNDARY_MISMATCH` in the JSON. Its older estimate is a separate fallback. The 113 seconds measure distance from a solar term and do not specify the start of a luck cycle.

## When does the first ten-year cycle start?

The synthetic case uses the female setting for cycle direction, the Beijing offset UTC+08 and a day change at 23:00. Open **First cycle** in the report to see the interval and the rounding.

|Chart|Pillars|Direction|Selected interval|Local start on 4 February 2024|
|---|---|---|---|---|
|A · apparent solar|癸卯 乙丑 戊戌 庚申|Forward|127 s to the next term|20:25|
|B · apparent solar|癸卯 乙丑 戊戌 庚申|Unresolved|Pillars disagree with the term instant|Unavailable|
|B · civil time|甲辰 丙寅 戊戌 庚申|Reverse|113 s since the previous term|19:29|

The last row is a second, complete calculation. Keep the original instant and offset, switch off solar correction and recalculate all four pillars. The [pinned engine](../NOTICE.md) uses `DAYUN_SECOND_V2` and the convention that three days count as a year. A 30-second interval counts as one symbolic hour. For A, divide 127 by 30, keep four whole hours and discard seven source seconds. For the separate B chart, divide 113 by 30, keep three hours and discard 23 source seconds. Add the resulting hours to the recorded local time even when counting back to the previous term. These are calendar labels within a traditional convention.

The chosen term can be much farther away than the nearest one. The cycle check records the exact selected UTC term in JSON. It also checks that the source interval equals the reported years, months, days, hours and discarded seconds. If the recorded minute contains a term, a change of seconds can change which term to use. Try 16:27 and read the warning.

## Reproduce the evidence

From the repository root with Node.js 20 or newer, use the pinned dependencies. The command takes only a public case ID. For your own information, use the local editor and check the file before sharing it.

```sh
npm ci --ignore-scripts
node examples/personal-report.mjs work en FPJ-001 both
node examples/personal-report.mjs work zh-CN FPJ-001 b
node examples/term-check.mjs
node --test test/report-terms.test.mjs
```

[Machine-readable example](../examples/term-check.json) · [Input and report adapter](../src/report-terms.mjs) · [Base API](personal-report.md) · [Source tests](../test/report-terms.test.mjs)

The adapter adds `termReview` when year or month disagree, or a time falls within 600 seconds of a monthly boundary. The window only controls display. A and B stay separate. Every row includes the chart clock, the original instant in UTC+08, the nearest monthly term, its UTC instant, the signed interval, both pairs of pillars and the underlying table. The work question can include a second stem comparison when the day stem and original role match the stored evidence. A month-only change can happen at other monthly terms. The [New York example](https://prcrecluse.github.io/fatepal/personal-report/#fold) demonstrates that and a repeated local hour.

## 同一天只差四分钟，为什么月柱不同？

北京 16:25 与 16:29 分别在立春前 127 秒、立春后 113 秒。按出生瞬间查表，两次的年月从癸卯、乙丑变为甲辰、丙寅。若拿八字真太阳时的钟面数字直接对照同一张表，两次都还没到 16:27，所以这份开源报告保留两组癸卯、乙丑。第二组的月干若按另一种取法会由乙变丙。拿相同的日干戊比对，十神便从正官变为偏印。

起运还需要顺逆、所取节气和折算规则。第一组顺行，127 秒折算为 4 小时，剩下 7 秒舍去，16:25 加 4 小时是 20:25。第二组原盘因年月跨界，起运时间待核对。只将第二组改为钟表时，完整重排成甲辰、丙寅、戊戌、庚申。此时逆行，113 秒折算为 3 小时，余下 23 秒舍去，16:29 加 3 小时得到 19:29。这一结果只属于重排的那一组。

[打开官网出生时辰对照](https://fatepal.ai/tools/birth-hour)，输入同一组日期、经纬度及时差。官网按出生瞬间查年柱与月柱，日、时按所选的钟表时或真太阳时计算。这里用下午的例子，隔离两种换日规则的影响。官网与本例的太阳时估算相差约两秒，按秒比对时应保留原始读数，先判断是否跨界，再按需要取整。

## 如何核對這兩組年月？

先看當地紀錄，再看真太陽時，最後核對曆表採用的時區。這份報告的工作提問沿用原盤。另一組月干只用來核對十神差異，不能直接改寫整段解讀。若只記得「下午四點半左右」，應保留交節前後兩種可能。

第一組順行，將 127 秒換算成 4 小時，16:25 加 4 小時，起運時間為 20:25。第二組原盤的起運時間待核對。若改用鐘錶時間，完整重排後為逆行，113 秒換算成 3 小時，16:29 加 3 小時為 19:29。兩次計算都捨去未滿 30 秒的餘數。請分開看兩張命盤。

[繁中出生時辰對照](https://fatepal.ai/zh-tw/tools/birth-hour) · [命盤報告](https://prcrecluse.github.io/fatepal/zh-tw/personal-report/#lichun) · [資料來源與授權](../NOTICE.md)
