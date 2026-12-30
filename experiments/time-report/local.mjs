// SPDX-License-Identifier: MIT
// Imported only by the opt-in source server. No network or saved queries.
import { timeReport, valueAt, track, span, lines } from './index.mjs'
import { names, cautions, findings, nextStep, choose } from './prose.mjs'

const name = 'local_birth_time_report'
const object = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)
const enumerated = (...values) => ({ type: 'string', enum: values })
const spec = (properties, required) => ({ type: 'object', properties, required, additionalProperties: false })
const topics = ['work', 'connection', 'rhythm']
const languages = ['en', 'zh-CN', 'zh-TW', 'zh']
function tool(chart) {
  const { date, time, longitude, latitude, gender, timeZone, offset } = chart.inputSchema.properties.input.properties
  const input = spec({
    date, longitude, latitude, gender,
    from: { ...time, description: 'First local HH:mm, inclusive. Omit both endpoints for the day.' },
    to: { ...time, description: 'Last local HH:mm, inclusive. An earlier end means the following day.' },
    zone: { ...timeZone, description: 'IANA zone. Retain all occurrences. Omit offset in this mode.' },
    offset: { ...offset, description: 'Only if fixed throughout. Hours east of UTC, whole minutes.' },
    solar: { type: 'boolean', description: 'Apply apparent solar time to BaZi and Zi Wei.' },
    midnight: { type: 'boolean', description: 'True starts the day at midnight. False starts it at 23:00.' },
  }, ['date', 'longitude', 'latitude', 'gender', 'solar', 'midnight'])
  input.oneOf = [{ required: ['zone'] }, { required: ['offset'] }]
  input.dependentRequired = { from: ['to'], to: ['from'] }
  const inputSchema = spec({
    input, topic: enumerated(...topics), language: enumerated(...languages),
    includeClocks: { type: 'boolean', default: false,
      description: 'Only by explicit request. Reveal the example times and time ranges in the result.' },
    line: { ...enumerated(...lines), description: 'Optional. Read variants of this prompt, up to six runs per page.' },
    start: { type: 'integer', minimum: 0, maximum: 2879,
      description: 'Zero-based start returned by the previous page for the same line and inputs.' },
  }, ['input', 'language', 'topic'])
  return {
    name, inputSchema, annotations: { ...chart.annotations },
    description: 'Compare five prompts and their supporting chart fields across one date or range. Use only explicitly supplied data and conventions. A named zone resolves gaps and both sides of a fold. Never infer an hour or assign probabilities. Partial results cannot speak for the entire interval. Cultural reflection only. Even without clocks, answers may be identifying.',
  }
}

function project(r, { includeClocks = false, line, start = 0 }) {
  const n = r.slots.length, c = r.clock, w = names(r.language), t = choose(r.language)
  const data = {
    profile: 'fatepal-local-birth-time-report/1', sourceProfile: r.profile, version: r.version,
    status: r.status, topic: r.topic, language: r.language, clocksIncluded: includeClocks,
    question: r.question, wholeDate: r.wholeDate,
    coverage: { wallMinutes: c.wallMinutes, skipped: c.skipped, extra: c.extra,
      unsupported: c.unsupported.length, calculated: n },
    overview: findings(r), cautions: cautions(r), standard: w.standard, scope: w.scope,
    fields: r.fields.map((f) => ({ ...f,
      ...(f.status === 'stable' && (f.id !== 'placement' || includeClocks) && { value: valueAt(r, 0, f.id) }) })),
    prompts: r.prompts.map((p) => ({ ...p,
      ...(p.distinct === 1 && r.status === 'compared' && { text: valueAt(r, 0, p.id) }) })),
    attribution: r.attribution,
  }
  if (r.exercise) {
    const { name, note, system, status, variants, spans } = r.exercise
    data.exercise = { name, system, note, status, separate: w.separate,
      variants: variants.map(({ fact, text, evidence }, i) => ({
        fact, text, evidence,
        ...(includeClocks && { labels: spans.filter((x) => x.variant === i).map((x) => span(r, x)) }),
      })) }
  }
  if (includeClocks) {
    data.nextStep = nextStep(r)
    data.examples = (r.focus ? [r.focus.left, r.focus.right] : n ? [0] : []).map((i) => {
      const x = r.slots[i]
      return { local: x.local, offset: x.offset, occurrence: x.occurrence, utc: x.utc, pillars: x.pillars,
        baziClock: x.baziClock, ziweiClock: x.ziweiClock, ziweiDate: x.placement,
        table: x.termsAtInstant, differences: x.termDifferences }
    })
  }
  if (line) {
    const runs = n ? track(r, line) : []
    if (start && start >= runs.length) return null
    const next = start + 6
    data.page = { line, start, next: next < runs.length ? next : null, total: runs.length,
      runs: runs.slice(start, next).map((v) => ({
        text: v.value, instants: v.last - v.first + 1,
        ...(includeClocks && { label: span(r, v), firstUTC: r.slots[v.first].utc, lastUTC: r.slots[v.last].utc }),
      })),
      note: t('A run groups the wording alone. Check the separate evidence count.',
        '时段只按相同文字划分。请另看依据的组数。', '時段只依相同文字分組。請另看依據有幾組。') }
  }
  return data
}
const failure = (text) => ({ isError: true, content: [{ type: 'text', text }] })
const problem = () => failure('Cannot verify this comparison. No result has been retained.')
function dispatch(args, schema) {
  if (!object(args) || !object(args.input) ||
    !Object.keys(args).every((k) => Object.hasOwn(schema.properties, k)) ||
    !languages.includes(args.language) || !topics.includes(args.topic) ||
    (Object.hasOwn(args, 'includeClocks') && typeof args.includeClocks !== 'boolean') ||
    (Object.hasOwn(args, 'line') && !lines.includes(args.line)) ||
    (Object.hasOwn(args, 'start') && (!args.line || !Number.isInteger(args.start) ||
      args.start < 0 || args.start > 2879))) return null
  try {
    const { input, language, topic } = args
    const data = project(timeReport({ input, language, topic }), args)
    if (!data) return null
    const text = JSON.stringify(data)
    if (!args.includeClocks && (/\d{4}[-/年]\d{1,2}[-/月]\d{1,2}|\d{1,2}:\d{2}/u.test(text) ||
      /"(?:input|date|local|time|offset|zone|gender|latitude|longitude|utc|baziClock|ziweiClock|ziweiDate)":/.test(text) ||
      (input.zone?.includes('/') && text.includes(input.zone)))) return problem()
    const result = { content: [{ type: 'text', text }], structuredContent: data }
    if (Buffer.byteLength(JSON.stringify(result)) > 32 * 1024) return problem()
    return result
  } catch (e) {
    if (e?.code === 'TIME_ZONE') return failure('Check the IANA zone supported by this runtime.')
    if (['SOURCE', 'CALCULATION'].includes(e?.code)) return problem()
    return null
  }
}

export function withTimeReport(base) {
  const entry = tool(base.tools.find((t) => t.name === 'local_chart'))
  return {
    tools: [...base.tools, entry],
    runTool(key, args) { return key === name ? dispatch(args, entry.inputSchema) : base.runTool(key, args) },
  }
}
