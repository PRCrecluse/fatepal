import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import bz from '@openfate/bazi-engine'
import { chart, resolveZone } from '../src/index.mjs'
import { reversePillars, ReverseError, maxMinutes } from '../experiments/pillar-reverse/index.mjs'

const base = JSON.parse(readFileSync(new URL('../experiments/pillar-reverse/example.json', import.meta.url)))
const single = { ...base, from: base.probe, to: base.probe }
const fold = {
  pillars: '甲辰 甲戌 辛未 己丑', timeZone: 'America/New_York', longitude: -74.006,
  from: '2024-11-03T01:20', to: '2024-11-03T01:40', probe: '2024-11-03T01:30',
  solar: false, midnight: false,
}
const minute = 60_000
const time = label => Date.parse(label + ':00Z')
const utc = ms => new Date(ms).toISOString().replace('.000Z', 'Z')

// A separate slow path uses the complete BaZi calculation at every supported
// instant. It shares the calendar library, but neither search optimization.
function checkEveryMinute(q) {
  const direct = []
  for (let ms = time(q.from); ms <= time(q.to); ms += minute) {
    const t = new Date(ms)
    const local = t.toISOString().slice(0, 16)
    const offsets = q.timeZone
      ? resolveZone({ date: local.slice(0, 10), time: local.slice(11) }, q.timeZone).candidates
      : [{ chartOffset: q.offset, utc: utc(ms - Math.round(q.offset * 60) * minute) }]
    for (const c of offsets) {
      if (c.chartOffset === null) continue
      const raw = bz.calculateBaziChart({
        year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate(),
        hour: t.getUTCHours(), minute: t.getUTCMinutes(), gender: 'male',
        timezone: c.chartOffset, dstOffset: 0, longitude: q.longitude, enableTrueSolarTime: q.solar,
        dayBoundaryMode: q.midnight ? 'MIDNIGHT_00' : 'ZI_HOUR_23', daYunTimingVersion: 'DAYUN_SECOND_V2',
      })
      const line = ['year', 'month', 'day', 'hour'].map(key => raw.pillars[key].ganZhi).join(' ')
      if (line === q.pillars) direct.push(c.utc)
    }
  }
  const r = reversePillars(q)
  const actual = r.matches.flatMap(row =>
    Array.from({ length: row.minutes }, (_, i) => utc(Date.parse(row.first.utc) + i * minute)))
  assert.deepEqual(actual, direct.sort())
  return r
}

test('annual search finds both whole hours and every minute through 10:59', () => {
  const result = reversePillars(base)
  assert.equal(result.status, 'matched')
  assert.equal(result.coverage.wallMinutes, 525600)
  assert.equal(result.coverage.matchingMinutes, 120)
  assert.equal(result.matches.length, 1)
  const [m] = result.matches
  assert.equal(m.first.local, '1995-06-15T09:00')
  assert.equal(m.last.local, '1995-06-15T10:59')
  assert.equal(result.probe.candidates[0].utc, '1995-06-15T01:37:00Z')
  assert.equal(result.probe.candidates[0].match, true)
  for (const [gender, latitude] of [['female', 30], ['male', -31.55]]) {
    for (const t of ['09:00', '09:37', '10:00', '10:59']) {
      const c = chart({ date: '1995-06-15', time: t, offset: 8, gender, latitude, longitude: 120, solar: false, midnight: false })
      assert.equal(c.summary.pillars, base.pillars)
    }
  }
})

test('inclusive bounds clip a match and preserve an ordinary miss', () => {
  assert.equal(reversePillars(single).matches[0].minutes, 1)
  const r = reversePillars({ ...single, pillars: '乙亥 壬午 丁丑 丙午' })
  assert.equal(r.status, 'none')
  assert.equal(r.probe.candidates[0].match, false)
  assert.equal(r.probe.candidates[0].pillars, base.pillars)
})

test('a solar term inside an hour changes the year and month at 16:28 on the minute grid', () => {
  const r = checkEveryMinute({
    ...single, pillars: '甲辰 丙寅 戊戌 庚申', from: '2024-02-04T16:24',
    to: '2024-02-04T16:32', probe: '2024-02-04T16:27',
  })
  assert.equal(r.matches[0].first.local, '2024-02-04T16:28')
  assert.equal(r.probe.candidates[0].pillars, '癸卯 乙丑 戊戌 庚申')
})

test('both date conventions preserve a shared hour pillar but different days', () => {
  const q = { ...single, pillars: '甲辰 丙寅 甲子 甲子', from: '2024-02-29T23:54',
    to: '2024-03-01T00:05', probe: '2024-02-29T23:55' }
  const late = checkEveryMinute(q)
  const midnight = checkEveryMinute({ ...q, midnight: true })
  assert.equal(late.matches[0].minutes, 12)
  assert.equal(midnight.matches[0].minutes, 6)
  assert.equal(midnight.probe.candidates[0].pillars, '甲辰 丙寅 癸亥 甲子')
})

