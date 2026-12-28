import test from 'node:test'
import assert from 'node:assert/strict'
import { chart, compare, evidence } from '../src/index.mjs'
import { cases } from '../src/cases.mjs'
import { englishNotes } from '../src/notes.mjs'
import { comparisonDetails } from '../src/comparison-details.mjs'
import { relationshipReading } from '../src/relationship.mjs'
import { readingComparison } from '../src/reading-comparison.mjs'

const a = Object.freeze({
  date: '2000-02-29', time: '03:02', gender: 'female', offset: 8,
  longitude: 121.52, latitude: 31.18, solar: false, midnight: true,
})
const b = Object.freeze({ ...a, solar: true })
const eq = assert.deepEqual
const chapter = (r, system, id) => r.chapters.find((c) => c.system === system && c.id === id)
const view = (report, side, system, entry) =>
  entry.pointers.map((pointer) => ({ pointer, value: report.fields[system][pointer][side] }))

test('both languages reconstruct the full source on a synthetic, nonfixture pair', () => {
  const r = readingComparison(a, b)
  eq(r.profile, 'fatepal-reading-comparison/1')
  const original = compare(a, b)
  for (const k of Object.keys(original)) eq(r[k], original[k])
  eq(r.chapters.length, 39)
  for (const [side, input] of [['left', a], ['right', b]]) {
    const { systems, timingAudit } = chart(input)
    eq(r.timing[side], timingAudit)
    for (const [key, row] of Object.entries(systems)) {
      for (const [lang, list] of [['zh', row.chapters], ['en', englishNotes(key, row)]]) {
        for (const [i, src] of list.entries()) {
          const c = chapter(r, key, src.id)
          const item = c[lang][side]
          eq(c.number, i + 1)
          eq(item.title, src.title)
          eq(item.parts, src.parts?.map(({ name, text }) => ({ name, text })) ??
            [{ name: '', text: src.text }])
          eq(view(r, side, key, item), evidence(row, src))
          if (item.byPart) {
            eq(item.byPart.map((refs) => refs.map((j) => item.pointers[j])), src.parts.map((p) => p.ref))
          }
        }
      }
    }
  }
  eq(JSON.parse(JSON.stringify(r)), r)
  assert(!('input' in r) && !('systems' in r))
  assert(!JSON.stringify(r).includes('"longitude":121.52,'))
  assert(!JSON.stringify(r).includes('"latitude":31.18'))
  assert(!JSON.stringify(r).includes('"gender":"female"'))
})

test('unchanged English reading with modified values and different citation paths', () => {
  const r = readingComparison(a, b)
  const love = chapter(r, 'bazi', 'love').en
  eq(love.kind, 'evidence-only')
  eq(love.changed, { reading: false, evidence: true, paths: true, values: true })
  eq(love.left.parts, love.right.parts)
  eq(love.modified, ['/pillars/hour/stemTenGod'])
  eq(love.removed, ['/interactions/0'])
  eq(love.added, ['/interactions/1'])
  eq(r.fields.bazi[love.modified[0]], { left: '正官', right: '偏财' })
  eq(r.fields.bazi['/interactions/0'].left.id, 'HARM:month:寅|day:巳')
  eq(r.fields.bazi['/interactions/1'].right.id, 'HARM:month:寅|day:巳')
  eq(r.fields.bazi['/interactions/1/id'].left, 'HARM:day:巳|hour:寅')
  eq(r.relationship.left.ruleId, 'day-hour-harm')
  eq(r.relationship.right.ruleId, 'day-hour-no-link')
  for (const [side, input] of [['left', a], ['right', b]]) {
    const source = relationshipReading(input)
    const result = r.relationship[side]
    eq(r.attribution.relationship, source.credit)
    eq(result.selected, source.selected)
    eq(result.other, source.other)
    eq(result.selectedOutsideCompactEvidence, source.compactEnglish.selectedOutsideCompactEvidence)
    eq(view(r, side, 'bazi', result), [...source.rule.evidence, ...source.rule.otherRelations]
      .map(({ ref, value }) => ({ pointer: ref, value })))
  }
  eq(r.counts.zh.evidenceOnly, 1)
  eq(r.counts.en.evidenceOnly, 4)
})

test('a fully reversed comparison swaps sides, counts and multiset additions correctly', () => {
  const x = readingComparison(a, b)
  const y = readingComparison(b, a)
  eq(x.left, y.right)
  eq(x.right, y.left)
  eq(x.counts, y.counts)
  for (const [i, item] of x.chapters.entries()) {
    for (const lang of ['zh', 'en']) {
      const p = item[lang], q = y.chapters[i][lang]
      eq(p.left, q.right)
      eq(p.right, q.left)
      eq(p.kind, q.kind)
      eq(p.added, q.removed)
      eq(p.removed, q.added)
      eq(new Set(p.modified), new Set(q.modified))
    }
  }
})

