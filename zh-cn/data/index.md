# 八字、紫微与西占的 168 组对照数据

[FatePal Chart Pairs](https://prcrecluse.github.io/fatepal/zh-cn/data/) · 1.0.0 · 2026-12-28 · CC BY 4.0

用 168 组样例对照八字、紫微斗数和西洋占星。每组只改一个时间或地点参数，记录 18 个字段里哪些改变、哪些不变。可下载 JSONL 或 Parquet 复核。

[pairs.jsonl](https://prcrecluse.github.io/fatepal/pairs.jsonl) · [pairs.parquet](https://prcrecluse.github.io/fatepal/pairs.parquet)

[核对节气与 336 条输入](https://prcrecluse.github.io/fatepal/zh-cn/verification/)

## 每个字段有几组发生了变化？

| 实验 | 日柱 | 时柱 | 上升星座 | 天顶 |
| --- | ---: | ---: | ---: | ---: |
| 换日 | 24 | 0 | 0 | 0 |
| 真太阳时 | 0 | 14 | 0 | 0 |
| 时钟回拨 | 0 | 0 | 7 | 24 |
| 时辰边界 | 0 | 24 | 0 | 24 |
| 相差 15 分钟 | 0 | 0 | 5 | 24 |
| 纬度 | 0 | 0 | 12 | 0 |
| 经度 | 0 | 0 | 13 | 24 |

每行 24 组，数字是该项发生变化的组数。

每组 24 对，刻意选了多种临界情形。统计只描述本测试集中的软件行为。参考结果由同一批引擎生成，复现成功不能独立证明算法准确性、现实发生频率或预测能力。

## 晚上十一点以后，日柱算哪一天？

[FPX-001](https://prcrecluse.github.io/fatepal/zh-cn/data/#FPX-001) · 2024 年 2 月 29 日 23:55，东八区。原本到午夜才换日，日柱是癸亥。改为 23 点换日，日柱变成甲子，紫微安星日期也移到 3 月 1 日。这套算法排出的时柱始终是甲子。时刻和坐标都没变，上升点黄经同为 237.9188°。

[打开对照](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=zh-CN) · [计算方法](https://fatepal.ai/learn/calendar/zi-hour-rollover)

## 凌晨 1:04 为什么又回到子时？

[FPX-025](https://prcrecluse.github.io/fatepal/zh-cn/data/#FPX-025) · 地点在东经 115°，比东八区的标准经线偏西 5°，经度项先减 20 分钟。再计入当天的均时差，真太阳时为 00:31:26，时柱由癸丑变为壬子。原始钟表时间只校正一次。

[打开对照](https://prcrecluse.github.io/fatepal/#case=FPX-025&lang=zh-CN) · [计算方法](https://fatepal.ai/learn/calendar/mean-apparent-solar-time)

## 同一天怎么会有两个凌晨 1:30？

[FPX-049](https://prcrecluse.github.io/fatepal/zh-cn/data/#FPX-049) · 纽约在 2021 年 11 月 7 日回拨时钟，两个 01:30 对应 05:30 和 06:30 UTC。上升点黄经从 152.4349° 变为 164.2864°。豪勋爵岛的 FPX-065 却只相隔 30 分钟。未确认原始记录的时差前，请保留两个候选时刻。

[打开对照](https://prcrecluse.github.io/fatepal/#case=FPX-049&lang=zh-CN) · [计算方法](https://fatepal.ai/learn/calendar/birth-time-zone-conversion)

## 只差一分钟，时柱就会变吗？

[FPX-073](https://prcrecluse.github.io/fatepal/zh-cn/data/#FPX-073) · 闰日这组样例里，00:59 还是壬子时，01:00 已是癸丑时。两次排盘的日柱没变，变的是时辰。这个分组专门挑了 24 组跨过时辰边界的时刻。

[打开对照](https://prcrecluse.github.io/fatepal/#case=FPX-073&lang=zh-CN) · [计算方法](https://fatepal.ai/learn/bazi-basics/hour-pillar)

## 相差 15 分钟，上升星座一定会变吗？

[FPX-099](https://prcrecluse.github.io/fatepal/zh-cn/data/#FPX-099) · 2004 年 2 月 29 日，东经 120°、北纬 30.25°。时间从 02:22 移到 02:37，上升点从 268.8755° 移到 272.3361°，越过 270°，由射手进入摩羯。这 24 组里度数都变了，只有 5 组跨过星座分界。

[打开对照](https://prcrecluse.github.io/fatepal/#case=FPX-099&lang=zh-CN) · [计算方法](https://fatepal.ai/learn/ascendant-birth-time)

## 只改纬度，天顶会跟着移动吗？

[FPX-121](https://prcrecluse.github.io/fatepal/zh-cn/data/#FPX-121) · 固定时刻和经度，从北纬 10° 移到北纬 45°，当地地平线改变，上升点黄经从 250.0475° 变成 234.7556°。在这套地心计算中，两地的天顶黄经都是 161.0221°。

[打开对照](https://prcrecluse.github.io/fatepal/#case=FPX-121&lang=zh-CN) · [计算方法](https://fatepal.ai/learn/ascendant-birth-time)

## 经度差 15°，天顶黄经也差 15° 吗？

[FPX-145](https://prcrecluse.github.io/fatepal/zh-cn/data/#FPX-145) · 钟表时间、时差和纬度都固定，从东经 111° 到 126°，天顶黄经从 149.1038° 变为 165.0474°。地方恒星角和黄经的参考平面不同。太阳和月亮的地心黄经保持不变。

[打开对照](https://prcrecluse.github.io/fatepal/#case=FPX-145&lang=zh-CN) · [计算方法](https://fatepal.ai/learn/midheaven-longitude)

## 同一个出生时间，为什么两次只差半小时？

[FPX-065](https://prcrecluse.github.io/fatepal/zh-cn/data/#FPX-065) · 2021 年 4 月 4 日，豪勋爵岛的 01:45 先后对应 UTC+11:00 和 UTC+10:30。换成世界时，是前一天的 14:45 和 15:15。按钟表时间排盘，时柱都是辛丑。上升点黄经从 311.1389° 移到 317.4312°，仍在水瓶座。原始记录若没写时差，请同时保留这两种可能。

[打开对照](https://prcrecluse.github.io/fatepal/#case=FPX-065&lang=zh-CN) · [计算方法](https://fatepal.ai/learn/calendar/birth-time-zone-conversion)

[逐分钟核对回拨记录](https://prcrecluse.github.io/fatepal/zh-cn/repeated-time/#repeat=FPX-065-0145-civil_00)

## 来源与字段

a 和 b 保存两套完整输入。东经、北纬为正，offset 为相对 UTC 的时差小时数，向东为正。left 和 right 中的 instant 是 UTC 时刻，baziClock 和 ziweiClock 是排盘采用的当地时间，ziweiDate 是安星日期。黄经从白羊座 0° 起算，以十进制度数表示。changed 和 stable 把 18 个字段分为变化和不变两类，包括匹配的规则编号。

## Python 复现示例

把 JSONL 文件下载到当前目录。这段代码只依赖 Python 3 标准库。

```python
import json
from pathlib import Path

rows = [json.loads(s) for s in Path("pairs.jsonl").read_text(encoding="utf-8").splitlines()]
m = [r for r in rows if r["topic"] == "minutes"]
hits = [r["id"] for r in m if "ascendantSign" in r["changed"]]
assert len(m) == 24
assert hits == ["FPX-099", "FPX-101", "FPX-110", "FPX-113", "FPX-117"]
print(hits)
```

## 引用

FatePal contributors. FatePal Chart Pairs 1.0.0. 引用时请注明版本和记录编号。 FatePal 设计对照样例，整理 OpenFate 八字 2.2.0、紫微 0.3.0、西占 0.3.0 的计算结果。请保留署名并说明改动。

[来源与字段](https://github.com/PRCrecluse/fatepal/blob/v1.0.0/data/README.md) · [CITATION.cff](https://prcrecluse.github.io/fatepal/CITATION.cff) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [SHA256SUMS](https://prcrecluse.github.io/fatepal/SHA256SUMS) · [OpenFate · 署名](https://github.com/PRCrecluse/fatepal/blob/v1.0.0/NOTICE.md) · [JSON Schema](https://prcrecluse.github.io/fatepal/schema.json) · [147 条规则](https://prcrecluse.github.io/fatepal/rules.json) · [generate.mjs](https://github.com/PRCrecluse/fatepal/blob/v1.0.0/scripts/generate.mjs)

SHA-256 · pairs.jsonl · a53318b5febfc01f37f97406bf299eb55457762cf7c7b1a2d6975d7fececacb5

[四柱校验](https://prcrecluse.github.io/fatepal/zh-cn/data/four-pillars/) · [GitHub](https://github.com/PRCrecluse/fatepal)
