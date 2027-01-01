# Reproducible chart comparisons

Which field moved? Start with the observable value, then identify the calculation or label that changed. These examples use synthetic inputs and published conventions.

[Two birth times and one target date](timing-comparison/README.md) · [Repeated Earthly Branch roles](branch-roles/README.md) · [Luck-cycle onset](luck-cycle/README.md) · [Birth seconds](../docs/bazi-second.md) · [Zi Wei time layers](ziwei-timing/README.md) · [Transit aspects](transit-aspects/README.md)

| Question | Change | What to inspect | Reproduce |
| --- | --- | --- | --- |
| [Which month applies at 15:40?](solar-months/README.md) | Compare table and solar longitude crossings before rounding | 18 minute labels and 19 displays differ across 961 crossings. Their cases are disjoint. | `node src/solar-cli.mjs minute experiments/solar-months/examples/liqiu.json` |
| [Why did 480 month labels change?](solar-months/recheck.json) | Keep the day pillar fixed and replay either the clock fields or the UTC instant | 240 instants with two settings each, concentrated in FPX-049 and FPX-053 | `node experiments/solar-months/recheck.mjs` |
| [Should the hour pillar rule out a Zi Wei placement?](hour-policy/README.md) | Vary the chart side, clues, hour source and clock convention | Always filtering gives 382 incorrect sets in 858 distinct requests | `python3 experiments/hour-policy/derive.py` |
| [What can I read without a birth hour?](time-report/README.md) | Compare prompt text and its cited fields across every possible minute | Of 110 identical questions, 26 have changing evidence | `node experiments/time-report/evaluate.mjs --check` |
| [Which Four Pillars fit three minutes in 2024 and two hours in 2084?](pillar-index/README.md) | Compare whole minutes with twelve representative times per day at 120° E | Check the month transition and merge touching windows | `node experiments/pillar-index/study.mjs --check` |
| [Can a valid chart fail an hour-pillar check?](late-zi/README.md) | Reconstruct each hour using only the printed day stem and hour branch | Follow a −1 second correction across midnight, then deduplicate 93 review rows | `python3 experiments/late-zi/study.py --fetch ./fatepal-study-cache` |
| [Can an hourly search miss an entire match?](clock-resolution/README.md) | Search each whole minute around the start of spring | Inspect both sides of 16:28 on 4 February 2024 | `node experiments/clock-resolution/verify.mjs` |
| [Does the day change on both clocks?](clock-settings/README.md) | Cross two clocks with two day starts for 24 cases | Follow FPX-036 and FPX-048 | `node experiments/clock-settings/replay.mjs` |
| [Which labels change within a birth time range?](window/README.md) | Every whole minute and both sides of a repeated time | 17 windows, 1,841 observations, 71 intervals. Inspect both clocks and the first changed chapter | `node experiments/window/run.mjs` |
| [Can a second cross a day or hour boundary?](window/reference/README.md) | A common astronomical clock and two engine conventions | In FPW-016 the two clocks read 22:59:59 and 23:00:00 | `python3 -B experiments/window/reference/check.py` |
| [Can the same 甲子 hour have a different Ten God?](pillars/README.md) | The day starts at midnight or 23:00 | FPX-001 keeps 甲子. With a different day stem, 甲 becomes a different role. | `node experiments/pillars/run.mjs 癸 甲子` |
| [Which hidden stem is the main one in 巳?](pillars/README.md#does-changing-the-order-of-hidden-stems-change-their-roles) | Compare display order in two libraries | Both start with 丙. Match 戊 and 庚 by stem when joining the rows. | `node experiments/pillars/run.mjs 甲 己巳` |
| [Can an hour change a palace name without moving a star to a different branch?](ziwei/README.md) | 09:30 to 11:30 on 15 June 1995 | Follow Tian Ji at 卯 as the palace name changes. | `node experiments/ziwei/run.mjs star-tianji` |
| [Do birth-year and annual transformations use the same clock?](ziwei/README.md) | Keep the natal chart and compare two target years | Follow the reference year and the marked star separately. | `node experiments/ziwei/run.mjs annual-mutagen-layers` |
| [Can a clock rollback affect the hour pillar?](solar/README.md) | Change the offset for the same local time | FPX-049 compares the civil and apparent solar clocks for both instants. | `node experiments/solar/run.mjs FPX-049` |

Run `npm ci --ignore-scripts` once from the repository root with Node.js 20 or later. Then run any command in the table. To verify the complete studies, omit the final arguments after `run.mjs`. Each study provides inputs, a method, limitations and a checksum file.

## Interactive tools

- [Ten Gods calculator](https://prcrecluse.github.io/fatepal/pillars/) · [十神、藏干和纳音](https://prcrecluse.github.io/fatepal/zh-cn/pillars/) · [十神、藏干與納音](https://prcrecluse.github.io/fatepal/zh-tw/pillars/)
- [Solar clocks](https://prcrecluse.github.io/fatepal/solar-time/) · [真太阳时](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/) · [真太陽時](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/)
- [Three chart systems](https://prcrecluse.github.io/fatepal/) · [All 168 chart pairs](https://prcrecluse.github.io/fatepal/data/) · [Independent timing checks](../verification/README.md)

## Citation

Cite FatePal contributors, the study title, its version and the record identifier. For example, **FatePal contributors, Ten Gods and the 60 pillars, 1.0.0, FPB-JIA-06**. Link the [specific lookup](https://prcrecluse.github.io/fatepal/pillars/#FPB-JIA-06), its [source row](pillars/lookups.jsonl#L6) and the [methods](pillars/README.md).

The programs are [MIT](../LICENSE). The studies and data are [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The Ten Gods study adds reference calculations and dated examples to the original paired charts. It compares results with OpenFate BaZi and lunar-javascript. The Zi Wei study uses the [iztro distribution](../vendor/openfate/ziwei-engine/vendor/iztro/LICENSE) preserved in OpenFate's engine. Retain [upstream credits](../NOTICE.md) and note any changes. Chart interpretations have no established predictive validity.
