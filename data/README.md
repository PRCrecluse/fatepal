# FatePal Chart Pairs

[Search the test cases](https://prcrecluse.github.io/fatepal/data/) · [JSON Lines](pairs.jsonl) · [Parquet](pairs.parquet) · [JSON Schema](schema.json) · [Table of all 168 pairs](../docs/cases.md) · [Worked examples](../docs/guide.md) · [Source and credits](../NOTICE.md)

**Version 1.0.0, 28 December 2026.** FatePal Chart Pairs contains 168 synthetic pairs, each with exactly one input changed. Use it to test software that handles clock conventions, UTC offsets or coordinate changes across BaZi, Zi Wei Dou Shu and Western astrology.

## What does a row tell me?

FPX-001 contains the same clock reading with two day boundaries. Its day pillars differ, its hour pillars agree, and the Ascendant is 237.9188° on both sides. FPX-049 holds the New York wall time fixed and changes the UTC offset. The Ascendants then differ, even though the civil hour pillars agree.

```python
import json
from pathlib import Path

pairs = [json.loads(s) for s in Path("data/pairs.jsonl").read_text(encoding="utf-8").splitlines()]
minutes = [p for p in pairs if p["topic"] == "minutes"]
print(len(minutes), sum("ascendantSign" in p["changed"] for p in minutes))  # 24 5
```

The Parquet file preserves ISO timestamps as strings, nested input objects and the original rule lists. Check it against JSONL with `python3 scripts/parquet.py` from the project root using PyArrow 27.0.0. Add `--write` to regenerate it. The separate [Four Pillars fixtures](checks/README.md) check text input and column dependencies.

## Which rows require a timing note?

[FPX-049 and FPX-053](https://prcrecluse.github.io/fatepal/verification/#FPX-049-A) keep the original chart-clock month 戊戌. In both pairs, comparing the actual UTC instants with the solar term gives 己亥 on both sides. In eleven other rows the two apparent solar clocks differ by one displayed second. The [verification files](../verification/README.md) record signed differences for all 336 inputs without changing the version 1.0.0 data.

## Construction and limits

FatePal specified the cases in [src/cases.mjs](../src/cases.mjs), with 24 cases per topic. The [generator](../scripts/generate.mjs) calculates both sides using pinned versions, checks expected differences and invariants, then writes the results. All are test pairs. There is one split, no training or validation split, and no user data. No biographies, birth databases or existing chart corpus records were sampled.

| Topic | IDs | Controlled change |
| --- | --- | --- |
| `rollover` | FPX-001–024 | 23:xx, midnight to 23:00 boundary |
| `solar` | FPX-025–048 | Civil to apparent solar time at six longitudes |
| `fold` | FPX-049–072 | Earlier to later offset at a repeated local time, six IANA zones, 2021–2024 |
| `hour` | FPX-073–096 | One minute crossing an odd-hour boundary |
| `minutes` | FPX-097–120 | Fifteen minutes within a clock hour |
| `latitude` | FPX-121–144 | 10° N to 45° N at fixed longitude |
| `longitude` | FPX-145–168 | 111° E to 126° E at fixed latitude, solar correction disabled |

The selection deliberately emphasizes boundaries and includes repeated calendar dates. Treat results as regression targets for these versions. These 168 pairs do not establish independent algorithm accuracy, population frequencies, birth-time rectification or the validity of predictions. A pair can have the same matched-rule count but different IDs. Tests compare the IDs.

## Fields

- `id`, `topic` and `version` identify the test. `guide` links to a relevant FatePal calculation guide.
- `a` and `b` are complete [chart inputs](../docs/api.md). `zone` is the IANA identifier for fold tests and null otherwise. `changedInputs` names the single changed parameter.
- `left` and `right` contain 18 summary fields each. `instant` is UTC. `baziClock` and `ziweiClock` are local times used in each system. `ziweiDate` is the placement date after day-boundary handling.
- `pillars` has year, month, day and hour in order. `day` and `hour` are repeated for direct comparisons. `lifeBranch` and `bodyBranch` use Chinese branch names. `lifeStars` joins the main stars in the Life palace, with an em dash when none are present.
- `sun`, `moon`, `ascendant` and `midheaven` are tropical ecliptic longitudes in decimal degrees from 0° Aries. `ascendantSign` names the zodiac sector. Western houses are whole sign, with a 6° major aspect setting.
- `baziMatches`, `ziweiMatches` and `westernMatches` list positive rule IDs in sorted order. Look them up in [rules.json](rules.json). This companion file contains 147 definitions by ID, name, group and aliases.
- `changed` and `stable` partition the 18 summary field names. No tolerance is used after the engine's own rounding. Interpret only the displayed fields.

See the [Hugging Face Datasets example](../docs/huggingface.md) for loading the same records from a checkout or a public URL.

## Reproducibility and attribution

Run `npm ci --ignore-scripts` and `npm run verify` in the project root. The published fixtures used Node 26.13.1 with tzdb 2026e. Verify other runtimes against the frozen data. In particular, time-zone databases can change. Each fold case includes numeric offsets and UTC instants so the assumptions are explicit.

FatePal contributors, *FatePal Chart Pairs 1.0.0*, generated using OpenFate engines. Data and rule catalog are under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See [NOTICE.md](../NOTICE.md) for attribution, engine versions and modifications. Software is [MIT](../LICENSE).
