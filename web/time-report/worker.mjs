// Each request has its own worker. No history or storage.
import { timeReport, reportAt } from '../../experiments/time-report/index.mjs'
let report
self.onmessage = ({ data }) => {
  const { id, type } = data
  try {
    if (type === 'start') {
      report = timeReport(data.request, (phase, done, total) =>
        self.postMessage({ type: 'progress', phase, done, total }))
      const initial = report.slots.length ? reportAt(report, report.focus?.left ?? 0) : null
      self.postMessage({ type: 'result', report, initial })
    } else if (type === 'detail') {
      if (!report && data.initial) report = data.initial
      self.postMessage({ type, id, detail: reportAt(report, data.i) })
    }
  } catch (e) {
    self.postMessage({ type: 'error', id, code: e?.code || 'CALCULATION' })
  }
}
