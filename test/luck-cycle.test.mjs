// MIT · All dates and coordinates below are synthetic.
import assert from 'node:assert/strict'
import test from 'node:test'
import lunar from 'lunar-javascript'
import { chart } from '../src/index.mjs'
import { cases } from '../src/cases.mjs'
import { createLuckCycleReader, compareLuckCycles, luckCycle } from '../src/luck-cycle.mjs'

const eq = assert.deepStrictEqual
const morning = Object.freeze({
  date: '1995-06-15', time: '09:37', gender: 'female', longitude: 120, latitude: 30,
  offset: 8, solar: false, midnight: false,
})
const afternoon = { ...morning, time: '13:37' }
const sample = (id, side = 'a') => {
  const row = cases.find((p) => p.id === id)
  return row.zone ? { ...row[side], timeZone: row.zone } : row[side]
}
const reader = createLuckCycleReader(morning)
const point = (text) => ({ date: text.slice(0, 10), time: text.slice(11) })
function contiguous(r) {
  eq(r.segments[0].from, r.query.from)
  for (const [i, s] of r.segments.entries()) {
    assert(s.from < s.until)
    eq(s.until, r.segments[i + 1]?.from ?? r.query.until)
  }
}

test('Raw onset, ages and all nine rows are retained, with no implicit January onset', () => {
  const r = reader.read({ year: 2002 })
  eq(r.daYun, chart(morning).systems.bazi.chart.daYun)
  eq(r.daYun.startDate, '2002-12-17 09:37:00')
  eq(r.receipt.intervalSeconds, 1945440)
  eq(r.receipt.jieUtc, '1995-07-07T14:01:00Z')
  eq(r.daYun.startOffset, { years: 7, months: 6, days: 2, hours: 0 })
  eq(r.daYun.cycles.map((x) => x.ganZhi).join(' '), '癸未 甲申 乙酉 丙戌 丁亥 戊子 己丑 庚寅 辛卯')
  eq(r.yearCycleIndex, 1)
  eq(r.segments.map((x) => [x.from, x.annual, x.cycleIndex, x.yearLabelMatches]), [
    ['2002-01-01 00:00:00', '辛巳', null, false],
    ['2002-02-04 08:24:05', '壬午', null, false],
    ['2002-12-17 09:37:00', '壬午', 1, true],
  ])
  eq(r.segments[0].interactions, null)
  eq(r.segments[2].counts, { natal: 2, dayun: 3, annual: 2, joint: 2 })
  contiguous(r)
  r.daYun.cycles[0].ganZhi = ''
  r.boundaries.pop()
  eq(reader.read({ year: 2002 }), luckCycle(morning, { year: 2002 }))
})

test('Compare the union of both time cuts and never turn missing evidence into zero', () => {
  const pair = compareLuckCycles(morning, afternoon, { year: 2002 })
  const { comparison: c } = pair
  eq([c.sameDirection, c.sameSequence, c.sameYearAge, c.sameOnset], [true, true, true, false])
  eq(c.intervals[2], {
    from: '2002-11-27 13:37:00', until: '2002-12-17 09:37:00', annual: '壬午',
    leftPhase: 'BEFORE_ONSET', rightPhase: 'ACTIVE', leftIndex: null, rightIndex: 1,
    leftOnly: null, rightOnly: null,
  })
  assert(c.intervals[3].leftOnly.length && c.intervals[3].rightOnly.length)
  const same = compareLuckCycles(morning, morning, { date: '2002-12-18' })
  eq(same.comparison.intervals[0].leftOnly, [])
  eq(same.comparison.intervals[0].rightOnly, [])
})

