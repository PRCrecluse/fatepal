# 零点出生，日柱还在前一天？

有可能。以 FPW-017 为例，钟表刚到零点，真太阳时还停在前一天的 23:59:59。此时排盘器和只看四柱的校验器，用来推时柱的日干可能不同。

[打开记录 · FPW-017](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-017-1)

[English](https://prcrecluse.github.io/fatepal/late-zi/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/index.md)

## 把这三分钟放在一起看

示例采用 Asia/Shanghai 时区，东经 123.095° 是用于对照的合成坐标。经度与均时差合并校正后，取整到秒恰好慢一秒。表中相邻记录相隔一分钟。

| 当地钟表 | 排盘用时 | 日柱 | 时柱 | 按日干推算 |
| --- | --- | --- | --- | --- |
| [2024-02-29 23:59](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-017-0) | 2024-02-29 23:58:59 | 癸亥 | 甲子 | 壬子 |
| [2024-03-01 00:00](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-017-1) | 2024-02-29 23:59:59 | 癸亥 | 甲子 | 壬子 |
| [2024-03-01 00:01](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-017-2) | 2024-03-01 00:00:59 | 甲子 | 甲子 | 甲子 |

## 校验器为什么算出壬子？

画面上的日柱是癸亥。按癸日推算，子时从壬起，时柱为壬子。排盘器在这个晚子时已取次日天干甲，得到甲子。等到当地时间 00:01，校正后的日期也已改变，两种方法就都算出甲子。遇到提示，应先核对设置。

[校验这组四柱](https://fatepal.ai/developers/examples) · [了解子时换日](https://fatepal.ai/learn/calendar/zi-hour-rollover)

## 93 条提示，究竟有多少种情况？

17 个时间段共有 1,841 条观测，其中 93 条需要核对。四个时间段有重叠，按 UTC 瞬间去重剩 61 个。按四柱去重只剩一组，甲辰 丙寅 癸亥 甲子。这是合成样本的统计，不能用来估计人群比例。

## 用四柱反查来复核

对应的四次反查分别找回 16、15、60、2 条记录。行号从每段的 0 开始。只看四柱时出现提示，仍有可能查到与原设置相符的真实时刻。

| 时间段 | 行号范围 | 命中 | 反查编号 |
| --- | --- | --- | --- |
| [FPW-002](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-002-15) | 15–30 | 16 | [FPW-002.2](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#pillar_reverse) |
| [FPW-011](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-011-0) | 0–14 | 15 | [FPW-011.1](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#pillar_reverse) |
| [FPW-014](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-014-1380) | 1380–1439 | 60 | [FPW-014.13](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#pillar_reverse) |
| [FPW-017](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-017-0) | 0–1 | 2 | [FPW-017.1](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#pillar_reverse) |

## 只看钟表是不是 23 点，够不够？

不够。FPX-036-B 的当地记录是 23:04，校正后为 22:29:46，无需复核。FPW-017 的第 1 号记录正好相反，钟表为零点，校正后仍是前一天的 23 点多。判断要看排盘实际采用的时刻。

## 再看 168 组双盘对照

336 份盘中，35 份提示复核，分布在 31 组，涉及 24 组不同的四柱。把每份输入的分钟拆成 60 秒再算，20,160 行中有 2,100 行提示复核。这 35 份盘各计了 60 次，不能当作 2,100 个独立案例。

## 各时段对照

| 时间段 | 时区 | 当地时间范围 | 换日 | 观测 | 复核 |
| --- | --- | --- | --- | --- | --- |
| [FPW-001](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-001-0) | Asia/Shanghai | 2024-02-29 22:45–23:15 | 23:00 | 31 | 0 |
| [FPW-002](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-002-0) | Asia/Shanghai | 2024-02-29 22:45–23:15 | 00:00 | 31 | 16 |
| [FPW-003](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-003-0) | America/New_York | 2021-11-07 01:20–01:40 | 00:00 | 42 | 0 |
| [FPW-004](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-004-0) | America/New_York | 2021-11-07 01:20–01:40 | 00:00 | 42 | 0 |
| [FPW-005](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-005-0) | America/New_York | 2021-03-14 01:55–03:05 | 00:00 | 11 | 0 |
| [FPW-006](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-006-0) | America/New_York | 2021-03-14 02:15–02:20 | 00:00 | 0 | 0 |
| [FPW-007](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-007-0) | Australia/Lord_Howe | 2024-04-07 01:15–02:15 | 00:00 | 91 | 0 |
| [FPW-008](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-008-0) | Australia/Lord_Howe | 2024-10-06 01:45–02:45 | 00:00 | 31 | 0 |
| [FPW-009](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-009-0) | Asia/Kathmandu | 2024-01-12 06:45–07:15 | 00:00 | 31 | 0 |
| [FPW-010](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-010-0) | Asia/Shanghai | 2024-02-04 16:10–16:45 | 00:00 | 36 | 0 |
| [FPW-011](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-011-0) | Asia/Taipei | 2024-02-29 23:45–00:15 | 00:00 | 31 | 15 |
| [FPW-012](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-012-0) | Pacific/Apia | 2011-12-30 00:00–23:59 | 00:00 | 0 | 0 |
| [FPW-013](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-013-0) | Asia/Kathmandu | 1986-01-01 00:00–00:29 | 00:00 | 15 | 0 |
| [FPW-014](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-014-0) | Asia/Shanghai | 2024-02-29 00:00–23:59 | 00:00 | 1440 | 60 |
| [FPW-015](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-015-0) | Pacific/Apia | 2011-12-31 11:59–12:01 | 00:00 | 3 | 0 |
| [FPW-016](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-016-0) | Asia/Shanghai | 2024-02-29 22:59–23:01 | 23:00 | 3 | 0 |
| [FPW-017](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-017-1) | Asia/Shanghai | 2024-02-29 23:59–00:01 | 00:00 | 3 | 2 |

## 复算与引用

FatePal 贡献者，《晚子时核对实验》第一版。使用六套数据的八张固定测试表。四柱录入测试单独作为对照。引用时建议注明时间段编号、行号、UTC 瞬间、用时和换日设置。实验只核对程序计算约定，不预测个人经历。

- [实验与源码](https://github.com/PRCrecluse/fatepal/blob/main/experiments/late-zi/README.md)
- [逐分钟 CSV](https://prcrecluse.github.io/fatepal/late-zi/observations.csv)
- [统计 JSON](https://prcrecluse.github.io/fatepal/late-zi/summary.json)
- [四柱校验器](https://github.com/PRCrecluse/fatepal-bazi-check)
- [原始数据表](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#observations)
- [来源与署名](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)
- [九城示例](https://github.com/PRCrecluse/fatepal/blob/main/docs/places/city-pillars.md)

衍生数据署名 · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
