# Trace one FatePal MCP request back to its chart

**What does FPH-360 refer to?** It is a set of arguments, shared by two calls. [FPX-025-A](https://prcrecluse.github.io/fatepal/datasets/#trace=FPX-025-A-2-swap-shared) and [FPX-073-B](https://prcrecluse.github.io/fatepal/datasets/#trace=FPX-073-B-2-swap-shared) both supply Life in 丑, Body in 卯 and the other chart’s hour pillar 壬子. When both charts use the same hour convention, no compatible placement remains. A request ID alone cannot tell you which of the two source charts the question came from.

[Explore 336 chart sides](https://prcrecluse.github.io/fatepal/datasets/#trace) · [All traces in JSON](https://prcrecluse.github.io/fatepal/datasets/case-traces.json) · [Download source tables and checksums](https://github.com/PRCrecluse/fatepal/releases/tag/dataset-guide-v1.0.0) · [Read the source](case_trace.py)

## How do I find the actual rows?

The trace key `FPX-025-A-2-swap-shared` fixes the pair, its side, the number of clues, where the pillar came from and the hour assumption. Four controlled choices produce 336 × 2 × 2 × 3 = 4,032 source calls. There are 858 distinct argument objects. All row numbers in the reader and the file start at 1. Subtract one when using a Python index.

| Table | Row for the worked call | Why it matters |
| --- | ---: | --- |
| [pairs](https://prcrecluse.github.io/fatepal/datasets/#pairs) | 25 | The A input, A result and hour from B. |
| [side_checks](https://prcrecluse.github.io/fatepal/datasets/#side_checks) | 49 | A uses 癸丑, B proposes 壬子. |
| [clock_references](https://prcrecluse.github.io/fatepal/datasets/#clock_references) | 49 | Look up `FPX-025-A` here. Matching row numbers in two files are incidental. |
| [clock_settings](https://prcrecluse.github.io/fatepal/datasets/#clock_settings) | 97 | Both `685107076e71` and `civil_00` are required. |
| [palace_charts](https://prcrecluse.github.io/fatepal/datasets/#palace_charts) | 25 | `a_ref` gives the dated row for A. |
| [palace_reference](https://prcrecluse.github.io/fatepal/datasets/#palace_reference) | 481 | Match `sample` to the side ID and `id` to the placement. |
| [placements](https://prcrecluse.github.io/fatepal/datasets/#placements) | 2 | The recorded placement is `ZW-01-01`. |
| [life_body](https://prcrecluse.github.io/fatepal/datasets/#life_body) | 16 | The two clues also fit `ZW-07-07`. |
| [triplets](https://prcrecluse.github.io/fatepal/datasets/#triplets) | 190 | A third clue, Wen Chang at 酉, would leave the recorded placement. This call uses only two clues. |
| [hours](https://prcrecluse.github.io/fatepal/datasets/#hours) | 13 | The swapped branch is 子. The test uses the branch, independent of the example stem. |
| [mcp_checks](https://prcrecluse.github.io/fatepal/datasets/#mcp_checks) | 360 | Both possible branches differ from 子. The same comparison with [unknown boundaries](https://prcrecluse.github.io/fatepal/datasets/#trace=FPX-025-A-2-swap-unknown) keeps both. |

In the JSON file, `rows.hours` gives the own-hour row first, then the swapped-hour row. `rows.mcp_checks[i]` corresponds to `requests[i]`. Each other list in `rows` contains a single source row. Join by the published IDs when the file hash changes. `sources` gives the member path, row count and SHA-256 digest for each of the 15 tables used.

## What about a repeated local hour?

The 48 sides from rollback examples also link to the four [Repeated Birth Times](REPEATED.md) tables. The optional `zone` in the FPX clock reference is empty even for these cases. Use the original pair and the repetition window for the IANA zone. The trace checks the numeric UTC offset and instant before accepting a match.

[FPX-049-A](https://prcrecluse.github.io/fatepal/datasets/#trace=FPX-049-A-2-own-unknown), [FPX-049-B](https://prcrecluse.github.io/fatepal/datasets/#trace=FPX-049-B-2-own-unknown) and both sides of FPX-053 disagree with the reference month pillar. These are the four affected **original observations**. Counting all repeated minutes, both profiles and both sides gives 480 disagreements in 5,280 readings. Keep these denominators separate.

## Reproduce the joins

Place the full archive in the repository root, verify it with the release checksums and use Python 3.12 with [PyArrow](../requirements.txt). The script checks the archive digest before streaming any Parquet files. It requires no network or account and extracts nothing to disk.

```sh
python3 -IB huggingface/catalog/case_trace.py --summary
python3 -IB huggingface/catalog/case_trace.py --case FPX-025-A
python3 -IB huggingface/catalog/case_trace.py --case FPX-049-B
python3 -IB huggingface/catalog/case_trace.py --all > traces.json
cmp traces.json web/datasets/case-traces.json
```

Pass `--archive /path/to/file.zip` if the ZIP is elsewhere. Even the single-case mode first checks all 336 sides, 4,032 source calls, 858 unique inputs and their frequencies. Across these sides there are 288 input IDs and 59 placement IDs. These counts apply to the 336 sides shared by the four datasets. The complete clock-settings study covers additional cases.

The original [Case Rows reader](../case-rows/README.md) traces a different set of tables, including rule evaluations, palace borrowing and planetary houses. To inspect the hour in the example above, use this guide. To find the exact rule evidence for the other side, [open FPX-025-B](https://prcrecluse.github.io/fatepal/case-rows/#FPX-025-B).

Software uses MIT. The joined records use [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) with [attribution and changes](NOTICE.md). Cite the full call, request, release version and source file hashes. These comparisons evaluate internal consistency of synthetic examples.
