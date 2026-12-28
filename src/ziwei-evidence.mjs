// Optional local resolver for chart(input). Pointers in pattern checks belong to the natal
// chart. The smaller reading chart and chapter evidence keep their existing shapes.
import { offsetText } from './engines.mjs'
import { natal } from '../vendor/openfate/ziwei-engine/src/chart.cjs'
import { readingFacts } from '../vendor/openfate/ziwei-engine/src/reading-facts.cjs'
import { explainZiweiPattern } from '../vendor/openfate/ziwei-engine/src/patterns.cjs'

function same(a, b) {
  if (a === b) return true
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false
  const keys = Object.keys(a)
  return (
    Array.isArray(a) === Array.isArray(b) &&
    keys.length === Object.keys(b).length &&
    keys.every((k) => Object.hasOwn(b, k) && same(a[k], b[k]))
  )
}

function collect(node, paths) {
  if (!node || typeof node !== 'object') return
  if (typeof node.ref === 'string') paths.add(node.ref)
  for (const ref of node.refs ?? []) paths.add(ref)
  for (const child of Object.values(node)) collect(child, paths)
}

function resolve(raw, pointer) {
  if (typeof pointer !== 'string' || !pointer.startsWith('/'))
    throw Error('Invalid Zi Wei pattern reference')
  let value = raw
  for (const part of pointer.slice(1).split('/')) {
    const key = part.replaceAll('~1', '/').replaceAll('~0', '~')
    if (value == null || !Object.hasOwn(value, key))
      throw Error('Unresolved natal reference ' + pointer)
    value = value[key]
  }
  return { pointer, value }
}

function checkContext(id, options) {
  if (!options || Object.getPrototypeOf(options) !== Object.prototype)
    throw TypeError('Expected an optional object of observations')
  for (const key of Object.keys(options)) {
    if (key === 'youthSetback' && id === 'return-in-glory') continue
    if (key === 'yearOutcomes' && id === 'water-stars') {
      const rows = options.yearOutcomes
      if (
        !Array.isArray(rows) ||
        rows.length > 150 ||
        rows.some(
          (row) =>
            !row ||
            Object.getPrototypeOf(row) !== Object.prototype ||
            Object.keys(row).some((k) => k !== 'age' && k !== 'outcome'),
        )
      )
        throw TypeError('Use only age and outcome for each observation')
      continue
    }
    throw TypeError('Unexpected observation for this rule')
  }
  // The engine validates the boolean, distinct nominal ages (1–150) and outcome values.
}

/** Build once for a full chart() report. No persistence, external calls or global cache. */
export function createZiweiRuleReader(report) {
  const { date, time, offset, gender, longitude, solar, midnight } = report.input
  const original = report.systems.ziwei
  const raw = natal({
    datetime: date + 'T' + time + ':00' + offsetText(offset),
    gender,
    longitude,
    clock: solar ? 'apparent-solar' : 'civil',
    dayBoundary: midnight ? 'midnight' : 'zi-23',
  })
  if (!same(raw.timing, original.timing) || !same(readingFacts(raw), original.chart))
    throw Error('Zi Wei report and recalculated natal chart disagree')

  return function read(id, options = {}) {
    checkContext(id, options)
    const rule = explainZiweiPattern(raw, id, options)
    const paths = new Set()
    collect(rule.checks, paths)
    const fields = [...paths].map((pointer) => resolve(raw, pointer))
    // Copy nested arrays too. A caller editing one result must not alter later results.
    return structuredClone({
      profile: raw.profile,
      rule,
      fields,
      observationKeys: Object.keys(options),
    })
  }
}

/** One-shot form. Each result contains the rule ID, checks, source and referenced fields. */
export function ziweiRuleEvidence(report, id, options) {
  return createZiweiRuleReader(report)(id, options)
}
