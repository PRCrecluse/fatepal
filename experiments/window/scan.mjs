// Compare whole local minutes. Observations are sorted by UTC, not by a clock that may repeat.
import {
  chart,
  resolveZone,
  evidence,
  offsetText,
  attribution,
  appVersion,
} from '../../src/index.mjs'
import { cycleOnset } from '../../src/comparison-details.mjs'
import { englishNotes } from '../../src/notes.mjs'

export const version = '1.0.0'
export const systems = ['bazi', 'ziwei', 'western']
export const columns = [
  'year',
  'month',
  'day',
  'hour',
  'ziweiDate',
  'lifeBranch',
  'lifeStars',
  'bodyBranch',
  'ascendantSign',
  'mcSign',
  'sunSign',
  'moonSign',
]
const minute = 60000,
  day = 1440 * minute
const hhmm = /^(?:[01]\d|2[0-3]):[0-5]\d$/
const keys = [
  'date',
  'from',
  'to',
  'longitude',
  'latitude',
  'gender',
  'midnight',
  'solar',
  'zone',
  'offset',
]
export class WindowError extends Error {
  constructor(code, message) {
    super(message)
    this.name = 'WindowError'
    this.code = code
  }
}
function check(test, code, reason) {
  if (!test) throw new WindowError(code, reason)
}
export function bounds(input) {
  check(
    input &&
      typeof input === 'object' &&
      !Array.isArray(input) &&
      Reflect.ownKeys(input).every((k) => keys.includes(k)) &&
      keys.slice(0, 8).every((k) => Object.hasOwn(input, k)),
    'FIELDS',
    'Supply only the documented window fields.',
  )
  const { date, from, to, longitude, latitude, gender, midnight, solar, zone, offset } = input
  check(
    typeof date === 'string' &&
      /^\d{4}-\d\d-\d\d$/.test(date) &&
      date >= '1901-01-01' &&
      date <= '2098-12-31',
    'DATE',
    'Use a Gregorian date in 1901–2098.',
  )
  const startDay = Date.parse(date + 'T00:00:00Z')
  check(
    Number.isFinite(startDay) && new Date(startDay).toISOString().slice(0, 10) === date,
    'DATE',
    'Use a valid Gregorian date.',
  )
  check(
    [from, to].every((t) => typeof t === 'string' && hhmm.test(t)),
    'TIME',
    'Use HH:mm for both endpoints.',
  )
  check(
    [longitude, latitude].every(Number.isFinite) &&
      Math.abs(latitude) < 90 &&
      Math.abs(longitude) <= 180,
    'COORD',
    'Check latitude and longitude.',
  )
  check(
    ['female', 'male'].includes(gender) && [solar, midnight].every((v) => typeof v === 'boolean'),
    'CONVENTION',
    'Check cycle and clock options.',
  )
  const named = Object.hasOwn(input, 'zone')
  check(
    named !== Object.hasOwn(input, 'offset'),
    'ZONE',
    'Use either a named time zone or a fixed offset.',
  )
  if (named)
    check(
      typeof zone === 'string' && zone.length > 0 && zone.length <= 96,
      'ZONE',
      'Check the time zone name.',
    )
  else
    check(
      Number.isFinite(offset) &&
        offset >= -12 &&
        offset <= 14 &&
        Math.abs(offset * 60 - Math.round(offset * 60)) <= 1e-8,
      'OFFSET',
      'Use a whole-minute UTC offset between -12 and +14 hours.',
    )
  const start = Date.parse(date + 'T' + from + ':00Z')
  const end = Date.parse(date + 'T' + to + ':00Z') + (from > to ? day : 0)
  check(end < Date.UTC(2099, 0, 1), 'DATE', 'The last local date must be in 1901–2098.')
  return { start, end, count: (end - start) / minute + 1, named }
}

function block(list, local, reason) {
  const last = list.at(-1)
  const at = Date.parse(local + ':00Z')
  if (last && last.reason === reason && Date.parse(last.last + ':00Z') + minute === at) {
    last.last = local
    last.minutes++
  } else list.push({ first: local, last: local, minutes: 1, reason })
}

