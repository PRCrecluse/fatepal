import test from 'node:test'
import assert from 'node:assert/strict'
import { chart, evidence } from '../src/index.mjs'
import { createZiweiRuleReader, ziweiRuleEvidence } from '../src/ziwei-evidence.mjs'

const sample = {
  date: '1995-06-15',
  time: '09:30',
  gender: 'female',
  offset: 8,
  longitude: 120,
  latitude: 30,
  solar: false,
  midnight: false,
}

test('Zi Wei pattern evidence comes from the raw natal chart and preserves the report', () => {
  const report = chart(sample)
  const before = JSON.stringify(report)
  const z = report.systems.ziwei
  const reading = z.chapters.find((c) => c.id === 'work')
  const chapterFields = evidence(z, reading)
  const result = ziweiRuleEvidence(report, 'lights-together')
  assert.equal(result.profile, 'openfate-ziwei-natal/1')
  assert.equal(result.rule.id, 'lights-together')
  assert.equal(result.rule.status, 'matched')
  assert.deepEqual(result.fields, [
    { pointer: '/palaces/11/name', value: '命宮' },
    { pointer: '/palaces/11/majorStars/0/name', value: '太陽' },
    { pointer: '/palaces/11/majorStars/1/name', value: '太陰' },
  ])
  const read = createZiweiRuleReader(report)
  for (const original of z.patterns) {
    const { rule, fields } = read(original.id)
    assert.deepEqual(rule, original)
    const expected = new Set(
      JSON.stringify(rule.checks)
        .match(/"\/[^"]+"/g)
        ?.map((p) => JSON.parse(p)) ?? [],
    )
    assert.deepEqual(new Set(fields.map((f) => f.pointer)), expected)
    assert.equal(fields.length, expected.size)
    assert(fields.every((f) => f.value !== undefined))
  }
  const find = () =>
    read('brocade').fields.find((x) => x.pointer === '/palaces/1/majorStars/0/brightness')
  assert.equal(find().value, '旺')
  const eras = read('mixed-limits').fields.find((x) => x.pointer.endsWith('/decadeAges'))
  eras.value[0] = -1
  assert.notEqual(read('mixed-limits').fields.find((x) => x.pointer === eras.pointer).value[0], -1)
  assert.equal(JSON.stringify(report), before)
  assert.deepEqual(evidence(z, reading), chapterFields)
  assert.throws(() => read('unknown-id'))
  report.input.time = '11:30'
  assert.throws(() => createZiweiRuleReader(report), /disagree/)
})

test('Zi Wei optional observations are synthetic, scoped to one rule and never made into defaults', () => {
  const read = createZiweiRuleReader(chart(sample))
  const first = 'return-in-glory'
  const second = 'water-stars'
  assert.equal(read(first).rule.status, 'needs-input')
  assert.equal(read(first, { youthSetback: true }).rule.status, 'matched')
  assert.equal(read(first, { youthSetback: false }).rule.status, 'miss')
  const years = [
    { age: 20, outcome: 'favorable' },
    { age: 21, outcome: 'difficult' },
    { age: 22, outcome: 'favorable' },
  ]
  assert.equal(read(second, { yearOutcomes: years }).rule.status, 'matched')
  assert.equal(read(second, { yearOutcomes: years.slice(0, 2) }).rule.status, 'needs-input')
  assert.equal(
    read(second, { yearOutcomes: years.map(({ age }) => ({ age, outcome: 'favorable' })) }).rule
      .status,
    'miss',
  )
  assert.equal(read(first).rule.status, 'needs-input')
  assert.equal(read(second).rule.status, 'needs-input')
  assert.deepEqual(read(second).fields, [])
  assert.throws(() => read(first, { youthSetback: 'yes' }))
  assert.throws(() => read('brocade', { youthSetback: false }))
  assert.throws(() => read(second, { yearOutcomes: [years[0], years[0]] }))
  assert.throws(() => read(second, { yearOutcomes: [{ age: 0, outcome: 'favorable' }] }))
  assert.throws(() => read(second, { yearOutcomes: [{ ...years[0], note: 'unneeded' }] }))
})
