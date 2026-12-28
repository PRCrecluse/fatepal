import { precisionView } from './local-bazi-seconds.mjs'
// MIT. Optional, read-only tools. The public server does not import this module.
import { tools as ordinary, runTool as checkBirth } from './local-tools.mjs'
import { branchRoles, earthlyBranches, traceBranchInteractions } from './branch-interactions.mjs'
import { appVersion } from './index.mjs'
import { transitBodies, natalPoints, transitAngles } from './transit-aspects.mjs'
import { studyText } from './date-study-text.mjs'
import {
  luckView,
  layerView,
  aspectView,
  dateStudy,
  compareDateStudies,
  timingCredits,
} from './date-study.mjs'

export const maxResultBytes = 32 * 1024
const chart = ordinary.find((t) => t.name === 'local_chart')
const input = chart.inputSchema.properties.input
const { date, offset, timeZone, requiredTzdb } = input.properties
const fields = (properties, required = Object.keys(properties)) => ({
  type: 'object',
  properties,
  required,
  additionalProperties: false,
})
const pick = (values) => ({ type: 'string', enum: [...values] })
const int = (minimum, maximum) => ({ type: 'integer', minimum, maximum })
const time = {
  type: 'string',
  pattern: '^(?:[01][0-9]|2[0-3]):[0-5][0-9](?::[0-5][0-9])?$',
  maxLength: 8,
  description:
    'Known HH:mm or HH:mm:ss. A minute selects a BaZi interval and its first instant for transits.',
}
const target = {
  date,
  time,
  offset,
  timeZone,
  requiredTzdb,
  transit: pick(transitBodies),
  natal: pick(natalPoints),
  aspect: pick(Object.keys(transitAngles)),
  orb: {
    type: 'number',
    minimum: 0,
    maximum: 12,
    default: 6,
    description:
      'Inclusive deviation in degrees. Without an aspect, test the nearest of five major angles.',
  },
}
const common = ['date', 'time', 'offset']
const language = { ...pick(['en', 'zh-CN', 'zh-TW', 'zh']), default: 'en' }
const includeClocks = {
  type: 'boolean',
  default: false,
  description:
    'Only by explicit request. Add identifying calendar dates, onsets or transit UTC readings to this response.',
}
const registry = new Map()
function tool(name, description, shape, required, run) {
  const inputSchema = fields({ ...shape, language, includeClocks }, required)
  registry.set(name, {
    spec: { name, description, inputSchema, annotations: { ...chart.annotations } },
    run,
  })
}
const termOffset = {
  ...offset,
  description:
    'UTC offset in hours for displaying Li Chun. Onset stays on the nominal birth calendar.',
}
const byYear = fields({ year: int(1901, 2199), termOffset })
const byDate = fields(
  {
    date: {
      ...date,
      pattern: '^(?:19(?:0[1-9]|[1-9][0-9])|20[0-9]{2}|21[0-9]{2})-[0-9]{2}-[0-9]{2}$',
      description: 'Gregorian YYYY-MM-DD, 1901–2199.',
    },
    time,
    termOffset,
  },
  ['date', 'termOffset'],
)

tool(
  'local_luck_cycle',
  'Trace the first BaZi onset, derived ten-year boundaries, Li Chun and branch interactions over a year, day, minute or second. Only use an explicitly supplied known birth minute. Derived rows can identify a chart.',
  {
    input,
    query: { oneOf: [byYear, byDate] },
    includeTable: {
      type: 'boolean',
      default: false,
      description:
        'Add nine cycle rows, ages and Ten Gods. With includeClocks also return the engine receipt including identifying birth UTC and calendar years.',
    },
  },
  ['input', 'query'],
  ({ input, query, includeClocks, includeTable }) => ({
    bazi: luckView(input, query, includeClocks, includeTable),
  }),
)

tool(
  'local_ziwei_timing',
  'Read five Zi Wei layers and trace all four transformations to natal stars. Supply an effective calendar date. No time-of-day conversion. The palace layout may be identifying.',
  {
    input,
    date: {
      ...date,
      description: 'Effective Gregorian calendar date, 1901–2098. Use the label as entered.',
    },
  },
  ['input', 'date'],
  ({ input, date, includeClocks }) => ({ ziwei: layerView(input, date, includeClocks) }),
)

tool(
  'local_transit_aspects',
  'Compare a fixed natal chart with one transit instant. Tests a selected or nearest major aspect for each body pair, in increasing deviation order. Follow next with the same target. Exact angles may identify a chart.',
  {
    input,
    target: fields(target, common),
    start: {
      ...int(0, 119),
      default: 0,
      description: 'Zero-based position within the filtered and sorted rows.',
    },
    size: { ...int(1, 12), default: 10 },
  },
  ['input', 'target'],
  ({ input, target, includeClocks, start, size }) => ({
    western: aspectView(input, target, includeClocks, start, size),
  }),
)

tool(
  'local_timing_report',
  'Compare one or two supplied birth records at one target. BaZi uses nominal labels, Zi Wei uses the supplied date and the transit uses one instant. Select a transit and natal point. Never infer a birth time, combine systems into a score or present a forecast. Derived fields can identify someone.',
  { left: input, right: input, target: fields(target, [...common, 'transit', 'natal']) },
  ['left', 'target'],
  ({ left, right, target, includeClocks }) =>
    right
      ? compareDateStudies(left, right, target, { includeClocks })
      : dateStudy(left, target, { includeClocks }),
)

