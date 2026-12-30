// SPDX-License-Identifier: MIT
// Run with no options to verify both endpoints of every interval.
// --all checks every minute. Optional --years=1900-1949 is inclusive.
import engine from '@openfate/bazi-engine'
import sun from '@openfate/true-solar-time'
import { label, minuteOf, rowAt, signature, end } from './index.mjs'
import { createHash } from 'node:crypto'

const options = process.argv.slice(2)
const all = options.includes('--all')
const range = options.find(s => s.startsWith('--years=')) ?? '--years=1900-2099'
const match = /^--years=(\d{4})-(\d{4})$/.exec(range)
if (!match || options.some(s => s !== range && s !== '--all') ||
    +match[1] < 1900 || +match[2] > 2099 || match[1] > match[2]) throw new Error('Invalid year range')
const from = minuteOf(match[1] + '-01-01T00:00')
const limit = +match[2] === 2099 ? end : minuteOf((+match[2] + 1) + '-01-01T00:00')
const point = { longitude: 120 }
const names = Array.from({ length: 60 }, (_, i) =>
  '甲乙丙丁戊己庚辛壬癸'[i % 10] + '子丑寅卯辰巳午未申酉戌亥'[i % 12])
const mapping = new Map(names.map((s, i) => [s, i]))
const hash = createHash('sha256')
const buf = Buffer.alloc(20)
const startClock = Date.now()
let minutes = 0, spans = 0, probes = 0, next = from
function check(year, month, day, hour, minute, second, mode, code, t, clock) {
  const p = engine.generatePillarsFromSolar(year, month, day, hour, minute, second, mode).pillars
  const actual = ((mapping.get(p.year.ganZhi) * 60 + mapping.get(p.month.ganZhi)) * 60 +
    mapping.get(p.day.ganZhi)) * 60 + mapping.get(p.hour.ganZhi)
  if (actual !== code) {
    throw new Error([clock, mode, label(t), 'index', signature(code), 'engine', signature(actual)].join(' '))
  }
}
function verify(t, row) {
  const date = new Date(Date.UTC(1900, 0, 1) + t * 60000)
  const year = date.getUTCFullYear(), month = date.getUTCMonth() + 1, day = date.getUTCDate()
  const hour = date.getUTCHours(), minute = date.getUTCMinutes()
  const s = sun.calculateTrueSolarTime({
    year, month, day, hour, minute, second: 0, timeZoneOffset: 8, dstOffset: 0
  }, point).trueSolarDateTime
  const y = +s.slice(0, 4), mo = +s.slice(5, 7), d = +s.slice(8, 10)
  const h = +s.slice(11, 13), m = +s.slice(14, 16), sec = +s.slice(17)
  check(year, month, day, hour, minute, 0, 'ZI_HOUR_23', row.civil_23, t, 'civil')
  check(year, month, day, hour, minute, 0, 'MIDNIGHT_00', row.civil_00, t, 'civil')
  check(y, mo, d, h, m, sec, 'ZI_HOUR_23', row.solar_23, t, 'solar')
  check(y, mo, d, h, m, sec, 'MIDNIGHT_00', row.solar_00, t, 'solar')
  buf.writeUInt32LE(t, 0)
  buf.writeUInt32LE(row.civil_23, 4)
  buf.writeUInt32LE(row.civil_00, 8)
  buf.writeUInt32LE(row.solar_23, 12)
  buf.writeUInt32LE(row.solar_00, 16)
  hash.update(buf)
  probes++
}

let before
for (let t = from; t < limit;) {
  const r = rowAt(t)
  const stop = Math.min(limit, r.stop)
  if ((t !== from && t !== r.start) || stop <= t || r.start > t) throw new Error('Gap or overlap')
  if (before && ['civil_23', 'civil_00', 'solar_23', 'solar_00'].every(k => before[k] === r[k])) {
    throw new Error('Redundant split at ' + label(t))
  }
  if (all) {
    for (let i = t; i < stop; i++) verify(i, r)
  } else {
    verify(t, r)
    if (stop - t > 1) verify(stop - 1, r)
  }
  minutes += stop - t
  spans++
  t = stop
  before = r
  if (t >= next) {
    console.error(label(t), probes, Math.round((Date.now() - startClock) / 1000) + 's')
    next += 365 * 1440
  }
}
if (minutes !== limit - from || (all && minutes !== probes)) throw new Error('Incomplete scan')
console.log(JSON.stringify({ start: label(from), stop: label(limit), all, minutes, spans,
  probes, checks: probes * 4, sha256: hash.digest('hex') }))
