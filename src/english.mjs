import { chart, appVersion, version, project, source } from './index.mjs'
import { englishNotes, systemNames, scope, noteSources } from './notes.mjs'

// Omit the long Chinese text and rule traces from this compact English view.
// Keep the charts, so evidence(system, chapter) works without another calculation.
export function englishReport(input) {
  const report = chart(input)
  const systems = {}
  for (const [key, row] of Object.entries(report.systems)) {
    systems[key] = { name: systemNames[key], chart: row.chart, chapters: englishNotes(key, row) }
  }
  return {
    appVersion,
    version,
    input: report.input,
    summary: report.summary,
    timingAudit: report.timingAudit,
    systems,
    scope,
    attribution: { project, source, notes: noteSources, license: report.attribution.license },
  }
}
