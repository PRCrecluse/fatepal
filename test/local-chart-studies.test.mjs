// MIT. Offline tests using synthetic records. No persistent client state.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import * as local from '../src/local-tools.mjs'
import { withChartStudies, limits } from '../src/local-chart-studies.mjs'
import { createZiweiPalaceReader } from '../src/ziwei-palace.mjs'
import { reversePillars } from '../experiments/pillar-reverse/index.mjs'
import { compareHouses, traceBody } from '../experiments/house-comparison/index.mjs'

const eq = assert.deepStrictEqual
const read = (file) => readFileSync(new URL('../' + file, import.meta.url), 'utf8').trim()
const demo = (file) => read('examples/' + file + '.jsonl').split('\n').map(JSON.parse)
const transcript = demo('local-chart-studies')
const [init, ready, list, ...examples] = transcript
const personal = demo('local-personal-report')[3]
const standard = demo('local-mcp')[3]
const [civil, solar, fold, careerA, careerB, named, taipei, geo] = examples.map((x) => x.params.arguments)
const reverse = 'local_reverse_pillars', palaces = 'local_ziwei_palaces', houses = 'local_compare_houses'
const { runTool } = withChartStudies(local)
const source = ['src/local-mcp.mjs', '--allow-local-inputs']
const extra = '--allow-chart-studies', report = '--allow-personal-reports'
const queries = JSON.parse(read('experiments/pillar-reverse/observations.json')).examples
const ptr = (obj, path) => path.slice(1).split('/').reduce((v, key) => v[key], obj)
const marker = 'synthetic-rejection-marker'
function call(name, args, id = 40) {
  return { jsonrpc: '2.0', method: 'tools/call', id, params: { name, arguments: args } }
}
function send(rows, argv = [...source, extra], exit = 0) {
  const input = rows.map((r) => typeof r === 'string' ? r : JSON.stringify(r)).join('\n') + '\n'
  const out = spawnSync(process.execPath, argv, {
    cwd: fileURLToPath(new URL('../', import.meta.url)),
    input, timeout: 30000, encoding: 'utf8', maxBuffer: 2 * 1024 * 1024,
    env: { TZ: 'UTC', LANG: 'C' },
  })
  eq(out.status, exit)
  assert(!out.stdout.includes(marker) && !out.stderr.includes(marker))
  if (exit) return eq(out.stdout, '')
  eq(out.stderr, '')
  return out.stdout.trim().split('\n').map(JSON.parse)
}
function hidden(v) {
  const wire = JSON.stringify(v)
  assert.doesNotMatch(wire, /\d{4}[-/年]\d{1,2}[-/月]\d{1,2}|\d{1,2}:\d{2}|America\/|Asia\/|Europe\/|乙亥 壬午|甲辰 甲戌/)
  assert.doesNotMatch(wire, /"(?:datetime|local|utc|offset|timeZone|requiredTzdb|latitude|gender|instant|baziClock|ziweiClock|inputDate|query)":/)
  assert.doesNotMatch(wire, /-74\.006|40\.7128|121\.5654|25\.033|123\.097|0000a/)
}
function study(name, args) {
  const r = runTool(name, args)
  assert(r && !r.isError)
  if (!args.includeClocks) hidden(r)
  assert(Buffer.byteLength(JSON.stringify(r)) <= limits.resultBytes)
  assert(r.content[0].text.includes('CC BY 4.0'))
  assert.doesNotMatch(r.content[0].text, /undefined|NaN|Infinity|\[object Object\]/)
  return r.structuredContent
}

test('local source flags independently add exactly the requested groups', () => {
  const calls = [standard, personal, examples[3]]
  const legacy = local.tools.map((t) => t.name)
  for (const options of [[], [report], [extra], [report, extra], [extra, report]]) {
    const rows = [init, ready, list, ...calls.map((r, i) => ({ ...r, id: 20 + i }))]
    const [, catalog, old, p, s] = send(rows, [...source, ...options])
    const tools = catalog.result.tools
    eq(tools.map((t) => t.name), [...legacy, ...(options.includes(report) ? ['local_personal_report'] : []),
      ...(options.includes(extra) ? [reverse, palaces, houses] : [])])
    eq(tools.slice(0, 7), local.tools)
    assert(old.result?.structuredContent)
    if (options.includes(report)) eq(p.result.structuredContent.profile, 'fatepal-local-personal-report/1')
    else eq(p.error.code, -32602)
    if (options.includes(extra)) eq(s.result.structuredContent.palaces.length, 12)
    else eq(s.error.code, -32602)
  }
  const [, catalog, ...denied] = send(transcript, ['src/mcp.mjs'])
  eq(catalog.result.tools.length, 12)
  for (const r of denied) { eq(r.error.code, -32602); hidden(r) }
  for (const args of [[source[0], extra], [source[0], extra, source[1]], [...source, extra, extra],
    [...source, extra, marker], [...source, report, extra, report]]) send(transcript, args, 2)
})

