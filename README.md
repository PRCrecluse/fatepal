# FatePal Chart Lab

[**Try the live comparison**](https://prcrecluse.github.io/fatepal/) · [FatePal developer guide](https://fatepal.ai/en/developers) · [Download the offline app](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Chart-Lab.html)

[简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Tiếng Việt](README.vi.md) · [Bahasa Indonesia](README.id.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md)

**FatePal Chart Lab** is an open-source calculator for comparing **BaZi (Four Pillars), Zi Wei Dou Shu (Ziwei) and Western astrology**. Give it a local time, a UTC offset and coordinates. Change one setting and see exactly which chart fields change.

[**BaZi solar month calendar and personal report**](https://prcrecluse.github.io/fatepal/solar-months/) · [See both months](https://prcrecluse.github.io/fatepal/solar-months/#compare) · [Compare both rules](https://prcrecluse.github.io/fatepal/solar-months/#leap) · [Download ZIP](https://github.com/PRCrecluse/fatepal/releases/download/solar-months-v1.0.0/FatePal-Solar-Months-1.0.0.zip)

[Why do two calendars both say 15:40 but give different pillars?](https://prcrecluse.github.io/fatepal/solar-months/#liqiu) On August 7, 2017 in Hong Kong, the table changes at 15:40:01 and the reference at 15:39:59.85. Both round to 15:40. At 15:40:00 the table still gives 丁未 and the reference gives 戊申. From second 01 through 59, both give 戊申. [Reproduce the comparisons](experiments/solar-months/README.md)

[**Local MCP for BaZi, Zi Wei Dou Shu and Western astrology**](https://prcrecluse.github.io/fatepal/local-tools/) · [Download offline ZIP](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip) · [Input schemas](https://prcrecluse.github.io/fatepal/local-tools/tools.json)

[Can the same Four Pillars give two Midheaven angles?](https://prcrecluse.github.io/fatepal/local-tools/#region) Both occurrences of 01:30 in New York give the same four pillars using civil time. The Midheaven moves from 57.4125° to 71.6983°. The two clock readings are an hour apart in UTC. `node check.mjs --city new-york` · [Check all 18 examples after extracting the ZIP](https://prcrecluse.github.io/fatepal/local-tools/#start)

[**Create a personal chart report**](https://prcrecluse.github.io/fatepal/personal-report/) · [Calculate all three charts](https://prcrecluse.github.io/fatepal/#view=reader&lang=en) · [Reproduce the report from source](docs/personal-report.md)

Pick a question about work, an agreement or the pace of a day. A report compares the three charts, offers an alternative explanation and shows the fields each reading uses. Keep one birth time or compare two settings on your device. [Connect a local MCP client](docs/local-personal-report.md) to read the result as Markdown and structured data.

**What if I only know the date of birth?** [Check the full date or a shorter range](https://prcrecluse.github.io/fatepal/birth-time-report/). In 15 synthetic windows, 110 of 225 questions kept their wording. The cited chart fields still changed in 26 of those 110. [Try a three-minute example](https://prcrecluse.github.io/fatepal/birth-time-report/#three) · [Inspect the evidence](experiments/time-report/README.md)

**When do the same Four Pillars fit three minutes and two hours?** For 甲辰 丁卯 戊戌 庚申 at 120° E (UTC+08:00), the 23:00 solar day rule gives 15:03–15:05 on 4 April 2024 and 15:08–17:07 on 20 March 2084. Both endpoints count. [Search 1900–2099](https://prcrecluse.github.io/fatepal/pillar-index/#qingming) · [Download the Parquet data](https://github.com/PRCrecluse/fatepal/releases/tag/pillar-index-v1.0.0)

**Did four minutes change the year pillar?** On 4 February 2024 the two Beijing times straddle the Start of Spring. The chart clock keeps 癸卯 and 乙丑 on both sides. The term table at 16:29 gives 甲辰 and 丙寅. [Compare the two clocks](https://prcrecluse.github.io/fatepal/personal-report/#lichun) · [Reproduce the calculation](docs/start-of-spring.md)

**Which of two charts has reached its first BaZi luck cycle?**

On 1 December 2002, one chart is still before onset and the other is in 癸未. Both have a Sun–Jupiter conjunction. It is applying in A and separating in B. [Recreate the two charts](docs/date-study.md)

[Compare two birth times on one date](https://prcrecluse.github.io/fatepal/date-study/) · [BaZi luck cycles and first onset](https://prcrecluse.github.io/fatepal/luck-cycle/) · [One birth minute, 60 seconds](https://prcrecluse.github.io/fatepal/birth-seconds/) · [Zi Wei time layers](https://prcrecluse.github.io/fatepal/ziwei-timing/) · [Western transit aspects](https://prcrecluse.github.io/fatepal/transit-aspects/)

[Six timing tools for a local MCP client](docs/local-timing.md) · [Download the offline MCP kit](https://github.com/PRCrecluse/fatepal/releases/download/timing-v1.0.0/FatePal-Timing-MCP-1.0.0.zip) · [Open the chart studies notebook](notebooks/chart-studies/FatePal-Chart-Studies.ipynb) · [Run with Hugging Face Datasets](notebooks/chart-studies/README.md)

[Explore 168 paired cases](docs/cases.md) · [Look up 147 rules](docs/rules.md) · [Use the JavaScript API](docs/api.md) · [Connect an MCP client](docs/agents.md)

[Open FPX-001 in the browser](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=en) · [Compare the New York clock rollback](https://prcrecluse.github.io/fatepal/#case=FPX-049&lang=en) · [Watch a rising sign change](https://prcrecluse.github.io/fatepal/#case=FPX-099&lang=en)

[Filter by changed field and download Parquet](https://prcrecluse.github.io/fatepal/data/) · [Check 48 Four Pillars inputs](https://prcrecluse.github.io/fatepal/data/four-pillars/)

[BaZi Ten Gods calculator](https://prcrecluse.github.io/fatepal/pillars/) · [35 Zi Wei Dou Shu examples](experiments/ziwei/README.md)

[**Can midnight still belong to yesterday?**](https://prcrecluse.github.io/fatepal/late-zi/) A 00:00 local record becomes 23:59:59 on the BaZi clock. Across 17 windows, 93 hour-pillar warnings reduce to 61 UTC instants and one string. [Reproduce the count from six datasets](experiments/late-zi/README.md).

[**Find the dataset for a calculation**](https://prcrecluse.github.io/fatepal/datasets/) · [Look up a timing record](https://prcrecluse.github.io/fatepal/timing-data/) · [Run the bilingual notebook](notebooks/timing/README.md)

[**How do I trace a chart to its source rows?**](https://prcrecluse.github.io/fatepal/case-rows/#FPX-025-B) FPX-025-B uses `FPX-001-A` for Zi Wei and `FPX-025-A` for Western houses. Follow the aliases across ten Parquet tables or [verify the join with Python and SQLite](huggingface/case-rows/README.md).

[**When may an hour pillar rule out a Zi Wei placement?**](https://prcrecluse.github.io/fatepal/datasets/#mcp_checks) Take Life at 丑, Body at 卯 and the pillar 壬子. Unknown hour boundaries ([FPH-646](https://prcrecluse.github.io/fatepal/datasets/#FPH-646)) or different ones ([FPH-074](https://prcrecluse.github.io/fatepal/datasets/#FPH-074)) leave two placements. If both charts share boundaries ([FPH-360](https://prcrecluse.github.io/fatepal/datasets/#FPH-360)), neither placement fits. [Trace a tool request back to the chart](https://prcrecluse.github.io/fatepal/datasets/#trace=FPX-025-A-2-swap-shared) · [Score 858 requests](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-Clock-Scoring-1.0.0.zip) · [Download all ten datasets](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

[**Does a repeated birth time change my chart?**](https://prcrecluse.github.io/fatepal/repeated-time/#repeat=FPX-050-0130-solar_00) Across 24 clock rollbacks, the two instants had different hour pillars in 0 of 1,320 local minutes on civil time and 624 on apparent solar time. Select a minute and open the corresponding chapters. [Method and data](experiments/repeated-time/README.md) · [Offline kit](https://github.com/PRCrecluse/fatepal/releases/download/repeated-time-v1.0.0/FatePal-Repeated-Time-1.0.0.zip)

Can a one-second difference move the calculated onset by nearly an hour? Compare [seconds 10 and 11 of FPX-002-A](https://prcrecluse.github.io/fatepal/datasets/#birth_seconds). The guide links to the exact records and includes a Python check using Hugging Face Datasets. Its 31 tables come from ten datasets with different units.

**[Both clocks find 123 minutes. How many match on both?](https://prcrecluse.github.io/fatepal/datasets/#intervals)** For 甲辰 丁卯 戊戌 庚申, civil time and apparent solar time each give 123 minutes. They share 112, so there are 134 distinct civil minutes across the two searches. 1900–2099 · 120° E · UTC+08:00 · Day starts at 23:00 · No daylight saving time.

## Which minute, palace or house should I check?

- [Reverse BaZi search](https://prcrecluse.github.io/fatepal/reverse-bazi/) At 120° E and UTC+08:00, 乙亥 壬午 丁丑 乙巳 matches 120 civil minutes on 15 June 1995. Both 09:00 and 09:37 fit. The four pillars cannot identify a unique minute.
- [Zi Wei Dou Shu palace lookup](https://prcrecluse.github.io/fatepal/palaces/) Why does an empty Career palace still show a transformation? In FPX-018 B it holds Wen Chang with Hua Ke. Tian Ji and Tian Liang belong to the opposite palace.
- [Whole-sign and equal houses](https://prcrecluse.github.io/fatepal/houses/) In the Taipei example, Venus moves from house 3 to house 2 when the first cusp shifts from the start of the rising sign to the Ascendant. The planet stays at 4.42743609°.

Run the [three reproducible checks](docs/chart-studies.md) from a source checkout. All examples use synthetic inputs.

## Can a Four Pillars search miss all matching minutes?

Yes. On 4 February 2024 at UTC+08:00, with civil time, 120° E and a 23:00 day boundary, sampling at second zero of each minute gives 甲辰 丙寅 戊戌 庚申 from **16:28 through 16:59**. All 32 samples fall between hourly checks. The calendar marks the transition at 16:27:07. [Verify both endpoints and their neighbors](experiments/clock-resolution/README.md). For a different kind of boundary, [compare civil time and apparent solar time using two day starts](experiments/clock-settings/README.md).

The [Chart Studies dataset](huggingface/studies/README.md) lets you check 73 reverse queries, 1,500 Zi Wei palace records and 2,880 planet placements separately with Hugging Face Datasets.

For a [BaZi or Zi Wei MCP client](docs/local-chart-studies.md), run the three studies directly from source. Personal reports and chart studies together give you 11 tools. [Timing and branch checks](docs/local-timing.md) bring that to 17. The original local download keeps its seven tools and the public server keeps its 12 example tools.

```sh
node src/local-mcp.mjs --allow-local-inputs --allow-chart-studies < examples/local-chart-studies.jsonl
```

## Can a BaZi or Zi Wei Dou Shu MCP server read a custom chart?

[**FatePal Local MCP**](https://prcrecluse.github.io/fatepal/local-mcp/) has seven opt-in tools for BaZi, Ziwei and Western astrology. Use [the portable ZIP](https://github.com/PRCrecluse/fatepal/releases/download/local-mcp-v1.5.0/FatePal-Local-MCP-1.5.0.zip) with Node.js 20 or later. Unzip it, open a terminal in that folder and replay the 15 synthetic calls.

```sh
node fatepal-local.mjs --allow-local-inputs < requests.jsonl
```

- [New York, 01:30](https://prcrecluse.github.io/fatepal/local-mcp/#fold) occurs at both 05:30 and 06:30 UTC on 7 November 2021. Resolve the local minute before choosing an offset. An optional named-zone check rejects skipped minutes and inconsistent offsets.
- [An English BaZi reading](https://prcrecluse.github.io/fatepal/local-mcp/#comparison) keeps its wording when 09:37 becomes 13:37. The hour stem changes from Indirect Resource to Friend. Follow the cited field to see why.
- [The Zi Wei Life palace](https://prcrecluse.github.io/fatepal/local-mcp/#life) contains the Sun and Moon in the morning example. [The pattern check](https://prcrecluse.github.io/fatepal/local-mcp/#lights) cites the two principal stars separately.
- [A Western T-Square](https://prcrecluse.github.io/fatepal/local-mcp/#square) places Mars at the apex. The nearest [Grand Trine](https://prcrecluse.github.io/fatepal/local-mcp/#trine) misses even its closest angle by 10.67°.

The [12 public-example tools](docs/agents.md) remain separate. The optional process reads standard input, but a client can log or forward it. Keep personal records out of public issues. [Input reference](docs/local-mcp.md) · [Reproduce the comparison with OpenFate MCP](experiments/stdio-comparison/README.md) · [Checksums](https://github.com/PRCrecluse/fatepal/releases/download/local-mcp-v1.5.0/SHA256SUMS)

## Which birth chart readings change when I adjust the time?

[Compare two reports locally](https://prcrecluse.github.io/fatepal/compare/) across **39 chapters and 147 pattern rules**. Change the time or a chart setting, then inspect the wording, cited fields and failed checks side by side. The downloadable page works offline. Keep any exported inputs private.

| Question | Reproducible answer |
| --- | --- |
| Can the wording stay the same while the evidence changes? | [At 03:02](docs/reading-comparison.md), solar correction moves the BaZi clock to 02:55:27. The hour stem's Ten God changes from Direct Officer to Indirect Wealth. The short English relationship note stays the same. |
| Does one missed condition rule out a pattern? | [Transformation to Fire](https://prcrecluse.github.io/fatepal/patterns/#bazi-transform-fire) matches at 12:59 on 18 May 1990. One failed check at 13:00 yields `review`. The 16:30 sample yields `outside`. |
| How many rules change if a new day starts at 23:00? | [FPX-001](https://prcrecluse.github.io/fatepal/patterns/#FPX-001) changes nine of 147 outcomes. [FPX-099](https://prcrecluse.github.io/fatepal/patterns/#FPX-099) moves the clock by 15 minutes and the Ascendant changes degree, with all 147 outcomes unchanged. |

[Search the pattern index](https://prcrecluse.github.io/fatepal/patterns/) by English or Chinese name. The original 168 pairs cover 106 rules with a positive result. [81 additional clock readings](experiments/pattern-coverage/README.md) bring that total to **139**. Six rules have only negative examples and two require personal observations. These counts measure test coverage. They cannot establish predictive accuracy.

Use [a local input](docs/local-rule-evidence.md) or [replay a public rule](docs/pattern-evidence.md). For analysis, open the [executed notebook](notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb) and [download the 49,392 decisions](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) in Hugging Face Datasets format.

### Why do six Zi Wei patterns have no positive example?

[Inspect two charts one minute apart](https://prcrecluse.github.io/fatepal/ziwei-rules/#lights-emperor). At 18:59 on 15 June 2004, Zi Wei sits in Life. At 19:00 the Sun and Moon flank Life, but Zi Wei has moved away. Both conditions would have to hold together. [Check the six necessary conditions](experiments/ziwei-six/README.md) across 103,680 logical combinations under this placement profile. The combinations include configurations that cannot occur in a calendar. They do not measure how often a person has a pattern.

## What if I only know my approximate birth time?

[Compare a range of birth times](https://prcrecluse.github.io/fatepal/birth-time/) in a browser. Follow the minute-by-minute changes in BaZi, Zi Wei Dou Shu and Western astrology. Select a time to compare its reading and cited fields with the first chart. The page runs offline after download.

In the Shanghai example from 22:45 to 23:15, **6 of 12 labels** stay fixed with the [day starting at 23:00](https://prcrecluse.github.io/fatepal/birth-time/#FPW-001). **9 of 12** stay fixed with a [midnight boundary](https://prcrecluse.github.io/fatepal/birth-time/#FPW-002). A [one-second difference between two solar clocks](https://prcrecluse.github.io/fatepal/birth-time/#FPW-016) can even put the readings on opposite sides of the selected day boundary.

[Reproduce all 17 ranges](experiments/window/README.md) · [Check the 1,841 observations](experiments/window/observations.csv) · [Inspect the astronomy](experiments/window/reference/README.md) · [Trace natal fields and cycle timing](docs/api.md#how-do-i-compare-a-range-of-times) · [Load both tables with Hugging Face Datasets](huggingface/windows/README.md)

## Why can two charts disagree after 23:00?

In [FPX-001](docs/guide.md#fpx-001), the clock reads **23:55 on 29 February 2024**, UTC+08:00. Only the day boundary changes. Both charts use civil time at 120° E, 30.25° N.

| Field | Change day at midnight | Change day at 23:00 |
| --- | --- | --- |
| BaZi day pillar | 癸亥 · Gui Hai | 甲子 · Jia Zi |
| BaZi hour pillar | 甲子 | 甲子 |
| Zi Wei placement date | 29 February | 1 March |
| Western Ascendant | 237.9188° | 237.9188° |

The day pillar changes while the hour pillar stays fixed under these rules. The Ascendant uses the same instant and coordinates. [See the minute-by-minute explanation](https://fatepal.ai/en/learn/calendar/zi-hour-rollover).

![FatePal compares both day boundaries at the same time and keeps the underlying inputs visible](docs/assets/comparison.png)

## Do the day boundary and true solar time affect the same pillars in BaZi?

They changed different pillars in these tests. Of **24 day boundary comparisons**, all 24 changed the day and none changed the hour. Of **24 true solar time comparisons**, 14 changed the hour and none changed the day. The other systems respond differently to the same setting.

| Change one input | BaZi · Four Pillars | Zi Wei Dou Shu | Western astrology |
| --- | --- | --- | --- |
| [Change the day at 23:00](https://prcrecluse.github.io/fatepal/data/#FPX-001-note) | 24 day pillars changed | 24 placement dates changed | 0 rising signs changed |
| [Use apparent solar time](https://prcrecluse.github.io/fatepal/data/#FPX-025-note) | 14 hour pillars changed | 14 Life palace branches changed | 0 rising signs changed |
| [Select the other UTC offset](https://prcrecluse.github.io/fatepal/data/#FPX-049-note) | 0 hour pillars changed | 0 placement dates changed | 7 rising signs changed |

[Run the notebook](examples/chart_comparisons.ipynb) to recalculate all 18 fields from the original values. Every row above represents a different group of 24 synthetic pairs. These counts describe the selected cases only.

### 八字、紫微斗数和西洋占星排盘为什么对不上？

先核对出生地当时的时差，再分开检查真太阳时和换日规则。[FPX-025](https://prcrecluse.github.io/fatepal/zh-cn/data/#FPX-025-note) 保持东八区和东经 115° 不变，01:04 校正为 00:31:26，时柱从癸丑变成壬子。西占使用的出生瞬间没变，上升星座也没变。

**繁體中文**　[FPX-001](https://prcrecluse.github.io/fatepal/zh-tw/data/#FPX-001-note) 的出生時間是 23:55。改用子初換日後，日柱由癸亥變成甲子，紫微安星日期也往後移一天。這一組的時柱仍是甲子。[核對回撥時刻與交節時間](https://prcrecluse.github.io/fatepal/zh-tw/verification/)。

**出生时区回拨，四柱和紫微斗数会一起变吗？** 纽约 2021 年 11 月 7 日的两个 01:30 相隔一小时。按钟表时间排盘，两次都是乙丑时，命宫都在戌。改用真太阳时后，八字取时为 00:50:20 和 01:50:20，时柱分别是甲子和乙丑，紫微命宫分别在亥和戌。[查看四次排盘](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-049) · [繁體中文對照](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-049)

## Does true solar time change a BaZi hour pillar during a clock rollback?

In 24 repeated-time pairs, A and B produced the same hour pillar in every civil-time comparison. Switch **both** sides to apparent solar time and the two hour pillars differ in 12 pairs. The Zi Wei Life palace branch differs in those same 12 pairs. These are deliberately selected examples.

[Compare 144 pairs across 18 fields](https://prcrecluse.github.io/fatepal/solar-time/) · [Reproduce the four calculations for New York](experiments/solar/README.md) · [Download 576 rows](https://prcrecluse.github.io/fatepal/solar-time/clocks.csv)

## Can a clock rollback change the month pillar?

For the two New York readings of **01:30 on 7 November 2021**, the answer is no under either convention. The choice of clock scale matters. The report gives **戊戌** for both readings. Comparing the UTC instants to the Winter Commences solar term gives **己亥** for both. The reading keeps its original pillars and flags the fallback estimate for luck-cycle timing.

[Compare both instants](https://prcrecluse.github.io/fatepal/#case=FPX-049&lang=en) · [Check all 336 inputs](https://prcrecluse.github.io/fatepal/verification/) · [Reproduce with Skyfield and JPL DE421](verification/README.md) · [Download the differences](verification/rows.csv)

The independent script found four month differences in 336 inputs. The calendar year, day and hour pillars, UTC instants, rising signs and Zi Wei placement dates agreed throughout the selected test cases. Use `node src/cli.mjs verify FPX-049` for both reference rows or `verify_case` in MCP 1.5.0. This check covers named calculation fields only. It does not establish predictive validity.

## How do I read my BaZi, Zi Wei Dou Shu and Western birth chart in English?

Open the [chart reader](https://prcrecluse.github.io/fatepal/#view=reader&lang=en), check the local time and UTC offset, and choose **Read all three charts**. Each system has 13 chapters. Expand the evidence under any chapter to see the calculated fields. You can also switch to Chinese or [download the 39-chapter synthetic example](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-FPX-001-A.md).

| Question | What the example shows | Check the original fields |
| --- | --- | --- |
| Can the same hidden stem have two roles? | At 23:55, 甲 stays in the month branch. Changing the day boundary from midnight to 23:00 changes its role from Hurting Officer to Peer. | [FPX-001 A](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=en&side=A&system=bazi&chapter=temperament) · [B](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=en&side=B&system=bazi&chapter=temperament) |
| What does an empty Life palace mean? | In this chart the principal-star list is empty. Tian Ji and Tai Yin sit opposite, in Travel. | [Life and its opposite](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=en&side=A&system=ziwei&chapter=life) |
| Which aspect is closest to exact? | Mercury and Jupiter are 59.5664° apart, 0.4336° from an exact sextile. | [Inspect separation and orb](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=en&side=A&system=western&chapter=aspect) |

[English reading guide](docs/english.md) · [JavaScript and CLI](docs/api.md#english-field-notes) · [Ask an MCP client](docs/agents.md#reading-a-chapter-in-english)

## Can the same hour pillar give different Ten Gods?

Yes. In FPX-001 the hour is 甲子 in both charts. Change the day stem from [Gui 癸](https://prcrecluse.github.io/fatepal/pillars/#FPB-GUI-01) to [Jia 甲](https://prcrecluse.github.io/fatepal/pillars/#FPB-JIA-01) and its visible 甲 changes from Hurting Officer to Friend (Peer). The hidden 癸 changes from Friend to Direct Resource. All 24 day-boundary pairs kept the hour pillar and changed its visible role.

[Enter four pillars locally](https://prcrecluse.github.io/fatepal/pillars/#four) or [reproduce all 600 dated examples](experiments/pillars/README.md). The calculator separates Ten Gods, hidden stems, the 12 growth stages and Na Yin.

## Can Zi Wei stars change palaces without changing branches?

In the June 15, 1995 example, shifting from 09:30 to 11:30 keeps all 14 major stars on their original branches and changes every palace label. Tian Ji stays at Mao 卯, moving from Wellbeing to Property. Keep 09:30 and move to June 16 and all 14 stars change branches. [Check 35 Zi Wei Dou Shu cases](experiments/ziwei/README.md), including the Sun brightness difference between iztro versions.

## Quick start

**Without a terminal** download [FatePal-Chart-Lab.html](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Chart-Lab.html) and open it in a modern browser. Choose an experiment, filter changed fields or open either chart. The comparison view supports English, simplified Chinese and traditional Chinese. Read all 39 chapters in English or Chinese and download one system at a time.

**With Node.js 20+ and npm** run these commands from a clean directory.

[v1.2.0](https://github.com/PRCrecluse/fatepal/releases/tag/v1.2.0) includes the English reader, eight MCP tools, nine local guides and data loaders. Use [v1.1.0](https://github.com/PRCrecluse/fatepal/releases/tag/v1.1.0) for the clock checks and seven tools. Earlier releases include [mcp-v1.1.0](https://github.com/PRCrecluse/fatepal/releases/tag/mcp-v1.1.0) for the six-tool extension or [v1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/v1.0.0) for the original four tools and calculator.

```sh
git clone --depth 1 https://github.com/PRCrecluse/fatepal.git
cd fatepal
npm ci --ignore-scripts
node src/cli.mjs case FPX-001
node src/cli.mjs time 2021-11-07T01:30 America/New_York
```

The last command returns **05:30 UTC and 06:30 UTC**. A clock reading alone cannot distinguish them. Compare both in [FPX-049](docs/guide.md#fpx-049). To build the browser file yourself, run `npm run build` and open `dist/index.html`.

## What can I test?

| Question | Reproduce | Inspect |
| --- | --- | --- |
| Can apparent solar time change an hour pillar? | `node src/cli.mjs case FPX-025` | [Solar correction](https://fatepal.ai/en/learn/calendar/mean-apparent-solar-time) |
| Can a repeated time be only 30 minutes apart? | `node src/cli.mjs case FPX-065` | [Lord Howe Island](docs/guide.md#fpx-065) |
| Can 15 minutes change a rising sign? | `node src/cli.mjs case FPX-099` | [Ascendant boundaries](https://fatepal.ai/en/learn/ascendant-birth-time) |
| How does longitude affect the Midheaven? | `node src/cli.mjs case FPX-145` | [Meridian geometry](https://fatepal.ai/en/learn/midheaven-longitude) |
| Which evidence supports a particular pattern? | `node src/cli.mjs rule bazi hurting` | [Rule identifiers](docs/rules.md) |

## Data and verification

[Download JSONL](data/pairs.jsonl) · [Dataset card](data/README.md) · [Schema](data/schema.json) · [Checksums and provenance](NOTICE.md)

The **168 synthetic pairs** span seven controlled comparisons. None are user records. In the 24 quarter-hour tests, the Ascendant moved in all 24 and crossed a sign boundary in five. These are designed test cases. They do not estimate the frequency of sign changes in the population.

- `npm test` checks chart fields, all chapter references, rule counts, clock anomalies and the local MCP server.
- `npm run verify` recomputes all pairs and compares them to the published data and indexes.
- [How to contribute](CONTRIBUTING.md) explains how to report a difference without sharing a real birth record.

## How can an AI client check the calculation?

[Download MCP 1.5.0](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/fatepal-chart-lab-1.5.0.mcpb) · [Verify the extension](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS) · [Try a minute in the browser](https://prcrecluse.github.io/fatepal/mcp/) · [Replay the requests](examples/birth-windows.jsonl)

[Older version · MCP 1.4.0](https://github.com/PRCrecluse/fatepal/releases/download/mcp-v1.4.0/fatepal-chart-lab-1.4.0.mcpb) · [Verify the extension](https://github.com/PRCrecluse/fatepal/releases/download/mcp-v1.4.0/SHA256SUMS) · [Try a minute in the browser](https://prcrecluse.github.io/fatepal/mcp/) · [Replay the requests](examples/birth-windows.jsonl)

### Can a reading stay the same when its evidence changes?

Yes. In FPW-002 the fourth English BaZi chapter reads the same at 22:45 and 23:15. Its hour stem relationship changes from 比肩 to 伤官. `compare_window_chapter` reports `reading: false` and `evidence: true` under `changed`. The result lists both values at `/pillars/hour/stemTenGod`.

```sh
node src/cli.mjs window-chapter FPW-002 1 31 bazi 4 en
node src/cli.mjs birth-minute FPW-003 01:30
```

In the second example, the clock went back in New York. [Rows 10 and 31](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-003.json) have the same hour pillar, 乙丑, but the Midheaven moves from Taurus to Gemini. Use the one-based numbers 11 and 32 for a chapter comparison. [See the data and method](docs/agents.md#compare-birth-time-windows).

[Archive · MCP 1.3.0](https://github.com/PRCrecluse/fatepal/releases/download/v1.2.0/fatepal-chart-lab-1.3.0.mcpb) · [SHA-256](https://github.com/PRCrecluse/fatepal/releases/download/v1.2.0/SHA256SUMS) · [Client setup and examples](docs/agents.md) · [Agent skill](skills/fatepal/SKILL.md)

**FatePal Chart Lab MCP 1.5.0** provides twelve read-only tools for 168 chart pairs, 48 Four Pillars checks and 17 birth time ranges. For a client that supports unsigned Node-based MCP bundles, import the downloaded file. For a stdio client, run `node src/mcp.mjs` from the installed source. Neither setup needs a FatePal account.

Use `english_chapter` to inspect the [English chapter and supporting fields](docs/agents.md#reading-a-chapter-in-english) for a published example. Use `chapter_evidence` for its Chinese counterpart.

Ask which quarter-hour shifts change the rising sign. `summarize_changes` gives the five IDs. `compare_case` explains [why FPX-099 crosses 270°](https://prcrecluse.github.io/fatepal/data/#FPX-099-note). For a different kind of problem, `input_check_case` shows [why an empty month can coexist with a day–hour error](https://prcrecluse.github.io/fatepal/data/four-pillars/#FP-044-note). The result links to the case in three languages.

## Why does a chart change from one city to another?

Follow [nine worked examples](docs/places/README.md) with local clock readings, UTC offsets and explicit coordinates. In São Paulo, two records of 23:30 give different Ascendant degrees within the same sign. In Madrid, the repeated local time crosses a sign boundary. Run `node examples/places.mjs es` from the current main branch to reproduce the second result.

[日本語 · 東京](docs/places/ja.md) · [한국어 · 서울](docs/places/ko.md) · [Tiếng Việt · TP.HCM](docs/places/vi.md) · [Português · São Paulo](docs/places/pt-br.md) · [Español · Madrid](docs/places/es.md) · [Français · Paris](docs/places/fr.md) · [Deutsch · Berlin](docs/places/de.md) · [Italiano · Roma](docs/places/it.md) · [Bahasa Indonesia · Jakarta](docs/places/id.md)

The guides use synthetic inputs separate from the test splits. The comparison interface supports English and both Chinese scripts. The reader includes original English notes and Chinese readings. Detailed rule conditions retain the source Chinese.

**Open a local time guide and switch between the worked examples**　[札幌](https://prcrecluse.github.io/fatepal/ja/guides/) · [부산](https://prcrecluse.github.io/fatepal/ko/guides/) · [TP.HCM](https://prcrecluse.github.io/fatepal/vi/guides/) · [Cuiabá](https://prcrecluse.github.io/fatepal/pt-br/guides/) · [Las Palmas](https://prcrecluse.github.io/fatepal/es/guides/) · [Brest](https://prcrecluse.github.io/fatepal/fr/guides/) · [Berlin](https://prcrecluse.github.io/fatepal/de/guides/) · [Napoli](https://prcrecluse.github.io/fatepal/it/guides/) · [Jakarta](https://prcrecluse.github.io/fatepal/id/guides/)

**Why does a Zi-hour chart sometimes fail a Four Pillars check?** In Brest, the corrected time is 23:43:08. With a midnight day boundary, the chart shows 乙丑 and 戊子. A check based only on the displayed day gives 丙子. [Reproduce the two conventions](docs/places/city-pillars.md) or [inspect all 29 city settings](examples/city-pillars.jsonl).

## When the same branch appears twice, which pillar does the reading use?

On June 4, 1995 at 21:37, UTC+08:00, our example gives 乙亥 辛巳 丙寅 己亥. Both the year and hour carry 亥. The selected combination uses the **day and hour**. The clash uses the **month and hour**. [Inspect the exact positions](docs/relationship-reading.md) and see what the [local JavaScript example](examples/relationship-reading.mjs) leaves blank when the hour is unknown.

Run `node src/cli.mjs relationship -` with [local JSON](docs/api.md#reproduce-a-chart) on standard input. Each result carries its own referenced fields in `basis`. [20 of the 168 example pairs](docs/relationship-reading.md#does-this-happen-in-the-public-examples) keep the same short English text while this rule changes.

## Load with Hugging Face Datasets

[Download all ten datasets and the static Space](https://github.com/PRCrecluse/fatepal/releases/tag/dataset-guide-v1.0.0) or [choose one of 31 Parquet tables](huggingface/catalog/README.md). The 2,008,589 rows include 1,866,256 time intervals and many calculations on the same synthetic inputs. Open `fatepal-chart-lab/index.html` locally to explore sample rows. The [hour notebook](huggingface/catalog/hour_checks.ipynb) shows why 4,032 tool calls reduce to 858 distinct inputs.

[Query the two birth time tables in Python](docs/python-birth-windows.md). The reader verifies both local Parquet files and reconstructs the same records as the MCP tools. From this checkout with Python 3.12, try these commands.

```sh
python3 -m pip install -r huggingface/requirements.txt
python3 examples/load_birth_windows.py FPW-003 01:30
python3 examples/load_birth_windows.py FPW-005 02:30
```

The first query returns two UTC times and the second returns a clock gap. Add `--public` to use the verified [public copies](https://prcrecluse.github.io/fatepal/birth-time/#examples). Both paths work without a Hub account.

[Build the original two datasets and static Space locally](huggingface/README.md) from the current main branch. After building the app, run `python3 huggingface/build.py`. The package contains 20 files. The [offline verifier](huggingface/verify.py) checks every field of both test splits against JSONL.

![Changes per group of 24 comparisons. The day changes in all 24 rollover cases and the hour changes in 14 apparent solar time cases.](docs/assets/field-changes.png)

The [executed Jupyter notebook](examples/chart_comparisons.ipynb) uses the two typed Parquet files and the 336 independent reference rows. It checks all 18 fields, recreates this chart and demonstrates why FP-044 keeps an empty month column. Use the original files offline or fetch the verified public copies.

[Use the Python example](docs/huggingface.md) to compare the Parquet and JSONL fields in all 216 records. It works from a local checkout or with anonymous downloads from the project site. [Get the script](examples/load_datasets.py).

## Related FatePal tools

Use the [developer kit](https://github.com/PRCrecluse/fatepal-devkit) for 48 transcription fixtures. [Check a Four Pillars string](https://github.com/PRCrecluse/fatepal-bazi-check), [resolve a local time](https://github.com/PRCrecluse/fatepal-civil-time) or [trace the four related Zi Wei palaces](https://github.com/PRCrecluse/fatepal-ziwei-palaces). The [input-checking MCP server](https://github.com/PRCrecluse/fatepal-mcp) also supports [BodyGraph connectivity](https://github.com/PRCrecluse/fatepal-bodygraph).

## Data pages

[Chart Pairs](data/README.md) tests one change per synthetic pair. [Four Pillars Checks](data/checks/README.md) tests column parsing and relationships between pillars. Both have HTML, Markdown, JSON Lines and Parquet versions. Run `npm run build` followed by `node scripts/site.mjs` to build the static site under `dist/site/`. The [reproduction guide](docs/data-pages.md) lists the checks and source versions.

## Scope, credit and citation

FatePal provides the comparison design, browser interface, time-zone checks, synthetic cases, CLI and MCP tools. The three calculation engines and underlying Chinese reading rules come from [OpenFate](https://github.com/openfate-ai). Exact versions, changes and third-party credits are in [NOTICE.md](NOTICE.md).

The [software is MIT licensed](LICENSE). Chart Pairs, adapted readings and the rule catalog carry [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) attribution. The [Four Pillars Checks license](data/checks/LICENSE) is MIT. Cite the [software release](CITATION.cff) and the case IDs you used.

Chart output describes a particular set of conventions. Cultural interpretations have no established predictive validity. After installation, the calculator runs locally. Keep personal dates and exported reports out of public issues.
