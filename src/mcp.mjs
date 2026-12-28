#!/usr/bin/env node
// FatePal synthetic case explorer. Transport adapted from PRCrecluse/fatepal-mcp v1.0.0 (MIT).
import { createInterface } from 'node:readline'
import { chart, compare, evidence, version, project } from './index.mjs'
import { englishReport } from './english.mjs'
import { chapterURL } from './notes.mjs'
import { cases, topics } from './cases.mjs'
import {
  findBirthWindows,
  compareBirthWindow,
  inspectBirthMinute,
  compareWindowChapter,
  windowTopics,
} from './birth-windows.mjs'
import {
  serverVersion,
  citation,
  fields,
  summarize,
  inputCheck,
  verifyCase,
  resources,
  resourceTemplates,
  resource,
} from './library.mjs'
const versions = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05']
const tools = []
const handlers = new Map()
function register(name, description, properties, run) {
  tools.push({
    name,
    description,
    annotations: {
      readOnlyHint: true,
      openWorldHint: false,
      idempotentHint: true,
      destructiveHint: false,
    },
    inputSchema: {
      type: 'object',
      properties,
      required: Object.keys(properties),
      additionalProperties: false,
    },
  })
  handlers.set(name, run)
}
const pick = (values) => ({ type: 'string', enum: values })
const id = {
  type: 'string',
  pattern: '^FPX-[0-9]{3}$',
  description: 'A published ID from FPX-001 to FPX-168.',
}
const side = pick(['a', 'b'])
const system = pick(['bazi', 'ziwei', 'western'])
const lookup = (id) => {
  const pair = cases.find((c) => c.id === id)
  if (!pair) throw Error('Unknown case ID. Use find_cases first.')
  return pair
}
function reviewNote(id) {
  const ref = verifyCase(id)
  const clocks = ref.rows.some((r) => r.ziweiMinusBaziSeconds)
  return ref.warning || clocks
    ? {
        timingNote:
          ref.warning || 'The two solar clocks differ by one displayed second. See verify_case.',
        verification: ref.method,
      }
    : {}
}
const cite = (c) => ({
  id: c.id,
  version,
  repo: project + '/tree/v' + version,
  replay: 'node src/cli.mjs case ' + c.id,
  guide: c.guide,
  citation: citation(c.id),
  ...reviewNote(c.id),
})
register(
  'find_cases',
  'Find 24 synthetic tests of one chart setting. Returns case IDs and a guide. No personal inputs.',
  {
    topic: pick(topics.map((t) => t[0])),
  },
  ({ topic }) => {
    const subset = cases.filter((x) => x.topic === topic)
    return {
      version,
      topic,
      guide: subset[0].guide,
      data: 'https://prcrecluse.github.io/fatepal/data/#records',
      cases: subset.map(({ id, a, zone }) => ({ id, local: a.date + 'T' + a.time, zone })),
    }
  },
)
register(
  'compare_case',
  'Recompute both charts for a synthetic pair. Return fields that changed and those that stayed stable.',
  { id },
  (args) => {
    const c = lookup(args.id)
    return { ...cite(c), a: c.a, b: c.b, zone: c.zone, ...compare(c.a, c.b) }
  },
)
register(
  'explain_pattern',
  'Explain one published chart rule. Keep reviews and missing inputs distinct from matches.',
  {
    id,
    side,
    system,
    rule: { type: 'string', minLength: 1, maxLength: 100 },
  },
  (args) => {
    const c = lookup(args.id),
      report = chart(c[args.side])
    const result = report.systems[args.system].patterns.find((x) => x.id === args.rule)
    if (!result) throw Error('Unknown rule. See docs/rules.md or run node src/cli.mjs rules.')
    return {
      ...cite(c),
      side: args.side,
      system: args.system,
      result,
      attribution: report.attribution,
    }
  },
)
register(
  'chapter_evidence',
  'Inspect one Chinese reading and its underlying chart fields for a synthetic case. For cultural study.',
  {
    id,
    side,
    system,
    chapter: { type: 'integer', minimum: 1, maximum: 13 },
  },
  (args) => {
    const c = lookup(args.id),
      report = chart(c[args.side])
    const row = report.systems[args.system],
      reading = row.chapters[args.chapter - 1]
    return {
      ...cite(c),
      side: args.side,
      system: args.system,
      reading,
      fields: evidence(row, reading),
      attribution: report.attribution,
    }
  },
)
register(
  'english_chapter',
  'Read one English chapter for a synthetic chart. Returns the computed fields, interpretation, reflection prompt, caveats, public chapter URL and source credit.',
  { id, side, system, chapter: { type: 'integer', minimum: 1, maximum: 13 } },
  (args) => {
    const pair = lookup(args.id)
    const report = englishReport(pair[args.side])
    const row = report.systems[args.system]
    const reading = row.chapters[args.chapter - 1]
    return {
      ...cite(pair),
      appVersion: report.appVersion,
      language: 'en',
      side: args.side,
      system: args.system,
      chapter: args.chapter,
      reading,
      fields: evidence(row, reading),
      chapterURL: chapterURL(pair.id, 'en', args.side, args.system, reading.id),
      timingAudit: report.timingAudit,
      scope: report.scope,
      attribution: report.attribution,
    }
  },
)
register(
  'summarize_changes',
  'Count which pairs change one chart field in a 24-pair group. Returns the changed and unchanged IDs, a sample link and limits on interpretation.',
  { topic: pick(topics.map((t) => t[0])), field: pick(fields) },
  ({ topic, field }) => summarize(topic, field),
)
register(
  'input_check_case',
  'Inspect an expected Four Pillars transcription test. Preserves empty columns, distinguishes failed and skipped rules and cites the public example.',
  {
    id: {
      type: 'string',
      pattern: '^FP-[0-9]{3}$',
      description: 'One public fixture ID from FP-001 to FP-048.',
    },
  },
  ({ id }) => inputCheck(id),
)
register(
  'verify_case',
  'Read two archived independent checks for an FPX ID. Inspect clock offsets, month pillar conventions and signed angular differences. Does not run Python.',
  { id },
  (args) => verifyCase(args.id),
)
const windowId = {
  type: 'string',
  pattern: '^FPW-(?:00[1-9]|01[0-7])$',
  description: 'A published window from FPW-001 to FPW-017. Do not supply a personal birth record.',
}
const number = {
  type: 'integer',
  minimum: 1,
  maximum: 1440,
  description: 'One-based observation number returned by inspect_birth_minute, ordered by UTC.',
}
register(
  'find_birth_windows',
  'Find synthetic birth time ranges by clock condition. Returns the valid local minutes, IDs and case counts, including gaps and folds. Use all for the complete list.',
  { topic: pick(windowTopics) },
  ({ topic }) => findBirthWindows(topic),
)
register(
  'compare_birth_window',
  'Which BaZi, Zi Wei Dou Shu and Western astrology fields stay unchanged over this whole interval? Read the published comparison, gaps, chapter change indices, clock and solar term warnings.',
  { id: windowId },
  ({ id }) => compareBirthWindow(id),
)
register(
  'inspect_birth_minute',
  'Read one published local minute. Keep every occurrence, UTC offset and clock convention. Returns zero rows for a skipped minute. The citation includes a JSON pointer for each row.',
  {
    id: windowId,
    time: {
      type: 'string',
      pattern: '^(?:[01][0-9]|2[0-3]):[0-5][0-9]$',
      description: 'HH:MM inside the example, such as 01:30 in FPW-003.',
    },
  },
  ({ id, time }) => inspectBirthMinute(id, time),
)
register(
  'compare_window_chapter',
  'Compare the text and underlying chart fields of one Chinese or English chapter at two published instants. Use the number field from inspect_birth_minute. Two endpoints cannot establish stability over an interval.',
  {
    id: windowId,
    first: number,
    second: number,
    system,
    chapter: { type: 'integer', minimum: 1, maximum: 13 },
    language: pick(['en', 'zh']),
  },
  ({ id, first, second, system, chapter, language }) =>
    compareWindowChapter(id, first, second, system, chapter, language),
)
function valid(spec, v) {
  if (spec.enum) return spec.enum.includes(v)
  if (spec.type === 'integer') return Number.isInteger(v) && v >= spec.minimum && v <= spec.maximum
  return (
    typeof v === 'string' &&
    v.length > 0 &&
    v.length <= (spec.maxLength || 100) &&
    (!spec.pattern || new RegExp(spec.pattern).test(v))
  )
}
const emit = (obj) => process.stdout.write(JSON.stringify(obj) + '\n')
const problem = (id, code, message) => emit({ jsonrpc: '2.0', id, error: { code, message } })
const object = (x) => x !== null && typeof x === 'object' && !Array.isArray(x)
let started = false
function handle(line) {
  if (!line.trim()) return
  if (Buffer.byteLength(line) > 65536) return problem(null, -32600, 'Request exceeds 64 KiB')
  let req
  try {
    req = JSON.parse(line)
  } catch {
    return problem(null, -32700, 'Parse error')
  }
  if (!object(req) || req.jsonrpc !== '2.0' || typeof req.method !== 'string')
    return problem(null, -32600, 'Invalid Request')
  const { method, id, params = {} } = req
  if (id === undefined) return
  if (typeof id !== 'string' && !Number.isSafeInteger(id))
    return problem(null, -32600, 'Invalid id')
  const respond = (result) => emit({ jsonrpc: '2.0', id, result })
  if (!object(params)) return problem(id, -32602, 'Invalid params')
  if (method === 'ping') return respond({})
  if (method === 'initialize') {
    if (typeof params.protocolVersion !== 'string')
      return problem(id, -32602, 'protocolVersion required')
    started = true
    return respond({
      protocolVersion: versions.includes(params.protocolVersion)
        ? params.protocolVersion
        : versions[0],
      serverInfo: { name: 'fatepal-chart-lab', version: serverVersion },
      capabilities: {
        tools: { listChanged: false },
        resources: { subscribe: false, listChanged: false },
      },
    })
  }
  if (!started) return problem(id, -32002, 'Initialize first')
  if (method === 'resources/list') return respond({ resources })
  if (method === 'resources/templates/list') return respond({ resourceTemplates })
  if (method === 'resources/read') {
    if (typeof params.uri !== 'string') return problem(id, -32602, 'Expected a resource URI')
    const data = resource(params.uri)
    if (!data) return problem(id, -32002, 'Resource not found')
    return respond({
      contents: [{ uri: params.uri, mimeType: 'application/json', text: JSON.stringify(data) }],
    })
  }
  if (method === 'tools/list') return respond({ tools })
  if (method !== 'tools/call') return problem(id, -32601, 'Method not found')
  const { name, arguments: args } = params
  const tool = tools.find((t) => t.name === name)
  if (
    !tool ||
    !object(args) ||
    Object.keys(args).length !== tool.inputSchema.required.length ||
    !tool.inputSchema.required.every(
      (k) => Object.hasOwn(args, k) && valid(tool.inputSchema.properties[k], args[k]),
    )
  )
    return problem(id, -32602, 'Unknown tool or invalid arguments')
  try {
    const data = handlers.get(name)(args)
    respond({ structuredContent: data, content: [{ type: 'text', text: JSON.stringify(data) }] })
  } catch (e) {
    respond({ isError: true, content: [{ type: 'text', text: e.message }] })
  }
}
for await (const line of createInterface({ input: process.stdin, crlfDelay: Infinity }))
  handle(line)
