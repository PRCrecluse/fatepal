// Synthetic public inputs only. Preserve both sets of derived values.
import { springCase, reportWithTerms } from '../src/report-terms.mjs'
import { chart } from '../src/index.mjs'

const { a, b, zone, id } = springCase
const left = { ...a, timeZone: zone }, right = { ...b, timeZone: zone }
const report = reportWithTerms({ topic: 'work', language: 'en', left, right })
const samples = report.termReview.rows.map((row, i) => {
  const { summary, timingAudit } = chart(i ? b : a)
  return {
    input: i ? right : left,
    instant: summary.instant,
    pillars: summary.pillars,
    termCheck: row,
    onset: timingAudit.onset,
  }
})
process.stdout.write(JSON.stringify({ id, samples }, null, 2) + '\n')
