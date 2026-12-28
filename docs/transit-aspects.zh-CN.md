# 同一刻太阳合本命木星，为什么一张盘入相，另一张盘出相？

[English](transit-aspects.md) · [繁體中文](transit-aspects.zh-TW.md) · [计算源码](../src/transit-aspects.mjs) · [可运行示例](../examples/transit-aspects.mjs) · [复核方法](../experiments/transit-aspects/README.md)

把查询时间固定在 **2002 年 12 月 1 日 13:00（UTC+08）**。行运太阳黄经为 **248.816279101°**。两张合成盘都取 1995 年 6 月 15 日、东经 120°、北纬 30°、UTC+08。把出生时刻从 09:37 改为 13:37，本命木星的黄经就落到了这颗行运太阳的另一侧。

| 出生时刻 | 本命木星黄经 | 离精确合相还差 | 13:00 的状态 | 模型过点区间，12 月 1 日 UTC+08 |
| --- | ---: | ---: | --- | --- |
| A · 09:37 | 248.821090642° | 0.004811542° | 入相 | 13:06:50–13:06:51 |
| B · 13:37 | 248.801180694° | 0.015098406° | 出相 | 12:38:33–12:38:34 |

行运太阳正在接近 A 的本命木星，已经越过 B 的本命木星。容许度取 6°，每张盘检查 120 对。A 命中 28 对，B 命中 23 对。按行运天体、相位类型、本命点三个条件对齐，双方共有 20 条。**只有 `Sun:conjunction:Jupiter` 的入出相方向不同。** 表里的相邻秒夹住了模型过点。出生时分和星历模型都有精度限制，不能据此声称真实天象精确到秒。

## 本地复算

在已安装锁定依赖的仓库根目录，用 Node.js 20 或更高版本运行。示例全部采用合成输入。

```sh
node examples/transit-aspects.mjs zh-cn same
node examples/transit-aspects.mjs zh-cn edge
node examples/transit-aspects.mjs zh-cn fold
node examples/transit-aspects.mjs zh-cn passes
node examples/transit-aspects.mjs zh-cn station
node examples/transit-aspects.mjs zh-cn axes
node --test test/transit-aspects.test.mjs
node experiments/transit-aspects/audit.mjs --check
```

```js
import { compareTransitAspects, createTransitReader } from './src/transit-aspects.mjs'
const a = {
  date:'1995-06-15', time:'09:37', gender:'female', longitude:120, latitude:30,
  offset:8, solar:false, midnight:false,
}
const b = { ...a, time:'13:37' }
const q = { date:'2002-12-01', time:'13:00', offset:8 }
const both = compareTransitAspects(a,b,q)
console.log(both.comparison.phaseChanges)

const reader = createTransitReader(a)
try {
  const one = reader.at({ ...q, transit:'Sun', natal:'Jupiter', aspect:'conjunction', orb:6 })
  console.log(one.rows[0].signedErrorDeg, one.rows[0].phase)
  console.log(one.natal.input, one.transit.input)
} finally {
  reader.close()
}
```

