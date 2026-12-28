// MIT. Public synthetic inputs, no network or disk writes.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import * as base from '../src/local-tools.mjs'
import { withTiming, maxResultBytes } from '../src/local-date-study.mjs'
import { traceBranchInteractions } from '../src/branch-interactions.mjs'
import { luckCycle } from '../src/luck-cycle.mjs'
import { cases } from '../src/cases.mjs'
import { baziMinute, baziSecond } from '../src/bazi-second.mjs'

const { runTool } = withTiming(base)
const eq = assert.deepStrictEqual
const requests = readFileSync(new URL('../examples/local-timing.jsonl', import.meta.url), 'utf8')
  .trim()
  .split('\n')
  .map(JSON.parse)
const args = (n) => requests.find((x) => x.id === n).params.arguments
const { left, right } = args(6)
const seconds = 'local_bazi_seconds',
  roles = 'local_branch_interactions',
  cycles = 'local_luck_cycle'
function result(name, args) {
  const out = runTool(name, args)
  assert(out && !out.isError)
  const wire = JSON.stringify(out)
  assert(Buffer.byteLength(wire) <= maxResultBytes)
  assert.doesNotMatch(wire, /undefined|NaN|Infinity|\[object Object\]/)
  if (!args.includeClocks)
    assert.doesNotMatch(
      wire,
      /\d{4}-\d\d-\d\d|\d\d:\d\d|Auckland|New_York|"(?:gender|startYear|endYear|clock|birthUtc|latitude|longitude|targetUtc|timeZone|offset|utc)":/,
    )
  return out.structuredContent.study
}

test('cycle table and clock receipts are independently opt-in', () => {
  const { query } = args(10)
  const plain = result(cycles, { input: right, query }).bazi
  const table = result(cycles, { ...args(10), includeClocks: false }).bazi
  const clocks = result(cycles, { ...args(10), includeTable: false }).bazi
  const both = result(cycles, args(10)).bazi
  assert(!('table' in plain || 'engineDaYun' in plain || 'onset' in plain))
  assert(!('table' in clocks || 'engineDaYun' in clocks))
  assert(!('engineDaYun' in table || 'onset' in table))
  eq(
    table.table.rows.map((x) => x.index),
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
  )
  eq(
    table.table.rows.map((x) => x.ganZhi),
    both.engineDaYun.cycles.map((x) => x.ganZhi),
  )
  eq(clocks.onset, both.engineDaYun.startDate)
  eq(both.engineDaYun, luckCycle(right, query).daYun)
  const blocked = result(cycles, { ...args(10), input: cases[48].a }).bazi
  eq(blocked.engineDaYun, null)
  eq(blocked.table, null)
  eq(blocked.reason, 'PILLAR_TERM_BOUNDARY_MISMATCH')
})

test('role keys survive both a repeated branch and independent removal of context', () => {
  const { branchStudy: r } = result(roles, args(9))
  eq(r.interactions.length, 9)
  eq(
    Object.values(r.indices).map((a) => a.length),
    [3, 2, 3, 1],
  )
  eq(r.without, { dayun: { retained: 6, removed: 3 }, annual: { retained: 5, removed: 4 } })
  eq(
    r.interactions.filter((x) => x.type === 'CLASH').map((x) => x.id),
    ['CLASH:day:丑|hour:未', 'CLASH:day:丑|dayun:未'],
  )
  const active = result(cycles, args(10)).bazi.segments[0]
  eq(active.interactionInput, args(9).branches)
  eq(
    active.relations.map((x) => x.id),
    r.interactions.map((x) => x.id),
  )
  const small = result(roles, args(11)).branchStudy
  eq(small.supplied, ['year', 'month', 'day'])
  eq(small.without, {})
  const stats = JSON.parse(
    readFileSync(new URL('../experiments/branch-roles/observations.json', import.meta.url)),
  )
  eq(stats.assignments, 12 ** 3 * 13 ** 3)
  eq(stats.roleRemovals, 2 * 12 ** 4 * 13 ** 2)
  eq(result(roles, { branches: stats.largest }).branchStudy.interactions.length, stats.maxRelations)
})

