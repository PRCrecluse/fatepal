# 四柱相同，起运时间也相同吗？

[English](luck-cycle.md) · [繁體中文](luck-cycle.zh-TW.md) · [计算源码](../src/luck-cycle.mjs) · [合成示例](../examples/luck-cycle.mjs) · [复核方法](../experiments/luck-cycle/README.md)

同一组四柱可以对应两个起运时间。[FPX-097](../data/pairs.jsonl) 把出生时间从 00:22 改到 00:37，四柱都是甲辰、丙寅、癸亥、壬子。这一例逆行，出生瞬时离前一个「节」多了 900 秒。引擎按每 30 秒折算 1 个名义小时，所以起运偏移多了 30 小时。再加上出生钟本身晚了 15 分钟，起运标签从 2032-04-07 13:22 变为 2032-04-08 19:37，相差 30 小时 15 分钟。

反过来，FPX-025 从民用时 01:04:00 改用真太阳时 00:31:26，时柱由癸丑变壬子。出生瞬时没变，两次的名义起运时点都是 2032-04-11 02:04:00。166 对可比合成输入里，46 对四柱相同而起运时点不同，38 对四柱不同而起运时点相同。这些数量只描述这批样本。

在已装好[锁定依赖](../package-lock.json)的仓库根目录使用 Node.js 20 以上版本。以下命令只运行固定合成示例。

```sh
node examples/luck-cycle.mjs zh-cn clock
node examples/luck-cycle.mjs zh-cn onset
node examples/luck-cycle.mjs zh-cn year
node examples/luck-cycle.mjs zh-cn spring
```

## 为什么 2012 年表里是甲申，查 6 月却得到癸未？

[09:37 的示例](local-mcp.md)以 1995 年 6 月 15 日、女、东经 120°、北纬 30°、UTC+08 为输入，用民用时、23 点换日。引擎返回顺行，首运癸未，起运时点为 2002-12-17 09:37:00。第一行写 2002–2011，第二行写 2012–2021。引擎只给首运的具体日期，后续各运有年份栏。

为了比较月日，程序另列一种可复算的假设。把首运的名义民用时间分别加 10、20、…、90 个公历年。碰到非闰年，2 月 29 日取该月末日。下一个十年仍从原始日期重算。第 90 年的分界只表示停止取值。后续周年界是程序派生结果，其他口径可能不同。

| 分段起点，含该秒 | 引擎年份栏 | 按起运周年推得的大运 | UTC+08 以立春为界的流年 |
| --- | --- | --- | --- |
| 2012-01-01 00:00:00 | 甲申 | 癸未 | 辛卯 |
| 2012-02-04 18:22:24 | 甲申 | 癸未 | 壬辰 |
| 2012-12-17 09:37:00 | 甲申 | 甲申 | 壬辰 |

二月的界点来自节气表，十二月的界点来自首次起运加十年。每段不含下一段的起点，末段到 2013 年元旦零时为止。把出生时间改为 13:37，首运仍是癸未，起运时点提前到 2002-11-27 13:37:00。若查 2002 年 12 月 1 日，09:37 一侧尚未起运，13:37 一侧已经入首运。

```sh
node --input-type=module <<'JS'
import { luckCycle, compareLuckCycles } from './src/luck-cycle.mjs'
const a = {
  date: '1995-06-15', time: '09:37', gender: 'female', offset: 8,
  longitude: 120, latitude: 30, solar: false, midnight: false
}
const v = luckCycle(a, { year: 2012, termOffset: 8 })
console.log(v.yearCycleIndex, v.segments.map(s => s.cycleIndex))
const p = compareLuckCycles(a, { ...a, time: '13:37' }, { date: '2002-12-01' })
console.log(p.comparison.intervals[0].leftPhase, p.comparison.intervals[0].rightPhase)
JS
```

应依次得到 `2 [1, 1, 2]` 和 `BEFORE_ONSET ACTIVE`。

## 起运年龄的 0 是不是缺值？

