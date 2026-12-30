# 查命盘差异，该用哪份数据？ · FatePal

用八字、紫微斗数和西洋占星的十套开放数据集核对计算结果。先看原表中的具体记录，再决定下载哪一份。

从你要核对的问题开始，查看原始记录，再用 Python 和 Hugging Face Datasets 复算。所有示例均为合成数据。

[数据集指南](https://prcrecluse.github.io/fatepal/zh-cn/datasets/) · [源代码](https://github.com/PRCrecluse/fatepal) · [下载全部表格索引](https://prcrecluse.github.io/fatepal/datasets/catalog.json) · [旧版七套数据](https://github.com/PRCrecluse/fatepal/blob/repeated-time-v1.0.0/web/datasets/catalog.json) · [旧版六份数据集](https://github.com/PRCrecluse/fatepal/raw/timing-data-v1.0.0/web/datasets/catalog.json)

[English](https://prcrecluse.github.io/fatepal/datasets/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/datasets/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/datasets/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/datasets/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/datasets/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/datasets/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/datasets/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/datasets/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/datasets/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/datasets/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/datasets/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/datasets/index.md)

10 份数据集 · 31 张测试表 · 2,008,589 行表格记录

[六套数据交叉复算，93 条时柱提示为何只对应 61 个瞬间？](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/)

多张表会用到同一张命盘。总行数包含这些重复引用，不能当作独立命盘数，也不能据此判断预测是否准确。

[怎样从一张命盘查回十张原表？](https://prcrecluse.github.io/fatepal/zh-cn/case-rows/) · FPX-025-B

FatePal Pillar Index · [八字反查出生日期与时段，1900–2099 年四柱对照 · 东经 120° · UTC+08:00 · 不计夏令时](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/) · [核对原表中的 5 行](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#intervals)

[同一个时柱，为什么有时留下两组，有时一组也不剩？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#mcp_checks) · [下载全部十套数据 · ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [dataset-guide-v1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/dataset-guide-v1.0.0)

## 按问题浏览

- [改成 23 点换日，命盘哪里变了？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#pairs) · `pairs`
- [只输入三柱，校验能通过吗？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#checks) · `checks`
- [一段出生时间能对应多少个实际时刻？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#windows) · `windows`
- [纽约的两个 01:30，记录的是哪一个？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#observations) · `observations`
- [为什么这张盘没有可用的起运时间？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#inputs) · `inputs`
- [正官格有多少次无法判定？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#rules) · `rules`
- [改了换日规则，伤官格的判断也变了吗？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#evaluations) · `evaluations`
- [21 分钟的时间窗，为什么两次反查合计命中 41 次？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#pillar_reverse) · `pillar_reverse`
- [夫妻宫没有主星，本宫还能有四化吗？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#ziwei_borrowing) · `ziwei_borrowing`
- [为什么土星在整宫制落第 7 宫，在等宫制却落第 6 宫？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#house_placements) · `house_placements`
- [只看年份会选错大运吗？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#endpoints) · `endpoints`
- [出生只晚一秒，起运时间怎么提前了将近一小时？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#birth_seconds) · `birth_seconds`
- [同一颗星在本命盘和流月盘的四化相同吗？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#ziwei_layers) · `ziwei_layers`
- [行运金星与本命土星的偏差在 6° 以内吗？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#transit_aspects) · `transit_aspects`
- [两种计时各查到 123 分钟，有多少分钟重合？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#intervals) · `intervals`
- [换一个时辰，命宫和身宫还能相同吗？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#hours) · `hours`
- [互换两张盘的时柱，还能对上吗？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#side_checks) · `side_checks`
- [什么时候可以用八字时柱排除紫微命盘的候选？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#mcp_checks) · `mcp_checks`
- [八字和紫微用的是同一秒吗？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#clock_settings) · `clock_settings`
- [怎样查出对照样例某一侧的计时设置？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#clock_references) · `clock_references`
- [回拨后，同一个钟点会让三张盘都变吗？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#repeat_comparisons) · `repeat_comparisons`
- [时钟回拨时，哪些分钟会出现两次？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#repeat_windows) · `repeat_windows`
- [排盘用的是第一次还是第二次 01:00？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#repeat_readings) · `repeat_readings`
- [钟点相同，上升星座为什么不同？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#repeat_reference) · `repeat_reference`
- [知道安星月和时支，怎样查文昌的位置？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#placements) · `placements`
- [只看命宫和身宫，能确定时辰吗？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#life_body) · `life_body`
- [加上文昌位置，哪一组会留下？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#triplets) · `triplets`
- [哪两个盘面字段能区分全部 144 种组合？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#observation_pairs) · `observation_pairs`
- [什么情况下三条线索缺一不可？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#minimal_triples) · `minimal_triples`
- [时支相同，安星月还能变化吗？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#palace_reference) · `palace_reference`
- [改变月份或时辰，哪一种会让文昌移位？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#palace_charts) · `palace_charts`

## FatePal Chart Pairs · 命盘对照

版本 `1.2.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [字段说明](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/HOURS.md) · [源代码](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[下载 ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

先解压完整数据包。各数据集的文件夹里都有说明、许可信息和文件校验值。

[原版命盘对照表 · 1.0.0](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [字段说明](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-chart-pairs.md.in) · [源代码](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669`

### 改成 23 点换日，命盘哪里变了？

FPX-001 两次都用 23:55 排盘。改动换日规则，日柱从癸亥变成甲子，紫微排盘采用的日期也顺延一天。

同一组输入只改一项设置，得到两张盘。

[pairs](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#pairs) · [打开对应工具](https://prcrecluse.github.io/fatepal/zh-cn/compare/)

- 文件 · `fatepal-chart-pairs/test.parquet`
- 行数 168 · 数据划分 `test` · 配置名 `default`
- 定位字段 · `id`
- 列名 · `id`, `topic`, `a`, `b`, `zone`, `guide`, `version`, `changedInputs`, `left`, `right`, `changed`, `stable`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 1**

- `id` = `FPX-001`
- `a.time` = `23:55`
- `changedInputs` = `["midnight"]`
- `left.day` = `癸亥`
- `right.day` = `甲子`
- `left.ziweiDate` = `2024-02-29`
- `right.ziweiDate` = `2024-03-01`

**容易看错的地方** · 先对照两边的输入，分清改的是出生时间还是换日规则。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("test.parquet").resolve(strict=True)
digest = "3806248de9c9e48d10a5fe0d3d9f7309b5751c7500e4346aa7e6aadcbd0a9679"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 168
fields = [
    "id",
    "a.time",
    "changedInputs",
    "left.day",
    "right.day",
    "left.ziweiDate",
    "right.ziweiDate",
]
for i in [0]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 换一个时辰，命宫和身宫还能相同吗？

命宫丑、身宫卯，试用丑时会留下 ZW-01-01。换成未时，留下 ZW-07-07。若已知文昌在酉，就能排除后一组。

一个已知安星组合与一个待核对的时支。

[hours](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#hours) · [打开对应工具](https://prcrecluse.github.io/fatepal-mcp/zh-cn/#FPX-025-A) · [示例笔记本](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb)

- 文件 · `fatepal-chart-pairs/hours.parquet`
- 行数 1,728 · 数据划分 `test` · 配置名 `hours`
- 定位字段 · `id`
- 列名 · `id`, `placement`, `month`, `hour`, `life`, `body`, `wenchang`, `probePillar`, `probeBranch`, `offset`, `result`, `selected`, `withWenchang`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 14**

- `id` = `ZW-01-01-01`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `乙丑`
- `result` = `original`
- `selected` = `ZW-01-01`
- `withWenchang` = `ZW-01-01`

**行号 20**

- `id` = `ZW-01-01-07`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `辛未`
- `result` = `alternative`
- `selected` = `ZW-07-07`
- `withWenchang` = `null`

**行号 15**

- `id` = `ZW-01-01-02`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `丙寅`
- `result` = `none`
- `selected` = `null`
- `withWenchang` = `null`

**容易看错的地方** · 测试时柱的天干只为配成完整干支。这里只核对时支，不能据此验证日干。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("hours.parquet").resolve(strict=True)
digest = "350d7654f1a91ea876c27063a058ec9659002e59ed9ae2a74960ff7dbe967b1a"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1728
fields = [
    "id",
    "life",
    "body",
    "wenchang",
    "probePillar",
    "result",
    "selected",
    "withWenchang",
]
for i in [13, 19, 14]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 互换两张盘的时柱，还能对上吗？

FPX-025 从钟表时间 01:04 调整到真太阳时 00:31:26，时柱从癸丑变为壬子。假设时辰分界相同，互换时柱后两侧都对不上。

同一对样例中的一侧，分别试用本侧与另一侧的时柱。

[side_checks](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#side_checks) · [打开对应工具](https://prcrecluse.github.io/fatepal-mcp/zh-cn/#FPX-025-A) · [示例笔记本](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb) · [FPX-025-B](https://prcrecluse.github.io/fatepal-mcp/zh-cn/#FPX-025-B)

- 文件 · `fatepal-chart-pairs/side_checks.parquet`
- 行数 336 · 数据划分 `test` · 配置名 `side_checks`
- 定位字段 · `id`
- 列名 · `id`, `pair`, `side`, `topic`, `solar`, `dayBoundary`, `baziClock`, `ziweiClock`, `deltaSeconds`, `ziweiDate`, `pillars`, `hourPillar`, `printedOK`, `clockOK`, `placement`, `month`, `hour`, `life`, `body`, `wenchang`, `aligned`, `crossPillar`, `crossed`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 49**

- `id` = `FPX-025-A`
- `baziClock` = `2024-02-29T01:04:00`
- `ziweiClock` = `2024-02-29T01:04:00`
- `hourPillar` = `癸丑`
- `crossPillar` = `壬子`
- `aligned` = `ZW-01-01`
- `crossed` = `null`

**行号 50**

- `id` = `FPX-025-B`
- `baziClock` = `2024-02-29T00:31:26`
- `ziweiClock` = `2024-02-29T00:31:26`
- `hourPillar` = `壬子`
- `crossPillar` = `癸丑`
- `aligned` = `ZW-01-00`
- `crossed` = `null`

**容易看错的地方** · crossed 为空，表示按这项假设没有相符的组合。两张原盘仍有完整记录。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("side_checks.parquet").resolve(strict=True)
digest = "671d372eaba5f32389e9b7e7c18b8f650cec655afe7063ac1a13d958c26ca461"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 336
fields = [
    "id",
    "baziClock",
    "ziweiClock",
    "hourPillar",
    "crossPillar",
    "aligned",
    "crossed",
]
for i in [48, 49]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 什么时候可以用八字时柱排除紫微命盘的候选？

命宫在丑、身宫在卯，用壬子时核对。分界未确认（FPH-646）或不同（FPH-074），两组都保留。假设分界相同（FPH-360），两组都不符。

一次核对工具的完整参数和预期保留的组合。

[mcp_checks](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#mcp_checks) · [打开对应工具](https://prcrecluse.github.io/fatepal-mcp/zh-cn/#FPX-025-A) · [示例笔记本](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb)

- 文件 · `fatepal-chart-pairs/mcp_checks.parquet`
- 行数 858 · 数据划分 `test` · 配置名 `mcp_checks`
- 定位字段 · `id`
- 列名 · `id`, `group`, `pair_ids`, `source_calls`, `frequency`, `arguments_json`, `basis`, `life`, `body`, `wenchang`, `hour_pillar`, `status`, `applied`, `matches`, `same_branch`, `prior_count`, `count`

#### 同一个时柱，为什么有时留下两组，有时一组也不剩？

命宫丑、身宫卯，用壬子时核对 · [丑 + 卯](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-cn/#pair)

两盘的时辰分界

- 尚未确认 · [`FPH-646`](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#FPH-646) · 保留的组合 2 · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-cn/#ZW-01-01), [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-cn/#ZW-07-07)
- 不同 · [`FPH-074`](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#FPH-074) · 保留的组合 2 · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-cn/#ZW-01-01), [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-cn/#ZW-07-07)
- 相同 · [`FPH-360`](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#FPH-360) · 保留的组合 0 · 没有相符的组合

保留两种可能。只有确认两张盘的时辰分界相同，才能按时支排除候选。

两组可能的时支分别是丑、未。按相同分界核对，子时与两组都不符。

在 858 组不同参数中，一律用时支筛选会有 382 组结果出错。这里用合成样例比较两种规则。

[核对 858 条工具请求 · ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-Clock-Scoring-1.0.0.zip) · [Python](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/experiments/hour-policy)

#### 从一次工具调用查回原盘

从 336 张合成命盘中选一张，调整盘面线索、时柱来源或时辰分界。结果来自实际测试记录。

- [FPX-025-A](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#trace=FPX-025-A-2-swap-shared)
- [FPX-009-B](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#trace=FPX-009-B-2-swap-shared)
- [FPX-049-A](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#trace=FPX-049-A-2-swap-shared)

这里假设时辰分界相同，时支也要相符。

时辰分界未确认或不同，保留所有符合盘面线索的组合。

行号从 1 开始。点表名可看字段说明，在 JSON 文件中可查到准确行号。

[下载全部 336 张盘的核对记录 · JSON](https://prcrecluse.github.io/fatepal/datasets/case-traces.json) · [字段说明](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/TRACE.md)

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 646**

- `id` = `FPH-646`
- `basis` = `unknown`
- `life` = `丑`
- `body` = `卯`
- `hour_pillar` = `壬子`
- `prior_count` = `2`
- `matches` = `["ZW-01-01","ZW-07-07"]`
- `status` = `keep-separate`
- `group` = `FPX-001`
- `frequency` = `2`

**行号 74**

- `id` = `FPH-074`
- `basis` = `separate`
- `life` = `丑`
- `body` = `卯`
- `hour_pillar` = `壬子`
- `prior_count` = `2`
- `matches` = `["ZW-01-01","ZW-07-07"]`
- `status` = `keep-separate`
- `group` = `FPX-001`
- `frequency` = `2`

**行号 360**

- `id` = `FPH-360`
- `basis` = `shared`
- `life` = `丑`
- `body` = `卯`
- `hour_pillar` = `壬子`
- `prior_count` = `2`
- `matches` = `[]`
- `status` = `incompatible-hour`
- `group` = `FPX-001`
- `frequency` = `2`

**容易看错的地方** · 4,032 次来源调用中有重复参数。分组评测时，同一个 group 下的记录要放在一起。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("mcp_checks.parquet").resolve(strict=True)
digest = "153f69d732c29f6d6f55c81d0d9096bb0008e078c73a137ec34097d4a308a248"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 858
fields = [
    "id",
    "basis",
    "life",
    "body",
    "hour_pillar",
    "prior_count",
    "matches",
    "status",
    "group",
    "frequency",
]
for i in [645, 73, 359]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Four Pillars Checks · 四柱校验

版本 `1.0.0` · [MIT](https://opensource.org/license/mit) · [字段说明](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-four-pillars-checks.md.in) · [源代码](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[下载 ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669`

### 只输入三柱，校验能通过吗？

FP-013 只给了三柱，格式检查就没通过，程序还没核对月柱和时柱。

一条四柱文本及其校验结果。

[checks](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#checks) · [打开对应工具](https://prcrecluse.github.io/fatepal/zh-cn/data/four-pillars/)

- 文件 · `fatepal-four-pillars-checks/test.parquet`
- 行数 48 · 数据划分 `test` · 配置名 `default`
- 定位字段 · `id`
- 列名 · `id`, `synthetic`, `category`, `title`, `input`, `pillars`, `ok`, `exit_code`, `failed`, `skipped`, `expected_month`, `expected_hour`, `note`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 13**

- `id` = `FP-013`
- `input` = `壬午 庚戌 壬申`
- `ok` = `false`
- `failed` = `["format"]`
- `skipped` = `[]`
- `expected_month` = `null`
- `expected_hour` = `null`

**容易看错的地方** · 未执行的检查不能算作校验失败，也不能直接认定缺的是时柱。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("test.parquet").resolve(strict=True)
digest = "2c140bb7427b9d41c79316d2f1c57c6c268cab6649c114fb962595928a1d4c0d"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 48
fields = [
    "id",
    "input",
    "ok",
    "failed",
    "skipped",
    "expected_month",
    "expected_hour",
]
for i in [12]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Birth Time Windows · 出生时间范围

版本 `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [字段说明](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/windows/fields.md.in) · [源代码](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[下载 ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Birth-Time-Windows.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `a21f4aa55ce0dd7abe89c5ea7ec9344f22c7caf67e0c8c26bc57079867aed2ab`

### 一段出生时间能对应多少个实际时刻？

FPW-003 覆盖纽约当地时间 01:20 到 01:40，含首尾共 21 个分钟刻度。时钟回拨使这段时间出现两次，共得到 42 个时刻。

一段当地时间、排盘设置和计算汇总。

[windows](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#windows) · [打开对应工具](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/)

- 文件 · `fatepal-birth-time-windows/windows.parquet`
- 行数 17 · 数据划分 `test` · 配置名 `windows`
- 定位字段 · `id`
- 列名 · `id`, `version`, `input`, `clock`, `stats`, `segments`, `chapters`, `values`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 3**

- `id` = `FPW-003`
- `input.date` = `2021-11-07`
- `input.zone` = `America/New_York`
- `input.from` = `01:20`
- `input.to` = `01:40`
- `clock.wallMinutes` = `21`
- `stats.observations` = `42`

**容易看错的地方** · 钟面显示的分钟数和对应的 UTC 时刻数要分开统计。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("windows.parquet").resolve(strict=True)
digest = "bc917719be998d408cb057ebd9f171f3938e6562129b5125385b6cf3d4aef51b"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 17
fields = [
    "id",
    "input.date",
    "input.zone",
    "input.from",
    "input.to",
    "clock.wallMinutes",
    "stats.observations",
]
for i in [2]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 纽约的两个 01:30，记录的是哪一个？

FPW-003 的第一个 01:30 对应 UTC 05:30，第二个对应 UTC 06:30。

当地某一分钟的一次实际出现，附 UTC 偏移量。

[observations](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#observations) · [打开对应工具](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/)

- 文件 · `fatepal-birth-time-windows/observations.parquet`
- 行数 1,841 · 数据划分 `test` · 配置名 `observations`
- 定位字段 · `case + row`
- 列名 · `case`, `row`, `local`, `offset`, `utc`, `occurrence`, `candidates`, `year`, `month`, `day`, `hour`, `ziweiDate`, `lifeBranch`, `lifeStars`, `bodyBranch`, `ascendantSign`, `mcSign`, `sunSign`, `moonSign`, `ascendant`, `midheaven`, `sun`, `moon`, `baziClock`, `ziweiClock`, `clockDeltaSeconds`, `daySplit`, `hourSplit`, `termDifferences`, `instantYear`, `instantMonth`, `onsetStatus`, `onsetReason`, `cycleStart`, `cycleDirection`, `firstCycle`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 73**

- `case` = `FPW-003`
- `row` = `10`
- `local` = `2021-11-07T01:30`
- `offset` = `-04:00`
- `utc` = `2021-11-07T05:30:00Z`
- `occurrence` = `1`
- `candidates` = `2`

**行号 94**

- `case` = `FPW-003`
- `row` = `31`
- `local` = `2021-11-07T01:30`
- `offset` = `-05:00`
- `utc` = `2021-11-07T06:30:00Z`
- `occurrence` = `2`
- `candidates` = `2`

**容易看错的地方** · 按当地时间分组时，保留偏移量和出现次序。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("observations.parquet").resolve(strict=True)
digest = "d6f4722a1d761e41fb1d282821ecd6da2e2f38245282bc910bee4e1f323dfad5"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1841
fields = [
    "case",
    "row",
    "local",
    "offset",
    "utc",
    "occurrence",
    "candidates",
]
for i in [72, 93]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Rule Evidence · 格局规则与判据

版本 `v1.5.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [字段说明](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/rule-evidence/FIELDS.md) · [源代码](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[下载 ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640`

### 为什么这张盘没有可用的起运时间？

FPX-049 按排盘时钟取月柱为戊戌，按实际时刻已过交节，月柱为己亥。两者不一致，程序暂不给出起运时间。

对照命盘的一侧，保留排盘时钟和实际时刻。

[inputs](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#inputs) · [打开对应工具](https://prcrecluse.github.io/fatepal/zh-cn/compare/) · [示例笔记本](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- 文件 · `fatepal-rule-evidence/inputs.parquet`
- 行数 336 · 数据划分 `test` · 配置名 `inputs`
- 定位字段 · `id + side`
- 列名 · `id`, `side`, `topic`, `changed_input`, `date`, `time`, `gender`, `longitude`, `latitude`, `offset`, `zone`, `fold`, `solar`, `midnight`, `instant`, `bazi_clock`, `ziwei_clock`, `ziwei_date`, `clock_delta_seconds`, `four_pillars`, `instant_pillars`, `term_differences`, `onset_status`, `onset_reason`, `onset_fallback`, `source_resource`, `input_pointer`, `case_url`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 97**

- `id` = `FPX-049`
- `side` = `a`
- `instant` = `2021-11-07T05:30:00.000Z`
- `four_pillars` = `辛丑 戊戌 己未 乙丑`
- `instant_pillars` = `辛丑 己亥 己未 乙丑`
- `onset_status` = `UNAVAILABLE`
- `onset_reason` = `PILLAR_TERM_BOUNDARY_MISMATCH`

**行号 98**

- `id` = `FPX-049`
- `side` = `b`
- `instant` = `2021-11-07T06:30:00.000Z`
- `four_pillars` = `辛丑 戊戌 己未 乙丑`
- `instant_pillars` = `辛丑 己亥 己未 乙丑`
- `onset_status` = `UNAVAILABLE`
- `onset_reason` = `PILLAR_TERM_BOUNDARY_MISMATCH`

**容易看错的地方** · 起运时间为空时，先读 onset_reason，确认程序为何没有给出结果。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("inputs.parquet").resolve(strict=True)
digest = "aa9331a0b837d7773029d90d643a0d1127d09f1064abef068deaad05a5b1618c"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 336
fields = [
    "id",
    "side",
    "instant",
    "four_pillars",
    "instant_pillars",
    "onset_status",
    "onset_reason",
]
for i in [96, 97]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 正官格有多少次无法判定？

八字正官格规则有 12 次符合、320 次不符合，另有 4 次无法判定。

一条格局规则在全部输入命盘上的判定统计。

[rules](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#rules) · [打开对应工具](https://prcrecluse.github.io/fatepal/zh-cn/patterns/) · [示例笔记本](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- 文件 · `fatepal-rule-evidence/rules.parquet`
- 行数 147 · 数据划分 `test` · 配置名 `rules`
- 定位字段 · `system + rule`
- 列名 · `system`, `rule`, `name`, `group`, `aliases`, `english`, `positive_sides`, `negative_sides`, `unresolved_sides`, `changed_pairs`, `observed_statuses`, `description`, `engine_source`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 1**

- `system` = `bazi`
- `rule` = `officer`
- `name` = `正官格`
- `positive_sides` = `12`
- `negative_sides` = `320`
- `unresolved_sides` = `4`

**容易看错的地方** · 测试用例经过挑选，这些次数不能用来估计人群中正官格的比例。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("rules.parquet").resolve(strict=True)
digest = "7689c1d5421e56f4f5d689fec5b084784c34ed73463a9f876b568ee6547628fe"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 147
fields = [
    "system",
    "rule",
    "name",
    "positive_sides",
    "negative_sides",
    "unresolved_sides",
]
for i in [0]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 改了换日规则，伤官格的判断也变了吗？

FPX-001 的 A 盘符合伤官格规则，B 盘不在适用条件内。

同一条规则在一对命盘其中一侧的判定。

[evaluations](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#evaluations) · [打开对应工具](https://prcrecluse.github.io/fatepal/zh-cn/patterns/) · [示例笔记本](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- 文件 · `fatepal-rule-evidence/evaluations.parquet`
- 行数 49,392 · 数据划分 `test` · 配置名 `evaluations`
- 定位字段 · `id + side + system + rule`
- 列名 · `id`, `side`, `system`, `rule`, `name`, `status`, `outcome`, `basis`, `field_count`, `status_changed`, `other_status`, `is_witness`, `topic`, `date`, `time`, `offset`, `solar`, `midnight`, `instant`, `timing_warning`, `instance_count`, `has_closest`, `fields`, `scope`, `root_document`, `root_sha256`, `replay`, `result_json`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 8**

- `id` = `FPX-001`
- `side` = `a`
- `system` = `bazi`
- `rule` = `hurting`
- `name` = `傷官格`
- `status` = `match`
- `other_status` = `outside`
- `status_changed` = `true`

**行号 155**

- `id` = `FPX-001`
- `side` = `b`
- `system` = `bazi`
- `rule` = `hurting`
- `name` = `傷官格`
- `status` = `outside`
- `other_status` = `match`
- `status_changed` = `true`

**容易看错的地方** · 同一次变化会出现在两边的记录里。按命盘对和规则统计时只算一次。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("evaluations.parquet").resolve(strict=True)
digest = "cabf42d37f626b44c61e96b2289784667e69baded66d8939e88adb13b8c4727f"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 49392
fields = [
    "id",
    "side",
    "system",
    "rule",
    "name",
    "status",
    "other_status",
    "status_changed",
]
for i in [7, 154]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Chart Studies · 四柱反查、借星与宫制

版本 `reports-v1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [字段说明](https://github.com/PRCrecluse/fatepal/blob/reports-v1.0.0/huggingface/studies/FIELDS.md) · [源代码](https://github.com/PRCrecluse/fatepal/tree/reports-v1.0.0/huggingface)

[下载 ZIP](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/SHA256SUMS)

SHA-256 · `fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b`

### 21 分钟的时间窗，为什么两次反查合计命中 41 次？

FPW-004.1 和 FPW-004.2 分别命中 20 和 21 个钟面分钟，合计对应 42 个 UTC 时刻。

指定目标四柱和时间范围的一次反查。

[pillar_reverse](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#pillar_reverse) · [打开对应工具](https://prcrecluse.github.io/fatepal/zh-cn/reverse-bazi/) · [示例笔记本](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- 文件 · `fatepal-chart-studies/pillar_reverse.parquet`
- 行数 73 · 数据划分 `test` · 配置名 `pillar_reverse`
- 定位字段 · `id`
- 列名 · `id`, `source`, `window_id`, `query_json`, `status`, `error_code`, `cli_exit`, `target`, `solar`, `midnight`, `wall_minutes`, `gap_minutes`, `fold_minutes`, `instants`, `checked`, `unsupported`, `matching_minutes`, `matching_instants`, `probe_status`, `probe_candidates`, `segments`, `anomalies`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 16**

- `id` = `FPW-004.1`
- `target` = `辛丑 戊戌 己未 甲子`
- `wall_minutes` = `21`
- `instants` = `42`
- `matching_minutes` = `20`
- `matching_instants` = `20`

**行号 17**

- `id` = `FPW-004.2`
- `target` = `辛丑 戊戌 己未 乙丑`
- `wall_minutes` = `21`
- `instants` = `42`
- `matching_minutes` = `21`
- `matching_instants` = `22`

**容易看错的地方** · 同一钟面分钟在回拨前后可能分别命中不同目标。两个计数相加得不到去重后的分钟数。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("pillar_reverse.parquet").resolve(strict=True)
digest = "bc1046e44fb243e7b9679b88b6fba19206b9e3d5e23b0e2f37c45c83afca8ddd"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 73
fields = [
    "id",
    "target",
    "wall_minutes",
    "instants",
    "matching_minutes",
    "matching_instants",
]
for i in [15, 16]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 夫妻宫没有主星，本宫还能有四化吗？

FPX-002-B 和 FPX-020-B 的夫妻宫都借对宫主星。只有后者在本宫另有四化记录。

一个宫位及解读时所借星曜的来源。

[ziwei_borrowing](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#ziwei_borrowing) · [打开对应工具](https://prcrecluse.github.io/fatepal/zh-cn/palaces/) · [示例笔记本](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- 文件 · `fatepal-chart-studies/ziwei_borrowing.parquet`
- 行数 1,500 · 数据划分 `test` · 配置名 `ziwei_borrowing`
- 定位字段 · `chart_id + palace_index`
- 列名 · `chart_id`, `aliases`, `chart_sha256`, `palace_index`, `palace`, `native_name`, `stem`, `branch`, `is_life`, `is_body`, `empty`, `trines`, `opposite`, `major_stars`, `minor_stars`, `auxiliary_stars`, `local_change_refs`, `chapter`, `chapter_id`, `rule`, `mode`, `source_index`, `source_pointer`, `source_names`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 47**

- `chart_id` = `FPX-002-B`
- `palace_index` = `10`
- `palace` = `Partnership`
- `native_name` = `夫妻`
- `empty` = `true`
- `source_index` = `4`
- `source_names` = `["天同","太陰"]`
- `local_change_refs` = `[]`

**行号 472**

- `chart_id` = `FPX-020-B`
- `palace_index` = `3`
- `palace` = `Partnership`
- `native_name` = `夫妻`
- `empty` = `true`
- `source_index` = `9`
- `source_names` = `["廉貞","貪狼"]`
- `local_change_refs` = `["/palaces/3/minorStars/0/transformation"]`

**容易看错的地方** · 分清本宫四化和借入主星的来源，不能把对宫的星曜改记为本宫原有。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("ziwei_borrowing.parquet").resolve(strict=True)
digest = "4cd41e85b9869e7ef93d3b12046757aa7d7d6fc27ffb0cd1f7762018903bd02c"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1500
fields = [
    "chart_id",
    "palace_index",
    "palace",
    "native_name",
    "empty",
    "source_index",
    "source_names",
    "local_change_refs",
]
for i in [46, 471]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 为什么土星在整宫制落第 7 宫，在等宫制却落第 6 宫？

FPX-051-A 的土星按整宫制落第 7 宫，按等宫制则在第 7 宫宫头之前，仍属第 6 宫。

同一张盘中一个天体在两种宫制下的落宫记录。

[house_placements](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#house_placements) · [打开对应工具](https://prcrecluse.github.io/fatepal/zh-cn/houses/) · [示例笔记本](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- 文件 · `fatepal-chart-studies/house_placements.parquet`
- 行数 2,880 · 数据划分 `test` · 配置名 `house_placements`
- 定位字段 · `chart_id + body`
- 列名 · `chart_id`, `aliases`, `utc`, `latitude`, `longitude`, `body`, `body_index`, `changed`, `asc_deg`, `body_deg`, `whole_house`, `equal_house`, `whole_margin_deg`, `equal_margin_deg`, `reference_asc_deg`, `reference_body_deg`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 527**

- `chart_id` = `FPX-051-A`
- `body` = `Saturn`
- `asc_deg` = `150.51489059931964`
- `body_deg` = `330.51340970589524`
- `whole_house` = `7`
- `equal_house` = `6`

**容易看错的地方** · 判断是否跨过宫头时，要用未取整的黄经。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("house_placements.parquet").resolve(strict=True)
digest = "a4b5769ffb96b3f0afcf6a8ad3ab46f85729998de67feca11e35c3f906ad5d91"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 2880
fields = [
    "chart_id",
    "body",
    "asc_deg",
    "body_deg",
    "whole_house",
    "equal_house",
]
for i in [526]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Timing · 起运、流月与行运

版本 `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [字段说明](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/huggingface/timing/FIELDS.md) · [源代码](https://github.com/PRCrecluse/fatepal/tree/timing-data-v1.0.0/huggingface)

[下载 ZIP](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/SHA256SUMS)

SHA-256 · `f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684`

时间数据集统一以 2025 年 8 月 9 日 12:00（UTC+08:00）为参照。只有逐秒表会改变出生时间的秒数。

### 只看年份会选错大运吗？

FPX-103-A 按年份查表已是第 2 步大运。按交运时刻核对，参照日仍在第 1 步大运。

一个出生时刻在统一参照日的行运记录。

[endpoints](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#endpoints) · [打开对应工具](https://prcrecluse.github.io/fatepal/zh-cn/luck-cycle/) · [示例笔记本](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- 文件 · `fatepal-timing/endpoints.parquet`
- 行数 336 · 数据划分 `test` · 配置名 `endpoints`
- 定位字段 · `endpoint_id`
- 列名 · `endpoint_id`, `pair_id`, `side`, `topic`, `birth_date`, `birth_time`, `offset_min`, `zone`, `gender`, `longitude`, `latitude`, `solar`, `midnight`, `birth_utc`, `fold_occurrence`, `candidate_offsets_min`, `pillar_clock`, `pillars`, `seconds_calculated`, `distinct_onsets`, `runs`, `cycle_status`, `cycle_reason`, `first_onset`, `cycle_table`, `annual_pair`, `cycle_phase`, `cycle_index`, `active_cycle`, `year_cycle_index`, `year_label_matches`, `cycle_basis`, `branch_ids`, `ziwei_clock`, `placement_date`, `lunar_year`, `lunar_month`, `lunar_day`, `leap`, `hour_index`, `nominal_age`, `ziwei`, `natal`, `in_orb_count`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**[行号 205](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-103-A/cycle)**

- `endpoint_id` = `FPX-103-A`
- `first_onset` = `2015-09-05 16:22:00`
- `cycle_phase` = `ACTIVE`
- `year_cycle_index` = `2`
- `cycle_index` = `1`
- `active_cycle` = `甲申`

**容易看错的地方** · 起始年份没有说明具体交运的月、日和时刻。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("endpoints.parquet").resolve(strict=True)
digest = "efda68c553ce91f5dd04630c42b915bb10d03c76a84acabbc3f3f44a06192624"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 336
fields = [
    "endpoint_id",
    "first_onset",
    "cycle_phase",
    "year_cycle_index",
    "cycle_index",
    "active_cycle",
]
for i in [204]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 出生只晚一秒，起运时间怎么提前了将近一小时？

FPX-002-A 从第 10 秒改到第 11 秒，换算的起运时刻从 20:08:10 提前到同一天的 19:08:11。

出生分钟内某一秒的试算结果。

[birth_seconds](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#birth_seconds) · [打开对应工具](https://prcrecluse.github.io/fatepal/zh-cn/birth-seconds/) · [示例笔记本](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- 文件 · `fatepal-timing/birth_seconds.parquet`
- 行数 20,160 · 数据划分 `test` · 配置名 `birth_seconds`
- 定位字段 · `endpoint_id + second`
- 列名 · `endpoint_id`, `pair_id`, `side`, `second`, `run_index`, `local`, `utc`, `pillar_clock`, `pillars`, `status`, `reason`, `jie`, `jie_utc`, `interval_seconds`, `remainder_seconds`, `forward`, `years`, `months`, `days`, `hours`, `onset`, `first_cycle`, `engine_start_age`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**[行号 131](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-002-A/seconds/10)**

- `endpoint_id` = `FPX-002-A`
- `second` = `10`
- `interval_seconds` = `401670`
- `remainder_seconds` = `0`
- `onset` = `2001-09-15 20:08:10`

**[行号 132](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-002-A/seconds/11)**

- `endpoint_id` = `FPX-002-A`
- `second` = `11`
- `interval_seconds` = `401669`
- `remainder_seconds` = `29`
- `onset` = `2001-09-15 19:08:11`

**容易看错的地方** · 这套换算法会舍去不足 30 秒的余数。出生时钟本身也往后走了一秒。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("birth_seconds.parquet").resolve(strict=True)
digest = "949dc0d0489c5b0fbe1616c156cc2db89cba6170491e291ab225a4702e6ce3b1"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 20160
fields = [
    "endpoint_id",
    "second",
    "interval_seconds",
    "remainder_seconds",
    "onset",
]
for i in [130, 131]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 同一颗星在本命盘和流月盘的四化相同吗？

FPX-002-A 的武曲在本命盘化权，在流月盘化科。

紫微斗数某一时间层的一条四化记录。

[ziwei_layers](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#ziwei_layers) · [打开对应工具](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-timing/) · [示例笔记本](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- 文件 · `fatepal-timing/ziwei_layers.parquet`
- 行数 6,720 · 数据划分 `test` · 配置名 `ziwei_layers`
- 定位字段 · `endpoint_id + layer + mark`
- 列名 · `endpoint_id`, `pair_id`, `side`, `target_date`, `nominal_age`, `layer`, `state`, `layer_pair`, `seat_index`, `seat_name`, `seat_branch`, `seat_ref`, `proof_json`, `mark`, `star`, `star_key`, `star_index`, `natal_palace`, `layer_palace`, `natal_mark`, `star_ref`, `natal_mark_ref`, `rule_ref`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**[行号 42](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-002-A/ziwei/natal/quan)**

- `endpoint_id` = `FPX-002-A`
- `layer` = `natal`
- `mark` = `權`
- `target_date` = `2025-08-09`
- `star` = `武曲`
- `natal_palace` = `命宮`
- `layer_palace` = `命宮`

**[行号 59](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-002-A/ziwei/monthly/ke)**

- `endpoint_id` = `FPX-002-A`
- `layer` = `monthly`
- `mark` = `科`
- `target_date` = `2025-08-09`
- `star` = `武曲`
- `natal_palace` = `命宮`
- `layer_palace` = `田宅`

**容易看错的地方** · 比较宫位时，同时记下星名和所在的时间层。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("ziwei_layers.parquet").resolve(strict=True)
digest = "a85795aebdea695a8a7227d31d74f4d059a582fc2cc20266e1a5a0ce09e56180"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 6720
fields = [
    "endpoint_id",
    "layer",
    "mark",
    "target_date",
    "star",
    "natal_palace",
    "layer_palace",
]
for i in [41, 58]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 行运金星与本命土星的偏差在 6° 以内吗？

FPX-082-B 的偏差略小于 6°，FPX-034-A 略大于 6°。两者保留三位小数后都显示为 6.000°。

一颗行运星与一个固定本命点的相位记录。

[transit_aspects](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#transit_aspects) · [打开对应工具](https://prcrecluse.github.io/fatepal/zh-cn/transit-aspects/) · [示例笔记本](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- 文件 · `fatepal-timing/transit_aspects.parquet`
- 行数 40,320 · 数据划分 `test` · 配置名 `transit_aspects`
- 定位字段 · `endpoint_id + transit + natal`
- 列名 · `endpoint_id`, `pair_id`, `side`, `row_index`, `target_utc`, `transit`, `natal`, `aspect`, `angle_deg`, `transit_deg`, `natal_deg`, `separation_deg`, `signed_error_deg`, `deviation_deg`, `margin_deg`, `in_orb`, `nearest_tie`, `motion`, `speed_deg_day`, `orb_rate_deg_day`, `trend`, `phase`, `refs`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**[行号 19,590](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-082-B/transit/Venus/Saturn)**

- `endpoint_id` = `FPX-082-B`
- `transit` = `Venus`
- `natal` = `Saturn`
- `aspect` = `sextile`
- `deviation_deg` = `5.999993658385904`
- `in_orb` = `true`
- `phase` = `applying`

**[行号 7,944](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-034-A/transit/Venus/Saturn)**

- `endpoint_id` = `FPX-034-A`
- `transit` = `Venus`
- `natal` = `Saturn`
- `aspect` = `sextile`
- `deviation_deg` = `6.000308333624105`
- `in_orb` = `false`
- `phase` = `null`

**容易看错的地方** · 先用完整数值判断偏差是否小于或等于上限，再按显示精度取舍。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("transit_aspects.parquet").resolve(strict=True)
digest = "439fd5df15c9fc5b3d3b2734be22b47616302f8634f5e7ac4a25e4ff74b8a748"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 40320
fields = [
    "endpoint_id",
    "transit",
    "natal",
    "aspect",
    "deviation_deg",
    "in_orb",
    "phase",
]
for i in [19589, 7943]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Pillar Index · 四柱逐分索引

版本 `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [字段说明](https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/FIELDS.md) · [源代码](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0/huggingface)

[下载 ZIP](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/SHA256SUMS)

SHA-256 · `2491052e252f5969feaa967e8392eb84410fab93c05b075841f6093d49490467`

### 两种计时各查到 123 分钟，有多少分钟重合？

反查甲辰 丁卯 戊戌 庚申，按钟表时间和真太阳时各找到 123 分钟。其中有 112 分钟重合，合并去重后共有 134 分钟。

四种设置下的四柱都各自保持不变的一段连续时间。

[intervals](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#intervals) · [打开对应工具](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/#qingming) · [示例笔记本](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/FatePal-Clock-Overlap.ipynb)

- 文件 · `fatepal-pillar-index/intervals.parquet`
- 行数 1,866,256 · 数据划分 `test` · 配置名 `intervals`
- 定位字段 · `start`
- 列名 · `start`, `stop`, `minutes`, `solar_23`, `solar_00`, `civil_23`, `civil_00`

#### 对比两种计时

1900–2099 年 · 东经 120° · UTC+08:00 · 23 点换日 · 不计夏令时

图中都用钟表时间，起止两分钟都计入。

| 对比两种计时 | 2024-04-04 | 2084-03-20 | 分钟 |
| --- | --- | --- | ---: |
| 钟表时间 | 15:00–15:02 | 15:00–16:59 | 123 |
| 真太阳时 | 15:03–15:05 | 15:08–17:07 | 123 |
| 两种都符合 | — | 15:08–16:59 | 112 |
| 至少一种符合 | 15:00–15:05 | 15:00–17:07 | 134 |
| 只符合一种 | 15:00–15:05 | 15:00–15:07 · 17:00–17:07 | 22 |

2024 年 4 月 4 日，两段各 3 分钟，首尾相接但没有重合。2084 年 3 月 20 日，两种计时从 15:08 到 16:59 都符合，共 112 分钟。

[对比两种计时 · JSON](https://prcrecluse.github.io/fatepal/datasets/overlap.json)

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 1,159,606**

- `start` = `2024-04-04T15:00`
- `stop` = `2024-04-04T15:03`
- `minutes` = `3`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 己未`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 己未`

**行号 1,159,607**

- `start` = `2024-04-04T15:03`
- `stop` = `2024-04-04T15:06`
- `minutes` = `3`
- `civil_23` = `甲辰 戊辰 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 戊辰 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**行号 1,719,053**

- `start` = `2084-03-20T15:00`
- `stop` = `2084-03-20T15:08`
- `minutes` = `8`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 己未`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 己未`

**行号 1,719,054**

- `start` = `2084-03-20T15:08`
- `stop` = `2084-03-20T17:00`
- `minutes` = `112`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**行号 1,719,055**

- `start` = `2084-03-20T17:00`
- `stop` = `2084-03-20T17:08`
- `minutes` = `8`
- `civil_23` = `甲辰 丁卯 戊戌 辛酉`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 丁卯 戊戌 辛酉`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**容易看错的地方** · 原表含起点 start，不含终点 stop。2084 年 3 月 20 日 17:00，按钟表时间排出的时柱已变，按真太阳时仍能匹配到 17:07。

[两种计时都查到 14 分钟，为什么一分钟也没重合？](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/#apart) · [校验方法与数据](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/README.md)

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("intervals.parquet").resolve(strict=True)
digest = "2355fde83d117c7036f718edc829cb9b79eb5b4fd15719c90bb5595c017f48e2"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1866256
fields = [
    "start",
    "stop",
    "minutes",
    "civil_23",
    "solar_23",
    "civil_00",
    "solar_00",
]
for i in [1159605, 1159606, 1719052, 1719053, 1719054]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)

import pyarrow.compute as pc

table = ds.with_format("arrow")[:]
target = "甲辰 丁卯 戊戌 庚申"
civil = pc.equal(table["civil_23"], target)
solar = pc.equal(table["solar_23"], target)
either = pc.or_(civil, solar)
both = pc.and_(civil, solar)
assert pc.indices_nonzero(either).to_pylist() == [
    1159605, 1159606, 1719052, 1719053, 1719054
]
def minutes(mask):
    return pc.sum(pc.filter(table["minutes"], mask)).as_py()

counts = [
    minutes(civil), minutes(solar), minutes(both),
    minutes(either), minutes(pc.xor(civil, solar))
]
assert counts == [123, 123, 112, 134, 22]
print(counts)
```

## FatePal MCP Clock Settings for BaZi and Zi Wei · 排盘计时设置

版本 `1.1.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [字段说明](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/CLOCKS.md) · [源代码](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[下载 ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

先解压完整数据包。各数据集的文件夹里都有说明、许可信息和文件校验值。

### 八字和紫微用的是同一秒吗？

FPX-001-A 采用 solar_23 时，八字用 23:42:36，紫微用 23:42:37，都在子时。换日时间改为午夜，八字日柱也会变。

一组固定输入在四种计时设置之一的排盘结果。

[clock_settings](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#clock_settings) · [打开对应工具](https://prcrecluse.github.io/fatepal-devkit/zh-cn/#FPX-001-A)

- 文件 · `fatepal-mcp-clock-settings/settings.parquet`
- 行数 1,236 · 数据划分 `test` · 配置名 `settings`
- 定位字段 · `input_id + profile`
- 列名 · `input_id`, `example`, `profile`, `date`, `time`, `offset`, `longitude`, `latitude`, `gender`, `utc`, `bazi_clock`, `ziwei_clock`, `ziwei_date`, `pillars`, `life`, `body`, `onset_status`, `ziwei_sha256`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 1**

- `input_id` = `da9caf5ac504`
- `profile` = `civil_00`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:55:00`
- `ziwei_clock` = `2024-02-29T23:55:00`
- `pillars` = `甲辰 丙寅 癸亥 甲子`
- `life` = `寅`
- `body` = `寅`

**行号 2**

- `input_id` = `da9caf5ac504`
- `profile` = `civil_23`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:55:00`
- `ziwei_clock` = `2024-02-29T23:55:00`
- `pillars` = `甲辰 丙寅 甲子 甲子`
- `life` = `寅`
- `body` = `寅`

**行号 3**

- `input_id` = `da9caf5ac504`
- `profile` = `solar_00`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:42:36`
- `ziwei_clock` = `2024-02-29T23:42:37`
- `pillars` = `甲辰 丙寅 癸亥 甲子`
- `life` = `寅`
- `body` = `寅`

**行号 4**

- `input_id` = `da9caf5ac504`
- `profile` = `solar_23`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:42:36`
- `ziwei_clock` = `2024-02-29T23:42:37`
- `pillars` = `甲辰 丙寅 甲子 甲子`
- `life` = `寅`
- `body` = `寅`

**容易看错的地方** · 按时辰归类前先核对完整时间。同一时支可能掩盖秒数差异。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("settings.parquet").resolve(strict=True)
digest = "d23f8fe9595b74c810854cf134e432a93c27b8a5e1c268bf8c11794d958eb0b8"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1236
fields = [
    "input_id",
    "profile",
    "example",
    "bazi_clock",
    "ziwei_clock",
    "pillars",
    "life",
    "body",
]
for i in [0, 1, 2, 3]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 怎样查出对照样例某一侧的计时设置？

FPX-001-A 和 FPX-001-B 的输入编号相同，A 用 civil_00，B 用 civil_23。关联设置表时，input_id 和 profile 两列都要对应。

从样例编号到输入编号和计时设置的对应关系。

[clock_references](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#clock_references) · [打开对应工具](https://prcrecluse.github.io/fatepal-devkit/zh-cn/#FPX-001-A)

- 文件 · `fatepal-mcp-clock-settings/references.parquet`
- 行数 371 · 数据划分 `test` · 配置名 `references`
- 定位字段 · `case`
- 列名 · `case`, `input_id`, `profile`, `zone`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 1**

- `case` = `FPX-001-A`
- `input_id` = `da9caf5ac504`
- `profile` = `civil_00`
- `zone` = `null`

**行号 2**

- `case` = `FPX-001-B`
- `input_id` = `da9caf5ac504`
- `profile` = `civil_23`
- `zone` = `null`

**容易看错的地方** · zone 为空不代表采用 UTC。请查设置表里的数字时差。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("references.parquet").resolve(strict=True)
digest = "fcd15f1b7a9b0ffbbe56650b8da0f867be9eba52bcae0ec0bb7fa45b19e2d8a2"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 371
fields = [
    "case",
    "input_id",
    "profile",
    "zone",
]
for i in [0, 1]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Repeated Birth Times for BaZi, Zi Wei and Western Astrology · 夏令时回拨

版本 `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [字段说明](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/REPEATED.md) · [源代码](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[下载 ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

先解压完整数据包。各数据集的文件夹里都有说明、许可信息和文件校验值。

### 回拨后，同一个钟点会让三张盘都变吗？

FPX-049 的两次 01:00 按钟表时间排盘，四柱、命宫和身宫都一样，上升星座却变了。英文和中文解读各有 13 章不同。

同一种设置下，比较同一分钟的两次读数。

[repeat_comparisons](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#repeat_comparisons) · [打开对应工具](https://prcrecluse.github.io/fatepal/zh-cn/repeated-time/#repeat=FPX-049-0100-civil_00)

- 文件 · `fatepal-repeated-birth-times/comparisons.parquet`
- 行数 2,640 · 数据划分 `test` · 配置名 `comparisons`
- 定位字段 · `id + time + profile`
- 列名 · `id`, `time`, `profile`, `sample`, `pillars`, `life`, `body`, `rising`, `placement`, `angle`, `meridian`, `en_text`, `en_cited`, `en_evidence_only`, `en_chapters`, `zh_text`, `zh_cited`, `zh_evidence_only`, `zh_chapters`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `pillars` = `false`
- `life` = `false`
- `body` = `false`
- `rising` = `true`
- `zh_text` = `13`
- `en_text` = `13`

**行号 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `solar_00`
- `pillars` = `true`
- `life` = `true`
- `body` = `true`
- `rising` = `true`
- `zh_text` = `39`
- `en_text` = `37`

**容易看错的地方** · 差异列里的 false 表示两侧相同。统计解读变化时，须区分语言。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("comparisons.parquet").resolve(strict=True)
digest = "54bb6683d7a0605f989ef3baec4283191157718627a8a9ffa54cefe4b42a7f05"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 2640
fields = [
    "id",
    "time",
    "profile",
    "pillars",
    "life",
    "body",
    "rising",
    "zh_text",
    "en_text",
]
for i in [0, 1]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 时钟回拨时，哪些分钟会出现两次？

纽约在 2021 年 11 月 7 日重复了 01:00 至 01:59。奥克兰在 2024 年 4 月 7 日重复了 02:00 至 02:59。两段各有 60 个分钟刻度。

一个时区在指定日期的重复时段。

[repeat_windows](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#repeat_windows) · [打开对应工具](https://prcrecluse.github.io/fatepal/zh-cn/repeated-time/#repeat=FPX-049-0100-civil_00) · [FPX-072 · 02:53](https://prcrecluse.github.io/fatepal/zh-cn/repeated-time/#repeat=FPX-072-0253-solar_00)

- 文件 · `fatepal-repeated-birth-times/windows.parquet`
- 行数 24 · 数据划分 `test` · 配置名 `windows`
- 定位字段 · `id`
- 列名 · `id`, `zone`, `date`, `latitude`, `longitude`, `gender`, `sample`, `first`, `last`, `minutes`, `earlier_offset`, `later_offset`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 1**

- `id` = `FPX-049`
- `zone` = `America/New_York`
- `date` = `2021-11-07`
- `first` = `01:00`
- `last` = `01:59`
- `minutes` = `60`
- `earlier_offset` = `-4`
- `later_offset` = `-5`

**行号 24**

- `id` = `FPX-072`
- `zone` = `Pacific/Auckland`
- `date` = `2024-04-07`
- `first` = `02:00`
- `last` = `02:59`
- `minutes` = `60`
- `earlier_offset` = `13`
- `later_offset` = `12`

**容易看错的地方** · 这里包含首尾两个分钟刻度。应使用当天当地的历史时差。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("windows.parquet").resolve(strict=True)
digest = "6ce67fb5ad6cd2d3975ca445c06c328defc5ad8d2df44a6e19898bd08f8ad8f9"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 24
fields = [
    "id",
    "zone",
    "date",
    "first",
    "last",
    "minutes",
    "earlier_offset",
    "later_offset",
]
for i in [0, 23]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 排盘用的是第一次还是第二次 01:00？

FPX-049 第一次 01:00 对应 05:00 UTC，上升狮子座。第二次对应 06:00 UTC，上升处女座。两次时柱都是乙丑。

同一钟点的一次读数、计时设置和排盘结果。

[repeat_readings](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#repeat_readings) · [打开对应工具](https://prcrecluse.github.io/fatepal/zh-cn/repeated-time/#repeat=FPX-049-0100-civil_00)

- 文件 · `fatepal-repeated-birth-times/readings.parquet`
- 行数 5,280 · 数据划分 `test` · 配置名 `readings`
- 定位字段 · `id + time + profile + side`
- 列名 · `id`, `time`, `profile`, `side`, `zone`, `date`, `offset`, `utc`, `bazi_clock`, `ziwei_clock`, `placement_date`, `pillars`, `life`, `body`, `ascendant`, `rising`, `midheaven`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `side` = `A`
- `offset` = `-4`
- `utc` = `2021-11-07T05:00:00Z`
- `rising` = `Leo`
- `pillars` = `辛丑 戊戌 己未 乙丑`

**行号 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `side` = `B`
- `offset` = `-5`
- `utc` = `2021-11-07T06:00:00Z`
- `rising` = `Virgo`
- `pillars` = `辛丑 戊戌 己未 乙丑`

**容易看错的地方** · 用 A、B 区分两次读数，并保留 UTC 时差。只看当地时间会找到两行。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("readings.parquet").resolve(strict=True)
digest = "0e1cd3dfe5f72475f271b6a03d5c45e2cf1d6ef643e2b34a5d51d1f652100467"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 5280
fields = [
    "id",
    "time",
    "profile",
    "side",
    "offset",
    "utc",
    "rising",
    "pillars",
]
for i in [0, 1]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 钟点相同，上升星座为什么不同？

FPX-049 的两次 01:00，上升点黄经约为 146.54° 和 158.35°，分处 150° 星座分界线的两边。

针对一次实际读数独立计算的参考值。

[repeat_reference](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#repeat_reference) · [打开对应工具](https://prcrecluse.github.io/fatepal/zh-cn/repeated-time/#repeat=FPX-049-0100-civil_00)

- 文件 · `fatepal-repeated-birth-times/reference.parquet`
- 行数 2,640 · 数据划分 `test` · 配置名 `reference`
- 定位字段 · `id + time + side`
- 列名 · `id`, `time`, `side`, `date`, `zone`, `offset`, `utc`, `solar_clock`, `sun_deg`, `asc_deg`, `mc_deg`, `rising`, `civil_pillars`, `solar_pillars`, `civil_date`, `solar_date`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `side` = `A`
- `utc` = `2021-11-07T05:00:00Z`
- `solar_clock` = `2021-11-07T00:20:18.497`
- `asc_deg` = `146.5379791`
- `rising` = `Leo`

**行号 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `side` = `B`
- `utc` = `2021-11-07T06:00:00Z`
- `solar_clock` = `2021-11-07T01:20:18.352`
- `asc_deg` = `158.3503945`
- `rising` = `Virgo`

**容易看错的地方** · 先核对两个 UTC 时刻，再看四舍五入后的角度。参考值与原盘分别计算。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("reference.parquet").resolve(strict=True)
digest = "ba78bea97854b3b94cadf69f8599db39f4478542060f5877f02d440727bec825"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 2640
fields = [
    "id",
    "time",
    "side",
    "utc",
    "solar_clock",
    "asc_deg",
    "rising",
]
for i in [0, 1]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Zi Wei Dou Shu Palaces and Star Placements · 紫微宫位与星曜

版本 `1.1.0` · [MIT](https://opensource.org/license/mit) · [字段说明](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/PALACES.md) · [源代码](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[下载 ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

先解压完整数据包。各数据集的文件夹里都有说明、许可信息和文件校验值。

### 知道安星月和时支，怎样查文昌的位置？

正月丑时文昌在酉，七月未时文昌在卯。两组的财帛宫都在酉。

144 种安星组合中的一个月份和时辰。

[placements](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#placements) · [打开对应工具](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-cn/#ZW-01-01) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-cn/#ZW-07-07)

- 文件 · `fatepal-ziwei-palaces/placements.parquet`
- 行数 144 · 数据划分 `test` · 配置名 `placements`
- 定位字段 · `id`
- 列名 · `id`, `month`, `hour`, `life`, `siblings`, `spouse`, `children`, `wealth`, `health`, `travel`, `friends`, `career`, `home`, `fortune`, `parents`, `body`, `zuofu`, `youbi`, `wenchang`, `wenqu`, `dikong`, `dijie`, `bodyIn`, `zuofuIn`, `youbiIn`, `wenchangIn`, `wenquIn`, `dikongIn`, `dijieIn`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 2**

- `id` = `ZW-01-01`
- `month` = `1`
- `hour` = `丑`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `wealth` = `酉`

**行号 80**

- `id` = `ZW-07-07`
- `month` = `7`
- `hour` = `未`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `卯`
- `wealth` = `酉`

**容易看错的地方** · 请按原盘的农历规则确定安星月。只看公历月份无法查表。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("placements.parquet").resolve(strict=True)
digest = "7625496e74de7d28b00a204f757407dd494a7718ced28af629c0b3e9dba65ca1"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 144
fields = [
    "id",
    "month",
    "hour",
    "life",
    "body",
    "wenchang",
    "wealth",
]
for i in [1, 79]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 只看命宫和身宫，能确定时辰吗？

命宫丑、身宫卯，能找到两种组合。把身宫改成辰，这套规则下就没有相符的组合。

按顺序给定的命宫与身宫地支。

[life_body](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#life_body) · [打开对应工具](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-cn/#pair) · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-cn/#ZW-01-01) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-cn/#ZW-07-07)

- 文件 · `fatepal-ziwei-palaces/life_body.parquet`
- 行数 144 · 数据划分 `test` · 配置名 `life_body`
- 定位字段 · `life + body`
- 列名 · `life`, `body`, `count`, `first`, `second`, `firstWenchang`, `secondWenchang`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 16**

- `life` = `丑`
- `body` = `卯`
- `count` = `2`
- `first` = `ZW-01-01`
- `second` = `ZW-07-07`
- `firstWenchang` = `酉`
- `secondWenchang` = `卯`

**行号 17**

- `life` = `丑`
- `body` = `辰`
- `count` = `0`
- `first` = `null`
- `second` = `null`
- `firstWenchang` = `null`
- `secondWenchang` = `null`

**容易看错的地方** · 数量为零表示线索互相冲突。候选栏为空仍是有意义的核对结果。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("life_body.parquet").resolve(strict=True)
digest = "fdb2e49fb1bbd6cf98b3b0741df87fa87dcb5ea51a44324ee9d472ce72e44311"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 144
fields = [
    "life",
    "body",
    "count",
    "first",
    "second",
    "firstWenchang",
    "secondWenchang",
]
for i in [15, 16]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 加上文昌位置，哪一组会留下？

命宫丑、身宫卯，文昌在酉时留下 ZW-01-01，在卯时留下 ZW-07-07。若文昌在未，两组都要排除。

命宫、身宫和文昌各自所在的地支。

[triplets](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#triplets) · [打开对应工具](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-cn/#resolved) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-cn/#ZW-07-07)

- 文件 · `fatepal-ziwei-palaces/triplets.parquet`
- 行数 1,728 · 数据划分 `test` · 配置名 `triplets`
- 定位字段 · `life + body + wenchang`
- 列名 · `life`, `body`, `wenchang`, `status`, `id`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 190**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `status` = `unique`
- `id` = `ZW-01-01`

**行号 184**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `卯`
- `status` = `unique`
- `id` = `ZW-07-07`

**行号 188**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `未`
- `status` = `wenchang-conflict`
- `id` = `null`

**容易看错的地方** · 文昌是星曜。记录线索时要分清它所在的地支与宫名。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("triplets.parquet").resolve(strict=True)
digest = "dad19707b92e4fc224fd93081d24211add9b16448d0509feb2f63f10700743f3"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1728
fields = [
    "life",
    "body",
    "wenchang",
    "status",
    "id",
]
for i in [189, 183, 187]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 哪两个盘面字段能区分全部 144 种组合？

命宫与兄弟宫只有 12 种排列，每种留下 12 个候选。命宫与左辅有 144 种排列，每种只留一个。

两项可见线索，以及每种观测结果还对应几种组合。

[observation_pairs](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#observation_pairs) · [打开对应工具](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-cn/#pair)

- 文件 · `fatepal-ziwei-palaces/observation_pairs.parquet`
- 行数 325 · 数据划分 `test` · 配置名 `observation_pairs`
- 定位字段 · `a + b`
- 列名 · `a`, `b`, `patterns`, `remaining`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 1**

- `a` = `life`
- `b` = `siblings`
- `patterns` = `12`
- `remaining` = `12`

**行号 13**

- `a` = `life`
- `b` = `zuofu`
- `patterns` = `144`
- `remaining` = `1`

**容易看错的地方** · 排列数表示这套规则区分组合的能力，不能用来推算现实中的出现频率。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("observation_pairs.parquet").resolve(strict=True)
digest = "7dce08e0846f2bbd7632047fe37ab8be7c753af372f804245a2de7818381fb7b"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 325
fields = [
    "a",
    "b",
    "patterns",
    "remaining",
]
for i in [0, 12]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 什么情况下三条线索缺一不可？

取 body、bodyIn、youbiIn，任取两项会分别留下 2、3 或 4 种组合。三项合用只剩一种。

能区分全部组合、删去任一项就不够用的三项字段。

[minimal_triples](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#minimal_triples) · [打开对应工具](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-cn/#triple)

- 文件 · `fatepal-ziwei-palaces/minimal_triples.parquet`
- 行数 5 · 数据划分 `test` · 配置名 `minimal_triples`
- 定位字段 · `a + b + c`
- 列名 · `a`, `b`, `c`, `ab`, `ac`, `bc`, `abc`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 1**

- `a` = `body`
- `b` = `bodyIn`
- `c` = `youbiIn`
- `ab` = `2`
- `ac` = `3`
- `bc` = `4`
- `abc` = `1`

**容易看错的地方** · body 记身宫的地支，bodyIn 和 youbiIn 分别记身宫与右弼所落的宫名。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("minimal_triples.parquet").resolve(strict=True)
digest = "b6d0aa3f4ef471e9820c4c29aa663b343f46d041c6f14db230d44d8079ca5786"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 5
fields = [
    "a",
    "b",
    "c",
    "ab",
    "ac",
    "bc",
    "abc",
]
for i in [0]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 时支相同，安星月还能变化吗？

FPX-009 两侧都是子时。紫微排盘采用的日期从 2007 年 9 月 10 日变为 11 日，安星月从七月变为八月。

一条带日期的样例与对应的安星组合。

[palace_reference](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#palace_reference) · [打开对应工具](https://prcrecluse.github.io/fatepal-mcp/zh-cn/#FPX-009-A)

- 文件 · `fatepal-ziwei-palaces/reference.parquet`
- 行数 768 · 数据划分 `test` · 配置名 `reference`
- 定位字段 · `sample`
- 列名 · `sample`, `id`, `placementDate`, `hourIndex`, `rolledDate`, `lunarMonth`, `lunarDay`, `isLeap`, `leapRule`, `month`, `hour`, `life`, `body`, `wenchang`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 449**

- `sample` = `FPX-009-A`
- `id` = `ZW-07-00`
- `placementDate` = `2007-09-10`
- `month` = `7`
- `hour` = `子`
- `life` = `申`
- `body` = `申`
- `wenchang` = `戌`

**行号 450**

- `sample` = `FPX-009-B`
- `id` = `ZW-08-00`
- `placementDate` = `2007-09-11`
- `month` = `8`
- `hour` = `子`
- `life` = `酉`
- `body` = `酉`
- `wenchang` = `戌`

**容易看错的地方** · 转农历前先看换日时间。本例中钟表读数没有变化。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("reference.parquet").resolve(strict=True)
digest = "bda7163e93a067f6c8dd9b7e73ede7d3ded6e2fcf3edb0d89e081d19d7a1207c"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 768
fields = [
    "sample",
    "id",
    "placementDate",
    "month",
    "hour",
    "life",
    "body",
    "wenchang",
]
for i in [448, 449]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### 改变月份或时辰，哪一种会让文昌移位？

FPX-009 改变月份，命宫、身宫移位，文昌不动。FPX-025 改变时辰，三者都移位。

一对原始样例的两组安星编号与位置变化。

[palace_charts](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#palace_charts) · [打开对应工具](https://prcrecluse.github.io/fatepal-mcp/zh-cn/#FPX-009-A) · [FPX-025-A](https://prcrecluse.github.io/fatepal-mcp/zh-cn/#FPX-025-A)

- 文件 · `fatepal-ziwei-palaces/chart_pairs.parquet`
- 行数 168 · 数据划分 `test` · 配置名 `chart_pairs`
- 定位字段 · `case`
- 列名 · `case`, `a_ref`, `b_ref`, `a_id`, `b_id`, `change`, `life_changed`, `body_changed`, `wenchang_changed`

下表仅列出部分字段。行号对应压缩包内的 Parquet 文件，从 1 开始。

**行号 9**

- `case` = `FPX-009`
- `a_ref` = `449`
- `b_ref` = `450`
- `a_id` = `ZW-07-00`
- `b_id` = `ZW-08-00`
- `change` = `month`
- `life_changed` = `true`
- `body_changed` = `true`
- `wenchang_changed` = `false`

**行号 25**

- `case` = `FPX-025`
- `a_ref` = `481`
- `b_ref` = `482`
- `a_id` = `ZW-01-01`
- `b_id` = `ZW-01-00`
- `change` = `hour`
- `life_changed` = `true`
- `body_changed` = `true`
- `wenchang_changed` = `true`

**容易看错的地方** · a_ref 和 b_ref 从 1 开始，指向带日期的参考表。用 Python 读取要先减 1。

#### 复现示例

先安装 Python 的 datasets 包，解压 ZIP 后进入所选 Parquet 文件所在目录，再运行以下代码。读取本地文件时，行索引从 0 开始。

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("chart_pairs.parquet").resolve(strict=True)
digest = "c8687f728f10500dc71b8dbed4d7f4ffa3945d912174e3983ca98be3a20376c7"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 168
fields = [
    "case",
    "a_ref",
    "b_ref",
    "a_id",
    "b_id",
    "change",
    "life_changed",
    "body_changed",
    "wenchang_changed",
]
for i in [8, 24]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## 怎样关联多张表

格局依据表里的 side 用小写字母，关联起运等时间数据时须先转成大写。关联命盘研究表前请逐项展开 aliases。出生时间范围有独立的编号体系。

## 来源与使用方法

运行脚本前，请先用 SHA256SUMS 校验压缩包，并查看第三方材料的使用说明。

引用时请注明数据集名称、版本、配置名、记录编号和原始出处。涉及时点的计算，还需注明时区与排盘设置。

[NOTICE.md](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/NOTICE.md) · [命盘实验室](https://prcrecluse.github.io/fatepal/) · [源代码](https://github.com/PRCrecluse/fatepal)
