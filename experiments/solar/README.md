# FatePal Solar Time Comparisons

[Explore the results](https://prcrecluse.github.io/fatepal/solar-time/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/)

**Does a clock rollback change the BaZi hour pillar or Zi Wei Life palace?** In 24 repeated-time examples, both sides give the same hour pillar and Life palace branch with civil time. With apparent solar time the two sides disagree on both fields in the same 12 examples. The other 12 still agree. This experiment measures sensitivity to a clock convention in a set of synthetic examples.

## Two instants, four charts

[FPX-049](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-049) uses 01:30 on 7 November 2021, New York, 74.006° W and 40.7128° N. A uses UTC−04:00. B uses UTC−05:00. The recorded local clock reading occurs twice. Keep both offsets until there is evidence for one.

| Clock and side | UTC on 7 Nov | BaZi clock | Hour pillar | Zi Wei clock | Life branch | Ascendant |
| --- | --- | --- | --- | --- | --- | --- |
| Civil A | 05:30 | 01:30:00 | 乙丑 | 01:30:00 | 戌 | 152.4349° |
| Civil B | 06:30 | 01:30:00 | 乙丑 | 01:30:00 | 戌 | 164.2864° |
| Solar A | 05:30 | 00:50:20 | 甲子 | 00:50:21 | 亥 | 152.4349° |
| Solar B | 06:30 | 01:50:20 | 乙丑 | 01:50:21 | 戌 | 164.2864° |

Compare A with B within the same clock convention. The two solar clocks straddle 01:00. To isolate solar correction, compare Civil A with Solar A. The UTC instant and Ascendant stay fixed. The [month exception](https://prcrecluse.github.io/fatepal/verification/#FPX-049-A) applies to both instants under both conventions. The charts give 戊戌 and the independent solar-term check gives 己亥.

## Coverage and negative examples

Freeze [FatePal Chart Pairs 1.0.0](../../data/pairs.jsonl). Exclude FPX-025 through FPX-048 because the input that changes there is already the clock correction. Use the two inputs from each remaining pair. Compute both as published, then recompute both with `solar: true`. This gives 144 experiments and 576 rows. The original dataset and its two sides are unchanged.

| Input that differs across A and B | Pairs | Different hour pillars, civil | Different hour pillars, solar | Look closer |
| --- | ---: | ---: | ---: | --- |
| Day boundary | 24 | 0 | 0 | [FPX-002](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-002) loses its day difference after correction to 22:55:32. |
| Offset during a rollback | 24 | 0 | 12 | [FPX-057](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-057) crosses a rising sign boundary under both clocks. |
| One minute at a branch boundary | 24 | 24 | 2 | [FPX-073](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-073) loses the hour difference. [FPX-088](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-088) keeps it. |
| Fifteen minutes | 24 | 0 | 0 | The rising sign differs in 5 pairs under each clock. |
| Latitude | 24 | 0 | 0 | The rising sign differs in 12 pairs under each clock. |
| Longitude | 24 | 0 | 12 | In [FPX-145](https://prcrecluse.github.io/fatepal/solar-time/#case=FPX-145), only one corrected clock falls on the preceding day. |

Each count asks whether A and B disagree on a field. It does not count which individual inputs changed after switching the clock. The examples deliberately target boundaries. Frequencies describe these inputs only.

## Reproduce

Use Node.js 20 or newer on the current main branch. From the repository root, install the pinned dependencies once. The experiment then runs locally.

```sh
npm ci --ignore-scripts
node experiments/solar/run.mjs FPX-049
node experiments/solar/run.mjs
```

The first run prints one experiment as JSON. The second checks all 144 experiments, including both sides of the original data, then compares all four generated files byte for byte. Pass `--write` to regenerate those files in your checkout. The online pages are built with `npm run build` followed by `node scripts/site.mjs`.

| Artifact | Shape | Fields and conventions |
| --- | --- | --- |
| [comparisons.jsonl](comparisons.jsonl) | 144 objects | `id` joins to Chart Pairs. `a` and `b` are the original inputs. `variable` differs across them. `civil` and `solar` each contain `left`, `right` and `changed` for the [18 fields](../../data/schema.json). In `solar` set both input solar flags to true. `civilOnly` and `solarOnly` give fields where A and B disagree under just one clock. |
| [clocks.csv](clocks.csv) | 576 rows | Keyed by `id`, `clock` and `side`. The `solar` column is the actual Boolean used. Offsets are hours east of UTC. Longitude is east-positive and latitude north-positive, in degrees. Timestamps without an offset are local clocks. Angles are degrees. Lists use ` \| `. `clockDeltaSeconds` gives Zi Wei minus BaZi in seconds. `monthAtInstant` uses the same term table at UTC+08:00. `termDifference` lists the components that disagree. |
| [summary.json](summary.json) | 6 groups × 18 fields | `civil` and `solar` count pairs that disagree under the respective convention. `civilOnly`, `solarOnly`, `both` and `neither` partition each group of 24. |
| [SHA256SUMS](SHA256SUMS) | 3 hashes | SHA-256 of the three data files above. |

## Independent checks and limits

In a separate Python 3.12 environment, use the [reference method and source list](../../verification/README.md).

```sh
python3 -m pip install -r verification/requirements.txt
python3 -B experiments/solar/check.py
```

The [check](check.py) reads the CSV and JSONL, verifies the frozen source and DE421 hashes, then calculates the UTC instants, chart dates and reference angles using Skyfield with JPL DE421. All 576 UTC instants, day and hour pillars, placement dates and rising signs agree. For the 96 rows with a named zone, the two candidates round-trip through the pinned time zone database. The eight month differences are the four calculations for each of FPX-049 and FPX-053.

The two chart clocks match in 137 of 288 solar rows. Zi Wei runs one second later in the other 151. Maximum absolute differences from the independent apparent solar clock are 3.468 s in BaZi and 3.050 s in Zi Wei. These values describe the sampled inputs. The test does not independently verify the Life palace rule or the interpretation library. It evaluates calculation conventions and cannot establish predictive validity.

## Cite a result

Credit **FatePal contributors, FatePal Solar Time Comparisons 1.0.0**, [FatePal Chart Pairs 1.0.0](https://prcrecluse.github.io/fatepal/data/), the case ID, the two clock settings and the specific output field. Include the [engine and adaptation credits](../../NOTICE.md). The comparison data and adapted readings are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Retain credits and identify modifications. The scripts use the [MIT license](../../LICENSE).
