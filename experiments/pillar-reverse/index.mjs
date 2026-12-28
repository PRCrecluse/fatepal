// MIT, FatePal contributors. Finite calendar search over whole civil minutes.
import bz from '@openfate/bazi-engine'
import solarTime from '@openfate/true-solar-time'
import { appVersion, chart } from '../../src/index.mjs'
import {
  clockFor, instantAt, localAt, minute, requireValue, ReverseError, sameOffsets, supported,
} from './clock.mjs'

export { ReverseError }
export const version = '1.0.0'
export const maxMinutes = 366 * 1440
const required = ['pillars', 'from', 'to', 'longitude', 'solar', 'midnight']
const fields = [...required, 'timeZone', 'offset', 'requiredTzdb', 'probe']
const stems = bz.STEMS.map(s => s.char)
const branches = bz.BRANCHES.map(s => s.char)
const cycle = new Set(Array.from({ length: 60 }, (_, i) => stems[i % 10] + branches[i % 12]))

function timestamp(value) {
  const valid = typeof value === 'string' && value.length === 16 &&
    /^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(value) &&
    value >= '1901-01-01T00:00' && value <= '2098-12-31T23:59'
  const ms = valid ? Date.parse(value + ':00Z') : NaN
  requireValue(Number.isFinite(ms) && localAt(ms) === value,
    'DATE', 'Use a valid local Gregorian minute, YYYY-MM-DDTHH:mm in 1901–2098.')
  return ms
}

function parse(input) {
  requireValue(input && typeof input === 'object' && !Array.isArray(input) &&
    Reflect.ownKeys(input).every(k => fields.includes(k)) &&
    required.every(k => Object.hasOwn(input, k)),
  'FIELDS', 'Supply only the documented fields. Both clock settings are required.')
  const q = Object.fromEntries(fields.filter(k => Object.hasOwn(input, k)).map(k => [k, input[k]]))
  const parts = typeof q.pillars === 'string' && q.pillars.length === 11 ? q.pillars.split(' ') : []
  requireValue(parts.length === 4 && parts.every(p => cycle.has(p)),
    'PILLARS', 'Use four valid stem–branch pairs in year, month, day, hour order separated by spaces.')
  requireValue(Number.isFinite(q.longitude) && Math.abs(q.longitude) <= 180 &&
    typeof q.solar === 'boolean' && typeof q.midnight === 'boolean',
  'CLOCK', 'Use longitude in degrees east from −180 to 180 and two Boolean clock settings.')
  const start = timestamp(q.from)
  const end = timestamp(q.to)
  const count = (end - start) / minute + 1
  requireValue(count > 0 && count <= maxMinutes, 'RANGE', 'Use an ordered inclusive span of up to 366 days.')
  if (Object.hasOwn(q, 'probe')) {
    const probe = timestamp(q.probe)
    requireValue(start <= probe && probe <= end, 'PROBE', 'The probe must be inside the requested span.')
  }
  const named = Object.hasOwn(q, 'timeZone')
  requireValue(named !== Object.hasOwn(q, 'offset'), 'ZONE', 'Supply exactly one of timeZone or offset.')
  if (named) {
    requireValue(typeof q.timeZone === 'string' && q.timeZone.length > 0 && q.timeZone.length <= 96,
      'ZONE', 'Use UTC or a named IANA time zone.')
  } else {
    const m = Number.isFinite(q.offset) ? Math.round(q.offset * 60) : NaN
    requireValue(Number.isFinite(q.offset) && q.offset >= -12 && q.offset <= 14 && Math.abs(q.offset * 60 - m) <= 1e-8,
      'OFFSET', 'Use a fixed UTC offset in hours from −12 to +14 with whole-minute precision.')
    q.offset = m / 60
  }
  if (Object.hasOwn(q, 'requiredTzdb')) {
    requireValue(named && typeof q.requiredTzdb === 'string' && /^[0-9]{4}[a-z]{1,3}$/.test(q.requiredTzdb),
      'TZDB', 'A database version requires a named zone and a version such as 2026e.')
  }
  return { q, start, count, parts }
}

function clockText(wall, seconds, q) {
  if (!q.solar) return new Date(wall).toISOString().slice(0, 19)
  const d = new Date(wall)
  return solarTime.calculateTrueSolarTime({
    year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(),
    hour: d.getUTCHours(), minute: d.getUTCMinutes(), second: 0,
    timeZoneOffset: seconds / 3600, dstOffset: 0,
  }, { longitude: q.longitude }).trueSolarDateTime.replace(' ', 'T')
}

// A day and hour pillar are constant within one chart-clock hour in this
// engine. A year or month can change inside it. Only the first pair may
// eliminate an hour. Recalculate all four for every surviving occurrence.
function matcher(q, parts) {
  const candidates = new Map()
  const boundary = q.midnight ? 'MIDNIGHT_00' : 'ZI_HOUR_23'
  function test(clock) {
    const key = clock.slice(0, 13)
    if (candidates.get(key) === false) return false
    const [y, m, d, h, min, s] = clock.split(/[-T:]/).map(Number)
    const { pillars: p } = bz.generatePillarsFromSolar(y, m, d, h, min, s, boundary)
    const pass = p.day.ganZhi === parts[2] && p.hour.ganZhi === parts[3]
    candidates.set(key, pass)
    return pass && p.year.ganZhi === parts[0] && p.month.ganZhi === parts[1]
  }
  return test
}

