// MIT. Reuse one label in three calculations and keep their time bases separate.
import { luckCycle } from './luck-cycle.mjs'
import { createZiweiPalaceReader } from './ziwei-palace.mjs'
import { ziweiTiming, ZiweiTimingError } from './ziwei-timing.mjs'
import { transitAspects } from './transit-aspects.mjs'
import { attribution, project, appVersion } from './index.mjs'

const zoneInfo = (x) =>
  x ? { status: x.status, count: x.count, occurrence: x.occurrence, tzdb: x.tzdb } : null
const sliceTime = (value) => Date.parse(value.replace(' ', 'T') + 'Z')
export const timingCredits = {
  ...attribution,
  code: 'FatePal contributors · OpenFate Engineering · SylarLong · 6tail · Donald Cross',
  engines: 'OpenFate BaZi 2.2.0 · Zi Wei 0.3.0 · Western 0.3.0',
  method: project + '/blob/timing-v1.0.0/docs/date-study.md',
}

export function luckView(input, query, includeClocks = false, includeTable = false) {
  const r = luckCycle(input, query)
  const { profile, status, reason, yearCycleIndex } = r
  const head = {
    profile,
    status,
    reason,
    zoneCheck: r.zoneCheck ?? null,
    unit: r.query.unit,
    yearCycleIndex,
    pillars: r.pillars ?? null,
    birthMinuteContainsTerm: r.clock ? r.clock.birthMinute.status === 'CONTAINS_JIE' : null,
  }
  if (!r.daYun)
    return {
      ...head,
      first: null,
      segments: [],
      ...(includeTable && { table: null }),
      ...(includeTable && includeClocks && { engineDaYun: null, receipt: r.receipt ?? null }),
    }
  const d = r.daYun
  const base = sliceTime(r.query.from)
  const seconds = (t) => (sliceTime(t) - base) / 1000
  const segments = r.segments.map(
    ({
      from,
      until,
      phase,
      annual,
      source,
      cycleIndex,
      yearLabelMatches,
      counts,
      interactions,
      interactionInput,
    }) => {
      const cycle = cycleIndex !== null ? d.cycles[cycleIndex - 1] : null
      return {
        firstSecond: seconds(from),
        endExclusive: seconds(until),
        phase,
        annual,
        source,
        cycleIndex,
        ganZhi: cycle?.ganZhi ?? null,
        yearLabelMatches,
        counts,
        interactionInput,
        relations: interactions?.map((x) => ({ id: x.id, type: x.type, roles: x.pillars })) ?? null,
        ...(includeClocks ? { from, until } : {}),
      }
    },
  )
  return {
    ...head,
    first: { ganZhi: d.cycles[0].ganZhi, ages: r.ages, version: d.timing.version },
    annualSource: r.liChun.provider,
    segments,
    ...(includeTable && {
      table: {
        isForward: d.isForward,
        rows: d.cycles.map(({ startYear, endYear, ...rest }) =>
          includeClocks ? { ...rest, startYear, endYear } : rest,
        ),
      },
    }),
    ...(includeTable && includeClocks && { engineDaYun: d }),
    ...(includeClocks
      ? { onset: d.startDate, liChun: r.liChun.at, termOffset: r.query.termOffset }
      : {}),
  }
}

// ziweiTiming takes an effective Gregorian date. It never adjusts a target
// for the hour of birth, the natal solar correction or the target time zone.
export function layerView(input, date, includeClocks = false) {
  const { timeZone, requiredTzdb, ...v } = input
  const reader = createZiweiPalaceReader(v)
  try {
    const root = reader.root()
    const r = ziweiTiming(root, date)
    const { profile, nominalAge, layers, overlaps } = r
    const summary = {}
    for (const [k, x] of Object.entries(layers)) {
      const { state, index, stem, branch, seat, proof } = x
      summary[k] = {
        state,
        index,
        stem,
        branch,
        seat,
        proof: proof ?? null,
        limit: x.limit ?? null,
        changes:
          x.transformations?.map(
            ({ type, star, starKey, natalPalace, layerPalace, starRef, ruleRef }) => ({
              type,
              star,
              starKey,
              natalPalace,
              layerPalace,
              starRef,
              ruleRef,
            }),
          ) ?? null,
      }
    }
    return {
      profile,
      status: 'CALCULATED',
      nominalAge,
      layers: summary,
      overlaps,
      ...(includeClocks ? { date, lunar: r.lunar } : {}),
    }
  } catch (e) {
    if (!(e instanceof ZiweiTimingError) || e.code !== 'BEFORE_PLACEMENT') throw e
    return {
      profile: 'fatepal-ziwei-timing/1',
      status: 'UNAVAILABLE',
      reason: e.code,
      nominalAge: null,
      layers: null,
      overlaps: [],
    }
  } finally {
    reader.close()
  }
}

