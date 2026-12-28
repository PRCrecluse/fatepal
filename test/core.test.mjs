import assert from 'node:assert/strict'
import test from 'node:test'
import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { chart, compare, evidence, resolveZone, directions } from '../src/index.mjs'
import { cases, example } from '../src/cases.mjs'
const all = readFileSync('data/pairs.jsonl', 'utf8').trim().split('\n').map(JSON.parse)
test('manual leap-day reference, both day conventions, identical instant', () => {
  const x = compare(example, { ...example, midnight: false })
  assert.equal(x.left.day, '癸亥')
  assert.equal(x.right.day, '甲子')
  assert.equal(x.left.hour, '甲子')
  assert.equal(x.right.hour, '甲子')
  assert.equal(x.left.ziweiDate, '2024-02-29')
  assert.equal(x.right.ziweiDate, '2024-03-01')
  assert.equal(x.left.instant, '2024-02-29T15:55:00.000Z')
  assert.equal(x.left.ascendant, x.right.ascendant)
  assert.deepEqual(x.changedInputs, ['midnight'])
})
test('22:59 and 00:00 are outside the 23:00–23:59 distinction', () => {
  for (const time of ['22:59', '00:00']) {
    const p = { ...example, time }
    assert.deepEqual(compare(p, { ...p, midnight: false }).changed, [])
  }
})
test('explicit input failures, no automatic correction', () => {
  for (const patch of [
    { date: '2023-02-29' },
    { time: '24:00' },
    { offset: NaN },
    { gender: '?' },
    { latitude: 90 },
    { longitude: -181 },
    { midnight: 1 },
    { solar: 'false' },
    { offset: 5.001 },
    { timeZone: 'UTC' },
  ])
    assert.throws(() => chart({ ...example, ...patch }))
  for (const bad of [null, {}, '1', []]) assert.throws(() => chart(bad))
})
test('zone fold and gap cannot collapse to one time', () => {
  const r = resolveZone({ date: '2021-11-07', time: '01:30' }, 'America/New_York')
  assert.deepEqual(
    r.candidates.map((c) => c.utc),
    ['2021-11-07T05:30:00Z', '2021-11-07T06:30:00Z'],
  )
  assert.equal(r.status, 'fold')
  assert.equal(
    resolveZone({ date: '2021-03-14', time: '02:30' }, 'America/New_York').candidates.length,
    0,
  )
  assert.equal(resolveZone({ date: '2011-12-30', time: '12:00' }, 'Pacific/Apia').status, 'gap')
  assert.equal(resolveZone(example, 'Asia/Kathmandu').candidates[0].chartOffset, 5.75)
  assert.throws(() => resolveZone(example, 'Bad/Zone'))
})
test('every fold includes both valid choices, including 30-minute rollback', () => {
  const folds = all.filter((c) => c.topic === 'fold')
  assert.equal(folds.length, 24)
  for (const c of folds)
    assert.deepEqual(
      resolveZone(c.a, c.zone).candidates.map((x) => x.chartOffset),
      [c.a.offset, c.b.offset],
    )
  assert.equal(folds.filter((c) => c.a.offset - c.b.offset === 0.5).length, 4)
})
test('snapshot coverage and partition of fields', () => {
  assert.equal(all.length, 168)
  assert.deepEqual(
    all.map((c) => c.id),
    cases.map((c) => c.id),
  )
  for (const row of all) {
    assert.equal(row.changedInputs.length, 1)
    assert.deepEqual(Object.keys(row.left).sort(), [...row.stable, ...row.changed].sort())
    for (const k of row.changed) assert.notDeepEqual(row.left[k], row.right[k])
    for (const k of row.stable) assert.deepEqual(row.left[k], row.right[k])
  }
})
test('the natal chart and reference palace table agree for every palace', () => {
  const { palaces } = chart(example).systems.ziwei.chart
  const short = (name) => name.replace(/[宮宫]$/u, '')
  for (const p of palaces) {
    const ref = directions(p.name)
    assert.equal(short(ref.opposite), short(palaces[p.opposite].name))
    assert.deepEqual(
      ref.trines.map(short).sort(),
      p.trines.map((i) => short(palaces[i].name)).sort(),
    )
  }
})
test('all 336 chart inputs resolve every chapter pointer and every rule', () => {
  let chapters = 0,
    refs = 0,
    patterns = 0
  for (const { a, b } of cases)
    for (const input of [a, b]) {
      const r = chart(input)
      for (const sys of Object.values(r.systems)) {
        patterns += sys.patterns.length
        for (const c of sys.chapters) {
          chapters++
          const fields = evidence(sys, c)
          assert(fields.length > 0)
          assert(fields.every((f) => f.value !== undefined))
          refs += fields.length
          assert(!/undefined|NaN/.test(JSON.stringify(c)))
        }
      }
    }
  assert.equal(chapters, 13104)
  assert.equal(patterns, 49392)
  console.log({ chapters, refs, patterns })
})
const run = (args, input) => spawnSync(process.execPath, args, { encoding: 'utf8', input })
test('CLI reads stdin and reports invalid operations', () => {
  const a = run(['src/cli.mjs', 'chart', '-'], JSON.stringify(example))
  assert.equal(a.status, 0)
  assert.equal(JSON.parse(a.stdout).summary.day, '癸亥')
  assert.equal(run(['src/cli.mjs', 'case', 'FPX-000']).status, 1)
  assert.equal(run(['src/cli.mjs', 'chart', '-'], '{}').status, 1)
  assert.equal(run(['src/cli.mjs', 'rule', 'bazi', 'hurting']).status, 0)
})
test('MCP handles listing, the original four tools, errors and notifications', () => {
  const text = readFileSync('examples/mcp.jsonl', 'utf8')
  const extra = [
    { id: 7, method: 'tools/call', params: { name: 'find_cases', arguments: { topic: 'none' } } },
    { id: 8, method: 'tools/call', params: { name: 'compare_case', arguments: { id: 'FPX-999' } } },
  ]
    .map((o) => JSON.stringify({ jsonrpc: '2.0', ...o }))
    .join('\n')
  const out = run(['src/mcp.mjs'], text + '\n' + extra)
  assert.equal(out.status, 0)
  const r = out.stdout.trim().split('\n').map(JSON.parse)
  assert.equal(r.length, 8)
  assert.equal(r[1].result.tools.length, 12)
  assert.equal(r[2].result.structuredContent.cases.length, 24)
  assert.equal(r[3].result.structuredContent.left.day, '癸亥')
  assert.equal(r[4].result.structuredContent.result.id, 'hurting')
  assert(r[5].result.structuredContent.fields.length)
  assert.equal(r[6].error.code, -32602)
  assert.equal(r[7].result.isError, true)
})
