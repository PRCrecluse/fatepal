# 出生时间范围对照 · FatePal

出生时间只记得大概？逐分钟比较八字、紫微斗数和西洋占星，查看哪些字段和解读发生变化。

[比较这个时段](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/)

[逐分查看五条个人报告提示和依据](https://prcrecluse.github.io/fatepal/zh-cn/birth-time-report/)

[English](https://prcrecluse.github.io/fatepal/birth-time/index.md) · [简体](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/index.md) · [繁體](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/index.md)

## 只记得一个大概的出生时间，还能看出多少？

以东经 120°、北纬 30.25° 为例，按上海时区记录的 2024 年 2 月 29 日 22:45 至 23:15 跨过了子初。选择 23 点换日，12 个字段中有 6 个全程相同。改在午夜换日，就有 9 个相同。两次分别取了 31 个整分钟。

以下案例均为合成数据。页面默认加载 FPW-001，选中首次出现字段变化的分钟。也可以输入自己的时间范围，下载整个 HTML 文件即可离线使用。

### 为什么日柱变了，时柱却相同？

把 FPW-001 和 FPW-002 都调到 23:00。前者的日柱变为甲子，后者仍是癸亥。引擎在 23 点后都用次日天干推算时干，时柱同为甲子。紫微安星日期只在第一组进入次日。

[FPW-001](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-001)

### 为什么 21 分钟能排出 42 张盘？

2021 年 11 月 7 日，纽约的 01:20 至 01:40 出现了两次，先是 UTC−04:00，后是 UTC−05:00。FPW-003 按钟表时间排盘，有 11 个字段全程相同。FPW-004 改用真太阳时，只剩 7 个。两组月柱均为戊戌，按实际时刻查节气，立冬后已是己亥。

[FPW-004](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-004)

### 出生记录落在跳过的时段内怎么办？

2021 年 3 月 14 日纽约的 FPW-005 区间有 71 个钟表分钟，其中 60 个没有对应时刻，只能排出 11 张盘。FPW-006 整段都在跳时内。FPW-012 则遇到阿皮亚跳过一整天。这两组都保留空白。

[FPW-005](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-005)

### 16:28 就是立春的准确时刻吗？

上海时间 2024 年 2 月 4 日，16:27:00 的样本还没立春，16:28:00 已过立春。另用 DE421 星历复核，交界约在当地 16:27:07.59。逐分钟取样可以确定前后区间，不能精确到秒。

[FPW-010](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-010)

### 只比较起点和终点够吗？

FPW-014 从零点算到当天 23:59。两个端点的命宫都在寅，中间却走遍了十二地支。把 12 个字段和时钟变化一起计算，全天共分 36 段。

[FPW-014](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-014)

### 一秒钟会影响排盘吗？

FPW-016 的当地时间是 23:00，八字和紫微校正后分别是 22:59:59 和 23:00:00，跨过了日界和时辰。FPW-017 跨过午夜，两个时刻都在子时。阿皮亚的 FPW-015 在正午还会因日期变更线附近的经度处理不同，相差一整天。页面会同时列出两种取时。

[FPW-016](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-016)

## 17 个可复算示例

先数钟表上的分钟，再看实际能排几次盘。横线表示时刻不足，无法比较。点选编号可载入完整参数。

| 示例 | 选择时段 | 当地钟表 | 钟表分钟 | 可排盘时刻 | 个字段全程相同 |
| --- | --- | --- | --- | --- | --- |
| [FPW-001](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-001) | 子初换日 | 2024-02-29 · 22:45–23:15 | 31 | 31 | 6 / 12 |
| [FPW-002](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-002) | 午夜换日 | 2024-02-29 · 22:45–23:15 | 31 | 31 | 9 / 12 |
| [FPW-003](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-003) | 纽约回拨 · 钟表时间 | 2021-11-07 · 01:20–01:40 | 21 | 42 | 11 / 12 |
| [FPW-004](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-004) | 纽约回拨 · 真太阳时 | 2021-11-07 · 01:20–01:40 | 21 | 42 | 7 / 12 |
| [FPW-005](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-005) | 纽约跳时 | 2021-03-14 · 01:55–03:05 | 71 | 11 | 8 / 12 |
| [FPW-006](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-006) | 完全落在跳时内 | 2021-03-14 · 02:15–02:20 | 6 | 0 | — |
| [FPW-007](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-007) | 豪勋爵岛 · 回拨半小时 | 2024-04-07 · 01:15–02:15 | 61 | 91 | 12 / 12 |
| [FPW-008](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-008) | 豪勋爵岛 · 跳过半小时 | 2024-10-06 · 01:45–02:45 | 61 | 31 | 11 / 12 |
| [FPW-009](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-009) | 加德满都 · 真太阳时 | 2024-01-12 · 06:45–07:15 | 31 | 31 | 8 / 12 |
| [FPW-010](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-010) | 立春前后 | 2024-02-04 · 16:10–16:45 | 36 | 36 | 9 / 12 |
| [FPW-011](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-011) | 台北跨午夜 | 2024-02-29 · 23:45–00:15 | 31 | 31 | 8 / 12 |
| [FPW-012](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-012) | 阿皮亚跳过一天 | 2011-12-30 · 00:00–23:59 | 1440 | 0 | — |
| [FPW-013](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-013) | 尼泊尔时差调整 | 1986-01-01 · 00:00–00:29 | 30 | 15 | 12 / 12 |
| [FPW-014](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-014) | 只知道出生日期 | 2024-02-29 · 00:00–23:59 | 1440 | 1440 | 5 / 12 |
| [FPW-015](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-015) | 阿皮亚 · 太阳日选择 | 2011-12-31 · 11:59–12:01 | 3 | 3 | 12 / 12 |
| [FPW-016](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-016) | 一秒跨过子初 | 2024-02-29 · 22:59–23:01 | 3 | 3 | 6 / 12 |
| [FPW-017](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-017) | 一秒跨过午夜 | 2024-02-29 · 23:59–00:01 | 3 | 3 | 9 / 12 |

## 计算说明

输入当地日期、起止时间、时区和经纬度。地区时区使用设备内的历史时区规则，固定时差不随夏令时变化。每个整分钟取第 0 秒。起止相同只查这个钟表分钟，结束时间较早表示跨到次日。最多取 1,440 个钟表分钟。

将每个钟表分钟换算为 UTC，再逐一换回当地时间核对。保留全部匹配时刻并按 UTC 排序。回拨可能排出两张盘，跳时则没有对应时刻。精确到秒或超出 UTC−12 至 UTC+14 的历史时差会单列，不作四舍五入。各分钟不分配概率。

比较年、月、日、时四柱，紫微安星日期、命宫地支、身宫地支和命宫主星，以及上升、天顶、太阳和月亮所在星座。任一项发生变化、时差或重复次序变化、UTC 时间不连续时，另起一段。星座相同，黄经仍可能移动。

39 章解读分别记录文字和原文引用值首次变化的时间。147 条规则按判断状态计数。同一条规则可以一直符合，依据却不同。选中 83 条紫微规则中的任意一条即可回查原盘。需要额外经历的条件保留未判断状态。

17 组示例共 3,320 个钟表分钟，其中 1,551 个不存在，72 个重复出现。1,841 条观测对应 1,716 个不同的 UTC 时刻，部分时刻在多组出现。两套取时有 5 条跨日界差异。若改用统一的参考太阳钟做敏感性检查，分段由原先的 71 段变为 69 段。

按每章原文与引用值分别比较。简繁共用原始中文，显示时转换字形。英文导读单独比较其文字和引用字段。

只比较选定范围内的整分钟，每个样本取该分钟第 0 秒。结果依赖时区库和排盘口径，不推断真实出生时间，也不表示事件概率。仅供传统文化学习，命理解读没有经过验证的预测效力。

## 原始数据

- [JSON · summary.json](https://prcrecluse.github.io/fatepal/birth-time/summary.json)
- [CSV · observations.csv](https://prcrecluse.github.io/fatepal/birth-time/observations.csv)
- [JSONL · changes.jsonl](https://prcrecluse.github.io/fatepal/birth-time/changes.jsonl)
- [SHA-256 · SHA256SUMS](https://prcrecluse.github.io/fatepal/birth-time/SHA256SUMS)
- [Parquet · observations.parquet](https://prcrecluse.github.io/fatepal/birth-time/parquet/observations.parquet)
- [Parquet · windows.parquet](https://prcrecluse.github.io/fatepal/birth-time/parquet/windows.parquet)
- [Parquet · SHA-256](https://prcrecluse.github.io/fatepal/birth-time/parquet/SHA256SUMS)
- [Hugging Face Datasets · 复算方法与限制](https://github.com/PRCrecluse/fatepal/blob/main/huggingface/windows/README.md)
- [复算方法与限制](https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/README.md)
- [Skyfield · DE421](https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/reference/README.md)

## 参考与授权

FatePal 编写示例、计算界面和核验脚本。排盘解读与规则改编自 OpenFate。代码采用 MIT 许可，样本数据和改编解读采用 CC BY 4.0 许可。第三方组件沿用各自许可。

- [MCP · inspect_birth_minute](https://prcrecluse.github.io/fatepal/zh-cn/mcp/)
- [JSON · FPW-001–017 · SHA-256](https://prcrecluse.github.io/fatepal/birth-time/cases/index.json)
- [为什么子时的日柱不同，时柱却相同？](https://fatepal.ai/learn/calendar/zi-hour-rollover)
- [怎样从钟表时间换算平太阳时与真太阳时？](https://fatepal.ai/learn/calendar/mean-apparent-solar-time)
- [查看源码 · scan.mjs](https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/scan.mjs)
- [IANA · Time Zone Database](https://www.iana.org/time-zones)
- [Python · zoneinfo](https://docs.python.org/3/library/zoneinfo.html)
- [PEP 495 · Local time disambiguation](https://peps.python.org/pep-0495/)
- [IANA · Pacific/Apia & Australia/Lord_Howe](https://data.iana.org/time-zones/tzdb/australasia)
- [IANA · Asia/Kathmandu](https://data.iana.org/time-zones/tzdb/asia)
- [OpenFate · BaZi](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0)
- [OpenFate · Zi Wei Dou Shu](https://github.com/openfate-ai/ziwei-engine/releases/tag/corpus-v1.0.0)
- [OpenFate · Western astrology](https://github.com/openfate-ai/astrology-engine/releases/tag/corpus-v1.0.0)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [FatePal · NOTICE](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)
- [八字和紫微使用真太阳时](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/)
- [八字 · 时柱](https://prcrecluse.github.io/fatepal/zh-cn/pillars/)
- [三盘对照](https://prcrecluse.github.io/fatepal/)
- [GitHub · FatePal](https://github.com/PRCrecluse/fatepal)

FatePal · 数据版本 1.0.0
