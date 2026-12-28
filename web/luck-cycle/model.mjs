// MIT · Only public synthetic records are used as presets.
import { cases } from '../../src/cases.mjs'
import { examples } from '../../experiments/window/examples.mjs'
import { resolveZone } from '../../src/index.mjs'
import { compareLuckCycles, luckCycle } from '../../src/luck-cycle.mjs'

export const languages = ['en', 'zh-CN', 'zh-TW']
export const titles = ['English', '简体中文', '繁體中文']
export const prefixes = ['', 'zh-cn/', 'zh-tw/']
export const samples = ['onset', 'year', 'roles', 'FPX-097', 'FPX-025', 'FPX-070', 'FPW-010', 'FPX-001', 'FPX-049', 'leap']
export const units = ['year', 'day', 'minute', 'second']
export const esc = (x) => String(x).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;')
const pad = (x) => String(x).padStart(2, '0')
export function offsetText(n) {
  const m = Math.round(Math.abs(n) * 60)
  return (n < 0 ? '-' : '+') + pad(Math.floor(m / 60)) + ':' + pad(m % 60)
}
export function preset(id) {
  if (!samples.includes(id)) throw RangeError('Unknown demonstration')
  const base = { date: '1995-06-15', time: '09:37', gender: 'female',
    longitude: 120, latitude: 30, offset: 8, solar: false, midnight: false }
  let a = base, b = null, q = { year: 2002 }
  if (id === 'onset') b = { ...base, time: '13:37' }
  if (id === 'year') q = { year: 2012 }
  if (id === 'roles') q = { date: '2003-06-01' }
  if (id === 'leap') {
    a = { ...base, date: '1988-10-18', time: '12:00', midnight: true }
    q = { date: '2012-02-29' }
  }
  if (id.startsWith('FPX')) {
    const r = cases.find((v) => v.id === id)
    const named = (v) => ({ ...v, ...(r.zone && { timeZone: r.zone }) })
    a = named(r.a)
    b = named(r.b)
    q = {
      'FPX-097': { date: '2032-04-08' }, 'FPX-025': { year: 2032 },
      'FPX-070': { date: '2022-12-30', termOffset: 13 },
      'FPX-001': { date: '2032-08-06' }, 'FPX-049': { year: 2023 },
    }[id]
  }
  if (id === 'FPW-010') {
    const { date, zone, gender, longitude, latitude, solar, midnight } = examples.find((x) => x.id === id).input
    a = { date, timeZone: zone, gender, longitude, latitude, solar, midnight, offset: 8, time: '16:27' }
    b = { ...a, time: '16:28' }
    q = { date, time: '16:27' }
  }
  return { id, a, b, query: { termOffset: 8, ...q } }
}

export class FieldError extends Error {
  constructor(key, code, slots = []) {
    super(code)
    this.key = key
    this.code = code
    this.slots = slots
  }
}
const bad = (...args) => { throw new FieldError(...args) }
const number = (s) => /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(s) ? Number(s) : NaN
const goodDate = (s, max) => /^\d{4}-\d\d-\d\d$/.test(s) && s >= '1901-01-01' && s <= max + '-12-31' &&
  new Date(s + 'T00:00:00Z').toJSON()?.slice(0, 10) === s
