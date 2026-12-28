# 用三个例子复核一张命盘

[整点反查漏掉的 32 分钟](../experiments/clock-resolution/README.zh-CN.md)可用正排逐分钟核对。另见[三组 Hugging Face 测试数据](../huggingface/studies/README.md)。

[English](chart-studies.md) · [繁體中文](chart-studies.zh-TW.md) · [项目首页](../README.zh-CN.md)

以下均为模拟资料。可直接打开在线计算器，也可以先在仓库根目录用 Node.js 20 或更高版本运行 `npm ci --ignore-scripts`，再逐项离线复算。请勿把私人出生资料放进公开样例。

## 四柱完全相同，能反推出唯一的出生分钟吗？

[打开四柱反查](https://prcrecluse.github.io/fatepal/zh-cn/reverse-bazi/) · [输入格式与边界](../experiments/pillar-reverse/README.md)

**本例有 120 个符合的分钟。** 年柱乙亥、月柱壬午、日柱丁丑、时柱乙巳，取东经 120°、UTC+08:00、钟表时间、23:00 换日。对 1995 年逐分钟核对，符合条件的是 6 月 15 日 09:00 到 10:59，含首尾两刻。09:37 落在其中。单凭四柱无法证明记录中的 09:37 就是真实出生时间。

```sh
node experiments/pillar-reverse/run.mjs < experiments/pillar-reverse/example.json
```

先核对 `coverage.checked` 和 `coverage.matchingMinutes`，再查 `matches[0].first.local`。只把 `solar` 改为 `true`，同一组四柱对应的钟表时间变成 09:01 到 11:00。查询最多跨 366 天。遇到时区回拨时，分别统计钟面分钟和 UTC 时刻。跳过的分钟、无法核验的历史秒级时差、确实不匹配也要分开处理。

## 紫微官禄宫没有主星，怎么还能看到化科？

[打开单宫查询](https://prcrecluse.github.io/fatepal/zh-cn/palaces/) · [查看原盘字段](ziwei-palace.zh-CN.md)

**这里的空宫指宫内没有主星。** 打开 FPX-018 的 B 盘。官禄宫仍有文昌化科。解读时借夫妻宫的天机、天梁，天机化权仍属夫妻宫。解读中出现星名时，先查这颗星原来落在哪一宫。

```sh
node examples/ziwei-palace.mjs --full Career FPX-018 b
```

并排查看 `base.majorStars`、`base.minorStars` 和 `opposite.majorStars`。按 `evidence` 中标明的根对象查字段。引用时保留样例编号、盘别和宫名。336 份输入的 4,032 个宫位中，有 670 个宫位无主星。这个数字只描述当前样例。

## 同一颗金星，为何有时落第 3 宫，有时落第 2 宫？

[比较两种宫制](https://prcrecluse.github.io/fatepal/zh-cn/houses/) · [宫头边界与精度](../experiments/house-comparison/README.md)

**这次变的是第一宫的起点。** 台北 2024 年 4 月 9 日 02:00（UTC+08:00），金星黄经为 4.42743609°。整宫制从 300° 起算，等宫制从约 307.73473863° 的上升点起算。跨过 360° 后，金星到两个起点的顺行角距分别约为 64.43° 和 56.69°。每 30° 一宫，前者在第 3 宫，后者在第 2 宫。

```sh
node experiments/house-comparison/run.mjs --trace Venus < experiments/house-comparison/example.json
```

查看 `trace.wholeSign.house` 和 `trace.equal.house`。判定用未取整的值。恰好在宫头附近时，若引擎返回值与直接区间复核不同，应保留两种结果。没有经纬度时只计算地心位置，省略宫位。

## 复算与引用

```sh
node examples/check-studies.mjs
node experiments/pillar-reverse/verify.mjs
node experiments/house-comparison/verify.mjs
node --test test/pillar-reverse.test.mjs test/ziwei-palace.test.mjs test/house-comparison.test.mjs
```

336 份西占输入里，同一 UTC 时刻和经纬度可能重复。按全部输入统计，3,360 项天体落宫中有 1,659 项改变。按时刻和坐标去重后有 288 张盘，2,880 项落宫有 1,375 项改变。这些数字用于核对算法和口径，不能衡量预测准确性。

[署名与引用范围](../NOTICE.md) · [代码许可](../LICENSE) · [样例清单](cases.md)