// For each wall minute, keep every round-tripped UTC candidate. A gap is intentionally empty.
export function timeline(input, progress = () => {}) {
  const { start, count, named } = bounds(input)
  const schedule = [],
    overlaps = [],
    gaps = [],
    unsupported = []
  let tzdb = null,
    repeated = 0,
    skipped = 0,
    extra = 0
  for (let i = 0; i < count; i++) {
    const wall = start + minute * i,
      local = new Date(wall).toISOString().slice(0, 16)
    let list
    if (named) {
      const resolved = resolveZone({ date: local.slice(0, 10), time: local.slice(11) }, input.zone)
      tzdb = resolved.tzdb
      list = resolved.candidates
    } else {
      const m = Math.round(input.offset * 60)
      list = [
        {
          chartOffset: m / 60,
          offset: offsetText(m / 60),
          utc: new Date(wall - m * minute).toISOString().replace('.000Z', 'Z'),
        },
      ]
    }
    if (list.length > 1) {
      repeated++
      extra += list.length - 1
      block(overlaps, local, 'fold')
    }
    if (!list.length) {
      skipped++
      block(gaps, local, 'gap')
    }
    for (const [k, entry] of list.entries()) {
      const { utc, offset, chartOffset } = entry
      const slot = { local, offset, utc, occurrence: k + 1, candidates: list.length }
      if (chartOffset === null) unsupported.push(slot)
      else schedule.push({ ...slot, chartOffset })
    }
    if (i % 48 === 0 || i === count - 1) progress('clock', i + 1, count)
  }
  schedule.sort((x, y) => (x.utc < y.utc ? -1 : x.utc > y.utc ? 1 : 0))
  return {
    tzdb,
    wallMinutes: count,
    skipped,
    repeated,
    extra,
    gaps,
    overlaps,
    unsupported,
    schedule,
  }
}

export function inputAt(input, slot) {
  const { longitude, latitude, gender, midnight, solar } = input
  return {
    date: slot.local.slice(0, 10),
    time: slot.local.slice(11),
    offset: slot.chartOffset,
    longitude,
    latitude,
    gender,
    midnight,
    solar,
  }
}
// Compare both clock labels under the requested day convention. A difference
// of only one second can cross a day or a two-hour boundary.
export function clockSplit(a, b, midnight) {
  const position = (clock) => {
    const ms = Date.parse(clock + 'Z'),
      h = Number(clock.slice(11, 13))
    return [Math.floor((ms + (midnight ? 0 : 3600000)) / day), Math.floor(((h + 1) % 24) / 2)]
  }
  const [x, y] = position(a),
    [p, q] = position(b)
  return { day: x !== p, hour: y !== q }
}
function read(slot, report) {
  const cycle = cycleOnset(report.systems.bazi)
  const x = report.summary,
    w = report.systems.western.chart
  const [year, month, day, hour] = x.pillars.split(' ')
  const {
    ziweiDate,
    lifeBranch,
    lifeStars,
    bodyBranch,
    ascendantSign,
    ascendant,
    midheaven,
    sun,
    moon,
    baziClock,
    ziweiClock,
  } = x
  const { clockDeltaSeconds, different, atInstant } = report.timingAudit
  const sign = (name) => w.positions.find((p) => p.body === name).sign
  check(
    report.summary.instant === slot.utc.replace('Z', '.000Z'),
    'INSTANT',
    'The chart and wall clock did not resolve to the same UTC instant.',
  )
  return {
    ...slot,
    year,
    month,
    day,
    hour,
    ziweiDate,
    lifeBranch,
    lifeStars,
    bodyBranch,
    ascendantSign,
    mcSign: w.midheaven.sign,
    sunSign: sign('Sun'),
    moonSign: sign('Moon'),
    ascendant,
    midheaven,
    sun,
    moon,
    baziClock,
    ziweiClock,
    clockDeltaSeconds,
    clockSplit: clockSplit(baziClock, ziweiClock, report.input.midnight),
    onsetStatus: cycle.status,
    onsetReason: cycle.reason || '',
    cycleStart: cycle.startDate || '',
    cycleDirection: cycle.direction || '',
    firstCycle: cycle.firstCycle || '',
    termDifferences: different,
    atInstant,
  }
}
export function adjacent(a, b) {
  return (
    a.offset === b.offset &&
    a.occurrence === b.occurrence &&
    a.candidates === b.candidates &&
    Date.parse(b.utc) - Date.parse(a.utc) === minute
  )
}
function slices(rows) {
  const groups = []
  for (const [i, r] of rows.entries()) {
    const prev = rows[i - 1]
    const changes = prev ? columns.filter((k) => r[k] !== prev[k]) : []
    if (!prev || !adjacent(prev, r) || changes.length) groups.push({ first: i, last: i, changes })
    else groups.at(-1).last = i
  }
  return groups
}
function passage(c) {
  return JSON.stringify([c.title, c.parts ? c.parts.map(({ name, text }) => [name, text]) : c.text])
}
function inspect(report, state, index) {
  for (const k of systems) {
    const system = report.systems[k]
    const notes = englishNotes(k, system)
    for (const [n, c] of system.chapters.entries()) {
      const en = notes[n]
      check(en.id === c.id, 'CHAPTER', 'The chapter order differs between the two editions.')
      const key = k + '/' + c.id
      const values = {
        reading: passage(c),
        english: passage(en),
        evidence: JSON.stringify(evidence(system, c)),
        englishEvidence: JSON.stringify(evidence(system, en)),
      }
      if (index === 0) {
        state.set(key, {
          system: k,
          id: c.id,
          title: c.title,
          en: en.title,
          firstChange: { reading: null, english: null, evidence: null, englishEvidence: null },
          values,
        })
      } else {
        const row = state.get(key)
        for (const mode of Object.keys(values))
          if (row.firstChange[mode] === null && values[mode] !== row.values[mode])
            row.firstChange[mode] = index
      }
    }
  }
}
function ruleSummary(report, state) {
  for (const name of systems)
    for (const rule of report.systems[name].patterns) {
      const key = name + '/' + rule.id
      if (!state.has(key)) state.set(key, { system: name, id: rule.id, statuses: {} })
      const { statuses } = state.get(key)
      statuses[rule.status] = (statuses[rule.status] || 0) + 1
    }
}
/** A zero or single result has no cross-time stability claim. An unsupported historical
 * offset makes the analysis partial, even if the other clock labels were calculable. */