test('Calendar year row 2 and the derived anniversary disagree until December 2012', () => {
  const r = reader.read({ year: 2012 })
  eq([r.yearCycleIndex, r.daYun.cycles[1].startYear, r.daYun.cycles[1].endYear], [2, 2012, 2021])
  eq(r.segments.map((s) => [s.from, s.cycleIndex, s.annual, s.source]), [
    ['2012-01-01 00:00:00', 1, '辛卯', 'ENGINE_FIRST_ONSET'],
    ['2012-02-04 18:22:24', 1, '壬辰', 'ENGINE_FIRST_ONSET'],
    ['2012-12-17 09:37:00', 2, '壬辰', 'DERIVED_ANNIVERSARY'],
  ])
  eq(r.segments[1].counts, r.segments[2].counts)
  assert.notDeepStrictEqual(r.segments[1].interactions, r.segments[2].interactions)
  contiguous(r)
  const utc = reader.read({ date: '2012-02-04', time: '10:22', termOffset: 0 })
  eq(utc.liChun.utc, '2012-02-04T10:22:24Z')
  eq(utc.segments[1].from, '2012-02-04 10:22:24')
  eq(utc.boundaries, r.boundaries)
  const west = reader.read({ date: '2012-02-03', termOffset: -12 })
  eq(west.liChun.at, '2012-02-03 22:22:24')
  eq(west.segments.length, 2)
  eq(reader.read({ date: '2012-02-04', termOffset: 5.75 }).liChun.at, '2012-02-04 16:07:24')
})

test('Equal branch and GanZhi values preserve annual and cycle roles', () => {
  const s = reader.read({ date: '2003-06-01' }).segments[0]
  eq([s.annual, s.cycleIndex, s.interactionInput.dayunBranch, s.interactionInput.annualBranch],
    ['癸未', 1, '未', '未'])
  eq(s.interactions.length, 8)
  const ids = s.interactions.map((r) => r.id)
  for (const id of ['CLASH:day:丑|dayun:未', 'CLASH:day:丑|annual:未']) assert(ids.includes(id))
  assert(s.interactions.every((x) => ['NOT_APPLICABLE', 'NOT_EVALUATED'].includes(x.transformationStatus)))
})

test('FPW-010 preserves a rounded zero and cuts a minute at the exact table second', () => {
  const base = { ...sample('FPX-001'), date: '2024-02-04', time: '16:27', timeZone: 'Asia/Shanghai' }
  const r = compareLuckCycles(base, { ...base, time: '16:28' }, { date: base.date, time: base.time })
  eq(r.left.daYun.startDate, '2024-02-04 16:27:00')
  eq(r.left.clock.birthMinute, { assumedSecond: 0, status: 'CONTAINS_JIE',
    insideJie: { jieName: '立春', jieUtc: '2024-02-04T08:27:07Z', intervalSeconds: 7 } })
  eq(r.right.clock.birthMinute.status, 'NO_INTERIOR_JIE')
  eq(r.left.ages, { engineYearDifference: 0, symbolicYears: 0, completedAnniversaries: 0 })
  eq([r.left.receipt.intervalSeconds, r.left.receipt.sourceRemainderSeconds], [7, 7])
  eq(r.left.segments.map((s) => [s.from, s.annual, s.cycleIndex]), [
    ['2024-02-04 16:27:00', '癸卯', 1], ['2024-02-04 16:27:07', '甲辰', 1],
  ])
  eq([r.right.receipt.intervalSeconds, r.right.receipt.sourceRemainderSeconds], [53, 23])
  eq(r.right.daYun.startDate, '2024-02-04 17:28:00')
  eq(r.right.segments[0].phase, 'BEFORE_BIRTH')
  eq([r.comparison.sameDirection, r.comparison.sameSequence], [false, false])
  contiguous(r.left)
})

test('FPX-070 both folds have zero completed anniversaries but different engine year ages', () => {
  const a = sample('FPX-070'), b = sample('FPX-070', 'b')
  const r = compareLuckCycles(a, b, { date: '2022-12-30', termOffset: 13 })
  eq([r.left.zoneCheck.occurrence, r.right.zoneCheck.occurrence], [1, 2])
  eq([r.left.daYun.startDate, r.right.daYun.startDate], ['2023-01-01 06:30:00', '2022-12-27 06:30:00'])
  eq([r.left.daYun.startAge, r.right.daYun.startAge], [1, 0])
  eq([r.left.ages.completedAnniversaries, r.right.ages.completedAnniversaries], [0, 0])
  eq([r.left.segments[0].cycleIndex, r.right.segments[0].cycleIndex], [null, 1])
  eq(r.comparison.sameSequence, true)
})

