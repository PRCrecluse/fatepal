// MIT. A separate sweep over table edges and both cycle directions.
import assert from 'node:assert/strict'
import { natal } from '../../vendor/openfate/ziwei-engine/src/chart.cjs'
import iztro from '../../vendor/openfate/ziwei-engine/vendor/iztro/lib/index.js'
import { ziweiTiming } from '../../src/ziwei-timing.mjs'
import { ziweiTimingMarkdown } from '../../src/ziwei-timing-text.mjs'

const eq = assert.deepStrictEqual
const counts = { charts: 0, dates: 0, smallMissing: 0, decadeMissing: 0, childhood: 0, renderings: 0 }
const limits = new Set(), classes = new Set(), branches = new Set()
for (let year = 1901; year <= 1912; year++) {
  for (const gender of ['female','male']) {
    const label = year + '-06-15'
    const n = natal({ datetime: label + 'T09:37:00+08:00', gender, dayBoundary: 'midnight', clock: 'civil' })
    const oracle = iztro.astro.bySolar(label, 5, gender === 'female' ? '女' : '男', true, 'zh-TW')
    counts.charts++
    classes.add(n.fiveElementsClass)
    for (let age = 1; age <= 126; age++) {
      const date = (year + age - 1) + '-07-01'
      const view = ziweiTiming(n, date), target = oracle.horoscope(date, 6)
      branches.add(view.layers.natal.branch)
      eq([target.age.nominalAge, view.nominalAge], [age, age])
      counts.dates++
      for (const key of ['decadal','age','yearly','monthly']) {
        const a = view.layers[key], b = target[key]
        if (b.index < 0) {
          assert(['decadal','age'].includes(key))
          eq(a.state, 'outside-table')
          eq([a.index, a.stem, a.branch, a.transformations, a.seat, a.palaceNames], Array(6).fill(null))
          assert(age > a.limit)
          if (key === 'age') counts.smallMissing++
          else counts.decadeMissing++
          limits.add(a.limit)
        } else {
          eq([a.index, a.stem, a.branch, a.palaceNames], [b.index, b.heavenlyStem, b.earthlyBranch, b.palaceNames])
          eq(a.transformations.map((x) => x.star), b.mutagen)
          eq(a.state === 'childhood', b.name === '童限')
          if (a.state === 'childhood') counts.childhood++
        }
      }
      for (const language of ['en','zh-CN','zh-TW']) {
        const md = ziweiTimingMarkdown(view, language)
        assert(!/undefined|NaN|\[object Object\]/.test(md))
        counts.renderings++
      }
    }
  }
}
eq([classes.size, branches.size], [5, 12])
eq([...limits].sort((a, b) => a - b), [120,121,122,123,124,125])
eq(counts, { charts: 24, dates: 3024, smallMissing: 144, decadeMissing: 72, childhood: 72, renderings: 9072 })
console.log(JSON.stringify({ ...counts, classes: [...classes], birthBranches: [...branches] }, null, 2))
