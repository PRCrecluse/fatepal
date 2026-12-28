import test from 'node:test'
import assert from 'node:assert/strict'
import { verify, example } from '../experiments/pattern-coverage/run.mjs'

test('Each additional rule has a match and a definite same-day negative', () => {
  const study = verify()
  assert.equal(study.newInputs, 81)
  assert.equal(study.pairs, 33)
  assert.deepEqual(study.adjacentControl, { outside: 14, review: 1, miss: 18 })
  assert.deepEqual(study.bySystem, { bazi: [13, 15, 28], ziwei: [62, 13, 75], western: [31, 5, 36] })
  assert.equal(study.noPositive.length, 8)
  assert.deepEqual(study.needsInput, ['return-in-glory', 'water-stars'])
  assert.throws(() => example('water-stars'), RangeError)
})

test('A lost stem pairing and a new root affect two distinct BaZi checks', () => {
  const { sides } = example('transform-fire')
  assert.deepEqual(sides.map((s) => s.result.status), ['match', 'review', 'outside'])
  assert.deepEqual(sides.map((s) => s.fields[0].value), [
    '庚午 辛巳 癸未 戊午', '庚午 辛巳 癸未 己未', '庚午 辛巳 癸未 庚申',
  ])
  assert.deepEqual(sides.map((s) => s.result.checks.map((c) => c.ok)), [
    [true, true, true, true, true],
    [true, false, true, true, true],
    [true, false, true, false, true],
  ])
  assert.match(sides[2].derived.branchEvidence[3], /申.*壬/)
})

test('An empty major star array is evidence and the Life palace can move', () => {
  const { sides: [a, b] } = example('pearl-at-sea')
  const field = (s, pointer) => s.fields.find((f) => f.pointer === pointer).value
  assert.deepEqual(field(a, '/palaces/5/majorStars'), [])
  assert.equal(field(b, '/palaces/4/majorStars')[0].name, '紫微')
  assert.deepEqual(b.result.checks.children.map((c) => c.status), ['miss', 'miss', 'matched', 'matched'])
  for (const side of [a, b]) {
    assert.equal(field(side, '/palaces/1/majorStars/0/name'), '太陽')
    assert.equal(field(side, '/palaces/9/majorStars/0/name'), '太陰')
  }
})

test('Both the major and minor aspect boundaries use unrounded positions', () => {
  for (const [id, label, orb, count] of [
    ['grand-sextile', 'Moon · Pluto 120°', 6, 15], ['pentagram', 'Moon · Venus 144°', 2, 10],
  ]) {
    const { sides: [a, b] } = example(id)
    const groups = [a.result.closest, b.result.instances[0]]
    const [x, y] = groups.map((g) => g.checks.find((c) => c.label === label))
    assert.deepEqual(groups[0].bodies, groups[1].bodies)
    assert.equal(groups[0].checks.length, count)
    assert.deepEqual(groups[0].checks.filter((c) => c.status === 'miss'), [x])
    assert(groups[1].checks.every((c) => c.status === 'matched'))
    assert.equal(x.orb, orb)
    assert.equal(y.orb, orb)
    assert(x.deviation > orb && y.deviation < orb)
    assert(x.deviation - y.deviation < 0.01)
  }
})