const branches = fields(
  Object.fromEntries(branchRoles.map((k) => [k + 'Branch', pick(earthlyBranches)])),
  ['yearBranch', 'monthBranch', 'dayBranch'],
)
tool(
  'local_branch_interactions',
  'Look up Earthly Branch interactions. Omit an unknown hour. Keep dayun and annual as separate roles. Remove each context role in turn to verify which relations depend on it. Do not infer transformations or scores.',
  { branches },
  ['branches'],
  ({ branches }) => ({ branchStudy: traceBranchInteractions(branches) }),
)
delete registry.get('local_branch_interactions').spec.inputSchema.properties.includeClocks

const precisionBirth = fields(
  {
    ...input.properties,
    time: {
      ...time,
      description:
        'Known birth time. HH:mm:ss checks one stated second. HH:mm checks all 60 seconds without choosing one.',
    },
  },
  input.required,
)
tool(
  'local_bazi_seconds',
  'Inspect BaZi at a recorded second or over every second of a birth minute. Keep unavailable rows and multiple offsets separate. Never infer missing seconds. The solar correction uses the start of the minute. Include clocks only when identifying UTC and onset details are explicitly requested.',
  { birth: precisionBirth },
  ['birth'],
  ({ birth, includeClocks }) => ({ precision: precisionView(birth, includeClocks) }),
)

const object = (x) => x && typeof x === 'object' && !Array.isArray(x)
const validDate = (s) => new Date(s + 'T00:00:00Z').toJSON()?.slice(0, 10) === s
// Validate the same closed records and ranges advertised to clients. There
// are no defaults for missing instants, offsets, birth coordinates or sex.
function valid(s, x) {
  if (s.oneOf) return s.oneOf.filter((item) => valid(item, x)).length === 1
  if (s.enum) return s.enum.includes(x)
  if (s.type === 'object')
    return (
      object(x) &&
      s.required.every((k) => Object.hasOwn(x, k)) &&
      Object.keys(x).every((k) => Object.hasOwn(s.properties, k) && valid(s.properties[k], x[k])) &&
      (!Object.hasOwn(x, 'date') || validDate(x.date)) &&
      (!Object.hasOwn(x, 'requiredTzdb') || Object.hasOwn(x, 'timeZone')) &&
      ['termOffset', 'offset'].every(
        (k) => !Object.hasOwn(x, k) || Math.abs(x[k] * 60 - Math.round(x[k] * 60)) <= 1e-8,
      )
    )
  if (s.type === 'boolean') return typeof x === 'boolean'
  if (s.type === 'string')
    return typeof x === 'string' && x.length <= s.maxLength && new RegExp(s.pattern).test(x)
  return (
    (s.type === 'number' || (s.type === 'integer' && Number.isInteger(x))) &&
    Number.isFinite(x) &&
    x >= (s.minimum ?? -Infinity) &&
    x <= (s.maximum ?? Infinity) &&
    x > (s.exclusiveMinimum ?? -Infinity) &&
    x < (s.exclusiveMaximum ?? Infinity)
  )
}
const error = (text) => ({ isError: true, content: [{ type: 'text', text }] })
const failed = () => error('Study unavailable. Check the source versions and chart settings.')
function dispatch({ spec, run }, args) {
  if (!valid(spec.inputSchema, args)) return null
  try {
    for (const k of ['input', 'left', 'right']) {
      if (!args[k]) continue
      const r = checkBirth('local_chart', { input: args[k] })
      if (!r || r.isError) return r
    }
    const view = run(args),
      lang = args.language ?? 'en'
    const full = !!args.includeClocks
    const result = {
      content: [{ type: 'text', text: studyText(view, lang) }],
      structuredContent: {
        profile: 'fatepal-local-timing/1',
        tool: spec.name,
        appVersion,
        language: lang,
        clocksIncluded: full,
        study: view,
        ...(!view.attribution && !view.left && { attribution: timingCredits }),
      },
    }
    const wire = JSON.stringify(result)
    if (Buffer.byteLength(wire) > maxResultBytes)
      return error('Result too large. Narrow the selection or use the source modules.')
    if (
      !full &&
      (/\d{4}[-/年]\d{1,2}[-/月]\d{1,2}|\d{1,2}:\d{2}/u.test(wire) ||
        /"(?:date|time|local|utc|offset|longitude|latitude|timeZone|requiredTzdb|gender|instant|onset|targetUtc|liChun|lunar|termOffset)":/.test(
          wire,
        ))
    )
      return failed()
    return result
  } catch (e) {
    if (e.code === 'TARGET_NONEXISTENT_CIVIL_TIME')
      return error('Target gap. This civil time did not occur.')
    if (e.code === 'TARGET_TZDB_MISMATCH')
      return error('Target time-zone database version mismatch.')
    if (e.code?.startsWith('TARGET_'))
      return error('Recheck the target time, zone and offset. Never guess a fold occurrence.')
    if (e instanceof RangeError && e.message === 'Invalid row range.') return null
    return failed()
  }
}
export function withTiming(base) {
  return {
    tools: [...base.tools, ...Array.from(registry.values(), (entry) => entry.spec)],
    runTool(name, args) {
      const entry = registry.get(name)
      return entry ? dispatch(entry, args) : base.runTool(name, args)
    },
  }
}
