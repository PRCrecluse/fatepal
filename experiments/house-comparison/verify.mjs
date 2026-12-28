// MIT. Recompute the selected cases and all published Chart Pairs endpoints.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { chart } from '../../src/index.mjs'
import western from '../../vendor/openfate/astrology-engine/src/index.cjs'
import { compareHouses, locateLongitude, traceBody, version } from './index.mjs'
import { samples } from './samples.mjs'

const text = filename => readFileSync(new URL(filename, import.meta.url), 'utf8')
const parse = filename => JSON.parse(text(filename))
const wrap = x => ((x % 360) + 360) % 360
const round = v => Number(v.toFixed(8))
const get = (doc, pointer) => pointer.slice(1).split('/').reduce((node, key) => node[key], doc)
const records = samples()
const astronomy = createRequire(import.meta.url)('astronomy-engine')
const references = new Map(text('../../verification/rows.jsonl').trim().split(/\r?\n/).map(line => {
  const row = JSON.parse(line)
  return [row.id + '-' + row.side, row]
}))
const reference = {
  source: 'verification/rows.jsonl', placements: 0, matches: 0,
  maxAbsoluteArcseconds: { sun: 0, moon: 0, ascendant: 0, midheaven: 0 },
  smallestReferenceMarginDegrees: { wholeSign: 30, equal: 30 },
}

const target = compareHouses(parse('example.json'))
const bodies = target.chart.positions.map(p => p.body)
const headers = ['endpoint', 'topic', 'firstEquivalent', 'ascendantDisplayed', 'changedCount',
  ...bodies.flatMap(body => [body + 'Whole', body + 'Equal'])]
const rows = [headers.join(',')]
const seen = new Map()
const instants = new Set()
let actualClosest = { distance: Infinity }
let probes = 0, arithmeticDifferences = 0
const totals = () => ({
  charts: 0, bodyPlacements: 0, changed: 0, unchanged: 0,
  byBody: Object.fromEntries(bodies.map(body => [body, 0])),
  histogram: Array(11).fill(0),
})
const endpoints = totals(), distinct = totals()

function count(result, report) {
  result.charts++
  result.bodyPlacements += report.changes.bodies
  result.changed += report.changes.changedCount
  result.unchanged += report.changes.unchangedCount
  result.histogram[report.changes.changedCount]++
  for (const item of report.changes.changed) {
    assert.equal(item.to, item.from === 1 ? 12 : item.from - 1)
    assert.equal(get(report, item.ref).body, item.body)
    result.byBody[item.body]++
  }
}

function checkCusps(cusps, first) {
  assert.equal(cusps.length, 12)
  for (const [i, cusp] of cusps.entries()) {
    assert.equal(cusp.house, i + 1)
    assert.equal(cusp.longitude, wrap(first + 30 * i))
    for (const delta of [-1e-7, 0, 1e-7]) {
      const point = delta === 0 ? cusp.longitude : wrap(cusp.longitude + delta)
      const result = locateLongitude(point, cusps)
      assert.equal(result.intervalHouse, delta < 0 ? i || 12 : i + 1)
      if (delta === 0) {
        assert.equal(result.onCusp, true)
        if (result.disagreement) arithmeticDifferences++
      } else assert.equal(result.disagreement, false)
      probes++
    }
  }
}

function checkTrace(report, i, id, equalChart) {
  const { chart, comparison } = report
  const p = chart.positions[i]
  const pair = comparison.positions[i]
  const t = traceBody(report, p.body)
  assert.equal(pair.body, p.body)
  assert.equal(pair.longitude, p.longitude)
  assert.equal(get(report, t.longitudeRef), p.longitude)
  assert.equal(get(report, t.ascendantRef), t.ascendant)
  assert.equal(t.wholeSign.house, p.house)
  assert.equal(t.equal.house, equalChart.positions[i].house)
  // Count signs from the rising sign and compare the two within-sign degrees.
  const whole = 1 + (Math.floor(p.longitude / 30) - Math.floor(t.ascendant / 30) + 12) % 12
  assert.equal(t.wholeSign.house, whole)
  assert.equal(t.changed, p.longitude % 30 < t.ascendant % 30)
  for (const system of ['wholeSign', 'equal']) {
    const g = t[system]
    assert.equal(g.intervalHouse, g.formulaHouse)
    assert.equal(g.house, get(report, g.houseRef))
    assert.equal(g.firstCusp, get(report, g.firstCuspRef))
    assert.equal(g.interval.startInclusive, get(report, g.interval.startRef))
    assert.equal(g.interval.endExclusive, get(report, g.interval.endRef))
    if (g.nearestCuspDegrees < actualClosest.distance) {
      actualClosest = { id, body: p.body, system, distance: g.nearestCuspDegrees }
    }
  }
  return [t.wholeSign.house, t.equal.house]
}

