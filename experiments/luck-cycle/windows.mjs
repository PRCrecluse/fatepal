// MIT. Replay the archived five onset columns and both sides of each onset.
// This comparison shares FatePal's minute enumerator, engine and time-zone resolver.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { inputAt, timeline } from '../window/scan.mjs'
import { examples } from '../window/examples.mjs'
import { createLuckCycleReader } from '../../src/luck-cycle.mjs'

const eq = assert.deepStrictEqual
const [header, ...records] = readFileSync(new URL('../window/observations.csv', import.meta.url), 'utf8')
  .trim().split(/\r?\n/)
eq(header.split(',').slice(-5), ['onsetStatus', 'onsetReason', 'cycleStart', 'cycleDirection', 'firstCycle'])
const quote = (x) => '"' + x + '"'
const stats = { windows: examples.length, observations: 0, calculated: 0, unavailable: 0,
  gapLabels: 0, foldLabels: 0, zeroIntervalAfterRounding: 0, interiorJie: 0, boundaryChecks: 0 }
const point = (s) => ({ date: s.slice(0, 10), time: s.slice(11) })
for (const { id, input } of examples) {
  const t = timeline(input)
  eq(t.unsupported.length, 0)
  for (const block of [...t.gaps, ...t.overlaps]) {
    const gap = block.reason === 'gap'
    for (let m = 0; m < block.minutes; m++) {
      const local = new Date(Date.parse(block.first + ':00Z') + m * 60000).toISOString().slice(0, 16)
      const v = inputAt(input, { local, chartOffset: null })
      delete v.offset
      const r = createLuckCycleReader({ ...v, timeZone: input.zone }).read({ date: v.date })
      eq(r.reason, gap ? 'NONEXISTENT_CIVIL_TIME' : 'AMBIGUOUS_CIVIL_TIME')
      eq(r.daYun, null)
      stats[gap ? 'gapLabels' : 'foldLabels']++
    }
  }
  for (const [row, slot] of t.schedule.entries()) {
    const v = inputAt(input, slot)
    const reader = createLuckCycleReader({ ...v, timeZone: input.zone })
    const r = reader.read({ date: v.date, time: v.time })
    const csv = records[stats.observations++]
    const prefix = [id, row, slot.local, slot.offset, slot.utc, slot.occurrence, slot.candidates,
      ...r.pillars.split(' ')]
    assert(csv.startsWith(prefix.map(quote).join(',') + ','))
    eq(r.clock.instant.replace('.000Z', 'Z'), slot.utc)
    eq(r.zoneCheck.occurrence, slot.occurrence)
    if (r.clock.birthMinute.status === 'CONTAINS_JIE') stats.interiorJie++
    const d = r.daYun
    const tail = [r.status, r.reason ?? '', d?.startDate ?? '',
      d ? d.isForward ? 'forward' : 'reverse' : '', d?.cycles[0].ganZhi ?? '']
    assert(csv.endsWith(',' + tail.map(quote).join(',')))
    if (!d) {
      eq(r.segments, [])
      reader.close()
      stats.unavailable++
      continue
    }
    stats.calculated++
    const instant = Date.parse(d.startDate.replace(' ', 'T') + 'Z')
    const previous = new Date(instant - 1000).toISOString().slice(0, 19)
    const same = slot.local + ':00' === d.startDate.replace(' ', 'T')
    if (same) stats.zeroIntervalAfterRounding++
    eq(reader.read(point(previous)).segments[0].phase, same ? 'BEFORE_BIRTH' : 'BEFORE_ONSET')
    eq(reader.read(point(d.startDate)).segments[0].cycleIndex, 1)
    reader.close()
    stats.boundaryChecks += 2
  }
}
eq(stats.observations, records.length)
eq([stats.observations, stats.gapLabels, stats.foldLabels], [1841, 1551, 72])
eq(stats.calculated + stats.unavailable, stats.observations)
console.log(JSON.stringify(stats, null, 2))
