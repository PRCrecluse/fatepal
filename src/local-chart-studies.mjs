// MIT. Source-only tools for the explicitly enabled local stdio server.
import { appVersion, attribution } from './index.mjs'
import { tools as ordinary, runTool as local } from './local-tools.mjs'
import { createZiweiPalaceReader } from './ziwei-palace.mjs'
import { reversePillars, ReverseError } from '../experiments/pillar-reverse/index.mjs'
import { compareHouses, traceBody, HouseError } from '../experiments/house-comparison/index.mjs'
import { studyMarkdown } from './local-chart-studies-text.mjs'

export const limits = Object.freeze({ wallMinutes: 31 * 1440, resultBytes: 24 * 1024 })
const chart = ordinary.find((t) => t.name === 'local_chart')
const input = chart.inputSchema.properties.input
const location = input.properties
const minute = ordinary.find((t) => t.name === 'local_resolve_time').inputSchema.properties.local
const localMinute = new RegExp(minute.pattern)
const zoneName = new RegExp(location.timeZone.pattern)
const language = { type: 'string', enum: ['en', 'zh-CN', 'zh-TW', 'zh'], default: 'en' }
const record = (properties, required) => ({ type: 'object', properties, required, additionalProperties: false })
const reverse = record({
  pillars: {
    type: 'string', maxLength: 11,
    pattern: '^[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]( [甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]){3}$',
    description: 'Four valid pairs in year, month, day, hour order with single spaces.',
  },
  from: { ...minute, description: 'First inclusive local minute, YYYY-MM-DDTHH:mm.' },
  to: { ...minute, description: 'Last inclusive local minute. At most 44,640 labels including both ends.' },
  probe: { ...minute, description: 'Optional local minute inside the span. Check every occurrence.' },
  longitude: location.longitude,
  solar: { type: 'boolean', description: 'Use apparent solar time when true and civil time when false.' },
  midnight: { type: 'boolean', description: 'Start the chart day at midnight when true or 23:00 when false.' },
  timeZone: { ...location.timeZone, description: 'IANA zone or UTC. Omit offset to check gaps and folds.' },
  requiredTzdb: location.requiredTzdb,
  offset: { ...location.offset, description: 'Fixed UTC offset in hours. Use instead of a zone. No transition checks.' },
}, ['pillars', 'from', 'to', 'longitude', 'solar', 'midnight'])
// Declare each required name in the same subschema for strict JSON Schema clients.
// The enclosing closed object supplies formats and numeric bounds.
function present(schema, ...required) {
  const properties = Object.fromEntries(required.map((k) => [k, { type: schema.properties[k].type }]))
  return { type: 'object', properties, required }
}
reverse.oneOf = [present(reverse, 'timeZone'), present(reverse, 'offset')]
reverse.not = present(reverse, 'offset', 'requiredTzdb')

const western = record({
  datetime: {
    type: 'string', maxLength: 25,
    pattern: '^(?:19|20)\\d{2}-\\d\\d-\\d\\dT\\d\\d:\\d\\d(?::\\d\\d)?(?:Z|[+-]\\d\\d:\\d\\d)$|^(?:19|20)\\d{2}-\\d\\d-\\d\\dT\\d\\d:\\d\\d:\\d\\d\\.000Z$',
    description: 'Gregorian YYYY-MM-DDTHH:mm[:ss] followed by Z or a known UTC offset within ±14:00, 1900–2099.',
  },
  longitude: location.longitude,
  latitude: location.latitude,
}, ['datetime'])
western.oneOf = [
  present(western, 'latitude', 'longitude'),
  { not: { anyOf: [present(western, 'latitude'), present(western, 'longitude')] } },
]
const body = {
  type: 'string',
  enum: ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'],
  description: 'Optional. Include the unrounded longitude and, if located, the cusp intervals for this body.',
}
const registry = new Map()
function register(name, description, shape, run) {
  const inputSchema = record({ ...shape, language }, ['input'])
  const spec = { name, description, inputSchema, annotations: { ...chart.annotations } }
  registry.set(name, { spec, run })
}
register('local_reverse_pillars',
  'Check four known pillars against up to 44,640 inclusive civil minutes. Use synthetic examples or your own settings only. Relative ranges start at zero and can identify a record. Never infer identity or select an unknown birth minute.',
  { input: reverse, includeClocks: {
    type: 'boolean', default: false,
    description: 'Only by explicit request. Return identifying local, UTC and chart clock readings and offsets for this call.',
  } }, reverseView)
register('local_ziwei_palaces',
  'Inspect all twelve natal palaces, original star arrays, transformations and the reading source for every palace. Borrowing never moves stars. Use only a known minute. Chart data can be identifying.',
  { input }, palaceView)
