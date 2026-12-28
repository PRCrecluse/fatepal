# 同一时刻，为何排出两个月柱？

[FatePal · 时钟与星历复核](https://prcrecluse.github.io/fatepal/zh-cn/verification/) · FatePal contributors · Chart Lab 1.1.0 · Chart Pairs 1.0.0 · 2026-12-28

纽约时钟回拨，当天的两个 01:30 都在立冬之后。直接拿当地时间查表，两次都得到戊戌月。把出生和交节时刻换算到同一时区，两次都是己亥月。

## 一个钟点，两个瞬间

2021-11-07 04:58:46 UTC · 立冬 · 太阳黄经 225°

2021-11-07 05:30:00 UTC · A · 纽约 01:30 · UTC−04:00

2021-11-07 06:30:00 UTC · B · 纽约 01:30 · UTC−05:00

交节时刻按参考星历取整到秒。两个 UTC 时刻来自 FPX-049。

## 报告按哪个月柱解读？

FatePal Chart Pairs 1.0.0 保留了原算法使用的排盘时间，八字报告按戊戌月解读。内置节气表以 UTC+08:00 表示交节时刻。直接拿当地的 01:30 查表，会落在 12:58:47 之前。把纽约的两个时刻换算到表的时区后，分别是 13:30 和 14:30，均已交节。

洛杉矶的 FPX-053 也有同样的差异。共 336 条输入，4 条的月柱不同，其余三柱均一致。这 4 条的秒级起运时间不可用，引擎保留旧算法的估算值。更换月柱口径时，需要一并重算关联解读。

用 Skyfield 和 JPL DE421 推算，太阳黄经约在 04:58:46 UTC 到达 225°，内置表为 04:58:47 UTC。本例的月柱差异来自两种时间口径，这 1 秒不足以改变判定。

[FPX-049](https://prcrecluse.github.io/fatepal/#case=FPX-049&lang=zh-CN) · [FPX-053](https://prcrecluse.github.io/fatepal/#case=FPX-053&lang=zh-CN)

## 两套计算相差多少？

| 项目 | 条数 | 中位数 | P95 | 最大值 |
| --- | --- | --- | --- | --- |
| 太阳 | 336 | 0.408″ | 0.675″ | 1.296″ |
| 月亮 | 336 | 0.463″ | 1.469″ | 2.729″ |
| 上升点 | 336 | 2.589″ | 8.050″ | 13.022″ |
| 天顶 | 336 | 2.677″ | 8.769″ | 10.177″ |
| 八字真太阳时 | 24 | 1.178 秒 | 2.675 秒 | 3.315 秒 |
| 紫微真太阳时 | 24 | 1.086 秒 | 1.898 秒 | 2.315 秒 |

表中是绝对差。1 度等于 3,600 角秒（″），最后两行是时间差，单位为秒。P95 采用线性插值计算第 95 百分位。每组的两条输入都计入，包含重复的瞬间。

336 条输入的 UTC 时刻、日柱、时柱、紫微安星日期和上升星座全部吻合。24 组重复钟点的两个时差都符合对应时区规则。24 条启用真太阳时的输入中，11 条的紫微取时比八字晚 1 秒，在这些样例中没有跨时辰。

复核只涉及合成样例中列出的字段和约定。全盘细节、所有日期和解读的预测效果都不在验证范围。样例专门选取临界情形，比例不能外推到真实人群。

## 逐条查看复核结果

下表为带符号的差值，等于发布值减参考值。横线表示未启用真太阳时。点击编号可查看原始对照。

[rows.csv](https://prcrecluse.github.io/fatepal/verification/rows.csv) · [rows.jsonl](https://prcrecluse.github.io/fatepal/verification/rows.jsonl) · [results.json](https://prcrecluse.github.io/fatepal/verification/results.json) · [SHA256SUMS](https://prcrecluse.github.io/fatepal/verification/SHA256SUMS)

月柱不同 · [FPX-049-A](https://prcrecluse.github.io/fatepal/zh-cn/verification/#FPX-049-A) · [FPX-049-B](https://prcrecluse.github.io/fatepal/zh-cn/verification/#FPX-049-B) · [FPX-053-A](https://prcrecluse.github.io/fatepal/zh-cn/verification/#FPX-053-A) · [FPX-053-B](https://prcrecluse.github.io/fatepal/zh-cn/verification/#FPX-053-B)

取时相差 1 秒 · [FPX-026-B](https://prcrecluse.github.io/fatepal/zh-cn/verification/#FPX-026-B) · [FPX-028-B](https://prcrecluse.github.io/fatepal/zh-cn/verification/#FPX-028-B) · [FPX-033-B](https://prcrecluse.github.io/fatepal/zh-cn/verification/#FPX-033-B) · [FPX-034-B](https://prcrecluse.github.io/fatepal/zh-cn/verification/#FPX-034-B) · [FPX-036-B](https://prcrecluse.github.io/fatepal/zh-cn/verification/#FPX-036-B) · [FPX-037-B](https://prcrecluse.github.io/fatepal/zh-cn/verification/#FPX-037-B) · [FPX-038-B](https://prcrecluse.github.io/fatepal/zh-cn/verification/#FPX-038-B) · [FPX-039-B](https://prcrecluse.github.io/fatepal/zh-cn/verification/#FPX-039-B) · [FPX-040-B](https://prcrecluse.github.io/fatepal/zh-cn/verification/#FPX-040-B) · [FPX-045-B](https://prcrecluse.github.io/fatepal/zh-cn/verification/#FPX-045-B) · [FPX-048-B](https://prcrecluse.github.io/fatepal/zh-cn/verification/#FPX-048-B)

## 复现检查

独立 Python 脚本还原 UTC 时刻，通过 tzdata 核对时区，并用 Skyfield 读取 DE421 星历。在当地坐标系中，计算黄道与东方地平、上中天子午圈的交点。日柱以 2024 年 8 月 28 日甲子日为基准。方法文档列出了时间和角度定义、来源及依赖版本。

在 v1.1.0 源码目录下，使用独立的 Python 3.12 虚拟环境

```sh
python3 -m pip install -r verification/requirements.txt
python3 verification/check.py
```

## 来源与引用

FatePal contributors · Chart Lab 1.1.0 · Chart Pairs 1.0.0. 引用时请标明软件版本、Chart Pairs 1.0.0、案例编号及 A 或 B，保留 OpenFate 署名并注明改动。

[复核方法](https://github.com/PRCrecluse/fatepal/blob/v1.1.0/verification/README.md) · [二十四节气](https://www.hko.gov.hk/en/gts/time/24solarterms.htm) · [干支表](https://www.hko.gov.hk/en/gts/time/stemsandbranches.htm) · [源代码](https://github.com/PRCrecluse/fatepal/blob/v1.1.0/verification/check.py) · [时区说明](https://fatepal.ai/learn/calendar/birth-time-zone-conversion) · [Skyfield · DE421](https://rhodesmill.org/skyfield/planets.html) · [OpenFate](https://github.com/PRCrecluse/fatepal/blob/v1.1.0/NOTICE.md) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

[168 组对照](https://prcrecluse.github.io/fatepal/zh-cn/data/) · [GitHub](https://github.com/PRCrecluse/fatepal)
