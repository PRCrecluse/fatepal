// Small projection for the accompanying synthetic pair. The library returns all 39 chapters.
import { readingComparison } from '../src/reading-comparison.mjs'

export function exampleSummary({ a, b }) {
  const report = readingComparison(a, b)
  const chapter = report.chapters.find((c) => c.system === 'bazi' && c.id === 'love')
  const text = chapter.en
  const pointer = '/pillars/hour/stemTenGod'
  function side(key) {
    const note = text[key]
    const field = note.pointers.find((p) => p.startsWith('/interactions/'))
    const rule = report.relationship[key]
    return {
      baziClock: report[key].baziClock,
      ziweiClock: report[key].ziweiClock,
      hour: report[key].hour,
      citedInteraction: field ? { pointer: field, id: report.fields.bazi[field][key].id } : null,
      relationshipRule: rule.ruleId,
      selected: rule.selected.map(({ pointer, id, roles }) => ({ pointer, id, roles })),
    }
  }
  return {
    profile: report.profile,
    changedInputs: report.changedInputs,
    chapter: { system: chapter.system, id: chapter.id, language: 'en', kind: text.kind },
    changed: text.changed,
    field: { pointer, ...report.fields.bazi[pointer] },
    left: side('left'),
    right: side('right'),
  }
}
