// Per-input rule evidence for a local caller. Public pair lookup and MCP stay separate.
import { appVersion, chart, evidence, offsetText, version } from './index.mjs'
import { createZiweiRuleReader } from './ziwei-evidence.mjs'
import { natal } from '../vendor/openfate/ziwei-engine/src/chart.cjs'
import western from '../vendor/openfate/astrology-engine/src/index.cjs'

const systems = ['bazi', 'ziwei', 'western']
const profile = 'fatepal-local-rule/1'

function verify(a, b) {
  if (JSON.stringify(a) !== JSON.stringify(b))
    throw Error('The recalculated rule or chart differs from its original.')
}

// Paths into result are distinct from pointers into the source chart. A failed
// alternative can occur in a matched rule. Always keep the engine's final status.
function checkPaths(rule) {
  const failedChecks = [], pendingChecks = [], pointers = new Set()
  function visit(node, path) {
    if (!node) return
    if (Array.isArray(node)) {
      node.forEach((check, i) => visit(check, path + '/' + i))
      return
    }
    if (node.ok === false || node.status === 'miss') failedChecks.push(path)
    if (node.status === 'needs-input') pendingChecks.push(path)
    for (const pointer of node.refs ?? []) pointers.add(pointer)
    visit(node.children, path + '/children')
  }
  visit(rule.checks, '/checks')
  rule.instances?.forEach((item, i) => visit(item.checks, '/instances/' + i + '/checks'))
  visit(rule.closest?.checks, '/closest/checks')
  return { failedChecks, pendingChecks, pointers: [...pointers] }
}

function datetime(input) {
  return input.date + 'T' + input.time + ':00' + offsetText(input.offset)
}

// The compact Western chart truncates longitudes. Rebuild the natal root
// at engine precision and verify the reduced chart before following any pointer.
function westernRoot({ input, systems }) {
  const raw = western.calculateWesternChart({
    datetime: datetime(input),
    latitude: input.latitude,
    longitude: input.longitude,
    houseSystem: 'whole-sign',
    orb: 6,
  })
  verify(western.readWesternChart(raw).chart, systems.western.chart)
  return raw
}

// Explicit root requests only. Ordinary Zi Wei reads use the existing natal reader.
function ziweiRoot({ input, systems }) {
  const raw = natal({
    datetime: datetime(input),
    gender: input.gender,
    longitude: input.longitude,
    clock: input.solar === false ? 'civil' : 'apparent-solar',
    dayBoundary: input.midnight === false ? 'zi-23' : 'midnight',
  })
  verify(raw.timing, systems.ziwei.timing)
  return raw
}

function timing({ input, summary, timingAudit }) {
  return {
    clock: input.solar === false ? 'civil' : 'apparent-solar',
    dayStartsAt: input.midnight === false ? '23:00' : '00:00',
    baziClockDateChanged: summary.baziClock.slice(0, 10) !== input.date,
    ziweiClockDateChanged: summary.ziweiClock.slice(0, 10) !== input.date,
    placementDateChanged: summary.ziweiDate !== summary.ziweiClock.slice(0, 10),
    clockDeltaSeconds: timingAudit.clockDeltaSeconds,
    termDifferences: timingAudit.different,
  }
}

function scope(system, result, observations) {
  if (system === 'bazi')
    return 'The atlas uses the four pillars as one input. Each check supplies a label and a pass flag. Review remains unresolved.'
  if (result.status === 'needs-input')
    return 'The available inputs are insufficient. Retain this status even if some checks cite chart fields.'
  if (observations.length)
    return 'This result uses supplied observations. Only chart references can be followed in the natal document.'
  if (result.closest)
    return 'The nearest candidate failed. Its checks describe that candidate alone.'
  if (system === 'western')
    return 'Positions retain natal precision. Inspect each instance separately.'
  return 'Follow these references in the natal chart. A failed alternative can occur within a passing group.'
}

function reader(report) {
  let ziwei, fullWestern
  function requireOpen(system) {
    if (!report) throw Error('This local reader is closed.')
    if (!systems.includes(system)) throw RangeError('Use bazi, ziwei or western.')
  }

  function list() {
    if (!report) throw Error('This local reader is closed.')
    return systems.flatMap((system) =>
      report.systems[system].patterns.map(({ id, name, status }) => ({ system, id, name, status })),
    )
  }

  // The full roots can include the input, coordinates or a date-derived ID.
  // Keep them out of normal responses and return independent copies on demand.
  function root(system) {
    requireOpen(system)
    if (system === 'bazi') return structuredClone(report.systems.bazi.chart)
    if (system === 'ziwei') return structuredClone(ziweiRoot(report))
    return structuredClone(fullWestern ??= westernRoot(report))
  }

  function read(system, id, observations) {
    requireOpen(system)
    const row = report.systems[system]
    const original = row.patterns.find((rule) => rule.id === id)
    if (!original) throw RangeError('Choose a rule ID listed for this system.')
    if (observations !== undefined && system !== 'ziwei')
      throw TypeError('Observations apply only to the two supported Zi Wei rules.')

    let result = original, observationKeys = [], fields, document
    if (system === 'ziwei') {
      ziwei ??= createZiweiRuleReader(report)
      const item = ziwei(id, observations)
      if (!item.observationKeys.length) verify(item.rule, original)
      result = item.rule
      observationKeys = item.observationKeys
      document = item.profile
      fields = item.fields
    }

    const { failedChecks, pendingChecks, pointers } = checkPaths(result)
    if (system === 'bazi') {
      // chart() has already run the atlas on this exact string.
      document = 'systems.bazi.chart'
      fields = evidence(row, { refs: ['/fourPillars'] })
    } else if (system === 'western') {
      fullWestern ??= westernRoot(report)
      document = fullWestern.profile
      verify(western.explainWesternPattern(fullWestern, id), original)
      fields = evidence({ chart: fullWestern }, { refs: pointers })
    }
    return structuredClone({
      profile,
      version,
      appVersion,
      system,
      result,
      timing: timing(report),
      attribution: report.attribution,
      evidence: {
        root: { document },
        basis: system === 'bazi' ? 'input' : fields.length ? 'references' : 'none',
        fields,
        failedChecks,
        pendingChecks,
        observationKeys,
        scope: scope(system, result, observationKeys),
      },
    })
  }

  function close() {
    report = ziwei = fullWestern = undefined
  }
  return Object.freeze({ list, read, root, close })
}

/** Use a complete chart() input with a known local birth time. No global session. */
export function createLocalRuleReader(input) {
  return reader(chart(input))
}

/** One result, without retaining a local reader between calls. */
export function localRuleEvidence(input, system, id, observations) {
  const local = createLocalRuleReader(input)
  try {
    return local.read(system, id, observations)
  } finally {
    local.close()
  }
}
