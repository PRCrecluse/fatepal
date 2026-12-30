// SPDX-License-Identifier: MIT
// Offline reproduction of the matched-schedule comparison after npm ci.
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import sun from '@openfate/true-solar-time'
import { end, policies, signature, rows, rowAt, minuteOf, label, find } from './index.mjs'

const url = name => new URL(name, import.meta.url)
const parse = name => JSON.parse(readFileSync(url(name)))
const { scan, cuts } = parse('boundaries.json')
const corpus = parse('release-digests.json')
const stop = minuteOf('2026-11-23T00:00')
const samples = new Set()
let checked = 0, slots = 0
for (const [year, ref] of Object.entries(corpus.years)) {
  const hash = createHash('sha256')
  const start = minuteOf(year + '-01-01T00:00')
  const after = Math.min(stop, minuteOf((Number(year) + 1) + '-01-01T00:00'))
  let n = 0
  for (let t = start + 30; t < after; t += 120) {
    const code = rowAt(t).solar_23
    samples.add(code)
    slots++
    const civil = label(t)
    const [y, month, day, hour] = civil.split(/[-T:]/u).map(Number)
    const solar = sun.calculateTrueSolarTime({
      year: y, month, day, hour, minute: 30, second: 0, timeZoneOffset: 8, dstOffset: 0,
    }, { longitude: 120 }).trueSolarDateTime
    for (const gender of ['female', 'male']) {
      const key = civil + ':00+08:00/' + gender
      hash.update(key + '\t' + signature(code) + '\t' + solar + '\n')
      n++
    }
  }
  assert.equal(n, ref.rows)
  assert.equal(hash.digest('hex'), ref.keys, 'Ordered keys differ for ' + year)
  checked += n
}
assert.equal(checked, 1112328)
const sets = Object.fromEntries(policies.map(k => [k, new Set()]))
const windows = Object.fromEntries(policies.map(k => [k, 0]))
const missing = new Map()
const shared = new Set()
const hash = createHash('sha256')
const bytes = Buffer.alloc(24)
let size = 0, singles = 0, max = 0, minutes = 0, previous
const differences = { solarVsCivil23: 0, solarVsCivil00: 0, solar23VsSolar00: 0,
  year23: 0, month23: 0, day23: 0, hour23: 0 }
const positions = { year23: 216000, month23: 3600, day23: 60, hour23: 1 }
for (const r of rows()) {
  assert.equal(minutes, r.start)
  const span = r.stop - r.start
  if (previous) assert(policies.some(k => previous[k] !== r[k]))
  bytes.writeUInt32LE(r.start, 0)
  bytes.writeUInt32LE(r.stop, 4)
  for (const [i, k] of policies.entries()) {
    bytes.writeUInt32LE(r[k], i * 4 + 8)
    sets[k].add(r[k])
    if (!previous || previous[k] !== r[k]) windows[k]++
  }
  hash.update(bytes)
  if (r.solar_23 !== r.civil_23) differences.solarVsCivil23 += span
  if (r.solar_00 !== r.civil_00) differences.solarVsCivil00 += span
  if (r.solar_23 !== r.solar_00) differences.solar23VsSolar00 += span
  for (const [key, divisor] of Object.entries(positions)) {
    if (Math.floor(r.solar_23 / divisor) % 60 !== Math.floor(r.civil_23 / divisor) % 60) {
      differences[key] += span
    }
  }
  const n = r.solar_23
  if (r.start < stop) {
    shared.add(n)
    if (!samples.has(n)) {
      const item = missing.get(n) ?? { start: r.start, stop: r.start }
      assert.equal(item.stop, r.start, 'This edition expects one window per additional signature')
      item.stop = Math.min(stop, r.stop)
      missing.set(n, item)
    }
  }
  previous = r
  minutes += span
  size++
  max = Math.max(max, span)
  if (span === 1) singles++
}
assert.equal(minutes, end)
assert([...samples].every(k => shared.has(k)))
assert.equal(shared.size, samples.size + missing.size)
const counters = { minutes: 0, singleMinute: 0, startsAtJie: 0, endsAtJie: 0, clippedAtEnd: 0 }
const edges = new Set(cuts.map(a => a[1]))
const csv = ['pillars,start,stop,minutes,edge']
for (const [n, r] of missing) {
  const match = find(signature(n), 'solar_23').filter(w => minuteOf(w.start) < stop)
  assert.equal(match.length, 1)
  assert.equal(label(r.start), match[0].start)
  if (r.stop < stop) assert.equal(label(r.stop), match[0].stop)
  const duration = r.stop - r.start
  counters.minutes += duration
  if (duration === 1) counters.singleMinute++
  const reason = edges.has(r.start) ? 'startsAtJie' : edges.has(r.stop) ? 'endsAtJie' : 'clippedAtEnd'
  if (reason === 'clippedAtEnd') assert.equal(r.stop, stop)
  counters[reason]++
  csv.push([signature(n), label(r.start), label(r.stop), duration, reason].join(','))
}
const comparison = {
  source: corpus.url, start: label(0), stop: label(stop), policy: 'solar_23', minutes: stop,
  days: stop / 1440, years: Object.keys(corpus.years).length, verifiedKeys: checked, sampledMinutes: slots,
  sampledDistinct: samples.size, allMinuteDistinct: shared.size, sampledOnly: 0,
  additional: { signatures: missing.size, ...counters },
}
const summary = {
  version: '1.0.0', start: label(0), stop: label(end), offset: '+08:00', longitudeEast: 120,
  daylightSavingMinutes: 0, second: 0, rows: size, singleMinuteJointRows: singles, maxJointMinutes: max,
  sha256: hash.digest('hex'), scan, policies: Object.fromEntries(policies.map(p =>
    [p, { distinct: sets[p].size, windows: windows[p] }])), differences, comparison,
}
for (const [file, text] of [['summary.json', JSON.stringify(summary, null, 2)], ['additional.csv', csv.join('\n')]]) {
  const value = text + '\n'
  if (process.argv.includes('--check')) {
    if (readFileSync(url(file), 'utf8') !== value) throw new Error('Update required for ' + file)
  } else writeFileSync(url(file), value)
}
console.log(JSON.stringify(summary))
