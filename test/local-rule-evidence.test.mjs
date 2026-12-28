import test from 'node:test'
import assert from 'node:assert/strict'
import { chart, evidence } from '../src/index.mjs'
import { createPatternLookup } from '../src/pattern-evidence.mjs'
import { createLocalRuleReader, localRuleEvidence } from '../src/local-rule-evidence.mjs'
import { cases } from '../src/cases.mjs'

const input = Object.freeze({
  date: '2026-08-19', time: '23:12', offset: 5.75,
  longitude: 85.324, latitude: 27.7172, gender: 'female', solar: true, midnight: false,
})
const eq = assert.deepStrictEqual
const at = (row, pointer) => pointer.slice(1).split('/').reduce((value, key) => value[key], row)

test('all 147 original decisions and check paths are available on an arbitrary minute', () => {
  const reader = createLocalRuleReader(input)
  const { systems } = chart(input)
  const items = reader.list()
  eq(items.length, 147)
  eq(new Set(items.map(({ system, id }) => system + '/' + id)).size, 147)
  for (const [system, row] of Object.entries(systems)) {
    const root = reader.root(system)
    const listed = items.filter((x) => x.system === system)
    eq(listed, row.patterns.map(({ id, name, status }) => ({ system, id, name, status })))
    for (const expected of row.patterns) {
      const r = reader.read(system, expected.id)
      eq(r.profile, 'fatepal-local-rule/1')
      eq(r.result, expected)
      eq(r.evidence.fields, evidence({ chart: root }, {
        refs: r.evidence.fields.map((f) => f.pointer),
      }))
      for (const path of r.evidence.failedChecks) {
        const c = at(r.result, path)
        assert(c.ok === false || c.status === 'miss')
      }
      for (const path of r.evidence.pendingChecks) eq(at(r.result, path).status, 'needs-input')
      eq(JSON.parse(JSON.stringify(r)), r)
    }
  }
  reader.close()
})

test('local evidence agrees with a published side without claiming its public identity', () => {
  const reader = createLocalRuleReader(cases[0].a)
  const published = createPatternLookup()
  for (const { system, id } of reader.list()) {
    const x = reader.read(system, id)
    const y = published('FPX-001', 'a', system, id)
    eq(x.result, y.result)
    eq(x.attribution, y.attribution)
    eq(x.evidence.basis, y.evidence.basis)
    eq(x.evidence.fields, y.evidence.fields)
    eq(x.evidence.root, { document: y.evidence.root.document })
    assert(!('input' in x.evidence) && !('replay' in x.evidence))
  }
  reader.close()
})

test('the BaZi atlas receives a single four-pillar string and review stays unresolved', () => {
  const { result, evidence: e } = localRuleEvidence(input, 'bazi', 'food')
  eq(result.status, 'review')
  eq(result.checks.map((c) => c.ok), [true, false, true])
  eq(e.failedChecks, ['/checks/1'])
  eq(e.basis, 'input')
  eq(e.fields, [{ pointer: '/fourPillars', value: '丙午 丙申 丙寅 戊子' }])
  eq(e.root.document, 'systems.bazi.chart')
})

test('an alternative can fail while a Zi Wei rule matches', () => {
  const reader = createLocalRuleReader(input)
  const { result, evidence: e } = reader.read('ziwei', 'lu-horse')
  eq(result.status, 'matched')
  eq(result.checks.children.map((c) => c.status), ['matched', 'miss'])
  eq(e.failedChecks, [
    '/checks/children/1', '/checks/children/1/children/0', '/checks/children/1/children/1',
  ])
  eq(e.root.document, 'openfate-ziwei-natal/1')
  eq(e.basis, 'references')
  eq(at(reader.root('ziwei'), '/palaces/6/minorStars/0/name'), '天馬')
  assert(!('minorStars' in chart(input).systems.ziwei.chart.palaces[6]))
  reader.close()
})

test('Western candidate angles use natal precision and a passing edge does not pass the group', () => {
  const reader = createLocalRuleReader(input)
  const { result, evidence: e } = reader.read('western', 'grand-trine')
  eq(result.status, 'miss')
  eq(result.instances, [])
  eq(result.closest.bodies, ['Venus', 'Uranus', 'Pluto'])
  eq(result.closest.checks.map((c) => c.status), ['miss', 'miss', 'matched'])
  eq(e.failedChecks, ['/closest/checks/0', '/closest/checks/1'])
  eq(e.root.document, 'openfate-western-natal/1')
  const raw = reader.root('western')
  const first = result.closest.checks[0]
  const [a, b] = first.refs.map((p) => at(raw, p))
  const d = Math.abs(a - b)
  eq(first.separation, Math.min(d, 360 - d))
  eq(first.deviation, Math.abs(first.separation - first.angle))
  assert(first.deviation > first.orb)
  assert.notEqual(a, chart(input).systems.western.chart.positions[3].longitude)
  reader.close()
})

