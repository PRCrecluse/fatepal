# 48 BaZi input checks for parsers

[FatePal Four Pillars Checks](https://prcrecluse.github.io/fatepal/data/four-pillars/) · 1.0.0 · 2026-12-27 · MIT

Test a Four Pillars parser against 48 synthetic Chinese inputs. Check delimiters, stem–branch pairs, and year–month and day–hour dependencies. Twelve inputs pass and 36 need review.

[cases.jsonl](https://prcrecluse.github.io/fatepal/checks/cases.jsonl) · [cases.parquet](https://prcrecluse.github.io/fatepal/checks/cases.parquet)

## Why each case was selected

| Category | Count |
| --- | ---: |
| Valid input | 12 |
| Wrong column count | 6 |
| Invalid pillar | 8 |
| Parity mismatch | 4 |
| Year and month | 6 |
| Day and hour | 6 |
| Multiple errors | 6 |

Green marks valid inputs. Each case has one primary category.

These inputs were written for regression tests. A failure points to a detail worth checking. A pass cannot establish a real birth date, time zone or chart. The distribution of errors is deliberate.

## Can four valid pillars still disagree?

[FP-031](https://prcrecluse.github.io/fatepal/data/four-pillars/#FP-031) · The four pairs in 甲辰戊寅甲午甲子 are individually valid. Holding 甲 as the year stem and 寅 as the month branch gives 丙寅, yet the supplied month is 戊寅. Only year_month fails. Check the original record before editing either column.

[Method](https://fatepal.ai/en/developers/examples)

## What can be checked when a column is empty?

[FP-044](https://prcrecluse.github.io/fatepal/data/four-pillars/#FP-044) · The two commas in 甲辰,,甲午,庚子 preserve an empty month. The month fails, so the checker skips year_month. It still has a day and an hour. A 甲 day and the 子 branch imply 甲子, so day_hour also fails.

[Method](https://fatepal.ai/en/developers/examples)

## How do empty fields differ from an empty line?

[FP-048](https://prcrecluse.github.io/fatepal/data/four-pillars/#FP-048) · Three full-width commas delimit four empty fields. All four column checks fail and both relationship checks are skipped. FP-016 contains just three spaces. It fails at format, before any column checks.

[Method](https://fatepal.ai/en/developers/examples)

## Source & fields

Preserve the raw input, including blank fields. The pillars list holds the expected columns. A wrong column count stops at format. Otherwise the checker tests year, month, day, hour, year_month and day_hour in that order. The failed and skipped lists distinguish errors from checks with insufficient input. The optional expected_month and expected_hour give the inferred pairs when possible.

## Python example

Save the JSONL file in the working directory. This example uses only the Python 3 standard library.

```python
import json
from pathlib import Path

rows = [json.loads(s) for s in Path("cases.jsonl").read_text(encoding="utf-8").splitlines()]
assert len(rows) == 48 and sum(r["ok"] for r in rows) == 12
row = next(r for r in rows if r["id"] == "FP-044")
assert row["failed"] == ["month", "day_hour"]
assert row["skipped"] == ["year_month"]
print(row["pillars"], row["expected_hour"])
```

## Citation

FatePal contributors. FatePal Four Pillars Checks 1.0.0. Cite the release and the IDs you used. Original inputs and expected checks from FatePal DevKit. Preserve the MIT notice.

[Source & fields](https://github.com/PRCrecluse/fatepal-devkit/blob/v1.0.0/dataset/README.md) · [CITATION.cff](https://prcrecluse.github.io/fatepal/checks/CITATION.cff) · [MIT](https://github.com/PRCrecluse/fatepal-devkit/blob/v1.0.0/dataset/LICENSE) · [SHA256SUMS](https://prcrecluse.github.io/fatepal/SHA256SUMS) · [verify.py](https://prcrecluse.github.io/fatepal/checks/verify.py) · [FatePal BaZi Check](https://github.com/PRCrecluse/fatepal-bazi-check)

SHA-256 · cases.jsonl · 97b59247c2037ad60b3b13ada74f7dc0099d03fc3446363344241f42212ef920

[Chart pairs](https://prcrecluse.github.io/fatepal/data/) · [GitHub](https://github.com/PRCrecluse/fatepal)
