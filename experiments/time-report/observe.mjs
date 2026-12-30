// SPDX-License-Identifier: MIT
// Synthetic or user-supplied local minutes only. See NOTICE.md in this directory.
// Reuse the engines in src/engines.mjs without rebuilding 147 unrelated pattern rows.
import bazi from '@openfate/bazi-engine'
import sun from '@openfate/true-solar-time'
import { natal } from '../../vendor/openfate/ziwei-engine/src/chart.cjs'
import { readZiweiChart } from '../../vendor/openfate/ziwei-engine/src/readings.cjs'
import western from '../../vendor/openfate/astrology-engine/src/index.cjs'
import { chart, offsetText, evidence } from '../../src/index.mjs'
import { explore } from '../../src/personal-report-themes.mjs'
import { wording } from '../../src/personal-report-prompts.mjs'
import { timingAudit } from '../../src/timing.mjs'
import { inputAt, clockSplit } from '../window/scan.mjs'

const equal = (x, y) => JSON.stringify(x) === JSON.stringify(y)
const angle = '/midheaven/longitude'
function check(ok) {
  if (!ok) throw Object.assign(Error('A field could not be verified against its chart.'), { code: 'SOURCE' })
}

// The time correction follows OpenFate Engineering's Zi Wei clock in chart.cjs.
// Only placement date and two-hour index go into bySolar for a fixed gender and school.
// This cache is scoped to ONE call. Recompute the clock itself at every instant.
function seat(local, slot, cache) {
  const instant = new Date(slot.utc)
  const correction = local.solar
    ? Math.round((4 * local.longitude + sun.calculateMeeusEquationOfTime(instant)
      - Math.round(slot.chartOffset * 60)) * 60) : 0
  const ms = Date.parse(slot.local + ':00Z') + correction * 1000
  const date = new Date(ms)
  const h = date.getUTCHours()
  const clock = date.toISOString().slice(0, 19)
  const placement = new Date(ms + (!local.midnight && h === 23 ? 86400000 : 0))
    .toISOString().slice(0, 10)
  const branch = Math.floor((h + 1) / 2) % 12
  const key = placement + '/' + branch
  if (!cache.has(key)) {
    const raw = natal({
      datetime: slot.local + ':00' + offsetText(local.offset), gender: local.gender,
      longitude: local.longitude, clock: local.solar ? 'apparent-solar' : 'civil',
      dayBoundary: local.midnight ? 'midnight' : 'zi-23',
    })
    const time = raw.timing
    check(time.instant === instant.toISOString() && time.clockDateTime === clock &&
      time.placementDate === placement && time.hourIndex === branch &&
      time.correctionSeconds === correction)
    cache.set(key, readZiweiChart(raw).chart)
  }
  return { key, clock, placement, chart: cache.get(key) }
}

function moment(input, slot, cache) {
  const local = inputAt(input, slot)
  const { date, time, longitude, latitude, gender, offset, midnight, solar } = local
  const [year, month, day] = date.split('-').map(Number)
  const [hour, minute] = time.split(':').map(Number)
  const raw = bazi.calculateBaziChart({
    year, month, day, hour, minute, gender, timezone: offset, longitude, dstOffset: 0,
    dayBoundaryMode: midnight ? 'MIDNIGHT_00' : 'ZI_HOUR_23',
    enableTrueSolarTime: solar, daYunTimingVersion: 'DAYUN_SECOND_V2',
  })
  const pillars = ['year', 'month', 'day', 'hour'].map((name) => raw.pillars[name].ganZhi).join(' ')
  const z = seat(local, slot, cache)
  const w = western.readWesternChart(western.calculateWesternChart({
    datetime: slot.local + ':00' + offsetText(offset), longitude, latitude,
    houseSystem: 'whole-sign', orb: 6,
  })).chart
  const baziClock = raw.solarTimeInfo?.trueSolarDateTime?.replace(' ', 'T') || z.clock
  const audit = timingAudit({
    instant: new Date(slot.utc).toISOString(), pillars, baziClock, ziweiClock: z.clock,
  }, raw.daYun?.timing)
  const split = clockSplit(baziClock, z.clock, midnight)
  const fields = {
    ...slot, pillars, baziClock, ziweiClock: z.clock, placement: z.placement,
    differenceSeconds: audit.clockDeltaSeconds, split, termDifferences: audit.different,
    termsAtInstant: audit.atInstant, mcLongitude: w.midheaven.longitude,
  }
  return { local, fields, z, systems: { bazi: raw, ziwei: z.chart, western: w } }
}

// Only the exact Midheaven longitude in the work report may move within a group.
// It is retained in every minute and compared as evidence. Never use a chapter's
// numeric value from a neighbouring time. See evidenceAt and the direct replay tests.
function signature(m) {
  const w = m.systems.western
  return JSON.stringify([
    m.fields.pillars, m.z.key, w.houseSystem, w.ascendant.sign, w.midheaven.sign,
    w.positions.map((v) => [v.body, v.sign, v.house]),
  ])
}

function makeReading(m, topic, language, t) {
  const full = chart(m.local)
  check(full.summary.instant === new Date(m.fields.utc).toISOString() &&
    full.summary.pillars === m.fields.pillars && full.summary.ziweiDate === m.fields.placement &&
    full.summary.baziClock === m.fields.baziClock && full.summary.ziweiClock === m.fields.ziweiClock &&
    full.summary.midheaven === m.fields.mcLongitude)
  const report = explore(full, topic, language, t)
  const refs = {}
  for (const section of report.sections) {
    refs[section.system] = section.evidence.map(({ pointer, value }) =>
      section.system === 'western' && pointer === angle
        ? { pointer, from: 'mcLongitude' } : { pointer, value })
  }
  const facets = report.facets.map(({ label, value }, i) => {
    if (topic === 'work' && i === 8) {
      check(value === m.fields.mcLongitude + '°')
      return { label, from: 'mcLongitude' }
    }
    return { label, value }
  })
  check(facets.length === (topic === 'work' ? 10 : 9))
  return {
    prompts: [report.summary, report.finding, report.alternative, ...report.checks],
    facets, refs,
    relation: report.sections[0].relationship?.ruleId ?? null,
    borrowing: report.sections[1].palace.mode === 'borrow',
  }
}

function resolved(ref, m) {
  return ref.from ? m.fields[ref.from] : ref.value
}

function supported(group, m) {
  for (const [system, refs] of Object.entries(group.refs)) {
    const rows = evidence({ chart: m.systems[system] }, { evidence: refs.map((ref) => ref.pointer) })
    if (!rows.every(({ value }, i) => equal(value, resolved(refs[i], m)))) return false
  }
  if (group.relation && bazi.readBaziRelationship(m.systems.bazi).ruleId !== group.relation) return false
  return true
}

export function observe(input, schedule, topic, language, progress) {
  const t = wording(language)
  const states = [], slots = [], seen = new Map(), placements = new Map()
  for (const [i, slot] of schedule.entries()) {
    const m = moment(input, slot, placements)
    const key = signature(m)
    let state = seen.get(key)
    if (state === undefined) {
      state = states.length
      const group = makeReading(m, topic, language, t)
      states.push({ first: i, ...group })
      seen.set(key, state)
    }
    // Resolve the cited values at every minute, including the angles that keep moving.
    check(supported(states[state], m))
    slots.push({ ...m.fields, state })
    if (i % 16 === 0 || i + 1 === schedule.length) progress('chart', i + 1, schedule.length)
  }
  return { states, slots }
}
