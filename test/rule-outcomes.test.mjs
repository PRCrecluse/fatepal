import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { key, loadOutcomes, run, serialize, unpack } from '../scripts/rule-outcomes.mjs'
import { ruleConditions } from '../scripts/rule-conditions.mjs'
import { createPatternLookup } from '../src/pattern-evidence.mjs'
const load = (f) => readFileSync(new URL('../data/' + f, import.meta.url), 'utf8')
const { data, records } = loadOutcomes()
const index = JSON.parse(load('rule-index.json'))
const changed = records.filter((x) => x.changed)
test('all 49,392 statuses decode in the original order, including unresolved changes', () => {
  assert.equal(serialize(data), load('rule-outcomes.json'))
  assert.deepEqual(
    index.rules.map((r) => key(r.system, r.id)),
    data.rules,
  )
  assert.equal(new Set(changed.map((v) => key(v.system, v.rule))).size, 79)
  assert.deepEqual(
    ['rollover', 'solar', 'fold', 'hour', 'minutes', 'latitude', 'longitude'].map(
      (t) => changed.filter((x) => x.topic === t).length,
    ),
    [178, 102, 2, 173, 0, 0, 0],
  )
  assert.equal(changed.filter((r) => r.matchChanged).length, 414)
  assert(
    changed
      .filter((r) => !r.matchChanged)
      .every((r) => [r.a, r.b].sort().join('/') === 'outside/review'),
  )
  assert.equal(records.filter((r) => r.a === 'needs-input' || r.b === 'needs-input').length, 336)
  assert.equal(records.filter((r) => r.a === 'needs-input' && r.b === 'needs-input').length, 336)
})
test('case, single rule, representative outcomes and replay agree', () => {
  const one = run(['FPX-001'])
  assert.equal(one.changes.length, 9)
  assert.equal(run(['FPX-099']).changes.length, 0)
  const other = run(['bazi/hurting'])
  const lookup = createPatternLookup()
  assert.equal(other.comparisons, 168)
  const row = one.changes.find((x) => x.rule === 'hurting')
  assert.deepEqual(
    row,
    other.changes.find((x) => x.id === one.scope),
  )
  for (const side of ['a', 'b'])
    assert.equal(lookup(row.id, side, row.system, row.rule).result.status, row[side])
  const byId = new Map(records.map((x) => [[x.id, x.system, x.rule].join('/'), x]))
  let n = 0
  for (const rule of index.rules)
    for (const [status, s] of Object.entries(rule.states))
      if (s.id) {
        assert.equal(byId.get([s.id, rule.system, rule.id].join('/'))[s.side], status)
        n++
      }
  assert.equal(n, 273)
})
test('reject invalid codes, misordered cases, missing sides and unknown lookups', () => {
  for (const change of [
    (r) => (r.a = '!' + r.a.slice(1)),
    (r) => (r.b = r.b.slice(1)),
    (r) => (r.id = 'FPX-004'),
  ]) {
    const d = structuredClone(data)
    change(d.rows[0])
    assert.throws(() => unpack(d))
  }
  for (const term of ['FPX-999', 'unknown/rule', 'bazi/../test', '--export'])
    assert.throws(() => run([term]))
})
test('the three displays share titles and conditions, preserving source branches', () => {
  const guide = ruleConditions()
  for (const r of index.rules) {
    const v = guide[key(r.system, r.id)]
    assert.deepEqual(v.title, r.title)
    assert.equal(v.checks.en, r.test)
    for (const k of ['en', 'zh', 'zhHant']) assert(v.checks[k].length > 5)
  }
  assert.match(guide['ziwei/seven-kill-north'].title.zhHant, /斗/)
  assert.match(guide['ziwei/sun-beam-at-mao'].checks.zhHant, /酉/)
  assert.match(guide['bazi/transform-fire'].checks.zhHant, /日干/)
  assert.match(guide['bazi/transform-fire'].checks.zh, /日干/)
})
