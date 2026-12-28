# Why can two Zi Wei layers share a pair and give Tai Yin different palace names?

On **2025-08-08**, the small limit and the monthly layer in this synthetic chart both read **癸未**. Each assigns **Ke (科)** to Tai Yin (太陰) at natal index 11. The small limit calls that position **Travel**. The monthly layer calls it **Inner life**. The star is in one place. Each layer starts its own Life palace at a different index and counts around the same ring.

Run the [worked example](../examples/ziwei-timing.mjs) from the repository root with Node 20 or later and the locked packages installed. No account, model, personal details or current clock are needed.

```sh
node examples/ziwei-timing.mjs en
node examples/ziwei-timing.mjs zh-CN
node examples/ziwei-timing.mjs zh-TW
node examples/ziwei-timing.mjs --json
```

## Check a single date

The synthetic input uses 1995-06-15 at 09:37 UTC+08:00, a civil clock, midnight rollover and the female cycle direction. The natal lunar date is month 5, day 18. On the fifteenth day of leap month 6 in 2025, nominal age is 2025 − 1995 + 1 = 31.

| Layer | Stem and branch | Life starts at | Natal palace at that index | Tai Yin at index 11 |
| --- | --- | ---: | --- | --- |
| Natal | 乙亥 | 11 | Life, 丑 | Ji in Life |
| Decade | 己卯 | 1 | Inner life, 卯 | No mark from 己 |
| Small limit | 癸未 | 5 | Travel, 未 | Ke in Travel |
| Year | 乙巳 | 3 | Career, 巳 | Ji in Wealth |
| Month | 癸未 | 9 | Partnership, 亥 | Ke in Inner life |

**Read the pair and the location separately.** The first character of 癸未 selects the four carriers. The second character 未 need not equal the branch at the monthly Life position. Here that position is 亥. Even the natal pair uses the birth year, while the natal Life palace sits at 丑.

1. The decade covers nominal ages 26–35. Read `/palaces/1/decadeAges` on the raw natal document.
2. For a birth year ending in 亥, small-limit age one begins at 丑, index 11. The female direction steps back 30 places at age 31. Wrapping `11 − 30` around 12 gives index 5.
3. The year branch 巳 gives index 3. Count palace indices from 寅 at 0 and hour indices from 子 at 0. The month calculation is `(year index − effective birth month + birth hour index + effective target month) mod 12`. Here `(3 − 5 + 5 + 6) mod 12 = 9`. The month numbers start at 1.
4. For 癸 the carriers in Lu, Quan, Ke, Ji order are Po Jun [8], Ju Men [1], Tai Yin [11] and Tan Lang [0]. The same natal indices are used throughout.

| Evidence | Document root | JSON Pointer | Value |
| --- | --- | --- | --- |
| Natal star | `openfate-ziwei-natal/1` | `/palaces/11/majorStars/1/name` | `太陰` |
| Birth-year mark | Same natal document | `/palaces/11/majorStars/1/transformation` | `忌` |
| Ke for 癸 | [Stem table](../vendor/openfate/ziwei-engine/vendor/iztro/lib/data/heavenlyStems.js) module exports | `/heavenlyStems/guiHeavenly/mutagen/2` | `taiyinMaj` |
| Star key to label | [Traditional Chinese star labels](../vendor/openfate/ziwei-engine/vendor/iztro/lib/i18n/locales/zh-TW/star.js) module exports | `/default/taiyinMaj` | `太陰` |
| Two palace labels | `fatepal-ziwei-timing/1` | `/layers/age/palaceNames/11` and `/layers/monthly/palaceNames/11` | `遷移` and `福德` |

A star can have `natalType: null` and still receive a moving mark. The original value is left intact. A reading that borrows names from the opposite palace does not relocate a carrier.

## Follow the boundary through a leap month

The interval 2025-07-24 through 2025-08-24 covers 32 calendar labels. The calculation checks all 32. With `split-halves`, days 1–15 of a leap month keep its number. From day 16, add one. This applies separately to the birth month and target month.