register('local_compare_houses',
  'Compare whole-sign and ascendant-based equal houses at one instant. Supply both coordinates or neither. Without a location, only geocentric positions are available. Positions can identify a record.',
  { input: western, body }, houseView)

const error = (text) => ({ isError: true, content: [{ type: 'text', text }] })
const failed = () => error('Unable to verify the study. Check the installed sources and input conventions.')
const object = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)
const has = Object.hasOwn
// Software revisions and corpus citations have separate roles. See NOTICE.md.
const calculations = [
  {
    engine: 'OpenFate BaZi 2.2.0',
    link: 'https://github.com/openfate-ai/bazi-engine/tree/185d5177e1c4403110de3fc3e3b1d46e50220309',
    dependencies: 'OpenFate True Solar Time 4.0.2 · lunar-javascript 1.7.7 by 6tail',
  },
  {
    engine: 'OpenFate Zi Wei 0.3.0',
    link: 'https://github.com/openfate-ai/ziwei-engine/tree/94618605bd2cd21cc8cee7aaba0dfdf28e14fa42',
    dependencies: 'iztro 2.5.8 by SylarLong · Zhongzhou · OpenFate True Solar Time 4.0.2',
  },
  {
    engine: 'OpenFate Western 0.3.0',
    link: 'https://github.com/openfate-ai/astrology-engine/tree/665ff8193a59697414b33fb12a11a54989b194b6',
    dependencies: 'Astronomy Engine 2.1.19 by Donald Cross',
  },
]
const headers = (profile, source, version, lang, index) => ({
  profile, source, version, appVersion, language: lang,
  attribution: {
    software: attribution.software, scope: attribution.scope, calculation: { ...calculations[index] },
    credit: 'FatePal contributors, OpenFate Engineering and OpenFate',
    corpus: attribution.sources[index], license: attribution.license,
  },
})

// Reject excessive work before the library builds the zone grid. Reuse the
// library for stem/branch validity, supported offsets and forward checks.
function stamp(v) {
  if (typeof v !== 'string' || v.length !== 16 || !localMinute.test(v)) return NaN
  const n = Date.parse(v + ':00Z')
  return Number.isFinite(n) && new Date(n).toISOString().slice(0, 16) === v ? n : NaN
}
function reverseView({ input: v, includeClocks: detail = false }, lang) {
  if (typeof detail !== 'boolean' || has(v, 'offset') === has(v, 'timeZone')) return null
  if (has(v, 'timeZone') && (typeof v.timeZone !== 'string' || v.timeZone.length > 96 || !zoneName.test(v.timeZone))) return null
  if (has(v, 'requiredTzdb') && (!v.timeZone || typeof v.requiredTzdb !== 'string' ||
    !new RegExp(location.requiredTzdb.pattern).test(v.requiredTzdb))) return null
  const start = stamp(v.from)
  const position = (label) => (stamp(label) - start) / 60000
  const count = position(v.to) + 1
  if (!Number.isInteger(count) || count < 1 || count > limits.wallMinutes) return null
  const r = reversePillars(v)
  const { version, tzdb, status, coverage, verification } = r
  const range = (first, last, minutes) => ({ fromMinute: position(first), toMinute: position(last), minutes })
  const endpoint = ({ local, utc, baziClock }) => ({ local, utc, baziClock })
  // The original query stays private. Matching endpoints have already been
  // checked against the supplied pillars and need no duplicate pillar values.
  const matches = r.matches.map(({ first, last, minutes, candidates, occurrence, offset }) => ({
    ...range(first.local, last.local, minutes), candidates, occurrence,
    ...(detail && { offset, first: endpoint(first), last: endpoint(last) }),
  }))
  const anomalies = r.anomalies.map(({ from, to, minutes, offsets, status }) => ({
    ...range(from, to, minutes), status,
    occurrences: offsets.map(({ seconds, chartOffset, reason }) => ({
      supported: chartOffset !== null, ...(reason && { reason }), ...(detail && { seconds, chartOffset }),
    })),
    ...(detail && { from, to }),
  }))
  const probe = r.probe && {
    minute: position(r.probe.local), status: r.probe.status,
    ...(detail && { local: r.probe.local }),
    candidates: r.probe.candidates.map(({ occurrence, match, reason, offsetSeconds, utc, baziClock }) => ({
      occurrence, match, ...(reason && { reason }),
      ...(detail && { offsetSeconds, utc, ...(baziClock && { baziClock }) }),
    })),
  }
  return {
    ...headers('fatepal-local-reverse-pillars/1', 'experiments/pillar-reverse/index.mjs', version, lang, 0),
    clocksIncluded: detail, tzdb, status, coverage, matches, anomalies, ...(probe && { probe }),
    settings: { zone: v.timeZone ? 'named' : 'fixed', solar: v.solar, midnight: v.midnight },
    verification: { method: verification.method, fields: verification.fields },
  }
}

