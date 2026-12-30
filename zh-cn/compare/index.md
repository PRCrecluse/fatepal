# 出生时间变了，报告里哪些章节会变？

一次对照八字、紫微斗数和西洋占星共 39 章，分别核对解读文字和引用字段。

下方案例原始时间是 03:02。切换为真太阳时，时柱从壬寅变为辛丑。英文和解主题的短评文字不变，引用的时干十神却从正官变为偏财。

两侧均为模拟记录，2000 年 2 月 29 日 03:02，UTC+08:00，东经 121.52°、北纬 31.18°。均用女性设置和午夜换日。校正后时间退到 02:55:27，日柱仍为丁巳。

```text
A · 2000-02-29T03:02:00 · 壬寅 · 正官 · day-hour-harm
B · 2000-02-29T02:55:27 · 辛丑 · 偏财 · day-hour-no-link
```

`/pillars/hour/stemTenGod`　正官 → 偏财

A 盘的月支和时支都是寅。B 盘里，月支寅和日支巳的关系还在，只是换了位置。另查日支与时支，巳和寅的关系已经不在。两张盘的数组下标不能直接当成同一条依据。

三套体系各有 13 章。中文原文与英文导读可能引用不同字段，统计按当前所选的解读语言计算。单凭一个引用值变化，无法确认文字变化的原因。

也可以自行设置两侧条件。请使用确切的记录时间，时辰未知时不要填成午夜。

排盘在本页完成。导出的报告含两组输入和解读，请自行保管。

可填所在地区的时区名，确认该日适用的 UTC 时差。回拨时同一分钟可能有两个候选。时差用十进制小时，如 5.75。

[出生时间遇到夏令时回拨，按分钟对照 24 次回拨记录](https://prcrecluse.github.io/fatepal/zh-cn/repeated-time/)

```sh
node src/cli.mjs compare-readings examples/reading-comparison.json
```

[双盘报告对照](https://prcrecluse.github.io/fatepal/zh-cn/compare/) · [JSON](https://github.com/PRCrecluse/fatepal/blob/main/examples/reading-comparison.json) · [源码与方法](https://github.com/PRCrecluse/fatepal/blob/main/docs/reading-comparison.md)

解读来自传统规则。对照结果用于复核计算与引用，无法验证预测是否有效。

FatePal 贡献者编写对照功能与英文导读。排盘引擎和中文原文来自 OpenFate。代码采用 MIT 许可，解读内容及改写采用 CC BY 4.0。

[来源与许可](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)

[查询 147 条规则的公开样本](https://prcrecluse.github.io/fatepal/zh-cn/patterns/index.md)

[English](https://prcrecluse.github.io/fatepal/compare/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/compare/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/compare/index.md)
