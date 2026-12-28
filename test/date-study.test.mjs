// MIT. Synthetic records. Exercise direct calculations and the optional tool boundary.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { cases } from '../src/cases.mjs'
import { createZiweiPalaceReader } from '../src/ziwei-palace.mjs'
import { compareDateStudies, dateStudy } from '../src/date-study.mjs'
import { studyText } from '../src/date-study-text.mjs'
import * as base from '../src/local-tools.mjs'
import { withTiming, maxResultBytes } from '../src/local-date-study.mjs'

const eq = assert.deepStrictEqual
const transcript = readFileSync(new URL('../examples/local-timing.jsonl', import.meta.url), 'utf8')
  .trim()
  .split('\n')
  .map(JSON.parse)
const [init, ready, list, ...calls] = transcript
const { left, right, target } = calls[3].params.arguments
const { runTool, tools } = withTiming(base)
const [bazi, ziwei, western, report, branch] = tools.slice(-6).map((x) => x.name)
const opts = { includeClocks: true }
const hit = (name, args) => {
  const res = runTool(name, args)
  assert(res && !res.isError)
  const wire = JSON.stringify(res)
  assert(Buffer.byteLength(wire) <= maxResultBytes)
  if (!args.includeClocks)
    assert.doesNotMatch(
      wire,
      /\d{4}-\d\d-\d\d|\d\d:\d\d|America\/|Asia\/|"latitude":|"longitude":|"gender":|"tzdbVersion":|"timeZone":|"offset":/,
    )
  assert.doesNotMatch(res.content[0].text, /undefined|NaN|Infinity|\[object Object\]/)
  return res.structuredContent.study
}
const input = left
const at = (view, ref) =>
  ref
    .slice(1)
    .split('/')
    .reduce((x, k) => x[k], view)

test('two births, one target, three distinct time bases and no verdict', () => {
  const { left: a, right: b, equal } = compareDateStudies(left, right, target, opts)
  eq([a.bazi.onset, b.bazi.onset], ['2002-12-17 09:37:00', '2002-11-27 13:37:00'])
  eq([a.bazi.segments[0].phase, b.bazi.segments[0].phase], ['BEFORE_ONSET', 'ACTIVE'])
  eq(a.bazi.segments[0].relations, null)
  eq(
    b.bazi.segments[0].relations.filter((x) => x.type === 'CLASH').map((x) => x.roles),
    [
      ['day', 'hour'],
      ['day', 'dayun'],
    ],
  )
  eq([a.ziwei.layers.monthly.index, b.ziwei.layers.monthly.index], [2, 4])
  eq([a.ziwei.layers.monthly.seat.name, b.ziwei.layers.monthly.seat.name], ['田宅', '疾厄'])
  eq([a.western.rows[0].phase, b.western.rows[0].phase], ['applying', 'separating'])
  eq(equal, {
    pillars: false,
    firstCycle: true,
    singlePhase: false,
    monthlyIndex: false,
    monthlyCarriers: true,
    aspect: true,
    inOrb: true,
    inOrbPhase: false,
  })
  for (const [side, birth] of [
    [a, left],
    [b, right],
  ]) {
    eq(side.western.targetUtc, '2002-12-01T05:00:00.000Z')
    eq(side.western.rows[0].transitDegrees, a.western.rows[0].transitDegrees)
    eq(side.ziwei.nominalAge, 8)
    const r = createZiweiPalaceReader(birth)
    try {
      const natal = r.root()
      for (const layer of Object.values(side.ziwei.layers))
        for (const change of layer.changes) eq(at(natal, change.starRef), change.star)
    } finally {
      r.close()
    }
  }
})

test('projection hides clocks independently on each request in three languages', () => {
  for (const language of ['en', 'zh', 'zh-CN', 'zh-TW']) {
    const shown = hit(report, { left, right, target, ...opts, language })
    const hidden = hit(report, { left, right, target, language })
    eq(shown.equal, hidden.equal)
    assert(!Object.hasOwn(hidden.left.bazi, 'onset'))
    assert(!Object.hasOwn(hidden.left.ziwei, 'lunar'))
    eq(shown.left.ziwei.lunar, { year: 2002, month: 10, day: 27, isLeap: false })
    const prose = studyText(hidden, language)
    assert(prose.includes(language === 'en' ? 'applying' : '入相'))
    assert(prose.includes(language === 'en' ? 'separating' : '出相'))
    assert(prose.includes(language === 'en' ? 'Month' : language === 'zh-TW' ? '巨門' : '巨门'))
    eq(hit(report, { left, target, language }), hidden.left)
  }
})

