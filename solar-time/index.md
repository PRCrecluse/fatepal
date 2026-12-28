# Can true solar time change the hour pillar?

FatePal Solar Time Comparisons 1.0.0 · [FatePal](https://prcrecluse.github.io/fatepal/solar-time/) · [Source and instructions](https://github.com/PRCrecluse/fatepal/blob/main/experiments/solar/README.md)

Yes. A clock rollback can give two instants the same local time. In 24 such pairs, both instants gave the same BaZi hour pillar using civil time. With apparent solar time, 12 pairs gave different hour pillars. The Zi Wei Life palace branch differed in those same 12 pairs.

## Two readings of 01:30 · New York · 7 Nov 2021

Civil time gives 乙丑 twice. The two solar clocks fall on opposite sides of 01:00.

| FPX-049 | A | B |
| --- | --- | --- |
| Civil time | 01:30:00 · 乙丑 | 01:30:00 · 乙丑 |
| Apparent solar time | 00:50:20 · 甲子 | 01:50:20 · 乙丑 |

Here the chart clock gives 戊戌 for all four month pillars. At both UTC instants the solar term has passed, giving 己亥. Keep the two conventions separate.

## When do A and B disagree?

Each group has 24 synthetic pairs. A and B differ by one input. Compare the same two sides first using civil time and then using solar time. Each bar counts pairs where A and B differ on the selected field.

| Hour pillar | Civil time | Apparent solar time |
| --- | --- | --- |
| Day boundary | 0 / 24 | 0 / 24 |
| Repeated local time | 0 / 24 | 12 / 24 |
| One minute across a boundary | 24 / 24 | 2 / 24 |
| Fifteen minutes later | 0 / 24 | 0 / 24 |
| Latitude | 0 / 24 | 0 / 24 |
| Longitude | 0 / 24 | 12 / 24 |

## Does 23:08 always fall after the day boundary?

On 29 February 2000 at 120° E, 23:08 becomes 22:55:32. Changing the boundary from midnight to 23:00 now leaves both days at 丁巳. The civil comparison gave 丁巳 and 戊午. [FPX-002](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-002)

## What changes when the local time repeats?

In London the two readings of 01:30 are an hour apart. With solar correction the Life palace branch differs, 戌 and 酉. The Ascendant crosses from Leo to Virgo with either clock convention. [FPX-057](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-057)

## Can one minute change the hour pillar?

The wall clocks straddle 01:00. Their corrected times, 00:46:26 and 00:47:26, both give 壬子. Across 24 one-minute pairs the hour pillars differ in 24 civil comparisons and 2 solar comparisons. [FPX-073](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-073)

## Why did the placement date move back?

At the same instant, 111° E gives 23:20:26 on 28 February and 126° E gives 00:20:26 on the 29th in Zi Wei. Both use midnight as the day boundary. Only the first falls on the preceding day. [FPX-145](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-145)

## Reproduce the experiment

Start from the 168 synthetic pairs in FatePal Chart Pairs 1.0.0. Exclude FPX-025 through FPX-048 because the input that differs is already the solar switch. For the remaining 144 pairs, the four calculations give 576 rows. The cases deliberately sample boundaries. These counts do not estimate population rates or validate interpretations.

An independent Python check using Skyfield and JPL DE421 agreed on the day and hour pillars, placement date and rising sign for all 576 rows. It found eight month differences in just FPX-049 and FPX-053. Of the 288 solar rows, the Zi Wei clock was one second later than the BaZi clock in 151. Both times are shown. The check does not independently compute palace placements or rule matches.

```sh
npm ci --ignore-scripts
node experiments/solar/run.mjs FPX-049
node experiments/solar/run.mjs
```

[CSV · 576](https://prcrecluse.github.io/fatepal/solar-time/clocks.csv) · [JSONL · 144](https://prcrecluse.github.io/fatepal/solar-time/comparisons.jsonl) · [JSON · 6 × 18](https://prcrecluse.github.io/fatepal/solar-time/summary.json) · [SHA-256](https://prcrecluse.github.io/fatepal/solar-time/SHA256SUMS)

[Independent checks](https://prcrecluse.github.io/fatepal/verification/) · [Original pairs](https://prcrecluse.github.io/fatepal/data/) · [Apparent solar time](https://fatepal.ai/en/learn/calendar/mean-apparent-solar-time) · [Source and instructions](https://github.com/PRCrecluse/fatepal/blob/main/experiments/solar/README.md) · [OpenFate · Sources and changes](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## Method and case index

| ID | Field | Civil time · Hour pillar A → B | Apparent solar time · Hour pillar A → B | Apparent solar time · Life branch A → B |
| --- | --- | --- | --- | --- |
| [FPX-001](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-001) | Day boundary | 甲子 → 甲子 | 甲子 → 甲子 | 寅 → 寅 |
| [FPX-002](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-002) | Day boundary | 壬子 → 壬子 | 辛亥 → 辛亥 | 卯 → 卯 |
| [FPX-003](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-003) | Day boundary | 甲子 → 甲子 | 甲子 → 甲子 | 卯 → 卯 |
| [FPX-004](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-004) | Day boundary | 壬子 → 壬子 | 壬子 → 壬子 | 卯 → 卯 |
| [FPX-005](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-005) | Day boundary | 丙子 → 丙子 | 丙子 → 丙子 | 巳 → 巳 |
| [FPX-006](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-006) | Day boundary | 壬子 → 壬子 | 壬子 → 壬子 | 巳 → 巳 |
| [FPX-007](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-007) | Day boundary | 甲子 → 甲子 | 甲子 → 甲子 | 未 → 未 |
| [FPX-008](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-008) | Day boundary | 戊子 → 戊子 | 戊子 → 戊子 | 申 → 申 |
| [FPX-009](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-009) | Day boundary | 壬子 → 壬子 | 壬子 → 壬子 | 申 → 酉 |
| [FPX-010](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-010) | Day boundary | 丙子 → 丙子 | 丙子 → 丙子 | 戌 → 戌 |
| [FPX-011](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-011) | Day boundary | 庚子 → 庚子 | 庚子 → 庚子 | 戌 → 戌 |
| [FPX-012](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-012) | Day boundary | 壬子 → 壬子 | 壬子 → 壬子 | 子 → 子 |
| [FPX-013](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-013) | Day boundary | 丙子 → 丙子 | 丙子 → 丙子 | 丑 → 丑 |
| [FPX-014](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-014) | Day boundary | 庚子 → 庚子 | 庚子 → 庚子 | 寅 → 寅 |
| [FPX-015](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-015) | Day boundary | 庚子 → 庚子 | 庚子 → 庚子 | 卯 → 卯 |
| [FPX-016](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-016) | Day boundary | 甲子 → 甲子 | 甲子 → 甲子 | 辰 → 辰 |
| [FPX-017](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-017) | Day boundary | 丙子 → 丙子 | 丙子 → 丙子 | 巳 → 巳 |
| [FPX-018](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-018) | Day boundary | 壬子 → 壬子 | 壬子 → 壬子 | 午 → 午 |
| [FPX-019](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-019) | Day boundary | 甲子 → 甲子 | 甲子 → 甲子 | 未 → 未 |
| [FPX-020](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-020) | Day boundary | 庚子 → 庚子 | 己亥 → 己亥 | 申 → 申 |
| [FPX-021](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-021) | Day boundary | 甲子 → 甲子 | 甲子 → 甲子 | 酉 → 酉 |
| [FPX-022](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-022) | Day boundary | 戊子 → 戊子 | 戊子 → 戊子 | 酉 → 酉 |
| [FPX-023](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-023) | Day boundary | 壬子 → 壬子 | 壬子 → 壬子 | 亥 → 亥 |
| [FPX-024](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-024) | Day boundary | 甲子 → 甲子 | 甲子 → 甲子 | 子 → 子 |
| [FPX-049](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-049) | Repeated local time | 乙丑 → 乙丑 | 甲子 → 乙丑 | 亥 → 戌 |
| [FPX-050](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-050) | Repeated local time | 癸丑 → 癸丑 | 壬子 → 癸丑 | 亥 → 戌 |
| [FPX-051](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-051) | Repeated local time | 辛丑 → 辛丑 | 庚子 → 辛丑 | 戌 → 酉 |
| [FPX-052](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-052) | Repeated local time | 己丑 → 己丑 | 戊子 → 己丑 | 亥 → 戌 |
| [FPX-053](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-053) | Repeated local time | 乙丑 → 乙丑 | 甲子 → 乙丑 | 亥 → 戌 |
| [FPX-054](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-054) | Repeated local time | 癸丑 → 癸丑 | 壬子 → 癸丑 | 亥 → 戌 |
| [FPX-055](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-055) | Repeated local time | 辛丑 → 辛丑 | 庚子 → 辛丑 | 戌 → 酉 |
| [FPX-056](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-056) | Repeated local time | 己丑 → 己丑 | 戊子 → 己丑 | 亥 → 戌 |
| [FPX-057](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-057) | Repeated local time | 辛丑 → 辛丑 | 庚子 → 辛丑 | 戌 → 酉 |
| [FPX-058](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-058) | Repeated local time | 己丑 → 己丑 | 戊子 → 己丑 | 亥 → 戌 |
| [FPX-059](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-059) | Repeated local time | 丁丑 → 丁丑 | 丙子 → 丁丑 | 戌 → 酉 |
| [FPX-060](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-060) | Repeated local time | 乙丑 → 乙丑 | 甲子 → 乙丑 | 戌 → 酉 |
| [FPX-061](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-061) | Repeated local time | 辛丑 → 辛丑 | 辛丑 → 辛丑 | 酉 → 酉 |
| [FPX-062](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-062) | Repeated local time | 己丑 → 己丑 | 己丑 → 己丑 | 戌 → 戌 |
| [FPX-063](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-063) | Repeated local time | 丁丑 → 丁丑 | 丁丑 → 丁丑 | 酉 → 酉 |
| [FPX-064](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-064) | Repeated local time | 乙丑 → 乙丑 | 乙丑 → 乙丑 | 酉 → 酉 |
| [FPX-065](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-065) | Repeated local time | 辛丑 → 辛丑 | 辛丑 → 辛丑 | 寅 → 寅 |
| [FPX-066](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-066) | Repeated local time | 己丑 → 己丑 | 己丑 → 己丑 | 卯 → 卯 |
| [FPX-067](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-067) | Repeated local time | 丁丑 → 丁丑 | 丁丑 → 丁丑 | 寅 → 寅 |
| [FPX-068](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-068) | Repeated local time | 己丑 → 己丑 | 己丑 → 己丑 | 寅 → 寅 |
| [FPX-069](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-069) | Repeated local time | 辛丑 → 辛丑 | 辛丑 → 辛丑 | 寅 → 寅 |
| [FPX-070](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-070) | Repeated local time | 己丑 → 己丑 | 己丑 → 己丑 | 卯 → 卯 |
| [FPX-071](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-071) | Repeated local time | 丁丑 → 丁丑 | 丁丑 → 丁丑 | 寅 → 寅 |
| [FPX-072](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-072) | Repeated local time | 己丑 → 己丑 | 己丑 → 己丑 | 寅 → 寅 |
| [FPX-073](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-073) | One minute across a boundary | 壬子 → 癸丑 | 壬子 → 壬子 | 寅 → 寅 |
| [FPX-074](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-074) | One minute across a boundary | 辛丑 → 壬寅 | 辛丑 → 辛丑 | 丑 → 丑 |
| [FPX-075](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-075) | One minute across a boundary | 甲寅 → 乙卯 | 甲寅 → 甲寅 | 丑 → 丑 |
| [FPX-076](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-076) | One minute across a boundary | 癸卯 → 甲辰 | 癸卯 → 癸卯 | 子 → 子 |
| [FPX-077](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-077) | One minute across a boundary | 戊辰 → 己巳 | 己巳 → 己巳 | 子 → 子 |
| [FPX-078](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-078) | One minute across a boundary | 乙巳 → 丙午 | 丙午 → 丙午 | 亥 → 亥 |
| [FPX-079](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-079) | One minute across a boundary | 戊午 → 己未 | 戊午 → 戊午 | 丑 → 丑 |
| [FPX-080](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-080) | One minute across a boundary | 癸未 → 甲申 | 癸未 → 癸未 | 丑 → 丑 |
| [FPX-081](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-081) | One minute across a boundary | 戊申 → 己酉 | 己酉 → 己酉 | 亥 → 亥 |
| [FPX-082](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-082) | One minute across a boundary | 癸酉 → 甲戌 | 甲戌 → 甲戌 | 子 → 子 |
| [FPX-083](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-083) | One minute across a boundary | 戊戌 → 己亥 | 己亥 → 己亥 | 亥 → 亥 |
| [FPX-084](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-084) | One minute across a boundary | 辛亥 → 壬子 | 壬子 → 壬子 | 子 → 子 |
| [FPX-085](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-085) | One minute across a boundary | 甲子 → 乙丑 | 甲子 → 甲子 | 丑 → 丑 |
| [FPX-086](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-086) | One minute across a boundary | 己丑 → 庚寅 | 己丑 → 己丑 | 丑 → 丑 |
| [FPX-087](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-087) | One minute across a boundary | 庚寅 → 辛卯 | 庚寅 → 庚寅 | 丑 → 丑 |
| [FPX-088](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-088) | One minute across a boundary | 乙卯 → 丙辰 | 乙卯 → 丙辰 | 丑 → 子 |
| [FPX-089](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-089) | One minute across a boundary | 戊辰 → 己巳 | 己巳 → 己巳 | 子 → 子 |
| [FPX-090](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-090) | One minute across a boundary | 乙巳 → 丙午 | 乙巳 → 乙巳 | 丑 → 丑 |
| [FPX-091](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-091) | One minute across a boundary | 戊午 → 己未 | 戊午 → 戊午 | 丑 → 丑 |
| [FPX-092](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-092) | One minute across a boundary | 乙未 → 丙申 | 乙未 → 乙未 | 子 → 子 |
| [FPX-093](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-093) | One minute across a boundary | 庚申 → 辛酉 | 庚申 → 辛酉 | 丑 → 子 |
| [FPX-094](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-094) | One minute across a boundary | 乙酉 → 丙戌 | 丙戌 → 丙戌 | 亥 → 亥 |
| [FPX-095](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-095) | One minute across a boundary | 庚戌 → 辛亥 | 辛亥 → 辛亥 | 子 → 子 |
| [FPX-096](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-096) | One minute across a boundary | 癸亥 → 甲子 | 甲子 → 甲子 | 子 → 子 |
| [FPX-097](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-097) | Fifteen minutes later | 壬子 → 壬子 | 壬子 → 壬子 | 寅 → 寅 |
| [FPX-098](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-098) | Fifteen minutes later | 辛丑 → 辛丑 | 辛丑 → 辛丑 | 丑 → 丑 |
| [FPX-099](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-099) | Fifteen minutes later | 癸丑 → 癸丑 | 癸丑 → 癸丑 | 寅 → 寅 |
| [FPX-100](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-100) | Fifteen minutes later | 壬寅 → 壬寅 | 壬寅 → 壬寅 | 丑 → 丑 |
| [FPX-101](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-101) | Fifteen minutes later | 丙寅 → 丙寅 | 丙寅 → 丙寅 | 卯 → 卯 |
| [FPX-102](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-102) | Fifteen minutes later | 癸卯 → 癸卯 | 癸卯 → 癸卯 | 寅 → 寅 |
| [FPX-103](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-103) | Fifteen minutes later | 乙卯 → 乙卯 | 乙卯 → 乙卯 | 辰 → 辰 |
| [FPX-104](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-104) | Fifteen minutes later | 庚辰 → 庚辰 | 庚辰 → 庚辰 | 辰 → 辰 |
| [FPX-105](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-105) | Fifteen minutes later | 甲辰 → 甲辰 | 甲辰 → 甲辰 | 辰 → 辰 |
| [FPX-106](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-106) | Fifteen minutes later | 己巳 → 己巳 | 己巳 → 己巳 | 巳 → 巳 |
| [FPX-107](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-107) | Fifteen minutes later | 癸巳 → 癸巳 | 癸巳 → 癸巳 | 巳 → 巳 |
| [FPX-108](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-108) | Fifteen minutes later | 丙午 → 丙午 | 丙午 → 丙午 | 午 → 午 |
| [FPX-109](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-109) | Fifteen minutes later | 庚午 → 庚午 | 庚午 → 庚午 | 未 → 未 |
| [FPX-110](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-110) | Fifteen minutes later | 乙未 → 乙未 | 乙未 → 乙未 | 未 → 未 |
| [FPX-111](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-111) | Fifteen minutes later | 乙未 → 乙未 | 乙未 → 乙未 | 申 → 申 |
| [FPX-112](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-112) | Fifteen minutes later | 庚申 → 庚申 | 庚申 → 庚申 | 申 → 申 |
| [FPX-113](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-113) | Fifteen minutes later | 壬申 → 壬申 | 壬申 → 壬申 | 酉 → 酉 |
| [FPX-114](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-114) | Fifteen minutes later | 己酉 → 己酉 | 己酉 → 己酉 | 酉 → 酉 |
| [FPX-115](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-115) | Fifteen minutes later | 辛酉 → 辛酉 | 辛酉 → 辛酉 | 戌 → 戌 |
| [FPX-116](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-116) | Fifteen minutes later | 戊戌 → 戊戌 | 戊戌 → 戊戌 | 酉 → 酉 |
| [FPX-117](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-117) | Fifteen minutes later | 壬戌 → 壬戌 | 壬戌 → 壬戌 | 亥 → 亥 |
| [FPX-118](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-118) | Fifteen minutes later | 丁亥 → 丁亥 | 丁亥 → 丁亥 | 戌 → 戌 |
| [FPX-119](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-119) | Fifteen minutes later | 辛亥 → 辛亥 | 辛亥 → 辛亥 | 子 → 子 |
| [FPX-120](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-120) | Fifteen minutes later | 甲子 → 甲子 | 甲子 → 甲子 | 子 → 子 |
| [FPX-121](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-121) | Latitude | 壬子 → 壬子 | 壬子 → 壬子 | 寅 → 寅 |
| [FPX-122](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-122) | Latitude | 辛丑 → 辛丑 | 辛丑 → 辛丑 | 丑 → 丑 |
| [FPX-123](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-123) | Latitude | 癸丑 → 癸丑 | 癸丑 → 癸丑 | 寅 → 寅 |
| [FPX-124](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-124) | Latitude | 壬寅 → 壬寅 | 壬寅 → 壬寅 | 丑 → 丑 |
| [FPX-125](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-125) | Latitude | 丙寅 → 丙寅 | 丙寅 → 丙寅 | 卯 → 卯 |
| [FPX-126](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-126) | Latitude | 癸卯 → 癸卯 | 癸卯 → 癸卯 | 寅 → 寅 |
| [FPX-127](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-127) | Latitude | 乙卯 → 乙卯 | 乙卯 → 乙卯 | 辰 → 辰 |
| [FPX-128](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-128) | Latitude | 庚辰 → 庚辰 | 庚辰 → 庚辰 | 辰 → 辰 |
| [FPX-129](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-129) | Latitude | 甲辰 → 甲辰 | 甲辰 → 甲辰 | 辰 → 辰 |
| [FPX-130](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-130) | Latitude | 己巳 → 己巳 | 己巳 → 己巳 | 巳 → 巳 |
| [FPX-131](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-131) | Latitude | 癸巳 → 癸巳 | 癸巳 → 癸巳 | 巳 → 巳 |
| [FPX-132](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-132) | Latitude | 丙午 → 丙午 | 丙午 → 丙午 | 午 → 午 |
| [FPX-133](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-133) | Latitude | 庚午 → 庚午 | 庚午 → 庚午 | 未 → 未 |
| [FPX-134](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-134) | Latitude | 乙未 → 乙未 | 乙未 → 乙未 | 未 → 未 |
| [FPX-135](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-135) | Latitude | 乙未 → 乙未 | 乙未 → 乙未 | 申 → 申 |
| [FPX-136](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-136) | Latitude | 庚申 → 庚申 | 庚申 → 庚申 | 申 → 申 |
| [FPX-137](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-137) | Latitude | 壬申 → 壬申 | 壬申 → 壬申 | 酉 → 酉 |
| [FPX-138](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-138) | Latitude | 己酉 → 己酉 | 己酉 → 己酉 | 酉 → 酉 |
| [FPX-139](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-139) | Latitude | 辛酉 → 辛酉 | 辛酉 → 辛酉 | 戌 → 戌 |
| [FPX-140](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-140) | Latitude | 戊戌 → 戊戌 | 戊戌 → 戊戌 | 酉 → 酉 |
| [FPX-141](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-141) | Latitude | 壬戌 → 壬戌 | 壬戌 → 壬戌 | 亥 → 亥 |
| [FPX-142](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-142) | Latitude | 丁亥 → 丁亥 | 丁亥 → 丁亥 | 戌 → 戌 |
| [FPX-143](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-143) | Latitude | 辛亥 → 辛亥 | 辛亥 → 辛亥 | 子 → 子 |
| [FPX-144](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-144) | Latitude | 甲子 → 甲子 | 甲子 → 甲子 | 子 → 子 |
| [FPX-145](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-145) | Longitude | 壬子 → 壬子 | 壬子 → 壬子 | 寅 → 寅 |
| [FPX-146](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-146) | Longitude | 辛丑 → 辛丑 | 庚子 → 辛丑 | 寅 → 丑 |
| [FPX-147](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-147) | Longitude | 癸丑 → 癸丑 | 癸丑 → 癸丑 | 寅 → 寅 |
| [FPX-148](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-148) | Longitude | 壬寅 → 壬寅 | 辛丑 → 壬寅 | 寅 → 丑 |
| [FPX-149](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-149) | Longitude | 丙寅 → 丙寅 | 丙寅 → 丙寅 | 卯 → 卯 |
| [FPX-150](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-150) | Longitude | 癸卯 → 癸卯 | 壬寅 → 癸卯 | 卯 → 寅 |
| [FPX-151](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-151) | Longitude | 乙卯 → 乙卯 | 乙卯 → 乙卯 | 辰 → 辰 |
| [FPX-152](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-152) | Longitude | 庚辰 → 庚辰 | 己卯 → 庚辰 | 巳 → 辰 |
| [FPX-153](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-153) | Longitude | 甲辰 → 甲辰 | 甲辰 → 甲辰 | 辰 → 辰 |
| [FPX-154](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-154) | Longitude | 己巳 → 己巳 | 戊辰 → 己巳 | 午 → 巳 |
| [FPX-155](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-155) | Longitude | 癸巳 → 癸巳 | 癸巳 → 癸巳 | 巳 → 巳 |
| [FPX-156](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-156) | Longitude | 丙午 → 丙午 | 乙巳 → 丙午 | 未 → 午 |
| [FPX-157](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-157) | Longitude | 庚午 → 庚午 | 庚午 → 庚午 | 未 → 未 |
| [FPX-158](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-158) | Longitude | 乙未 → 乙未 | 甲午 → 乙未 | 申 → 未 |
| [FPX-159](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-159) | Longitude | 乙未 → 乙未 | 乙未 → 乙未 | 申 → 申 |
| [FPX-160](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-160) | Longitude | 庚申 → 庚申 | 己未 → 庚申 | 酉 → 申 |
| [FPX-161](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-161) | Longitude | 壬申 → 壬申 | 壬申 → 壬申 | 酉 → 酉 |
| [FPX-162](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-162) | Longitude | 己酉 → 己酉 | 戊申 → 己酉 | 戌 → 酉 |
| [FPX-163](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-163) | Longitude | 辛酉 → 辛酉 | 辛酉 → 辛酉 | 戌 → 戌 |
| [FPX-164](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-164) | Longitude | 戊戌 → 戊戌 | 丁酉 → 戊戌 | 戌 → 酉 |
| [FPX-165](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-165) | Longitude | 壬戌 → 壬戌 | 壬戌 → 壬戌 | 亥 → 亥 |
| [FPX-166](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-166) | Longitude | 丁亥 → 丁亥 | 丙戌 → 丁亥 | 亥 → 戌 |
| [FPX-167](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-167) | Longitude | 辛亥 → 辛亥 | 辛亥 → 辛亥 | 子 → 子 |
| [FPX-168](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-168) | Longitude | 甲子 → 甲子 | 癸亥 → 甲子 | 丑 → 子 |
