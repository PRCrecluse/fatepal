// MIT. Calendar comparisons for the pinned engine. No reading text or forecasts.
import bazi from '@openfate/bazi-engine'
import lunar from 'lunar-javascript'
import { chart, resolveZone } from './index.mjs'

const profile = 'fatepal-luck-cycle/1'
const engineVersion = 'DAYUN_SECOND_V2'
const provenance = Object.freeze({
  chartRoot: 'systems.bazi.chart',
  timing: '/daYun/timing',
  cycleRows: '/daYun/cycles',
  firstOnset: '/daYun/startDate',
  engine: '@openfate/bazi-engine 2.2.0',
  yearLabels: 'INCLUSIVE_START_AND_END_YEARS',
  calendar: 'NOMINAL_BIRTHPLACE_CIVIL',
  laterBoundaries: 'ADD_TEN_YEARS_FROM_FIRST_ONSET',
  annual: 'LI_CHUN_AT_TABLE_SECOND_FIXED_OFFSET',
  segments: 'FROM_INCLUSIVE_UNTIL_EXCLUSIVE',
})
const birthKeys = [
  'date', 'time', 'gender', 'longitude', 'latitude', 'offset', 'solar', 'midnight',
  'timeZone', 'requiredTzdb',
]
const has = (v, k) => Object.hasOwn(v, k)
const closed = (v, keys) =>
  !!v && typeof v === 'object' && !Array.isArray(v) &&
  [Object.prototype, null].includes(Object.getPrototypeOf(v)) &&
  Reflect.ownKeys(v).every((k) => keys.includes(k) && Object.getOwnPropertyDescriptor(v, k).enumerable)
const hhmm = /^([01]\d|2[0-3]):[0-5]\d$/
const isOffset = (v) => Number.isFinite(v) && v >= -12 && v <= 14 &&
  Math.abs(v * 60 - Math.round(v * 60)) <= 1e-8

function requireValue(test, code) {
  if (!test) throw Object.assign(new TypeError(code), { code })
}
function validDate(s, maxYear) {
  return typeof s === 'string' && /^\d{4}-\d\d-\d\d$/.test(s) &&
    Number(s.slice(0, 4)) >= 1901 && Number(s.slice(0, 4)) <= maxYear &&
    new Date(s + 'T00:00:00Z').toJSON()?.slice(0, 10) === s
}

