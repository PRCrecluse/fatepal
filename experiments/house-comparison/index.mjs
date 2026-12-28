// MIT, FatePal contributors. The pinned OpenFate engine supplies both raw charts.
import western from '../../vendor/openfate/astrology-engine/src/index.cjs'
import { readClock } from '../../vendor/openfate/astrology-engine/src/clock.cjs'

export const version = '1.0.0'
const wrap = x => ((x % 360) + 360) % 360
const displayStep = 0.0001

export class HouseError extends Error {
  constructor(code, message) {
    super(message)
    this.name = 'HouseError'
    this.code = code
  }
}

function requireValue(test, code, message) {
  if (!test) throw new HouseError(code, message)
}

function parse(input) {
  const keys = ['datetime', 'latitude', 'longitude']
  requireValue(input && typeof input === 'object' && !Array.isArray(input) &&
    Object.hasOwn(input, 'datetime') && Reflect.ownKeys(input).every(k => keys.includes(k)),
  'FIELDS', 'Supply datetime and, if known, both coordinates.')
  const { latitude, longitude } = input
  const located = Object.hasOwn(input, 'latitude')
  requireValue(located === Object.hasOwn(input, 'longitude'),
    'LOCATION', 'Supply latitude and longitude together, or omit both.')
  if (located) {
    requireValue(Number.isFinite(latitude) && Math.abs(latitude) < 90 &&
      Number.isFinite(longitude) && Math.abs(longitude) <= 180,
    'LOCATION', 'Latitude must be inside the poles and longitude within ±180 degrees.')
  }
  let datetime = input.datetime
  requireValue(typeof datetime === 'string' && datetime.length <= 25,
    'TIME', 'Use a date and time with a known UTC offset or Z.')
  // Allow the exact zero-millisecond UTC output of chart().summary.instant.
  if (/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.000Z$/.test(datetime)) {
    datetime = datetime.slice(0, 19) + 'Z'
  }
  try {
    readClock(datetime)
  } catch {
    throw new HouseError('TIME', 'Use YYYY-MM-DDTHH:mm[:ss] with Z or a known offset in 1900–2099.')
  }
  return located ? { datetime, latitude, longitude } : { datetime }
}

// Check the printed cusp intervals directly, without subtracting the origin.
// This is deliberately separate from the engine's floating-point formula.
export function locateLongitude(longitude, cusps) {
  requireValue(Number.isFinite(longitude) && longitude >= 0 && longitude <= 360,
    'LONGITUDE', 'Use an ecliptic longitude between 0 and 360 degrees.')
  requireValue(Array.isArray(cusps) && cusps.length === 12 &&
    Array.from(cusps).every((c, i) => c?.house === i + 1 &&
      Number.isFinite(c.longitude) && c.longitude >= 0 && c.longitude < 360),
  'CUSPS', 'Supply the twelve ordered house cusps.')
  const point = longitude === 360 ? 0 : longitude
  let intervalHouse, nearestCuspDegrees = Infinity
  for (const [i, cusp] of cusps.entries()) {
    const start = cusp.longitude
    const end = cusps[(i + 1) % 12].longitude
    requireValue(Math.abs(wrap(end - start) - 30) < 1e-9,
      'CUSPS', 'This experiment compares only 30-degree houses.')
    if (start < end ? point >= start && point < end : point >= start || point < end) {
      intervalHouse = i + 1
    }
    const d = Math.abs(point - start)
    nearestCuspDegrees = Math.min(nearestCuspDegrees, d, 360 - d)
  }
  requireValue(intervalHouse, 'CUSPS', 'The cusp intervals leave a gap.')
  const arcDegrees = wrap(point - cusps[0].longitude)
  const formulaHouse = 1 + Math.floor(arcDegrees / 30)
  return {
    intervalHouse, formulaHouse, arcDegrees, nearestCuspDegrees,
    onCusp: nearestCuspDegrees === 0,
    nearCusp: nearestCuspDegrees < displayStep,
    disagreement: intervalHouse !== formulaHouse,
  }
}

function placement(comparison, i, system) {
  const row = comparison.positions[i]
  const list = system + 'Cusps'
  const cusps = comparison[list]
  const house = row[system + 'House']
  const geometry = locateLongitude(row.longitude, cusps)
  requireValue(house === geometry.formulaHouse, 'FORMULA', 'The engine and the formula disagree.')
  const a = geometry.intervalHouse - 1
  const b = (a + 1) % 12
  const path = j => '/comparison/' + list + '/' + j + '/longitude'
  return {
    house, houseRef: '/comparison/positions/' + i + '/' + system + 'House',
    firstCusp: cusps[0].longitude, firstCuspRef: path(0),
    ...geometry,
    interval: {
      startInclusive: cusps[a].longitude, endExclusive: cusps[b].longitude,
      startRef: path(a), endRef: path(b),
    },
  }
}

/** JSON pointers refer to the original compareHouses() result. */
export function traceBody(report, body) {
  requireValue(Array.isArray(report?.chart?.positions), 'REPORT', 'Supply a compareHouses report.')
  const i = report.chart.positions.findIndex(p => p.body === body)
  requireValue(i >= 0, 'BODY', 'Use a body name from the chart positions.')
  const { longitude } = report.chart.positions[i]
  const trace = { body, longitude, longitudeRef: '/chart/positions/' + i + '/longitude' }
  if (!report.comparison) return trace
  const wholeSign = placement(report.comparison, i, 'wholeSign')
  const equal = placement(report.comparison, i, 'equal')
  return {
    ...trace, ascendant: report.chart.angles.ascendant, ascendantRef: '/chart/angles/ascendant',
    wholeSign, equal, changed: wholeSign.house !== equal.house,
  }
}

function summarize(comparison) {
  const changed = []
  const precisionNotes = []
  for (const [i, p] of comparison.positions.entries()) {
    if (p.wholeSignHouse !== p.equalHouse) {
      changed.push({ body: p.body, from: p.wholeSignHouse, to: p.equalHouse, ref: '/comparison/positions/' + i })
    }
    for (const system of ['wholeSign', 'equal']) {
      const g = placement(comparison, i, system)
      if (g.nearCusp || g.disagreement) {
        precisionNotes.push({
          body: p.body, system, ref: g.houseRef, nearestCuspDegrees: g.nearestCuspDegrees,
          reportedHouse: g.house, intervalHouse: g.intervalHouse,
        })
      }
    }
  }
  const { wholeSignCusps, equalCusps } = comparison
  const delta = equalCusps[0].longitude - wholeSignCusps[0].longitude
  return {
    firstCuspShiftDegrees: delta < 0 ? delta + 360 : delta,
    changedCusps: equalCusps.filter((c, i) => c.longitude !== wholeSignCusps[i].longitude).length,
    bodies: comparison.positions.length, changedCount: changed.length,
    unchangedCount: comparison.positions.length - changed.length,
    changed, precisionNotes,
  }
}

/** A fully specified instant works on its own. No coordinates are inferred. */
export function compareHouses(input) {
  try {
    const q = parse(input)
    const chart = western.calculateWesternChart(q)
    if (!chart.angles) {
      return { version, mode: 'geocentric', chart, readerChart: null, comparison: null, changes: null }
    }
    const comparison = western.compareWesternHouses(q)
    const readerChart = western.readWesternChart(chart).chart
    return { version, mode: 'located', chart, readerChart, comparison, changes: summarize(comparison) }
  } catch (error) {
    if (error instanceof HouseError) throw error
    throw new HouseError('CALCULATION', 'The chart could not be determined. For geocentric positions omit both coordinates.')
  }
}
