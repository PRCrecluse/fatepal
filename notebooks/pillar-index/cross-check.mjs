// SPDX-License-Identifier: MIT
// Called by check.py --compare, with one tab-separated key and byte string per line.
// Each 9-byte record is an unsigned start, exclusive stop and membership bitmask.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createInterface } from 'node:readline'
import { compareClocks, ranges } from '../../experiments/pillar-index/compare.mjs'
import { find, label, end } from '../../experiments/pillar-index/index.mjs'

const boundary = process.argv[2]
assert(['23', '00'].includes(boundary))
const counts = JSON.parse(readFileSync(new URL('counts.json', import.meta.url), 'utf8'))[boundary]
let queries = 0, spans = 0, shared = 0, clock = 0, sun = 0, previous = ''
for await (const line of createInterface({ input: process.stdin, crlfDelay: Infinity })) {
  const [key, hex] = line.split('\t')
  assert(key > previous && /^(?:[0-9a-f]{18})+$/.test(hex))
  previous = key
  const data = Buffer.from(hex, 'hex')
  const expected = []
  let civil = 0, solar = 0, both = 0
  for (let i = 0; i < data.length; i += 9) {
    const a = data.readUInt32BE(i), b = data.readUInt32BE(i + 4), flag = data[i + 8]
    assert(a < b && b <= end && flag >= 1 && flag <= 3)
    if (flag & 1) civil += b - a
    if (flag & 2) solar += b - a
    if (flag === 3) both += b - a
    expected.push({
      start: label(a), stop: label(b), minutes: b - a,
      civil: Boolean(flag & 1), solar: Boolean(flag & 2),
    })
  }
  const actual = compareClocks(find, key, boundary)
  assert.equal(actual.pillars, key)
  assert.deepEqual(actual.segments, expected, key)
  assert.deepEqual(actual.totals, {
    civil, solar, both, either: civil + solar - both, only: civil + solar - 2 * both,
  }, key)
  for (const mode of ['civil', 'solar']) {
    assert.deepEqual(ranges(actual, mode), find(key, mode + '_' + boundary))
  }
  queries++
  spans += expected.length
  shared += both
  clock += civil
  sun += solar
}
assert.equal(queries, counts.signatures)
assert.equal(shared, counts.minutes_with_same_pillars)
assert.equal(clock, end)
assert.equal(sun, end)
console.log('PASS · ' + boundary + ':00 · ' + queries + ' queries · ' + spans + ' labeled segments')
