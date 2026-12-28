// MIT · one explicit civil input, an effective date range, no current time or ambient timezone.
import { natal } from '../../vendor/openfate/ziwei-engine/src/chart.cjs'
import { maxTimingDays, ziweiTiming, ziweiTimingWindow } from '../../src/ziwei-timing.mjs'

export const limit = maxTimingDays
export const firstDate = '1900-01-31'
export const lastDate = '2099-12-31'
export const layerKeys = ['natal', 'decadal', 'age', 'yearly', 'monthly']
export const moving = layerKeys.slice(1)
const ms = 86400000
const utc = (date) => Date.parse(date + 'T00:00:00Z')
const label = (value) => new Date(value).toISOString().slice(0, 10)
export const addDays = (date, n) => label(utc(date) + n * ms)
export const distance = (from, date) => (utc(date) - utc(from)) / ms
const base = Object.freeze({
  birth: '1995-06-15', time: '09:37', offset: '+08:00', gender: 'female',
  boundary: 'midnight', clock: 'civil', longitude: '',
})
export const cases = [
  { id: 'leap', data: { ...base, from: '2025-08-08', to: '2025-08-09' } },
  { id: 'month', data: { ...base, from: '2025-07-24', to: '2025-08-24' } },
  { id: 'year', data: { ...base, from: '2026-02-16', to: '2026-02-17' } },
  { id: 'child', data: { ...base, birth: '1994-06-15', from: '1995-01-30', to: '1995-01-31' } },
  { id: 'limit', data: { ...base, birth: '1901-06-15', from: '2021-02-11', to: '2021-02-12' } },
]
export const caseById = (id) => cases.find((item) => item.id === id)
export function validDate(s) {
  if (typeof s !== 'string' || s.length !== 10 || !/^\d{4}-\d\d-\d\d$/.test(s) || s < firstDate || s > lastDate)
    return false
  const n = utc(s)
  return Number.isFinite(n) && label(n) === s
}

export class InputError extends Error {
  constructor(field, code) {
    super('Check the chart settings.')
    this.field = field
    this.code = code
  }
}

function check(ok, field, code = field) {
  if (!ok) throw new InputError(field, code)
}

export function calculate(input) {
  const { birth, time, offset, gender, boundary, clock, longitude, from, to } = input
  check(validDate(birth), 'birth', 'date')
  check(typeof time === 'string' && time.length === 5 && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time), 'time')
  check(typeof offset === 'string' && offset.length === 6 && /^[+-](?:(?:0\d|1[0-3]):[0-5]\d|14:00)$/.test(offset)
    && offset !== '-00:00', 'offset')
  check(['male','female'].includes(gender), 'gender')
  check(['midnight','zi-23'].includes(boundary), 'boundary')
  check(['civil','apparent-solar'].includes(clock), 'clock')
  const args = { datetime: birth + 'T' + time + ':00' + offset, gender, clock,
    dayBoundary: boundary, leapMonth: 'split-halves' }
  if (clock === 'apparent-solar') {
    check(typeof longitude === 'string' && longitude.length <= 16 && /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(longitude)
      && Math.abs(Number(longitude)) <= 180, 'longitude')
    args.longitude = Number(longitude)
  }
  check(validDate(from), 'from', 'date')
  check(validDate(to), 'to', 'date')
  check(to >= from, 'to', 'order')
  check(distance(from, to) < limit, 'to', 'length')
  let root
  try {
    root = natal(args)
  } catch {
    throw new InputError('birth', 'placement')
  }
  check(from >= root.timing.placementDate, 'from', 'early')
  const span = ziweiTimingWindow(root, from, to)
  return { root, span }
}

export function inspect(model, date) {
  const { root, span } = model
  check(validDate(date) && span.first.date <= date && date <= span.last.date, 'from', 'date')
  return ziweiTiming(root, date)
}

// Keep the chosen star at its actual natal slot. A second layer may name the same
// slot even when it does not assign a transformation to that particular star.
export function pick(view, key, slot) {
  const { layers, overlaps } = view
  if (!layerKeys.includes(key) || !layers[key].transformations || !Number.isInteger(slot) || slot < 0 || slot > 3) {
    const match = overlaps.find((r) => r.samePair && !r.sameSeat) ?? overlaps.find((r) => r.sameStem && !r.sameSeat)
    key = match?.left ?? 'monthly'
    const choices = layers[key].transformations
    const hit = choices.findIndex((r) => r.natalType && r.natalType !== r.type)
    slot = hit === -1 ? 0 : hit
  }
  const left = layers[key]
  const mark = left.transformations[slot]
  const options = layerKeys.filter((k) => k !== key && layers[k].transformations).map((k) => {
    const right = layers[k]
    const same = right.transformations.find((r) => r.star === mark.star)
    return { k, same, differentSeat: left.index !== right.index, sameStem: left.stem === right.stem,
      samePair: left.stem === right.stem && left.branch === right.branch }
  })
  const { k, same } = options.find((x) => x.differentSeat && x.samePair) ??
    options.find((x) => x.differentSeat && x.sameStem) ??
    options.find((x) => x.same && x.differentSeat) ??
    options.find((x) => x.same) ?? options.find((x) => x.k === 'natal') ?? options[0]
  return { key, slot, mark, other: k, otherMark: same ?? null }
}
