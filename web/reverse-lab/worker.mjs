// A fresh, disposable worker per search. Never transfer a raw exception to the page.
import { reversePillars, ReverseError } from '../../experiments/pillar-reverse/index.mjs'

self.onmessage = ({ data }) => {
  try {
    const { query, coverage, status, matches, probe, anomalies, tzdb } = reversePillars(data)
    self.postMessage({ report: { query, coverage, status, matches, probe, anomalies, tzdb } })
  } catch (err) {
    self.postMessage({ code: err instanceof ReverseError ? err.code : 'CALCULATION' })
  }
}
