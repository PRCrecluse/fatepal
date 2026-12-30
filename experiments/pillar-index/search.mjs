// SPDX-License-Identifier: MIT
// Civil minutes at fixed UTC+08:00, measured from local midnight on 1 Jan 1900.
// Date.UTC performs proleptic Gregorian arithmetic only. No system time zone.
const epoch = Date.UTC(1900, 0, 1)
const days = (Date.UTC(2100, 0, 1) - epoch) / 86400000
export const end = days * 1440
export const policies = Object.freeze(['solar_23', 'solar_00', 'civil_23', 'civil_00'])
const cycle = Object.freeze(Array.from({ length: 60 }, (_, i) =>
  '甲乙丙丁戊己庚辛壬癸'[i % 10] + '子丑寅卯辰巳午未申酉戌亥'[i % 12]))

export function parsePillars(input) {
  if (typeof input !== 'string' || input.length > 96) throw new RangeError('pillars')
  const value = input.replace(/[\s,，、/·]+/gu, '')
  if (value.length !== 8) throw new RangeError('pillars')
  const ids = [0, 2, 4, 6].map(i => cycle.indexOf(value.slice(i, i + 2)))
  if (ids.includes(-1)) throw new RangeError('pillars')
  return ids
}
export function signature(code) {
  if (!Number.isInteger(code) || code < 0 || code >= 60 ** 4) throw new RangeError('signature')
  return [216000, 3600, 60, 1].map(unit => cycle[Math.floor(code / unit) % 60]).join(' ')
}
export function numberOf(input) {
  return parsePillars(input).reduce((v, id) => v * 60 + id, 0)
}
export function label(minute) {
  if (!Number.isInteger(minute) || minute < 0 || minute > end) throw new RangeError('minute')
  return new Date(epoch + minute * 60000).toISOString().slice(0, 16)
}
export function minuteOf(local) {
  if (typeof local !== 'string' || !/^\d{4}-\d\d-\d\d[T ]\d\d:\d\d$/.test(local)) {
    throw new RangeError('date')
  }
  const canonical = local.replace(' ', 'T')
  const n = (Date.parse(canonical + ':00Z') - epoch) / 60000
  if (!Number.isInteger(n) || n < 0 || n >= end || label(n) !== canonical) {
    throw new RangeError('date')
  }
  return n
}

function upper(a, x) {
  let left = 0, right = a.length
  while (left < right) {
    const m = (left + right) >>> 1
    if (a[m] > x) right = m
    else left = m + 1
  }
  return left
}
function lowerEvent(x, wall) {
  let left = 0, right = days * 13
  while (left < right) {
    const m = (left + right) >>> 1
    if (wall(m) > x) right = m
    else left = m + 1
  }
  return left - 1
}
function event(e) {
  // Thirteen wall-clock cuts per date, 00:00, 01:00, 03:00, …, 23:00.
  if (e < 0) return -60
  if (e >= days * 13) return end
  const i = e % 13
  return Math.floor(e / 13) * 1440 + (i ? i * 120 - 60 : 0)
}