test('branch-only lookup excludes time fields and needs all three known roles', () => {
  for (const patch of [
    { hourBranch: 'Unknown' },
    { monthBranch: '午午' },
    { dayBranch: undefined },
    { dayunBranch: null },
    { date: left.date },
    { latitude: -20 },
    { yearBranch: '乙亥' },
  ]) {
    const branches = { ...args(9).branches, ...patch }
    eq(runTool(roles, { branches }), null)
    assert.throws(() => traceBranchInteractions(branches))
  }
  eq(runTool(roles, { ...args(9), includeClocks: true }), null)
  eq(runTool(roles, { branches: { yearBranch: '辰', monthBranch: '戌' } }), null)
})

test('one known second uses the native receipt, unknown seconds remain a set', () => {
  const shown = result(seconds, args(12)).precision
  const hidden = result(seconds, { ...args(12), includeClocks: false }).precision
  eq(shown.engineDaYun, baziSecond(args(12).birth).chart.daYun)
  eq(shown.sample.onset, '2002-12-17 08:37:01')
  eq(shown.sample.intervalSeconds, 1945439)
  eq(hidden.sample.remainder, 29)
  assert(!('engineDaYun' in hidden || 'onset' in hidden.sample))
  const minute = result(seconds, args(13)).precision
  eq(minute.counts.distinctOnsets, 60)
  eq(minute.counts.distinctPillars, 1)
  eq(
    minute.runs.map((x) => [x.fromSecond, x.throughSecond]),
    [
      [0, 0],
      [1, 30],
      [31, 59],
    ],
  )
  const all = result(seconds, args(14)).precision
  const core = baziMinute(left)
  for (const group of all.runs) {
    eq(group.first.onset, core.samples[group.fromSecond].onset.startDate)
    eq(group.last.onset, core.samples[group.throughSecond].onset.startDate)
  }
})

test('a minute at Li Chun can split, withhold onset and keep a single solar clock', () => {
  const v = { ...left, date: '2024-02-04', time: '16:27' }
  const civil = result(seconds, { birth: v, includeClocks: true }).precision
  const solar = result(seconds, { birth: { ...v, solar: true }, includeClocks: true }).precision
  eq(civil.counts.distinctPillars, 2)
  eq(solar.counts.distinctPillars, 1)
  eq(solar.counts.unavailable, 53)
  eq(solar.runs[0].first.clock, solar.runs.at(-1).last.clock)
  eq(solar.runs.at(-1).last.onset, null)
  const x = result(seconds, {
    birth: { ...v, solar: true, time: '16:27:07' },
    includeClocks: true,
  }).precision
  eq(x.engineDaYun, null)
  eq(x.sample.reason, 'PILLAR_TERM_BOUNDARY_MISMATCH')
})

test('ambiguous offsets, gap, mismatched zone, no supplied minute and invalid seconds', () => {
  const base = { ...left, date: '2021-11-07', time: '01:30', timeZone: 'America/New_York' }
  const a = result(seconds, { birth: { ...base, offset: -4 } }).precision
  const b = result(seconds, { birth: { ...base, offset: -5 } }).precision
  eq([a.runs[0].first.zoneCheck.occurrence, b.runs[0].first.zoneCheck.occurrence], [1, 2])
  for (const patch of [
    { date: '2021-03-14', time: '02:30', offset: -5 },
    { offset: -6 },
    { offset: -4, requiredTzdb: '0000a' },
  ]) {
    const q = result(seconds, { birth: { ...base, ...patch } }).precision
    eq(q.counts.calculated, 0)
    eq(q.runs[0].first.pillars, null)
  }
  for (const patch of [
    { time: '00' },
    { time: '23:59:60' },
    { gender: 'unknown' },
    { offset: 8.0101 },
    { offset: undefined },
    { requiredTzdb: '2026e' },
  ])
    eq(runTool(seconds, { birth: { ...left, ...patch } }), null)
})
