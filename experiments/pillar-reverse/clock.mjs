// MIT, FatePal contributors. Batch the probes of vendor/fatepal/civil-time.mjs.
// Instants are integer milliseconds. Zone offsets below are signed seconds.
import { resolveZone } from '../../src/index.mjs'

export const minute = 60_000
export const localAt = ms => new Date(ms).toISOString().slice(0, 16)
export const instantAt = ms => new Date(ms).toISOString().slice(0, 19) + 'Z'
export const supported = s => s >= -43200 && s <= 50400 && s % 60 === 0
export const sameOffsets = (a, b) => a.length === b.length && a.every((s, i) => s === b[i])

export class ReverseError extends Error {
  constructor(code, message) {
    super(message)
    this.name = 'ReverseError'
    this.code = code
  }
}
export function requireValue(ok, code, message) {
  if (!ok) throw new ReverseError(code, message)
}

function reference(ms, timeZone) {
  const local = localAt(ms)
  try {
    return resolveZone({ date: local.slice(0, 10), time: local.slice(11) }, timeZone)
  } catch {
    throw new ReverseError('ZONE', 'Use UTC or a named IANA zone supported by this runtime.')
  }
}

function offsetReader(timeZone) {
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone, timeZoneName: 'longOffset', year: 'numeric', numberingSystem: 'latn',
  })
  const known = new Map([['GMT', 0], ['UTC', 0]])
  return ms => {
    const name = fmt.formatToParts(ms).find(p => p.type === 'timeZoneName')?.value
    if (known.has(name)) return known.get(name)
    const match = /^(?:GMT|UTC)([+-])(\d\d):(\d\d)(?::(\d\d))?$/.exec(name)
    requireValue(match, 'ZONE_DATA', 'This runtime cannot report an exact time-zone offset.')
    const value = (match[1] === '-' ? -1 : 1) * (+match[2] * 3600 + +match[3] * 60 + +(match[4] || 0))
    known.set(name, value)
    return value
  }
}

// For each local label w, resolveZone tests UTC probes w + k*30 minutes,
// k = -72..72. Each of the 30 residue classes shares all but one probe with
// its previous window. Count the offsets in those windows and round-trip
// every candidate. A historical offset can include seconds.
export function clockFor(query, start, count) {
  if (!query.timeZone) {
    const fixed = [Math.round(query.offset * 60) * 60]
    return { tzdb: null, next: () => fixed, check() {} }
  }
  const { timeZone, requiredTzdb } = query
  const { tzdb } = reference(start, timeZone)
  requireValue(!requiredTzdb || tzdb === requiredTzdb, 'TZDB', 'Time-zone database version mismatch.')
  const pad = 36 * 60
  const first = start - pad * minute
  const offset = offsetReader(timeZone)
  const grid = new Int32Array(count + pad * 2)
  for (let i = 0; i < grid.length; i++) grid[i] = offset(first + i * minute)
  const buckets = Array.from({ length: 30 }, () => new Map())
  const change = (bucket, value, delta) => {
    const n = (bucket.get(value) || 0) + delta
    if (n === 0) bucket.delete(value)
    else bucket.set(value, n)
  }
  function roundTrips(i, seconds) {
    const pos = i + pad - seconds / 60
    return Number.isInteger(pos) && pos >= 0 && pos < grid.length
      ? grid[pos] === seconds
      : offset(start + i * minute - seconds * 1000) === seconds
  }
  return {
    tzdb,
    // Call exactly once per wall minute, in ascending order.
    next(i) {
      const bucket = buckets[i % 30]
      if (i < 30) {
        for (let j = i; j <= i + pad * 2; j += 30) change(bucket, grid[j], 1)
      } else {
        change(bucket, grid[i - 30], -1)
        change(bucket, grid[i + pad * 2], 1)
      }
      return [...bucket.keys()].filter(s => roundTrips(i, s)).sort((a, b) => b - a)
    },
    check(i, offsets) {
      const { candidates } = reference(start + i * minute, timeZone)
      requireValue(sameOffsets(offsets, candidates.map(c => c.offsetSeconds)),
        'ZONE_DATA', 'The batched clock disagrees with the single-minute resolver.')
    },
  }
}
