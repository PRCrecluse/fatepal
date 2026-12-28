// MIT. Synthetic inputs, local stdio and source comparisons only.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { chart } from '../src/index.mjs'
import { personalReport, reportMarkdown } from '../src/personal-report.mjs'
import { runTool } from '../src/local-personal-report.mjs'

const eq = assert.deepStrictEqual
const root = fileURLToPath(new URL('../', import.meta.url))
const base = ['src/local-mcp.mjs', '--allow-local-inputs']
const flag = '--allow-personal-reports'
const report = [...base, flag]
const tool = 'local_personal_report'
const load = (f) => readFileSync(new URL('../examples/' + f, import.meta.url), 'utf8')
  .trim().split('\n').map(JSON.parse)
const sample = load('local-personal-report.jsonl')
const [init, ready, list, ...calls] = sample
const [work, connection, rhythm] = calls.map((v) => v.params.arguments)
const call = (args, id = 30) => ({
  jsonrpc: '2.0', id, method: 'tools/call', params: { name: tool, arguments: args },
})
const marker = 'synthetic-rejected-marker'
const get = (row, path) => path.slice(1).split('/').reduce((v, k) => v[k], row)

function transport(rows, argv = report, expected = 0) {
  const input = rows.map((x) => typeof x === 'string' ? x : JSON.stringify(x)).join('\n') + '\n'
  const child = spawnSync(process.execPath, argv, {
    cwd: root, env: { TZ: 'UTC', LANG: 'C' }, input, timeout: 30000,
    encoding: 'utf8', maxBuffer: 4 * 1024 * 1024,
  })
  eq(child.status, expected)
  assert(!child.stdout.includes(marker) && !child.stderr.includes(marker))
  if (expected) {
    eq(child.stdout, '')
    return []
  }
  eq(child.stderr, '')
  return child.stdout.trim().split('\n').map(JSON.parse)
}

function noDetails(reply) {
  const wire = JSON.stringify(reply)
  assert.doesNotMatch(wire, /\d{4}[-/年]\d{1,2}[-/月]\d{1,2}|\d{1,2}:\d{2}/)
  assert.doesNotMatch(wire, /America\/New_York|Asia\/Shanghai|Europe\/Paris|-74\.006|40\.7128|123\.097/)
  assert.doesNotMatch(wire, /"(?:clocks|local|date|time|offset|timeZone|requiredTzdb|instant|latitude|longitude|gender|baziClock|ziweiClock|ziweiDate)":/)
}

test('a source-only eighth tool needs both switches, with the original services unchanged', () => {
  for (const argv of [[base[0], flag], [base[0], flag, base[1]], [...report, marker], [...base, flag, flag]]) {
    transport(sample, argv, 2)
  }
  for (const [argv, count] of [[['src/mcp.mjs'], 12], [base, 7]]) {
    const [, catalog, ...refused] = transport(sample, argv)
    eq(catalog.result.tools.length, count)
    assert(!catalog.result.tools.some((x) => x.name === tool))
    for (const r of refused) {
      eq(r.error?.code, -32602, 'Rejected call ' + r.id)
      noDetails(r)
    }
  }
  const ordinary = load('local-mcp.jsonl')
  const [info, old, ...results] = transport(ordinary, base)
  const [again, extended, ...retained] = transport(ordinary)
  eq(again, info)
  eq(retained, results)
  const tools = extended.result.tools
  eq(tools.slice(0, -1), old.result.tools)
  const last = tools.at(-1)
  eq(last.name, tool)
  eq(last.annotations, tools[0].annotations)
  eq(last.inputSchema.additionalProperties, false)
  eq(last.inputSchema.required, ['topic', 'language', 'left'])
  eq(last.inputSchema.properties.includeClocks.default, false)
  for (const side of ['left', 'right']) {
    const field = last.inputSchema.properties[side]
    eq(field.additionalProperties, false)
    eq(field.required, ['date', 'time', 'gender', 'longitude', 'latitude', 'offset'])
  }
})

