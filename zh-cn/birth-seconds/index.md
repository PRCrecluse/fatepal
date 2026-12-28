# 八字出生秒对照 · FatePal

只记到分钟，哪些结果还确定？逐秒对照四柱和起运，也可以直接输入有记录的时分秒。

[English](https://prcrecluse.github.io/fatepal/birth-seconds/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/birth-seconds/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/birth-seconds/)

合成对照只说明这套排盘口径，不能反推出生秒或预测事件。 本页不上传资料或保存历史。自行下载的文件含输入资料。

## 合成示例 · 1995-06-15 09:37 UTC+08

60 秒，1 种四柱，3 个秒段，60 个名义起运时点。最右列为所选秒。

| 字段 | 09:37:00 | 09:37:01 |
| --- | --- | --- |
| 出生钟面 | 1995-06-15 09:37:00 | 1995-06-15 09:37:01 |
| 出生 UTC | 1995-06-15 01:37:00Z | 1995-06-15 01:37:01Z |
| 出现次序 | 仅按固定偏移 | 仅按固定偏移 |
| 排柱时间 | 1995-06-15 09:37:00 | 1995-06-15 09:37:01 |
| 四柱 | 乙亥 壬午 丁丑 乙巳 | 乙亥 壬午 丁丑 乙巳 |
| 首步大运 | 顺排 · 癸未 | 顺排 · 癸未 |
| 取节 · UTC | 小暑 · 1995-07-07 14:01:00Z | 小暑 · 1995-07-07 14:01:00Z |
| 间隔（秒） | 1945440 | 1945439 |
| 余秒 | 0 | 29 |
| 折算年／月／日／时 | 7 / 6 / 2 / 0 | 7 / 6 / 1 / 23 |
| 名义当地起运 | 2002-12-17 09:37:00 | 2002-12-17 08:37:01 |
| 起始年／起岁 | 2002 / 7 | 2002 / 7 |
| V2 状态 | CALCULATED | CALCULATED |

## 结果在哪里改变

| 秒段 | 四柱 | 折算年／月／日／时 | 段首名义起运 |
| --- | --- | --- | --- |
| 00 | 乙亥 壬午 丁丑 乙巳 | 7 / 6 / 2 / 0 | 2002-12-17 09:37:00 |
| 01–30 | 乙亥 壬午 丁丑 乙巳 | 7 / 6 / 1 / 23 | 2002-12-17 08:37:01 |
| 31–59 | 乙亥 壬午 丁丑 乙巳 | 7 / 6 / 1 / 22 | 2002-12-17 07:37:31 |

使用 1901–2098 年公历日期。HH:mm 逐一查看 60 个整数秒，HH:mm:ss 按原记录秒计算。原排盘入口取 :00。逆排取出生当刻或之前最近的节，顺排取严格晚于出生时刻的下一节。三天折一年、六小时折一个月、十二分钟折一天、三十秒折一小时。余秒只记入回执。引擎依次加年、月、日、时，遇到该月不存在的日期取月底。起运是名义历法时间，不附未来时差。

此版真太阳时从 :00 起算，排柱钟面上的秒来自校正。V2 间隔仍按每个民用时瞬时计算。

## 六个边界问题

### 为什么晚出生一秒，起运反而提前？

1995-06-15，UTC+08，东经 120°、北纬 30°，女，民用时、23 时换日。09:37:00 距小暑 1,945,440 秒，:01 距小暑 1,945,439 秒。折算少一小时，出生钟面多一秒，名义起运就从 2002-12-17 09:37:00 退到当天 08:37:01。四柱不变。

[09:37 · 一秒跨过取整点](https://prcrecluse.github.io/fatepal/zh-cn/birth-seconds/#hour) · [09:37:01 · 已知出生秒](https://prcrecluse.github.io/fatepal/zh-cn/birth-seconds/#exact)

`node examples/bazi-second.mjs zh-cn second`

### 立春第 07 秒一定换柱吗？

FPW-010 在 2024-02-04 16:27:07（UTC+08）交立春。民用时排柱从癸卯 乙丑变为甲辰 丙寅。此例从顺转逆，当秒间隔为零。改用真太阳时，60 个排柱钟面都是 16:13:08。从 :07 起，53 个 V2 回执报 PILLAR_TERM_BOUNDARY_MISMATCH。

[立春 · 民用时](https://prcrecluse.github.io/fatepal/zh-cn/birth-seconds/#spring) · [立春 · 真太阳时](https://prcrecluse.github.io/fatepal/zh-cn/birth-seconds/#solar-clock)

`node examples/bazi-second.mjs zh-cn spring`

### 出生相邻两秒，起运会跨年吗？

把 FPX-070 的奥克兰时间从 2022-04-03 02:30 改为 02:33。第一次 UTC+13，:14 与 :15 的名义起运分别是 2023-01-01 00:33:14、2022-12-31 23:33:15。第二次 UTC+12，两者都在 2022 年。四笔都是壬寅 癸卯 丙戌 己丑，首运甲辰，起岁 0 是有效值。

[奥克兰 · 第一次 02:33](https://prcrecluse.github.io/fatepal/zh-cn/birth-seconds/#fold-a) · [奥克兰 · 第二次 02:33](https://prcrecluse.github.io/fatepal/zh-cn/birth-seconds/#fold-b)

`node examples/bazi-second.mjs zh-cn fold`

### 没有 UTC 和不能起运差在哪？

纽约 2021-03-14 跳过了 02:17。2021-11-07 的两次 01:30 则各有对应的 05:30 和 06:30 UTC。两个瞬时都存在，但 FPX-049 两盘均不能给出 V2 起运。FPX-066 中豪勋爵岛只回拨半小时。选择前须逐一核对偏移。

[纽约 · 跳过的 02:17](https://prcrecluse.github.io/fatepal/zh-cn/birth-seconds/#gap) · [纽约 · 重复的 01:30](https://prcrecluse.github.io/fatepal/zh-cn/birth-seconds/#new-york) · [豪勋爵岛 · 回拨半小时](https://prcrecluse.github.io/fatepal/zh-cn/birth-seconds/#half-hour)

`node examples/bazi-second.mjs zh-cn gap`

### 闰日 23:55 的日柱由谁决定？

把 FPX-001 设为 2024-02-29 23:55:07（UTC+08）。午夜换日日柱为癸亥，23 时换日则为甲子。两盘时柱都是甲子，名义起运同为 2032-08-06 07:55:07。

[闰日 · 午夜换日](https://prcrecluse.github.io/fatepal/zh-cn/birth-seconds/#leap) · [闰日 · 23 时换日](https://prcrecluse.github.io/fatepal/zh-cn/birth-seconds/#late-zi)

`node examples/bazi-second.mjs zh-cn leap`

### 同一分钟的可用偏移会变吗？

沿用 FPW-009 坐标，另设日期并用民用时。按 tzdb 2026e，加德满都 1919-12-31 23:48 的前 44 秒只有 +05:41:16，整分钟偏移接口不能用。从 :44 开始才另有 +05:30，选它后有 16 个候选可算。本机时区资料可能不同。

[加德满都 · 分钟内回拨](https://prcrecluse.github.io/fatepal/zh-cn/birth-seconds/#history)

`node examples/bazi-second.mjs zh-cn history`

## 全部 60 个候选秒

| 秒 | 间隔（秒） | 余秒 | 名义当地起运 |
| --- | --- | --- | --- |
| 00 | 1945440 | 0 | 2002-12-17 09:37:00 |
| 01 | 1945439 | 29 | 2002-12-17 08:37:01 |
| 02 | 1945438 | 28 | 2002-12-17 08:37:02 |
| 03 | 1945437 | 27 | 2002-12-17 08:37:03 |
| 04 | 1945436 | 26 | 2002-12-17 08:37:04 |
| 05 | 1945435 | 25 | 2002-12-17 08:37:05 |
| 06 | 1945434 | 24 | 2002-12-17 08:37:06 |
| 07 | 1945433 | 23 | 2002-12-17 08:37:07 |
| 08 | 1945432 | 22 | 2002-12-17 08:37:08 |
| 09 | 1945431 | 21 | 2002-12-17 08:37:09 |
| 10 | 1945430 | 20 | 2002-12-17 08:37:10 |
| 11 | 1945429 | 19 | 2002-12-17 08:37:11 |
| 12 | 1945428 | 18 | 2002-12-17 08:37:12 |
| 13 | 1945427 | 17 | 2002-12-17 08:37:13 |
| 14 | 1945426 | 16 | 2002-12-17 08:37:14 |
| 15 | 1945425 | 15 | 2002-12-17 08:37:15 |
| 16 | 1945424 | 14 | 2002-12-17 08:37:16 |
| 17 | 1945423 | 13 | 2002-12-17 08:37:17 |
| 18 | 1945422 | 12 | 2002-12-17 08:37:18 |
| 19 | 1945421 | 11 | 2002-12-17 08:37:19 |
| 20 | 1945420 | 10 | 2002-12-17 08:37:20 |
| 21 | 1945419 | 9 | 2002-12-17 08:37:21 |
| 22 | 1945418 | 8 | 2002-12-17 08:37:22 |
| 23 | 1945417 | 7 | 2002-12-17 08:37:23 |
| 24 | 1945416 | 6 | 2002-12-17 08:37:24 |
| 25 | 1945415 | 5 | 2002-12-17 08:37:25 |
| 26 | 1945414 | 4 | 2002-12-17 08:37:26 |
| 27 | 1945413 | 3 | 2002-12-17 08:37:27 |
| 28 | 1945412 | 2 | 2002-12-17 08:37:28 |
| 29 | 1945411 | 1 | 2002-12-17 08:37:29 |
| 30 | 1945410 | 0 | 2002-12-17 08:37:30 |
| 31 | 1945409 | 29 | 2002-12-17 07:37:31 |
| 32 | 1945408 | 28 | 2002-12-17 07:37:32 |
| 33 | 1945407 | 27 | 2002-12-17 07:37:33 |
| 34 | 1945406 | 26 | 2002-12-17 07:37:34 |
| 35 | 1945405 | 25 | 2002-12-17 07:37:35 |
| 36 | 1945404 | 24 | 2002-12-17 07:37:36 |
| 37 | 1945403 | 23 | 2002-12-17 07:37:37 |
| 38 | 1945402 | 22 | 2002-12-17 07:37:38 |
| 39 | 1945401 | 21 | 2002-12-17 07:37:39 |
| 40 | 1945400 | 20 | 2002-12-17 07:37:40 |
| 41 | 1945399 | 19 | 2002-12-17 07:37:41 |
| 42 | 1945398 | 18 | 2002-12-17 07:37:42 |
| 43 | 1945397 | 17 | 2002-12-17 07:37:43 |
| 44 | 1945396 | 16 | 2002-12-17 07:37:44 |
| 45 | 1945395 | 15 | 2002-12-17 07:37:45 |
| 46 | 1945394 | 14 | 2002-12-17 07:37:46 |
| 47 | 1945393 | 13 | 2002-12-17 07:37:47 |
| 48 | 1945392 | 12 | 2002-12-17 07:37:48 |
| 49 | 1945391 | 11 | 2002-12-17 07:37:49 |
| 50 | 1945390 | 10 | 2002-12-17 07:37:50 |
| 51 | 1945389 | 9 | 2002-12-17 07:37:51 |
| 52 | 1945388 | 8 | 2002-12-17 07:37:52 |
| 53 | 1945387 | 7 | 2002-12-17 07:37:53 |
| 54 | 1945386 | 6 | 2002-12-17 07:37:54 |
| 55 | 1945385 | 5 | 2002-12-17 07:37:55 |
| 56 | 1945384 | 4 | 2002-12-17 07:37:56 |
| 57 | 1945383 | 3 | 2002-12-17 07:37:57 |
| 58 | 1945382 | 2 | 2002-12-17 07:37:58 |
| 59 | 1945381 | 1 | 2002-12-17 07:37:59 |

## 来源与复算

四柱和 DAYUN_SECOND_V2 回执来自 OpenFate 八字 2.2.0。lunar-javascript 1.7.7 按 UTC+08 提供交节表。FatePal 核对民用时间、划分秒段并比较名义起运标签。

336 个合成出生分钟共重放 20,160 个候选。V2 可算 19,920 个，另 240 个来自 FPX-049 和 FPX-053。使用同一引擎核对输入与回执，额外边界例另计。

```sh
node examples/bazi-second.mjs zh-cn
node --test test/bazi-second.test.mjs
```

- [逐秒复算](https://github.com/PRCrecluse/fatepal/blob/main/docs/bazi-second.zh-CN.md)
- [计算源码](https://github.com/PRCrecluse/fatepal/blob/main/src/bazi-second.mjs)
- [边界测试](https://github.com/PRCrecluse/fatepal/blob/main/test/bazi-second.test.mjs)
- [命令行示例](https://github.com/PRCrecluse/fatepal/blob/main/examples/bazi-second.mjs)
- [合成对照](https://github.com/PRCrecluse/fatepal/blob/main/src/cases.mjs)
- [出生时段](https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/examples.mjs)
- [20,160 个候选复核](https://github.com/PRCrecluse/fatepal/blob/main/experiments/bazi-second/audit.mjs)
- [OpenFate BaZi 2.2.0](https://github.com/openfate-ai/bazi-engine/blob/e95f4ecd84ea440992464949c83ec0da7543a430/src/index.ts#L101-L258)
- [DAYUN_SECOND_V2](https://github.com/openfate-ai/bazi-engine/blob/e95f4ecd84ea440992464949c83ec0da7543a430/src/core/dayun-timing.ts#L185-L354)
- [true-solar-time 4.0.2](https://github.com/openfate-ai/true-solar-time/blob/fd6c209cef5457d2a25b569aa8b52657814bb01b/src/core/engine.ts#L31-L43)
- [检查回拨](https://prcrecluse.github.io/fatepal/zh-cn/local-mcp/#fold)
- [个人命盘报告](https://prcrecluse.github.io/fatepal/zh-cn/personal-report/)
- [来源与许可](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)
- [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

FatePal contributors · OpenFate Engineering · OpenFate · MIT · CC BY 4.0