单查时可直接用 `transitAspects(birth, query)`，结果与 `reader.at(query)` 同结构。每行的 `refs` 依次指向行运黄经、本命黄经、行运黄经速度。路径从单侧结果根节点开始解析。双盘对照时分别从 `left`、`right` 开始。两份 `input` 可在本地分别交给 [OpenFate 的西占排盘工具](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/natal-tools.ts#L289-L301) 复算原始位置。上游 `aspects` 只比较同一张盘里的天体。跨盘配对和入出相判断由 FatePal 另算。

## 四个容易读错的地方

**两个结果都显示 6.0000°，该算哪一个？** 2024 年 3 月 20 日 12:08:50 UTC，行运太阳黄经为 0.374214098°，A 的本命土星为 354.374221831°。沿黄道跨过 0° 走短弧，两者相距 5.999992267°，仍算合相。下一秒相距 6.000003763°，已超出 6°。[读盘摘要](../vendor/openfate/astrology-engine/src/reading-facts.cjs#L17-L38) 截取四位小数，两个时刻看到的都是 0.3742° 和 354.3742°。判断边界要读原始 `positions`，不能拿显示值重算。

**同一个当地时间会有两个答案吗？** 只借用 [FPX-049](../data/pairs.jsonl) 的两次当地时间查 A 的盘。纽约 2021 年 11 月 7 日的 01:30 分别对应 UTC 05:30 和 06:30。行运月亮与本命土星离精确刑相分别差 6.464826005° 和 5.842934432°，只有后一次命中。奥克兰 FPX-071 在 2023 年 4 月 2 日两次出现 02:30，对应 **4 月 1 日** UTC 13:30 和 14:30。两次月亮刑本命天顶都在容许度内，状态却从入相变成出相。实际取哪次须另查时间记录。

**逆行会让同一个相位反复出现吗？** 固定 A 的本命天王星黄经 299.831096396°，从 2023 年初到 2025 年初按 UTC 日采样。查到冥王星在 2023 年 3 月 15 日、6 月 20 日及 2024 年 1 月 15 日、9 月 13 日、11 月 9 日共 5 个过点区间。第 2、4 次为逆行。改成每 6 小时采样也得到相同的 5 段。两种步长都可能漏掉相切或短时间折返。

**黄经速度为正，为什么没有给方向？** 2024 年 12 月 8 日 00:00 UTC，行运海王星黄经速度约为 +0.00000454064°/日。上游把绝对值小于 0.00001°/日的速度标为「留」。此时海王星拱本命冥王星在容许度内，`phase` 为 `stationary`，暂不判入相或出相。

## 怎么读字段

- 出生日期用 1901–2098 年有效公历日期，时分按出生地钟表记录填。西占采用对应的出生瞬时。单改排盘性别、真太阳时或换日规则不移动西占位置。出生经纬度用于定上升和天顶。
- 查询用 1900–2099 年的公历日期和 `HH:mm` 或 `HH:mm:ss`。只有分钟时按第 00 秒计算。两侧都须给 `offset`，单位为小时，范围 −12 至 +14，需精确到整分钟并含夏令时。0 有效。时间不详请勿猜填。`targetRelation` 的 `before`、`same`、`after` 表示目标早于、等于或晚于出生瞬时。出生前的查询仅供几何复核。
- 可在出生或查询记录中填 `timeZone`，依据运行环境的时区数据核对时差。跳时、时差不符和不支持的历史秒级偏移会报错。回拨时须有独立记录支持所选偏移。另填 `requiredTzdb` 可要求时区数据库版本完全一致。
- `transit`、`natal`、`aspect` 可分别限制一个行运天体、本命点和相位。不筛选时，10 个行运天体分别对本命 10 个天体、上升和天顶，每对从 0°、60°、90°、120°、180° 中选最近的一种，连同未命中项按偏差从小到大排列。等距时优先较小角度并标记 `nearestTie`。`orb` 限 0–12°，同一对不会同时命中两种。
- `separationDeg` 是黄经短弧，不含黄纬。`deviationDeg` 是该短弧与相位标准角度的绝对差。`marginDeg` 等于容许度减去偏差。`inOrb` 包含等于边界的情形。
- `signedErrorDeg` 保留行运天体落在相位目标哪一侧。取它的正负号乘以行运黄经速度，得到偏差的局部变化率。负值表示接近，正值表示远离。命中时分别称为 `applying` 与 `separating`。未命中时 `phase` 为空。数值恰好相等、留或方向有歧义时，变化率为空。本命点始终固定。

## 精度、隐私与来源

[OpenFate 位置引擎](../vendor/openfate/astrology-engine/src/index.cjs#L43-L169) 采用 Astronomy Engine 2.1.19，按热带黄道、地心、各自日期的真黄道计算。速度用前后各一小时的黄经估计。局部接近不保证以后一定形成精确相位。[参考核对](../experiments/transit-aspects/reference.json) 仅含两个时刻的 20 个黄经，与上游收录的 Horizons 数值最大绝对差为 0.003159342°。它不能代表任意时刻的误差上限。计算结果不能预测真实事件。

模块不联网，也不保存输入。返回结果含可识别的时间和经纬度，导出时请妥善保管。关闭读取器只释放其持有的本命资料，已返回的副本仍由调用方保管。浏览器打包请按[离线测试](../test/transit-aspects.test.mjs)在 esbuild 的 `define` 中设置 `'process.versions.tz':'null'`。无法报告时区数据库版本的浏览器不能通过指定版本的检查。

FatePal contributors、OpenFate、Donald Cross 的 Astronomy Engine。[MIT 代码](../LICENSE) · [CC BY 4.0 示例](https://creativecommons.org/licenses/by/4.0/) · [来源声明](../NOTICE.md)。
