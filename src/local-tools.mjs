// MIT. Only the separate, explicitly enabled stdio entry imports these helpers.
// Do not add these tools to the public example server or its extension.
import { appVersion, attribution, chart, evidence, resolveZone, version } from './index.mjs'
import { cycleOnset } from './comparison-details.mjs'
import { example } from './cases.mjs'
import { englishNotes, noteSources, scope as noteScope } from './notes.mjs'
import { localRuleEvidence } from './local-rule-evidence.mjs'
import { readingComparison } from './reading-comparison.mjs'
import { relationshipReading, relationshipForChart } from './relationship.mjs'
import { clockSplit } from '../experiments/window/scan.mjs'
import { ruleTitle } from '../web/reader-en.mjs'

const pick = (...values) => ({ type: 'string', enum: values })
const integer = (minimum, maximum) => ({ type: 'integer', minimum, maximum })
const text = (pattern, maxLength, description) => ({
  type: 'string',
  pattern,
  maxLength,
  description,
})
const record = (properties, required = Object.keys(properties)) => ({
  type: 'object',
  properties,
  required,
  additionalProperties: false,
})
const datePattern =
  '(?:19(?:0[1-9]|[1-9][0-9])|20(?:[0-8][0-9]|9[0-8]))-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12][0-9]|3[01])'
const timePattern = '(?:[01][0-9]|2[0-3]):[0-5][0-9]'
const date = text('^' + datePattern + '$', 10, 'Gregorian YYYY-MM-DD, 1901 through 2098.')
const time = text('^' + timePattern + '$', 5, 'Known local HH:mm. Do not infer a missing time.')
const gender = pick('female', 'male')
const zonePattern = '^(?:UTC|[A-Za-z_]+(?:/[A-Za-z0-9_+-]+)+)$'
const input = record(
  {
    requiredTzdb: text(
      '^[0-9]{4}[a-z]{1,3}$',
      7,
      'Optional. Supply with timeZone to require the tzdb version reported by local_resolve_time. Reject a version mismatch.',
    ),
    timeZone: text(
      zonePattern,
      96,
      'Optional IANA zone or UTC. Checks the given offset at this minute. A gap or mismatch stops the calculation.',
    ),
    date,
    time,
    gender,
    longitude: {
      type: 'number',
      minimum: -180,
      maximum: 180,
      description: 'Degrees east, negative for west.',
    },
    latitude: {
      type: 'number',
      exclusiveMinimum: -90,
      exclusiveMaximum: 90,
      description: 'Degrees north, negative for south.',
    },
    offset: {
      type: 'number',
      minimum: -12,
      maximum: 14,
      description:
        'UTC offset in hours at this instant, including DST, in whole minutes. Resolve any fold first.',
    },
    solar: {
      type: 'boolean',
      default: true,
      description: 'Use apparent solar time for BaZi and Zi Wei. False uses civil time.',
    },
    midnight: {
      type: 'boolean',
      default: true,
      description: 'Start the day at midnight. False starts at 23:00.',
    },
  },
  ['date', 'time', 'gender', 'longitude', 'latitude', 'offset'],
)
const system = pick('bazi', 'ziwei', 'western')
const selection = { system, chapter: integer(1, 13), language: pick('en', 'zh', 'both') }
const observations = {
  description: 'Optional only if already volunteered. Never infer these or ask for a history.',
  oneOf: [
    record({ youthSetback: { type: 'boolean' } }),
    record({
      yearOutcomes: {
        type: 'array',
        minItems: 1,
        maxItems: 150,
        items: record({ age: integer(1, 150), outcome: pick('favorable', 'difficult') }),
      },
    }),
  ],
}