export function scan(input, progress = () => {}) {
  const { schedule, ...clock } = timeline(input, progress)
  const rows = [],
    chapterState = new Map(),
    ruleState = new Map()
  for (const [i, slot] of schedule.entries()) {
    const report = chart(inputAt(input, slot))
    rows.push(read(slot, report))
    inspect(report, chapterState, i)
    ruleSummary(report, ruleState)
    if (i % 4 === 0 || i + 1 === schedule.length) progress('chart', i + 1, schedule.length)
  }
  const compare = rows.length >= 2
  const fields = columns.map((key) => {
    const values = [...new Set(rows.map((r) => r[key]))]
    const first = rows.findIndex((r) => r[key] !== rows[0][key])
    return { key, values, firstChange: first < 0 ? null : first }
  })
  const chapters = Array.from(chapterState.values(), ({ values, ...row }) => row)
  const rules = Array.from(ruleState.values())
  const quality = clock.unsupported.length
    ? 'partial'
    : !rows.length
      ? 'gap'
      : !compare
        ? 'one'
        : 'compared'
  const matched = rules
    .filter(
      (r) =>
        Object.keys(r.statuses).length === 1 && ('match' in r.statuses || 'matched' in r.statuses),
    )
    .map((x) => x.system + '/' + x.id)
  const changedRules = rules
    .filter((r) => Object.keys(r.statuses).length > 1)
    .map((x) => x.system + '/' + x.id)
  const stats = {
    observations: rows.length,
    quality,
    canCompare: compare,
    matchedThroughout: compare ? matched : [],
    changedRules,
    onsetWarnings: rows.filter((r) => r.onsetStatus !== 'CALCULATED').length,
    boundaryWarnings: rows.filter((r) => r.clockSplit.day || r.clockSplit.hour).length,
    clockWarnings: rows.filter((r) => r.clockDeltaSeconds !== 0).length,
    termWarnings: rows.filter((r) => r.termDifferences.length).length,
    stableFields: compare ? fields.filter((x) => x.values.length === 1).length : null,
    stableChapters: compare
      ? Object.fromEntries(
          ['reading', 'english', 'evidence', 'englishEvidence'].map((mode) => [
            mode,
            chapters.filter((c) => c.firstChange[mode] === null).length,
          ]),
        )
      : null,
  }
  return {
    version,
    appVersion,
    input: { ...input },
    clock,
    stats,
    fields,
    segments: slices(rows),
    chapters,
    rules,
    rows,
    attribution,
  }
}

/** Recalculate only a user-selected observation, keeping the full readings out of each scan row. */
export function chapterAt(result, index, system, id, language = 'en') {
  check(
    Number.isInteger(index) && index >= 0 && index < result.rows.length && systems.includes(system),
    'SELECTION',
    'Select a computed row and system.',
  )
  const row = chart(inputAt(result.input, result.rows[index])).systems[system]
  const chapters = language === 'en' ? englishNotes(system, row) : row.chapters
  const chapter = chapters.find((c) => c.id === id)
  check(chapter, 'CHAPTER', 'Unknown chapter.')
  return {
    index,
    system,
    id,
    title: chapter.title,
    parts: chapter.parts?.map(({ name, text }) => ({ name, text })) || [
      { name: '', text: chapter.text },
    ],
    evidence: evidence(row, chapter),
  }
}
