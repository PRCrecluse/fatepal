# 48 筆八字四柱輸入檢查範例

[FatePal Four Pillars Checks](https://prcrecluse.github.io/fatepal/zh-tw/data/four-pillars/) · 1.0.0 · 2026-12-27 · MIT

用 48 筆合成輸入測試四柱解析器，核對分隔符號、干支配對、年上起月與日上起時。預期 12 筆通過，36 筆需要複查。

[cases.jsonl](https://prcrecluse.github.io/fatepal/checks/cases.jsonl) · [cases.parquet](https://prcrecluse.github.io/fatepal/checks/cases.parquet)

## 測試情境分布

| 分類 | 筆數 |
| --- | ---: |
| 合規輸入 | 12 |
| 欄位數錯誤 | 6 |
| 單柱錯誤 | 8 |
| 奇偶不合 | 4 |
| 年上起月 | 6 |
| 日上起時 | 6 |
| 多項錯誤 | 6 |

綠色為合規輸入。依主要情境分類，每筆只計一次。

這些輸入是為回歸測試設計的。未通過的項目值得複查。即使檢查通過，也無法證明實際的出生日期、時區或排盤結果。各類錯誤的數量取決於測試設計。

## 四柱各自都合法，為什麼還會出錯？

[FP-031](https://prcrecluse.github.io/fatepal/zh-tw/data/four-pillars/#FP-031) · 甲辰戊寅甲午甲子中的每一柱都能單獨成立。固定年干甲與月支寅，推得丙寅，原文卻是戊寅。只有 year_month 未通過。請先查對原件，再決定要更正哪一欄。

[計算方法](https://fatepal.ai/zh-tw/developers/examples)

## 缺了月柱，還能核對日柱和時柱嗎？

[FP-044](https://prcrecluse.github.io/fatepal/zh-tw/data/four-pillars/#FP-044) · 甲辰,,甲午,庚子中連續兩個逗號保留了空白的月柱。月柱檢查失敗，因此略過 year_month。日柱和時柱仍可核對。甲日子時應為甲子，輸入的庚子無法通過 day_hour。

[計算方法](https://fatepal.ai/zh-tw/developers/examples)

## 四個空白欄位和一行空格有什麼差別？

[FP-048](https://prcrecluse.github.io/fatepal/zh-tw/data/four-pillars/#FP-048) · 三個全形逗號分出四個空白欄位，四柱檢查逐一失敗，兩項跨柱檢查都略過。FP-016 只有三個半形空格，在 format 就停止，不會進入逐柱檢查。

[計算方法](https://fatepal.ai/zh-tw/developers/examples)

## 來源與欄位

保留 input 原文及空白欄位，pillars 是預期的分欄結果。欄位數有誤時只檢查 format，否則依序檢查 year、month、day、hour、year_month、day_hour。failed 列出未通過的項目，skipped 列出條件不足而略過的項目。可推算時，expected_month 與 expected_hour 會列出推得的月柱與時柱。

## Python 重現範例

將 JSONL 檔案下載到目前的資料夾。這段程式碼只使用 Python 3 標準函式庫。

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

FatePal contributors. FatePal Four Pillars Checks 1.0.0. 引用時請註明版本與紀錄編號。 原始輸入與預期檢查結果來自 FatePal DevKit。請保留 MIT 授權聲明。

[來源與欄位](https://github.com/PRCrecluse/fatepal-devkit/blob/v1.0.0/dataset/README.md) · [CITATION.cff](https://prcrecluse.github.io/fatepal/checks/CITATION.cff) · [MIT](https://github.com/PRCrecluse/fatepal-devkit/blob/v1.0.0/dataset/LICENSE) · [SHA256SUMS](https://prcrecluse.github.io/fatepal/SHA256SUMS) · [verify.py](https://prcrecluse.github.io/fatepal/checks/verify.py) · [FatePal BaZi Check](https://github.com/PRCrecluse/fatepal-bazi-check)

SHA-256 · cases.jsonl · 97b59247c2037ad60b3b13ada74f7dc0099d03fc3446363344241f42212ef920

[三盤對照](https://prcrecluse.github.io/fatepal/zh-tw/data/) · [GitHub](https://github.com/PRCrecluse/fatepal)
