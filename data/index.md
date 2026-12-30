# 168 chart pairs for BaZi, Zi Wei and Western astrology

[FatePal Chart Pairs](https://prcrecluse.github.io/fatepal/data/) · 1.0.0 · 2026-12-28 · CC BY 4.0

Compare 168 synthetic pairs across three chart systems. Each pair changes one time or location setting and records which of 18 fields change. Download JSONL or Parquet to reproduce the results.

[pairs.jsonl](https://prcrecluse.github.io/fatepal/pairs.jsonl) · [pairs.parquet](https://prcrecluse.github.io/fatepal/pairs.parquet)

[Clock conventions and 336 independent checks](https://prcrecluse.github.io/fatepal/verification/)

## How often did each field change?

| Experiment | Day | Hour | Rising sign | MC |
| --- | ---: | ---: | ---: | ---: |
| Day boundary | 24 | 0 | 0 | 0 |
| Solar clock | 0 | 14 | 0 | 0 |
| Clock rollback | 0 | 0 | 7 | 24 |
| One minute | 0 | 24 | 0 | 24 |
| 15 minutes | 0 | 0 | 5 | 24 |
| Latitude | 0 | 0 | 12 | 0 |
| Longitude | 0 | 0 | 13 | 24 |

Pairs changed out of 24 per row. MC means Midheaven.

Each group contains 24 deliberately selected pairs. These counts describe software behavior in this test set. The same engines generate the reference outputs. Agreement cannot establish independent accuracy, real-world frequencies or predictive validity.

## Which day starts at 23:00?

[FPX-001](https://prcrecluse.github.io/fatepal/data/#FPX-001) · The clock reads 23:55 on 29 February 2024, UTC+08:00. Changing the day boundary from midnight to 23:00 changes the day pillar from 癸亥 to 甲子. The hour stays 甲子 under these rules. Zi Wei uses 1 March for placement. The same instant and coordinates give the same Ascendant of 237.9188°.

[Compare A and B](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=en) · [Method](https://fatepal.ai/en/learn/calendar/zi-hour-rollover)

## Why does 01:04 fall in the Zi hour?

[FPX-025](https://prcrecluse.github.io/fatepal/data/#FPX-025) · At 115° E, the site lies five degrees west of the UTC+08:00 reference meridian. Longitude accounts for −20 minutes. Including the equation of time gives 00:31:26. The hour pillar changes from 癸丑 to 壬子. Apply the correction once to the civil clock.

[Compare A and B](https://prcrecluse.github.io/fatepal/#case=FPX-025&lang=en) · [Method](https://fatepal.ai/en/learn/calendar/mean-apparent-solar-time)

## When does 01:30 happen twice?

[FPX-049](https://prcrecluse.github.io/fatepal/data/#FPX-049) · New York repeated 01:30 on 7 November 2021. The two offsets give 05:30 and 06:30 UTC. The Ascendant moves from 152.4349° to 164.2864°. In FPX-065 on Lord Howe Island the gap between the two candidates is only 30 minutes. Keep both until a record identifies the offset.

[Compare A and B](https://prcrecluse.github.io/fatepal/#case=FPX-049&lang=en) · [Method](https://fatepal.ai/en/learn/calendar/birth-time-zone-conversion)

## Can one minute change the hour pillar?

[FPX-073](https://prcrecluse.github.io/fatepal/data/#FPX-073) · At 00:59 on the leap-day fixture the hour pillar is 壬子. At 01:00 it is 癸丑. The branch boundary lies between those readings. The day pillar stays fixed. The 24 tests in this group were chosen specifically to cross such a boundary.

[Compare A and B](https://prcrecluse.github.io/fatepal/#case=FPX-073&lang=en) · [Method](https://fatepal.ai/en/learn/bazi-basics/hour-pillar)

## Does a 15-minute shift change the rising sign?

[FPX-099](https://prcrecluse.github.io/fatepal/data/#FPX-099) · At 120° E and 30.25° N on 29 February 2004, 02:22 and 02:37 give 268.8755° and 272.3361°. The Ascendant crosses 270° from Sagittarius into Capricorn. All 24 quarter-hour pairs move in degrees. Only five cross a sign boundary.

[Compare A and B](https://prcrecluse.github.io/fatepal/#case=FPX-099&lang=en) · [Method](https://fatepal.ai/en/learn/ascendant-birth-time)

## Does latitude move the Midheaven?

[FPX-121](https://prcrecluse.github.io/fatepal/data/#FPX-121) · The same instant and longitude give a Midheaven of 161.0221° at both 10° N and 45° N. The local horizon changes, so the Ascendant moves from 250.0475° to 234.7556°. These results use the geocentric calculation documented here.

[Compare A and B](https://prcrecluse.github.io/fatepal/#case=FPX-121&lang=en) · [Method](https://fatepal.ai/en/learn/ascendant-birth-time)

## Does 15° of longitude mean 15° on the ecliptic?

[FPX-145](https://prcrecluse.github.io/fatepal/data/#FPX-145) · Moving from 111° E to 126° E with the clock, offset and latitude fixed gives Midheavens of 149.1038° and 165.0474°. Local sidereal angle and ecliptic longitude use different reference planes. The geocentric solar and lunar longitudes stay fixed.

[Compare A and B](https://prcrecluse.github.io/fatepal/#case=FPX-145&lang=en) · [Method](https://fatepal.ai/en/learn/midheaven-longitude)

## Can the two occurrences of a birth time be only 30 minutes apart?

[FPX-065](https://prcrecluse.github.io/fatepal/data/#FPX-065) · On Lord Howe Island, 01:45 on 4 April 2021 occurred at 14:45 and 15:15 UTC on the previous day. The offsets were +11:00 and +10:30. Both civil-time charts give 辛丑 as the hour pillar. The Ascendant moves from 311.1389° to 317.4312° within Aquarius. Keep both instants if the record gives no offset.

[Compare A and B](https://prcrecluse.github.io/fatepal/#case=FPX-065&lang=en) · [Method](https://fatepal.ai/en/learn/calendar/birth-time-zone-conversion)

[Check every repeated minute](https://prcrecluse.github.io/fatepal/repeated-time/#repeat=FPX-065-0145-civil_00)

## Source & fields

The a and b objects are complete inputs. Longitude is positive east, latitude positive north and offset is in hours east of UTC. In left and right, instant is UTC, baziClock and ziweiClock are local, and ziweiDate is the placement date. Ecliptic longitudes use decimal degrees from 0° Aries. The changed and stable arrays partition the 18 fields, including the matched rule IDs.

## Python example

Save the JSONL file in the working directory. This example uses only the Python 3 standard library.

```python
import json
from pathlib import Path

rows = [json.loads(s) for s in Path("pairs.jsonl").read_text(encoding="utf-8").splitlines()]
m = [r for r in rows if r["topic"] == "minutes"]
hits = [r["id"] for r in m if "ascendantSign" in r["changed"]]
assert len(m) == 24
assert hits == ["FPX-099", "FPX-101", "FPX-110", "FPX-113", "FPX-117"]
print(hits)
```

## Citation

FatePal contributors. FatePal Chart Pairs 1.0.0. Cite the release and the IDs you used. FatePal designed these pairs and adapted outputs from OpenFate BaZi 2.2.0, Zi Wei 0.3.0 and Western 0.3.0. Keep attribution and describe changes.

[Source & fields](https://github.com/PRCrecluse/fatepal/blob/v1.0.0/data/README.md) · [CITATION.cff](https://prcrecluse.github.io/fatepal/CITATION.cff) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [SHA256SUMS](https://prcrecluse.github.io/fatepal/SHA256SUMS) · [OpenFate · Credits](https://github.com/PRCrecluse/fatepal/blob/v1.0.0/NOTICE.md) · [JSON Schema](https://prcrecluse.github.io/fatepal/schema.json) · [147 rules](https://prcrecluse.github.io/fatepal/rules.json) · [generate.mjs](https://github.com/PRCrecluse/fatepal/blob/v1.0.0/scripts/generate.mjs)

SHA-256 · pairs.jsonl · a53318b5febfc01f37f97406bf299eb55457762cf7c7b1a2d6975d7fececacb5

[Four Pillars checks](https://prcrecluse.github.io/fatepal/data/four-pillars/) · [GitHub](https://github.com/PRCrecluse/fatepal)