test('one call carries Markdown plus the original findings, exceptions and every cited value', () => {
  const [info, catalog, ...out] = transport(sample)
  eq(info.result.serverInfo.name, 'fatepal-local')
  eq(catalog.result.tools.length, 8)
  eq(out.length, 3)
  for (const [index, r] of out.entries()) {
    const args = calls[index].params.arguments
    const original = personalReport(args)
    const { content, structuredContent: view } = r.result
    eq(content.length, 1)
    eq(content[0].type, 'text')
    const md = content[0].text
    noDetails(r)
    assert(md.startsWith('# ' + view.question))
    assert(md.includes(view.summary) && md.includes('CC BY 4.0'))
    assert.doesNotMatch(md, /undefined|NaN|Infinity|\[object Object\]/)
    eq(view.profile, 'fatepal-local-personal-report/1')
    eq(view.sourceProfile, original.profile)
    eq(view.clocksIncluded, false)
    for (const k of ['question', 'summary', 'comparison', 'checks', 'attribution']) eq(view[k], original[k])
    for (const line of [...view.checks, ...view.scope]) assert(md.includes(line))
    for (const [i, side] of view.sides.entries()) {
      eq(side.sections, original.sides[i].sections)
      assert(md.includes(side.finding) && md.includes(side.alternative))
      const { timeZone, requiredTzdb, ...input } = i ? args.right : args.left
      const raw = chart(input)
      for (const s of side.sections) {
        const src = raw.systems[s.system].chart
        assert(md.includes(s.text))
        for (const field of s.evidence) {
          eq(field.root, 'systems.' + s.system + '.chart')
          eq(field.value, get(src, field.pointer))
        }
        for (const chapter of s.chapters) {
          for (const ref of chapter.pointers) assert.notEqual(get(src, ref), undefined)
        }
      }
    }
  }
  const [w, c, r] = out.map((x) => x.result.structuredContent)
  eq(w.sides[1].timing.placementDateChanged, true)
  assert(w.scope.some((s) => s.includes('安星日期')))
  eq(w.sides[1].sections[1].palace.mode, 'borrow')
  assert(out[0].result.content[0].text.includes('/palaces/2/stars'))
  eq(c.comparison.changedInputs, ['offset'])
  eq(c.comparison.changed, [])
  eq(c.comparison.chapters.filter((x) => x.changed.reading).length, 2)
  eq([c.zoneChecks.left.occurrence, c.zoneChecks.right.occurrence], [1, 2])
  eq(c.sides[0].timing.termDifferences, ['month'])
  eq(r.comparison, null)
  eq(r.sides.length, 1)
})

test('clock disclosure applies only to one call, with the original Markdown when requested', () => {
  const early = { ...connection, includeClocks: true }
  const [, detailed, compact, refused] = transport([
    init, ready, call(early, 1), call(connection, 2), call({ ...early, right: { ...early.right, time: marker } }, 3),
  ])
  const original = personalReport(connection)
  eq(detailed.result.content[0].text, reportMarkdown(original))
  const view = detailed.result.structuredContent
  eq(view.clocksIncluded, true)
  eq(view.scope, original.scope)
  eq(view.sides.map((s) => s.clocks), original.sides.map((s) => s.clocks))
  eq(view.sides.map((s) => s.clocks.instant), ['2021-11-07T05:30:00.000Z', '2021-11-07T06:30:00.000Z'])
  eq(compact.result.structuredContent.clocksIncluded, false)
  noDetails(compact)
  eq(refused.error.code, -32602)
  noDetails(refused)
})

