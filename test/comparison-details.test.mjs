import test from 'node:test'
import assert from 'node:assert/strict'
import { chart, compare, evidence } from '../src/index.mjs'
import { cases } from '../src/cases.mjs'
import { comparisonDetails } from '../src/comparison-details.mjs'

const a = {
  date: '1995-06-15',
  time: '09:30',
  gender: 'female',
  offset: 8,
  longitude: 120,
  latitude: 30,
  solar: false,
  midnight: false,
}
const d = { ...a, gender: 'male' }
const h0 = { ...a, date: '1991-10-18', time: '06:30', solar: true }
const h1 = { ...h0, time: '08:30' }
const h2 = { ...h1, gender: 'male' }

function verify(input, side) {
  const { bazi, ziwei } = chart(input).systems
  for (const [row, list] of [
    [ziwei, side.ziwei.fields],
    [bazi, side.bazi.fields],
    [bazi, side.bazi.daYun.fields],
  ]) {
    assert.deepEqual(evidence(row, { evidence: list.map((f) => f.pointer) }), list)
  }
  const rule = side.bazi.relationship.rule
  for (const e of [...rule.evidence, ...rule.otherRelations]) {
    assert.deepEqual(evidence(bazi, { evidence: [e.ref] })[0].value, e.value)
  }
}

test('same day pillar and compact summary, different Zi Wei ages and BaZi cycles', () => {
  const original = compare(a, d)
  assert.deepEqual(original.changed, [])
  const detail = comparisonDetails(a, d)
  const { left, right } = detail
  assert.equal(left.bazi.day, '丁丑')
  assert.equal(right.bazi.day, '丁丑')
  assert.deepEqual(left.ziwei.body, { name: '夫妻', branch: '亥', nominalAges: [106, 115] })
  assert.deepEqual(right.ziwei.body, { name: '夫妻', branch: '亥', nominalAges: [26, 35] })
  assert.deepEqual(detail.changed, [
    'bodyNominalAges',
    'cycleDirection',
    'cycleStart',
    'firstCycle',
  ])
  assert.deepEqual(detail.changedText, ['lifeBodyZh'])
  assert.equal(left.bazi.daYun.direction, 'forward')
  assert.equal(right.bazi.daYun.direction, 'reverse')
  assert.equal(left.bazi.daYun.startDate, '2002-12-17 23:30:00')
  assert.equal(right.bazi.daYun.startDate, '1998-06-03 08:30:00')
  assert.equal(left.bazi.daYun.firstCycle, '癸未')
  assert.equal(right.bazi.daYun.firstCycle, '辛巳')
  assert.equal(left.bazi.relationship.rule.ruleId, 'day-hour-no-link')
  assert.deepEqual(compare(a, d), original)
  verify(a, left)
  verify(d, right)
})

test('day–hour clash becomes a combination with a simultaneous month–hour clash', () => {
  const detail = comparisonDetails(h0, h1)
  const x = detail.left.bazi.relationship
  const y = detail.right.bazi.relationship
  assert.equal(x.rule.ruleId, 'day-hour-clash')
  assert.equal(y.rule.ruleId, 'day-hour-combination-month-clash')
  assert.equal(y.rule.rulesVersion, '1.0.0')
  assert.deepEqual(x.english.compactInteractionIds, ['HARM:month:戌|day:酉'])
  assert.deepEqual(y.english.compactInteractionIds, x.english.compactInteractionIds)
  assert.deepEqual(x.english.selectedOutsideCompactEvidence, ['CLASH:day:酉|hour:卯'])
  assert.deepEqual(y.english.selectedOutsideCompactEvidence, [
    'COMBINATION_2:day:酉|hour:辰',
    'CLASH:month:戌|hour:辰',
  ])
  assert.match(y.english.explanation, /Combination.*Clash/)
  assert.notEqual(x.english.question, y.english.question)
  assert(detail.changed.includes('relationshipRule'))
  assert(detail.changed.includes('selectedInteractions'))
  verify(h0, detail.left)
  verify(h1, detail.right)
})

test('the two controls preserve the relationship rule across a cycle reversal', () => {
  const delta = comparisonDetails(h1, h2)
  assert.deepEqual(compare(h1, h2).changed, [])
  assert.deepEqual(delta.left.bazi.relationship, delta.right.bazi.relationship)
  assert.deepEqual(delta.left.ziwei.body.nominalAges, [84, 93])
  assert.deepEqual(delta.right.ziwei.body.nominalAges, [44, 53])
  assert.equal(delta.left.bazi.daYun.firstCycle, '己亥')
  assert.equal(delta.right.bazi.daYun.firstCycle, '丁酉')
  assert.deepEqual(delta.changedText, ['lifeBodyZh'])
  assert(!delta.changed.includes('relationshipRule'))
  assert.deepEqual(comparisonDetails(h1, h1).changed, [])
  verify(h2, delta.right)
})

test('different day–hour occurrences can leave the entire compact English note unchanged', () => {
  const g = { ...a, date: '1997-08-15', time: '08:30', solar: true }
  const detail = comparisonDetails(g, { ...g, time: '12:30' })
  assert.equal(detail.left.bazi.relationship.rule.ruleId, 'day-hour-destruction')
  assert.equal(detail.right.bazi.relationship.rule.ruleId, 'day-hour-harm')
  assert(detail.changedText.includes('loveZh'))
  assert(!detail.changedText.includes('loveEn'))
})

test('the editorial choice preserves other relations and the original input contract', () => {
  const late = { ...a, time: '23:30' }
  const next = { ...late, midnight: true }
  const detail = comparisonDetails(late, next)
  const rel = detail.right.bazi.relationship
  assert.equal(rel.rule.ruleId, 'day-hour-group')
  assert.equal(rel.links[0].id, 'DIRECTIONAL:year:亥|day:丑|hour:子')
  assert.equal(rel.rule.otherRelations[0].value, 'COMBINATION_2:day:丑|hour:子')
  assert(detail.changed.includes('dayPillar'))
  assert(detail.changed.includes('otherDayHourInteractions'))
  verify(next, detail.right)
  const { time, ...partial } = a
  assert.throws(() => comparisonDetails(partial, a), /Missing time/)
})

test('an unavailable onset retains provenance and leaves cycle details blank', () => {
  const pair = cases.find((c) => c.id === 'FPX-049')
  const delta = comparisonDetails(pair.a, pair.b)
  for (const side of [delta.left, delta.right]) {
    const d = side.bazi.daYun
    assert.equal(d.status, 'UNAVAILABLE')
    assert.equal(d.reason, 'PILLAR_TERM_BOUNDARY_MISMATCH')
    assert.equal(d.fallbackVersion, 'LEGACY_SHICHEN_V1')
    assert.deepEqual([d.direction, d.firstCycle, d.startDate], [null, null, null])
  }
  verify(pair.a, delta.left)
})
