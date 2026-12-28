# FatePal Four Pillars Checks

[English data explorer](https://prcrecluse.github.io/fatepal/data/four-pillars/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/data/four-pillars/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/data/four-pillars/)

These 48 synthetic fixtures test a Chinese Four Pillars (BaZi) input parser. Twelve inputs pass. Thirty-six require review. Each test specifies the original text, expected columns, failed checks and any checks that must be skipped. Keep whitespace, full-width punctuation and blank fields intact.

In FP-031, each of `甲辰 戊寅 甲午 甲子` is a valid stem–branch combination. Holding the year stem 甲 and the month branch 寅 fixed gives the expected month 丙寅. The fixture calls for a `year_month` failure. It does not establish which part of a source record was transcribed incorrectly.

## Files and reproduction

- [cases.jsonl](cases.jsonl) contains the original UTF-8 records. [cases.parquet](cases.parquet) has the same fields and preserves null values and lists.
- [The original data dictionary](https://github.com/PRCrecluse/fatepal-devkit/blob/v1.0.0/dataset/README.md) explains the order in which the checker evaluates the columns and the cross-checks.
- [Worked examples](https://fatepal.ai/en/developers/examples) show how to read the result. A successful check cannot authenticate a birth time or reconstruct a missing time zone.

From this repository's root, clone the reference parser into a separate directory and supply the path to the script. Once downloaded, verification works offline with the Python 3.9+ standard library.

```sh
git clone --depth 1 --branch v1.0.0 https://github.com/PRCrecluse/fatepal-bazi-check.git ../fatepal-bazi-check
python3 data/checks/verify.py ../fatepal-bazi-check/fatepal_bazi_check.py
```

The expected result has `count` and `matched` equal to 48 and an empty `differences` array. The [Parquet check](../../scripts/parquet.py) is separate and requires PyArrow.

## Credit

FatePal contributors, *FatePal Four Pillars Checks 1.0.0*, 27 December 2026. Reference the specific FP identifiers. [Original release](https://github.com/PRCrecluse/fatepal-devkit/blob/v1.0.0/dataset/README.md) under the [MIT license](LICENSE). The JSONL, license and verifier are byte-identical to the originals from commit `1906d918efb4ce1a6a2e24841dda5def7b98d5f5`. The Parquet export uses the same license. The separate [Chart Pairs](../README.md) dataset carries CC BY 4.0 attribution.