| Gregorian date | Lunar boundary | Effective month | Monthly pair and Life index | Layers changed since yesterday |
| --- | --- | ---: | --- | --- |
| 2025-07-24 | Month 6, day 30 | 6 | 癸未 [9] | Start of the interval |
| 2025-07-25 | Leap month 6, day 1 | 6 | 癸未 [9] | None |
| 2025-08-09 | Leap month 6, day 16 | 7 | 甲申 [10] | Month |
| 2025-08-23 | Month 7, day 1 | 7 | 甲申 [10] | None |

Two other checks help separate calendar events from changes in the chart.

- On 2026-02-16 this chart still has age 31 and year 乙巳. On Lunar New Year, 2026-02-17, it has age 32 and year 丙午. The small limit, year and month change. The decade stays at index 1.
- Change only the synthetic birth year to 1994. On 1995-01-31 the childhood period gives way to the first decade. Both rows are 丁丑 at index 11. Only `status` records this change within the decade layer.

## Use another chart

```js
import { createZiweiPalaceReader } from './src/ziwei-palace.mjs'
import { ziweiTiming, ziweiTimingWindow } from './src/ziwei-timing.mjs'
import { ziweiTimingMarkdown } from './src/ziwei-timing-text.mjs'

const reader = createZiweiPalaceReader({
  date: '1995-06-15', time: '09:37', offset: 8, longitude: 120, latitude: 30.25,
  gender: 'female', solar: false, midnight: true,
})
try {
  const natal = reader.root()
  const day = ziweiTiming(natal, '2025-08-08')
  const span = ziweiTimingWindow(natal, '2025-07-24', '2025-08-24')
  console.log(ziweiTimingMarkdown(day, 'en'))
  console.log(span.events.map(({ date, kind, changed }) => ({ date, kind, changed })))
} finally {
  reader.close()
}
```

Use a trusted, unmodified `openfate-ziwei-natal/1` from the reader or `await calculateZiweiChart(input)`. The summary at `chart(input).systems.ziwei.chart` lacks required fields. The timing module checks placement, period ranges and star references. It cannot authenticate an arbitrary document. It uses static tables and the locked lunar calendar package without changing global iztro settings. Bundle the modules with their existing dependencies for a browser.

- Supply an **effective Gregorian date** in `YYYY-MM-DD` form from 1900-01-31 through 2099-12-31, on or after the natal `timing.placementDate`. Resolve any local time, solar correction and date rollover before selecting a target label. No timezone or instant is inferred. The calculation does not tell whether a particular local clock reading existed. It omits daily and hourly layers.
- `ziweiTiming` reports the natal, decadal, small-limit (`age`), yearly and monthly layers. `seat.ref`, `proof.rangeRef`, `starRef` and `natalTypeRef` point into the natal document. `ruleRef` points into the stem table. `overlaps` reports pairs sharing a stem or seat. Having the same stem does not require identical branches.
- `ziweiTimingWindow` accepts 1–366 inclusive dates and returns the first and last snapshots plus a compact list of boundaries. Each event compares adjacent dates. `seats` tracks Life indices, `transformations` tracks the stems that select the four carriers, and `status` tracks childhood, ordinary availability and the table limit. `changed` also catches a change of branch. `endpointChanges` compares just the first and last dates. Reopen any event date with `ziweiTiming` to inspect all four carriers.
- The `normal` profile uses Lunar New Year for both nominal age and the annual pair. `same-month` natal charts are rejected because the reference monthly calculation adds one on leap days 16 onward even for the birth month. Invalid dates, windows, unsupported leap settings, dates before placement and inconsistent charts raise `ZiweiTimingError` with codes `DATE`, `WINDOW`, `LEAP_MODE`, `BEFORE_PLACEMENT` and `NATAL` respectively.
- The small-limit table ends at nominal age 120. Twelve decade rows end at ages 121–125 depending on the chart. A missing row returns `outside-table`, its limit and null positions and marks. Other layers remain usable. [The verification notes](../experiments/ziwei-timing/README.md) explain how this differs from the reference defaults.

Keep the raw document private. Even derived dates, nominal age, hour indices and positions can identify a chart. The checks document a traditional calculation and cannot establish that a future event will occur.