test('repeated labels preserve each instant in UTC order and apply its own solar correction', () => {
  const civil = checkEveryMinute(fold)
  assert.equal(civil.coverage.foldMinutes, 21)
  assert.equal(civil.coverage.matchingMinutes, 21)
  assert.equal(civil.coverage.matchingInstants, 42)
  assert.deepEqual(civil.matches.map(x => x.offset), [-4, -5])
  const solar = checkEveryMinute({ ...fold, solar: true })
  assert.deepEqual(solar.probe.candidates.map(x => x.match), [false, true])
  assert.deepEqual(solar.probe.candidates.map(x => x.utc), ['2024-11-03T05:30:00Z', '2024-11-03T06:30:00Z'])
  assert.deepEqual(solar.matches.map(x => x.minutes), [1, 21])
})

test('a gap has no candidate, even when it covers a whole civil date', () => {
  const q = { ...fold, longitude: -171.75, timeZone: 'Pacific/Apia', from: '2011-12-30T00:00',
    to: '2011-12-30T23:59', probe: '2011-12-30T12:00' }
  const r = reversePillars(q)
  assert.equal(r.status, 'no-instants')
  assert.equal(r.coverage.gapMinutes, 1440)
  assert.equal(r.anomalies[0].to, q.to)
  assert.deepEqual(r.probe.candidates, [])
  const { timeZone, ...fixed } = q
  assert.equal(reversePillars({ ...fixed, offset: 14 }).coverage.checked, 1440)
})

test('a historical second offset is disclosed, never rounded or counted as a miss', () => {
  const r = reversePillars({ ...fold, timeZone: 'Europe/Paris', longitude: 2.35,
    from: '1901-01-01T00:00', to: '1901-01-01T00:01', probe: '1901-01-01T00:00' })
  assert.equal(r.status, 'incomplete')
  assert.equal(r.coverage.unsupported, 2)
  assert.equal(r.anomalies[0].offsets[0].seconds, 561)
  assert.equal(r.probe.candidates[0].match, null)
  assert.equal(r.probe.candidates[0].utc, '1900-12-31T23:50:39Z')
})

test('a supported occurrence still matches when the other has an unsupported offset', () => {
  const r = checkEveryMinute({
    ...fold, timeZone: 'Europe/Paris', longitude: 2.35, midnight: true, pillars: '辛亥 辛卯 己卯 丙子',
    from: '1911-03-10T23:50', to: '1911-03-11T00:01', probe: '1911-03-10T23:55',
  })
  assert.equal(r.status, 'incomplete')
  assert.equal(r.coverage.unsupported, 10)
  assert.equal(r.coverage.matchingMinutes, 9)
  assert.equal(r.matches[0].occurrence, 2)
  assert.deepEqual(r.probe.candidates.map(c => c.match), [null, true])
})

test('apparent solar correction can cross the requested date and calendar boundary', () => {
  const q = { ...single, offset: 14, longitude: -179, solar: true,
    from: '1901-01-01T00:00', to: '1901-01-01T00:01', probe: '1901-01-01T00:00',
    pillars: '庚子 戊子 戊寅 癸亥' }
  assert.equal(checkEveryMinute(q).matches[0].first.baziClock.slice(0, 10), '1900-12-31')
})

test('named zone version pin and fixed fractional offset are distinct inputs', () => {
  const r = reversePillars(fold)
  assert.deepEqual(reversePillars({ ...fold, requiredTzdb: r.tzdb }).matches, r.matches)
  assert.throws(() => reversePillars({ ...fold, requiredTzdb: '1999zzz' }), { code: 'TZDB' })
  const middle = checkEveryMinute({ ...single, offset: 5.75 })
  assert.equal(middle.probe.candidates[0].utc, '1995-06-15T03:52:00Z')
})

test('closed fields, Gregorian dates, legal pairs, zone, clock and length limits', () => {
  assert.equal(maxMinutes, 527040)
  const invalid = [
    { from: '1995-02-29T00:00' }, { to: '1995-06-15T24:00' }, { to: '2099-01-01T00:00' },
    { from: '1995-06-15T09:39' }, { probe: '1995-06-15T09:39' }, { longitude: 190 }, { solar: 1 },
    { midnight: null }, { offset: -12.5 }, { offset: 8.001 }, { offset: NaN }, { requiredTzdb: '2026e' },
    { timeZone: 'UTC' }, { pillars: '甲丑 壬午 丁丑 乙巳' }, { pillars: '乙亥 壬午 丁丑' },
    { name: 'private-marker' }, { from: '1995-01-01T00:00', to: '1996-01-02T00:00' },
  ]
  for (const q of [null, [], {}, ...invalid.map(x => ({ ...single, ...x })), { ...fold, timeZone: 'Test/private-marker' }]) {
    assert.throws(() => reversePillars(q), e => e instanceof ReverseError && !e.message.includes('private-marker'))
  }
})
