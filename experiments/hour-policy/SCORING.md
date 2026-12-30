# Score the clock assumption in 858 BaZi and Zi Wei requests

**Should an hour branch always narrow a Zi Wei chart?** Only when the charts use the same hour boundaries. An unknown convention keeps both placements in FPH-646. The same pillar 壬子 rules out both in FPH-360 because the comparison explicitly assumes shared boundaries. A successful match cannot establish the settings.

This test checks the **exact set of placement identifiers** returned for a synthetic case. Reordering the two candidates has no effect. Adding or losing either one is an error. The scorer does not grade language quality, model reasoning, the hour stem or real-world outcomes.

[Explore FPX-025-A](https://prcrecluse.github.io/fatepal-mcp/#FPX-025-A) · [Calculate the two Zi Wei possibilities](https://prcrecluse.github.io/fatepal-ziwei-palaces/#pair) · [Local MCP source and data](https://github.com/PRCrecluse/fatepal-mcp/blob/v1.2.0/data/README.md)

## Try locally

Use Python 3.9 or later. The scripts use the standard library and need no account, network or private chart files. Run these commands from the folder containing this document and the unmodified data.

```sh
python3 test_score_hours.py mcp_checks.jsonl
python3 score_hours.py mcp_checks.jsonl --baselines
python3 score_hours.py mcp_checks.jsonl --inputs > questions.jsonl
```

For each item in `questions.jsonl`, pass only the inner `arguments` to your tool or system. Keep the outer `id` in the evaluation harness. Do not feed the reference table, expected values or group IDs to the system being evaluated. `--inputs --language zh-CN` and `--inputs --language zh-TW` switch the response language. The three language settings share one underlying test set.

Write exactly 858 one-line JSON objects in any order. Include each request ID exactly once. Example lines from the reference answers follow.

```jsonl
{"id":"FPH-360","matches":[]}
{"id":"FPH-646","matches":["ZW-01-01","ZW-07-07"]}
```

The example above contains only two records. An incomplete file raises an error. The evaluator also rejects repeated identifiers, malformed JSON, extra keys in the simple format, unknown placement IDs, and repeated placements within a result.

```sh
python3 score_hours.py mcp_checks.jsonl --predictions results.jsonl --details
```

For a local [FatePal MCP 1.2.0](https://github.com/PRCrecluse/fatepal-mcp/releases/tag/v1.2.0) checkout, run the generator in this folder and pipe the resulting JSONL replies to `--rpc -`. Replace `/path/to/server.mjs` with the path to the server entry point.

```sh
python3 derive.py --requests | node /path/to/server.mjs | python3 score_hours.py mcp_checks.jsonl --rpc -
```

RPC mode reads `result.structuredContent.matches[].id`. One initialization reply may precede the 858 successful calls. To check additional values such as the policy, branch and previous count, use `verify_hours.py --check-replies --distinct` in the extracted [Chart Pairs directory](../../huggingface/catalog/HOURS.md). The JSONL with three messages exported from one interactive example is useful for diagnosis. It does not cover the test set.

## Three denominators

| Rule with no model | Distinct argument objects | Source calls | Average across 29 groups |
| --- | ---: | ---: | ---: |
| Always filter by the proposed branch | 382 / 858 | 1,496 / 4,032 | 36.59% errors |
| Always ignore the proposed branch | 191 / 858 | 748 / 4,032 | 18.29% errors |

- **Distinct requests** gives one vote to each exact argument object, using English in the reference table. Request ID and JSON key order are ignored. The written stem is retained. 606 inputs remain if the stem is omitted, so that is a different test.
- **Source calls** weights each request by its number of occurrences among 168 synthetic pairs, two directions, two clue sets, two choices of hour source and three policies. This is a weighted summary of one response per unique input. It cannot measure a stochastic system’s run-to-run variation.
- **Group mean** first computes the error fraction within each group of unique inputs, then averages the 29 fractions equally. The same pair or Life/Body combination cannot occur in two groups. Groups are connected components formed by those overlaps. Components vary in size and do not guarantee statistical independence.

A naive filter loses candidates on 191 requests for each of `unknown` and `separate`. Ignoring the hour loses information in 191 `shared` requests. The three error measures refer to the same synthetic sample. The table evaluates two deterministic rules. It contains no scores from a hosted AI service.

## 中文复核

分别给同一条输入设置三种时辰分界。命宫丑、身宫卯，时柱壬子，未确认或采用不同分界时，两组候选都保留。明确采用相同分界时，两组都与子时不合。这里只核对候选编号的集合，不能用时柱确定出生记录或推断人生结果。

`--inputs` 只输出编号和参数。将 `arguments` 交给待测工具，编号留在本地，一次返回全部 858 个编号对应的结果。`--predictions` 读取简化格式，`--rpc` 读取完整的 MCP 回复。使用 `--details` 可以按编号列出多选和漏选的候选。

区分三个分母。858 条按完整参数去重。4,032 次把同一参数按在来源中出现的次数计权。29 组先按命宫、身宫和样例之间的重叠关系分组，再计算每组的错率并取平均。公开测试数据不适合声称为未见过的独立盲测。

## Credits

The scorer and tests use the [MIT license](LICENSE). The 858 requests, expected answers, grouping and explanations derive from the [FatePal hour comparisons](https://github.com/PRCrecluse/fatepal-mcp/blob/v1.2.0/data/README.md) and [FatePal Chart Pairs](https://github.com/PRCrecluse/fatepal/blob/v1.0.0/data/README.md). Credit FatePal contributors, OpenFate Engineering and OpenFate under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes include grouping by shared placements, merging identical tool arguments and measuring two baseline strategies. See [HOURS.md](../../huggingface/catalog/HOURS.md) for reconstruction and original credits.
