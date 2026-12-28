import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { example } from '../src/cases.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import bazi from '@openfate/bazi-engine'
import { chart, evidence } from '../src/index.mjs'
import { comparisonDetails } from '../src/comparison-details.mjs'
import { relationshipReading } from '../src/relationship.mjs'

const a = Object.freeze({
  date: '1995-06-15',
  time: '09:37',
  gender: 'female',
  offset: 8,
  longitude: 120,
  latitude: 30,
  solar: false,
  midnight: false,
})

test('a repeated branch in another position cannot replace the selected occurrence', () => {
  const v = { ...a, date: '1995-06-04', time: '21:37' }
  const result = relationshipReading(v)
  const row = chart(v).systems.bazi
  assert.equal(row.chart.fourPillars, '乙亥 辛巳 丙寅 己亥')
  assert.equal(result.rule.ruleId, 'day-hour-combination-month-clash')
  assert.deepEqual(
    result.selected.map((s) => [s.pointer, s.id]),
    [
      ['/interactions/3/id', 'COMBINATION_2:day:寅|hour:亥'],
      ['/interactions/1/id', 'CLASH:month:巳|hour:亥'],
    ],
  )
  assert.deepEqual(
    result.other.map((s) => [s.pointer, s.id]),
    [['/interactions/6/id', 'DESTRUCTION:day:寅|hour:亥']],
  )
  assert.equal(row.chart.interactions[2].id, 'COMBINATION_2:year:亥|day:寅')
  assert.match(result.english.additional[0], /day 寅 and hour 亥/)
  assert.doesNotMatch(result.english.evidence, /year 亥/)
  assert.equal(result.compactEnglish.selectedOutsideCompactEvidence.length, 2)
})

test('a stable short reading can accompany a different day and hour rule', () => {
  const b = { ...a, time: '13:37' }
  const x = relationshipReading(a)
  const y = relationshipReading(b)
  assert.deepEqual(x.compactEnglish.chapter.parts, y.compactEnglish.chapter.parts)
  assert.notDeepEqual(x.compactEnglish.fields, y.compactEnglish.fields)
  assert.deepEqual(x.compactEnglish.interactionIds, ['HARM:month:午|day:丑'])
  assert.deepEqual(y.compactEnglish.interactionIds, x.compactEnglish.interactionIds)
  assert.equal(x.rule.ruleId, 'day-hour-no-link')
  assert.equal(y.rule.ruleId, 'day-hour-clash')
  assert.notEqual(x.english.question, y.english.question)
  assert.deepEqual(y.compactEnglish.selectedOutsideCompactEvidence, ['CLASH:day:丑|hour:未'])
  const details = comparisonDetails(a, b)
  assert.deepEqual(x.rule, details.left.bazi.relationship.rule)
  assert.deepEqual(y.rule, details.right.bazi.relationship.rule)
})

test('all available rule families retain SDK IDs, evidence and secondary relations', () => {
  const samples = [
    ['01', '01', 'no-link'],
    ['01', '03', 'combination'],
    ['01', '05', 'half-combination'],
    ['01', '09', 'clash'],
    ['01', '15', 'harm'],
    ['01', '21', 'punishment'],
    ['02', '01', 'group'],
    ['02', '17', 'destruction'],
    ['04', '21', 'combination-month-clash'],
  ]
  for (const [day, hour, name] of samples) {
    const input = { ...a, date: '1995-06-' + day, time: hour + ':37' }
    const row = chart(input).systems.bazi
    const item = relationshipReading(input)
    checkBasis(item)
    assert.equal(item.status, 'available')
    assert.equal(item.rule.ruleId, 'day-hour-' + name)
    assert.equal(item.rule.rulesVersion, '1.0.0')
    assert.deepEqual(item.rule, bazi.readBaziRelationship(row.chart))
    assert(item.english.question.endsWith('?'))
    for (const field of [...item.rule.evidence, ...item.rule.otherRelations]) {
      assert.equal(evidence(row, { evidence: [field.ref] })[0].value, field.value)
    }
    assert.deepEqual(evidence(row, item.compactEnglish.chapter), item.compactEnglish.fields)
  }
})

