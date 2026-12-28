// MIT. Public synthetic fixtures only. Run separately, since iztro itself has global settings.
import assert from 'node:assert/strict'
import { cases } from '../../src/cases.mjs'
import { offsetText } from '../../src/engines.mjs'
import { createZiweiPalaceReader } from '../../src/ziwei-palace.mjs'
import { ziweiTiming, ziweiTimingWindow } from '../../src/ziwei-timing.mjs'
import { calculateZiweiCharts } from '../../vendor/openfate/ziwei-engine/src/index.cjs'
import iztro from '../../vendor/openfate/ziwei-engine/vendor/iztro/lib/index.js'
import table from '../../vendor/openfate/ziwei-engine/vendor/iztro/lib/data/heavenlyStems.js'
import labels from '../../vendor/openfate/ziwei-engine/vendor/iztro/lib/i18n/locales/zh-TW/star.js'

const eq = assert.deepStrictEqual
const ptr = (obj, path) => path.slice(1).split('/').reduce((v, key) => v[key], obj)
const fixtures = cases.flatMap(({ a, b }) => [a, b])
const requests = fixtures.map((p) => ({
  datetime: p.date + 'T' + p.time + ':00' + offsetText(p.offset), longitude: p.longitude,
  gender: p.gender, clock: p.solar ? 'apparent-solar' : 'civil',
  dayBoundary: p.midnight ? 'midnight' : 'zi-23',
}))
const counts = {
  sdkCharts: 0, targetDates: 0, nativeLayers: 0, transformations: 0, birthDateRolls: 0,
  emptyNatalMarks: 0, changedNatalMarks: 0, samePairDifferentSeats: 0,
  leapBirths: 0, childhood: 0, allDaysInSampleYear: 0, stableMonthStarts: 0,
}
const config = iztro.astro.getConfig()
eq([config.algorithm, config.yearDivide, config.ageDivide, config.horoscopeDivide, config.dayDivide],
  ['zhongzhou', 'normal', 'normal', 'normal', 'forward'])
eq(config.mutagens, {})

function native(root) {
  return iztro.astro.bySolar(root.timing.placementDate, root.timing.hourIndex,
    root.input.gender === 'female' ? '女' : '男', true, 'zh-TW')
}

function compare(root, astro, date) {
  const oracle = astro.horoscope(date, 6)
  const { layers, nominalAge } = ziweiTiming(root, date)
  eq(nominalAge, oracle.age.nominalAge)
  const { age, monthly } = layers
  if (age.stem === monthly.stem && age.branch === monthly.branch && age.index !== monthly.index) {
    counts.samePairDifferentSeats++
  }
  for (const [key, layer] of Object.entries(layers)) {
    if (key !== 'natal') {
      const raw = oracle[key]
      eq([layer.index, layer.stem, layer.branch, layer.palaceNames],
        [raw.index, raw.heavenlyStem, raw.earthlyBranch, raw.palaceNames])
      eq(layer.transformations.map((v) => v.star), raw.mutagen)
      if (key === 'decadal') eq(layer.state === 'childhood', raw.name === '童限')
      counts.nativeLayers++
    }
    if (layer.state === 'childhood') counts.childhood++
    eq(layer.palaceNames[layer.index], '命宮')
    eq(ptr(root, layer.seat.ref).branch, layer.seat.branch)
    if (layer.proof.rangeRef) eq(ptr(root, layer.proof.rangeRef), layer.proof.range)
    for (const mark of layer.transformations) {
      eq(ptr(root, mark.starRef), mark.star)
      eq(ptr(root, mark.natalTypeRef), mark.natalType)
      eq(ptr(table, mark.ruleRef), mark.starKey)
      eq(labels.default[mark.starKey], mark.star)
      eq(mark.layerPalace, layer.palaceNames[mark.palaceIndex])
      if (mark.natalType === null) counts.emptyNatalMarks++
      else if (mark.natalType !== mark.type) counts.changedNatalMarks++
      counts.transformations++
    }
  }
  counts.targetDates++
}

for (let start = 0; start < requests.length; start += 96) {
  const batch = await calculateZiweiCharts(requests.slice(start, start + 96))
  for (const [j, root] of batch.entries()) {
    const reader = createZiweiPalaceReader(fixtures[start + j])
    try { eq(reader.root(), root) } finally { reader.close() }
    counts.sdkCharts++
    if (root.timing.rolledDate) counts.birthDateRolls++
    if (root.lunar.isLeap) counts.leapBirths++
    const astro = native(root)
    for (const date of [root.timing.placementDate, '2025-08-08', '2025-08-09', '2026-02-17']) {
      compare(root, astro, date)
    }
  }
}

const [sample] = await calculateZiweiCharts([{
  datetime: '1995-06-15T09:37:00+08:00', gender: 'female', clock: 'civil', dayBoundary: 'midnight',
}])
const span = ziweiTimingWindow(sample, '2025-03-01', '2026-03-01')
const astro = native(sample)
let previous
for (let i = 0; i < span.days; i++) {
  const date = new Date(Date.UTC(2025, 2, 1 + i)).toISOString().slice(0, 10)
  const now = astro.horoscope(date, 6)
  const event = span.events.find((r) => r.date === date)
  if (previous) {
    const changed = ['decadal','age','yearly','monthly'].filter((k) =>
      ['name','index','heavenlyStem','earthlyBranch'].some((v) => previous[k][v] !== now[k][v]))
    eq(event?.changed ?? [], changed)
    if (event && !changed.length) counts.stableMonthStarts++
  }
  previous = now
  counts.allDaysInSampleYear++
}
eq(counts.sdkCharts, 336)
eq(counts.nativeLayers, 5376)
eq(counts.stableMonthStarts, 2)
eq(counts.allDaysInSampleYear, 366)
eq(iztro.astro.getConfig(), config)
console.log(JSON.stringify(counts, null, 2))