// Wall labels use sortable fixed-width strings. UTC arithmetic below is only
// a timezone-independent way to advance the nominal calendar by one unit.
const wall = (ms) => new Date(ms).toISOString().slice(0, 19).replace('T', ' ')
const advance = (s, ms) => wall(Date.parse(s.replace(' ', 'T') + 'Z') + ms)
function range(q) {
  requireValue(closed(q, ['year', 'date', 'time', 'termOffset']), 'INVALID_QUERY')
  const termOffset = has(q, 'termOffset') ? q.termOffset : 8
  requireValue(isOffset(termOffset), 'INVALID_TERM_OFFSET')
  const termClock = has(q, 'termOffset') ? 'FIXED_OFFSET' : 'TERM_TABLE_UTC_PLUS_8'
  if (has(q, 'year')) {
    const y = q.year
    requireValue(Number.isInteger(y) && y >= 1901 && y <= 2199 &&
      !has(q, 'date') && !has(q, 'time'), 'INVALID_QUERY')
    return { unit: 'year', year: y, from: y + '-01-01 00:00:00', until: (y + 1) + '-01-01 00:00:00',
      termOffset, termClock }
  }
  requireValue(has(q, 'date') && validDate(q.date, 2199), 'INVALID_QUERY')
  const full = has(q, 'time')
  if (full) requireValue(typeof q.time === 'string' &&
    (hhmm.test(q.time) || /^([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/.test(q.time)), 'INVALID_QUERY')
  const minute = full && q.time.length === 5
  const unit = !full ? 'day' : minute ? 'minute' : 'second'
  const from = q.date + ' ' + (full ? q.time + (minute ? ':00' : '') : '00:00:00')
  return { unit, year: Number(q.date.slice(0, 4)), from,
    until: advance(from, !full ? 86400000 : minute ? 60000 : 1000), termOffset, termClock }
}

function civil(text) {
  const [year, month, day, hour, minute, second] = text.split(/[- :]/).map(Number)
  return { year, month, day, hour, minute, second }
}
const plusYears = (text, years) =>
  bazi.addDaYunOffset(civil(text), { years, months: 0, days: 0, hours: 0 })
function yearPillar(at) {
  const { year, month, day, hour, minute, second } = civil(at)
  return lunar.Solar.fromYmdHms(year, month, day, hour, minute, second).getLunar().getYearInGanZhiExact()
}

// Two annual labels are possible within one Gregorian year. Convert only the
// solar term from the provider's +08 table to the selected fixed reference clock.
function spring({ year, termOffset }) {
  const table = lunar.Solar.fromYmd(year, 6, 15).getLunar().getJieQiTable()
  const liChun = table[lunar.I18n.getMessage('jq.liChun')]
  requireValue(liChun?.getYear() === year, 'TERM_TABLE_UNAVAILABLE')
  const tableTime = liChun.toYmdHms()
  const epoch = Date.parse(tableTime.replace(' ', 'T') + '+08:00')
  const before = yearPillar(advance(tableTime, -1000))
  const after = yearPillar(tableTime)
  requireValue(before !== after, 'TERM_TABLE_UNAVAILABLE')
  return { provider: 'lunar-javascript 1.7.7', tableTime, tableOffset: 8,
    utc: new Date(epoch).toISOString().replace('.000Z', 'Z'),
    at: wall(epoch + Math.round(termOffset * 60) * 60000), before, after }
}

function unavailable(reason, source, extra = {}) {
  return { profile, status: 'UNAVAILABLE', reason, source, ...extra, daYun: null,
    ages: null, boundaries: [], yearCycleIndex: null, liChun: null, segments: [] }
}

// A known minute is calculated at second 00. Warn about a term strictly
// inside that minute, even if the selected cycle direction points away from it.
function checkBirthMinute(instant) {
  const next = bazi.getJieInterval(Date.parse(instant) / 1000, true)
  if (!next) return { assumedSecond: 0, status: 'CHECK_UNAVAILABLE', insideJie: null }
  const inside = next.intervalSeconds > 0 && next.intervalSeconds < 60
  return { assumedSecond: 0, status: inside ? 'CONTAINS_JIE' : 'NO_INTERIOR_JIE',
    insideJie: inside ? next : null }
}

function build(input) {
  requireValue(closed(input, birthKeys), 'INVALID_INPUT')
  const { timeZone, requiredTzdb, ...v } = input
  requireValue(validDate(v.date, 2098) && ['female', 'male'].includes(v.gender) &&
    Number.isFinite(v.latitude) && Math.abs(v.latitude) < 90 &&
    Number.isFinite(v.longitude) && Math.abs(v.longitude) <= 180 &&
    ['midnight', 'solar'].every((k) => !has(v, k) || typeof v[k] === 'boolean'), 'INVALID_INPUT')
  if (has(v, 'offset')) requireValue(isOffset(v.offset), 'INVALID_OFFSET')
  if (has(input, 'timeZone')) requireValue(typeof timeZone === 'string' && timeZone.length > 0, 'INVALID_ZONE')
  if (has(input, 'requiredTzdb')) requireValue(timeZone && typeof requiredTzdb === 'string' &&
    /^[0-9]{4}[a-z]{1,3}$/.test(requiredTzdb), 'INVALID_TZDB')
  if (!has(v, 'time') || v.time === null || v.time === '') return unavailable('UNKNOWN_BIRTH_TIME', 'input')
  requireValue(typeof v.time === 'string' && hhmm.test(v.time), 'INVALID_TIME')
  let zoneCheck = null
  if (timeZone) {
    let resolved
    try {
      resolved = resolveZone(v, timeZone)
    } catch {
      return unavailable('INVALID_TIMEZONE', 'zone')
    }
    const { candidates, status, tzdb } = resolved
    const n = candidates.findIndex((c) => c.chartOffset !== null &&
      c.offsetSeconds === Math.round(v.offset * 60) * 60)
    zoneCheck = { status, count: candidates.length, occurrence: n < 0 ? null : n + 1, tzdb }
    const stop = (reason) => unavailable(reason, 'zone', { zoneCheck })
    if (requiredTzdb && requiredTzdb !== tzdb) return stop('TZDB_MISMATCH')
    if (status === 'gap') return stop('NONEXISTENT_CIVIL_TIME')
    if (candidates.every((c) => c.chartOffset === null)) return stop('UNSUPPORTED_ZONE_OFFSET')
    if (status === 'fold' && !has(v, 'offset')) return stop('AMBIGUOUS_CIVIL_TIME')
    if (has(v, 'offset') && n < 0) return stop('OFFSET_MISMATCH')
  }
  if (!has(v, 'offset')) return unavailable(timeZone ? 'MISSING_OFFSET' : 'MISSING_TIMEZONE', 'input', { zoneCheck })
  const report = chart(v)
  const c = report.systems.bazi.chart
  const d = c.daYun
  const { instant, baziClock, chartTerms, atInstant, different } = report.timingAudit
  const context = {
    zoneCheck, pillars: c.fourPillars, dayMaster: c.dayMaster,
    clock: { instant, baziClock, chartTerms, atInstant, different, offset: v.offset,
      birthMinute: checkBirthMinute(instant),
      solar: report.input.solar, midnight: report.input.midnight },
    receipt: d.timing,
  }
  if (d.timing.version !== engineVersion) return unavailable('VERSION_MISMATCH', 'engine', context)
  if (d.timing.status !== 'CALCULATED') return unavailable(d.timing.reason, 'engine', context)

  const birth = v.date + ' ' + v.time + ':00'
  const first = d.startDate
  const n = d.cycles.length
  const ageLabel = Number(first.slice(0, 4)) - Number(v.date.slice(0, 4))
  requireValue(n === 9 && first >= birth && ageLabel === d.startAge &&
    d.cycles.every((x, i) => x.index === i + 1 && x.startYear === d.startYear + 10 * i &&
      x.endYear === x.startYear + 9 && x.startAge === ageLabel + 10 * i && x.endAge === x.startAge + 9),
  'UNEXPECTED_ENGINE_RANGE')
  const ages = {
    engineYearDifference: d.startAge, symbolicYears: d.startOffset.years,
    completedAnniversaries: ageLabel - Number(plusYears(birth, ageLabel) > first),
  }
  const boundaries = [
    { at: birth, source: 'BIRTH', index: null },
    { at: first, source: 'ENGINE_FIRST_ONSET', index: 1 },
  ]
  // Always count from first onset, including after a clamped 29 February.
  for (let i = 1; i <= n; i++) {
    boundaries.push({ at: plusYears(first, i * 10), index: i < n ? i + 1 : null,
      source: i < n ? 'DERIVED_ANNIVERSARY' : 'DERIVED_LIMIT' })
  }
  const natal = Object.fromEntries(['year', 'month', 'day', 'hour'].map((k) => [k, c.pillars[k].branch]))
  return { profile, status: 'CALCULATED', reason: null, ...context,
    daYun: d, natal, ages, boundaries }
}

function roleCounts(interactions) {
  const counts = { natal: 0, dayun: 0, annual: 0, joint: 0 }
  for (const { pillars } of interactions) {
    const d = pillars.includes('dayun'), a = pillars.includes('annual')
    counts[d ? (a ? 'joint' : 'dayun') : a ? 'annual' : 'natal']++
  }
  return counts
}
const cut = (q, points) =>
  [q.from, ...new Set(points.filter((t) => q.from < t && t < q.until).sort()), q.until]
function select(base, query) {
  if (!base.daYun) return { ...base, query, provenance }
  const liChun = spring(query)
  const { cycles } = base.daYun
  const label = cycles.find((d) => d.startYear <= query.year && query.year <= d.endYear)
  const yearCycleIndex = label?.index ?? null
  const cuts = cut(query, [...base.boundaries.map((b) => b.at), liChun.at])
  const segments = cuts.slice(0, -1).map((from, i) => {
    const gate = base.boundaries.filter((b) => b.at <= from).at(-1)
    const phase = !gate ? 'BEFORE_BIRTH' : gate.source === 'BIRTH' ? 'BEFORE_ONSET'
      : gate.index === null ? 'BEYOND_NINE' : 'ACTIVE'
    const cycleIndex = gate?.index ?? null
    const annual = from < liChun.at ? liChun.before : liChun.after
    const row = { from, until: cuts[i + 1], phase, annual, cycleIndex, source: gate?.source ?? null,
      yearLabelMatches: cycleIndex === null && yearCycleIndex === null ? null : cycleIndex === yearCycleIndex }
    if (phase !== 'ACTIVE') return { ...row, interactionInput: null, interactions: null, counts: null }
    const dayunBranch = cycles[cycleIndex - 1].branch
    const annualBranch = annual[1]
    const { year, month, day, hour } = base.natal
    const interactionInput = { yearBranch: year, monthBranch: month, dayBranch: day, hourBranch: hour,
      dayunBranch, annualBranch }
    const interactions = bazi.detectInteractions(base.natal, { dayunBranch, annualBranch })
    return { ...row, interactionInput, interactions, counts: roleCounts(interactions) }
  })
  return { ...base, query, provenance, yearCycleIndex, liChun, segments }
}

/** One chart, repeated queries. Closing cannot erase copies already returned. */
export function createLuckCycleReader(input) {
  let base = build(input)
  return {
    read(query) {
      requireValue(base, 'READER_CLOSED')
      // A caller editing one returned object must not change the next query.
      return select(JSON.parse(JSON.stringify(base)), range(query))
    },
    close() { base = null },
  }
}

export function luckCycle(input, query) {
  const q = range(query)
  return select(build(input), q)
}

function alignment(left, right) {
  if (!left.daYun || !right.daYun) return null
  const L = left.daYun, R = right.daYun
  const comparison = {
    sameOnset: L.startDate === R.startDate, sameDirection: L.isForward === R.isForward,
    sameYearAge: L.startAge === R.startAge,
    sameSequence: L.cycles.every((c, i) => c.ganZhi === R.cycles[i].ganZhi),
    sameTenGods: L.cycles.every((c, i) => c.stemTenGod === R.cycles[i].stemTenGod &&
      c.branchTenGod === R.cycles[i].branchTenGod),
  }
  const points = cut(left.query, [...left.segments, ...right.segments].map((v) => v.from))
  const find = (result, t) => result.segments.find((s) => s.from <= t && t < s.until)
  const diff = (a, b) => a.interactions.filter((x) => !b.interactions.some((y) => y.id === x.id)).map((x) => x.id)
  comparison.intervals = points.slice(0, -1).map((from, i) => {
    const a = find(left, from), b = find(right, from)
    const comparable = a.interactions !== null && b.interactions !== null
    return { from, until: points[i + 1], annual: a.annual,
      leftPhase: a.phase, rightPhase: b.phase, leftIndex: a.cycleIndex, rightIndex: b.cycleIndex,
      leftOnly: comparable ? diff(a, b) : null, rightOnly: comparable ? diff(b, a) : null }
  })
  return comparison
}

/** Align both nominal calendars at every cut. Null means no supported comparison. */
export function compareLuckCycles(left, right, query) {
  const q = range(query)
  const a = select(build(left), q), b = select(build(right), { ...q })
  return { profile, left: a, right: b, comparison: alignment(a, b) }
}
