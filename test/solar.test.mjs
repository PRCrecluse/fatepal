import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { compare } from '../src/index.mjs'
import { locales } from '../web/reference/solar-copy.mjs'
import { drawStudy } from '../web/reference/solar-view.mjs'

const read = (name) => readFileSync('experiments/solar/' + name, 'utf8')
const cases = read('comparisons.jsonl').trim().split('\n').map(JSON.parse)
const { groups } = JSON.parse(read('summary.json'))
const keys = Object.keys(cases[0].civil.left)

test('the solar study covers the six other families without changing published IDs', () => {
  const ids = Array.from({ length: 168 }, (_, i) => i + 1).filter((n) => n < 25 || n > 48)
  assert.deepEqual(
    cases.map((r) => r.id),
    ids.map((n) => 'FPX-' + String(n).padStart(3, '0')),
  )
  assert.equal(groups.length, 6)
  assert.equal(keys.length, 18)
  for (const r of cases) {
    assert.equal(r.a.solar || r.b.solar, false)
    assert.deepEqual(
      Object.keys(r.a).filter((k) => r.a[k] !== r.b[k]),
      [r.variable],
    )
    for (const mode of ['civil', 'solar']) {
      const { left, right, changed } = r[mode]
      assert.deepEqual(
        changed,
        keys.filter((k) => JSON.stringify(left[k]) !== JSON.stringify(right[k])),
      )
    }
    for (const side of ['left', 'right']) {
      assert.equal(r.civil[side].instant, r.solar[side].instant)
      assert.equal(r.civil[side].ascendant, r.solar[side].ascendant)
    }
  }
})

test('all 108 summary cells partition their 24 experiments', () => {
  for (const { topic, fields } of groups) {
    const samples = cases.filter((r) => r.topic === topic)
    assert.equal(samples.length, 24)
    for (const k of keys) {
      const counted = { both: 0, neither: 0, civilOnly: 0, solarOnly: 0 }
      for (const r of samples) {
        const a = r.civil.changed.includes(k)
        const b = r.solar.changed.includes(k)
        assert.equal(r.civilOnly.includes(k), a && !b)
        assert.equal(r.solarOnly.includes(k), b && !a)
        counted[a ? (b ? 'both' : 'civilOnly') : b ? 'solarOnly' : 'neither']++
      }
      assert.deepEqual(fields[k], {
        ...counted,
        civil: counted.civilOnly + counted.both,
        solar: counted.solarOnly + counted.both,
      })
    }
  }
  assert.deepEqual(
    groups.map((g) => [g.fields.hour.civil, g.fields.hour.solar]),
    [
      [0, 0],
      [0, 12],
      [24, 2],
      [0, 0],
      [0, 0],
      [0, 12],
    ],
  )
  const folds = cases.filter((r) => r.topic === 'fold')
  assert.deepEqual(
    folds.filter((r) => r.solarOnly.includes('lifeBranch')),
    folds.filter((r) => r.solarOnly.includes('hour')),
  )
})

test('clock rollback, day and branch boundaries, and longitude agree with the live engine', () => {
  for (const id of ['FPX-002', 'FPX-049', 'FPX-053', 'FPX-057', 'FPX-073', 'FPX-088', 'FPX-145']) {
    const row = cases.find((r) => r.id === id)
    for (const solar of [true, false]) {
      const { left, right, changed } = compare({ ...row.a, solar }, { ...row.b, solar })
      assert.deepEqual({ left, right, changed }, row[solar ? 'solar' : 'civil'])
    }
  }
})

test('localized views include the same field labels, cases and term warnings', () => {
  assert.equal(locales.length, 3)
  for (const t of locales) {
    const { bars, present } = drawStudy({ t, keys, groups, root: './' })
    assert.equal(t.topics.length, 6)
    assert.equal(t.fields.length, keys.length)
    for (const k of keys) assert.equal(bars(k).split('<tr>').length, 7)
    for (const r of cases) {
      const text = present(r)
      assert.equal(text.includes('undefined'), false)
      assert.equal(text.includes(t.term), ['FPX-049', 'FPX-053'].includes(r.id))
      assert(text.includes('#case=' + r.id))
      assert(text.includes(r.solar.left.baziClock.slice(11)))
    }
  }
})
