import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { chart } from '../src/index.mjs'
import western from '../vendor/openfate/astrology-engine/src/index.cjs'
import { compareHouses, HouseError, locateLongitude, traceBody } from '../experiments/house-comparison/index.mjs'
import { example, samples } from '../experiments/house-comparison/samples.mjs'

const read = name => JSON.parse(readFileSync(new URL('../experiments/house-comparison/' + name, import.meta.url)))
const taipei = read('example.json')
const instant = read('instant.json')
const wrap = x => ((x % 360) + 360) % 360
const cusps = first => Array.from({ length: 12 }, (_, i) => ({ house: i + 1, longitude: wrap(first + i * 30) }))
const at = (report, path) => path.slice(1).split('/').reduce((row, name) => row[name], report)
const fail = code => error => error instanceof HouseError && error.code === code && !error.message.includes('private-marker')

test('the same Taipei moment puts Venus and Pluto in different houses', () => {
  const r = compareHouses(taipei)
  assert.equal(r.chart.instant, '2024-04-08T18:00:00.000Z')
  assert.deepEqual(r.chart, western.calculateWesternChart(taipei))
  assert.deepEqual(r.comparison, western.compareWesternHouses(taipei))
  assert.equal(r.chart.policy.houseSystem, 'whole-sign')
  assert.equal(r.chart.policy.orbDegrees, 6)
  assert.equal(r.changes.changedCount, 2)
  assert.equal(r.changes.unchangedCount, 8)
  assert.equal(r.changes.changedCusps, 12)
  assert.deepEqual(r.changes.changed.map(c => [c.body, c.from, c.to]), [['Venus', 3, 2], ['Pluto', 1, 12]])
  const v = traceBody(r, 'Venus')
  assert.equal(v.longitude, at(r, v.longitudeRef))
  assert.equal(v.ascendant, at(r, v.ascendantRef))
  assert.equal(v.wholeSign.interval.startInclusive, 0)
  assert(v.equal.interval.startInclusive > 337 && v.equal.interval.endExclusive < 8)
  assert.equal(v.equal.interval.startInclusive, at(r, v.equal.interval.startRef))
  assert.equal(v.equal.interval.endExclusive, at(r, v.equal.interval.endRef))
  assert.equal(v.equal.house, at(r, v.equal.houseRef))
  assert.deepEqual(r.changes.precisionNotes, [])
})

test('without a place only the geocentric chart is available', () => {
  const r = compareHouses(instant)
  const located = compareHouses(taipei)
  assert.equal(r.mode, 'geocentric')
  assert.deepEqual(r.chart.input, instant)
  assert.equal(r.chart.policy.houseSystem, null)
  assert.equal(r.chart.angles, null)
  assert.deepEqual(r.chart.houses, [])
  assert.deepEqual([r.readerChart, r.comparison, r.changes], [null, null, null])
  assert.equal(r.chart.positions.length, 10)
  assert.deepEqual(r.chart.positions, located.chart.positions.map(p => ({ ...p, house: null })))
  assert.deepEqual(r.chart.aspects, located.chart.aspects)
  assert.deepEqual(traceBody(r, 'Moon'), {
    body: 'Moon', longitude: r.chart.positions[1].longitude, longitudeRef: '/chart/positions/1/longitude',
  })
  assert.deepEqual(compareHouses({ datetime: r.chart.instant }), r)
  assert.equal(compareHouses({ ...instant, latitude: 0, longitude: 0 }).mode, 'located')
})

test('the original reader fields are preserved for changing and stable examples', () => {
  const cases = samples()
  assert.equal(cases.length, 336)
  for (const [id, expected] of [['FPX-001-A', 10], ['FPX-007-A', 0]]) {
    const item = cases.find(c => c.id === id)
    const r = compareHouses(example(id))
    assert.deepEqual(r.readerChart, chart(item.input).systems.western.chart)
    assert.equal(r.changes.changedCount, expected)
    assert.equal(r.changes.changedCusps, 12)
  }
})

test('the date line changes the calendar label without changing the instant', () => {
  const a = compareHouses({ datetime: '2024-01-01T00:25+14:00', latitude: 5, longitude: 180 })
  const b = compareHouses({ datetime: '2023-12-31T00:25-10:00', latitude: 5, longitude: -180 })
  assert.equal(a.chart.instant, '2023-12-31T10:25:00.000Z')
  assert.equal(a.chart.instant, b.chart.instant)
  assert.deepEqual(a.chart.positions, b.chart.positions)
  assert.deepEqual(a.comparison.positions, b.comparison.positions)
  assert(Math.abs(a.chart.angles.ascendant - b.chart.angles.ascendant) < 1e-9)
})

test('zero, 360 and every exact cusp start their own intervals', () => {
  for (const first of [0, 30, 300, 307.75]) {
    const rings = cusps(first)
    assert.deepEqual(locateLongitude(0, rings), locateLongitude(360, rings))
    for (const p of rings) {
      const here = locateLongitude(p.longitude, rings)
      assert.equal(here.intervalHouse, p.house)
      assert.equal(here.onCusp, true)
      assert.equal(locateLongitude(wrap(p.longitude - 0.000001), rings).intervalHouse, p.house === 1 ? 12 : p.house - 1)
      assert.equal(locateLongitude(wrap(p.longitude + 0.000001), rings).intervalHouse, p.house)
    }
  }
})