test('a minute that straddles Li Chun remains split while the transit uses second zero', () => {
  const q = { ...target, date: '2024-02-04', time: '16:27' }
  const a = dateStudy(left, q),
    b = dateStudy(left, { ...q, time: '16:27:00' })
  eq(
    a.bazi.segments.map((x) => [x.firstSecond, x.endExclusive, x.annual]),
    [
      [0, 7, '癸卯'],
      [7, 60, '甲辰'],
    ],
  )
  eq(a.western.rows, b.western.rows)
  eq(a.ziwei, b.ziwei)
  eq(compareDateStudies(left, right, q).equal.singlePhase, null)
})

test('a leap-month boundary changes the monthly seat with no fabricated layer past the tables', () => {
  const first = hit(ziwei, { input, date: '2025-08-08' }).ziwei
  const next = hit(ziwei, { input, date: '2025-08-09' }).ziwei
  const later = hit(ziwei, { input, date: '2025-08-23' }).ziwei
  eq(
    [first.layers.monthly.index, next.layers.monthly.index, later.layers.monthly.index],
    [9, 10, 10],
  )
  eq([first.layers.age.index, first.layers.monthly.stem, first.layers.age.stem], [5, '癸', '癸'])
  const old = hit(ziwei, { input: { ...left, date: '1901-06-15' }, date: '2025-08-09' }).ziwei
  eq(old.layers.age.changes, null)
  eq(old.layers.age.index, null)
})

test('calendar-only results retain negative evidence and distinguish a withheld onset', () => {
  const x = cases.find((x) => x.id === 'FPX-049')
  const q = { ...target, date: '2022-01-01' }
  const pair = hit(report, { left: x.a, right: x.b, target: q })
  eq(pair.left.bazi.reason, 'PILLAR_TERM_BOUNDARY_MISMATCH')
  eq(pair.equal.firstCycle, null)
  eq(pair.equal.singlePhase, null)
  eq(pair.left.ziwei.status, 'CALCULATED')
  eq(pair.left.clocks.sameOffset, false)
  const before = hit(report, { left, target: { ...target, date: '1980-01-01' } })
  eq(before.ziwei.reason, 'BEFORE_PLACEMENT')
  eq(before.bazi.segments[0].phase, 'BEFORE_BIRTH')
  eq(before.western.targetRelation, 'before')
})

test('target offsets are checked at the queried date in gaps and folds, independent of the birth', () => {
  const q = {
    ...target,
    date: '2021-11-07',
    time: '01:30',
    timeZone: 'America/New_York',
    transit: 'Moon',
    natal: 'Saturn',
  }
  delete q.aspect
  const [a, b] = [-4, -5].map((offset) => hit(report, { left, target: { ...q, offset } }))
  eq(a.ziwei, b.ziwei)
  eq([a.western.targetZone.occurrence, b.western.targetZone.occurrence], [1, 2])
  eq([a.western.rows[0].inOrb, b.western.rows[0].inOrb], [false, true])
  for (const patch of [
    { offset: -3 },
    { timeZone: 'Asia/Taipei', offset: 8, requiredTzdb: '0000a' },
    { offset: -5, date: '2021-03-14', time: '02:30' },
    { timeZone: 'Bad/Zone' },
  ]) {
    const res = runTool(report, { left, target: { ...q, ...patch } })
    eq(res.isError, true)
    assert.doesNotMatch(JSON.stringify(res), /America|Bad\/|2021|02:30|1995|Taipei/)
  }
  const res = runTool(report, { left, right: { ...right, timeZone: 'UTC' }, target })
  eq(res.isError, true)
  assert(!res.structuredContent)
})