test('repeated and reordered paths are preserved even when no paths enter or leave', () => {
  const read = (i) => readingComparison(cases[i].a, cases[i].b)
  const duplicate = chapter(read(0), 'ziwei', 'life-body').zh.left.pointers
  eq(duplicate.filter((p) => p === '/palaces/0/branch').length, 2)
  const reorder = chapter(read(15), 'bazi', 'love').zh
  assert(reorder.changed.paths && reorder.changed.evidence)
  eq(reorder.added, [])
  eq(reorder.removed, [])
  eq([...reorder.left.pointers].sort(), [...reorder.right.pointers].sort())
  assert.notDeepEqual(reorder.left.pointers, reorder.right.pointers)
})

test('term differences and unavailable cycle onset stay separate from natal values', () => {
  const { a, b } = cases[48]
  const r = readingComparison(a, b)
  eq(r.changedInputs, ['offset'])
  for (const side of ['left', 'right']) {
    eq(r.timing[side].chartTerms.month, '戊戌')
    eq(r.timing[side].atInstant.month, '己亥')
    eq(r.boundaries[side].termDifferences, ['month'])
    eq(r.cycle[side].status, 'UNAVAILABLE')
    eq(r.cycle[side].startDate, null)
    eq(r.cycle[side].firstCycle, null)
    eq(r.cycle[side].direction, null)
  }
})

test('an unchanged summary can conceal differences in cycle timing and palace ages', () => {
  const x = { ...a, date: '2026-10-01', time: '08:20', latitude: 31.22, longitude: 120.12 }
  const y = { ...x, gender: 'male' }
  const r = readingComparison(x, y)
  const details = comparisonDetails(x, y)
  eq(r.changedInputs, ['gender'])
  eq(r.changed, [])
  assert(r.cycle.changed.includes('direction') && r.cycle.changed.includes('firstCycle'))
  for (const side of ['left', 'right']) {
    const { pointers, ...rest } = r.cycle[side]
    eq({ ...rest, fields: view(r, side, 'bazi', { pointers }) }, details[side].bazi.daYun)
  }
  const note = chapter(r, 'ziwei', 'life-body')
  assert(note.zh.changed.reading)
  eq(note.en.kind, 'evidence-only')
})

test('solar date shift, 23:00 placement and a one-second difference are separate flags', () => {
  const x = { ...a, date: '2024-07-01', time: '02:05', offset: 2, latitude: 48.39, longitude: -4.49 }
  const y = { ...x, solar: true }
  const r = readingComparison(x, y)
  eq(r.left.instant, r.right.instant)
  eq(r.right.baziClock, '2024-06-30T23:43:08')
  eq(r.right.ziweiClock, '2024-06-30T23:43:09')
  assert(r.boundaries.right.baziClockDateChanged && r.boundaries.right.ziweiClockDateChanged)
  eq(r.timing.right.clockDeltaSeconds, 1)
  eq(r.boundaries.right.placementDateChanged, false)
  const later = readingComparison(y, { ...y, midnight: false })
  eq(later.changedInputs, ['midnight'])
  eq(later.left.baziClock, later.right.baziClock)
  eq(later.right.ziweiDate, '2024-07-01')
  eq(later.boundaries.right.placementDateChanged, true)
})

test('non-integer offsets, multiple controls, implicit defaults and identical inputs', () => {
  const x = { ...a, date: '2026-08-19', time: '23:12', offset: 5.75, longitude: 85.324, latitude: 27.7172 }
  const y = { ...x, time: '23:42', gender: 'male', longitude: 85.3, solar: true }
  const r = readingComparison(x, y)
  eq(r.changedInputs, ['time', 'gender', 'longitude', 'solar'])
  eq(r.left.instant, '2026-08-19T17:27:00.000Z')
  const { solar, midnight, ...minimal } = y
  const same = readingComparison(minimal, y)
  eq(same.changedInputs, [])
  eq(same.changed, [])
  eq(same.counts.zh.unchanged, 39)
  eq(same.counts.en.unchanged, 39)
  for (const k of ['timing', 'boundaries', 'cycle', 'relationship']) eq(same[k].changed, [])
  eq(readingComparison(minimal, minimal), same)
})

test('the comparison never guesses an absent hour or accepts identifying metadata', () => {
  const missing = { date: a.date, gender: a.gender }
  for (const bad of [missing, null, { ...a, time: null }, { ...a, time: '24:00' },
    { ...a, name: 'PRIVATE-MARKER' }, { ...a, offset: 14.5 }, { ...a, latitude: 90 },
    { ...a, date: '2023-02-29' }, { ...a, timeZone: 'Asia/Tokyo' }]) {
    for (const args of [[a, bad], [bad, a]]) {
      assert.throws(() => readingComparison(...args), (e) => !String(e).includes('PRIVATE-MARKER'))
    }
  }
})