// The validator implements only the schema features used above and below.
// Every object, even a nested row of observations, has a closed set of keys.
const object = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)
function valid(s, v) {
  if (s.oneOf) return s.oneOf.filter((item) => valid(item, v)).length === 1
  if (s.enum) return s.enum.includes(v)
  if (s.type === 'object') {
    return (
      object(v) &&
      s.required.every((k) => Object.hasOwn(v, k)) &&
      Object.keys(v).every((k) => Object.hasOwn(s.properties, k) && valid(s.properties[k], v[k]))
    )
  }
  if (s.type === 'array')
    return (
      Array.isArray(v) &&
      v.length >= s.minItems &&
      v.length <= s.maxItems &&
      v.every((x) => valid(s.items, x))
    )
  if (s.type === 'boolean') return typeof v === 'boolean'
  if (s.type === 'string')
    return typeof v === 'string' && v.length <= s.maxLength && new RegExp(s.pattern).test(v)
  if (s.type === 'integer' && !Number.isInteger(v)) return false
  return (
    (s.type === 'integer' || s.type === 'number') &&
    Number.isFinite(v) &&
    v >= (s.minimum ?? -Infinity) &&
    v <= (s.maximum ?? Infinity) &&
    v > (s.exclusiveMinimum ?? -Infinity) &&
    v < (s.exclusiveMaximum ?? Infinity)
  )
}
function validDate(value) {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, day)).toISOString().slice(0, 10) === value
}
function consistent(args) {
  if (args.local && !validDate(args.local.slice(0, 10))) return false
  for (const v of [args.input, args.left, args.right]) {
    if (!v) continue
    if (!validDate(v.date) || (v.requiredTzdb && !v.timeZone)) return false
    if (v.time && Math.abs(v.offset * 60 - Math.round(v.offset * 60)) > 1e-8) return false
  }
  const obs = args.observations
  if (!obs) return true
  if (args.system !== 'ziwei') return false
  if ('youthSetback' in obs) return args.rule === 'return-in-glory'
  return (
    args.rule === 'water-stars' &&
    new Set(obs.yearOutcomes.map((x) => x.age)).size === obs.yearOutcomes.length
  )
}

