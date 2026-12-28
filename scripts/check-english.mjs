// Check all 336 inputs. No network calls. CI tests use a smaller selection.
import assert from 'node:assert/strict'
import { cases } from '../src/cases.mjs'
import { chart, evidence } from '../src/index.mjs'
import { englishNotes } from '../src/notes.mjs'
import { ruleTitle } from '../web/reader-en.mjs'
const stats = { inputs: 0, chapters: 0, fields: 0, ruleLabels: 0, questions: 0 }
for (const pair of cases)
  for (const side of ['a', 'b']) {
    const report = chart(pair[side])
    stats.inputs++
    for (const [key, system] of Object.entries(report.systems)) {
      const notes = englishNotes(key, system)
      assert.deepEqual(
        notes.map((x) => x.id),
        system.chapters.map((x) => x.id),
      )
      for (const rule of system.patterns) {
        assert(ruleTitle(rule)?.length, rule.id)
        stats.ruleLabels++
      }
      for (const note of notes) {
        stats.chapters++
        assert.equal(note.parts.length, 3)
        for (const p of note.parts) {
          assert.ok(p.text.length > 20)
          assert.doesNotMatch(p.text, /undefined|NaN|object Object|Infinity|null|[{}]/)
        }
        assert.match(note.parts[2].text, /\?/)
        stats.questions++
        const fields = evidence(system, note)
        assert.equal(new Set(fields.map((x) => x.pointer)).size, fields.length)
        assert(fields.length > 0 && fields.every((x) => x.value != null))
        stats.fields += fields.length
      }
    }
  }
assert.equal(stats.inputs, 336)
assert.equal(stats.chapters, stats.inputs * 39)
assert.equal(stats.ruleLabels, stats.inputs * 147)
console.log(JSON.stringify(stats))