test('all 120 rows can be read without duplicate hits or exposing the full natal chart', () => {
  const { date, time, offset } = target
  const args = { input, target: { date, time, offset }, size: 7 }
  const rows = []
  let start = 0
  do {
    const page = hit(western, { ...args, start }).western
    rows.push(...page.rows)
    start = page.next
  } while (start !== null)
  eq(rows.length, 120)
  eq(new Set(rows.map((x) => x.id)).size, 120)
  eq(
    rows.map((x) => x.deviationDeg),
    rows.map((x) => x.deviationDeg).sort((a, b) => a - b),
  )
  eq(runTool(western, { input, target, start: 1 }), null)
  eq(hit(western, { input, target: { ...target, orb: 0 } }).western.rows[0].phase, null)
})

test('use raw angles for the six-degree threshold even when both round to 6.0000', () => {
  const rows = ['12:08:50', '12:08:51'].map(
    (time) =>
      hit(western, {
        input,
        target: { ...target, date: '2024-03-20', offset: 0, time, natal: 'Saturn' },
      }).western.rows[0],
  )
  eq(
    rows.map((r) => r.inOrb),
    [true, false],
  )
  eq(
    rows.map((r) => r.deviationDeg.toFixed(4)),
    ['6.0000', '6.0000'],
  )
})

test('invalid fields, ranges, calendar labels, offsets and unrequested records stop early', () => {
  const bad = [
    [report, { left, target: { ...target, natal: undefined } }],
    [report, { left, target: { ...target, date: '2025-02-29' } }],
    [report, { left, target: { ...target, time: '25:00' } }],
    [report, { left, target: { ...target, orb: 12.01 } }],
    [report, { left, target: { ...target, timeZone: 'Bad Zone' } }],
    [report, { left, target: { ...target, offset: 1.0001 } }],
    [report, { left, target: { ...target, requiredTzdb: '2026a' } }],
    [report, { left, target: { ...target, latitude: 10 } }],
    [report, { left, target, language: 'xx' }],
    [report, { left, target, includeClocks: 1 }],
    [report, { left: { ...left, gender: 'x' }, target }],
    [report, { left: { ...left, time: null }, target }],
    [bazi, { input, query: { year: 2002 } }],
    [bazi, { input, query: { date: '2100-02-29', termOffset: 8 } }],
    [bazi, { input, query: { year: 2002, date: target.date, termOffset: 8 } }],
    [ziwei, { input, date: target.date, time: target.time }],
    [western, { input, target, size: 13 }],
    [western, { input, target, start: -1 }],
    [western, { input, target: { ...target, transit: 'Ascendant' } }],
  ]
  for (const [name, args] of bad) eq(runTool(name, args), null)
})

test('optional stdio group coexists with existing flags and cannot reach the default server', () => {
  const entry = 'src/local-mcp.mjs',
    opt = '--allow-local-inputs',
    timing = '--allow-timing'
  const other = ['--allow-chart-studies', '--allow-personal-reports']
  function run(args, exit = 0) {
    const res = spawnSync(process.execPath, args, {
      encoding: 'utf8',
      timeout: 25000,
      input: transcript.map((x) => JSON.stringify(x) + '\n').join(''),
    })
    eq(res.status, exit)
    if (exit) {
      eq(res.stdout, '')
      return
    }
    eq(res.stderr, '')
    const [, catalog, ...rows] = res.stdout.trim().split('\n').map(JSON.parse)
    return { catalog: catalog.result.tools, rows }
  }
  for (const args of [
    [entry, opt, timing],
    [entry, opt, ...other, timing],
    [entry, opt, timing, ...other.reverse()],
  ]) {
    const { catalog, rows } = run(args)
    eq(catalog.length, args.length === 3 ? 13 : 17)
    eq(catalog.slice(-6), tools.slice(-6))
    rows.forEach((r, i) => eq(r.result, runTool(calls[i].params.name, calls[i].params.arguments)))
  }
  for (const args of [['src/mcp.mjs'], [entry, opt, ...other]]) {
    const { catalog, rows } = run(args)
    eq(catalog.length, args.length === 1 ? 12 : 11)
    for (const r of rows) eq(r.error.code, -32602)
  }
  for (const args of [
    [entry, timing],
    [entry, timing, opt],
    [entry, opt, timing, timing],
    [entry, opt, timing, '--unknown'],
  ])
    run(args, 2)
})
