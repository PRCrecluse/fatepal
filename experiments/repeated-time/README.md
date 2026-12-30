# When a birth time occurs twice

**Keep both UTC offsets until the original record identifies one.** In New York on 6 November 2022, 01:30 on the clock can mean 05:30 UTC or 06:30 UTC. The apparent solar clocks are 00:50:24 and 01:50:24. In this example the BaZi hour pillars are 壬子 and 癸丑, while both Ascendants stay in Virgo. A reading cannot determine which occurrence was intended.

[Try this minute](https://prcrecluse.github.io/fatepal/repeated-time/#repeat=FPX-050-0130-solar_00) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/repeated-time/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/repeated-time/) · [Field guide and dataset card](data/README.md) · [Offline ZIP](https://github.com/PRCrecluse/fatepal/releases/download/repeated-time-v1.0.0/FatePal-Repeated-Time-1.0.0.zip)

## Start with a case

In the extracted ZIP, open `guide/en.html` or a translated guide. The minute picker, table, two change maps, JSON export and links to the three report readers work without a network. Keep `guide` and `reports` together. Source, reference and original sample links go to public sites. The copy button produces a public study URL. The reader accepts public case IDs, minutes, profiles and chapter numbers only in its URL. Manually entered data stays in that page.

| Question | Example | What to do |
| --- | --- | --- |
| Can the hour pillar change one minute later? | [Berlin, 31 October 2021](https://prcrecluse.github.io/fatepal/repeated-time/#repeat=FPX-061-0250-solar_00) | Step back from 02:50 to 02:49. Move to 2022 and find the first split at 02:51. |
| Can the rising sign change on its own? | [Auckland, 7 April 2024](https://prcrecluse.github.io/fatepal/repeated-time/#repeat=FPX-072-0253-solar_00) | The later Ascendant moves past 330° between 02:52 and 02:53. Both solar hour pillars remain 己丑. |
| Must the two instants be an hour apart? | [Lord Howe Island, 4 April 2021](https://prcrecluse.github.io/fatepal/repeated-time/#repeat=FPX-065-0145-civil_00) | At 01:45, compare UTC+11:00 with UTC+10:30. Both UTC dates are 3 April. |
| Can the same words cite different values? | [New York, 6 November 2022](https://prcrecluse.github.io/fatepal/compare/#repeat=FPX-050-0130-solar_00-05) | Read the fifth BaZi chapter on both sides. The value at `/pillars/hour/stemTenGod` changes while the English wording stays the same. |

## What changed in 1,320 repeated minutes?

FatePal started with all 24 rollback cases in [Chart Pairs 1.0.0](https://prcrecluse.github.io/fatepal/data/#FPX-049) and sampled each minute of the repeated interval at second zero. The 20 one-hour rollbacks contribute 1,200 minutes. The four half-hour rollbacks on Lord Howe Island add 120. Each pair varies only its UTC offset. Coordinates, sex and local date can differ between cases.

The two profiles keep the day boundary at midnight. `civil_00` uses the local clock for BaZi and Zi Wei. `solar_00` uses the apparent solar clocks from the two engines. Each Western chart uses its own physical instant. In the civil profile all 1,320 pairs agree on the four pillars and the branches of the Life and Body palaces. In the solar profile the same 624 minutes differ on the hour pillar and these two branches. All A/B angles differ at the recorded precision. Only 389 pairs change rising sign.

| Zone | Repeated minutes | Solar hour differs | Rising sign differs | Both differ |
| --- | ---: | ---: | ---: | ---: |
| New York | 240 | 160 | 102 | 102 |
| Los Angeles | 240 | 148 | 122 | 121 |
| London | 240 | 180 | 158 | 156 |
| Berlin | 240 | 37 | 0 | 0 |
| Lord Howe Island | 120 | 0 | 0 | 0 |
| Auckland | 240 | 99 | 7 | 0 |
| All six zones | 1,320 | 624 | 389 | 379 |

The two middle columns overlap. In 379 minutes both features differ, in 245 only the solar hour pillar differs, in 10 only the rising sign differs, and in 686 neither differs. These counts describe the selected examples. They do not estimate how often a real birth record is ambiguous.

### What do 39 chapter changes mean?

Each language compares 13 BaZi, 13 Zi Wei and 13 Western chapters. Titles and numbers count as wording. Paths, order and field values count as citations. A citation can change while the corresponding sentence remains the same. A different cited field by itself does not identify the cause of a wording change.

For New York 2022 at 01:30 with apparent solar time, 26 Chinese chapters change wording and 29 change citations. The English notes have 36 and 39. The two editions use different evidence selections. The Simplified and Traditional Chinese readers display the same underlying Chinese result. The other guide languages point to clearly labeled English or Chinese reports.

| Citations change while wording stays the same | Pairs with at least one such chapter | Such chapters out of 51,480 |
| --- | ---: | ---: |
| Civil · Chinese | 0 | 0 |
| Civil · English | 21 | 21 |
| Solar · Chinese | 212 | 366 |
| Solar · English | 532 | 1,806 |

## Why do 480 month pillars disagree?

The engine’s local calendar gives 戊戌 on both sides of [FPX-049 in New York](https://prcrecluse.github.io/fatepal/repeated-time/#repeat=FPX-049-0130-solar_00) and [FPX-053 in Los Angeles](https://prcrecluse.github.io/fatepal/repeated-time/#repeat=FPX-053-0130-solar_00). The independent reference uses the instant when apparent solar longitude reaches 225°, the [Winter Commences threshold](https://www.hko.gov.hk/en/gts/time/24solarterms.htm). Skyfield with DE421 places that transition at 04:58:46 UTC on 7 November 2021. Even the earliest New York test instant, 05:00 UTC, is 74 seconds later. This gives 己亥.

Two dates × 60 minutes × two occurrences × two profiles account for all 480 disagreements in 5,280 rows. The A/B comparison can agree while both sides differ from the other rule. The guide flags those rows and keeps the archived calculation visible. [Read the original single-minute check](https://prcrecluse.github.io/fatepal/verification/#FPX-049-A).

## Run the offline reader

These commands work in this directory or at the root of the extracted ZIP with Python 3.9 or later. No third-party packages are required for this step.

```sh
python3 show.py FPX-072 02:53
python3 show.py FPX-065 01:45 --clock civil_00 --language zh
python3 show.py --verify
python3 check.py data data checked-again
```

`show.py` reads saved outputs. `check.py` joins the independent reference with the engine outputs, validates the UTC instants and offsets, and checks the per-chapter counts. Its last argument must be a new directory. Compare the resulting `comparison.csv` and `checks.json` with the copies under `data`. The [dataset card](data/README.md) includes two Python examples using Parquet.

## Recompute from source

Use the [versioned repository](https://github.com/PRCrecluse/fatepal/tree/repeated-time-v1.0.0) for the next steps. Run commands from the repository root with fresh output paths. Node.js 20 and 26 produced identical full tables in our release checks. Install the pinned Python packages in an isolated Python 3.12 environment for the independent reference.

```sh
npm ci --ignore-scripts
node experiments/repeated-time/replay.mjs FPX-065 01:45
node experiments/repeated-time/replay.mjs --out study-js
python3 -m venv .venv
.venv/bin/python -m pip install -r verification/requirements.txt
.venv/bin/python -I experiments/repeated-time/reference.py study-reference
python3 experiments/repeated-time/check.py study-js study-reference study-checks
node --test test/repeated-time.test.mjs
```

The Node replay finds the start and end of each repeated interval, checks the adjacent unique minutes, and rebuilds both profiles using the pinned reading engine. At the original civil minute the output must equal the archived pair.

The separate Python path uses [zoneinfo](https://docs.python.org/3/library/zoneinfo.html) with the pinned time-zone data. It checks both [fold values](https://peps.python.org/pep-0495/) at every minute of the 24 local dates. The UTC round trip leaves 1,320 repeated minutes out of 34,560. Their 2,640 candidates include 2,040 distinct UTC instants. Overlapping intervals in different zones can refer to the same instant.

[Skyfield](https://rhodesmill.org/skyfield/positions.html) provides the apparent Sun and Earth orientation for the independent clock and angle checks. The maximum absolute differences were 2.887 seconds for the BaZi clock, 3.123 seconds for the Zi Wei clock, 2.20176 arcseconds for the Ascendant and 2.77452 arcseconds for the Midheaven. The year, day, hour, rising sign and Zi Wei placement date agreed in all 5,280 rows. This check does not independently reproduce the Zi Wei stars, palace assignments or reading prose. It does not evaluate predictions.

For an additional software consistency check, pass the data directory from [FatePal DevKit 1.1.0](https://github.com/PRCrecluse/fatepal-devkit/tree/v1.1.0/mcp-clocks/data) to `python3 experiments/repeated-time/check_devkit.py`. At the 24 original minutes, both sides and both clock settings, 13 fields per row agree in 1,248 comparisons. This check uses shared chart engines. See `data/devkit.json` for the field list and source digests.

## Cite a result

FatePal contributors, *Repeated Birth Times 1.0.0*. Include the ID, local date and minute, offset or side, clock setting, language of the reading, data version and the public example link. If quoting a count, include the denominator and unit. Keep the [source and license notices](NOTICE.md). New code is MIT licensed. Tables and adapted material are CC BY 4.0, with underlying chart engines and Chinese readings from OpenFate.
