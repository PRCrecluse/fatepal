---
pretty_name: FatePal Repeated Birth Times for BaZi, Zi Wei and Western Astrology
license: cc-by-4.0
language:
- en
- zh
size_categories:
- 10K<n<100K
tags:
- synthetic
- civil-time
- daylight-saving-time
- time-zones
- apparent-solar-time
- bazi
- ziwei
- astrology
- regression-testing
configs:
- config_name: comparisons
  default: true
  data_files:
  - split: test
    path: comparisons.parquet
- config_name: windows
  data_files:
  - split: test
    path: windows.parquet
- config_name: readings
  data_files:
  - split: test
    path: readings.parquet
- config_name: reference
  data_files:
  - split: test
    path: reference.parquet
---

# FatePal Repeated Birth Times

**Can two births recorded at 01:30 have different BaZi hour pillars?** On 6 November 2022 in New York, 01:30 can mean 05:30 or 06:30 UTC. With the civil clock the two hour pillars agree. With apparent solar time the clocks read 00:50:24 and 01:50:24, giving 壬子 and 癸丑. Both Ascendants are in Virgo, at 151.4745° and 163.3195°.

[Compare the two charts](https://prcrecluse.github.io/fatepal/repeated-time/#repeat=FPX-050-0130-solar_00) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/repeated-time/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/repeated-time/) · [Source and method](https://github.com/PRCrecluse/fatepal/tree/repeated-time-v1.0.0/experiments/repeated-time) · [Offline ZIP](https://github.com/PRCrecluse/fatepal/releases/download/repeated-time-v1.0.0/FatePal-Repeated-Time-1.0.0.zip)

## What is one example?

One local date and minute can have two valid UTC offsets when clocks go back. We call the earlier instant A and the later one B. Each pair holds every input except the offset fixed. This study extends 24 [FatePal Chart Pairs](https://prcrecluse.github.io/fatepal/data/#FPX-049) to all 1,320 repeated whole minutes on those dates. It covers New York, Los Angeles, London, Berlin, Lord Howe Island and Auckland from 2021 through 2024. Every observation is at second zero.

For each minute we ran both `civil_00` (the local clock) and `solar_00` (apparent solar time for the Chinese charts). The day starts at midnight in both profiles. The Western calculation uses the UTC instant. There are 2,640 candidate occurrences representing 2,040 distinct UTC instants. Several zones share the same UTC hour.

## Four configurations, one test split each

| Configuration | Rows | Unique key | What to compare |
| --- | ---: | --- | --- |
| `comparisons` | 2,640 | `id, time, profile` | A versus B, with 39 change codes per language |
| `windows` | 24 | `id` | Original minutes, UTC offsets, coordinates and repeated intervals |
| `readings` | 5,280 | `id, time, profile, side` | Clock displays and chart fields for one occurrence |
| `reference` | 2,640 | `id, time, side` | UTC, solar clock, solar longitude, angles and two sets of pillars from the independent check |

The 10,584 stored rows include multiple views of the same tests. To count repeated local minutes, use one profile in `comparisons`. To join a reading to the reference, omit `profile` from the key and select that profile’s reference columns. Joining only by local time mixes different zones, dates and offsets.

## Recreate the two examples locally

Run these examples from the directory containing the four Parquet files. Python 3.12, Datasets 5.2.0 and PyArrow 27.0.0 were used for the release checks. All data can be read offline.

```python
from collections import Counter
from datasets import load_dataset

pairs = load_dataset("parquet", data_files={"test": "comparisons.parquet"}, split="test")
solar = [r for r in pairs if r["profile"] == "solar_00"]
print(Counter((r["pillars"], r["rising"]) for r in solar))
assert len(solar) == 1320
assert sum(r["pillars"] for r in solar) == 624
assert sum(r["rising"] and not r["pillars"] for r in solar) == 10
```

Here `pillars` is true when at least one pillar differs between A and B. In this sample every such difference is in the hour pillar. The following cells are disjoint and cover all 1,320 solar-time comparisons.

| Hour pillar | Rising sign | Minutes | Open a matching example |
| --- | --- | ---: | --- |
| Different | Different | 379 | [New York 2024](https://prcrecluse.github.io/fatepal/repeated-time/#repeat=FPX-052-0130-solar_00) |
| Different | Same | 245 | [New York 2022](https://prcrecluse.github.io/fatepal/repeated-time/#repeat=FPX-050-0130-solar_00) |
| Same | Different | 10 | [Auckland 2024](https://prcrecluse.github.io/fatepal/repeated-time/#repeat=FPX-072-0253-solar_00) |
| Same | Same | 686 | [Berlin 2021](https://prcrecluse.github.io/fatepal/repeated-time/#repeat=FPX-061-0230-solar_00) |

```python
import pyarrow.parquet as pq

table = pq.read_table("readings.parquet", filters=[
    ("id", "=", "FPX-072"), ("time", "=", "02:53"), ("profile", "=", "solar_00")
])
rows = sorted(table.to_pylist(), key=lambda x: x["side"])
print([(x["utc"], x["pillars"], x["rising"]) for x in rows])
assert [x["pillars"].split()[-1] for x in rows] == ["己丑", "己丑"]
assert [x["rising"] for x in rows] == ["Aquarius", "Pisces"]
```

In Auckland on 7 April 2024, the two Ascendants at 02:53 are 317.8868° and 330.0458°. At 02:52 both are in Aquarius. The hour pillars are identical at both minutes.

## Interpret the fields

- `windows` uses ISO dates, IANA zone names, decimal degrees east and north, offsets in hours east of UTC and inclusive endpoints `first` and `last`. `sample` is the original HH:mm in this table. In `comparisons` it is a boolean identifying those minutes in both profiles. The example sex setting may vary across dates.
- `comparisons` has seven other boolean flags. In addition to `pillars`, the flags `life` and `body` compare Zi Wei palace branches, `rising` compares signs, `placement` compares the Zi Wei calendar dates, and `angle` and `meridian` compare Ascendant and Midheaven longitudes.
- In `readings` the plural `pillars` is a string ordered year, month, day, hour. `bazi_clock` and `ziwei_clock` are the local calculation displays for the selected profile. `utc` is the physical instant. The two angles are ecliptic longitudes in degrees.
- `reference` reports `solar_clock` to milliseconds, `sun_deg`, `asc_deg` and `mc_deg` in degrees, and the pillars and dates for both profiles. `comparison.csv` is a separate audit keyed like `readings`. It lists disagreeing fields, clock deltas in seconds and angle errors in arcseconds. An empty `fields` cell means the compared categorical fields agreed.
- `summary.json` gives the exact chapter order. The first 13 entries are BaZi, the next 13 Zi Wei and the final 13 Western. `en_chapters` and `zh_chapters` refer to the English notes and Chinese readings. At each position `.` means unchanged, `B` both wording and citations, `E` citations only and `T` wording only. Columns ending in `_text` count B and T. Columns ending in `_cited` count B and E. The `_evidence_only` columns count E. The tables contain indicators, with the full text available in the [chapter reader](https://prcrecluse.github.io/fatepal/compare/#repeat=FPX-050-0130-solar_00-05).

## Known discrepancy and limitations

For the two November 2021 examples in New York and Los Angeles, the preserved chart output uses 戊戌. The reference uses the instant when the Sun reached 225°, giving 己亥. This affects 480 of the 5,280 outputs, counting both sides and both clock profiles. The two sides of a given minute can agree with each other while both differ from a separate convention. See [the independent calculation](https://prcrecluse.github.io/fatepal/verification/#FPX-049-A) and `checks.json`.

A changed number already counts as a wording change. A field path, ordering or value can change without altering a recommendation. These synthetic tests measure sensitivity to specific software choices. They cannot determine which real birth time was intended or validate a prediction. Keep both offsets unless an original document identifies one. There are no personal records or outcome labels.

## Attribution

FatePal contributors, Repeated Birth Times 1.0.0. Inputs from [FatePal Chart Pairs 1.0.0](https://github.com/PRCrecluse/fatepal/tree/v1.0.0/data). Underlying charts and Chinese readings from OpenFate Engineering. Data and adaptations use [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). We expanded the minute grid, added paired comparisons and created reference fields. Retain credit and describe changes as detailed in the [versioned notice](https://github.com/PRCrecluse/fatepal/blob/repeated-time-v1.0.0/experiments/repeated-time/NOTICE.md).
