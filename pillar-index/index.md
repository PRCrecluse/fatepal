# Which dates match these Four Pillars?

Find the dates and civil minutes for a set of Four Pillars. Compare apparent solar time and civil time at 120° E, with the day starting at 23:00 or midnight.

120° E · UTC+08:00 · No daylight saving

[Find matching times](https://prcrecluse.github.io/fatepal/pillar-index/)

[Qingming · 3 min](https://prcrecluse.github.io/fatepal/pillar-index/#qingming) · [Start of Spring · 1 min](https://prcrecluse.github.io/fatepal/pillar-index/#lichun) · [Late Zi hour](https://prcrecluse.github.io/fatepal/pillar-index/#zi) · [June · 2 hours](https://prcrecluse.github.io/fatepal/pillar-index/#june) · [Two 14-minute windows](https://prcrecluse.github.io/fatepal/pillar-index/#apart)

Study · 2024-04-04

## Why do only three minutes match on 4 April 2024?

**甲辰 丁卯 戊戌 庚申** · Apparent solar · 23:00

- 2024-04-04 15:03 – 15:05 · 3 min
- 2084-03-20 15:08 – 17:07 · 120 min

First and last civil minute, both included

Qingming changes the month at 15:02:17 in this calendar. At 15:03 civil time, the apparent solar clock reads 15:00:07. The hour has changed, but the month is still 丁卯. The last matching reading is 15:02:07 at 15:05 civil time. At 15:06 the month is 戊辰. The same four pairs recur on 20 March 2084.

| Civil time | Apparent solar time | Solar month | Solar hour |
| --- | --- | --- | --- |
| 15:02 | 14:59:07 | 丁卯 | 己未 |
| 15:03 | 15:00:07 | 丁卯 | 庚申 |
| 15:04 | 15:01:07 | 丁卯 | 庚申 |
| 15:05 | 15:02:07 | 丁卯 | 庚申 |
| 15:06 | 15:03:07 | 戊辰 | 庚申 |

## What can twelve samples a day miss?

From 1 January 1900 through 22 November 2026, we checked 556,164 representative times from the OpenFate corpus at 120° E. At a 23:00 solar day boundary they give 402,736 distinct four-pair strings. Searching all 66,739,680 civil minutes gives 403,429. Of the additional 693, 692 touch a monthly boundary and one reaches the study cutoff. This comparison measures sampling coverage only.

[OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0) · [693 additional windows](https://prcrecluse.github.io/fatepal/pillar-index/additional.csv)

## Can two 14-minute matches have no minutes in common?

For 辛酉 己亥 乙亥 己卯 on 8 November 1921, apparent solar time gives 06:30–06:43 and civil time gives 06:46–06:59. Each window spans 14 minutes. A two-minute gap separates them.

With a 23:00 day boundary, 497,270 sets of Four Pillars have equal minute counts under the two clocks in the 1900–2099 index. Only 6,533 of those sets match exactly the same civil minutes.

[Two 14-minute windows](https://prcrecluse.github.io/fatepal/pillar-index/#apart) · [Method and data](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/README.md)

## Both clocks find 123 minutes. How many match on both?

For 甲辰 丁卯 戊戌 庚申, civil time and apparent solar time each give 123 minutes. They share 112, so there are 134 distinct civil minutes across the two searches.

[Check the five source rows](https://prcrecluse.github.io/fatepal/datasets/#intervals) · [JSON](https://prcrecluse.github.io/fatepal/datasets/overlap.json)

## Can the four pairs pinpoint a birth time?

One set of four pairs can fit different decades. The index checks second zero of each civil minute at one fixed offset. The selected clock is also used to look up the solar term. Historical zone changes, other longitudes and sub-minute transitions need a separate calculation. A match cannot identify a person or establish a birth time.

[Compare possible birth hours on FatePal](https://fatepal.ai/en/tools/birth-hour)

## FatePal Pillar Index 1.0.0

Compare all four settings on a grid of 105,190,560 minutes. The table has 1,866,256 intervals. Merge adjacent matches in a single column before counting its windows.

- [Download the table](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip)
- [Parquet](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/intervals.parquet)
- [Source & tests](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0/experiments/pillar-index)
- [FatePal Pillar Index 1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/pillar-index-v1.0.0)
- [693 additional windows](https://prcrecluse.github.io/fatepal/pillar-index/additional.csv)
- [JSON](https://prcrecluse.github.io/fatepal/pillar-index/summary.json)
- [OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0)
- [Credits and license](https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/attribution.txt)
- [Other locations](https://prcrecluse.github.io/fatepal/reverse-bazi/)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

[English](https://prcrecluse.github.io/fatepal/pillar-index/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/) · [日本語](https://prcrecluse.github.io/fatepal/ja/pillar-index/) · [한국어](https://prcrecluse.github.io/fatepal/ko/pillar-index/) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/pillar-index/) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/pillar-index/) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/) · [Español](https://prcrecluse.github.io/fatepal/es/pillar-index/) · [Français](https://prcrecluse.github.io/fatepal/fr/pillar-index/) · [Deutsch](https://prcrecluse.github.io/fatepal/de/pillar-index/) · [Italiano](https://prcrecluse.github.io/fatepal/it/pillar-index/)
