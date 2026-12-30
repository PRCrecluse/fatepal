# 这组四柱对应哪些时段？

输入八字反查相符的公历日期和时段。固定东经 120°、UTC+08:00，对比真太阳时与钟表时间、23 点与零点换日，逐分钟检查交节前后的四柱。

东经 120° · UTC+08:00 · 不计夏令时

[反查相符时段](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/)

[清明 · 3 分钟](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/#qingming) · [立春 · 1 分钟](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/#lichun) · [晚子时](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/#zi) · [六月 · 2 小时](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/#june) · [两段 14 分钟](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/#apart)

对照研究 · 2024-04-04

## 2024 年 4 月 4 日为什么只有三分钟符合？

**甲辰 丁卯 戊戌 庚申** · 真太阳时 · 23:00

- 2024-04-04 15:03 – 15:05 · 3 分钟
- 2084-03-20 15:08 – 17:07 · 120 分钟

均为钟表时间，起止两分钟都计入

这份历表中，清明交节时刻为 15:02:17。钟表到 15:03 时，真太阳时为 15:00:07，已进申时，月柱仍是丁卯。到 15:05，真太阳时为 15:02:07，离交节还差 10 秒。15:06 再查，月柱已换成戊辰。2084 年 3 月 20 日还会出现相同的四柱。

| 钟表时间 | 真太阳时 | 真太阳时月柱 | 真太阳时时柱 |
| --- | --- | --- | --- |
| 15:02 | 14:59:07 | 丁卯 | 己未 |
| 15:03 | 15:00:07 | 丁卯 | 庚申 |
| 15:04 | 15:01:07 | 丁卯 | 庚申 |
| 15:05 | 15:02:07 | 丁卯 | 庚申 |
| 15:06 | 15:03:07 | 戊辰 | 庚申 |

## 每天只取 12 个时刻，会漏掉哪些组合？

对照 OpenFate 公开样本，从 1900 年 1 月 1 日到 2026 年 11 月 22 日，固定东经 120°，按真太阳时 23 点换日。556,164 个代表时刻有 402,736 组不同四柱。检查这段时间的 66,739,680 个整分后，有 403,429 组。多出的 693 组中，692 组紧邻交节，1 组落在对照期末。这里只比较取样覆盖。

[OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0) · [新增 693 组时段](https://prcrecluse.github.io/fatepal/pillar-index/additional.csv)

## 两种计时都查到 14 分钟，为什么一分钟也没重合？

1921 年 11 月 8 日，辛酉 己亥 乙亥 己卯按真太阳时对应 06:30–06:43，按钟表时间对应 06:46–06:59。两段各有 14 分钟，中间隔了两分钟。

固定 23 点换日，在 1900–2099 年这份历表中，有 497,270 组四柱用两种计时查到的分钟数相同。逐分核对后，只有 6,533 组连具体时刻也完全相同。

[两段 14 分钟](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/#apart) · [校验方法与数据](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/README.md)

## 两种计时各查到 123 分钟，有多少分钟重合？

反查甲辰 丁卯 戊戌 庚申，按钟表时间和真太阳时各找到 123 分钟。其中有 112 分钟重合，合并去重后共有 134 分钟。

[核对原表中的 5 行](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#intervals) · [JSON](https://prcrecluse.github.io/fatepal/datasets/overlap.json)

## 能靠八字确定出生时间吗？

相同四柱可能相隔几十年再次出现。这里固定时差，每分钟取第 0 秒，按所选时钟查交节表。其他经度、历史时区变更和分钟内的变化要另算。结果只能说明哪些时段符合条件，无法确认个人身份或实际出生时间。

[到 FatePal 对照不同出生时辰](https://fatepal.ai/tools/birth-hour)

## FatePal Pillar Index 1.0.0

全表覆盖 105,190,560 个整分，四种设置共用 1,866,256 行。按某一列反查时，先合并首尾相接的结果，再计算时段数。

- [下载完整表格](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip)
- [Parquet](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/intervals.parquet)
- [源码与测试](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0/experiments/pillar-index)
- [FatePal Pillar Index 1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/pillar-index-v1.0.0)
- [新增 693 组时段](https://prcrecluse.github.io/fatepal/pillar-index/additional.csv)
- [JSON](https://prcrecluse.github.io/fatepal/pillar-index/summary.json)
- [OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0)
- [署名与许可](https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/attribution.txt)
- [其他地点](https://prcrecluse.github.io/fatepal/zh-cn/reverse-bazi/)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

[English](https://prcrecluse.github.io/fatepal/pillar-index/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/) · [日本語](https://prcrecluse.github.io/fatepal/ja/pillar-index/) · [한국어](https://prcrecluse.github.io/fatepal/ko/pillar-index/) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/pillar-index/) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/pillar-index/) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/) · [Español](https://prcrecluse.github.io/fatepal/es/pillar-index/) · [Français](https://prcrecluse.github.io/fatepal/fr/pillar-index/) · [Deutsch](https://prcrecluse.github.io/fatepal/de/pillar-index/) · [Italiano](https://prcrecluse.github.io/fatepal/it/pillar-index/)
