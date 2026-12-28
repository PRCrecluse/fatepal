// MIT. Public synthetic minutes only. Use the host's own civil rules, never an assumed current offset.
import test from 'node:test'
import assert from 'node:assert/strict'
import { runTool } from '../src/local-tools.mjs'

const samples = [
  ['UTC', '2000-02-29T23:59'],
  ['America/New_York', '2021-11-07T01:30'],
  ['America/New_York', '2024-03-10T02:30'],
  ['Australia/Lord_Howe', '2024-04-07T01:45'],
  ['Australia/Lord_Howe', '2024-10-06T02:15'],
  ['Pacific/Chatham', '2021-01-15T12:20'],
  ['Asia/Kathmandu', '1986-01-01T00:12'],
  ['Pacific/Apia', '2011-12-30T12:00'],
  ['Pacific/Kwajalein', '1969-09-30T12:00'],
  ['Europe/Paris', '1911-03-10T23:55'],
  ['Africa/Monrovia', '1972-01-06T23:59'],
  ['America/Havana', '2026-11-01T00:00'],
]
const supported = (n) => n >= -43200 && n <= 50400 && n % 60 === 0
const pick = { system: 'bazi', chapter: 7, language: 'both' }
const fixed = { gender: 'female', longitude: 120, latitude: 30, solar: false, midnight: true }
const peer = { ...fixed, date: '2020-01-01', time: '08:00', offset: 8 }
const inputs = (v) => [
  ['local_chart', { input: v }, 'input'],
  ['local_chapter', { input: v, ...pick }, 'input'],
  ['local_rule', { input: v, system: 'bazi', rule: 'transform-fire' }, 'input'],
  ['local_relationship', { input: v }, 'input'],
  ['local_compare_chapter', { left: peer, right: v, ...pick }, 'right'],
  ['local_compare_chapter', { left: v, right: peer, ...pick }, 'left'],
]

// Exhaust every supported minute offset. Probe the two adjacent days to include historical
// seconds in these cases. This tests candidate handling, not the accuracy of the host database.
function offsets(fmt, wall) {
  function project(epoch) {
    const p = Object.fromEntries(
      fmt.formatToParts(epoch).map(({ type, value }) => [type, Number(value)]),
    )
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second)
  }
  const values = new Set()
  for (let n = -43200; n <= 50400; n += 60) values.add(n)
  for (const ms of [wall - 86400000, wall, wall + 86400000]) values.add((project(ms) - ms) / 1000)
  return [...values].filter((n) => project(wall - n * 1000) === wall).sort((a, b) => b - a)
}
for (const [timeZone, local] of samples) {
  test('Local clock check ' + timeZone + ' ' + local, (t) => {
    let fmt
    try {
      fmt = new Intl.DateTimeFormat('en-US-u-ca-iso8601-nu-latn', {
        timeZone,
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        hourCycle: 'h23',
      })
    } catch (e) {
      if (e instanceof RangeError) return t.skip('Zone unavailable in this runtime')
      throw e
    }
    const wall = Date.parse(local + ':00Z')
    const expected = offsets(fmt, wall)
    const answer = runTool('local_resolve_time', { local, timeZone }).structuredContent
    assert.deepEqual(
      answer.candidates.map((c) => c.offsetSeconds),
      expected,
    )
    assert.equal(answer.status, ['gap', 'unique', 'fold'][expected.length])
    assert(!('timeZone' in answer || 'local' in answer))
    const [date, time] = local.split('T')
    const input = (offset) => ({ ...fixed, date, time, timeZone, offset })
    const invalid = expected.filter((n) => !supported(n)).map((n) => Math.round(n / 60) * 60)
    const mismatch = [...invalid, 0, 60, -60].find((n) => supported(n) && !expected.includes(n))
    for (const [tool, args, key] of inputs(input(mismatch / 3600))) {
      const r = runTool(tool, args)
      assert(r.isError && !r.structuredContent)
      assert(
        r.content[0].text.startsWith(
          key + ' — ' + (expected.length ? 'No supported candidate' : 'Gap.'),
        ),
      )
    }
    for (const [index, n] of expected.entries()) {
      const c = answer.candidates[index]
      assert.equal(c.chartOffset, supported(n) ? n / 3600 : null)
      assert.equal(Date.parse(c.utc), wall - n * 1000)
      if (!supported(n)) continue
      for (const [tool, args, key] of inputs(input(c.chartOffset))) {
        const out = runTool(tool, args).structuredContent
        assert.deepEqual(out.zoneChecks, {
          [key]: {
            status: answer.status,
            occurrence: index + 1,
            count: expected.length,
            tzdb: answer.tzdb,
          },
        })
      }
    }
  })
}
