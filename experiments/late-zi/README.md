# Can a valid BaZi chart fail a Four Pillars check at midnight?

Yes. A text-only check has the printed day stem and the hour branch. A clock-based calculation can use a different stem for the late Zi hour. In the FatePal example below, both methods give a reproducible answer.

[Compare the clocks](https://prcrecluse.github.io/fatepal/late-zi/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/) · [1,841 observations](observations.csv) · [Counts and query IDs](summary.json)

## One second before the date changes

The setting is a synthetic point at 123.095° E in the `Asia/Shanghai` time zone. On this date, longitude and the equation of time give a net correction of about −1 second. The recorded local minutes are **60 seconds apart**. All indices below start at zero.

| FPW-017 row | Local civil time | BaZi clock | Day | Chart hour | Hour from printed day |
| --- | --- | --- | --- | --- | --- |
| [0](https://prcrecluse.github.io/fatepal/late-zi/#FPW-017-0) | 2024-02-29 23:59 | 2024-02-29 23:58:59 | 癸亥 | 甲子 | 壬子 |
| [1](https://prcrecluse.github.io/fatepal/late-zi/#FPW-017-1) | 2024-03-01 00:00 | 2024-02-29 23:59:59 | 癸亥 | 甲子 | 壬子 |
| [2](https://prcrecluse.github.io/fatepal/late-zi/#FPW-017-2) | 2024-03-01 00:01 | 2024-03-01 00:00:59 | 甲子 | 甲子 | 甲子 |

1. Paste `甲辰 丙寅 癸亥 甲子` in the [Four Pillars checker](https://fatepal.ai/en/developers/examples). It can only see 癸 as the day stem. The predicted Zi pillar from that stem is 壬子.
2. In the midnight-boundary chart, the **displayed** day changes at 00:00 on the chart clock. The hour calculation already uses tomorrow's stem 甲 from 23:00. This gives 甲子. See the [day-boundary lesson](https://fatepal.ai/en/learn/calendar/zi-hour-rollover).
3. Move forward one minute in the clock comparison. The displayed day is now 甲子 too. Pasting `甲辰 丙寅 甲子 甲子` gives agreement. A warning asks you to check the convention and the original input before editing a pillar.

An opposite example is FPX-036-B. Local time is 23:04 and the chart clock is 22:29:46. Using the uncorrected hour would have produced a false alert.

## Why 93 rows reduce to 61 instants and one string

We compared each chart hour with an hour reconstructed from the printed day stem and hour branch. The 93 differences among 1,841 observations come from four windows. [Reverse lookup](../pillar-reverse/README.md) on the same target and settings finds the same number of instants in each window.

| Window | Indices within window | Rows | Reverse query |
| --- | --- | ---: | --- |
| FPW-002 | 15–30 | 16 | FPW-002.2 |
| FPW-011 | 0–14 | 15 | FPW-011.1 |
| FPW-014 | 1380–1439 | 60 | FPW-014.13 |
| FPW-017 | 0–1 | 2 | FPW-017.1 |

FPW-014 includes every minute of the last civil hour on 29 February. All 31 flagged rows of FPW-002 and FPW-011 share UTC instants with those 60 rows. So does row 0 of FPW-017. Only row 1 of FPW-017 adds an instant, 16:00 UTC on 29 February. The four windows have different settings but every flagged row has the same four pillars.

## How to reproduce the comparison

Run from the repository root with Python 3.10 or later and PyArrow. The published run used Python 3.12 and PyArrow 27.0.0. This command downloads five GitHub release archives into a local cache, verifies their digests against the [frozen catalog](catalog.json) and compares both outputs byte by byte. No birth data, API key or account is needed.

```sh
python3 -m pip install pyarrow
python3 experiments/late-zi/study.py --fetch ./fatepal-study-cache
```

Why is there a local catalog? The experiment uses eight tables from six collections. The [current directory](../../web/datasets/catalog.json) also covers newer datasets. The local copy matches the [timing-data-v1.0.0 catalog](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/web/datasets/catalog.json) byte for byte. Its SHA-256 is recorded in [summary.json](summary.json). Keep it beside `study.py` so the experiment can be repeated without Git history.

简体中文 · 复算子时换日案例时，请保留脚本旁的 `catalog.json`。它固定了当时的六套数据，新增的四柱索引不参与这项实验。

繁體中文 · 重算子時換日案例時，請保留與腳本放在一起的 `catalog.json`。這份目錄記錄了當時的六套資料，實驗未使用後來新增的四柱索引。

For an offline run use `--archives ./fatepal-study-cache` or `--tables PATH` with a parent directory containing the six unpacked dataset folders. Add `--write-to PATH` to write both results to an empty directory. To repeat the second implementation check, obtain [fatepal_bazi_check.py](https://github.com/PRCrecluse/fatepal-bazi-check/blob/9d47b4aba4df6ee0c7b22d989760e75510d182b6/fatepal_bazi_check.py) and supply `--checker PATH/TO/fatepal_bazi_check.py`. The script checks its pinned digest before use. Without it, only the printed-hour test is applied to the clock records.

[study.py](study.py) reads eight `test` tables from six collections. [The table finder](https://prcrecluse.github.io/fatepal/datasets/) gives the release IDs, keys, row counts and download links.

| Collection | Table | Unit and comparison |
| --- | --- | --- |
| Four Pillars Checks | `default` | 48 controls, including malformed strings. Check 33 available expected hours. Never add these controls to the clock totals. |
| Birth Time Windows | `windows`, `observations` | Join `id` to `case`. Count 17 windows, 1,841 rows, 1,716 UTC instants and 26 pillar strings. Two windows have no possible instant. |
| Chart Studies | `pillar_reverse` | Check the target, zone, longitude, clock, boundary and interval before comparing reverse-search counts. |
| Chart Pairs | `default` | 168 pairs. Map `left` to side `a` and `right` to `b`. |
| Rule Evidence | `inputs` | Join by pair ID and side. 35 of 336 sides across 31 pairs require review, representing 24 distinct pillar strings. |
| Timing | `endpoints`, `birth_seconds` | Join by pair and side, then `endpoint_id`. The same 35 sides contribute 60 checks each, or 2,100 of 20,160 rows. |

The 240 seconds with no calculated luck-cycle onset still contain a chart and can be checked. Every hour difference in these frozen clock tables coincides with a midnight day boundary and a **corrected or selected chart hour** of 23. The program derives the expected hour first, then tests that observation. It never assigns results from the hour of day. A mistyped pillar can also fail a text check at another time.

In [observations.csv](observations.csv), `source_index` is the row in the entire observations table, and `row` is the row within its window. `from_day` is the reconstructed hour pillar. `review=1` means it differs from `pillars`' final token. `solar` and `midnight` use 1 for true. `occurrence` counts from 1. A repeated minute can have more than one offset.

## Limits and credit

These are synthetic test inputs. Overlapping windows, repeated sides, and repeated seconds make row counts unsuitable as prevalence estimates. The comparison tests software conventions and cannot determine a person's original birth time or predict events.

Cite **FatePal contributors, Late Zi study v1**, the window and row key, UTC instant, clock and boundary settings. This study selects and annotates fields in the [FatePal collections](../../huggingface/catalog/README.md). Data and study text are [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Code is [MIT](../../LICENSE). See [credits and upstream changes](../../NOTICE.md).
