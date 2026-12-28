// MIT. Only the repository's synthetic examples are read.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import lunar from 'lunar-javascript'
import { chart } from '../../src/index.mjs'
import { caseFile, findBirthWindows } from '../../src/birth-windows.mjs'
import { reversePillars, version } from './index.mjs'

const read = name => JSON.parse(readFileSync(new URL(name, import.meta.url)))
const base = read('example.json')
const local = ms => new Date(ms).toISOString().slice(0, 16)
const utc = ms => new Date(ms).toISOString().slice(0, 19) + 'Z'
const tick = text => Date.parse(text + ':00Z')
const step = 60_000

function expand(matches) {
  return matches.flatMap(({ first, last, offset, minutes, occurrence, candidates }) => {
    const start = tick(first.local)
    const earliest = Date.parse(first.utc)
    assert.equal(start - earliest, Math.round(offset * 60) * step)
    const result = Array.from({ length: minutes }, (_, i) => ({
      local: local(start + i * step), utc: utc(earliest + i * step), occurrence, candidates,
    }))
    assert.equal(result.at(-1).local, last.local)
    assert.equal(result.at(-1).utc, last.utc)
    return result
  })
}

function windowChecks() {
  const rowsChecked = []
  for (const { id, wallMinutes, skipped, repeated } of findBirthWindows().windows) {
    const { input, rows } = JSON.parse(caseFile(id))
    const { date, zone: timeZone, longitude, midnight, solar } = input
    const from = date + 'T' + input.from
    const to = local(tick(from) + (wallMinutes - 1) * step)
    assert.equal(to.slice(-5), input.to)
    const key = row => [row.year, row.month, row.day, row.hour].join(' ')
    const targets = [...new Set(rows.map(key))]
    const answers = []
    const counts = new Map()
    for (const row of rows) counts.set(row.local, (counts.get(row.local) || 0) + 1)
    const expectedAnomalies = []
    for (let i = 0; i < wallMinutes; i++) {
      const label = local(tick(from) + i * step)
      const size = counts.get(label) || 0
      if (size !== 1) expectedAnomalies.push([label, size])
    }
    for (const pillars of targets.length ? targets : [base.pillars]) {
      const r = reversePillars({ from, to, timeZone, longitude, midnight, solar, pillars })
      assert.equal(r.status, rows.length ? 'matched' : 'no-instants')
      assert.equal(r.coverage.gapMinutes, skipped)
      assert.equal(r.coverage.foldMinutes, repeated)
      assert.equal(r.coverage.checked, rows.length)
      const anomalies = r.anomalies.flatMap(a => Array.from({ length: a.minutes }, (_, i) =>
        [local(tick(a.from) + i * step), a.offsets.length]))
      assert.deepEqual(anomalies, expectedAnomalies)
      const expected = rows.filter(row => key(row) === pillars)
      const actual = expand(r.matches)
      assert.deepEqual(actual, expected.map(({ local, utc, occurrence, candidates }) =>
        ({ local, utc, occurrence, candidates })), id + ' ' + pillars)
      assert.equal(r.coverage.matchingInstants, expected.length)
      assert.equal(r.coverage.matchingMinutes, new Set(expected.map(x => x.local)).size)
      for (const segment of r.matches) {
        for (const edge of [segment.first, segment.last]) {
          assert.equal(edge.pillars, pillars)
          assert.equal(edge.baziClock, expected.find(x => x.utc === edge.utc).baziClock)
        }
      }
      answers.push(...actual.map(x => x.utc))
    }
    assert.deepEqual(answers.sort(), rows.map(x => x.utc))
    rowsChecked.push({ id, targets: targets.length, wallMinutes, skipped, repeated, instants: rows.length })
  }
  return rowsChecked
}