test('the three-language transcript discloses clocks only on the one explicit call', () => {
  const [, catalog, ...rows] = send(transcript)
  eq(rows.length, 9)
  for (const t of catalog.result.tools.slice(-3)) {
    eq(t.inputSchema.additionalProperties, false)
    eq(t.inputSchema.properties.input.additionalProperties, false)
    eq(t.inputSchema.required, ['input'])
    eq(t.annotations, local.tools[0].annotations)
  }
  for (const [i, row] of rows.entries()) {
    const { name, arguments: args } = examples[i].params
    eq(row.result, runTool(name, args))
    const text = row.result.content[0].text
    assert(text.startsWith('# ') && text.includes('CC BY 4.0'))
    if (i === 1) assert(text.includes('1995-06-15T09:36:44'))
    else hidden(row)
    eq(row.result.structuredContent.language, ['en','zh-CN','zh-TW'][i % 3])
  }
})

test('a local minute is zero-based and both interval ends are inclusive', () => {
  const fixed = study(reverse, civil)
  eq(fixed.probe, { minute: 67, status: 'unique', candidates: [{ occurrence: 1, match: true }] })
  eq(fixed.matches, [{ fromMinute: 30, toMinute: 149, minutes: 120, candidates: 1, occurrence: 1 }])
  const shifted = study(reverse, solar)
  eq(shifted.matches[0].first.local, '1995-06-15T09:01')
  eq(shifted.matches[0].last.local, '1995-06-15T11:00')
  eq(shifted.probe.candidates[0].baziClock, '1995-06-15T09:36:44')
  eq(study(reverse, fold).probe.candidates.map((v) => v.match), [false, true])
  eq(study(reverse, { input: queries.fold.query }).coverage.matchingInstants, 180)
  eq(study(reverse, { input: queries.gap.query }).probe.status, 'gap')
  const skipped = { ...queries.gap.query, from: '2011-12-30T00:00', to: '2011-12-30T23:59',
    timeZone: 'Pacific/Apia', probe: '2011-12-30T12:00' }
  eq(study(reverse, { input: skipped }).status, 'no-instants')
  const historical = study(reverse, { input: queries.historical.query })
  eq(historical.status, 'incomplete')
  eq(historical.probe.candidates[0].match, null)
  eq(historical.probe.candidates[0].reason, 'second-offset')
  eq(study(reverse, { input: { ...civil.input, pillars: queries.gap.query.pillars } }).status, 'none')
})

test('all supported worked windows preserve forward checks and occurrence order', () => {
  for (const [key, q] of Object.entries(queries)) {
    if (key === 'year') continue
    const raw = reversePillars(q.query)
    const s = study(reverse, { input: q.query, includeClocks: true })
    eq([s.status, s.coverage], [raw.status, raw.coverage])
    for (const [i, m] of s.matches.entries()) {
      const expected = raw.matches[i]
      eq(m.minutes, m.toMinute - m.fromMinute + 1)
      eq([m.occurrence, m.candidates, m.offset], [expected.occurrence, expected.candidates, expected.offset])
      for (const p of ['first', 'last']) {
        const { pillars, ...fields } = expected[p]
        eq(m[p], fields)
        eq(pillars, q.query.pillars)
      }
    }
    eq(s.probe.candidates.map((v) => v.match), raw.probe.candidates.map((v) => v.match))
    assert(!JSON.stringify(s).includes(q.query.pillars))
  }
  const max = { ...civil.input, from: '1995-06-01T00:00', to: '1995-07-01T23:59' }
  eq(study(reverse, { input: max }).coverage.wallMinutes, 44640)
  eq(runTool(reverse, { input: { ...max, to: '1995-07-02T00:00' } }), null)
  eq(runTool(reverse, { input: queries.year.query }), null)
})

test('all twelve raw palaces keep original transformation refs and separate borrowed stars', () => {
  const a = study(palaces, careerA), b = study(palaces, careerB)
  eq(a.readings[8].mode, 'seat')
  eq(b.palaces[8].majorStars, [])
  eq([b.readings[8].mode, b.readings[8].sourceIndex], ['borrow', 2])
  eq(ptr(b, b.readings[8].sourcePointer).map((v) => v.name), ['天機', '天梁'])
  eq(b.palaces[2].majorStars[0].transformation, '權')
  eq(b.palaces[8].minorStars[0].transformation, '科')
  const reader = createZiweiPalaceReader(careerB.input)
  try {
    eq(b.palaces, reader.root().palaces)
    eq(b.transformations, reader.root().transformations)
    for (const r of b.readings) {
      eq(ptr(b, r.pointer).index, r.index)
      eq(r.rule, reader.read(r.index).reading.rule)
      eq(ptr(b, r.sourcePointer).map((s) => s.name), r.names)
    }
    for (const t of b.transformations) eq(ptr(b, t.ref), t.type)
  } finally { reader.close() }
  eq(study(palaces, named).zoneChecks.input.occurrence, 1)
  eq(study(palaces, { input: { ...named.input, offset: -5 } }).zoneChecks.input.occurrence, 2)
})

