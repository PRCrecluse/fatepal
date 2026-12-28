# Three ways to check a chart in FatePal

[Check the 32-minute interval](../experiments/clock-resolution/README.md) where an hourly search returns no match. For the three studies as test splits, see [Chart Studies for Hugging Face](../huggingface/studies/README.md).

[简体中文](chart-studies.zh-CN.md) · [繁體中文](chart-studies.zh-TW.md) · [Project](../README.md)

The examples below use synthetic times. They distinguish three different questions. Can several inputs give the same result? Where is a cited star on the original chart? Which convention changes a house number?

Open any of the calculators directly, or run the commands after `npm ci --ignore-scripts` at the repository root with Node.js 20 or later. No account, API key or network call is needed to run the calculations after setup.

## Can a set of Four Pillars determine a birth minute?

[Reverse BaZi search](https://prcrecluse.github.io/fatepal/reverse-bazi/) · [Inputs, limitations and checks](../experiments/pillar-reverse/README.md)

**No unique minute follows from this example.** With a fixed UTC+08:00 offset, longitude 120° E, civil time and a 23:00 day boundary, the four pillars 乙亥 壬午 丁丑 乙巳 match 120 minute labels in 1995. The interval runs from 09:00 to 10:59 on 15 June, including both endpoints. A record that says 09:37 is compatible. The four pillars cannot tell us whether that record is correct.

```sh
node experiments/pillar-reverse/run.mjs < experiments/pillar-reverse/example.json
```

Read `coverage.checked`, `coverage.matchingMinutes` and `matches[0].first.local`. Change only `solar` to `true`. The matching civil labels now run from 09:01 to 11:00. The clock shown on a record and the clock used to assign a pillar can differ. For named zones, count clock labels and UTC instants separately. The search accepts at most 366 days. A gap, an unsupported historical second offset and a genuine mismatch have different meanings.

## How can an empty Zi Wei palace contain a transformation?

[Inspect the Career palace](https://prcrecluse.github.io/fatepal/palaces/) · [Inspect each cited star](ziwei-palace.md)

**Empty means no principal stars.** Select B in FPX-018. Wen Chang carries Hua Ke in Career. Tian Ji and Tian Liang are read from Partnership, the opposite palace. The transformation on Tian Ji remains in Partnership. A reading may mention a star without placing it in the selected palace.

```sh
node examples/ziwei-palace.mjs --full Career FPX-018 b
```

Read `base.majorStars`, `base.minorStars` and `opposite.majorStars` side by side. Use `evidence.fields` with its declared root. Preserve the side and palace name when citing the example. Across 336 input records, 670 of the 4,032 palace positions have no principal star. The count describes this fixture set.

## Why is Venus in house 3 in one chart and house 2 in another?

[Compare two house systems](https://prcrecluse.github.io/fatepal/houses/) · [Intervals, precision and sources](../experiments/house-comparison/README.md)

**Only the house boundary moves.** In Taipei at 02:00 on 9 April 2024 (UTC+08:00), Venus is at 4.42743609° ecliptic longitude. Whole-sign houses start at 300° in this example. Equal houses start at the Ascendant, about 307.73473863°. Measure the forward angle from each starting point to Venus, wrapping through 360°. The distances are about 64.43° and 56.69°, respectively. The first falls in the third 30° interval and the second in the second.

```sh
node experiments/house-comparison/run.mjs --trace Venus < experiments/house-comparison/example.json
```

Read `trace.wholeSign.house` and `trace.equal.house`. The pointers under `trace` refer to the returned document. Classify with unrounded values. If the reported house and a direct interval check disagree at a cusp, keep both results. Without coordinates, the calculator keeps geocentric positions and omits houses.

## Reproduce the reported checks

```sh
node examples/check-studies.mjs
node experiments/pillar-reverse/verify.mjs
node experiments/house-comparison/verify.mjs
node --test test/pillar-reverse.test.mjs test/ziwei-palace.test.mjs test/house-comparison.test.mjs
```

For the house comparison there are 336 endpoints but only 288 distinct combinations of UTC instant and coordinates. Of 3,360 body placements, 1,659 change house. After deduplication 1,375 of 2,880 change. Use the denominator that matches your question. These examples test calculations and reading conventions. They do not measure predictive accuracy.

[Reuse and attribution](../NOTICE.md) · [Code license](../LICENSE) · [Synthetic chart pairs](../docs/cases.md)