// The full three-system adapter requires these two arguments. Neither is
// inferred from a record. Only the BaZi fields and UTC are read back.
const control = Object.freeze({ gender: 'female', latitude: 0 })
function verify(q, point, match) {
  const { wall, seconds, clock } = point
  const local = localAt(wall)
  const utc = instantAt(wall - seconds * 1000)
  const { summary } = chart({
    date: local.slice(0, 10), time: local.slice(11), offset: seconds / 3600,
    longitude: q.longitude, solar: q.solar, midnight: q.midnight, ...control,
  })
  requireValue(summary.instant.replace('.000Z', 'Z') === utc && summary.baziClock === clock &&
    (summary.pillars === q.pillars) === match,
  'FORWARD', 'A forward chart disagrees with the minute search. No result was issued.')
  return { local, utc, baziClock: summary.baziClock, pillars: summary.pillars }
}

function unsupportedReason(seconds) {
  return seconds % 60 ? 'second-offset' : 'offset-range'
}

function search({ q, start, count, parts }) {
  const zone = clockFor(q, start, count)
  const match = matcher(q, parts)
  const want = q.probe ? timestamp(q.probe) : null
  const coverage = {
    wallMinutes: count, gapMinutes: 0, foldMinutes: 0, instants: 0,
    unsupported: 0, checked: 0, matchingMinutes: 0, matchingInstants: 0,
  }
  const intervals = []
  const open = new Map()
  const runs = []
  let probe, previous
  for (let i = 0; i < count; i++) {
    const wall = start + i * minute
    const offsets = zone.next(i)
    if (!previous || !sameOffsets(offsets, previous)) {
      zone.check(i, offsets)
      if (previous) zone.check(i - 1, previous)
      open.clear()
      runs.push({ from: localAt(wall), minutes: 0, offsets })
    }
    if (i === count - 1 || wall === want) zone.check(i, offsets)
    runs.at(-1).minutes++
    previous = offsets
    const n = offsets.length
    const status = n === 0 ? 'gap' : n > 1 ? 'fold' : 'unique'
    if (!n) coverage.gapMinutes++
    if (n > 1) coverage.foldMinutes++
    coverage.instants += n
    if (wall === want) probe = { local: q.probe, status, candidates: [] }
    let any = false
    for (const [k, seconds] of offsets.entries()) {
      const occurrence = k + 1
      if (!supported(seconds)) {
        coverage.unsupported++
        if (wall === want) probe.candidates.push({
          occurrence, offsetSeconds: seconds, offset: null, utc: instantAt(wall - seconds * 1000),
          match: null, reason: unsupportedReason(seconds),
        })
        continue
      }
      coverage.checked++
      const clock = clockText(wall, seconds, q)
      const yes = match(clock)
      if (wall === want) probe.candidates.push({
        occurrence, offsetSeconds: seconds, offset: seconds / 3600, match: yes,
        ...verify(q, { wall, seconds, clock }, yes),
      })
      if (!yes) {
        open.delete(seconds)
        continue
      }
      any = true
      coverage.matchingInstants++
      const point = { wall, seconds, clock }
      if (!open.has(seconds)) {
        const item = { occurrence, candidates: n, offset: seconds / 3600, minutes: 0, first: point }
        intervals.push(item)
        open.set(seconds, item)
      }
      const item = open.get(seconds)
      item.minutes++
      item.last = point
    }
    if (any) coverage.matchingMinutes++
  }
  const matches = intervals.map(row => ({
    ...row, first: verify(q, row.first, true), last: verify(q, row.last, true),
  })).sort((a, b) => Date.parse(a.first.utc) - Date.parse(b.first.utc))
  const anomalies = runs.filter(r => r.offsets.length !== 1 || !supported(r.offsets[0])).map(r => ({
    from: r.from, to: localAt(timestamp(r.from) + (r.minutes - 1) * minute), minutes: r.minutes,
    status: r.offsets.length === 0 ? 'gap' : r.offsets.length > 1 ? 'fold' : 'unique',
    offsets: r.offsets.map(s => supported(s)
      ? { seconds: s, chartOffset: s / 3600 }
      : { seconds: s, chartOffset: null, reason: unsupportedReason(s) }),
  }))
  const status = coverage.unsupported ? 'incomplete' : !coverage.instants ? 'no-instants' : matches.length ? 'matched' : 'none'
  return {
    version, appVersion, query: q, tzdb: zone.tzdb, status, coverage, matches, anomalies,
    ...(probe && { probe }),
    verification: { method: 'chart().summary', fields: ['instant', 'baziClock', 'pillars'], fixedControls: control },
  }
}

export function reversePillars(input) {
  try {
    return search(parse(input))
  } catch (error) {
    if (error instanceof ReverseError) throw error
    throw new ReverseError('CALCULATION', 'Unable to verify this search. No result was issued.')
  }
}
