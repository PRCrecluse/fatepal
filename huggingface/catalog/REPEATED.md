# FatePal Repeated Birth Times 1.0.0

## Which 01:00 did the chart use?

On 7 November 2021 in New York, 01:00 occurred twice. Holding the other chart inputs fixed, the first occurrence is 05:00 UTC and the second is 06:00 UTC. Both give the civil-time hour pillar 乙丑 in this example. The ascendant crosses 150° between the two instants.

| Occurrence in FPX-049 | Offset | Reference longitude | Rising sign |
| --- | --- | ---: | --- |
| A | UTC−04:00 | 146.5379791° | Leo |
| B | UTC−05:00 | 158.3503945° | Virgo |

[Try both occurrences](https://prcrecluse.github.io/fatepal/repeated-time/#repeat=FPX-049-0100-civil_00) · [Inspect the reference](https://prcrecluse.github.io/fatepal/datasets/#repeat_reference) · [Check 02:53 in Auckland](https://prcrecluse.github.io/fatepal/repeated-time/#repeat=FPX-072-0253-solar_00) · [Download the archive](https://github.com/PRCrecluse/fatepal/releases/tag/dataset-guide-v1.0.0)

The original FPX-049 pair uses **01:30**. The expanded study includes **01:00** and all the other repeated minute labels that morning. Check `sample` before relating the expanded tables back to the [original chart trace](https://prcrecluse.github.io/fatepal/datasets/#trace=FPX-049-A-2-own-unknown).

## Which tables should I join?

In `fatepal-repeated-birth-times`, each configuration has a `test` split. Use the actual IANA zone, date and numerical offset. Treat `first` and `last` as inclusive. Side A is always earlier in UTC. All readings use second zero and a midnight day boundary.

| Table | Rows | Join key |
| --- | ---: | --- |
| [windows](https://prcrecluse.github.io/fatepal/datasets/#repeat_windows) | 24 | `id`. Four dates each in New York, Los Angeles, London, Berlin, Lord Howe Island and Auckland. |
| [comparisons](https://prcrecluse.github.io/fatepal/datasets/#repeat_comparisons) | 2,640 | `id`, `time`, `profile`. A and B compared for one minute on civil or apparent solar time. |
| [readings](https://prcrecluse.github.io/fatepal/datasets/#repeat_readings) | 5,280 | Add `side` to the comparison key. Each observation includes its offset and UTC instant. |
| [reference](https://prcrecluse.github.io/fatepal/datasets/#repeat_reference) | 2,640 | `id`, `time`, `side`. This independent calculation includes both civil and solar values in one record. |

A `true` comparison flag records a difference. In the 1,320 civil-time comparisons the Four Pillars, Life and Body all stay unchanged. In 624 of the 1,320 apparent-solar comparisons the hour pillar and both positions move. The rising sign changes in 389 of 1,320 comparisons under either profile. See the [study and independent calculation](../../experiments/repeated-time/README.md).

### Reading changes versus evidence changes

The English and Chinese summaries count differences across 39 chapters. The character at each chapter position indicates no change (`.`), changes to both text and citations (`B`), text alone (`T`) or cited values alone (`E`). For apparent solar time, 1,806 English chapter comparisons and 366 Chinese chapter comparisons change only the evidence. Each language has 1,320 × 39 chapter comparisons for that profile. Even a single changed numerical value can change the wording.

## Why can A and B agree and still disagree with the reference?

The preserved chart output uses 戊戌 for the November 2021 New York and Los Angeles windows. The reference uses the instant when the Sun reached 225° and gives 己亥. This affects 480 of 5,280 readings. Selecting only the fixed civil-time sample on each side leaves four disagreements among 48 readings. The [trace](TRACE.md) and [independent check](https://prcrecluse.github.io/fatepal/verification/#FPX-049-A) preserve both versions.

Run this from the extracted dataset directory with [PyArrow](../requirements.txt).

```python
import pyarrow.parquet as pq

windows = pq.read_table("windows.parquet").to_pylist()
assert sum(w["minutes"] for w in windows) == 1320
reference = {(r["id"], r["time"], r["side"]): r
             for r in pq.read_table("reference.parquet").to_pylist()}
disagree = []
for r in pq.read_table("readings.parquet").to_pylist():
    ref = reference[r["id"], r["time"], r["side"]]
    assert r["utc"] == ref["utc"]
    col = r["profile"].split("_")[0] + "_pillars"
    if r["pillars"] != ref[col]:
        disagree.append(r["id"])
assert len(disagree) == 480 and set(disagree) == {"FPX-049", "FPX-053"}
```

Cite the case, date, local time, occurrence, profile and release. These are controlled examples. No chart can recover which occurrence a real record meant. Data use [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Keep the [original technical notices](../../experiments/repeated-time/NOTICE.md) and [credits](NOTICE.md).