// The sky reference is an existing file, not a new ephemeris run. Its four
// angles suffice to test both house methods for the Sun and Moon only.
function checkReference(id, raw, comparison) {
  const r = references.get(id)
  assert.equal(r.utc, raw.instant.replace('.000Z', 'Z'))
  const values = { sun: raw.positions[0].longitude, moon: raw.positions[1].longitude,
    ascendant: raw.angles.ascendant, midheaven: raw.angles.midheaven }
  for (const [key, value] of Object.entries(values)) {
    const diff = Math.abs(wrap(value - r[key + 'RefDeg'] + 180) - 180) * 3600
    const max = reference.maxAbsoluteArcseconds
    max[key] = Math.max(max[key], diff)
  }
  const firstCusp = { wholeSign: 30 * Math.floor(r.ascendantRefDeg / 30), equal: r.ascendantRefDeg }
  for (const [i, field] of ['sunRefDeg', 'moonRefDeg'].entries()) {
    for (const [name, start] of Object.entries(firstCusp)) {
      const distance = (r[field] - start + 360) % 360
      const house = 1 + Math.floor(distance / 30)
      const minimum = reference.smallestReferenceMarginDegrees
      minimum[name] = Math.min(minimum[name], distance % 30, 30 - distance % 30)
      reference.placements++
      if (house === comparison.positions[i][name + 'House']) reference.matches++
    }
  }
}

// Project ecliptic directions into the local horizon. The same sidereal
// time and obliquity are used, but the conditions are tested as dot products.
function checkAngles(raw) {
  const rad = Math.PI / 180
  const t = astronomy.MakeTime(new Date(raw.instant))
  const tilt = astronomy.e_tilt(t).tobl * rad
  const theta = (15 * astronomy.SiderealTime(t) + raw.input.longitude) * rad
  const phi = raw.input.latitude * rad
  const project = degrees => {
    const x = Math.cos(rad * degrees)
    const y = Math.sin(rad * degrees) * Math.cos(tilt)
    const z = Math.sin(rad * degrees) * Math.sin(tilt)
    const meridian = Math.cos(theta) * x + Math.sin(theta) * y
    return { east: -Math.sin(theta) * x + Math.cos(theta) * y,
      up: Math.cos(phi) * meridian + Math.sin(phi) * z, meridian }
  }
  const asc = project(raw.angles.ascendant)
  const mc = project(raw.angles.midheaven)
  assert(Math.abs(asc.up) < 1e-12 && asc.east > 0)
  assert(Math.abs(mc.east) < 1e-12 && mc.meridian > 0)
}

function checkChart({ id, topic, request, recorded, input }) {
  const report = compareHouses(request)
  const { readerChart, chart: raw, comparison: c } = report
  checkAngles(raw)
  checkReference(id, raw, c)
  const original = chart(input)
  assert.deepEqual(readerChart, original.systems.western.chart)
  for (const key of ['instant', 'sun', 'moon', 'ascendant', 'ascendantSign', 'midheaven', 'westernMatches']) {
    assert.deepEqual(original.summary[key], recorded[key], id + ' ' + key)
  }
  assert.equal(raw.instant, recorded.instant)
  const equal = western.calculateWesternChart({ ...request, houseSystem: 'equal' })
  const geo = compareHouses({ datetime: raw.instant })
  assert.equal(geo.mode, 'geocentric')
  assert.equal(geo.chart.angles, null)
  assert.equal(geo.chart.policy.houseSystem, null)
  assert.deepEqual(geo.chart.houses, [])
  assert.deepEqual(geo.chart.aspects, raw.aspects)
  assert.deepEqual(raw.aspects, equal.aspects)
  assert.deepEqual(raw.angles, equal.angles)
  assert.deepEqual(c.angles, raw.angles)
  assert.deepEqual(c.wholeSignCusps, raw.houses)
  assert.deepEqual(c.equalCusps, equal.houses)
  assert.deepEqual(geo.chart.positions, raw.positions.map(p => ({ ...p, house: null })))
  assert.deepEqual(geo.chart.positions, equal.positions.map(p => ({ ...p, house: null })))
  assert.deepEqual(raw.positions.map(p => p.body), bodies)
  assert.deepEqual(report.changes.precisionNotes, [])
  checkCusps(c.wholeSignCusps, 30 * Math.floor(c.angles.ascendant / 30))
  checkCusps(c.equalCusps, c.angles.ascendant)
  const placements = raw.positions.flatMap((_, i) => checkTrace(report, i, id, equal))
  const key = JSON.stringify([raw.instant, request.latitude, request.longitude])
  const first = seen.get(key)
  if (first) assert.deepEqual(first.placements, placements)
  else {
    seen.set(key, { id, placements })
    count(distinct, report)
  }
  count(endpoints, report)
  instants.add(raw.instant)
  rows.push([id, topic, first?.id || id, readerChart.ascendant.longitude,
    report.changes.changedCount, ...placements].join(','))
}

