// Published cases only. Natal pointers and compact reading pointers have different roots.
import { createHash } from 'node:crypto'
import { isDeepStrictEqual as same } from 'node:util'
import { chart, evidence, offsetText } from './index.mjs'
import { cases } from './cases.mjs'
import { createZiweiRuleReader } from './ziwei-evidence.mjs'
import { evaluate } from '../vendor/openfate/atlas/rules.mjs'
import { natal } from '../vendor/openfate/ziwei-engine/src/chart.cjs'
import western from '../vendor/openfate/astrology-engine/src/index.cjs'

function requireSame(a, b) {
  if (!same(a, b)) throw Error('Pattern evidence differs from the published chart.')
}

// The Western engine puts references on top-level checks, matched instances and
// a closest failed instance. Retain each pointer once in first occurrence order.
function westernPointers(rule) {
  const paths = new Set()
  const collect = (checks) => {
    for (const c of checks || []) {
      for (const p of c.refs || []) paths.add(p)
      collect(c.children)
    }
  }
  collect(rule.checks)
  for (const item of rule.instances) collect(item.checks)
  collect(rule.closest?.checks)
  return [...paths]
}

function context(report, system) {
  const row = report.systems[system]
  const { date, time, offset, gender, longitude, latitude, solar, midnight } = report.input
  const datetime = date + 'T' + time + ':00' + offsetText(offset)
  if (system === 'bazi') {
    const document = row.chart
    const atlas = evaluate(document.fourPillars)
    return {
      document,
      name: 'systems.bazi.chart',
      resolve(rule) {
        const entry = atlas.entries.find((x) => x.id === rule.id)
        requireSame(entry, { id: rule.id, status: rule.status, checks: rule.checks })
        // Only this string goes into evaluate(). No pointer is emitted per condition.
        return evidence(row, { evidence: ['/fourPillars'] })
      },
    }
  }
  if (system === 'ziwei') {
    const read = createZiweiRuleReader(report)
    const document = natal({
      datetime, gender, longitude, clock: solar ? 'apparent-solar' : 'civil',
      dayBoundary: midnight ? 'midnight' : 'zi-23',
    })
    return {
      document,
      name: document.profile,
      resolve(rule) {
        const original = read(rule.id)
        requireSame(original.rule, rule)
        requireSame(original.profile, document.profile)
        const paths = original.fields.map((x) => x.pointer)
        requireSame(evidence({ chart: document }, { evidence: paths }), original.fields)
        return original.fields
      },
    }
  }
  // Four-decimal longitudes on the reading chart cannot reproduce exact deviations.
  const document = western.calculateWesternChart({
    datetime, latitude, longitude, houseSystem: 'whole-sign', orb: 6,
  })
  requireSame(western.readWesternChart(document).chart, row.chart)
  return {
    document,
    name: document.profile,
    resolve(rule) {
      requireSame(western.explainWesternPattern(document, rule.id), rule)
      return evidence({ chart: document }, { evidence: westernPointers(rule) })
    },
  }
}

function guidance(system, rule) {
  if (system === 'bazi')
    return 'The atlas evaluates the four-pillar string. Individual checks have labels and booleans only. A review leaves the rule unresolved.'
  if (rule.status === 'needs-input')
    return 'This rule needs observations unavailable in the public example. A chart alone cannot establish the result.'
  if (rule.closest)
    return 'The nearest group failed the rule. Its checks cover that candidate only.'
  if (system === 'western')
    return 'These positions come from the full natal chart at calculation precision.'
  return 'These pointers refer to the natal chart. Each check retains its own status and cited paths.'
}

/** Cache at most the last published side. Never cache caller data, arguments or returned objects. */
export function createPatternLookup() {
  let last
  return function lookup(id, side, system, ruleId, option) {
    const pair = cases.find((x) => x.id === id)
    if (!pair || !['a', 'b'].includes(side)) throw Error('Use a published pair ID and side a or b.')
    if (!['bazi', 'ziwei', 'western'].includes(system)) throw Error('Unknown chart system.')
    if (option !== undefined && option !== '--root') throw Error('Only --root is supported.')
    if (!last || last.pair !== pair || last.side !== side) {
      last = { pair, side, report: chart(pair[side]), contexts: new Map() }
    }
    const { report, contexts } = last
    const result = report.systems[system].patterns.find((r) => r.id === ruleId)
    if (!result) throw Error('Unknown rule. See docs/rules.md or run node src/cli.mjs rules.')
    if (!contexts.has(system)) {
      const ctx = context(report, system)
      const bytes = JSON.stringify(ctx.document, null, 2) + '\n'
      ctx.sha256 = createHash('sha256').update(bytes).digest('hex')
      contexts.set(system, ctx)
    }
    const ctx = contexts.get(system)
    if (option === '--root') return structuredClone(ctx.document)
    const fields = ctx.resolve(result)
    // Use only known identifiers. Never invoke a shell or interpolate arbitrary text.
    const tokens = [pair.id, side, system, result.id]
    if (!tokens.every((x) => /^[a-zA-Z0-9-]+$/.test(x))) throw Error('Unsafe replay identifier.')
    const replay = 'node src/cli.mjs case-rule ' + tokens.join(' ')
    return structuredClone({
      result,
      attribution: report.attribution,
      evidence: {
        input: { resource: 'fatepal://pairs/' + pair.id, pointer: '/fixture/' + side },
        replay,
        root: { document: ctx.name, command: replay + ' --root', sha256: ctx.sha256 },
        basis: system === 'bazi' ? 'input' : fields.length ? 'references' : 'none',
        fields,
        scope: guidance(system, result),
      },
    })
  }
}