test('an unknown hour remains blank, while a recorded midnight is valid', () => {
  const dateOnly = { date: a.date, gender: a.gender }
  const x = relationshipReading(dateOnly)
  checkBasis(x)
  assert.equal(x.status, 'unknown-hour')
  assert.equal(x.rule.ruleId, 'hour-unknown')
  assert(x.rule.evidence.some((e) => e.ref === '/pillars/hour' && e.value === null))
  assert.equal(x.compactEnglish, null)
  assert.equal(x.english.question, null)
  assert.deepEqual(x.selected, [])
  assert.deepEqual(x.other, [])
  assert.equal(relationshipReading({ ...a, time: '00:00' }).status, 'available')
  for (const bad of [
    { ...dateOnly, name: 'synthetic' },
    { ...dateOnly, date: '1995-02-29' },
    { ...a, time: null },
    { ...a, time: '' },
    { ...a, time: '24:00' },
  ]) {
    assert.throws(() => relationshipReading(bad))
  }
})

test('changing a day boundary recomputes the branches of that exact chart', () => {
  const late = { ...a, time: '23:37' }
  const x = relationshipReading(late)
  const y = relationshipReading({ ...late, midnight: true })
  assert.equal(x.rule.evidence[0].value, '寅')
  assert.equal(y.rule.evidence[0].value, '丑')
  assert.deepEqual(relationshipReading(late), x)
})

function checkBasis(item) {
  assert.equal(item.pointerRoot, 'basis')
  const root = { chart: item.basis }
  for (const field of [...item.rule.evidence, ...item.rule.otherRelations])
    assert.deepEqual(evidence(root, { evidence: [field.ref] })[0].value, field.value)
  if (item.compactEnglish)
    assert.deepEqual(evidence(root, item.compactEnglish.chapter), item.compactEnglish.fields)
}

function run(args, input) {
  return spawnSync(
    process.execPath,
    [fileURLToPath(new URL('../src/cli.mjs', import.meta.url)), 'relationship', ...args],
    { encoding: 'utf8', input },
  )
}

test('local CLI reads the sample, stdin and a JSON file with standalone references', () => {
  const folder = mkdtempSync(join(tmpdir(), 'fatepal-test-'))
  try {
    const filename = join(folder, 'known.json')
    writeFileSync(filename, JSON.stringify(a))
    const partial = { date: a.date, gender: a.gender }
    for (const [args, data, expected] of [
      [[], '', example],
      [[filename], '', a],
      [['-'], JSON.stringify(partial), partial],
      [['-'], JSON.stringify(a), a],
    ]) {
      const { status, stdout, stderr } = run(args, data)
      assert.equal(status, 0, stderr)
      assert.equal(stderr, '')
      const item = JSON.parse(stdout)
      assert.deepEqual(item, JSON.parse(JSON.stringify(relationshipReading(expected))))
      checkBasis(item)
      if (expected.time) assert.equal(item.clock.at, chart(expected).timingAudit.baziClock)
      else assert.equal(item.basis.pillars.hour, null)
    }
  } finally {
    rmSync(folder, { recursive: true, force: true })
  }
})

test('bad input and surplus arguments fail without echoing the input', () => {
  const marker = 'synthetic-private-content'
  for (const [args, input] of [
    [['-'], JSON.stringify({ ...a, name: marker })],
    [['-'], JSON.stringify({ date: a.date, gender: a.gender, note: marker })],
    [['-'], '{' + marker],
    [['-', marker], JSON.stringify(a)],
  ]) {
    const { status, stderr, stdout } = run(args, input)
    assert.equal(status, 1)
    assert.equal(stdout, '')
    assert(!stderr.includes(marker))
  }
})
