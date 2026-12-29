# FatePal Timing · 一秒之差，怎样核对？

[Read the executed notebook · 阅读已执行的双语笔记本](FatePal-Timing.ipynb) · [FatePal Timing 1.0.0 · ZIP](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · [Offline checker · 本地校验](check.py)

On 29 February 2000, shifting one synthetic birth from 23:08:10 to 23:08:11 moves the nominal cycle onset **3,599 seconds earlier**. All four pillars stay the same. Does this change the cycle at the query date? The notebook follows the calculation from the recorded UTC instant through the selected solar term and the nine cycle rows.

2000 年 2 月 29 日，一条合成记录的出生钟面从 23:08:10 走到 23:08:11，四柱相同，名义起运却**提前 3,599 秒**。查询当天会因此换运吗？笔记本从原始 UTC 瞬间出发，核对所取的节、折算余数和九行大运。

| Question · 可核对的问题 | Inspect · 定位 |
| --- | --- |
| Does a repeated 01:30 explain an unavailable onset? When is age 0 valid? · 两个 01:30 都会拒算吗？起运年龄为 0 是什么意思？ | `FPX-049`, `FPX-050`, `FPX-065-A` · `birth_seconds` |
| Why does a year-only lookup advance the cycle too early in 10 of 332 cases? · 只看年份，为什么 332 个有起运值的端点中有 10 个提前交运？ | `FPX-058-A`, `FPX-103-A` · `cycle_table` |
| Which star keeps natal 權 while carrying monthly 科 on leap June 16? · 闰六月十六，哪颗星保留生年化权，同时流月化科？ | `FPX-002-A` · `ziwei_layers` · `monthly` · `科` |
| Both deviations display as 6.000°. Which one counts? Can retrograde Saturn be applying and separating at once? · 同样显示 6.000°，哪项入围？逆行土星为何能对不同本命点同时入相与出相？ | `FPX-082-B`, `FPX-034-A`, `FPX-003-A` · `transit_aspects` |
| A 30-minute fold gives 35 matches each time. Which four keys change? · 回拨半小时，两侧都是 35 项，哪些组合变了？ | `membership("FPX-068-A")` and `membership("FPX-068-B")` |

## Run locally · 本地复算

1. Keep `check.py` and the original `FatePal-Timing.ipynb` together. Get the [data ZIP](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) once. The checker can read that exact archive directly.  
   将 `check.py` 与原版笔记本放在同一目录。备好数据压缩包后，校验脚本可以直接读取原始 ZIP。
2. In this directory run either command below with Python 3.10+. The first uses only the standard library. The second compares all 67,536 records across four local Parquet `test` splits with JSONL, including nested fields. Tested on Python 3.12 with Datasets 5.2.0 and PyArrow 27.0.0.  
   在此目录用 Python 3.10 以上版本运行以下任一命令。第一条只用标准库。第二条还会逐字段核对四个本地 Parquet `test` 切分与 JSONL 中的 67,536 条记录，包含嵌套字段。已使用 Python 3.12、Datasets 5.2.0 和 PyArrow 27.0.0 验证。

```sh
python3 -IB check.py FatePal-Timing.zip
python3 -IB check.py FatePal-Timing.zip --datasets
```

**Archive SHA-256 · 原始数据包校验值**

```text
f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684
```

The checker verifies the bundled notebook bytes before executing its 20 Python cells, then compares each output. Use a trusted, unedited copy. You can pass the unpacked `fatepal-timing` directory in place of the ZIP. Folder mode checks the inputs used by the lesson. The original ZIP mode additionally pins the entire archive.

校验脚本先核对笔记本字节，再按顺序执行 20 个 Python 单元并逐格比对输出。请使用可信且未修改的副本。也可以把命令中的 ZIP 换为解压出的 `fatepal-timing` 目录。目录模式检查课程使用的输入，原始 ZIP 模式还会校验整包指纹。

**Jupyter.** Unpack the archive beside the notebook, start a fresh local kernel and run all cells. You can also set `DATA_DIR` to the directory containing `provenance.json` and the four JSONL files. A build at `dist/timing-hub/fatepal-timing` is detected from the repository root or the notebook directory. For the optional comparison also keep the data card and four Parquet files, and set `WITH_DATASETS = True` before running. Use a copy for experiments. No Hub account, access token or live service is required.

**Jupyter。** 把压缩包解到笔记本旁，新开本地内核，依次运行全部单元。也可以把 `DATA_DIR` 设为含 `provenance.json` 和四个 JSONL 文件的目录。从仓库根目录或笔记本目录运行时，程序也会查找 `dist/timing-hub/fatepal-timing`。如要核对 Parquet，请保留数据卡和四个 Parquet 文件，在运行前设 `WITH_DATASETS = True`。建议另存副本再做实验，无需 Hub 账号、令牌或在线服务。

## Read the results · 如何理解结果

The target is **2025-08-09 12:00:00 UTC+08:00**. Zi Wei uses that date. Transits use 04:00 UTC. The BaZi comparison uses nominal civil labels, the first onset supplied by the engine and later boundaries derived from that first onset in ten-year increments. Only `birth_seconds` varies the birth second. Join by `endpoint_id` and restrict each child table to its own keys. The 336 endpoints share 232 distinct UTC birth instants.

目标为 **2025-08-09 12:00:00 UTC+08:00**。紫微取这一天，行运取 UTC 04:00。八字比较名义钟面，首运取引擎原值，后续边界从首运分别加十年的整数倍。仅 `birth_seconds` 改变出生秒数。请按 `endpoint_id` 关联，再用各表子键限定记录。336 个端点只对应 232 个不同的出生瞬间。

All inputs are synthetic. The lesson checks stored terms, lunar fields, star references and geometry under the pinned conventions. It does not independently validate an ephemeris, reconstruct anyone's birth time or establish predictive accuracy. See `FIELDS.md`, `provenance.json` and `attribution.txt` in the archive.

输入全部为合成数据。练习按归档口径核对节气、农历字段、星曜指针和角度计算。未另行验证星历，不能用于反推真实出生时间或证明预测效力。字段、版本和来源详见压缩包中的 `FIELDS.md`、`provenance.json` 和 `attribution.txt`。

[FatePal Timing 1.0.0 · ZIP](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · [Source · timing-v1.0.0 · 471acf272f24](https://github.com/PRCrecluse/fatepal/tree/471acf272f24635fc4481adc9452a7587da2d3a6) · [Credits · 署名](https://github.com/PRCrecluse/fatepal/blob/471acf272f24635fc4481adc9452a7587da2d3a6/NOTICE.md)

FatePal contributors, OpenFate Engineering, OpenFate, SylarLong and iztro contributors, 6tail and Donald Cross. Code · 代码 [MIT](https://github.com/PRCrecluse/fatepal/blob/471acf272f24635fc4481adc9452a7587da2d3a6/LICENSE). Data and adapted explanations · 数据与改编说明 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Retain the source, credits and license with redistribution and indicate changes. 再分发时保留来源、署名与许可，并注明改动。
