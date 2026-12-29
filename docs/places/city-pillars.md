# Why can a BaZi chart and a Four Pillars checker give different hours?

A checker that sees the printed day stem and hour branch can reconstruct one hour pillar. A clock-based chart also has a time and a rule for when the next day starts. At 23:00–23:59 those inputs matter. The Zi branch covers both the end of one date and the start of another.

For example, the [Brest solar-time chart](https://prcrecluse.github.io/fatepal/fr/guides/#step-2) uses **23:43:08 on 30 June 2024** after correction. When the day changes at midnight, the printed day is 乙丑. Starting the Zi hour from 乙 gives 丙子 in a text-only check. Chart Lab already advances the stem used to calculate the hour, so the chart prints 戊子. Change [only the day boundary](https://prcrecluse.github.io/fatepal/fr/guides/#step-3) to 23:00 and the displayed day becomes 丙寅. The hour remains 戊子. Both calculations now agree.

## Try it

1. Enter `甲辰 庚午 乙丑 戊子` in the [French Four Pillars checker](https://fatepal.ai/fr/developers/examples). The day–hour check asks for 丙子.
2. Enter `甲辰 庚午 丙寅 戊子`. The printed day now gives 戊子.
3. Check the recorded local time, the UTC offset and any solar correction before changing an input. A printed pair alone cannot resolve the clock convention. The [Zi-hour lesson](https://fatepal.ai/fr/learn/calendar/zi-hour-rollover) uses a separate worked date to isolate the effect.

The calculation follows the [chart options in this repository](../../web/guides/cities.mjs). The independent [FatePal Four Pillars checker](https://github.com/PRCrecluse/fatepal-bazi-check) checks structural consistency. A structural match does not establish that the time existed in that city.

## Nine worked cases

| Case | Question to check | Observation |
| --- | --- | --- |
| [Sapporo](../../README.ja.md) | Does moving the chart clock past 23:00 also change the printed day? | At 23:16:53 the day is still 辛未. At 00:16:53 it is 壬申. Both show 庚子. |
| [Busan](../../README.ko.md) | What happens to a 1 March record after a negative solar correction? | The date moves back to 29 February. The hour stays 甲子. |
| [Ho Chi Minh City](../../README.vi.md) | Can the Ascendant change while the pillars stay fixed? | Three adjacent minutes share 癸亥 and 甲子. |
| [Jakarta](../../README.id.md) | What changes at the second longitude? | The chart clock moves past 13:00. 戊午 becomes 己未. |
| [Berlin](../../README.de.md) | Which occurrence of 02:55 is meant? | Solar time falls on opposite sides of 03:00. Both printed pairs are internally consistent. |
| [Cuiabá](../../README.pt-BR.md) | Can two UTC instants have the same pillars? | The two 23:30 records differ by one hour in UTC and share the same four pillars. |
| [Las Palmas](../../README.es.md) | Is 01:30 on 31 March 2024 a possible local time? | The zone has no such minute. No pillar string is generated. |
| [Brest](../../README.fr.md) | Does the day boundary change the hour? | The two corrected rows differ in their day pillar alone. |
| [Naples](../../README.it.md) | What if the hour is unknown? | The unrecorded time stays unfilled. Midnight is a separate hypothetical input. |

## Reproduce the 29 settings

Use Node.js 20 or newer from the repository root. Time-zone data must include the named zones.

```sh
npm ci
node examples/city-pillars.mjs
node --test test/city-pillars.test.mjs
```

The [generated JSON Lines file](../../examples/city-pillars.jsonl) has one row per guide setting. Each `guide` URL opens that setting. `local` contains the recorded date and time, `instant` is UTC, and `baziClock` is the clock used for the chart. `pillars` lists year, month, day and hour in that order. `printedDayHour` is derived only from the displayed day stem and hour branch. `comparison` describes this one check.

- **17 match**. The reconstructed and calculated hour pillars agree.
- **10 review**. The chart clock falls in the late Zi hour with a midnight day boundary. Check the convention before editing the pillars.
- **2 skipped**. One local minute does not exist and one hour is unknown. Both keep `pillars` and `printedDayHour` null and omit the calculated time fields.

These are synthetic variations on nine examples. Several rows share a pillar string. Their counts have no population or predictive interpretation.
