# How can an empty Zi Wei palace have a transformation?

[简体中文](ziwei-palace.zh-CN.md) · [Palace reader](../src/ziwei-palace.mjs) · [Synthetic examples](../examples/ziwei-palace.mjs)

In **FPX-018 B**, the Career palace (官祿) has no principal stars. It still contains Wen Chang with Hua Ke (文昌化科). The Chinese chapter borrows two principal star names from the opposite palace. One of those stars, Tian Ji, carries Hua Quan (天機化權) **in the opposite palace**. The two transformations have different sources.

## Check the two placements

Use Node.js 20 or later and the installed [project dependencies](api.md). Run from the repository root.

```sh
node examples/ziwei-palace.mjs Career FPX-018 a
node examples/ziwei-palace.mjs --full Career FPX-018 b
node examples/ziwei-palace.mjs 10 FPX-002 b
```

[FPX-018](../data/pairs.jsonl) keeps 19 June 2016 at 23:36, UTC+08:00, and uses civil time. Only the day boundary changes. Both charts put Career at 戌, index 8.

| Calculation | Day used to place stars | Principal stars in Career | Names used by the Career chapter |
| --- | --- | --- | --- |
| A · midnight | 19 June | 破軍 | Po Jun (破軍) from Career |
| B · 23:00 | 20 June | `[]` | Tian Ji and Tian Liang (天機、天梁) from Partnership, index 2 |

In B, find `/palaces/8/minorStars/0/transformation` in `evidence.fields`. Its value is 科. The value at `/palaces/2/majorStars/0/transformation` is 權. `transformations` lists only the four selected positions. Each `pointer` identifies the original row. Its `ref` leads back to the star field.

Here `empty` means `majorStars` is empty. The [test](../test/ziwei-palace.test.mjs) checks 12 palaces on each of 336 synthetic chart sides. Of 4,032 selections, 670 have no principal stars. Of those, 669 retain other stars and 15 have a local transformation. The third command shows the one remaining case, Partnership in FPX-002 B, with all three star lists empty. These counts describe the selected inputs only.

## Follow one chapter back to the chart

This is the 09:37 input in [sample requests 7 and 17](../examples/local-mcp.jsonl). Request 17 matches `lights-together` on the two principal stars in Life.

```sh
node --input-type=module <<'JS'
import { createZiweiPalaceReader } from './src/ziwei-palace.mjs'
const reader = createZiweiPalaceReader({
  date: '1995-06-15', time: '09:37', offset: 8, gender: 'female',
  longitude: 120, latitude: 30, solar: false, midnight: false
})
try {
  const view = reader.read('Travel')
  console.log(view.base.index, view.base.empty, view.base.auxiliaryStars.length)
  console.log(view.reading.mode, view.reading.sourcePointer, view.reading.names.join(' '))
  console.log(reader.read('Life').trines.map(p => p.index).join(' '))
} finally {
  reader.close()
}
JS
```

The three lines print `5 true 5`, `borrow /palaces/11/majorStars 太陽 太陰` and `3 7`. Travel at 未 keeps five auxiliary stars. Its chapter refers to the Sun and Moon in Life at 丑. The natal chart records their `brightness` as `不` and `廟`. Keep these labels as supplied. A `null` value means the engine supplied no label.

- `base`, `opposite` and `trines` form the four positions (三方四正). Each retains its own `majorStars`, `minorStars` and `auxiliaryStars`. From index 11, adding 6, 4 and 8 modulo 12 gives 5, 3 and 7. The chart lists Career before Wealth here. The name-based `directions()` helper lists the same two in reverse order.
- `reading` describes only the selected Chinese chapter. `seat` uses local principal stars and `borrow` uses the opposite palace’s names. Read another palace directly to inspect its chapter. `reader.list()` returns the Chinese names, English labels and zero-based indices. Body is a marker (`isBody`). Choose the palace carrying it.
- Use `ziweiPalaceEvidence(input, '命宮')` for one call. For [custom inputs](api.md#reproduce-a-chart), resolve the time zone and any repeated minute independently. Both clock switches default to `true`. The example above explicitly sets both to `false`.
- `--full` includes the evidence pointers. Resolve them against `reader.root()` for the same input, the full `openfate-ziwei-natal/1` document. The root contains birth details. Keep it private, along with derived results. Closing a reader releases its references. Copies already returned remain with you.

This checks the installed [OpenFate placements](../vendor/openfate/ziwei-engine/src/chart.cjs) and [chapter rules](../vendor/openfate/ziwei-engine/src/readings.cjs) for the Zhongzhou profile with leap months split in halves. Other conventions may differ. The exercise tests software behavior and cannot establish predictive validity. FatePal contributors added the local comparison and tests. See [credits](../NOTICE.md) for OpenFate and iztro, [MIT](../LICENSE) for code and [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) for adapted examples.
