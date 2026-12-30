// SPDX-License-Identifier: MIT
// Optional. Only start a reviewed, locally built checkout of the version in the study.
// No user inputs. The 3 x 1,440 queries go over local stdio only.
import assert from 'node:assert/strict'
import { realpathSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'
import { verify, connect } from '../stdio-comparison/stdio.mjs'
import { cases } from './cases.mjs'
import { timeReport, position, track, span, evidenceAt, parts } from './index.mjs'

assert(process.argv.length === 3, 'Pass a reviewed OpenFate MCP checkout as the only argument.')
const root = realpathSync(fileURLToPath(new URL('../../', import.meta.url)))
const other = realpathSync(process.argv[2])
const versions = verify(root, other)
const tool = 'read_bazi_relationship'
const peer = await connect(other, true)
const records = []
const controls = { dayBoundaryMode: 'ZI_HOUR_23', enableTrueSolarTime: false,
  longitude: 120, timezone: 8, dstOffset: 0, gender: 'female' }
try {
  for (const id of ['civil', 'leap', 'civil-summer']) {
    const { input } = cases.find((r) => r.id === id)
    const [year, month, day] = input.date.split('-').map(Number)
    const request = { year, month, day, ...controls }
    const { chart, reading } = await peer.call(tool, request)
    const withoutHour = parts.map((p) => chart.pillars[p]?.ganZhi ?? null)
    assert.equal(reading.status, 'unknown-hour')
    assert.equal(withoutHour[3], null)
    const table = timeReport({ language: 'en', input, topic: 'connection' })
    assert.equal(table.slots.length, 1440)
    const hash = createHash('sha256')
    let citations = 0
    const different = { year: 0, month: 0, day: 0 }
    for (const [i, slot] of table.slots.entries()) {
      const hour = Math.floor(i / 60), minute = i % 60
      const local = await peer.call(tool, { ...request, hour, minute })
      const pillars = parts.map((p) => local.chart.pillars[p].ganZhi)
      assert.equal(slot.pillars, pillars.join(' '))
      assert.equal(position(table, i).state.relation, local.reading.ruleId)
      const refs = [...local.reading.evidence, ...local.reading.otherRelations]
      assert.deepEqual(evidenceAt(table, i, 'bazi'), refs.map(({ ref, value }) => ({ pointer: ref, value })))
      citations += refs.length
      parts.slice(0, 3).forEach((key, j) => {
        if (withoutHour[j] !== pillars[j]) different[key]++
      })
      hash.update(JSON.stringify([slot.local, pillars, local.reading.ruleId, refs]) + '\n')
    }
    const intervals = Object.fromEntries([...parts.slice(0, 3), 'finding'].map((name) =>
      [name, track(table, name).map((run) => [span(table, run), run.value])]))
    records.push({ id, date: input.date, omitted: { status: reading.status, rule: reading.ruleId,
      pillars: withoutHour }, exact: { agreement: table.slots.length, citations, different,
      sha256: hash.digest('hex') }, intervals })
  }
} finally { await peer.close() }
console.log(JSON.stringify({ versions, tool, controls, records }, null, 2))
