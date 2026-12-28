# 紫微斗数的空宫为什么也有四化？

[English](ziwei-palace.md) · [单宫查询模块](../src/ziwei-palace.mjs) · [合成示例](../examples/ziwei-palace.mjs)

看 **FPX-018 的 B 盘**。官禄宫无主星，宫内仍有文昌化科。中文解读借对宫夫妻宫的天机、天梁来读。天机化权仍在夫妻宫。核对这两处四化，先看星曜原来落在哪一宫。

## 同一时刻，换日后借哪一宫？

在装好[锁定依赖](api.md)的源码根目录，用 Node.js 20 或更高版本运行下列命令。

```sh
node examples/ziwei-palace.mjs Career FPX-018 a
node examples/ziwei-palace.mjs --full Career FPX-018 b
node examples/ziwei-palace.mjs 10 FPX-002 b
```

[FPX-018](../data/pairs.jsonl) 两盘都用 2016 年 6 月 19 日 23:36 的当地民用时间，UTC+08:00。只改换日时刻。两盘官禄宫都在戌，原盘索引为 8。

| 换日约定 | 安星日期 | 官禄宫原有主星 | 官禄宫章节取用的主星 |
| --- | --- | --- | --- |
| A 盘，午夜换日 | 6 月 19 日 | 破军 | 本宫破军 |
| B 盘，23 时换日 | 6 月 20 日 | `[]` | 借对宫夫妻宫的天机、天梁，来源索引为 2 |

查看 B 盘 `evidence.fields`。`/palaces/8/minorStars/0/transformation` 的值为「科」，`/palaces/2/majorStars/0/transformation` 的值为「權」。`transformations` 只列出所选四宫内的四化。每条记录的 `pointer` 指向原盘四化表中的这一行，`ref` 指回对应星曜的四化字段。

这里的 `empty` 只看 `majorStars` 是否为空。[逐宫测试](../test/ziwei-palace.test.mjs) 将 168 对公开合成盘的两侧各算一次，共核对 336 × 12 = 4,032 宫。670 宫无主星，其中 669 宫仍有辅星或杂曜，15 宫还有本宫四化。第三条命令可查到唯一三组星曜都为空的例子，即 FPX-002 B 盘的夫妻宫。这些数字只描述本组样本。

## 09:37 的迁移宫向哪里借星？

下面使用[合成请求 7 和 17](../examples/local-mcp.jsonl) 的同一组输入。第 17 条请求按命宫原有的两颗主星判定 `lights-together`（日月同臨）成立。

```sh
node --input-type=module <<'JS'
import { createZiweiPalaceReader } from './src/ziwei-palace.mjs'
const reader = createZiweiPalaceReader({
  date: '1995-06-15', time: '09:37', offset: 8, gender: 'female',
  longitude: 120, latitude: 30, solar: false, midnight: false
})
try {
  const view = reader.read('迁移宫')
  console.log(view.base.index, view.base.empty, view.base.auxiliaryStars.length)
  console.log(view.reading.mode, view.reading.sourcePointer, view.reading.names.join(' '))
  console.log(reader.read('命宮').trines.map(p => p.index).join(' '))
} finally {
  reader.close()
}
JS
```

输出依次为 `5 true 5`、`borrow /palaces/11/majorStars 太陽 太陰`、`3 7`。迁移宫在未，无主星，仍有 5 颗杂曜。章节借丑位命宫的太阳、太阴来读。原盘给这两颗星标的 `brightness` 分别是「不」和「廟」。字段值为 `null` 时，保留原盘未给标记的状态。

- **三方四正**由本宫 `base`、对宫 `opposite` 和两个三合宫 `trines` 组成。各宫分别列出主星 `majorStars`、辅星 `minorStars`、杂曜 `auxiliaryStars`。命宫索引为 11，加 6、4、8 后各自对 12 取余，得到 5、3、7。原盘三合宫先列官禄、后列财帛，按宫名推算的 `directions()` 顺序相反，两宫相同。
- **借星**只体现在所选宫位的中文章节 `reading` 中。`seat` 取本宫主星，`borrow` 借对宫主星。要查另一宫如何取星，直接读那一宫。`reader.list()` 列出宫名、英文名和从 0 起算的原盘索引。身宫是标记，可选取 `isBody` 为 `true` 的宫位。
- 只查一次可调用 `ziweiPalaceEvidence(input, '命宮')`。使用[自设输入](api.md#reproduce-a-chart)时，先核实当地时区。遇到回拨，须有独立依据才能选定其中一次。`solar` 和 `midnight` 默认都为 `true`，上例明确都设为 `false`。
- `--full` 列出原始字段路径。起点是相同输入的 `reader.root()`，即 `openfate-ziwei-natal/1` 完整原盘。原盘含出生资料，衍生结果也应保密。`close()` 释放读取器持有的引用，已返回的副本仍由调用方保管。

本例采用当前版本的中州派安星及闰月分半口径，核对 [OpenFate 排盘](../vendor/openfate/ziwei-engine/src/chart.cjs)和[章节规则](../vendor/openfate/ziwei-engine/src/readings.cjs)。其他流派口径可能不同。复算只验证软件行为，不能证明预测效力。FatePal 贡献者编写查询与测试。请保留 [OpenFate 和 iztro 的来源说明](../NOTICE.md)。代码采用 [MIT](../LICENSE)，改编示例采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。