[FPX-070](../data/pairs.jsonl) 选奥克兰回拨时重复的 2022-04-03 02:30。UTC+13 一侧推得 2023-01-01 06:30:00，UTC+12 一侧推得 2022-12-27 06:30:00。引擎的 `startAge` 按起运公历年减出生公历年，分别为 1 和 0。两侧都还没有过第一个生日，`ages.completedAnniversaries` 均为 0。`daYun.startOffset` 则是从节令间隔换算出来的年月日时，三者应分开读。真实记录需另找依据确认回拨前后。

[FPW-010](../experiments/window/README.md) 的 2024-02-04 16:27 更接近分界。按第 00 秒计算，距离立春只有 7 秒，不够折算 1 小时，7 秒保留在 `receipt.sourceRemainderSeconds`。首运恰好与出生时间同标签。改到 16:28 后方向改变，离立春已有 53 秒，折算 1 小时余 23 秒。起运标签成为 17:28。`clock.birthMinute` 会提示出生分钟内的交节。如果只知道分钟，无法凭此推回实际出生秒数。

## 核对字段与限制

- 输入遵循[原排盘接口](api.md#reproduce-a-chart)，须有 1901–2098 年的有效日期、已知 `HH:mm`、性别、经纬度及出生时的 UTC 数值偏移。`solar`、`midnight` 默认都为真。可附 `timeZone` 和 `requiredTzdb` 按[原本地工具](local-mcp.md)核对。单填数值偏移无法排除当地缺时。
- 查询范围为 1901–2199 年。`{year: 2012}` 查全年，`{date: '2012-02-04'}` 查整天。还可在日期上加 `time: '18:22'` 或 `time: '18:22:24'` 查整分钟或整秒。`termOffset` 只把立春瞬时换到指定的固定偏移钟，默认 UTC+08，可设 −12 至 +14 的整分钟偏移。名义起运时间保持原值。查询标签不含目标日期当地的夏令时推断。
- `daYun` 保留 `systems.bazi.chart.daYun` 的 V2 成功结果。`yearCycleIndex` 从 1 开始，按引擎的起止年定位。`segments` 以 `from` 为含首端、`until` 为不含尾端。只有 `ACTIVE` 可按 `daYun.cycles[cycleIndex - 1]` 查行。出生前、未起运、超出九步运均不填交互。需要反复查时，用 `createLuckCycleReader(input)` 的 `read(query)`，查完调用 `close()`。
- `interactionInput` 可直接交给上游 [detect_bazi_interactions](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L307-L335)。2003-06-01 的流年与大运都是癸未，日支丑与运支未、流年支未各有独立记录。`interactions` 保留角色和原顺序。关系条数不代表强弱或合化。双盘的 `leftOnly`、`rightOnly` 按原始 ID 对照，空数组表示没有独有项，`null` 表示无法比较。
- 时间未知、回拨未选、当地缺时或偏移不合时看 `reason`。FPX-049 两侧 UTC 都能确定，排盘钟的月柱戊戌却与瞬时查表所得己亥不同。看到 `PILLAR_TERM_BOUNDARY_MISMATCH` 就停止，`daYun` 返回 `null`，不显示兼容回退值。错误字段和无效日期会抛出带错误码的 `TypeError`。

出生瞬时、排盘钟和起运分钟都可能暴露个人信息，调用程序与终端可能留存副本。只用合成数据公开演示。这些核验只说明软件在指定口径下的行为，不能证明预测效力。

FatePal 贡献者编写对照程序。计算沿用 OpenFate Engineering 的[八字引擎 2.2.0](https://github.com/openfate-ai/bazi-engine/blob/185d5177e1c4403110de3fc3e3b1d46e50220309/src/core/dayun-timing.ts#L283-L359)与 `lunar-javascript` 1.7.7。[代码 MIT](../LICENSE) · [改编示例 CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [OpenFate 与 FatePal 署名](../NOTICE.md)