function checkDateLine() {
  const a = { datetime: '2024-01-01T00:25:00+14:00', longitude: 180, latitude: 5 }
  const b = { datetime: '2023-12-31T00:25:00-10:00', longitude: -180, latitude: 5 }
  const first = compareHouses(a), second = compareHouses(b)
  assert.equal(first.chart.instant, second.chart.instant)
  assert.deepEqual(first.chart.positions, second.chart.positions)
  assert.deepEqual(first.comparison.positions, second.comparison.positions)
  for (const angle of Object.keys(first.chart.angles)) {
    assert(Math.abs(first.chart.angles[angle] - second.chart.angles[angle]) < 1e-9)
  }
  return { a, b, instant: first.chart.instant, ascendant: round(first.chart.angles.ascendant),
    changedBodies: first.changes.changed.map(x => x.body) }
}

function selected() {
  const geo = compareHouses(parse('instant.json'))
  assert.equal(target.chart.instant, geo.chart.instant)
  assert.deepEqual(target.changes.changed.map(x => x.body), ['Venus', 'Pluto'])
  assert.deepEqual(geo.chart.positions, target.chart.positions.map(p => ({ ...p, house: null })))
  const { positions, wholeSignCusps, equalCusps, angles } = target.comparison
  const degrees = row => round(row.longitude)
  return {
    query: target.chart.input, instant: geo.chart.instant, frame: geo.chart.policy.frame,
    ascendant: round(angles.ascendant), midheaven: round(angles.midheaven),
    wholeSignCusps: wholeSignCusps.map(degrees), equalCusps: equalCusps.map(degrees),
    positions: positions.map(row => ({ ...row, longitude: degrees(row) })),
    changed: target.changes.changed.map(p => p.body),
    withoutLocation: { query: geo.chart.input, angles: geo.chart.angles, houses: geo.chart.houses,
      houseSystem: geo.chart.policy.houseSystem, equalGeocentricLongitudes: geo.chart.positions.length },
  }
}

assert.equal(records.length, 336)
assert.equal(references.size, records.length)
for (const entry of records) checkChart(entry)
assert.equal(reference.placements, 336 * 2 * 2)
assert.equal(reference.matches, reference.placements)
for (const key of Object.keys(reference.maxAbsoluteArcseconds)) {
  reference.maxAbsoluteArcseconds[key] = Number(reference.maxAbsoluteArcseconds[key].toFixed(3))
}
for (const key of ['wholeSign', 'equal']) {
  reference.smallestReferenceMarginDegrees[key] = round(reference.smallestReferenceMarginDegrees[key])
}
const result = {
  version, units: 'degrees', decimalsInExample: 8,
  sources: {
    inputs: 'data/pairs.jsonl',
    calculation: 'vendor/openfate/astrology-engine/src/index.cjs',
    profile: target.chart.profile, ephemeris: target.chart.policy.ephemeris,
    credit: 'FatePal contributors, OpenFate Engineering, OpenFate and Donald Cross',
    license: 'https://creativecommons.org/licenses/by/4.0/',
  },
  selected: selected(), dateLine: checkDateLine(), endpoints, distinct,
  uniqueInstants: instants.size, reference,
  nearestRecordedBody: { ...actualClosest, distance: round(actualClosest.distance) },
  syntheticCuspTests: probes,
}
const csv = rows.join('\n') + '\n'
if (process.argv[2] === '--csv') process.stdout.write(csv)
else if (process.argv[2] === '--json') console.log(JSON.stringify(result, null, 2))
else {
  assert.deepEqual(result, parse('observations.json'))
  assert.equal(csv, text('placements.csv').replaceAll('\r\n', '\n'))
  console.log('Checked %d endpoints, %d distinct charts and %d body placements.',
    endpoints.charts, distinct.charts, endpoints.bodyPlacements)
  console.log('Of %d synthetic cusp probes, %d exact-boundary formulas differed on this runtime.',
    probes, arithmeticDifferences)
}
