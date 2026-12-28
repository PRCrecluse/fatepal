// Every new scan receives a fresh worker. Nothing is persisted between scans.
import { scan, inputAt } from '../../experiments/window/scan.mjs'
import { chart, evidence } from '../../src/index.mjs'
import { englishNotes } from '../../src/notes.mjs'
import { createZiweiRuleReader } from '../../src/ziwei-evidence.mjs'
import { comparisonDetails } from '../../src/comparison-details.mjs'
import { ruleTitle } from '../reader-en.mjs'

let result, start, current, compare
function read(index) {
  const input = inputAt(result.input, result.rows[index])
  const report = chart(input)
  return { input, index, report, inspect: createZiweiRuleReader(report) }
}
function chapter(record, system, id, lang) {
  const data = record.report.systems[system]
  const rows = lang === 'en' ? englishNotes(system, data) : data.chapters
  const row = rows.find((x) => x.id === id)
  return {
    index: record.index,
    title: row.title,
    parts: row.parts?.map(({ name, text }) => ({ name, text })) || [{ name: '', text: row.text }],
    evidence: evidence(data, row),
  }
}
function detail({ seq, lang, index, system, chapterId, ruleId }) {
  if (!Number.isInteger(index) || !result.rows[index]) throw Error('Unknown observation')
  if (current?.index !== index) {
    current = index === 0 ? start : read(index)
    compare = comparisonDetails(start.input, current.input)
  }
  const left = chapter(start, system, chapterId, lang)
  const right = index === 0 ? left : chapter(current, system, chapterId, lang)
  return {
    type: 'detail',
    seq,
    index,
    left,
    right,
    comparison: compare,
    inspection: current.inspect(ruleId),
  }
}
self.onmessage = ({ data }) => {
  try {
    if (data.type === 'run') {
      current = start = compare = result = null
      result = scan(data.input, (phase, n, total) =>
        self.postMessage({ type: 'progress', phase, n, total }),
      )
      const names = []
      if (result.rows.length) {
        start = read(0)
        for (const rule of start.report.systems.ziwei.patterns)
          names.push({ id: rule.id, name: rule.name, en: ruleTitle(rule) || rule.id })
      }
      self.postMessage({ type: 'done', result, names })
    } else if (data.type === 'inspect') self.postMessage(detail(data))
  } catch (e) {
    self.postMessage({ type: 'error', seq: data.seq, code: e.code || 'error' })
  }
}
