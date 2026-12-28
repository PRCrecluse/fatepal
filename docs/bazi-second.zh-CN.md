# 出生时间只记到分钟，四柱和起运还能确定多少？

[English](bazi-second.md) · 简体中文 · [繁體中文](bazi-second.zh-TW.md) · [模块](../src/bazi-second.mjs) · [CLI](../examples/bazi-second.mjs) · [测试](../test/bazi-second.test.mjs)

先看同一份合成输入。1995 年 6 月 15 日 09:37，东经 120°、北纬 30°，UTC+08，女，按民用时、23 时换日。把这一分钟里的 60 个整数秒分别交给八字引擎，四柱都是乙亥 壬午 丁丑 乙巳，首步大运都是癸未。**起运却有 60 个不同的名义时点，按折算结果可分成三段。**

| 出生秒，含首尾 | 折算年／月／日／时 | 此段首秒的名义起运时间 |
| --- | --- | --- |
| 00 | 7／6／2／0 | 2002-12-17 09:37:00 |
| 01–30 | 7／6／1／23 | 2002-12-17 08:37:01 |
| 31–59 | 7／6／1／22 | 2002-12-17 07:37:31 |

为什么出生晚一秒，名义起运会提前 59 分 59 秒？从 09:37:00 到小暑有 1,945,440 秒，恰好是 30 的倍数。晚出生一秒，间隔只剩 1,945,439 秒。V2 按三天折一年、六小时折一个月、十二分钟折一天、三十秒折一小时。剩余 29 秒保存在 `sourceRemainderSeconds`，不进位。折算少了一小时，再加上出生钟面晚的一秒，就得到表里的差值。

引擎依次加年、月、日、时。加年和加月时遇到不存在的日期，分别取该月最后一天。结果是出生地钟面上的名义日期和时间，没有附加未来时区偏移。候选个数不能当作概率，也不能用来反推出生秒或预测事件。

## 本地复算

在项目根目录使用 Node.js 20 或以上版本，预先装好[锁定依赖](../package-lock.json)。无需联网。

```sh
node examples/bazi-second.mjs zh-cn second
node examples/bazi-second.mjs zh-cn spring
node examples/bazi-second.mjs zh-cn solar
node examples/bazi-second.mjs zh-cn fold
node examples/bazi-second.mjs zh-cn gap
node examples/bazi-second.mjs zh-cn leap
node examples/bazi-second.mjs zh-cn history
```

原有[排盘入口](../src/engines.mjs)按 `HH:mm` 的第 00 秒计算。这里另设两个八字入口，在 ES 模块中调用。知道秒就传 `HH:mm:ss`，只知道分钟就传 `HH:mm`。不猜缺失的时辰。

```js
import { baziMinute, baziSecond } from './src/bazi-second.mjs'
const birth = { date:'1995-06-15', time:'09:37', offset:8, gender:'female',
  longitude:120, latitude:30, solar:false, midnight:false }
const minute = baziMinute(birth)
console.log(minute.runs.map(r => [r.fromSecond,r.throughSecond,r.changed]))
const exact = baziSecond({ ...birth, time:'09:37:01' })
console.log(exact.sample.utc, exact.sample.onset?.startDate, exact.sample.reason)
```

也可从标准输入读取单条 JSON，上限 4096 字节。去掉 `--json` 可读文字版。输出文件含时间和坐标，真实资料请避开共享终端、命令历史和日志。

```sh
node examples/bazi-second.mjs zh-cn --stdin --json <<'JSON'
{"date":"1995-06-15","time":"09:37:01","offset":8,"gender":"female","longitude":120,"latitude":30,"solar":false,"midnight":false}
JSON
```

- 限 1901–2098 年有效公历日期。`gender` 取 `female` 或 `male`，供引擎定顺逆。经度在 −180 至 180 之间，纬度大于 −90 且小于 90。纬度沿用原排盘格式，不参与八字计算。
- `offset` 填当地当时含夏令时的总偏移，以小时计，范围为 −12 至 +14，须能换算成整分钟。可另填 `timeZone` 逐秒核对 IANA 时区，或用 `requiredTzdb` 指定时区库版本。回拨时须有独立依据选择哪一次。`solar` 和 `midnight` 默认均为 true，分别改为 false 可用民用时和 23 时换日。
- 先看 `sample.status`。时区无法确定时 `chart` 为空。若已有 UTC 但 V2 拒算，仍保留四柱和 `sample.timing`，`sample.onset` 与 `chart.daYun` 置空，防止把旧版回退值当成 V2。精确查询可按 `engineInput` 直接重放。
- `samples[7]` 对应第 07 秒。`runs` 按时区状态和出现次序、V2 状态、四柱、所取的节、顺逆、首运、起始年、起岁和折算单位分段。`changed` 列出与上一段不同的字段。每一秒仍保留原间隔、余秒和名义时点。