const minute = /^(?:[01]\d|2[0-3]):[0-5]\d$/
const second = /^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d$/
export function parseOffset(value) {
  const s = String(value).trim().replace(/^UTC/i, '').replace('−', '-')
  const parts = /^([+-]?)(\d{1,2}):([0-5]\d)$/.exec(s)
  const n = parts ? (parts[1] === '-' ? -1 : 1) * (+parts[2] * 60 + +parts[3]) / 60 : number(s)
  return Number.isFinite(n) && n >= -12 && n <= 14 &&
    Math.abs(n * 60 - Math.round(n * 60)) < 1e-8 ? Math.round(n * 60) / 60 : null
}
export function zoneSlots(x, side) {
  if (!goodDate(x.date, 2098)) bad(side + '-date', 'birthDate')
  if (!minute.test(x.time)) bad(side + '-time', 'birthTime')
  if (!x.timeZone) bad(side + '-timeZone', 'zone')
  let z
  try { z = resolveZone(x, x.timeZone) } catch { bad(side + '-timeZone', 'zone') }
  if (z.status === 'gap') bad(side + '-time', 'gap')
  if (z.candidates.every((s) => s.chartOffset === null)) bad(side + '-timeZone', 'seconds')
  return z.candidates
}
export function parseBirth(x, side) {
  if (!goodDate(x.date, 2098)) bad(side + '-date', 'birthDate')
  if (!minute.test(x.time)) bad(side + '-time', 'birthTime')
  if (!['female', 'male'].includes(x.gender)) bad(side + '-gender', 'gender')
  const longitude = number(x.longitude), latitude = number(x.latitude)
  if (!(Math.abs(longitude) <= 180)) bad(side + '-longitude', 'longitude')
  if (!(Math.abs(latitude) < 90)) bad(side + '-latitude', 'latitude')
  const offset = parseOffset(x.offset)
  if (x.timeZone) {
    const slots = zoneSlots(x, side)
    if (!slots.some((s) => s.chartOffset !== null && s.chartOffset === offset))
      bad(side + '-offset', x.offset ? 'mismatch' : slots.length > 1 ? 'fold' : 'choose', slots)
  }
  if (offset === null) bad(side + '-offset', 'offset')
  for (const field of ['solar', 'midnight'])
    if (!['true', 'false'].includes(x[field])) bad(side + '-' + field, 'setting')
  return { date: x.date, time: x.time, gender: x.gender, longitude, latitude, offset,
    solar: x.solar === 'true', midnight: x.midnight === 'true', ...(x.timeZone && { timeZone: x.timeZone }) }
}
export function parseQuery(x) {
  const termOffset = parseOffset(x.termOffset)
  if (termOffset === null) bad('q-termOffset', 'termOffset')
  if (x.unit === 'year') {
    if (!/^\d{4}$/.test(x.year) || +x.year < 1901 || +x.year > 2199) bad('q-year', 'year')
    return { year: +x.year, termOffset }
  }
  if (!goodDate(x.date, 2199)) bad('q-date', 'queryDate')
  if (x.unit === 'day') return { date: x.date, termOffset }
  const valid = x.unit === 'minute' ? minute : second
  if (!units.includes(x.unit) || !valid.test(x.time)) bad('q-time', x.unit === 'minute' ? 'minute' : 'second')
  return { date: x.date, time: x.time, termOffset }
}
export const unitOf = (q) => Object.hasOwn(q, 'year') ? 'year' : !q.time ? 'day' : q.time.length === 5 ? 'minute' : 'second'
export const stamp = (s) => Date.parse(s.replace(' ', 'T') + 'Z')
export const atPoint = (s, termOffset) => ({ date: s.slice(0, 10), time: s.slice(11), termOffset })
export function move(query, step) {
  const unit = unitOf(query)
  if (![-1, 1].includes(step)) bad('q-unit', 'setting')
  if (unit === 'year') return parseQuery({ ...query, unit, year: String(query.year + step) })
  const start = query.date + 'T' + (query.time || '00:00') + (unit === 'second' ? '' : ':00')
  const value = new Date(stamp(start) + step * { day: 86400000, minute: 60000, second: 1000 }[unit]).toISOString()
  return parseQuery({ unit, date: value.slice(0, 10), time: value.slice(11, unit === 'minute' ? 16 : 19),
    termOffset: query.termOffset })
}

// Keep all original segment boundaries. A partial result never supplies evidence for a missing side.
export function evaluate(req) {
  const { a, b, query } = req
  const pair = b && compareLuckCycles(a, b, query)
  const left = pair ? pair.left : luckCycle(a, query)
  const sides = [{ id: 'A', input: a, r: left }]
  if (pair) sides.push({ id: 'B', input: b, r: pair.right })
  const available = sides.filter((x) => x.r.daYun)
  const anchor = available[0]?.r
  const spans = pair?.comparison?.intervals ?? anchor?.segments ?? []
  const rows = spans.map((s) => ({
    from: s.from, until: s.until, annual: s.annual,
    entries: sides.map(({ r }) => r.segments.find((p) => p.from <= s.from && s.from < p.until) ?? null),
    leftOnly: s.leftOnly ?? null, rightOnly: s.rightOnly ?? null,
  }))
  return { req, sides, rows, q: left.query, comparison: pair?.comparison ?? null,
    spring: anchor?.liChun ?? null }
}
export function cycle(r, i) { return i === null ? null : r.daYun.cycles[i - 1] }
export function role(v) {
  const a = v.pillars.includes('annual'), d = v.pillars.includes('dayun')
  return a && d ? 'joint' : a ? 'annual' : d ? 'dayun' : 'natal'
}
