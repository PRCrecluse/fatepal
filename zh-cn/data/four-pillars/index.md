# 48 条八字四柱录入校验用例

[FatePal Four Pillars Checks](https://prcrecluse.github.io/fatepal/zh-cn/data/four-pillars/) · 1.0.0 · 2026-12-27 · MIT

用 48 条合成输入测试四柱解析器，核对分隔符、干支配对、年上起月和日上起时。12 条预期通过，36 条需要复核。

[cases.jsonl](https://prcrecluse.github.io/fatepal/checks/cases.jsonl) · [cases.parquet](https://prcrecluse.github.io/fatepal/checks/cases.parquet)

## 测试情形分布

| 分类 | 数量 |
| --- | ---: |
| 合规输入 | 12 |
| 列数错误 | 6 |
| 单柱错误 | 8 |
| 奇偶不合 | 4 |
| 年上起月 | 6 |
| 日上起时 | 6 |
| 组合错误 | 6 |

绿色为合规输入。按主要情形分类，每条只计一次。

输入由人工构造，用于回归测试。检查失败表示有细节需要核对。即使通过，也不能证明真实出生日期、时区或排盘结果。各类错误的数量由测试设计决定。

## 四柱分别都合法，为什么仍然报错？

[FP-031](https://prcrecluse.github.io/fatepal/zh-cn/data/four-pillars/#FP-031) · 甲辰戊寅甲午甲子里的每一柱都能单独成立。固定年干甲和月支寅，推得丙寅，原文却写戊寅。只有 year_month 没通过。先核对原件，再决定该改哪一栏。

[计算方法](https://fatepal.ai/developers/examples)

## 缺了月柱，还能核对日柱和时柱吗？

[FP-044](https://prcrecluse.github.io/fatepal/zh-cn/data/four-pillars/#FP-044) · 甲辰,,甲午,庚子中间的连续逗号保留了空月柱。月柱检查失败，跳过 year_month。日柱和时柱仍可核对，甲日子时应为甲子，录入的庚子没有通过 day_hour。

[计算方法](https://fatepal.ai/developers/examples)

## 四个空字段和一行空格有什么区别？

[FP-048](https://prcrecluse.github.io/fatepal/zh-cn/data/four-pillars/#FP-048) · 三个全角逗号划出了四个空字段，四柱检查逐一失败，两项跨柱检查都跳过。FP-016 只有三个半角空格，在 format 就停止，不进入逐柱检查。

[计算方法](https://fatepal.ai/developers/examples)

## 来源与字段

保留 input 原文和空白字段，pillars 是预期分栏。栏数异常时只检查 format，否则按 year、month、day、hour、year_month、day_hour 的顺序核对。failed 是未通过的检查，skipped 是条件不足而跳过的检查。能推算时，expected_month 和 expected_hour 给出推得的月柱与时柱。

## Python 复现示例

把 JSONL 文件下载到当前目录。这段代码只依赖 Python 3 标准库。

```python
import json
from pathlib import Path

rows = [json.loads(s) for s in Path("cases.jsonl").read_text(encoding="utf-8").splitlines()]
assert len(rows) == 48 and sum(r["ok"] for r in rows) == 12
row = next(r for r in rows if r["id"] == "FP-044")
assert row["failed"] == ["month", "day_hour"]
assert row["skipped"] == ["year_month"]
print(row["pillars"], row["expected_hour"])
```

## 引用

FatePal contributors. FatePal Four Pillars Checks 1.0.0. 引用时请注明版本和记录编号。 原始输入和预期校验结果来自 FatePal DevKit。请保留 MIT 许可。

[来源与字段](https://github.com/PRCrecluse/fatepal-devkit/blob/v1.0.0/dataset/README.md) · [CITATION.cff](https://prcrecluse.github.io/fatepal/checks/CITATION.cff) · [MIT](https://github.com/PRCrecluse/fatepal-devkit/blob/v1.0.0/dataset/LICENSE) · [SHA256SUMS](https://prcrecluse.github.io/fatepal/SHA256SUMS) · [verify.py](https://prcrecluse.github.io/fatepal/checks/verify.py) · [FatePal BaZi Check](https://github.com/PRCrecluse/fatepal-bazi-check)

SHA-256 · cases.jsonl · 97b59247c2037ad60b3b13ada74f7dc0099d03fc3446363344241f42212ef920

[三盘对照](https://prcrecluse.github.io/fatepal/zh-cn/data/) · [GitHub](https://github.com/PRCrecluse/fatepal)
