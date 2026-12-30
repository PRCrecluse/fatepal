// SPDX-License-Identifier: MIT
// Independently merge adjacent rows under one policy. Compare with the inverse
// lookup for EVERY observed four-pair signature and count the matching minutes.
import { policies, rows, find, end, label, signature, numberOf } from './index.mjs'
import assert from 'node:assert/strict'

const stats = {}
for (const key of policies) {
  const windows = new Map()
  for (const r of rows()) {
    if (!windows.has(r[key])) windows.set(r[key], [])
    const list = windows.get(r[key])
    if (list.at(-1) === r.start) list[list.length - 1] = r.stop
    else list.push(r.start, r.stop)
  }
  let minutes = 0, count = 0, peak = 0
  for (const [n, list] of windows) {
    const s = signature(n)
    assert.equal(numberOf(s), n)
    const inverse = find(s, key)
    assert.equal(inverse.length * 2, list.length, key + ' ' + s)
    peak = Math.max(peak, inverse.length)
    for (const [i, match] of inverse.entries()) {
      const a = list[i * 2], b = list[i * 2 + 1]
      assert.equal(match.start, label(a))
      assert.equal(match.stop, label(b))
      assert.equal(match.minutes, b - a)
      count++
      minutes += match.minutes
    }
  }
  assert.equal(minutes, end)
  stats[key] = { distinct: windows.size, windows: count, maxWindowsPerSignature: peak, minutes }
  console.error(key, windows.size, count, peak)
}
console.log(JSON.stringify(stats, null, 2))