function palaceView({ input }, lang) {
  // Keep the established local chart validator and named-zone checks, including
  // their fixed error messages. The receipt contains no supplied clock labels.
  const checked = local('local_chart', { input })
  if (!checked || checked.isError) return checked
  const { timing, zoneChecks } = checked.structuredContent
  const { timeZone, requiredTzdb, ...clean } = input
  const reader = createZiweiPalaceReader(clean)
  try {
    const root = reader.root()
    const reports = reader.list().map(({ index }) => reader.read(index))
    const readings = reports.map(({ base: { index, english, empty }, reading }) => ({
      index, english, empty, pointer: '/palaces/' + index, ...reading,
    }))
    // Keep both indexed arrays intact. This makes every transformation ref and
    // every sourcePointer valid against the returned document as well.
    const { profile, palaces, transformations, lifePalaceIndex, bodyPalaceIndex, fiveElementsClass } = root
    return {
      ...headers('fatepal-local-ziwei-palaces/1', 'src/ziwei-palace.mjs', reports[0].version, lang, 1),
      sourceProfile: profile, readingProfile: reports[0].profile,
      timing: {
        ...reports[0].timing, placementDateChanged: timing.placementDateChanged,
        ziweiClockDateChanged: timing.ziweiClockDateChanged, clockSplit: timing.clockSplit,
      },
      ...(zoneChecks && { zoneChecks }),
      lifePalaceIndex, bodyPalaceIndex, fiveElementsClass, palaces, transformations, readings,
    }
  } finally {
    reader.close()
  }
}

function houseView({ input: q, body: target }, lang) {
  if (target !== undefined && !body.enum.includes(target)) return null
  const result = compareHouses(q)
  const { mode, chart, comparison: c, changes } = result
  // Ecliptic longitudes below are calculated results. Omit terrestrial input,
  // instant, unrelated aspects and the duplicate reader chart.
  const positions = chart.positions.map(({ body, longitude, sign, house }) => ({ body, longitude, sign, house }))
  return {
    ...headers('fatepal-local-compare-houses/1', 'experiments/house-comparison/index.mjs', result.version, lang, 2),
    mode, chart: { profile: chart.profile, angles: chart.angles, positions },
    comparison: c && {
      profile: c.profile, wholeSignCusps: c.wholeSignCusps, equalCusps: c.equalCusps, positions: c.positions,
    },
    changes, ...(target && { trace: traceBody(result, target) }),
  }
}

function study({ spec, run }, args) {
  if (!object(args) || !has(args, 'input') || !object(args.input) ||
    !Object.keys(args).every((key) => has(spec.inputSchema.properties, key)) ||
    (has(args, 'language') && !language.enum.includes(args.language))) return null
  const lang = args.language ?? 'en'
  try {
    const view = run(args, lang)
    if (!view || view.isError) return view
    const result = { content: [{ type: 'text', text: studyMarkdown(view) }], structuredContent: view }
    const wire = JSON.stringify(result)
    if (Buffer.byteLength(wire) > limits.resultBytes) return error('Study output limit exceeded. Use the offline source module.')
    if (!view.clocksIncluded && (/\d{4}[-/年]\d{1,2}[-/月]\d{1,2}|\d{1,2}:\d{2}/u.test(wire) ||
      /"(?:date|datetime|time|local|utc|offset|latitude|timeZone|requiredTzdb|gender|instant|baziClock|ziweiClock)":/.test(wire))) return failed()
    return result
  } catch (e) {
    if (e instanceof ReverseError) {
      if (e.code === 'ZONE') return error('Use an IANA time zone supported by this runtime.')
      if (e.code === 'TZDB') return error('Time-zone database version mismatch. Recheck with local_resolve_time.')
      if (['FIELDS', 'CLOCK', 'DATE', 'RANGE', 'PILLARS', 'PROBE', 'OFFSET'].includes(e.code)) return null
    }
    if (e instanceof HouseError && ['FIELDS', 'LOCATION', 'TIME'].includes(e.code)) return null
    return failed()
  }
}

export function withChartStudies(base) {
  return {
    tools: [...base.tools, ...Array.from(registry.values(), ({ spec }) => spec)],
    runTool(name, args) {
      const entry = registry.get(name)
      return entry ? study(entry, args) : base.runTool(name, args)
    },
  }
}
