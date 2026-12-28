# Which rules change when a birth time changes?

In the 168 synthetic [FatePal Chart Pairs](../data/pairs.jsonl), **63 pairs change at least one rule outcome**. Together they account for 455 changes involving 79 distinct rules. The original 147 rules cover BaZi (28), Zi Wei Dou Shu (83) and Western astrology (36). Comparing 147 decisions on two sides of every pair yields 49,392 individual decisions and 24,696 A/B comparisons.

[Explore FPX-001](https://prcrecluse.github.io/fatepal/patterns/#FPX-001) · [简中对照](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-001) · [繁中比對](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-001) · [Changed rows as CSV](https://prcrecluse.github.io/fatepal/patterns/changes.csv) · [All statuses as JSON](../data/rule-outcomes.json)

| Setting changed, 24 pairs each | Changes in rule status |
| --- | ---: |
| Day boundary | 178 |
| Civil or apparent solar time | 102 |
| Offset during a repeated clock hour | 2 |
| Time across an hour branch boundary | 173 |
| Clock moved 15 minutes | 0 |
| Latitude | 0 |
| Longitude | 0 |

Two questions need different counts. In 414 comparisons, one side matches and the other does not. In another **41 comparisons**, one side is `review` and the other `outside`. Reducing the result to a single yes or no value loses those 41 changes. Separately, 41 **rules** have no positive example in the original pairs. [Additional times](../experiments/pattern-coverage/README.md) provide a positive example and a definite negative for 33 of those rules. They are outside this table.

The 15-minute group illustrates a further distinction. [FPX-099](https://prcrecluse.github.io/fatepal/patterns/#FPX-099) has the same rule outcomes on both sides even though the Ascendant changes degree. For a change in a specific chart field, see the [field comparison](https://prcrecluse.github.io/fatepal/data/#FPX-099-note). For a change to text or its cited fields, use the [chapter comparison](https://prcrecluse.github.io/fatepal/compare/#FPX-099).

## Reproduce nine changes in FPX-001

Use Node.js 20+ from a source checkout after `npm ci --ignore-scripts`. Run `--check` to recalculate the complete matrix from the original chart inputs. A lookup by case returns 147 comparisons and lists only the changed rows. A lookup by system and rule checks the selected rule in all 168 pairs.

```sh
node scripts/rule-outcomes.mjs --check
node scripts/rule-outcomes.mjs FPX-001
node scripts/rule-outcomes.mjs bazi/hurting
node src/cli.mjs case-rule FPX-001 a bazi hurting
node src/cli.mjs case-rule FPX-001 b bazi hurting
```

The first side uses a midnight day boundary and the second a 23:00 day boundary. The BaZi `hurting` rule changes from `match` to `outside`. The [raw evidence guide](pattern-evidence.md) explains how to inspect every check and retrieve the original document.

## Read the compact file with Python

Every row has one case ID, a topic and two strings. Character `i` in each string uses the rule at zero-based index `i` in `rules`. The six status codes are stored in `symbols`. This example needs only the Python standard library.

```python
import json
from pathlib import Path

data = json.loads(Path("data/rule-outcomes.json").read_text(encoding="utf-8"))
pairs = {row["id"]: row for row in data["rows"]}
r = pairs["FPX-001"]
assert len(data["rules"]) == len(r["a"]) == len(r["b"]) == 147
changes = {
    rule: (data["symbols"][a], data["symbols"][b])
    for rule, a, b in zip(data["rules"], r["a"], r["b"])
    if a != b
}
assert len(changes) == 9
print(changes["bazi/hurting"])
```

The output is `('match', 'outside')`. The two observation-dependent Zi Wei rules keep `needs-input`. A missing observation should never be inferred from the birth record.

## Cite or reuse a result

Include the ID, side, system, rule ID, status, dataset version and the replay command. An example citation is [FatePal Chart Pairs 1.0.0, FPX-001](https://prcrecluse.github.io/fatepal/data/#FPX-001-note), side A, BaZi `hurting`, `match`, replayed with Chart Lab 1.5.0. Credit FatePal contributors, OpenFate Engineering and OpenFate under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See [source notices](../NOTICE.md).

The [executed Jupyter lesson](../notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb) reconstructs the same counts from three Parquet tables. These deliberately selected chart pairs test software behavior and cannot estimate prevalence or predictive accuracy.
