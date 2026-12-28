import { readAll } from '../src/engines.mjs'
import { readCorpusSample } from '../node_modules/@openfate/bazi-engine/dist/corpus.mjs'
import zi from '../vendor/openfate/ziwei-engine/src/index.cjs'
import assert from 'node:assert/strict'
const base = {
  gender: 'female',
  offset: 8,
  longitude: 120,
  latitude: 30.25,
  date: '1991-10-09',
  time: '08:30',
  solar: true,
  midnight: false,
}
const rows = [
  base,
  { ...base, time: '10:30' },
  { ...base, time: '23:55', date: '2024-02-29', midnight: true, solar: false },
  { ...base, time: '23:55', date: '2024-02-29', midnight: false, solar: false },
  { ...base, offset: 5.75, longitude: 85.324, latitude: 27.717, date: '2024-02-04', time: '14:11' },
  {
    ...base,
    offset: -4,
    longitude: -73.99,
    latitude: 40.74,
    date: '1995-06-15',
    time: '08:05',
    gender: 'male',
  },
  { ...base, offset: 9, longitude: 139.65, latitude: 35.64, date: '1980-02-09', time: '20:10' },
  { ...base, date: '1901-01-01', time: '00:00' },
  { ...base, date: '2098-12-31', time: '23:59' },
]
let linkCount = 0
const reports = rows.map((p) => readAll(p))
for (const group of reports)
  for (const { chapters, chart } of group) {
    assert.equal(chapters.length, 13)
    for (const ch of chapters) {
      const refs = ch.refs ?? ch.evidence
      assert(refs.length && ch.title)
      assert(!/undefined|NaN/.test(JSON.stringify(ch)))
      for (const ref of refs) {
        const target = ref
          .slice(1)
          .split('/')
          .reduce((o, k) => o?.[k], chart)
        assert(target !== undefined, ref)
        linkCount++
      }
    }
  }
for (const [i, inp] of rows.slice(0, 2).entries()) {
  const id = inp.date + 'T' + inp.time + ':00+08:00/' + inp.gender
  const original = readCorpusSample(id),
    [b, z] = reports[i]
  assert.equal(b.chart.fourPillars, original.chart.fourPillars)
  assert.deepEqual(
    b.chapters,
    Object.entries(original.chapters).map(([id, o]) => ({ id, ...o })),
  )
  const ziOriginal = await zi.calculateZiweiChart({
    datetime: id.split('/')[0],
    gender: inp.gender,
    clock: 'apparent-solar',
    dayBoundary: 'zi-23',
    longitude: inp.longitude,
  })
  assert.deepEqual(
    { chart: z.chart, chapters: z.chapters, edition: z.edition },
    zi.readZiweiChart(ziOriginal),
  )
}
assert.notEqual(reports[2][0].chart.pillars.day.ganZhi, reports[3][0].chart.pillars.day.ganZhi)
for (const bad of [
  { date: '2023-02-29' },
  { time: '24:15' },
  { offset: 15 },
  { latitude: 91 },
  { longitude: 181 },
])
  assert.throws(() => readAll({ ...base, ...bad }))
console.log('inputs', rows.length, 'chapters', rows.length * 39, 'refs', linkCount)

for (const group of reports) {
  assert.deepEqual(
    group.map((r) => r.patterns.length),
    [28, 83, 36],
  )
  for (const r of group) {
    assert.equal(new Set(r.patterns.map((p) => p.id)).size, r.patterns.length)
    for (const p of r.patterns)
      assert(
        p.name &&
          (p.reading || p.description) &&
          ['match', 'review', 'outside', 'matched', 'needs-input', 'miss'].includes(p.status),
        p.id + ' ' + p.status,
      )
  }
}
console.log('pattern decisions', rows.length * 147)