test('two house systems preserve cusp traces, precision warnings and location-free mode', () => {
  const h = study(houses, taipei)
  const raw = compareHouses(taipei.input)
  eq(h.trace, traceBody(raw, 'Venus'))
  eq(h.changes.changed.map((p) => [p.body,p.from,p.to]), [['Venus',3,2],['Pluto',1,12]])
  eq(ptr(h,h.trace.longitudeRef), h.trace.longitude)
  for (const c of [h.trace.wholeSign, h.trace.equal]) {
    eq(ptr(h,c.interval.startRef), c.interval.startInclusive)
    eq(ptr(h,c.interval.endRef), c.interval.endExclusive)
    eq(ptr(h,c.houseRef), c.house)
  }
  const no = study(houses, geo)
  eq([no.chart.angles,no.comparison,no.changes],[null,null,null])
  eq(no.chart.positions, h.chart.positions.map((p) => ({ ...p, house: null })))
  const near = (n) => study(houses, { input: { ...geo.input, latitude: 0, longitude: n }, body: 'Venus' })
  const edge = 166.5794390492573
  const pair = [near(edge - 0.000001), near(edge + 0.000001)]
  eq(pair.map((v) => v.trace.equal.house), [1,12])
  assert(pair.every((s) => s.trace.equal.nearCusp && s.changes.precisionNotes.length))
})

test('invalid fields, overlong windows and unavailable clocks fail without input echo', () => {
  const q = civil.input
  const bad = [
    ...[null, [], {}, { input: [] }, { input: q, language: marker }, { input: q, path: marker },
      { input: q, includeClocks: 1 }, { input: q, observations: {} }].map((v) => [reverse, v]),
    ...[{ from: '1995-02-29T00:00' }, { to: '2098-12-31T23:59' }, { solar: null }, { midnight: 1 },
      { probe: '1995-06-15T08:29' }, { timeZone: 'UTC' }, { requiredTzdb: '0000a' },
      { offset: 1.01 }, { pillars: '乙子 壬午 丁丑 乙巳' }, { pillars: marker }, { longitude: -181 },
      { offset: undefined }, { path: marker }, { hour: marker }].map((v) => [reverse, { input: { ...q, ...v } }]),
    ...[{ time: null }, { date: '2016-02-30' }, { gender: marker }, { observations: {} }, { name: marker }]
      .map((v) => [palaces, { input: { ...careerA.input, ...v } }]),
    ...[{ datetime: '2024-04-08T18:00' }, { datetime: '2024-04-08T18:00-00:00' }, { longitude: 0 },
      { latitude: 90, longitude: 0 }, { file: marker }].map((v) => [houses, { input: { ...geo.input, ...v } }]),
    [houses, { ...geo, body: marker }], [palaces, { ...named, includeClocks: true }],
    [houses, { ...geo, includeClocks: true }], [houses, { ...geo, language: null }],
  ]
  const checks = [
    [reverse, { input: { ...fold.input, requiredTzdb: '0000a' } }],
    [reverse, { input: { ...fold.input, timeZone: 'Test/' + marker }, includeClocks: true }],
    [palaces, { input: { ...named.input, offset: -6 } }],
    [palaces, { input: { ...named.input, date: '2024-03-10', time: '02:30' } }],
    [palaces, { input: { ...named.input, requiredTzdb: '0000a' } }],
  ]
  const calls = [...bad, ...checks].map(([name, args], i) => call(name, args, i + 3))
  const [, ...rows] = send([init, ready, ...calls])
  eq(rows.length, calls.length)
  for (const [i, row] of rows.entries()) {
    hidden(row)
    if (i < bad.length) eq(row.error?.code, -32602, 'case ' + i)
    else { eq(row.result.isError, true); assert(!row.result.structuredContent) }
  }
})

test('escaped duplicate clock switches and oversized frames cannot authorize disclosure', () => {
  const line = JSON.stringify(call(reverse, { ...civil, includeClocks: false }))
  const repeated = line.replace('"includeClocks":false', '"includeClocks":false,"include\\u0043locks":true')
  const [, a,b,c] = send([init,ready,repeated,'x'.repeat(18000) + line,call(reverse,civil,42)])
  eq([a.error.code,b.error.code,c.id],[-32600,-32600,42])
  eq(c.result.structuredContent.clocksIncluded,false)
  hidden([a,b,c])
})
