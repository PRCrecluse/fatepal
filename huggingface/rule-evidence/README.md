# Build FatePal Rule Evidence

**Which rule changed when two local times looked identical?** In the Los Angeles rollback example FPX-054, the 30° edge of `small-learning` falls inside the 2° allowance on side a and outside it on side b. The [data card](card.md.in) shows how to inspect the actual measurements.

This optional build uses only the 168 archived Chart Pairs. There are 147 rules on each of 336 sides. The 49,392 evaluations retain native results, normalized status groups, cited values and the opposite side's status. The [field guide](FIELDS.md) explains exactly when evidence is missing. The [witness index](witnesses.csv) contains the first example of each of 273 observed system, rule and status combinations.

## Reproduce the files

Use a clean local checkout with `src/pattern-evidence.mjs`, the `case-rule` CLI and the project's locked packages already installed. The build uses Node 26 for the permission-controlled offline export and Python 3.12 with [the existing dependencies](../requirements.txt). Tested versions were Node 26.13.1, Python 3.12.16, PyArrow 27.0.0, Datasets 5.2.0 and huggingface-hub 2.8.0. Keep the output directory separate from other dataset builds.

```sh
KIT=huggingface/rule-evidence
OUT=dist/rule-evidence-hub
DATA="$OUT/fatepal-rule-evidence"
REV="$(git rev-parse HEAD)"
python3 -IB "$KIT/build.py" --code-commit "$REV" --output "$OUT"
python3 -IB "$KIT/build.py" --code-commit "$REV" --output "$OUT" --check
python3 -IB "$DATA/verify.py" --datasets
```

`--code-commit` checks that the specified local commit contains the matching calculation sources and replay CLI. For an unpublished local integration test, omit that option in both build commands. The resulting card labels replay support as a candidate and the replay revision is null. The original Chart Pairs source commit is recorded separately. The builder refuses an existing output directory. With `--check` it rebuilds in a temporary directory and compares every byte of the files and archive.

## Inspect one result

```sh
python3 -IB "$DATA/verify.py" --row FPX-001 a ziwei lights-together
python3 -IB "$DATA/verify.py" --row FPX-001 a ziwei lights-together --root
node src/cli.mjs case-rule FPX-001 a ziwei lights-together
node src/cli.mjs case-rule FPX-001 a ziwei lights-together --root
```

The two root commands write identical bytes. To check independently, run `verify.py --manifest-sha256 HEX` with the digest of `SHA256SUMS` from a separate trusted receipt. The verifier expects an exact, unpacked copy containing the 18 distributed files. Run it without flags to validate the JSONL streams, joins, native outcomes, archived positive sets, witness counts, pointer values and root digests with the standard library. Use `--datasets` to compare the Parquet and Hugging Face representations too. The three named configurations have a single `test` split each.

The builder writes `fatepal-rule-evidence/` and `FatePal-Rule-Evidence.zip`. The dataset directory is the complete independent bundle. Its checksums and ZIP do not change any existing package. No account or publishing API is used.

## Scope

The 336 synthetic inputs share 232 UTC instants. Keep related records together in an evaluation design. The rule results use the archived calculation conventions, including the [four known month differences](../../verification/README.md). The counts measure this regression set only. The cases contain no personal observations and cannot establish predictive validity. Credit [FatePal contributors, OpenFate Engineering and OpenFate](attribution.txt) under CC BY 4.0 for the data. [MIT](../../LICENSE) covers the software.

本构建只读取原 168 对合成案例，保留全部 49,392 个规则判定和 273 条代表记录。三张表均为 `test`，默认配置为 `evaluations`。使用 `--row` 查看单条记录，追加 `--root` 可导出引用对应的原始文档。常规核对只需 Python 标准库，`--datasets` 会额外逐字段比对本地 Parquet 和 Hugging Face Datasets。真实个人经历和额外补充命例不在此集合内。