export function makeIndex({ shiftRuns, cuts }) {
  const changes = new Int8Array(days * 13)
  let pos = 0
  for (const [count, change] of shiftRuns) {
    if (!Number.isInteger(count) || count <= 0 || !Number.isInteger(change) || Math.abs(change) >= 30) {
      throw new Error('Damaged clock run')
    }
    changes.fill(change, pos, pos + count)
    pos += count
  }
  if (pos !== changes.length || cuts.length !== 2400) throw new Error('Incomplete calendar')
  function corrected(e) {
    return event(e) + (changes[e] ?? 0)
  }
  const civil = cuts.map(pair => Math.ceil(pair[0] / 60))
  const solar = cuts.map(pair => pair[1])
  for (const dates of [civil, solar]) {
    if (dates.some((n, i) => !Number.isInteger(n) || n <= (dates[i - 1] ?? 0) || n >= end)) {
      throw new Error('Damaged monthly boundary')
    }
  }
  // The initial year and month are 己亥 and 丙子. The second jie is Start of Spring.
  const ym = Array.from({ length: cuts.length + 1 }, (_, j) =>
    (((35 + Math.floor((j + 10) / 12)) % 60) * 60 + (12 + j) % 60) * 3600)
  const months = new Map()
  for (const [j, key] of ym.entries()) {
    if (!months.has(key)) months.set(key, [])
    months.get(key).push(j)
  }
  // At the first civil midnight the day is 甲戌 and the hour 甲子.
  // e = -1 handles the corrected clock still reading 1899-12-31 23:xx.
  function part(wall, terms, t) {
    const e = lowerEvent(t, wall)
    const j = upper(terms, t)
    const d = Math.floor(e / 13)
    const i = e - d * 13
    const hour = (12 * d + i) % 60
    const day = (10 + d) % 60
    return {
      start: Math.max(0, wall(e), terms[j - 1] ?? 0),
      stop: Math.min(end, wall(e + 1), terms[j] ?? end),
      at23: ym[j] + ((day + (i === 12 ? 1 : 0)) % 60) * 60 + hour,
      at00: ym[j] + day * 60 + hour,
    }
  }
  function rowAt(t) {
    if (!Number.isInteger(t) || t < 0 || t >= end) throw new RangeError('minute')
    const a = part(corrected, solar, t), b = part(event, civil, t)
    return {
      start: Math.max(a.start, b.start), stop: Math.min(a.stop, b.stop),
      solar_23: a.at23, solar_00: a.at00, civil_23: b.at23, civil_00: b.at00,
    }
  }
  function at(local) {
    const r = rowAt(minuteOf(local))
    return {
      start: label(r.start), stop: label(r.stop), minutes: r.stop - r.start,
      ...Object.fromEntries(policies.map(key => [key, signature(r[key])])),
    }
  }
  function* rows() {
    for (let t = 0; t < end;) {
      const row = rowAt(t)
      if (row.start !== t || row.stop <= t) throw new Error('Discontinuous calendar')
      yield row
      t = row.stop
    }
  }
  function find(input, policy) {
    if (!policies.includes(policy)) throw new RangeError('policy')
    const [year, month, day, hour] = parsePillars(input)
    const prefix = (year * 60 + month) * 3600
    const useSolar = policy.startsWith('solar_')
    const at23 = policy.endsWith('_23')
    const wall = useSolar ? corrected : event
    const terms = useSolar ? solar : civil
    const pieces = []
    // One in sixty dates can match a day label. Zi can be on either side of midnight.
    for (const i of (hour % 12 ? [hour % 12] : [0, 12])) {
      const firstDay = (day - 10 - (i === 12 && at23 ? 1 : 0) + 60) % 60
      // A matching month recurs after 60 years. Pad by a date at each end so
      // a corrected hour moving across civil midnight remains a candidate.
      for (const j of months.get(prefix) ?? []) {
        const lo = terms[j - 1] ?? 0, hi = terms[j] ?? end
        const lower = Math.floor(lo / 1440) - 1, upper = Math.floor((hi - 1) / 1440) + 1
        const first = lower + (firstDay - lower % 60 + 60) % 60
        for (let d = first; d <= upper && d < days; d += 60) {
          const e = d * 13 + i
          if (e < -1 || (d * 12 + i) % 60 !== hour) continue
          const left = Math.max(lo, wall(e)), right = Math.min(hi, wall(e + 1))
          if (left < right) pieces.push([left, right])
        }
      }
    }
    pieces.sort((a, b) => a[0] - b[0])
    const merged = []
    for (const [a, b] of pieces) {
      if (b <= a) continue
      const prev = merged.at(-1)
      if (prev && prev[1] === a) prev[1] = b
      else merged.push([a, b])
    }
    return merged.map(([a, b]) => ({ start: label(a), stop: label(b), minutes: b - a }))
  }
  return Object.freeze({ at, find, rows, rowAt })
}