test('two Zi Wei rules accept temporary observations and retain chart-only defaults', () => {
  const reader = createLocalRuleReader(input)
  const before = reader.list()
  const check = (id, opts) => reader.read('ziwei', id, opts)
  const a = 'return-in-glory', b = 'water-stars'
  for (const id of [a, b]) {
    eq(check(id).result.status, 'needs-input')
    eq(check(id).evidence.pendingChecks, ['/checks'])
    eq(check(id).evidence.failedChecks, [])
  }
  eq(check(a).evidence.fields.length, 5)
  eq(check(b).evidence.fields, [])
  eq(check(b).evidence.basis, 'none')
  eq(check(a, { youthSetback: true }).result.status, 'matched')
  eq(check(a, { youthSetback: false }).result.status, 'miss')
  const years = [
    { age: 20, outcome: 'favorable' },
    { age: 21, outcome: 'difficult' },
    { age: 22, outcome: 'favorable' },
  ]
  const changed = check(b, { yearOutcomes: years })
  eq(changed.evidence.observationKeys, ['yearOutcomes'])
  eq(changed.evidence.fields, [])
  eq(changed.result.status, 'matched')
  assert(!JSON.stringify(changed).includes('"outcome"'))
  eq(check(b, { yearOutcomes: years.slice(1) }).result.status, 'needs-input')
  eq(check(b, { yearOutcomes: years.map((x) => ({ ...x, outcome: 'difficult' })) }).result.status, 'miss')
  eq(check(b).result.status, 'needs-input')
  eq(check(a).result.status, 'needs-input')
  eq(reader.list(), before)
  assert.throws(() => check(a, { youthSetback: 'true' }))
  assert.throws(() => check('lu-horse', { youthSetback: false }))
  assert.throws(() => check(b, { yearOutcomes: [...years, years[0]] }))
  assert.throws(() => check(b, { yearOutcomes: [{ ...years[0], note: 'x' }] }))
  assert.throws(() => reader.read('western', 'bowl', { youthSetback: false }))
  reader.close()
})

test('clock settings, rollovers, alternative terms and default flags retain their meanings', () => {
  const one = (x) => localRuleEvidence(x, 'bazi', 'food').timing
  const early = {
    ...input, date: '2024-07-01', time: '02:05', offset: 2, longitude: -4.49, latitude: 48.39,
  }
  const t = one(early)
  eq(t.clockDeltaSeconds, 1)
  eq(t.dayStartsAt, '23:00')
  assert(t.baziClockDateChanged && t.ziweiClockDateChanged && t.placementDateChanged)
  eq(one({ ...early, midnight: true }).placementDateChanged, false)
  eq(one(cases[48].a).termDifferences, ['month'])
  const { midnight, solar, ...short } = input
  eq(one(short), one({ ...input, solar: true, midnight: true }))
})

test('ordinary results omit raw inputs and sessions do not share returned values', () => {
  const x = { ...input }
  const reader = createLocalRuleReader(x)
  const args = ['ziwei', 'lu-horse']
  const expected = reader.read(...args)
  const text = JSON.stringify(expected)
  assert(!('input' in expected) && !text.includes(input.date) && !text.includes(input.time))
  assert(!text.includes('"longitude":') && !text.includes('"gender":') && !text.includes('"latitude":'))
  x.time = '09:05'
  reader.list()[0].status = 'edited'
  const copy = reader.read(...args)
  copy.result.checks.children[0].status = 'edited'
  copy.attribution.sources.length = 0
  copy.evidence.fields[0].value = 'edited'
  reader.root('ziwei').palaces[6].name = 'edited'
  reader.root('western').positions[0].longitude = -1
  reader.root('bazi').fourPillars = 'edited'
  eq(reader.read(...args), expected)
  eq(reader.root('ziwei').palaces[6].name, '命宮')
  assert(reader.root('western').positions[0].longitude >= 0)
  eq(reader.root('bazi').fourPillars, '丙午 丙申 丙寅 戊子')
  eq(localRuleEvidence(input, ...args), expected)
  reader.close()
  reader.close()
  assert.throws(() => reader.list(), /closed/)
  assert.throws(() => reader.read(...args), /closed/)
  assert.throws(() => reader.root('western'), /closed/)
})

test('unknown hours, metadata and unsupported requests are rejected without echoing calls', () => {
  const { time, ...missing } = input
  const reject = (fn) => assert.throws(fn, (e) => !String(e).includes('PRIVATE-MARKER'))
  for (const bad of [missing, null, { ...input, name: 'PRIVATE-MARKER' }, { ...input, time: null },
    { ...input, time: '24:15' }, { ...input, offset: 15 }, { ...input, date: '1900-03-21' },
    { ...input, latitude: 90 }, { ...input, timeZone: 'PRIVATE-MARKER' }]) {
    reject(() => createLocalRuleReader(bad))
  }
  const reader = createLocalRuleReader(input)
  reject(() => reader.read('bazi', 'PRIVATE-MARKER'))
  reject(() => reader.read('western', 'lu-horse'))
  reject(() => reader.read('__proto__', 'food'))
  reject(() => reader.root('constructor'))
  reject(() => reader.read('ziwei', 'water-stars', { name: 'PRIVATE-MARKER' }))
  reader.close()
})
