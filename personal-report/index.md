# Personal chart report · FatePal

Explore one question through BaZi, Zi Wei Dou Shu and Western astrology. Check each reading against a memory or a written record.

[English](https://prcrecluse.github.io/fatepal/personal-report/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/personal-report/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/personal-report/)

[Report without a birth hour](https://prcrecluse.github.io/fatepal/birth-time-report/)

The calculator sends no inputs and saves no history. Exported files can identify you. Traditional readings support reflection. They cannot predict an outcome or identify the correct birth time.

## Four reproducible checks

### What changes if a day begins at 23:00?

On 19 June 2016 at 23:36, UTC+08:00, both charts describe one instant. Starting the day at 23:00 moves the Zi Wei placement date to 20 June. The Career palace keeps Wen Chang with Hua Ke even as the principal stars change.

[Example FPX-018](https://prcrecluse.github.io/fatepal/personal-report/#midnight)

```sh
node examples/personal-report.mjs work en FPX-018 both
```

### Can 01:30 refer to two instants?

In New York on 7 November 2021, 01:30 occurred at both 05:30Z and 06:30Z. The UTC offsets were −04:00 and −05:00. The selected chart labels agree. Check the reading and its citations separately. Only a record can identify the right occurrence.

[Example FPX-049](https://prcrecluse.github.io/fatepal/personal-report/#fold)

```sh
node examples/personal-report.mjs connection en FPX-049 both
```

### Can solar time cross an hour boundary?

At 115° E on 29 February 2024, 01:04 civil time at UTC+08:00 becomes 00:31:26 on the BaZi solar clock in this example. It crosses the 01:00 boundary. Both Western charts use the same UTC instant.

[Example FPX-025](https://prcrecluse.github.io/fatepal/personal-report/#solar)

```sh
node examples/personal-report.mjs rhythm en FPX-025 both
```

### Do four minutes change the year and month?

On 4 February 2024 in Beijing, 16:25 and 16:29 straddle the 16:27 Start of Spring. At the two instants, the table moves from 癸卯 乙丑 to 甲辰 丙寅. Both apparent solar clocks still read before 16:27. Check which pair the work reading uses. Recalculating B on the civil clock gives a first cycle start at 19:29.

[Example FPJ-001](https://prcrecluse.github.io/fatepal/personal-report/#lichun)

```sh
node examples/personal-report.mjs work en FPJ-001 both
```

## Example · FPX-018

### Where did someone notice my contribution to a recent project?

Both inputs describe the same instant. For Career, A uses Po Jun in place. B borrows Tian Ji and Tian Liang from the opposite palace. Both retain Wen Chang Hua Ke in Career.

> These traditions offer questions for reflection. They cannot verify what happened, predict outcomes or choose a birth time.

#### A and B

Of 5 selected English notes, 3 changed in wording and 0 changed in evidence alone. This compares the two inputs only.

Changed chart inputs · `midnight`

##### Changed

- Day stem · 壬 → 癸
- Month stem and role · 甲 · Eating God (食神) → 甲 · Hurting Officer (伤官)
- Hour stem and role · 壬 · Peer (比肩) → 壬 · Rob Wealth (劫财)
- Principal stars used · in place · Po Jun → borrowed · Tian Ji and Tian Liang
- Transformations opposite · none → Tian Ji Hua Quan

##### Stable

- Palace and branch · Career at 戌
- Transformations in this palace · Wen Chang Hua Ke
- Midheaven · Sagittarius · house 10
- Midheaven longitude · 262.9198°
- Whole-sign house 10 · Sagittarius · the Moon and Saturn

##### Chapter comparison

- bazi 2 · `work` · wording and evidence changed
- bazi 8 · `voice` · wording and evidence changed
- ziwei 9 · `work` · wording and evidence changed
- western 11 · `ascendant` · same wording and evidence
- western 12 · `midheaven` · same wording and evidence

#### A

Think back to a recent handover. Did sharing a task as equals get as much notice as making a draft someone could reuse?

**Another explanation** · The person giving feedback may only have seen the final draft. Ask who was present for rebuilding a familiar arrangement before treating silence as a judgment.

- Local · `2016-06-19T23:36+08:00`
- UTC · `2016-06-19T15:36:00.000Z`
- civil time · day starts at 00:00
- BaZi clock · `2016-06-19T23:36:00`
- Zi Wei clock · `2016-06-19T23:36:00` · placement date 2016-06-19

##### BaZi · The brief and the extra step

Using the day stem 壬 as the reference, the month stem 甲 is Eating God (食神) and the hour stem 壬 is Peer (比肩). Look for two distinct steps in the same task. Was making a draft someone could reuse part of the brief? Did sharing a task as equals come up only as the work unfolded?

##### Zi Wei · Career palace

Career at 戌 holds Po Jun. This reading uses the stars in place. The opposite palace is Partnership at 辰. Transformations in Career · Wen Chang Hua Ke. In Partnership · none. Who saw the effort that went into rebuilding a familiar arrangement before the result was shown?

##### Western · Public work and the Midheaven

The Midheaven falls in Sagittarius in house 10 (ecliptic longitude 262.9198°). With Pisces rising, whole-sign house 10 is Sagittarius. House 10 contains the Moon and Saturn. The angle and the house share a sign. Count that as one observation. When people described your work, did asking a broader question come up?

#### B

Think back to a recent handover. Did dividing a limited resource get as much notice as questioning a familiar procedure?

**Another explanation** · Who took responsibility for revising a plan and upholding a shared standard? It may have been the person coordinating the handover. The borrowed stars cannot assign credit.

- Local · `2016-06-19T23:36+08:00`
- UTC · `2016-06-19T15:36:00.000Z`
- civil time · day starts at 23:00
- BaZi clock · `2016-06-19T23:36:00`
- Zi Wei clock · `2016-06-19T23:36:00` · placement date 2016-06-20

##### BaZi · The brief and the extra step

Using the day stem 癸 as the reference, the month stem 甲 is Hurting Officer (伤官) and the hour stem 壬 is Rob Wealth (劫财). Look for two distinct steps in the same task. Was questioning a familiar procedure part of the brief? Did dividing a limited resource come up only as the work unfolded?

##### Zi Wei · Career palace

Career at 戌 has no principal star. This reading borrows Tian Ji and Tian Liang from Partnership at 辰. The transformations stay in their own palaces. Transformations in Career · Wen Chang Hua Ke. In Partnership · Tian Ji Hua Quan. Who saw the effort that went into revising a plan and upholding a shared standard before the result was shown?

##### Western · Public work and the Midheaven

The Midheaven falls in Sagittarius in house 10 (ecliptic longitude 262.9198°). With Pisces rising, whole-sign house 10 is Sagittarius. House 10 contains the Moon and Saturn. The angle and the house share a sign. Count that as one observation. When people described your work, did asking a broader question come up?

#### Check against a real example

1. Check a draft or a handover note. Which left a trace, making a draft someone could reuse or sharing a task as equals? Did both, or neither?
2. Recall the exact words of one piece of feedback. Did it mention asking a broader question, the finished result, or something else?
3. Check a draft or a handover note. Which left a trace, questioning a familiar procedure or dividing a limited resource? Did both, or neither?
4. What can you verify in both accounts from the same record? Leave any remaining difference open.

#### Limits

- An offset alone does not check for a skipped or repeated local minute. For those checks, supply the historical time zone as well.
- B · The Zi Wei placement date is 2016-06-20 under the 23:00 day boundary. Keep it separate from the clock date.
- Timestamps and chart details can identify a record. Check them before sharing any export.

#### Source fields

Original chapter pointers can differ from the fields selected for these questions. Each pointer starts at the named chart root on its own side.

##### A · BaZi · The brief and the extra step

**Chapter references**

- bazi 2 · A role at work · `work` · `/pillars/year` `/pillars/month` `/pillars/day` `/pillars/hour` `/pillars/year/stemTenGod` `/pillars/month/stemTenGod` `/pillars/hour/stemTenGod` `/interactions/0`
- bazi 8 · Getting an idea across · `voice` · `/pillars/year` `/pillars/month` `/pillars/day` `/pillars/hour` `/pillars/year/stemTenGod` `/pillars/month/stemTenGod` `/pillars/hour/stemTenGod` `/interactions/0`

**Fields used here** · `systems.bazi.chart`

- `/pillars/day/stem` = `"壬"`
- `/pillars/month/stem` = `"甲"`
- `/pillars/month/stemTenGod` = `"食神"`
- `/pillars/hour/stem` = `"壬"`
- `/pillars/hour/stemTenGod` = `"比肩"`

##### A · Zi Wei · Career palace

**Chapter references**

- ziwei 9 · Career · Responsibilities in a group · `work` · `zw.work.seat.破軍.change` · `/palaces/8` `/palaces/2` `/palaces/0` `/palaces/4`

**Fields used here** · `systems.ziwei.chart`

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

##### A · Western · Public work and the Midheaven

**Chapter references**

- western 11 · Ascendant · First impressions · `ascendant` · `we.ascendant.Pisces` · `/ascendant` `/houseSystem`
- western 12 · Midheaven · Work in public · `midheaven` · `we.midheaven.Sagittarius` · `/midheaven` `/houseSystem` `/ascendant`

**Fields used here** · `systems.western.chart`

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

##### B · BaZi · The brief and the extra step

**Chapter references**

- bazi 2 · A role at work · `work` · `/pillars/year` `/pillars/month` `/pillars/day` `/pillars/hour` `/pillars/year/stemTenGod` `/pillars/month/stemTenGod` `/pillars/hour/stemTenGod` `/interactions/0`
- bazi 8 · Getting an idea across · `voice` · `/pillars/year` `/pillars/month` `/pillars/day` `/pillars/hour` `/pillars/year/stemTenGod` `/pillars/month/stemTenGod` `/pillars/hour/stemTenGod` `/interactions/0`

**Fields used here** · `systems.bazi.chart`

- `/pillars/day/stem` = `"癸"`
- `/pillars/month/stem` = `"甲"`
- `/pillars/month/stemTenGod` = `"伤官"`
- `/pillars/hour/stem` = `"壬"`
- `/pillars/hour/stemTenGod` = `"劫财"`

##### B · Zi Wei · Career palace

**Chapter references**

- ziwei 9 · Career · Responsibilities in a group · `work` · `zw.work.borrow.天機+天梁.change` · `/palaces/8` `/palaces/2` `/palaces/0` `/palaces/4`

**Fields used here** · `systems.ziwei.chart`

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

##### B · Western · Public work and the Midheaven

**Chapter references**

- western 11 · Ascendant · First impressions · `ascendant` · `we.ascendant.Pisces` · `/ascendant` `/houseSystem`
- western 12 · Midheaven · Work in public · `midheaven` · `we.midheaven.Sagittarius` · `/midheaven` `/houseSystem` `/ascendant`

**Fields used here** · `systems.western.chart`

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

#### Sources and licenses

- FatePal 1.5.0 · `fatepal-personal-report/1` · `1.0.0`
- FatePal contributors · https://github.com/PRCrecluse/fatepal · MIT
- OpenFate · adapted selection, presentation and optional script conversion
- Chart computation and chapter topics adapted from OpenFate Engineering. English notes by FatePal contributors. CC BY 4.0.
- <https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0>
- <https://github.com/openfate-ai/ziwei-engine/releases/tag/corpus-v1.0.0>
- <https://github.com/openfate-ai/astrology-engine/releases/tag/corpus-v1.0.0>
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## Methods and source files

- [Run the examples](https://github.com/PRCrecluse/fatepal/blob/main/docs/personal-report.md)
- [Source code](https://github.com/PRCrecluse/fatepal/blob/main/src/personal-report.mjs)
- [Start of Spring worked example](https://github.com/PRCrecluse/fatepal/blob/main/docs/start-of-spring.md)
- [February 2024 calendar · Hong Kong Observatory](https://www.hko.gov.hk/en/gts/astron2024/files/2024cal02.pdf)
- [Tests](https://github.com/PRCrecluse/fatepal/blob/main/test/personal-report.test.mjs)
- [All 39 chapters](https://prcrecluse.github.io/fatepal/compare/)
- [Zi Wei palaces](https://prcrecluse.github.io/fatepal/palaces/)
- [Check time zones](https://prcrecluse.github.io/fatepal/local-mcp/#fold)
- [Minute-by-minute search](https://prcrecluse.github.io/fatepal/reverse-bazi/)
- [House systems](https://prcrecluse.github.io/fatepal/houses/)
- [Credits](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)