const year = reversePillars(base)
const hourly = expand(year.matches).filter(x => x.local.endsWith(':00')).map(x => x.local)
assert.deepEqual(hourly, ['1995-06-15T09:00', '1995-06-15T10:00'])
assert.equal(year.coverage.matchingMinutes, 120)
assert.equal(year.probe.candidates[0].match, true)
for (const value of [...hourly, base.probe]) {
  const x = chart({
    date: value.slice(0, 10), time: value.slice(11), gender: 'female', latitude: 30,
    longitude: 120, offset: 8, solar: false, midnight: false,
  })
  assert.equal(x.summary.pillars, base.pillars)
}

const ny = { timeZone: 'America/New_York', longitude: -74.006, midnight: false, solar: false }
const fold = {
  ...ny, from: '2024-11-03T00:30', to: '2024-11-03T03:15',
  probe: '2024-11-03T01:30', pillars: '甲辰 甲戌 辛未 己丑',
}
const term = {
  offset: 8, longitude: 120, midnight: true, solar: false, pillars: '甲辰 丙寅 戊戌 庚申',
  from: '2024-02-04T16:10', to: '2024-02-04T16:45', probe: '2024-02-04T16:27',
}
const midnight = {
  ...term, from: '2024-02-29T22:55', to: '2024-03-01T01:05',
  probe: '2024-02-29T23:55', pillars: '甲辰 丙寅 甲子 甲子',
}
const fixtures = {
  year: base,
  apparent: { ...base, from: '1995-06-15T08:30', to: '1995-06-15T11:30', solar: true },
  fold,
  apparentFold: { ...fold, solar: true },
  gap: {
    ...ny, from: '2024-03-10T01:50', to: '2024-03-10T03:10',
    probe: '2024-03-10T02:30', pillars: '甲辰 丁卯 癸酉 癸丑',
  },
  term,
  midnight,
  ziHour: { ...midnight, midnight: false },
  mixedOffsets: {
    ...ny, timeZone: 'Europe/Paris', longitude: 2.35, midnight: true, pillars: '辛亥 辛卯 己卯 丙子',
    from: '1911-03-10T23:50', to: '1911-03-11T00:01', probe: '1911-03-10T23:55',
  },
  historical: {
    ...ny, timeZone: 'Europe/Paris', longitude: 2.35, pillars: '庚子 戊子 己卯 甲子',
    from: '1901-01-01T00:00', to: '1901-01-01T00:01', probe: '1901-01-01T00:00',
  },
}
function project({ query, status, coverage, matches, anomalies, probe }) {
  return { query, status, coverage, matches, anomalies, probe }
}

// Optional check of every calendar minute with no hour cache. This uses the
// same underlying calendar, so it tests the search procedure only.
if (process.argv.includes('--unfiltered')) {
  const times = []
  for (let ms = tick(base.from); ms <= tick(base.to); ms += step) {
    const d = new Date(ms)
    const calendar = lunar.Solar.fromYmdHms(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(),
      d.getUTCHours(), d.getUTCMinutes(), 0).getLunar().getEightChar()
    calendar.setSect(base.midnight ? 2 : 1)
    const pillars = [calendar.getYear(), calendar.getMonth(), calendar.getDay(), calendar.getTime()]
    if (pillars.join(' ') === base.pillars) times.push(local(ms))
  }
  assert.deepEqual(times, expand(year.matches).map(r => r.local))
  console.error('Unfiltered calendar check matched %d out of %d labels.', times.length, year.coverage.wallMinutes)
}

const examples = Object.fromEntries(Object.entries(fixtures).map(([id, input]) =>
  [id, project(input === base ? year : reversePillars(input))]))
const windows = windowChecks()
const result = { version, hourly, examples, windows }
if (process.argv[2] === '--json') console.log(JSON.stringify(result, null, 2))
else {
  assert.deepEqual(result, read('observations.json'))
  const sum = key => windows.reduce((n, row) => n + row[key], 0)
  console.log('Verified %d examples and %d windows covering %d labels and %d instants.',
    Object.keys(examples).length, windows.length, sum('wallMinutes'), sum('instants'))
}
