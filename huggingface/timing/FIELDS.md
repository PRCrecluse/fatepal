# Timing fields and joins

[Overview](README.md) · [Credits](attribution.txt)

The four configurations have the same logical records in Parquet and UTF-8 JSON Lines. Dates and timestamps are strings. A trailing `Z` denotes a UTC instant. Date and time joined by `T` without an offset form a local clock label. Onsets use a space between date and time and are nominal civil labels. Coordinates and angles are float64 degrees. Counts, offsets in minutes and indices are integers. Null means absent or inapplicable and is distinct from zero, an empty list and `false`.

## Join keys

| Columns | Meaning |
| --- | --- |
| `endpoint_id` | Stable public key such as `FPX-002-A`. Unique in `endpoints`. |
| `pair_id`, `side` | Same key in two parts. `FPX-002` refers to one line of Chart Pairs `data/pairs.jsonl`. A uses `a` and `left`. B uses `b` and `right`. |
| `endpoint_id` + `second` | Unique in `birth_seconds`. |
| `endpoint_id` + `layer` + `mark` | Unique in `ziwei_layers`. |
| `endpoint_id` + `transit` + `natal` | Unique in `transit_aspects`. The row number gives another key within this fixed selection. |

The order is FPX number, A then B. All child tables retain these keys even when two settings give identical outputs. The same operating instant can appear with different conventions. Weighting by endpoint, instant or distinct instant and location produces different samples. For Chart Studies expand `aliases` first. Its projected palace or house records use a different deduplication key.

## endpoints

All calculations here use the recorded minute at second 00. Only the second table varies that assumption.

| Columns | Meaning |
| --- | --- |
| `topic` | One deliberate change among `rollover`, `solar`, `fold`, `hour`, `minutes`, `latitude` and `longitude`. |
| `birth_date`, `birth_time`, `birth_utc` | Source Gregorian date, hour and minute, and their UTC instant at second 00. |
| `offset_min`, `zone` | Total offset east of UTC in minutes, including DST. Only published IANA zone names are used. A missing name stays null. |
| `fold_occurrence`, `candidate_offsets_min` | For a repeated minute, the selected occurrence starting at one and both offsets in UTC order. Null for the fixed-offset inputs. |
| `gender`, `longitude`, `latitude` | Cycle-setting input, east-positive longitude and north-positive latitude. All are synthetic. |
| `solar`, `midnight` | Request the pinned apparent-solar correction. The Chinese day starts at 00:00 when `midnight` is true and at 23:00 otherwise. |
| `pillar_clock`, `pillars` | BaZi calculation label and year, month, day, hour pillars in that order. The label can differ from `ziwei_clock`. |
| `seconds_calculated`, `distinct_onsets`, `runs` | Number of successful candidates, distinct onset labels and contiguous groups across the 60 candidate seconds. |
| `cycle_status`, `cycle_reason`, `first_onset` | BaZi V2 receipt at second 00. An unavailable receipt leaves the onset, cycle table, target segment and interactions null. Its pillars remain present. |
| `cycle_table` | Ordered list of nine structs. `index` is one-based. `pair` is the cycle stem and branch. `start_year` and `end_year` are inclusive Gregorian year labels. |
| `annual_pair` | Annual stem and branch at the target using Li Chun at the chosen offset. The shared cutoff appears in `reference.liChun` in the packaged provenance. |
| `cycle_phase`, `cycle_index`, `active_cycle` | `BEFORE_ONSET` or `ACTIVE` for valid fixtures. Only the latter has a one-based index and active stem and branch. |
| `year_cycle_index`, `year_label_matches` | Row selected by year alone. Equal to the exact segment index when the flag is true. A one-sided null is a mismatch. Two absent indices yield a null flag. |
| `cycle_basis` | `BIRTH` before onset, `ENGINE_FIRST_ONSET` in row one, `DERIVED_ANNIVERSARY` in later rows. Derive each later boundary from the first onset plus a multiple of ten years, clamping 29 February if needed. |
| `branch_ids` | Ordered OpenFate interaction IDs for an active segment. Role names distinguish repeated branches. A missing segment has null IDs. An evaluated segment with no hits would have an empty list. |
| `ziwei_clock`, `placement_date`, `hour_index` | Zi Wei clock, effective date after the day-boundary choice and double-hour index with 子 at 0. |
| `lunar_year`, `lunar_month`, `lunar_day`, `leap` | Lunar birth fields for the effective placement date. `leap` indicates an intercalary month. |
| `nominal_age` | Target lunar year minus birth lunar year plus one. This differs from completed birthdays and the BaZi engine's start age. |
| `ziwei` | A typed projection preserving natal JSON pointers. It contains `lifePalaceIndex`, `bodyPalaceIndex` and 12 `palaces` in 寅-through-丑 order. Each has `index`, `name`, `branch`, `stem`, inclusive `decadeAges`, and ordered `majorStars` and `minorStars` lists with `name` and nullable natal `transformation`. |
| `natal` | A Western projection containing `positions` with ten pairs of `body` and `longitude` and `angles.ascendant` and `angles.midheaven`. These are the original doubles. Chart Pairs display values were floored to four decimals. |
| `in_orb_count` | Number of the 120 transiting and natal point pairs inside the inclusive 6° limit. |

## birth_seconds

`DAYUN_SECOND_V2` uses the civil birth instant for the interval and a separate clock for the pillars. On solar fixtures the pinned correction starts at the start of the minute. Do not add candidate seconds to that corrected pillar clock.

