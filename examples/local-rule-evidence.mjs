// Compact projection for the accompanying synthetic example. No logging or storage.
import { createLocalRuleReader } from '../src/local-rule-evidence.mjs'

export function localRuleExample(input) {
  const reader = createLocalRuleReader(input)
  try {
    const choices = [
      ['bazi', 'food'],
      ['ziwei', 'lu-horse'],
      ['western', 'grand-trine'],
      ['ziwei', 'water-stars'],
    ]
    const selected = choices.map(([system, id]) => {
      const { result, evidence } = reader.read(system, id)
      const { root, basis, failedChecks, pendingChecks, fields } = evidence
      const item = { system, id, status: result.status, document: root.document, basis, fields }
      if (failedChecks.length) item.failedChecks = failedChecks
      if (pendingChecks.length) item.pendingChecks = pendingChecks
      if (result.closest) {
        item.candidate = result.closest.bodies
        item.degreesFromTarget = result.closest.checks.map((edge) => edge.deviation)
      }
      return item
    })
    return { available: reader.list().length, selected }
  } finally {
    reader.close()
  }
}
