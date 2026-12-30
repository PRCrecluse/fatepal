# FatePal Zi Wei Palaces 1.1.0

## What can a partial Zi Wei chart identify?

In this placement convention, Life in 丑 and Body in 卯 leave exactly two month/hour combinations. Month 1 at 丑 gives [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/#ZW-01-01). Month 7 at 未 gives [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/#ZW-07-07). The first places Wen Chang at 酉 and the second at 卯. If the same chart puts Wen Chang at 未, neither combination fits.

[Enter the two clues](https://prcrecluse.github.io/fatepal-ziwei-palaces/#pair) · [Add Wen Chang](https://prcrecluse.github.io/fatepal-ziwei-palaces/#resolved) · [Try three different clues](https://prcrecluse.github.io/fatepal-ziwei-palaces/#triple) · [Data and checksums](https://github.com/PRCrecluse/fatepal/releases/tag/dataset-guide-v1.0.0)

The first number after `ZW` is the effective placement month, from 01 to 12. The second is the hour index, from 子 = 00 through 亥 = 11. A unique answer identifies one of 144 rows in this model. It cannot identify a person or a unique calendar date.

## Which questions does each table answer?

Look inside `fatepal-ziwei-palaces`. All seven configurations use a single `test` split. Each file has the same name as its configuration followed by `.parquet`.

| Configuration | Rows | What to look for |
| --- | ---: | --- |
| [placements](https://prcrecluse.github.io/fatepal/datasets/#placements) | 144 | Each `id` fixes a month and hour. `body` is the Body branch. `bodyIn` names the palace occupying that branch. |
| [life_body](https://prcrecluse.github.io/fatepal/datasets/#life_body) | 144 | The ordered pair `life`, `body`. Of 144 possible readings, 72 have two matches each and 72 have none. |
| [triplets](https://prcrecluse.github.io/fatepal/datasets/#triplets) | 1,728 | Add `wenchang`. There are 144 unique results, 720 incompatible Wen Chang readings and 864 incompatible Life/Body readings. |
| [observation_pairs](https://prcrecluse.github.io/fatepal/datasets/#observation_pairs) | 325 | One pair of visible fields, `a` and `b`, from the 26 tested fields. In 187 pairs each compatible reading identifies one row. |
| [minimal_triples](https://prcrecluse.github.io/fatepal/datasets/#minimal_triples) | 5 | Of 2,600 sets of three fields, these five always identify a placement for a compatible observation while none of their pairs suffice. |
| [reference](https://prcrecluse.github.io/fatepal/datasets/#palace_reference) | 768 | `sample` selects a dated result. The table includes 288 grid checks, 144 boundary and leap-month examples and 336 FPX sides. |
| [chart_pairs](https://prcrecluse.github.io/fatepal/datasets/#palace_charts) | 168 | `case` selects an A/B comparison. `a_ref` and `b_ref` are one-based row numbers in `reference`. |

A placement month can differ from a printed lunar month under a leap-month rule. The reference adapter can keep the month number or use the following month after day 15 of a leap month. It also records whether the day changed before conversion. Apply any date shift exactly once.

## Which field resolves the ambiguity?

Use the [pinned Python packages](../requirements.txt) in the extracted dataset directory.

```python
import pyarrow.parquet as pq

positions = pq.read_table("placements.parquet").to_pylist()
hits = [p for p in positions if p["life"] == "丑" and p["body"] == "卯"]
assert [(p["id"], p["wenchang"]) for p in hits] == [
    ("ZW-01-01", "酉"), ("ZW-07-07", "卯")
]
refs = pq.read_table("reference.parquet").to_pylist()
links = pq.read_table("chart_pairs.parquet").to_pylist()
c = next(r for r in links if r["case"] == "FPX-009")
a, b = [refs[c[k] - 1] for k in ("a_ref", "b_ref")]
assert (a["sample"], b["sample"]) == ("FPX-009-A", "FPX-009-B")
assert (a["month"], b["month"]) == (7, 8)
assert a["hour"] == b["hour"] == "子"
assert a["wenchang"] == b["wenchang"] == "戌"
```

At 23:39 on 10 September 2007, [FPX-009](https://prcrecluse.github.io/fatepal-mcp/#FPX-009-A) changes only the day boundary. The date used for placement advances to 11 September, the start of the eighth lunar month. The hour stays 子. Life and Body move while Wen Chang stays put. Among the 168 comparisons, 38 change the hour, one changes the month and 129 keep the same placement.

Two checks using the OpenFate Zi Wei adapter with iztro 2.5.8 and another run with iztro 2.7.1 agreed on 29,184 branch positions and 10,752 palace memberships. Both implementations share a lineage. Agreement checks placement after fixing the date and hour index. It cannot settle the convention for a source chart.

The [original reference implementation](https://github.com/PRCrecluse/fatepal-ziwei-palaces/tree/v1.1.0) and its generated placement tables use MIT. Keep the [license](https://github.com/PRCrecluse/fatepal-ziwei-palaces/blob/v1.1.0/LICENSE) and [source credits](https://github.com/PRCrecluse/fatepal-ziwei-palaces/blob/v1.1.0/NOTICE.md).