| Columns | Meaning |
| --- | --- |
| `second`, `run_index` | Candidate 0–59, then a zero-based group in birth order. A new group starts when the discrete status, pillars, selected term, direction, cycle or converted offset changes. Raw instants, remainders and onset timestamps can vary inside a group. |
| `local`, `utc`, `pillar_clock`, `pillars` | Full civil birth label, exact UTC instant, clock actually used for the pillars and four pillar pairs. |
| `status`, `reason` | `CALCULATED` or `UNAVAILABLE`. The latter retains `PILLAR_TERM_BOUNDARY_MISMATCH`. All subsequent receipt fields are null on those rows. |
| `jie`, `jie_utc`, `forward` | Selected solar term and its instant. Forward uses the next term and reverse uses the preceding term, including a coincident term on the reverse side. |
| `interval_seconds`, `remainder_seconds` | Absolute elapsed seconds to the term and remainder after integer division by 30. |
| `years`, `months`, `days`, `hours` | Split the whole symbolic hours into 360-day years, 30-day months, days and hours. |
| `onset`, `first_cycle`, `engine_start_age` | First nominal onset, first cycle pair and Gregorian onset year minus birth year. Add the converted years then months to the birth label, clamping the day at each step. Then add days and hours. Keep the original civil seconds. |

## ziwei_layers

`target_date` is the supplied date without another solar or zone adjustment. `nominal_age` repeats the endpoint value. Each layer contributes four records in 祿, 權, 科, 忌 order. Native Chinese spellings are preserved to make pointer comparisons exact.

| Columns | Meaning |
| --- | --- |
| `layer`, `state` | `natal`, `decadal`, `age`, `yearly` or `monthly`. All seats exist on this date. `childhood` is a separate decadal rule used before the first ten-year range. Other seats have state `available`. |
| `layer_pair` | The layer's stem and branch. Its branch can differ from the natal seat branch. |
| `seat_index`, `seat_name`, `seat_branch`, `seat_ref` | Natal palace occupied by the layer's Life seat. Index 0 is 寅. Resolve the pointer against the endpoint's `ziwei` object. |
| `proof_json` | Sorted JSON preserving layer-specific evidence. Natal uses the Life pointer. Decadal uses an age interval and pointer or a childhood age. Age uses the first index, direction and age. Year uses lunar year. Month uses the yearly index, effective months, hour index and leap shifts. |
| `mark`, `star`, `star_key` | Active transformation, carrier name and iztro lookup key. |
| `star_index`, `natal_palace`, `layer_palace` | Carrier's natal palace index and its two labels. `star_index` locates a palace, not a list offset. |
| `natal_mark`, `star_ref`, `natal_mark_ref` | Original natal mark, which may be null, and two pointers into `endpoints.ziwei`. The carrier name and original mark resolve at the same star occurrence. |
| `rule_ref` | Resolve against the packaged `provenance.json` object's `reference` subtree. The result is `star_key`. Lookup in `reference.stars` gives the Chinese name. |

The leap shift is one only after day 15 of a leap month. The monthly seat is `(yearlyIndex − birthMonth + birthHourIndex + targetMonth) mod 12` using the effective months. The selected target is lunar 2025, leap month 6, day 16. Its effective month is 7 and its monthly pair is 甲申.

## transit_aspects

`target_utc` is 2025-08-09T04:00:00Z. Positions use geocentric tropical ecliptic longitude of date. The target has no assumed geographic location. The natal Ascendant and Midheaven use the published coordinates.

| Columns | Meaning |
| --- | --- |
| `row_index` | Zero-based order by increasing deviation within one endpoint, preserving engine order on ties. |
| `transit`, `natal` | One of ten moving bodies and one of ten fixed natal bodies plus Ascendant or Midheaven. Here `natal` is a point name. The endpoints table uses that name for a separate projection struct. |
| `transit_deg`, `natal_deg`, `separation_deg` | Longitudes and the smaller unsigned arc between them. |
| `aspect`, `angle_deg`, `nearest_tie` | Nearest conjunction, sextile, square, trine or opposition, at 0°, 60°, 90°, 120° or 180°. No exact ties occur here. |
| `signed_error_deg`, `deviation_deg` | Wrap the longitude difference into [−180°, 180°), subtract the angle with the same sign, then take the absolute value for deviation. |
| `margin_deg`, `in_orb` | 6 minus unrounded deviation and the inclusive test `deviation_deg <= 6`. |
| `motion`, `speed_deg_day`, `orb_rate_deg_day` | Transit motion and signed degrees per day from the original centered velocity estimate. The local orb rate multiplies speed by the sign of the error. Natal positions stay fixed. |
| `trend`, `phase` | Closing or opening follows the local rate. Applying or separating is retained only in orb. This is one instant, with no exact event-time estimate. |
| `refs` | Ordered JSON pointers to transit longitude, natal longitude and speed. Form a document with `natal` from the endpoint and `transit` from `provenance.json` under `reference`. |

## 简中与繁中索引说明

按 `pair_id` 和 `side` 连接表。`second`、`run_index`、`seat_index` 和 `row_index` 从 0 开始。`fold_occurrence` 和 `cycle_index` 从 1 开始。大运缺值、尚未起运、相位超出容许度的含义不同，请保留相应状态。

以 `pair_id` 與 `side` 串接資料表。`second`、`run_index`、`seat_index` 和 `row_index` 從 0 起算。`fold_occurrence` 和 `cycle_index` 從 1 起算。大運缺值、尚未起運、相位超出容許度各有不同含義，請保留對應狀態。