export function aspectView(input, target, includeClocks = false, start = 0, size = 10) {
  const r = transitAspects(input, target)
  if (
    !Number.isInteger(start) ||
    start < 0 ||
    start >= r.counts.pairs ||
    !Number.isInteger(size) ||
    size < 1 ||
    size > 12
  )
    throw new RangeError('Invalid row range.')
  const { profile, targetRelation, selection, counts } = r
  const value = (ref) =>
    ref
      .slice(1)
      .split('/')
      .reduce((v, k) => v[k], r)
  const rows = r.rows.slice(start, start + size).map((x) => ({
    ...x,
    transitDegrees: value(x.refs[0]),
    natalDegrees: value(x.refs[1]),
  }))
  return {
    profile,
    targetRelation,
    selection,
    counts,
    start,
    next: start + rows.length < counts.pairs ? start + rows.length : null,
    rows,
    precision: r.transit.precision,
    birthZone: zoneInfo(r.natal.zone),
    targetZone: zoneInfo(r.transit.zone),
    ...(includeClocks ? { targetUtc: r.transit.instant } : {}),
  }
}

export function dateStudy(input, target, { includeClocks = false } = {}) {
  if (!target?.transit || !target?.natal || typeof includeClocks !== 'boolean') {
    throw TypeError('Select one transit body, one natal point and an explicit target clock.')
  }
  // Validate each clock, including any requested IANA checks, before returning a partial result.
  const western = aspectView(input, target, includeClocks, 0, 1)
  const { date, time, offset } = target
  const bazi = luckView(input, { date, time, termOffset: offset }, includeClocks)
  const ziwei = layerView(input, date, includeClocks)
  return {
    profile: 'fatepal-date-study/1',
    appVersion,
    clocksIncluded: includeClocks,
    clocks: {
      solar: input.solar ?? true,
      midnight: input.midnight ?? true,
      sameOffset: input.offset === offset,
      targetPrecision: western.precision,
      bazi: 'nominal-label-interval',
      annual: 'li-chun-at-target-offset',
      ziwei: 'supplied-calendar-date',
      western: 'first-instant',
    },
    bazi,
    ziwei,
    western,
    attribution: timingCredits,
  }
}

export function compareDateStudies(left, right, target, options) {
  const a = dateStudy(left, target, options),
    b = dateStudy(right, target, options)
  const match = (x, y) => (x == null || y == null ? null : x === y)
  const phase = (s) => (s.bazi.segments.length === 1 ? s.bazi.segments[0].phase : null)
  const month = (s) => s.ziwei.layers?.monthly
  const stars = (s) =>
    month(s)
      ?.changes?.map((x) => x.type + x.star)
      .join('/')
  const row = (s) => s.western.rows[0]
  const equal = {
    pillars: match(a.bazi.pillars, b.bazi.pillars),
    firstCycle: match(a.bazi.first?.ganZhi, b.bazi.first?.ganZhi),
    singlePhase: match(phase(a), phase(b)),
    monthlyIndex: match(month(a)?.index, month(b)?.index),
    monthlyCarriers: match(stars(a), stars(b)),
    aspect: match(row(a).type, row(b).type),
    inOrb: match(row(a).inOrb, row(b).inOrb),
    inOrbPhase: match(row(a).phase, row(b).phase),
  }
  return { profile: 'fatepal-compare-dates/1', equal, left: a, right: b }
}