test('Different hour pillars can share an onset, and identical pillars can have different onsets', () => {
  const clock = compareLuckCycles(sample('FPX-025'), sample('FPX-025', 'b'), { year: 2032 })
  eq([clock.left.pillars, clock.right.pillars], ['甲辰 丙寅 癸亥 癸丑', '甲辰 丙寅 癸亥 壬子'])
  eq(clock.left.receipt.birthUtc, clock.right.receipt.birthUtc)
  eq(clock.left.daYun.startDate, '2032-04-11 02:04:00')
  eq(clock.comparison.sameOnset, true)
  const minutes = compareLuckCycles(sample('FPX-097'), sample('FPX-097', 'b'), { year: 2032 })
  eq(minutes.left.pillars, minutes.right.pillars)
  eq(minutes.right.receipt.intervalSeconds - minutes.left.receipt.intervalSeconds, 900)
  eq([minutes.left.daYun.startDate, minutes.right.daYun.startDate],
    ['2032-04-07 13:22:00', '2032-04-08 19:37:00'])
})

test('FPX-001 day boundary changes the Ten Gods while retaining onset and first GanZhi', () => {
  const r = compareLuckCycles(sample('FPX-001'), sample('FPX-001', 'b'), { year: 2032 })
  const a = r.left.daYun.cycles[0], b = r.right.daYun.cycles[0]
  eq([a.ganZhi, a.stemTenGod, a.branchTenGod], ['乙丑', '食神', '七杀'])
  eq([b.ganZhi, b.stemTenGod, b.branchTenGod], ['乙丑', '劫财', '正财'])
  eq([r.comparison.sameOnset, r.comparison.sameTenGods], [true, false])
  eq([r.left.receipt.intervalSeconds, r.left.receipt.sourceRemainderSeconds], [2186873, 23])
})

test('No V1 fallback values leak into either FPX-049 or FPX-053', () => {
  for (const id of ['FPX-049', 'FPX-053']) {
    const r = compareLuckCycles(sample(id), sample(id, 'b'), { year: 2023 })
    eq(r.comparison, null)
    for (const v of [r.left, r.right]) {
      eq([v.status, v.source, v.reason], ['UNAVAILABLE', 'engine', 'PILLAR_TERM_BOUNDARY_MISMATCH'])
      eq(v.receipt.fallbackVersion, 'LEGACY_SHICHEN_V1')
      eq([v.daYun, v.ages, v.yearCycleIndex, v.boundaries, v.segments], [null, null, null, [], []])
      eq(v.clock.different, ['month'])
      assert(!JSON.stringify(v).includes('"startDate"'))
    }
  }
})

test('Gaps, unresolved folds, unsupported seconds, wrong offsets and unknown time', () => {
  const { offset, ...unresolved } = sample('FPX-049')
  const q = { year: 2022 }
  const reason = (v) => luckCycle(v, q).reason
  eq(reason(unresolved), 'AMBIGUOUS_CIVIL_TIME')
  eq(reason({ ...unresolved, offset: -6 }), 'OFFSET_MISMATCH')
  eq(reason({ ...unresolved, offset: -5, date: '2021-03-14', time: '02:30' }), 'NONEXISTENT_CIVIL_TIME')
  eq(reason({ ...unresolved, offset: 14, timeZone: 'Pacific/Apia', date: '2011-12-30' }), 'NONEXISTENT_CIVIL_TIME')
  eq(reason({ ...unresolved, timeZone: 'Europe/Paris', date: '1901-01-01', time: '00:00' }),
    'UNSUPPORTED_ZONE_OFFSET')
  eq(reason({ ...unresolved, timeZone: 'UTC' }), 'MISSING_OFFSET')
  eq(reason({ ...unresolved, timeZone: 'UTC', offset: 0 }), null)
  eq(reason({ ...unresolved, timeZone: 'Imaginary/City', offset }), 'INVALID_TIMEZONE')
  eq(reason({ ...unresolved, requiredTzdb: '0000a', offset }), 'TZDB_MISMATCH')
  const { time, ...unknown } = morning
  const { offset: omitted, ...noOffset } = morning
  eq(reason(unknown), 'UNKNOWN_BIRTH_TIME')
  eq(reason({ ...morning, time: null }), 'UNKNOWN_BIRTH_TIME')
  eq(reason(noOffset), 'MISSING_TIMEZONE')
})

