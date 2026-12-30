// SPDX-License-Identifier: MIT
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { at, find, end, label, minuteOf } from '../experiments/pillar-index/index.mjs'
import { compareClocks, includes, ranges, views } from '../experiments/pillar-index/compare.mjs'
import { overlap } from '../web/datasets/overlap.mjs'

const first = '辛酉 己亥 乙亥 己卯'
const second = '甲辰 丁卯 戊戌 庚申'
const lookup = (key, day = '23') => compareClocks(find, key, day)

test('equal duration can describe two disjoint sets of fourteen minutes', () => {
  const answer = lookup(first)
  assert.deepEqual(answer.totals, { civil: 14, solar: 14, both: 0, either: 28, only: 28 })
  assert.deepEqual(answer.segments, [
    { start: '1921-11-08T06:30', stop: '1921-11-08T06:44', minutes: 14, civil: false, solar: true },
    { start: '1921-11-08T06:46', stop: '1921-11-08T07:00', minutes: 14, civil: true, solar: false },
  ])
  assert.deepEqual(ranges(answer, 'both'), [])
  for (const s of ['06:44', '06:45']) {
    const q = at('1921-11-08T' + s)
    assert.notEqual(q.civil_23, first)
    assert.notEqual(q.solar_23, first)
  }
})

test('a change of clock at a shared endpoint preserves both contributing segments', () => {
  const answer = lookup('甲辰丁卯戊戌庚申')
  assert.equal(answer.pillars, second)
  assert.deepEqual(answer.totals, overlap().totals)
  assert.deepEqual(answer.segments.map(r => r.minutes), [3, 3, 8, 112, 8])
  assert.deepEqual(ranges(answer, 'either'), [
    { start: '2024-04-04T15:00', stop: '2024-04-04T15:06', minutes: 6 },
    { start: '2084-03-20T15:00', stop: '2084-03-20T17:08', minutes: 128 },
  ])
  assert.deepEqual(ranges(answer, 'only').map(r => r.minutes), [6, 8, 8])
  assert.deepEqual(ranges(answer, 'both'), [
    { start: '2084-03-20T15:08', stop: '2084-03-20T17:00', minutes: 112 },
  ])
  assert.deepEqual(answer.segments.map(r => r.minutes), [3, 3, 8, 112, 8])
})

test('a one-minute civil-only hit and a valid but absent signature stay distinguishable', () => {
  const answer = lookup('丙子 辛卯 丙戌 癸巳')
  assert.equal(answer.segments[0].start, '2056-04-04T09:00')
  assert.deepEqual(answer.totals, { civil: 1, solar: 0, both: 0, either: 1, only: 1 })
  const absent = lookup('甲子 甲子 甲子 甲子')
  assert.deepEqual(absent.segments, [])
  assert.deepEqual(absent.totals, { civil: 0, solar: 0, both: 0, either: 0, only: 0 })
  assert.throws(() => lookup('甲丑' + first.slice(2)), /pillars/)
  for (const v of ['', 0, '24', 23, '00:00', 'solar_23']) assert.throws(() => lookup(first, v), /boundary/)
  assert.throws(() => includes({}, 'union'), /view/)
  assert.throws(() => ranges(absent, 'union'), /view/)
})

test('the first and last eligible minutes survive both boundaries, even at the exclusive upper edge', () => {
  for (const start of [0, end - 1]) {
    const now = label(start)
    for (const boundary of ['00', '23']) {
      for (const clock of ['civil', 'solar']) {
        const value = at(now)[clock + '_' + boundary]
        const answer = lookup(value, boundary)
        const window = answer.segments.find(r => r.start <= now && now < r.stop)
        assert(window[clock])
        if (start === 0) assert.equal(window.start, label(0))
        else assert.equal(window.stop, label(end))
      }
    }
  }
})

test('every minute in selected examples reconstructs the expected membership on both clocks', () => {
  for (const key of [first, second, '丁丑 丁未 丁卯 壬寅', at('2024-02-29T23:47').solar_23]) {
    for (const day of ['00', '23']) {
      const answer = lookup(key, day)
      const totals = Object.fromEntries(views.map(k => [k, 0]))
      for (const row of answer.segments) {
        const start = minuteOf(row.start)
        for (let n = start; n < start + row.minutes; n++) {
          const value = at(label(n))
          for (const mode of ['solar', 'civil']) assert.equal(row[mode], value[mode + '_' + day] === key)
          for (const k of views) if (includes(row, k)) totals[k]++
        }
      }
      assert.deepEqual(totals, answer.totals)
      for (const k of ['solar', 'civil']) assert.deepEqual(ranges(answer, k), find(key, k + '_' + day))
      for (const k of views) assert.equal(ranges(answer, k).reduce((sum, r) => sum + r.minutes, 0), totals[k])
    }
  }
})

test('the archived notebook, saved outputs and count identities agree with the replay command', () => {
  const read = path => readFileSync(new URL('../notebooks/pillar-index/' + path, import.meta.url), 'utf8')
  const notebook = read('FatePal-Clock-Overlap.ipynb')
  assert(read('check.py').includes(createHash('sha256').update(notebook).digest('hex')))
  const programs = JSON.parse(notebook).cells.filter(c => c.cell_type === 'code')
  assert.equal(programs.length, 8)
  const table = programs.find(c => c.id === 'aggregate').outputs[0].text.join('')
  for (const row of Object.values(JSON.parse(read('counts.json')))) {
    assert.equal(row.civil_minutes, end)
    assert.equal(row.solar_minutes, end)
    assert.equal(row.same_minutes + row.same_count_different_minutes, row.same_count)
    assert.equal(row.found_by_both, row.same_count + row.different_count_when_found_by_both)
    assert.equal(row.found_by_both + row.solar_only + row.civil_only, row.signatures)
    for (const [k, n] of Object.entries(row)) {
      const line = table.split('\n').find(s => s.startsWith(k + ' '))
      assert(line.trim().split(/\s+/u).includes(n.toLocaleString('en-US')))
    }
  }
})