## 简体中文 · 同是癸未，太阴为什么落在两个不同的宫位？

运行 `node examples/ziwei-timing.mjs zh-CN`。合成女盘采用 1995-06-15 09:37、东八区民用时间、零点换日。到 2025-08-08，农历闰六月十五，虚岁 31。大限在原盘下标 1，覆盖虚岁 26–35。小限与流月都是癸未，按癸干查表，两层都由破军化禄、巨门化权、太阴化科、贪狼化忌。

**四化相同，起命宫的位置不同。** 小限从下标 5 起命宫，流月从下标 9 起命宫。原盘下标 11 的太阴在小限对应迁移，在流月对应福德。原盘 `/palaces/11/majorStars/1/transformation` 的值仍是 `忌`。流月化科的依据是天干表 `/heavenlyStems/guiHeavenly/mutagen/2`，两个字段分属不同的资料来源。

宫位从寅记 0，时辰从子记 0，农历月份从 1 起算。把流年命宫下标减去折算后的生月，再加出生时辰序号和折算后的目标月，得到 `(3 − 5 + 5 + 6) mod 12 = 9`。闰月的前十五天沿用本月，十六起按下月计，生月和目标月各算一次。7 月 25 日闰六月初一四层都没变，8 月 9 日闰六月十六流月改为甲申、下标 10，8 月 23 日七月初一又没有换层。

传入原盘和已确定换日的公历日期。支持 1900-01-31 至 2099-12-31，目标日期不得早于原盘排盘日。窗口含首尾，最多 366 天。这里按农历新年换虚岁和流年，仅支持 `split-halves`。小限表到虚岁 120，大限表随局数到 121–125，超出哪层就留空哪层。日期和宫位也可能让人辨认出命盘，请谨慎分享。结果仅供核对排盘规则，不能据此预测事件。

## 繁體中文 · 同樣是癸未，為什麼太陰對應不同的宮位？

執行 `node examples/ziwei-timing.mjs zh-TW`。這張模擬女命盤採用 1995-06-15 09:37、UTC+08:00 的當地標準時間，於午夜換日。2025-08-08 是農曆閏六月十五，虛歲 31。原盤索引 1 的大限涵蓋虛歲 26–35。小限和流月同為癸未，依癸干查表，兩層都是破軍化祿、巨門化權、太陰化科、貪狼化忌。

**兩層的四化相同，命宮起點不同。** 小限從索引 5 起命宮，流月從索引 9 起命宮。太陰一直在原盤索引 11，在小限對應遷移，在流月則對應福德。原盤 `/palaces/11/majorStars/1/transformation` 仍記載 `忌`。流月化科可在天干表 `/heavenlyStems/guiHeavenly/mutagen/2` 查到依據，兩筆資料各有出處。

宮位從寅編為 0，時辰從子編為 0，農曆月份從 1 起算。以流年命宮索引減去換算後的生月，再加上出生時辰序號與換算後的目標月，得到 `(3 − 5 + 5 + 6) mod 12 = 9`。閏月前十五天沿用當月，十六日起按下個月計算，生月和目標月分別換算。7 月 25 日閏六月初一，四層都沒有改變。8 月 9 日閏六月十六，流月轉為甲申，索引改為 10。8 月 23 日七月初一，四層依然維持前一天的結果。

請傳入完整原盤與已確定換日的西曆日期。範圍為 1900-01-31 至 2099-12-31，目標日期不得早於原盤的排盤日。起訖日都計入，最多查 366 天。此處以農曆新年為虛歲及流年的分界，僅支援 `split-halves`。小限表列至虛歲 120，大限表依局數列至 121–125，超出範圍的那一層留空。日期與宮位仍可能讓人辨認出命盤，分享前請留意隱私。結果僅供核對排盤規則，無法據此預測事件。

## Credits

FatePal contributors created the comparisons, examples and explanations. The [source and verification notes](../experiments/ziwei-timing/README.md) identify the work by OpenFate Engineering, SylarLong and 6tail. Software is [MIT](../LICENSE). Examples and original explanatory text are [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Retain [the repository credits](../NOTICE.md) and the original notices.