test('hidden clock labels retain differences at the Zi Wei day boundary in every language', () => {
  const left = { date: '2024-02-29', time: '23:00', offset: 8, timeZone: 'Asia/Shanghai',
    latitude: 30.25, longitude: 123.097, solar: true, midnight: false, gender: 'female' }
  for (const language of ['en', 'zh-CN', 'zh-TW', 'zh']) {
    const args = { topic: 'rhythm', language, left }
    const answer = runTool(tool, Object.freeze(args))
    noDetails(answer)
    const [side] = answer.structuredContent.sides
    eq(side.timing.clockSplit, { day: true, hour: true })
    assert.match(answer.content[0].text, /Check each clock separately|分別核對|分别核对/)
    assert.doesNotMatch(answer.content[0].text, /Keep both timestamps|保留兩個時間|保留两个时间/)
    eq(side.timing.placementDateChanged, true)
    const full = runTool(tool, { ...args, includeClocks: true })
    const c = full.structuredContent.sides[0].clocks
    eq(c.baziClock, '2024-02-29T22:59:59')
    eq(c.ziweiClock, '2024-02-29T23:00:00')
    eq(c.ziweiDate, '2024-03-01')
    assert(full.content[0].text.includes('2024-03-01'))
  }
})

test('zone failures on either side return a fixed message and no partial reading', () => {
  const ny = connection.left
  const gaps = [
    { ...ny, timeZone: 'Test/' + marker },
    { ...ny, date: '2024-03-10', time: '02:30' },
    { ...ny, offset: -6 },
    { ...ny, requiredTzdb: '0000a' },
    { ...ny, date: '1901-01-01', time: '00:00', timeZone: 'Europe/Paris', offset: 0 },
  ]
  const requests = ['left', 'right'].flatMap((side) =>
    gaps.map((bad) => call({ ...connection, includeClocks: true, [side]: bad })))
  const [, ...out] = transport([init, ready, ...requests])
  eq(out.length, 10)
  for (const [i, r] of out.entries()) {
    noDetails(r)
    eq(r.result.isError, true)
    assert(!r.result.structuredContent)
    const text = r.result.content[0].text
    assert(text.startsWith(i < 5 ? 'left' : 'right') && !text.includes('0000a'))
  }
})

test('closed shapes reject narratives, paths, guesses, invalid dates and incorrect clock switches', () => {
  const args = { ...connection, includeClocks: true }
  const { time, ...unknown } = args.left
  const { offset, ...fold } = args.left
  const conflicts = [
    { date: '2021-02-29' }, { date: '2099-01-01' }, { time: '24:00' }, { time: '01:30:05' },
    { gender: marker }, { name: marker }, { note: marker }, { path: marker }, { observations: {} },
    { offset: 8.001 }, { offset: 15 }, { latitude: 90 }, { longitude: 181 }, { midnight: 0 },
    { solar: null }, { timeZone: null }, { timeZone: 'UTC\n' }, { timeZone: undefined, requiredTzdb: '2026e' },
    { constructor: marker }, JSON.parse('{"__proto__":{"name":"synthetic-rejected-marker"}}'),
  ]
  const invalid = [
    null, [], {}, { topic: 'work' }, { ...args, topic: 'fate' }, { ...args, language: 'both' },
    { ...args, includeClocks: 'true' }, { ...args, includeCycle: true }, { ...args, topic: marker },
    { ...args, file: marker }, { ...args, observations: {} }, { ...args, right: null },
    { ...args, left: unknown }, { ...args, left: fold },
    ...conflicts.map((patch) => ({ ...args, right: { ...args.right, ...patch } })),
  ]
  const [, ...out] = transport([init, ready, ...invalid.map((bad, i) => call(bad, 10 + i))])
  eq(out.length, invalid.length)
  for (const r of out) {
    noDetails(r)
    eq(r.error?.code, -32602, 'Rejected call ' + r.id)
  }
})

test('ambiguous and oversized transport frames cannot enable clock disclosure or poison the next call', () => {
  const line = JSON.stringify(call({ ...rhythm, includeClocks: false }))
  const duplicate = line.replace('"includeClocks":false', '"includeClocks":false,"include\\u0043locks":true')
  const [, ambiguous, large, next] = transport([
    init, ready, duplicate, 'x'.repeat(18000) + JSON.stringify(call(work)), call(rhythm, 90),
  ])
  eq([ambiguous.error.code, large.error.code], [-32600, -32600])
  noDetails([ambiguous, large, next])
  eq(next.id, 90)
  eq(next.result.structuredContent.clocksIncluded, false)
})