test('a synthetic longitude equal to a stored fractional cusp exposes subtraction error', () => {
  // Start from FPX-001-A's raw ascendant. The engine normalizes each cusp separately.
  const rings = cusps(237.918893351971)
  assert.equal(rings[0].longitude, 237.91889335197106)
  assert.equal(rings[5].longitude, 27.918893351971008)
  const on = locateLongitude(rings[5].longitude, rings)
  assert.equal(on.arcDegrees, 149.99999999999994)
  assert.equal(on.formulaHouse, 5)
  assert.equal(on.intervalHouse, 6)
  assert(on.disagreement && on.onCusp)
  assert.equal(locateLongitude(359.99999999999994, cusps(0)).intervalHouse, 12)
})

test('a rising sign crossing 0 degrees moves the whole-sign origin by one sign', () => {
  const point = { ...instant, latitude: 0 }
  const near = 162.51604974488896
  const left = compareHouses({ ...point, longitude: near - 0.00001 })
  const right = compareHouses({ ...point, longitude: near + 0.00001 })
  assert(left.chart.angles.ascendant > 359.999)
  assert(right.chart.angles.ascendant < 0.001)
  assert.equal(left.comparison.wholeSignCusps[0].longitude, 330)
  assert.equal(right.comparison.wholeSignCusps[0].longitude, 0)
  for (const r of [left, right]) {
    const first = r.comparison.equalCusps[0].longitude
    assert.equal(first, wrap(r.chart.angles.ascendant))
    assert(Math.abs(first - r.chart.angles.ascendant) < 1e-10)
  }
})

test('identical four-decimal displays can hide a change in the equal house', () => {
  const point = { ...instant, latitude: 0 }
  const center = 166.5794390492573
  const left = compareHouses({ ...point, longitude: center - 0.000001 })
  const right = compareHouses({ ...point, longitude: center + 0.000001 })
  assert.deepEqual(left.readerChart.ascendant, right.readerChart.ascendant)
  assert.equal(traceBody(left, 'Venus').equal.house, 1)
  assert.equal(traceBody(right, 'Venus').equal.house, 12)
  for (const r of [left, right]) {
    const t = traceBody(r, 'Venus')
    assert.equal(t.wholeSign.house, 1)
    assert.equal(t.equal.nearCusp, true)
    assert(r.changes.precisionNotes.some(p => p.body === 'Venus' && p.system === 'equal'))
  }
})

test('a machine-precision case preserves the reported house and the interval check separately', () => {
  const r = compareHouses({ ...instant, latitude: 0, longitude: 152.57339343373923 })
  const t = traceBody(r, 'Moon')
  assert(t.equal.nearestCuspDegrees < 1e-9)
  assert.equal(t.equal.house, r.comparison.positions[1].equalHouse)
  const flag = r.changes.precisionNotes.find(x => x.body === 'Moon' && x.system === 'equal')
  assert.equal(flag.reportedHouse, t.equal.house)
  assert.equal(flag.intervalHouse, t.equal.intervalHouse)
})

test('native Western date bounds and complete input validation', () => {
  assert.equal(compareHouses({ datetime: '1900-01-01T00:00+14:00' }).chart.instant, '1899-12-31T10:00:00.000Z')
  assert.equal(compareHouses({ datetime: '2099-12-31T23:59:59-14:00' }).chart.instant, '2100-01-01T13:59:59.000Z')
  for (const datetime of ['2024-12-01T12:00', '2023-02-29T13:00Z', '2024-01-01T24:00Z',
    '2024-01-01T00:00:60Z', '2024-01-01T00:00-00:00', '2024-01-01T00:00+14:01',
    '2024-01-01T00:00:00.001Z', '1899-12-31T23:59Z', '2100-01-01T00:00Z', 'private-marker']) {
    assert.throws(() => compareHouses({ datetime }), fail('TIME'))
  }
  for (const data of [{ latitude: 0 }, { longitude: 0 }, { latitude: 90, longitude: 0 },
    { latitude: -90, longitude: 179 }, { latitude: 22, longitude: -181 }, { latitude: 0, longitude: NaN },
    { latitude: null, longitude: null }, { latitude: undefined, longitude: undefined }]) {
    assert.throws(() => compareHouses({ ...instant, ...data }), fail('LOCATION'))
  }
  for (const data of [null, [], {}, { ...instant, timeZone: 'private-marker' }, { ...instant, houseSystem: 'equal' }]) {
    assert.throws(() => compareHouses(data), fail('FIELDS'))
  }
  assert.throws(() => traceBody(compareHouses(instant), 'private-marker'), fail('BODY'))
  assert.throws(() => example('private-marker'), fail('CASE'))
  assert.throws(() => locateLongitude(-1, cusps(0)), fail('LONGITUDE'))
  assert.throws(() => locateLongitude(0, []), fail('CUSPS'))
  assert.throws(() => locateLongitude(0, Array(12)), fail('CUSPS'))
  const invalid = cusps(0)
  invalid[3].longitude += 1
  assert.throws(() => locateLongitude(0, invalid), fail('CUSPS'))
})
