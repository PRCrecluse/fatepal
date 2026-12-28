# Can a solar correction change the day pillar and the date used for Zi Wei?

[English](#english) · [简体中文](#简体中文) · [繁體中文](#繁體中文) · [All 96 calculations](replay.json) · [Source](replay.mjs)

We compared the same 24 synthetic inputs, FPX-025 to FPX-048, on two clocks and with two day boundaries. Switching from civil time to apparent solar time changed the hour pillar and Life palace branch for the same 14 pairs under either boundary. With a midnight start, no day pillar or Zi Wei placement date changed. With a 23:00 start, both changed in one pair, FPX-036. These are counts in a test set, not population estimates.

| Day starts | Hour pillar changes | Life branch changes | Day pillar changes | Placement date changes |
| --- | ---: | ---: | ---: | ---: |
| 00:00 · archived | 14 | 14 | 0 | 0 |
| 23:00 · recalculated | 14 | 14 | 1 | 1 |

The [earlier solar-time comparison](../solar/README.md) covered 144 other pairs. Each of the 24 pairs here already changes clocks in the original data. We kept all four settings separate to avoid counting a clock substitution twice.

## English

[Calculate a chart from your own inputs](https://prcrecluse.github.io/fatepal/#view=reader&lang=en) · [Compare the two clocks in FPX-036](https://prcrecluse.github.io/fatepal/#case=FPX-036&lang=en)

### Can apparent solar time change the BaZi day pillar?

When the day started at midnight, switching from civil to apparent solar time left the day pillar unchanged in all 24 synthetic pairs. With a 23:00 day boundary, one pair changed. In [FPX-036](https://github.com/PRCrecluse/fatepal/blob/c22fd58ca1281f4438c2ac7498e4197e5a659023/data/pairs.jsonl#L36), the civil clock reads 23:04 on 13 December 2010. The BaZi clock moves back to 22:29:46 and the Zi Wei clock to 22:29:47. Both archived charts start the day at midnight. They agree on the day pillar 丁酉 and use 13 December to place the Zi Wei stars.

Now set both charts to start the day at 23:00. Civil time gives 戊戌 and 14 December. Apparent solar time gives 丁酉 and 13 December. All four charts use 15:04 UTC and put the Ascendant at 152.4829°. In [FPX-048](https://github.com/PRCrecluse/fatepal/blob/c22fd58ca1281f4438c2ac7498e4197e5a659023/data/pairs.jsonl#L48), both corrected clocks remain just past 23:00. The day pillar still agrees across clocks under either convention.

## 简体中文

[输入时间和地点排三盘](https://prcrecluse.github.io/fatepal/#view=reader&lang=zh-CN) · [打开 FPX-036 的两种取时](https://prcrecluse.github.io/fatepal/#case=FPX-036&lang=zh-CN)

### 真太阳时会让八字日柱和紫微安星日一起改变吗？

这 24 组样本从钟表时间改用真太阳时后，按午夜换日计算，日柱都保持不变。按子初换日计算，只有一组的日柱改变。[FPX-036](https://github.com/PRCrecluse/fatepal/blob/c22fd58ca1281f4438c2ac7498e4197e5a659023/data/pairs.jsonl#L36) 记录的是 2010 年 12 月 13 日 23:04。按真太阳时，八字取 22:29:46，紫微取 22:29:47。原始两盘都在午夜换日，日柱同为丁酉，紫微都按 13 日安星。

把两盘都改成子初换日，钟表时间已经过了 23:00，得戊戌日，按 14 日安星。太阳时还没到 23:00，仍是丁酉日，按 13 日安星。四次计算对应同一瞬间，都是 UTC 15:04，上升点也都在 152.4829°。[FPX-048](https://github.com/PRCrecluse/fatepal/blob/c22fd58ca1281f4438c2ac7498e4197e5a659023/data/pairs.jsonl#L48) 校正后两套时钟都还在 23:00 之后，所以无论选择哪条换日规则，同一规则下的两盘日柱都相同。

## 繁體中文

[輸入時間與地點排出三張命盤](https://prcrecluse.github.io/fatepal/#view=reader&lang=zh-TW) · [看 FPX-036 的兩種排盤時間](https://prcrecluse.github.io/fatepal/#case=FPX-036&lang=zh-TW)

### 改用真太陽時，八字日柱與紫微安星日期會一起變嗎？

這 24 組範例若採午夜換日，改用真太陽時後，每一組的日柱都維持不變。改採子初換日，只有一組的日柱不同。[FPX-036](https://github.com/PRCrecluse/fatepal/blob/c22fd58ca1281f4438c2ac7498e4197e5a659023/data/pairs.jsonl#L36) 的鐘錶時間是 2010 年 12 月 13 日 23:04。換算真太陽時後，八字取 22:29:46，紫微取 22:29:47。原始兩張命盤都採午夜換日，日柱同為丁酉，紫微都以 13 日安星。

兩張都改成子初換日後，鐘錶時間已過 23:00，日柱是戊戌，紫微以 14 日安星。真太陽時還沒到 23:00，日柱仍是丁酉，紫微以 13 日安星。四次計算對應的時間都是 UTC 15:04，上升點都在 152.4829°。[FPX-048](https://github.com/PRCrecluse/fatepal/blob/c22fd58ca1281f4438c2ac7498e4197e5a659023/data/pairs.jsonl#L48) 校正後兩套時鐘都還在 23:00 之後。採用同一套換日規則比較時，兩張命盤的日柱仍然一致。

## Why two runs of FPX-048 may look different

The calculator and API expose the same two options. A fresh [Chart Lab form](https://prcrecluse.github.io/fatepal/#view=reader&lang=en) starts on solar time with a 23:00 day change. If you omit both options from an API or local chart call, the calculation uses solar time with a midnight change. Opening either archived side restores its saved values. A [personal report](https://prcrecluse.github.io/fatepal/personal-report/) starts on FPX-018 and has a separate form.

At 23:32 on 6 December 2022, the FPX-048 solar clocks read 23:00:54 for BaZi and 23:00:55 for Zi Wei. Keep the time, coordinates, offset and cycle setting fixed. In the next two rows only `midnight` changes.

| Explicit settings | Day | Placement date | UTC instant |
| --- | --- | --- | --- |
| `solar: true, midnight: true` | 癸巳 | 2022-12-06 | 2022-12-06 15:32Z |
| `solar: true, midnight: false` | 甲午 | 2022-12-07 | 2022-12-06 15:32Z |

## Reproduce the comparison · 核对这四次计算

After `npm ci --ignore-scripts` in a fresh source checkout, the following commands run locally. The first emits [replay.json](replay.json) to standard output. The [public request file](public.jsonl) reads stored examples. The [local request file](local.jsonl) uses explicit settings for the derived runs.

```sh
node experiments/clock-settings/replay.mjs
node src/mcp.mjs < experiments/clock-settings/public.jsonl
node src/local-mcp.mjs --allow-local-inputs < experiments/clock-settings/local.jsonl
```

Both cases use UTC+08:00, 110° E, 30.25° N and the `male` cycle setting. These are synthetic examples. Save both settings with each result.

从已安装依赖的仓库根目录运行。两组都固定东经 110°、北纬 30.25°、UTC+08:00，排盘性别参数为 `male`。表中前两行对应存档的 A、B 两侧，后两行各自只把 `midnight` 改成 `false`。所有时间均为合成样例。

| FPX-036 | `solar` | `midnight` | BaZi clock 八字取时 | Day · hour 日柱、时柱 | Zi Wei clock 紫微取时 | Placement 安星日 | Life branch 命宫 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Archived A | false | true | 23:04:00 | 丁酉 · 壬子 | 23:04:00 | 2010-12-13 | 子 |
| Archived B | true | true | 22:29:46 | 丁酉 · 辛亥 | 22:29:47 | 2010-12-13 | 丑 |
| Derived from A | false | false | 23:04:00 | 戊戌 · 壬子 | 23:04:00 | 2010-12-14 | 子 |
| Derived from B | true | false | 22:29:46 | 丁酉 · 辛亥 | 22:29:47 | 2010-12-13 | 丑 |

```sh
node src/cli.mjs case FPX-036
node src/cli.mjs case FPX-048
```

Run all four settings on each input. The first two rows for each ID must reproduce the saved pair. 下列脚本分别用两条换日规则复算，每组前两行应与原始样本一致。

```sh
node --input-type=module <<'JS'
import {readFileSync} from 'node:fs'
import {chart} from './src/index.mjs'
const pairs = readFileSync('data/pairs.jsonl','utf8').trim().split('\n').map(row => JSON.parse(row))
for (const id of ['FPX-036', 'FPX-048']) {
  const p = pairs.find(row => row.id === id)
  for (const midnight of [true, false]) {
    for (const input of [p.a, p.b]) {
      const s = chart({...input, midnight}).summary
      console.log(id, input.solar, midnight, s.baziClock, s.day, s.hour,
                  s.ziweiClock, s.ziweiDate, s.lifeBranch, s.ascendant)
    }
  }
}
JS
```

### Which MCP tool can reproduce each row? · 两个服务各能核对哪些行？

| Request | Where to look in `result.structuredContent` |
| --- | --- |
| [Public MCP](https://github.com/PRCrecluse/fatepal/blob/c22fd58ca1281f4438c2ac7498e4197e5a659023/src/mcp.mjs#L99-L107) · `compare_case` with `{"id":"FPX-036"}` | `left.day`, `right.day`, `left.ziweiDate`, `right.ziweiDate`. Both sides use midnight. 只读工具复算原始 A、B 两侧。 |
| [Local MCP](https://github.com/PRCrecluse/fatepal/blob/c22fd58ca1281f4438c2ac7498e4197e5a659023/src/local-tools.mjs#L173-L185) · `local_chart` with `includeClocks: true` | `summary.day`, `summary.hour`, `summary.lifeBranch`, `clocks.baziClock`, `clocks.ziweiClock`, `clocks.ziweiDate`. Use one call per row. 本机工具每次算一行，显式传入两项设置。 |

For the third row, use these `local_chart` arguments. For row four, set `solar` to `true`. 下面是第三行的参数，复算第四行时只打开 `solar`。

```json
{"input":{"date":"2010-12-13","time":"23:04","gender":"male","longitude":110,"latitude":30.25,"offset":8,"solar":false,"midnight":false},"includeClocks":true}
```

With both switches omitted, the API and Local MCP use apparent solar time and a midnight boundary. The chart reader’s initial form lists apparent solar time and 23:00 first. Opening a saved side loads its settings. Use only a trusted local client, which may keep a record of requests. Keep personal dates out of public prompts and issue reports.

未传开关时，API 和本机 MCP 采用真太阳时、午夜换日。新开表单的首项是真太阳时、子初换日。打开一侧样本后，表单会载入该侧设置。本机客户端可能保存请求，请勿将个人资料贴入公开对话或问题区。

**Citation · 引用**　FatePal contributors, [Chart Pairs 1.0.0, rows 25–48](https://github.com/PRCrecluse/fatepal/blob/c22fd58ca1281f4438c2ac7498e4197e5a659023/data/pairs.jsonl#L25-L48). Recomputed with [Chart Lab 1.5.0 at c22fd58](https://github.com/PRCrecluse/fatepal/blob/c22fd58ca1281f4438c2ac7498e4197e5a659023/src/index.mjs#L58-L96), with additional runs using the 23:00 boundary. Credit [OpenFate and upstream contributors](https://github.com/PRCrecluse/fatepal/blob/c22fd58ca1281f4438c2ac7498e4197e5a659023/NOTICE.md#L23-L29) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). These selected cases test chart conventions. They provide no estimate of prevalence or predictive accuracy.
