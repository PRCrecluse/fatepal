// SPDX-License-Identifier: MIT
// Rebuild the 225 decisions on the public Birth Time Windows fixtures.
// Language editions are checked separately and combined into one row per question.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { examples } from '../window/examples.mjs'
import { timeReport, evidenceAt, valueAt, lines } from './index.mjs'

const matrix = [], topics = ['work','connection','rhythm']
const langs = ['en', 'zh-CN', 'zh-TW']
const counts = { stable: 0, sources: 0, conditional: 0 }
const columns = ['case','topic','line','systems','instants','texts_en','texts_zh_CN','texts_zh_TW',
  'bases','status','first_other_text','first_other_basis']
const locations = []
const known = JSON.parse(readFileSync(new URL('../window/summary.json', import.meta.url), 'utf8'))
const observations = []
for (const { id, input } of examples) {
  const saved = known.examples.find((v) => v.id === id)
  assert.deepEqual(input, saved.input)
  for (const topic of topics) {
    const all = langs.map((language) => timeReport({ topic, language, input }))
    const [r] = all
    assert.equal(r.slots.length, saved.observations)
    assert.equal(r.status, r.slots.length ? 'compared' : 'gap')
    for (const v of all.slice(1)) assert.deepEqual(v.slots, r.slots)
    if (topic === 'work') {
      locations.push({ id, instants: r.slots.length, status: r.status })
      for (const [row, s] of r.slots.entries())
        observations.push([id, row, s.local, s.offset, s.utc, s.occurrence, s.candidates,
          ...s.pillars.split(' '), s.placement, s.baziClock, s.ziweiClock, s.mcLongitude])
    }
    if (r.status === 'gap') continue
    for (const [k, line] of lines.entries()) {
      const p = r.prompts[k]
      const texts = all.map((v) => v.prompts[k].distinct)
      for (const v of all) {
        const row = v.prompts[k]
        assert.equal(row.status,p.status)
        assert.equal(row.bases,p.bases)
        assert.equal(row.id,line)
      }
      const basis = (v, i) => JSON.stringify(p.systems.map((s) => evidenceAt(v, i, s)))
      const firstDifferent = (v, get) => {
        const first = get(v, 0)
        const index = v.slots.findIndex((_, i) => first !== get(v, i))
        return index < 0 ? null : index
      }
      const text = (v, i) => valueAt(v, i, line)
      const witness = [firstDifferent(r,text), firstDifferent(r,basis)]
      for (const v of all.slice(1)) assert.deepEqual([firstDifferent(v,text),firstDifferent(v,basis)],witness)
      assert.equal(witness[0] === null, p.distinct === 1)
      assert.equal(witness[1] === null, p.bases === 1)
      counts[p.status]++
      matrix.push([id,topic,line,p.systems.join('+'),r.slots.length,...texts,p.bases,p.status,...witness])
    }
  }
}
assert.equal(locations.length,17)
assert.equal(observations.length,1841)
assert.deepEqual(locations.filter((v) => v.status === 'gap').map((v) => v.id),['FPW-006','FPW-012'])
assert.equal(matrix.length,225)
assert.deepEqual(counts, { stable:84, sources:26, conditional:115 })
const csv = [columns,...matrix].map((row) => row.join(',') + '\n').join('')
if (process.argv[2] === '--observations') {
  assert.equal(readFileSync(new URL('decisions.csv',import.meta.url),'utf8'),csv)
  for (const row of observations) console.log(JSON.stringify(row))
} else if (process.argv[2] === '--check') {
  assert.equal(readFileSync(new URL('decisions.csv',import.meta.url),'utf8'),csv)
  console.log(JSON.stringify({ cases: locations, observations: observations.length, decisions: counts }))
} else {
  assert.equal(process.argv.length,2)
  process.stdout.write(csv)
}
