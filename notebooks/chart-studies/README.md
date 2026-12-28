# FatePal Chart Studies · Python 复算练习

[Open the bilingual notebook · 打开中英双语笔记本](FatePal-Chart-Studies.ipynb)

| What can I check? · 核对什么？ | Local lookup · 定位键 |
| --- | --- |
| Why do 21 local minute labels give 41 target matches and 42 UTC occurrences? · 回拨的 21 个钟面分钟，为什么会数出 41 和 42？ | `pillar_reverse` · `FPW-004.1` and `FPW-004.2` |
| Which empty Partnership palace has its own transformation? · 两个夫妻宫都借星，哪一个有本宫四化？ | `ziwei_borrowing` · `FPX-002-B` and `FPX-020-B` · `Partnership` |
| Can rounding to 330.51° put Saturn in the wrong house? · 把黄经舍入到 330.51° 后，土星还在原来的宫吗？ | `house_placements` · `FPX-051-A` · `Saturn` |

**Run locally.** Use a fresh Python 3.10+ kernel. Place the unpacked `fatepal-chart-studies` folder beside the notebook or use `dist/studies-hub/fatepal-chart-studies` in the repository. For another location, set `DATA_DIR` in the first code cell. Run all cells in order. The default reads the three JSONL tables with the standard library. The saved results use that mode.

**本地运行。** 使用新的 Python 3.10 以上内核。把解压出的 `fatepal-chart-studies` 目录放在笔记本旁，或使用仓库的 `dist/studies-hub/fatepal-chart-studies`。其他位置可在第一个代码单元设置 `DATA_DIR`。从头执行全部单元。默认只用标准库读取三个 JSONL 表，已保存的输出来自此模式。

**Hugging Face Datasets.** Set `WITH_DATASETS = True` to load each local `test` split with `load_dataset` and compare every Parquet field to JSONL. Tested with Datasets 5.2.0 and PyArrow 27.0.0. No account or network connection is needed.

**核对 Parquet。** 已有 Datasets 和 PyArrow 时，把 `WITH_DATASETS` 改成 `True`，重新执行。程序按本地数据卡的配置名载入各自的 `test` 切分，逐字段与 JSONL 核对，不用账号或网络。

### Check the saved outputs · 复核保存结果

In this directory, with the unpacked data alongside, the [checker](check.py) runs the bundled notebook code as plain Python. Use only a trusted copy. The second command adds the optional Datasets check.

在本目录运行，假设数据目录与笔记本同级。校验脚本直接执行随附笔记本的 Python 代码并核对每格输出，请使用可信副本。第二条命令额外检查 Datasets。

```sh
python3 -B check.py fatepal-chart-studies
python3 -B check.py fatepal-chart-studies --datasets
```

The notebook also joins the two FPX tables by `aliases`. The FPW search windows use separate keys. Results describe selected synthetic inputs and archived conventions. They cannot establish population rates, predictive accuracy or identity.

笔记本还演示如何通过 `aliases` 关联两张 FPX 表。FPW 时段单独编号。这批合成样本只用于核对归档实现，不能用于推断人群比例、预测效力或个人身份。

[Source · 原始版本](https://github.com/PRCrecluse/fatepal/tree/b8580eaa779272a4f7c72bfa2cb2d83906bee807) · [Notices · 署名](https://github.com/PRCrecluse/fatepal/blob/b8580eaa779272a4f7c72bfa2cb2d83906bee807/NOTICE.md)

FatePal contributors, OpenFate Engineering, OpenFate and Donald Cross. Data and adapted explanations · 数据与改编说明 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Code · 代码 [MIT](https://github.com/PRCrecluse/fatepal/blob/b8580eaa779272a4f7c72bfa2cb2d83906bee807/LICENSE). Retain credits and sources, and indicate changes. 再分发时请保留署名与来源，注明改动。