const base = { version, appVersion, attribution }
const notes = { ...base, attribution: { ...attribution, notes: noteSources } }
const languages = (key) => (key === 'both' ? ['zh', 'en'] : [key])
const fieldsRoot = (sys) => 'systems.' + sys + '.chart'
function timing(v, summary, audit) {
  return {
    clock: v.solar === false ? 'civil' : 'apparent-solar',
    dayStartsAt: v.midnight === false ? '23:00' : '00:00',
    baziClockDateChanged: summary.baziClock.slice(0, 10) !== v.date,
    ziweiClockDateChanged: summary.ziweiClock.slice(0, 10) !== v.date,
    placementDateChanged: summary.ziweiClock.slice(0, 10) !== summary.ziweiDate,
    clockDeltaSeconds: audit.clockDeltaSeconds,
    clockSplit: clockSplit(summary.baziClock, summary.ziweiClock, v.midnight !== false),
    onset: audit.onset,
    chartTerms: audit.chartTerms,
    atInstant: audit.atInstant,
    termDifferences: audit.different,
    table: audit.table,
    scope: audit.scope,
  }
}
function overview({ input, includeClocks, includeCycle }) {
  const r = chart(input)
  const { instant, baziClock, ziweiClock, ziweiDate, ...summary } = r.summary
  return {
    ...base,
    summary,
    timing: timing(input, r.summary, r.timingAudit),
    ...(includeCycle && { cycle: cycleOnset(r.systems.bazi) }),
    ...(includeClocks && { clocks: { instant, baziClock, ziweiClock, ziweiDate } }),
    western: { houseSystem: r.systems.western.chart.houseSystem, orb: r.systems.western.chart.orb },
  }
}
function clock({ local, timeZone }) {
  const [date, time] = local.split('T')
  const { status, candidates, tzdb } = resolveZone({ date, time }, timeZone)
  return {
    appVersion,
    status,
    candidates,
    tzdb,
    guidance:
      'Choose only a supported chartOffset. A gap has no instant. Keep both fold candidates until independently disambiguated. Never round a null chartOffset.',
  }
}
function catalog({ system }) {
  // Stable IDs, order and names only. A public example supplies no answers or defaults.
  const row = chart(example).systems[system]
  return {
    ...base,
    system,
    chapters: row.chapters.map(({ id }, i) => ({ number: i + 1, id })),
    rules: row.patterns.map((r) => ({ id: r.id, name: r.name, en: ruleTitle(r) })),
  }
}
function chapter({ input, system, chapter, language }) {
  const r = chart(input)
  const row = r.systems[system]
  const src = row.chapters[chapter - 1]
  const readings = {},
    fields = {}
  for (const lang of languages(language)) {
    const part = lang === 'zh' ? src : englishNotes(system, row).find((ch) => ch.id === src.id)
    const pointers = evidence(row, part).map(({ pointer, value }) => {
      fields[pointer] = value
      return pointer
    })
    const parts = part.parts?.map(({ name, text }) => ({ name, text })) ?? [
      { name: '', text: part.text },
    ]
    const view = { title: part.title, parts, pointers }
    if (part.parts?.some((p) => p.ref)) {
      view.byPart = part.parts.map((p) =>
        (p.ref ?? []).map((ref) => {
          const index = pointers.indexOf(ref)
          if (index < 0) throw Error()
          return index
        }),
      )
    }
    readings[lang] = view
  }
  return {
    ...notes,
    system,
    chapter,
    id: src.id,
    ...(src.rule && { rule: src.rule }),
    readings,
    root: fieldsRoot(system),
    fields,
    timing: timing(input, r.summary, r.timingAudit),
    scope: noteScope,
  }
}
function compare({ left, right, system, chapter, language }) {
  const data = readingComparison(left, right)
  const picked = data.chapters.find((x) => x.system === system && x.number === chapter)
  const readings = {},
    fields = {}
  for (const lang of languages(language)) {
    readings[lang] = picked[lang]
    for (const side of ['left', 'right']) {
      for (const ptr of picked[lang][side].pointers) {
        // Keep only the sides actually cited in this selection, even if the
        // other side cites this pointer in some unrelated chapter.
        const cited = (fields[ptr] ??= {})
        cited[side] = data.fields[system][ptr][side]
      }
    }
  }
  return {
    ...notes,
    system,
    chapter,
    id: picked.id,
    changedInputs: data.changedInputs,
    readings,
    root: fieldsRoot(system),
    fields,
    timing: {
      left: timing(left, data.left, data.timing.left),
      right: timing(right, data.right, data.timing.right),
    },
    scope: data.scope.slice(0, 2),
  }
}
function relationship({ input }) {
  const report = input.time ? chart(input) : null
  const r = report ? relationshipForChart(report) : relationshipReading(input)
  // Preserve every cited ref and value. Omit timestamps, uncited interactions and the long English chapter.
  return {
    ...base,
    status: r.status,
    rule: r.rule,
    selected: r.selected,
    other: r.other,
    english: r.english,
    root: 'relationshipReading(input).basis',
    credit: r.credit,
    scope: r.scope,
    ...(report && {
      timing: timing(input, report.summary, report.timingAudit),
      selectedOutsideCompactEvidence: r.compactEnglish.selectedOutsideCompactEvidence,
    }),
  }
}

