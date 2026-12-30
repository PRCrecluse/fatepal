# Which chapters change when you adjust a birth time?

Compare two settings across 39 chapters of BaZi, Zi Wei Dou Shu and Western astrology. Check the wording and the exact fields cited by each reading.

At 03:02 in this example, switching from civil to apparent solar time moves the hour pillar from 壬寅 to 辛丑. The English chapter on repairing a disagreement still reads the same. Its evidence changes from 正官 to 偏财.

The synthetic record is for 29 February 2000 at 03:02, UTC+08:00, 121.52° E and 31.18° N. Both charts start the day at midnight and use the female setting. Correcting the clock moves it back to 02:55:27. The day pillar stays 丁巳.

```text
A · 2000-02-29T03:02:00 · 壬寅 · 正官 · day-hour-harm
B · 2000-02-29T02:55:27 · 辛丑 · 偏财 · day-hour-no-link
```

`/pillars/hour/stemTenGod`　正官 → 偏财

On side A the monthly and hourly branches both contain 寅. The month and day link is still present on side B, at a different position in the chart. The rule that checks the day and hour separately can no longer find the same link. Always read the pillar roles before matching two references.

The interface counts changes in the selected language. Chinese readings and English notes can cite different fields. Each system contributes 13 chapters. A change in one or more cited values does not show which field caused the change in wording.

Or change the two sides below. Use an exact recorded time on both sides. Never substitute midnight for an unknown hour.

Calculations stay in this page. Enter only what you need. A downloaded report includes both inputs and readings. Keep that file private.

For a named zone, choose the offset in force on that date. A repeated minute can have two different offsets. Use decimal hours such as 5.75.

[Compare both occurrences of a birth minute across 24 clock rollbacks](https://prcrecluse.github.io/fatepal/repeated-time/)

```sh
node src/cli.mjs compare-readings examples/reading-comparison.json
```

[Compare two birth chart reports](https://prcrecluse.github.io/fatepal/compare/) · [JSON](https://github.com/PRCrecluse/fatepal/blob/main/examples/reading-comparison.json) · [Source and methods](https://github.com/PRCrecluse/fatepal/blob/main/docs/reading-comparison.md)

These are traditional interpretations. The comparison checks calculations and citations. It cannot validate predictions.

FatePal contributors wrote the comparison and English notes. The underlying engines and Chinese readings are from OpenFate. The code is MIT licensed. Reading content and adaptations use CC BY 4.0.

[Sources and licenses](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)

[Check 147 patterns on public cases](https://prcrecluse.github.io/fatepal/patterns/index.md)

[English](https://prcrecluse.github.io/fatepal/compare/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/compare/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/compare/index.md)
