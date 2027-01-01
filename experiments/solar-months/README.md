# FatePal Solar Months

**When does a BaZi month change?** In this calendar a month opens at one of twelve solar terms called *jie*. The Start of Spring (Lichun) opens the year at 315° of apparent solar longitude. The next eleven months open at successive 30° steps. A calendar date by itself can contain parts of two months.

[Build a report](https://prcrecluse.github.io/fatepal/solar-months/) · [Check a minute](https://prcrecluse.github.io/fatepal/solar-months/#minute) · [12-language offline tool](https://github.com/PRCrecluse/fatepal/releases/download/solar-months-v1.0.0/FatePal-Solar-Months-1.0.0.zip) · [Data card](https://github.com/PRCrecluse/fatepal/tree/solar-months-v1.0.0/experiments/solar-months/data) · [Version and files](https://github.com/PRCrecluse/fatepal/releases/tag/solar-months-v1.0.0)

[简体中文](https://prcrecluse.github.io/fatepal/zh-cn/solar-months/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/solar-months/) · [日本語](https://prcrecluse.github.io/fatepal/ja/solar-months/) · [한국어](https://prcrecluse.github.io/fatepal/ko/solar-months/) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/solar-months/) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/solar-months/) · [Deutsch](https://prcrecluse.github.io/fatepal/de/solar-months/) · [Português do Brasil](https://prcrecluse.github.io/fatepal/pt-br/solar-months/) · [Español](https://prcrecluse.github.io/fatepal/es/solar-months/) · [Français](https://prcrecluse.github.io/fatepal/fr/solar-months/) · [Italiano](https://prcrecluse.github.io/fatepal/it/solar-months/)

## One boundary, two calendar dates

Hong Kong reaches the 2027 Lichun crossing at 09:46:18 on February 4 in this table. In Los Angeles it is 17:46:18 on February 3. Both clocks identify **2027-02-04 01:46:18 UTC**, the opening of 壬寅. The display zone changes the wall clock, while the month remains the same. The twelfth month in the 2027 calendar starts on January 6, 2028 in Hong Kong.

The tool keeps this display setting separate from the time zone on a birth record. If you already know a day pillar, enter it directly. You can also use the calendar without a birth record.

## How much of a reading changes with the day rule?

[Try February 29, 2000 at 23:30 in Shanghai](https://prcrecluse.github.io/fatepal/solar-months/#leap). The midnight rule gives 丁巳. Changing the day at 23:00 gives 戊午. Keep the seventh month of 2027 fixed at 戊申.

| Evidence | Day changes at midnight | Day changes at 23:00 |
| --- | --- | --- |
| Day and visible month stems | 丁 → 戊 | 戊 → 戊 |
| Relation and polarity | Fire produces earth, opposite polarity | Both earth, same polarity |
| Visible role | 伤官 | 比肩 |
| Principal hidden stem 庚 | 正财 | 食神 |
| Day and month branches | 巳申 matches both 六合 and 破 | 午申 matches none of the six tests |
| Reproduce the role | [FPB-DING-45](https://prcrecluse.github.io/fatepal/pillars/#FPB-DING-45) | [FPB-WU-45](https://prcrecluse.github.io/fatepal/pillars/#FPB-WU-45) |

In this example the visible role changes for all twelve months. A reading about an exception to a rule and a reading about shared work point to different evidence. To examine a handover, compare the actual assignment with the final result. Who was expected to do the work? Did an exception really change the procedure? A second explanation, such as an agreed backup, can account for the same observation.

The reader separates prompts about work, conversations and free time. Mark a supporting example, a counterexample or an open question for each candidate. Marks stay in this page until you replace the report or close it. Export a private Markdown file to keep them. The labels come from a cultural tradition. They cannot establish causes, predict events or establish another person’s intent.

[Compare the first and eleventh months](https://prcrecluse.github.io/fatepal/solar-months/#compare). 壬寅 and 壬子 both show 壬. The principal hidden stems are 甲 and 癸. A shared visible role is insufficient to establish that the readings agree.

## Does the time on the record exist?

A bare date checks all 1,440 local labels at second zero. The analysis keeps only valid labels and counts all UTC instants for each. These counts describe time-zone rules and give no probabilities. A supplied HH:mm birth time means second zero. In the separate minute checker, HH:mm requests every integer second from 00 through 59. Supplying HH:mm:ss requests one second.

| Local input | Result |
| --- | --- |
| [Dhaka, June 19, 2009](https://prcrecluse.github.io/fatepal/solar-months/#dhaka) | 1,380 valid minute labels. The whole 23:00 hour is absent. Both day rules give 乙未. |
| [Santiago, May 12, 2018](https://prcrecluse.github.io/fatepal/solar-months/#santiago) | 1,440 labels and 1,500 instants. A repeated hour increases the instant count. |
| [Apia, December 30, 2011](https://prcrecluse.github.io/fatepal/solar-months/#apia) | The date is skipped. There is no day result. |
| [New York, March 10, 2024 at 02:30](https://prcrecluse.github.io/fatepal/solar-months/#gap) | All 60 seconds are missing. The checker leaves the input unshifted. |

The day cycle uses January 7, 2000 as 甲子. The day rule operates on the civil clock as recorded, without apparent solar correction. To study a chart under another convention, supply the day pillar from that chart. The month calculation uses only the day pillar. It does not infer natal strength, hour, luck cycles or unobserved chart positions.

## Why can the displayed minute be misleading?

The calendar table comes from lunar-javascript 1.7.7 at fixed UTC+08. A second computation uses Skyfield and DE421. A boundary belongs to the new month. A rounded time printed in an almanac cannot determine the exact crossing second.

| Crossing in Hong Kong | Table | Independent computation | What changes? |
| --- | --- | --- | --- |
| [Start of Autumn 2017](https://prcrecluse.github.io/fatepal/solar-months/#liqiu) | 15:40:01 | 15:39:59.85 | Both round to 15:40. At 15:40:00 only, the table gives 丁未 while the reference gives 戊申. |
| [Qingming 2027](https://prcrecluse.github.io/fatepal/solar-months/#qingming) | 08:17:31 | 08:17:29.28 | One rounds to 08:18, the other to 08:17. Both give 癸卯 at 08:17:00. At 08:17:30 they differ. |

Of 961 crossings, 18 change the month at the start of a UTC minute. Another 19 change the rounded minute shown on a clock. The two sets have no shared crossing. The data cover 982 UTC minutes containing at least one model’s crossing. Of 58,920 whole seconds, 57,863 agree and 1,004 differ. The remaining 53 are beyond the limits of the independent intervals. Of the 961 crossings, 623 produce a difference at one or more whole seconds. These deliberately selected probes cannot estimate a population error rate.

The two models differ by a median of 0.63 seconds in absolute value. The maximum is 8.89 seconds at the 2053 closing edge. A fit displayed to hundredths of a second describes numerical precision. Future UTC changes, time-zone revisions and model assumptions limit comparisons with real clocks.

For a separate display check, we rounded to the nearest minute with ties forward and compared 48 published Hong Kong minute marks from 2017, 2026, 2027 and 2028. The table matched 47 and the independent calculation matched 48. The differing display was Qingming 2027. See the [August 2017 almanac](https://www.hko.gov.hk/en/gts/astron2017/files/2017cal08.pdf), the [April 2027 almanac](https://www.hko.gov.hk/en/gts/astron2027/files/2027cal04.pdf) and the [file hashes and comparison](https://prcrecluse.github.io/fatepal/solar-months/observatory.json).

## Why did 480 archived month pillars change?

[New York, November 7, 2021](https://prcrecluse.github.io/fatepal/solar-months/#FPX-049) has two 01:30s. At 05:30 and 06:30 UTC the table’s Start of Winter crossing at 04:58:47 UTC has already passed. Both give 己亥. Using the digits 01:30 directly on the UTC+08 calendar points to 17:30 UTC **the previous day**, giving 戊戌. The one-to-two mapping of local clocks and the choice of calendar clock are separate questions.

[Review rows 121–124](https://prcrecluse.github.io/fatepal/solar-months/#rows-121). The archived `civil_00` setting uses the civil clock. The archived `solar_00` uses the apparent solar clock already calculated in that study. Both change day at midnight. Reading each archived clock’s digits on the UTC+08 table reproduces all 5,280 archived month labels across 24 rollback intervals. Using the actual UTC instants agrees with all 5,280 reference labels and changes 480 archived labels. These cover 240 instants in cases FPX-049 and FPX-053, each under two settings.

The analysis holds day pillar 己未 fixed on these 480 rows. The visible role changes from 劫财 to 比肩. The principal hidden stem changes from 戊 to 壬. 未戌 meets the break rule, while 未亥 meets none of the six tests. [Replay this comparison](https://prcrecluse.github.io/fatepal/solar-months/#replay-049). The original [Repeated Birth Times release](https://github.com/PRCrecluse/fatepal/tree/repeated-time-v1.0.0/experiments/repeated-time) stays intact. We compare clock conventions, without drawing conclusions about the accuracy of an entire application.

## Run it locally

Use Node.js 20 or later. The standalone commands below work from the root of the source project or the extracted tool ZIP. They need no downloaded packages. JSON inputs may also come from standard input with `-` in place of a filename.

```sh
node src/solar-cli.mjs calendar experiments/solar-months/examples/year.json
node src/solar-cli.mjs report experiments/solar-months/examples/leap.json
node src/solar-cli.mjs read experiments/solar-months/examples/leap.json zh-CN talk
node src/solar-cli.mjs days experiments/solar-months/examples/dhaka.json
node src/solar-cli.mjs minute experiments/solar-months/examples/liqiu.json
node src/solar-cli.mjs utc 2017-08-07T07:40:00Z
node src/solar-cli.mjs compare 丁巳 壬寅 壬子
node src/solar-cli.mjs ics 2027 en > FatePal-2027.ics
```

The full project also accepts `node src/cli.mjs solar --help` after installation. In JavaScript, import `monthsOfYear`, `birthDays`, `monthReading`, `solarMonthReport`, `monthAtInstant`, `checkSolarMinute` or `compareSolarMonths` from `src/solar-months.mjs`.

Use `work`, `talk` or `time` for the last argument of `read`. Choose `en`, `zh-CN`, `zh-TW`, `ja`, `ko`, `vi`, `id`, `de`, `pt-BR`, `es`, `fr` or `it`. Machine-readable roles and pillars retain Chinese identifiers. The twelve browser editions and the Markdown exports explain them in the selected language.

### Privacy and file formats

- The self-contained pages work offline. They use neither an account nor network access for calculation. Public example links contain fixed case names only. Opening an external source navigates away.
- The JSON report includes submitted birth fields. The Markdown omits the birth date and time but retains the day pillars, display zone and review marks. Treat both files as private.
- iCalendar downloads contain 12 public UTC start times. No birth fields, notes, invitations or alarms are included. An importing application may hide seconds or convert to another zone. The same event has the same UID in all languages. Import one edition to avoid duplicates.

## Verification from a source checkout

The calculator supports complete years 1901–2098, from 1901-02-04T11:39:52Z to just before 2099-02-03T13:09:29Z. Birth dates use Gregorian years 1901–2098. The minute checker also accepts dates in 2099 and reports whether each instant lies in the table. The independent intervals start at 1973-02-03T23:04:10.42Z and end just before 2053-02-03T09:13:17.89Z. The clock model covers seconds 00–59 and excludes leap-second input.

The [Hong Kong Observatory’s 24 terms](https://www.hko.gov.hk/en/gts/time/24solarterms.htm) give the longitude framework. The independent program brackets apparent geocentric solar longitude from the first of each corresponding month and bisects 29 times. It uses no JavaScript table as a starting value. Local resolution samples offsets at half-hour steps within a 36-hour margin and requires an exact round trip for each proposed instant. A hypothetical offset regime lasting less than half an hour could escape detection. Results depend on the runtime’s zone database.

Run these commands in a fresh source checkout with Node.js 20+ and Python 3.12.

```sh
npm ci --ignore-scripts
node experiments/solar-months/generate.mjs
node experiments/solar-months/audit.mjs
node experiments/solar-months/recheck.mjs
node scripts/solar-months-readmes.mjs
node --test test/solar-*.test.mjs
python3 -m venv .venv
.venv/bin/python -m pip install -r verification/requirements.txt
.venv/bin/python experiments/solar-months/reference.py
.venv/bin/python experiments/solar-months/zonecheck.py
.venv/bin/python -m pip install icalendar==7.3.3
.venv/bin/python experiments/solar-months/icalcheck.py
```

`generate.mjs` checks 4,754 labels just before and at 2,377 crossings. `audit.mjs` compares the two day rules on 72,319 civil dates at 23:00. It checks all 3,600 day/month pairs against OpenFate BaZi 2.2.0 and verifies 8,400 hidden roles. The two reference packages agree on hidden stem membership and principal stem. They list the secondary stems of 巳 in different orders. This reader uses the OpenFate order, with no extra weight attached to secondary positions.

`recheck.mjs` joins the original 5,280 readings to 2,640 occurrences and preserves the source row identifiers. `zonecheck.py` checks 960 monthly openings in each of 28 zones and tests 26 additional local dates and minutes. `icalcheck.py` independently parses 2,376 language/year files and 28,512 UTC events. To check external almanac data separately, run `python3 experiments/solar-months/observatory.py --online`. This explicit option contacts the Observatory.

[Four Parquet configurations](https://github.com/PRCrecluse/fatepal/tree/solar-months-v1.0.0/huggingface/solar-months) · [License and credit](https://github.com/PRCrecluse/fatepal/blob/solar-months-v1.0.0/experiments/solar-months/NOTICE.md) · [Citation](https://github.com/PRCrecluse/fatepal/blob/solar-months-v1.0.0/experiments/solar-months/CITATION.cff)