test('The tenth cut stops selection and a leap-day anchor returns after a clamped decade', () => {
  const v = { ...morning, date: '1988-10-18', time: '12:00', midnight: true }
  const r = luckCycle(v, { date: '2012-02-29' })
  eq(r.boundaries.slice(1, 4).map((b) => b.at), [
    '1992-02-29 19:00:00', '2002-02-28 19:00:00', '2012-02-29 19:00:00',
  ])
  eq(r.segments.map((s) => s.cycleIndex), [2, 3])
  const last = reader.read({ date: '2092-12-17' })
  eq(last.yearCycleIndex, null)
  eq(last.segments.map((s) => [s.cycleIndex, s.phase, s.yearLabelMatches]), [
    [9, 'ACTIVE', false], [null, 'BEYOND_NINE', null],
  ])
  eq(last.segments[1].interactions, null)
  const birth = reader.read({ date: morning.date })
  eq(birth.segments.map((s) => s.phase), ['BEFORE_BIRTH', 'BEFORE_ONSET'])
})

test('Every Li Chun from 1901 to 2199 agrees with next-Jie lookup, including the exact second', () => {
  for (let year = 1901; year <= 2199; year++) {
    const jie = lunar.Solar.fromYmd(year, 2, 1).getLunar().getNextJie(false).getSolar()
    const r = reader.read({ year })
    eq(r.liChun.tableTime, jie.toYmdHms())
    eq(reader.read(point(jie.toYmdHms())).segments[0].annual, jie.getLunar().getYearInGanZhiExact())
    contiguous(r)
  }
})

test('Closing a reader leaves previously returned copies usable', () => {
  const r = createLuckCycleReader(morning)
  const value = r.read({ year: 2012 })
  r.close()
  assert.throws(() => r.read({ year: 2012 }), { code: 'READER_CLOSED' })
  eq(value.yearCycleIndex, 2)
})

test('Reject unknown fields and invalid dates, units and offsets without echoing the input', () => {
  for (const q of [{}, [], null, { year: '2022' }, { year: 1900 }, { year: 2200 },
    { date: '2001-02-29' }, { date: '2020-01-01', year: 2020 },
    { year: 2022, time: '00:00' }, { date: '2000-01-01', time: '24:00' },
    { date: '2021-01-01', time: '00:00:60' }, { year: 2012, termOffset: null },
    { year: 2012, termOffset: 5.123 }, { year: 2012, note: 'PRIVATE_MARKER' }]) {
    assert.throws(() => reader.read(q), (e) => /^INVALID_/.test(e.code) && !e.message.includes('PRIVATE_MARKER'))
  }
  for (const input of [{ time: '12:90' }, { offset: -13 }, { offset: null }, { offset: 0.001 },
    { gender: 'unknown' }, { solar: 0 }, { midnight: null }, { longitude: Infinity }, { latitude: 90 },
    { date: '2099-01-01' }, { date: '1995-02-30' }, { requiredTzdb: '2026b' },
    { note: 'PRIVATE_MARKER' }]) {
    assert.throws(() => luckCycle({ ...morning, ...input }, { year: 2022 }),
      (e) => /^INVALID_/.test(e.code) && !e.message.includes('PRIVATE_MARKER'))
  }
})