## 立春这一分钟，两只钟会给出什么结果？

在 [FPW-010](../experiments/window/examples.mjs) 中，2024 年 2 月 4 日 16:27:07（UTC+08）交立春。按民用时，年柱和月柱从癸卯 乙丑变为甲辰 丙寅。此例从顺排转为逆排，恰在交节时逆排间隔可为零，顺排则取严格晚于出生时刻的下一个节。到 :37 又满 30 秒，折算多一小时。

只把 `solar` 改为 true。锁定的 true-solar-time 4.0.2 从 :00 作校正基准，60 个排柱时间都显示 16:13:08。V2 仍逐秒按民用时瞬时核对 UTC+08 节令表。从 :07 起，年柱或月柱与表中边界不符，共 53 个候选返回 `PILLAR_TERM_BOUNDARY_MISMATCH`。校正结果上显示的秒不等于输入秒，不能自行再加一次。

## 一个回拨分钟里，起运年份也会变吗？

把 [FPX-070](../data/pairs.jsonl) 的奥克兰时间从 2022-04-03 02:30 改到 02:33，保留其他条件。派生例的四柱同为壬寅 癸卯 丙戌 己丑，首运同为甲辰。

| 偏移 | 出生 UTC | 名义起运 | 起岁标签 |
| --- | --- | --- | --- |
| +13 | 2022-04-02T13:33:14Z | 2023-01-01 00:33:14 | 1 |
| +13 | 2022-04-02T13:33:15Z | 2022-12-31 23:33:15 | 0 |
| +12 | 2022-04-02T14:33:14Z | 2022-12-27 00:33:14 | 0 |
| +12 | 2022-04-02T14:33:15Z | 2022-12-26 23:33:15 | 0 |

第一次回拨读数下，距清明从 193,620 秒变成 193,619 秒，恰好跨过整小时门槛。起岁标签按起始年减出生年计算，0 是有效值。

`history` 沿用 FPW-009 的加德满都坐标，另设日期并按民用时计算。在 tzdb 2026e 下，1919-12-31 23:48 的前 44 秒只有 +05:41:16，整分钟偏移接口无法采用。从 :44 开始才另有 +05:30，明确选它后有 16 个可算候选。不同运行环境的历史时区数据可能有差异。

## 核验范围

```sh
node --test test/bazi-second.test.mjs
node experiments/bazi-second/audit.mjs
```

[逐秒重放](../experiments/bazi-second/audit.mjs)覆盖 168 对合成样本。336 个原始分钟的 :00 均与原排盘一致，各分钟内四柱也都不变。20,160 个候选中，19,920 个得到 V2 结果，另 240 个来自 FPX-049 和 FPX-053 各自两侧。立春和衍生边界另测。重放共用原引擎，用于检查输入传递和回执中的换算。

[OpenFate BaZi 2.2.0](https://github.com/openfate-ai/bazi-engine/blob/e95f4ecd84ea440992464949c83ec0da7543a430/src/index.ts#L101-L258) · [V2 间隔换算](https://github.com/openfate-ai/bazi-engine/blob/e95f4ecd84ea440992464949c83ec0da7543a430/src/core/dayun-timing.ts#L185-L354) · [true-solar-time 4.0.2](https://github.com/openfate-ai/true-solar-time/blob/fd6c209cef5457d2a25b569aa8b52657814bb01b/src/api/from-civil.ts#L19-L42) · [分钟基准](https://github.com/openfate-ai/true-solar-time/blob/fd6c209cef5457d2a25b569aa8b52657814bb01b/src/core/engine.ts#L31-L43) · [时区核对](../vendor/fatepal/civil-time.mjs) · [NOTICE](../NOTICE.md) · [MIT](../LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

FatePal contributors 在 Chart Pairs 1.0.0 和 Birth Time Windows 合成示例上增设秒级对照。原引擎归属 OpenFate Engineering 与 OpenFate。代码采用 MIT，已公开示例和改编数据沿用 CC BY 4.0。
