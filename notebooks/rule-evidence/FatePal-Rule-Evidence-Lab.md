# Why did 63 of 168 chart pairs change?
## 为什么 168 对排盘中有 63 对出现规则状态变化？

[Executed notebook · 已执行笔记本](FatePal-Rule-Evidence-Lab.ipynb) · [Rebuild script · 复现脚本](build_rule_evidence_lab.py) · FatePal Chart Lab 1.5.0

The notebook already contains the results. Start at section 2 to trace 910 flagged rows to 455 distinct rule changes across 63 pairs. Section 5 reconstructs one of those changes from two longitudes. Section 8 separates the 33 additional tests from the original dataset.

笔记本已经保存运行结果。第 2 节将双侧标记的 910 行还原成 455 次配对规则变化，涉及 63 对输入。第 5 节从原始经度重算一个角度阈值。第 8 节单独核对新增的 33 组分钟实验。

## Run offline / 离线运行

Use a Python environment with PyArrow available. This release was tested with Python 3.12.16 and PyArrow 27.0.0. No account, API token or model is required. Keep the notebook beside the data package. Use either the ZIP or its extracted directory. The extracted directory takes priority when both are present.

请使用已有 PyArrow 的 Python 环境。无需账号、令牌或模型。将下列文件放在同一工作目录。数据可以保留 ZIP，也可解压为 `fatepal-rule-evidence/`，两者同时存在时默认优先读取目录。

```text
FatePal-Rule-Evidence-Lab.ipynb
FatePal-Rule-Evidence-Lab.md
build_rule_evidence_lab.py
FatePal-Rule-Evidence.zip
```

In a local Jupyter kernel, run all cells in order. To choose another local data path, set `source` in the first code cell. The notebook reads a ZIP directly in memory. No installation or shell command runs inside the notebook. Only synthetic fixtures are needed. If you use a hosted notebook service, check the runtime and working directory, and upload only these public files. Hosted services and browser interfaces have not been tested.

在本地 Jupyter 内核中依次执行所有单元。首个代码单元的 `source` 可指定本地位置。ZIP 会在内存中读取。笔记本不会执行数据包中的程序。若在 Colab 等托管环境使用，请先核对运行时、依赖和当前目录，仅上传这些公开文件。未在线测试托管服务或浏览器界面。

## Verify or rebuild without Jupyter / 不用 Jupyter 也可校验与重建

Run these commands from the folder above. `--check` executes the lesson defined in the script, then checks the saved notebook byte for byte. The second command creates a separate copy and refuses to overwrite an existing file.

在上述目录中执行。第一条从脚本中的教学源码重新计算，逐字节比对已下载的笔记本。第二条另存副本，已有同名文件时停止写入。

```sh
python3 -IB build_rule_evidence_lab.py --check
python3 -IB build_rule_evidence_lab.py --output replayed.ipynb
```

With a trusted release receipt, set `ZIP_SHA256` to the 64 hexadecimal digits for the ZIP and run the next command. For an extracted directory, replace the input path and use the digest of its `SHA256SUMS` file. The equivalent notebook variable is `expected_sha256`.

若有独立可信的发行收据，可将 ZIP 的 64 位十六进制摘要赋给 `ZIP_SHA256` 后运行下式。选择解压目录时，将输入改为目录，并使用包内 `SHA256SUMS` 文件本身的摘要。笔记本对应变量为 `expected_sha256`。

```sh
python3 -IB build_rule_evidence_lab.py --check --input FatePal-Rule-Evidence.zip --sha256 "$ZIP_SHA256"
```

Both readers compare all 17 listed payload files with the manifest. They additionally pin the three Parquet files, original paired inputs and raw evidence documents. The notebook embeds an independently checked copy of the supplement CSV. A public replay revision can change the archive digest while leaving the lesson data unchanged.

两种入口都会按清单验证 17 个文件，另行固定三份 Parquet、原配对输入和引用根文档的摘要。笔记本内嵌的补充 CSV 也有独立校验。若正式版记录了新的代码提交，ZIP 摘要可能变化，请使用对应版本的收据。

## Four checks worth trying / 四个可复算的问题

| Where to look | What the reader can test / 可以验证什么 |
| --- | --- |
| `FPX-099` · `minutes` | All 24 Ascendant longitudes move and five rising signs change. The 147 rule statuses stay fixed across these 24 pairs. 同一组中，星座变化和规则状态变化可以分开核对。 |
| `FPX-001` · `dominant-wood` | Changing the day boundary leaves one failed condition. Treating `review` and `outside` alike hides 41 transitions across the dataset. 改换日口径后仍有一项未通过，因此保留待核。 |
| `FPX-001` · `lights-together` | Both stars have verifiable references, in different palaces. Two other rules need observations unavailable from a chart. 有引用仍可能明确不符，也可能缺少判断所需的个人经历。 |
| `FPX-054` · `small-learning` | The two local 01:30 readings map to 08:30 and 09:30 UTC on 6 November 2022. The 30° edge exceeds its 2° allowance at the second instant. 通过两端天体经度核对失败边，避免先舍入。 |

At the end, edit `selection` to inspect another rule, for example `("FPX-001", "a", "bazi", "hurting")`. Keep the original notebook pristine if you want byte-for-byte verification.

末格可换入其他案例与规则，例如 `("FPX-001", "a", "bazi", "hurting")`。如需逐字节复验，请在副本中做修改。

## Trace the supplement / 核对增补来源

The original 336 sides have 232 distinct UTC instants. **41 rules** lack a positive side. This count is separate from the **41 transitions** between `review` and `outside`. The supplement covers 33 of those rules with 81 targeted synthetic inputs and leaves eight Zi Wei rules without a positive example. Its inputs have no FPX IDs.

原始 336 侧共享 232 个 UTC 时刻。**41 条规则缺正例**和 **41 次待核与明确不符间的变化**恰好同数，分母不同。分钟实验另以 81 个合成输入为 33 条规则提供正例，余下八条均为紫微规则。增补输入没有 FPX 编号。

The original 273 rule–status combinations plus the CSV's target observations give 312 combinations. The complete index adds reviews for `lu` and `peer` found while testing other rules. In a source checkout of Chart Lab 1.5.0 with locked dependencies already installed, the optional commands below recalculate the index and inspect the three times for 化火格. The Python notebook uses the CSV and two recorded index entries. It does not rerun the calculation engines.

原有 273 个状态组合与 CSV 目标记录合并后为 312 个。完整索引还包括跨规则检索得到的 `lu` 和 `peer` 待核例，共 314 个。若已准备好 1.5.0 项目源码和锁定的依赖，可在源码根目录使用下列命令重算。Python 笔记本使用 CSV 与两条已核对的索引记录，不调用排盘引擎。

```sh
node experiments/pattern-coverage/run.mjs --index
node experiments/pattern-coverage/run.mjs transform-fire
```

**Sources and limits / 来源与限制** · FatePal contributors prepared the comparisons and lesson from FatePal Chart Pairs 1.0.0, Rule Evidence schema 1.0 and `experiments/pattern-coverage/minutes.csv`. OpenFate Engineering and OpenFate provided the engines, rules and readings. Retain `attribution.txt`, cite [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and describe changes when sharing data or explanations. The code uses the MIT license in `LICENSE-MIT`. This regression set cannot measure predictive accuracy or real-world frequency. 本实验用于核对实现，不能用于推断预测准确率或实际人群频率。转载时请保留来源、许可与修改说明。
