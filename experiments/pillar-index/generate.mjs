// npm ci --ignore-scripts, then run this file. No network is used in the scan.
// Minute labels use Date.UTC as integer calendar arithmetic. The offset is +08:00.
import { writeFileSync, readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import lunar from 'lunar-javascript'
import sun from '@openfate/true-solar-time'

const epoch = Date.UTC(1900, 0, 1)
const days = (Date.UTC(2100, 0, 1) - epoch) / 86400000
const cuts = []
const shiftRuns = []
const zone = { longitude: 120 }
for (let year = 1900; year < 2100; year++) {
  for (let month = 1; month <= 12; month++) {
    const first = lunar.Solar.fromYmdHms(year, month, 1, 0, 0, 0)
    const term = first.getLunar().getNextJie().getSolar().toYmdHms()
    const sec = (Date.parse(term.replace(' ', 'T') + 'Z') - epoch) / 1000
    assert.equal(Number(term.slice(0, 4)), year)
    assert.equal(Number(term.slice(5, 7)), month)
    assert(Number.isSafeInteger(sec))
    cuts.push([sec])
  }
}

let prev = -Infinity, event = 0, jie = 0, falls = 0, rises = 0
let minDelta = Infinity, maxDelta = -Infinity, low = Infinity, high = -Infinity
const stats = [0, 0, 0]
function boundary(e) {
  const within = e % 13
  return Math.floor(e / 13) * 1440 + (within ? within * 120 - 60 : 0)
}
let next = 0
for (let d = 0; d < days; d++) {
  const label = new Date(epoch + d * 86400000)
  const year = label.getUTCFullYear(), month = label.getUTCMonth() + 1, day = label.getUTCDate()
  const current = label.toISOString().slice(0, 10)
  const earlier = new Date(epoch + (d - 1) * 86400000).toISOString().slice(0, 10)
  const later = new Date(epoch + (d + 1) * 86400000).toISOString().slice(0, 10)
  for (let m = 0; m < 1440; m++) {
    const input = {
      year, month, day, hour: Math.floor(m / 60), minute: m % 60,
      second: 0, timeZoneOffset: 8, dstOffset: 0
    }
    const text = sun.calculateTrueSolarTime(input, zone).trueSolarDateTime
    const date = text.slice(0, 10)
    let wallDay = d
    if (date !== current) {
      if (date === earlier) { wallDay--; falls++ }
      else if (date === later) { wallDay++; rises++ }
      else throw new Error('Unexpected solar date ' + text)
    }
    const solar = wallDay * 86400 + Number(text.slice(11, 13)) * 3600 +
      Number(text.slice(14, 16)) * 60 + Number(text.slice(17, 19))
    const civil = d * 1440 + m
    const delta = solar - civil * 60
    minDelta = Math.min(minDelta, delta)
    maxDelta = Math.max(maxDelta, delta)
    if (civil === 0) assert(solar >= -3600 && solar < 0)
    else {
      const step = solar - prev
      if (!Number.isSafeInteger(step) || step < 59 || step > 61) throw new Error(text + ' step ' + step)
      stats[step - 59]++
    }
    if (solar >= next * 60) {
      const shift = civil - next
      low = Math.min(low, shift)
      high = Math.max(high, shift)
      const tail = shiftRuns.at(-1)
      if (tail && tail[1] === shift) tail[0]++
      else shiftRuns.push([1, shift])
      next = boundary(++event)
      assert(solar < next * 60)
    }
    if (jie < cuts.length && solar >= cuts[jie][0]) cuts[jie++].push(civil)
    prev = solar
  }
  if (d % 7305 === 0) console.error(current, event, jie)
}
assert.equal(event, days * 13)
assert.equal(jie, 2400)
assert.equal(stats.reduce((a, b) => a + b), days * 1440 - 1)
const scan = { days, samples: days * 1440, earlierDate: falls, laterDate: rises,
  minDelta, maxDelta, step59: stats[0], step60: stats[1], step61: stats[2],
  boundaries: event, shiftMin: low, shiftMax: high, runs: shiftRuns.length, terms: jie }
const data = JSON.stringify({ scan, shiftRuns, cuts }) + '\n'
const target = new URL('./boundaries.json', import.meta.url)
if (process.argv.includes('--check')) assert.equal(data, readFileSync(target, 'utf8'))
else writeFileSync(target, data)
console.log(JSON.stringify(scan))
