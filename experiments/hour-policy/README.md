# When can a BaZi hour pillar narrow a Zi Wei chart?

A branch can exclude a candidate only if both charts use the same hour boundaries. The distinction matters whenever the source leaves the clock settings unclear. Here the observed Life palace is in 丑 and Body in 卯. The proposed pillar is 壬子.

| Clock convention | Request | Retained month and hour |
| --- | --- | --- |
| Unknown | [FPH-646](https://prcrecluse.github.io/fatepal/datasets/#FPH-646) | Month 1 at 丑 and month 7 at 未 |
| Different | [FPH-074](https://prcrecluse.github.io/fatepal/datasets/#FPH-074) | Month 1 at 丑 and month 7 at 未 |
| Shared | [FPH-360](https://prcrecluse.github.io/fatepal/datasets/#FPH-360) | Neither branch matches 子 |

[Change the assumption](https://prcrecluse.github.io/fatepal/datasets/#mcp_checks) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#mcp_checks) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#mcp_checks) · [Scoring protocol](SCORING.md) · [Portable test kit](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-Clock-Scoring-1.0.0.zip)

In [FPX-025-A](https://prcrecluse.github.io/fatepal-mcp/#FPX-025-A), the civil reading is 01:04 at 115° E and UTC+08:00. The corresponding apparent solar reading is 00:31:26. The hour changes from 癸丑 to 壬子. The three requests above ask what would happen if the hour from B were used with two placement clues from A. Only the third request imposes the shared-hour assumption. The tool does not infer it from the chart.

## Recreate the benchmark

From this folder, use Python 3.9 or newer. All inputs are synthetic. The reference derivation works offline with the standard library.

```sh
python3 derive.py
python3 test_score_hours.py mcp_checks.jsonl
python3 score_hours.py mcp_checks.jsonl --baselines
```

[derive.py](derive.py) reads the fixed [168 pairs](../../data/pairs.jsonl) and reconstructs the reference without reading the labels. It verifies the SHA-256 digest of the derived bytes before comparing the saved file. Use `--jsonl` for a fresh copy or `--requests` for the 858 MCP calls without answers. The portable kit uses its own `verify_hours.py` to check the other two tables and the calendars as well. See the [table definitions and notebook](../../huggingface/catalog/HOURS.md).

1. Enumerate 12 placement months and 12 hour branches. Index branches from 子 = 0. Life sits at `month + 1 − hour`, Body at `month + 1 + hour`, and Wen Chang at `10 − hour`, all modulo 12. This reproduces a documented placement convention. It does not convert dates or resolve unknown leap-month conventions.
2. For both sides of each pair, take Life and Body from the chart. Include or omit Wen Chang. Propose the hour from that side or the opposite side. Repeat for each of the three clock assumptions. This gives 168 × 2 × 2 × 2 × 3 = 4,032 source calls.
3. Keep exactly one copy of each canonical argument object, including the hour stem and the English response setting. Ignore the transport ID. Group source pairs connected by a common Life/Body observation, including transitive connections. The 858 requests belong to 29 such groups.
4. Compare the **set of placement IDs** before and after applying the selected rule. For an unconfirmed or different convention, ignore the proposed branch. For a shared convention, keep only the placements with that branch. The hour stem does not select a placement.

Always filtering makes 382 errors in 858 distinct requests. Always ignoring the hour makes 191. The labels and code are public, and both strategies use deterministic rules. These results measure neither held-out model performance nor the validity of any astrological interpretation.

## Check a compatible tool

Use Node.js 20 or newer and a separate [FatePal MCP 1.2.0](https://github.com/PRCrecluse/fatepal-mcp/releases/tag/v1.2.0) checkout. Set `MCP_SERVER` to the path of its `server.mjs`. This is the separate `compare_bazi_ziwei_hour` tool. The Chart Lab 1.5.0 extension has a different tool list.

```sh
python3 derive.py --requests --language en | node "$MCP_SERVER" | python3 score_hours.py mcp_checks.jsonl --rpc -
```

The [scorer](SCORING.md) also accepts predictions in plain JSON Lines and reports false exclusions and extra candidates. A fully consistent implementation returns 96 empty sets, 476 singletons and 286 pairs.

## 数据和出处

核对时柱前，先确认时辰分界。命宫在丑、身宫在卯，可能是正月丑时，也可能是七月未时。加上文昌在酉这条线索，才可排除后一组。若改用另一张盘的时柱，须先看两张盘各自采用哪种计时方法。不能根据两张盘恰好相符，反推原始记录使用了哪一种设置。

Scripts and tests are [MIT](LICENSE). The input data and derived reference are [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit FatePal contributors, OpenFate Engineering and OpenFate. Changes include new placement comparisons, grouping and deduplication. See [Chart Pairs attribution](../../data/attribution.txt) and the [project notice](../../NOTICE.md).