export const tools = []
const handlers = new Map()
function register(name, description, inputSchema, run) {
  const annotations = {
    readOnlyHint: true,
    destructiveHint: false,
    idempotentHint: true,
    openWorldHint: false,
  }
  tools.push({ name, description, inputSchema, annotations })
  handlers.set(name, { inputSchema, run })
}
register(
  'local_resolve_time',
  'Resolve a local minute with an IANA time zone. Reports a gap, one instant or every fold candidate, with no automatic selection.',
  record({
    local: text(
      '^' + datePattern + 'T' + timePattern + '$',
      16,
      'Gregorian YYYY-MM-DDTHH:mm, 1901 through 2098.',
    ),
    timeZone: text(zonePattern, 96, 'IANA zone such as America/New_York, or UTC.'),
  }),
  clock,
)
register(
  'local_catalog',
  'List chapter numbers and rule IDs for one system. No birth details are needed.',
  record({ system }),
  catalog,
)
register(
  'local_chart',
  'Return the three chart summaries, matched IDs and timing checks. Clock timestamps and BaZi cycle details are separate opt-ins.',
  record(
    {
      input,
      includeClocks: {
        type: 'boolean',
        default: false,
        description:
          'Return the instant and chart clocks. These timestamps can identify the record.',
      },
      includeCycle: {
        type: 'boolean',
        default: false,
        description:
          'Return the BaZi cycle direction, precise onset time and first cycle with their sources. The onset time can reveal the recorded minute. Values stay null when unavailable.',
      },
    },
    ['input'],
  ),
  overview,
)
register(
  'local_chapter',
  'Read one of 13 chapters with its original Chinese text, English notes or both. Includes the source rule ID where present and pointers into the selected chart.',
  record({ input, ...selection }),
  chapter,
)
register(
  'local_rule',
  'Check one rule from local_catalog and inspect its sources. Keep review and needs-input distinct. Omit observations unless explicitly supplied for the relevant Zi Wei rule.',
  record(
    {
      input,
      system,
      rule: text('^[a-z0-9-]+$', 100, 'Exact rule ID for this system from local_catalog.'),
      observations,
    },
    ['input', 'system', 'rule'],
  ),
  ({ input, system, rule, observations }) => localRuleEvidence(input, system, rule, observations),
)
register(
  'local_relationship',
  'Inspect day and hour branches in a single BaZi chart. For an unknown hour, send only date and gender. No assumptions about a partner.',
  record({ input: { oneOf: [input, record({ date, gender })] } }),
  relationship,
)
register(
  'local_compare_chapter',
  'Compare a selected chapter and its cited evidence at two complete inputs. A stable reading can have different evidence.',
  record({ left: input, right: input, ...selection }),
  compare,
)

function zoneError(key, message) {
  return { isError: true, content: [{ type: 'text', text: key + ' — ' + message }] }
}

// Only fixed diagnostics cross the transport. Do not pass an exception or rejected value to the caller.
export function runTool(name, args) {
  const tool = handlers.get(name)
  if (!tool || !valid(tool.inputSchema, args) || !consistent(args)) return null
  try {
    // Zone checks belong to this transport. The calculator itself accepts a numeric offset.
    // Reject both sides together if either is inconsistent. Never mutate the caller's inputs.
    const clean = { ...args }
    const zoneChecks = {}
    for (const key of ['input', 'left', 'right']) {
      if (!args[key]?.timeZone) continue
      const { timeZone, requiredTzdb, ...v } = args[key]
      let local
      try {
        local = resolveZone(v, timeZone)
      } catch {
        return zoneError(key, 'Unsupported zone. Use an IANA zone known to this runtime.')
      }
      if (requiredTzdb && local.tzdb !== requiredTzdb)
        return zoneError(
          key,
          'Time-zone database version mismatch. Recheck the original zone with local_resolve_time in the same environment.',
        )
      if (local.status === 'gap')
        return zoneError(
          key,
          'Gap. This minute did not occur. Check the local record before calculating.',
        )
      const index = local.candidates.findIndex(
        (c) => c.chartOffset !== null && c.offsetSeconds === Math.round(v.offset * 60) * 60,
      )
      if (index < 0)
        return zoneError(
          key,
          'No supported candidate has this offset. Use local_resolve_time. Do not round an unsupported offset.',
        )
      zoneChecks[key] = {
        status: local.status,
        occurrence: index + 1,
        count: local.candidates.length,
        tzdb: local.tzdb,
      }
      clean[key] = v
    }
    const result = tool.run(clean)
    const structuredContent = Object.keys(zoneChecks).length ? { ...result, zoneChecks } : result
    return {
      structuredContent,
      content: [{ type: 'text', text: JSON.stringify(structuredContent) }],
    }
  } catch {
    const text =
      name === 'local_resolve_time'
        ? 'Use an IANA zone supported by this runtime.'
        : name === 'local_rule'
          ? 'Check the chart, rule ID and system with local_catalog. Leave unavailable observations out.'
          : 'Unable to calculate this selection. Check the date, offset and clock settings.'
    return { isError: true, content: [{ type: 'text', text }] }
  }
}
