---
pretty_name: FatePal Solar Months for BaZi and the Chinese Calendar
license: cc-by-4.0
language:
- en
- zh
size_categories:
- 10K<n<100K
tags:
- synthetic
- solar-terms
- chinese-calendar
- four-pillars
- bazi
- time-zones
- skyfield
- daylight-saving-time
- regression-testing
configs:
- config_name: boundaries
  default: true
  data_files:
  - split: test
    path: boundaries.parquet
- config_name: seconds
  data_files:
  - split: test
    path: seconds.parquet
- config_name: pillar_pairs
  data_files:
  - split: test
    path: pillar_pairs.parquet
- config_name: clock_replay
  data_files:
  - split: test
    path: clock_replay.parquet
---

# FatePal Solar Months

**Can two calendars print the same minute for a solar term and give different BaZi months?** Yes. At 15:40:00 in Hong Kong on 7 August 2017, the table still gives 丁未. A separate solar longitude calculation gives 戊申. At 15:40:01 both give 戊申. Both crossings round to 15:40.

[Check that minute](https://prcrecluse.github.io/fatepal/solar-months/#liqiu) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/solar-months/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/solar-months/) · [Offline data ZIP](https://github.com/PRCrecluse/fatepal/releases/download/solar-months-v1.0.0/FatePal-Solar-Months-Data-1.0.0.zip) · [Build and verify](https://github.com/PRCrecluse/fatepal/tree/solar-months-v1.0.0/huggingface/solar-months) · [Credits](https://github.com/PRCrecluse/fatepal/blob/solar-months-v1.0.0/experiments/solar-months/NOTICE.md)

## What does each record represent?

| Configuration | Rows in test | Unit and key |
| --- | ---: | --- |
| `boundaries` | 2,377 | One crossing keyed by `solar_year` and `month_number`. Includes the closing edge in 2099. |
| `seconds` | 58,920 | One whole second keyed by `utc`. Covers 982 UTC minutes containing at least one crossing from either calculation. |
| `pillar_pairs` | 3,600 | One `day_pillar` and `month_pillar` pair, with both positions significant. |
| `clock_replay` | 5,280 | One `case_id`, `local_minute`, `occurrence` and `profile` from a synthetic rollback. |

These are 70,177 overlapping regression records. The tables describe computed events, rule combinations and synthetic inputs. They provide no evidence about the frequency of human traits or future outcomes. All splits are `test`. A random row split would leak neighboring seconds and repeated profiles across partitions.

## Read the four local configurations

Extract the data ZIP. Change to the folder that contains the card and four Parquet files. The example uses Python 3.12, datasets 5.2.0 and pyarrow 27.0.0. Once these dependencies are installed, it runs offline.

```python
from pathlib import Path
import os
os.environ["HF_HUB_OFFLINE"] = "1"
os.environ["HF_DATASETS_OFFLINE"] = "1"
os.environ["HF_HUB_DISABLE_TELEMETRY"] = "1"
from datasets import load_dataset

def table(name):
    return load_dataset(str(Path.cwd()), name, split="test")

edges = table("boundaries")
assert sum(x is True for x in edges["label_changes"]) == 18
assert sum(x is True for x in edges["rounded_changes"]) == 19

seconds = table("seconds")
x = next(r for r in seconds if r["utc"] == "2017-08-07T07:40:00Z")
assert (x["table_month"], x["skyfield_month"]) == ("丁未", "戊申")
assert (x["table_delta_s"], x["sky_delta_cs"]) == (-1, 15)

pairs = table("pillar_pairs")
match = next(r for r in pairs if (r["day_pillar"], r["month_pillar"]) == ("丁巳", "戊申"))
assert match["branch_tests"] == ["COMBINATION_2", "DESTRUCTION"]

replay = table("clock_replay")
changes = [r for r in replay if r["month_changed"]]
assert len(changes) == 480
assert len({r["utc"] for r in changes}) == 240
print(x["status"], match["visible_role"], sorted({r["case_id"] for r in changes}))
```

The output is `different 伤官 ['FPX-049', 'FPX-053']`.

## Field guide

### boundaries

Each key identifies the opening of a month. The first is Lichun in February, month 12 is Xiaohan in the following January. `term_id`, `term` and `longitude_deg` give the pinyin identifier, Chinese term and apparent solar longitude. `year_pillar` and `month_pillar` apply at the crossing. Use the half-open interval from `start_utc` up to the next opening. The last row has `terminal=true` and only closes the previous interval. `table_time` is the same instant written with a fixed +08:00 offset.

`skyfield_utc` is the numerical comparison time. `sky_minus_table_cs` is that time minus the table in hundredths of a second. `label_changes` asks whether an exact minute at second zero lies between the two starts, including the earlier start. `rounded_changes` compares the displayed times rounded to the nearest minute with ties forward. All four fields are null outside 961 shared crossings from Lichun 1973 to Lichun 2053. Eighteen labels differ at second zero and 19 displays differ. The two sets are disjoint. The median absolute difference is 0.63 seconds and the maximum is 8.89 seconds. These measure differences between two models.

### seconds

Join `solar_year` and `month_number` to `boundaries` for the crossing under study. A second before the crossing can still belong to the preceding month. `second` is the second within the UTC minute. `table_delta_s` and `sky_delta_cs` are probe time minus crossing time in **seconds** and **hundredths of a second**, respectively. A negative value precedes the crossing. Compare `table_month` and `skyfield_month`. The `status` counts are `same` 57,863, `different` 1,004 and `table_only` 53. Those last seconds lie outside the reference intervals near the first and last crossing. `skyfield_month` is null there. This selection emphasizes boundaries and cannot estimate an error rate for arbitrary dates.

### pillar_pairs

The stems in the two input pillars determine `day_phase`, `month_phase`, `relation`, `same_polarity` and `visible_role`. `relation` is read from the day stem toward the month stem. The parallel lists `hidden_stems` and `hidden_roles` begin with `principal` and `principal_role`. Other positions carry no numerical weight. `lookup` points to one of 600 [FatePal rule entries](https://prcrecluse.github.io/fatepal/pillars/#FPB-DING-45). Six day branches can share an entry.

`branch_tests` lists every applicable match between the two branch positions. Its values are `CLASH`, `COMBINATION_2`, `COMBINATION_HALF`, `PUNISHMENT`, `DESTRUCTION` and `HARM`. There are 1,950 empty lists, 1,550 single matches and 100 double matches. These are named conventions. A double match does not cancel either rule.

### clock_replay

`local_date`, `local_minute` and `time_zone` identify the repeated label. A is the earlier occurrence and B the later one. `offset_s` converts UTC to local civil time. Each `utc` occurs under two settings. `civil_00` uses the civil clock and `solar_00` the archived apparent solar clock. Both change day at midnight. `selected_clock` stores the exact digits used in that archived calculation.

`archived_month` is the retained original result. Reading the clock digits on the fixed UTC+08 table produces `wall_table_month`. Using the actual instant produces `instant_table_month`. The independent calculation gives `skyfield_month`. `month_changed` compares the archived month with the table at the instant. Holding `day_pillar` fixed gives the visible labels `archived_role` and `instant_role`. `reading_row` and `reference_row` are one-based data rows after the header in the original [readings.csv and reference.csv](https://github.com/PRCrecluse/fatepal/tree/repeated-time-v1.0.0/experiments/repeated-time/data). The [four New York rows](https://prcrecluse.github.io/fatepal/solar-months/#rows-121) show how to follow this join.

## How was it built?

6tail’s lunar-javascript 1.7.7 supplied the calendar at fixed UTC+08. Skyfield 1.55 with JPL DE421 independently bracketed the Sun’s apparent geocentric longitude. A separate review compared 48 displayed minutes with the Hong Kong Observatory in 2017 and 2026–2028. The [method and source files](https://github.com/PRCrecluse/fatepal/tree/solar-months-v1.0.0/experiments/solar-months) describe the year limits, UTC assumptions and test procedure. Time-zone rules and future UTC labels can change. The two-position rule check uses the conventions of OpenFate’s [BaZi engine 2.2.0](https://github.com/openfate-ai/bazi-engine/tree/185d5177e1c4403110de3fc3e3b1d46e50220309).

## Attribution

FatePal contributors, *FatePal Solar Months 1.0.0* (2026). [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Retain provider credits and indicate changes. The data ZIP contains `NOTICE.md`, `CITATION.cff` and `SHA256SUMS`. Code uses MIT. No private birth records are included.
