import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { appVersion, chart, evidence } from '../src/index.mjs'
import { englishNotes } from '../src/notes.mjs'
import { createLocalRuleReader } from '../src/local-rule-evidence.mjs'
import { readingComparison } from '../src/reading-comparison.mjs'
import { relationshipReading } from '../src/relationship.mjs'

const eq = assert.deepStrictEqual
const root = fileURLToPath(new URL('../', import.meta.url))
const local = 'src/local-mcp.mjs'
const flag = '--allow-local-inputs'
const sample = readFileSync(new URL('../examples/local-mcp.jsonl', import.meta.url), 'utf8')
const [init, ready, , ...demo] = sample.trim().split('\n').map(JSON.parse)
const a = Object.freeze({
  date: '1995-06-15',
  time: '09:37',
  gender: 'female',
  offset: 8,
  longitude: 120,
  latitude: 30,
  solar: false,
  midnight: false,
})
const b = { ...a, time: '13:37' }
const precise = {
  date: '2026-08-19',
  time: '23:12',
  offset: 5.75,
  longitude: 85.324,
  latitude: 27.7172,
  gender: 'female',
  solar: true,
  midnight: false,
}
const forbidden = 'synthetic-local-marker'
const request = (id, name, args) => ({
  jsonrpc: '2.0',
  id,
  method: 'tools/call',
  params: { name, arguments: args },
})
const encode = (rows) =>
  rows.map((r) => (typeof r === 'string' ? r : JSON.stringify(r))).join('\n') + '\n'
function run(input, argv = [local, flag]) {
  return spawnSync(process.execPath, argv, {
    input,
    cwd: root,
    env: { TZ: 'UTC', LANG: 'C' },
    encoding: 'utf8',
    timeout: 60000,
    maxBuffer: 8 * 1024 * 1024,
  })
}
function lines(input, argv) {
  const { stdout, stderr, status } = run(input, argv)
  eq(status, 0)
  eq(stderr, '')
  assert(!stdout.includes(forbidden))
  return stdout.trim().split('\n').map(JSON.parse)
}
function value(reply) {
  assert(!reply.error && !reply.result.isError, 'expected a successful tool result')
  const { structuredContent, content } = reply.result
  eq(JSON.parse(content[0].text), structuredContent)
  eq(content.length, 1)
  return structuredContent
}
function batch(calls) {
  const messages = calls.map(([name, args], i) => request(i + 2, name, args))
  const [info, ...responses] = lines(encode([init, ready, ...messages]))
  eq(info.result.serverInfo, { name: 'fatepal-local', version: appVersion })
  eq(
    responses.map((r) => r.id),
    messages.map((r) => r.id),
  )
  return responses.map(value)
}

test('explicit switch, independent tool catalogs and default refusal of local calls', () => {
  for (const argv of [[local], [local, forbidden], [local, flag, forbidden]]) {
    const { status, stdout, stderr } = run(sample, argv)
    eq(status, 2)
    eq(stdout, '')
    assert(!stderr.includes(forbidden))
  }
  const [info, metadata, ...responses] = lines(sample)
  eq(Object.keys(info.result.capabilities), ['tools'])
  const { tools } = metadata.result
  eq(tools.length, 7)
  eq(new Set(tools.map((t) => t.name)), new Set(demo.map((r) => r.params.name)))
  for (const t of tools) {
    eq(t.inputSchema.additionalProperties, false)
    eq(t.annotations, {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    })
  }
  eq(responses.length, demo.length)
  for (const r of responses) value(r)
  const [publicInfo, catalog, ...refused] = lines(sample, ['src/mcp.mjs'])
  eq(publicInfo.result.serverInfo.name, 'fatepal-chart-lab')
  eq(catalog.result.tools.length, 12)
  assert(catalog.result.tools.every((x) => !x.name.startsWith('local_')))
  for (const r of refused) eq(r.error.code, -32602)
})

test('civil time distinguishes half-hour folds, gaps, fractional offsets and unchartable seconds', () => {
  const times = [
    ['2024-11-03T01:30', 'America/New_York'],
    ['2024-03-10T02:30', 'America/New_York'],
    ['2024-04-07T01:45', 'Australia/Lord_Howe'],
    ['2024-03-01T00:00', 'Asia/Kathmandu'],
    ['1901-01-01T00:00', 'Europe/Paris'],
  ]
  const results = batch(
    times.map(([local, timeZone]) => ['local_resolve_time', { local, timeZone }]),
  )
  eq(
    results.map((r) => r.status),
    ['fold', 'gap', 'fold', 'unique', 'unique'],
  )
  eq(
    results.map((r) => r.candidates.map((x) => x.chartOffset)),
    [[-4, -5], [], [11, 10.5], [5.75], [null]],
  )
  eq(
    results[0].candidates.map((v) => v.utc),
    ['2024-11-03T05:30:00Z', '2024-11-03T06:30:00Z'],
  )
  eq(results[3].candidates[0].utc, '2024-02-29T18:15:00Z')
  eq(results[4].candidates[0].offsetSeconds, 561)
  for (const r of results) assert(!('timeZone' in r) && !('local' in r))
})

test('optional named zones check both sides, preserve folds and never repair a gap', () => {
  const ny = {
    ...demo.find((r) => r.id === 6).params.arguments.input,
    timeZone: 'America/New_York',
  }
  const late = { ...ny, offset: -5 }
  const gap = { ...ny, date: '2024-03-10', time: '02:30' }
  const pair = { left: ny, right: late, system: 'western', chapter: 2, language: 'en' }
  const unique = { ...precise, timeZone: 'Asia/Kathmandu' }
  const rows = batch([
    ['local_chart', { input: ny }],
    ['local_chart', { input: late }],
    ['local_compare_chapter', pair],
    ['local_chapter', { input: unique, system: 'bazi', language: 'en', chapter: 5 }],
    ['local_relationship', { input: unique }],
    ['local_rule', { input: unique, system: 'ziwei', rule: 'water-stars' }],
    ['local_chart', { input: a }],
  ])
  for (const [i, r] of rows.slice(0, 2).entries()) {
    const check = r.zoneChecks.input
    eq([check.status, check.occurrence, check.count], ['fold', i + 1, 2])
    eq(rows[2].zoneChecks[i ? 'right' : 'left'], check)
    assert(!JSON.stringify(check).includes(ny.timeZone))
  }
  for (const r of rows.slice(3, 6)) eq(r.zoneChecks.input.status, 'unique')
  assert(!('zoneChecks' in rows[6]))
  const invalid = [
    ['local_chart', { input: gap }],
    ['local_chart', { input: { ...gap, offset: -5 } }],
    ['local_compare_chapter', { ...pair, right: gap }],
    ['local_compare_chapter', { ...pair, left: { ...ny, offset: -6 } }],
    ['local_rule', { input: { ...unique, offset: 5.5 }, system: 'bazi', rule: 'lu' }],
    [
      'local_relationship',
      { input: { ...a, date: '1901-01-01', timeZone: 'Europe/Paris', offset: 0.15 } },
    ],
    [
      'local_chapter',
      { input: { ...ny, timeZone: 'Test/Unknown' }, system: 'ziwei', chapter: 1, language: 'both' },
    ],
  ]
  const errors = lines(
    encode([init, ready, ...invalid.map(([n, v], j) => request(j + 2, n, v))]),
  ).slice(1)
  eq(errors.length, 7)
  for (const [i, { result: r }] of errors.entries()) {
    eq(r.isError, true)
    assert(!r.structuredContent)
    assert(!/New_York|Paris|Kathmandu|Test|Unknown|2024|1901/.test(r.content[0].text))
    assert.match(
      r.content[0].text,
      i < 3 ? /Gap/ : i < 6 ? /No supported candidate/ : /Unsupported zone/,
    )
  }
})

test('a named zone can require the exact time-zone database version used to resolve it', () => {
  const known = demo.find((r) => r.id === 6).params.arguments.input
  const [{ tzdb }] = batch([
    ['local_resolve_time', { local: '2021-11-07T01:30', timeZone: known.timeZone }],
  ])
  assert.match(tzdb, /^[0-9]{4}[a-z]{1,3}$/)
  const input = { ...known, requiredTzdb: tzdb }
  const wrong = { ...input, requiredTzdb: '0000a' }
  const [, ok, mismatch, second, missing, malformed] = lines(
    encode([
      init,
      ready,
      request(2, 'local_chart', { input }),
      request(3, 'local_chart', { input: wrong }),
      request(4, 'local_compare_chapter', {
        left: input,
        right: wrong,
        system: 'ziwei',
        chapter: 1,
        language: 'en',
      }),
      request(5, 'local_chart', { input: { ...a, requiredTzdb: tzdb } }),
      request(6, 'local_chart', { input: { ...known, requiredTzdb: 'any' } }),
    ]),
  )
  eq(value(ok).zoneChecks.input.tzdb, tzdb)
  for (const { result } of [mismatch, second]) {
    eq(result.isError, true)
    assert.match(result.content[0].text, /version mismatch/)
    assert(!result.structuredContent && !JSON.stringify(result).includes('0000a'))
  }
  assert.match(second.result.content[0].text, /^right/)
  eq(missing.error.code, -32602)
  eq(malformed.error.code, -32602)
})

test('cycle times and chart clocks are independent opt-ins and no fallback date is invented', () => {
  const args = [
    {},
    { includeClocks: true },
    { includeCycle: true },
    { includeCycle: true, includeClocks: true },
  ]
  const calls = args.map((opts) => ['local_chart', { input: a, ...opts }])
  const ny = demo.find((r) => r.id === 6).params.arguments
  const rows = batch([...calls, ['local_chart', { ...ny, includeCycle: true }]])
  for (const [i, opts] of args.entries()) {
    eq('cycle' in rows[i], !!opts.includeCycle)
    eq('clocks' in rows[i], !!opts.includeClocks)
    if (!opts.includeCycle) assert(!JSON.stringify(rows[i]).includes('2002-12-17'))
  }
  const { cycle } = rows[2]
  eq(cycle, rows[3].cycle)
  eq(cycle.status, 'CALCULATED')
  eq(
    [cycle.direction, cycle.firstCycle, cycle.startDate],
    ['forward', '癸未', '2002-12-17 09:37:00'],
  )
  eq(
    cycle.fields.map((v) => v.value),
    ['CALCULATED', cycle.version, true, cycle.startDate, cycle.firstCycle],
  )
  const missing = rows[4].cycle
  eq(missing.status, 'UNAVAILABLE')
  eq(missing.reason, 'PILLAR_TERM_BOUNDARY_MISMATCH')
  eq([missing.startDate, missing.direction, missing.firstCycle], [null, null, null])
  assert(!missing.fields.some((v) => v.pointer.includes('/startDate')))
})

test('summaries preserve clock choices, an unavailable onset and a real empty Life palace', () => {
  const ny = {
    ...a,
    date: '2021-11-07',
    time: '01:30',
    offset: -4,
    longitude: -74.006,
    latitude: 40.7128,
    midnight: true,
  }
  const leap = { ...a, date: '2024-02-29', time: '23:55', latitude: 30.25, midnight: true }
  const { solar, midnight, ...defaults } = precise
  const inputs = [ny, { ...ny, offset: -5 }, leap, { ...leap, midnight: false }, defaults]
  const rows = batch(inputs.map((input, i) => ['local_chart', { input, includeClocks: i < 2 }]))
  for (const [i, v] of rows.entries()) {
    const { instant, baziClock, ziweiClock, ziweiDate, ...summary } = chart(inputs[i]).summary
    eq(v.summary, summary)
    if (i < 2) eq(v.clocks, { instant, baziClock, ziweiClock, ziweiDate })
    else assert(!JSON.stringify(v).includes(inputs[i].date) && !('clocks' in v))
    assert(!('input' in v) && !('systems' in v))
    eq(v.western, { houseSystem: 'whole-sign', orb: 6 })
  }
  eq(rows[0].timing.onset.status, 'UNAVAILABLE')
  eq(rows[0].timing.termDifferences, ['month'])
  eq(rows[0].timing.chartTerms.month, '戊戌')
  eq(rows[0].timing.atInstant.month, '己亥')
  eq(rows[2].summary.lifeStars, '—')
  assert.notEqual(rows[2].summary.day, rows[3].summary.day)
  eq(rows[4].timing.clock, 'apparent-solar')
  eq(rows[4].timing.dayStartsAt, '00:00')
})

test('a one-second clock difference can cross the day and hour boundary', () => {
  const edge = { ...a, date: '2024-02-29', longitude: 123.097, latitude: 30.25, solar: true }
  const result = batch(
    ['22:59', '23:00', '23:01'].map((time) => ['local_chart', { input: { ...edge, time } }]),
  )
  eq(
    result.map((r) => r.timing.clockDeltaSeconds),
    [1, 1, 1],
  )
  eq(
    result.map((r) => r.timing.clockSplit),
    [
      { day: false, hour: false },
      { day: true, hour: true },
      { day: false, hour: false },
    ],
  )
})

test('every bilingual chapter preserves source text and ordered fields for a custom input', () => {
  const { systems } = chart(precise)
  const calls = [],
    originals = []
  for (const [system, row] of Object.entries(systems)) {
    const english = englishNotes(system, row)
    for (const [index, zh] of row.chapters.entries()) {
      calls.push([
        'local_chapter',
        { input: precise, system, chapter: index + 1, language: 'both' },
      ])
      originals.push({ row, zh, en: english.find((c) => c.id === zh.id) })
    }
  }
  eq(calls.length, 39)
  for (const [i, answer] of batch(calls).entries()) {
    const src = originals[i]
    eq(answer.id, src.zh.id)
    eq(answer.rule, src.zh.rule)
    eq('rule' in answer, src.row !== systems.bazi)
    eq(answer.root, 'systems.' + calls[i][1].system + '.chart')
    const used = new Set()
    for (const language of ['en', 'zh']) {
      const item = answer.readings[language],
        original = src[language]
      eq(item.title, original.title)
      eq(
        item.parts,
        original.parts?.map(({ name, text }) => ({ name, text })) ?? [
          { name: '', text: original.text },
        ],
      )
      eq(
        item.pointers.map((pointer) => ({ pointer, value: answer.fields[pointer] })),
        evidence(src.row, original),
      )
      if (item.byPart)
        eq(
          item.byPart.map((ids) => ids.map((j) => item.pointers[j])),
          original.parts.map((p) => p.ref),
        )
      item.pointers.forEach((p) => used.add(p))
    }
    eq(new Set(Object.keys(answer.fields)), used)
    assert(!JSON.stringify(answer).includes(precise.date))
  }
})

test('selected comparisons expose only requested fields and can keep identical prose', () => {
  const requests = [
    { system: 'bazi', chapter: 4, language: 'en' },
    { system: 'ziwei', chapter: 1, language: 'zh' },
    { system: 'western', chapter: 13, language: 'both' },
  ]
  const source = readingComparison(a, b)
  const results = batch(requests.map((v) => ['local_compare_chapter', { left: a, right: b, ...v }]))
  eq(results[0].readings.en.kind, 'evidence-only')
  for (const [i, answer] of results.entries()) {
    const { system, chapter, language } = requests[i]
    const original = source.chapters.find((c) => c.system === system && c.number === chapter)
    const expected = {}
    eq(answer.changedInputs, ['time'])
    const keys = language === 'both' ? ['zh', 'en'] : [language]
    eq(Object.keys(answer.readings), keys)
    for (const k of keys) {
      eq(answer.readings[k], original[k])
      for (const side of ['left', 'right']) {
        for (const p of original[k][side].pointers) {
          const row = (expected[p] ??= {})
          row[side] = source.fields[system][p][side]
        }
      }
    }
    eq(answer.fields, expected)
    assert(!('left' in answer) && !('right' in answer))
  }
})

test('the relationship rule keeps secondary links, duplicate branch roles and unknown hours', () => {
  const inputs = [
    a,
    b,
    { ...a, date: '1995-06-04', time: '21:37' },
    { date: a.date, gender: a.gender },
  ]
  const values = batch(inputs.map((input) => ['local_relationship', { input }]))
  eq(
    values.map((r) => r.rule.ruleId),
    ['day-hour-no-link', 'day-hour-clash', 'day-hour-combination-month-clash', 'hour-unknown'],
  )
  eq(
    values[2].selected.map((v) => v.pointer),
    ['/interactions/3/id', '/interactions/1/id'],
  )
  eq(
    values[2].other.map((v) => v.pointer),
    ['/interactions/6/id'],
  )
  eq(values[3].rule.evidence.at(-1).value, null)
  eq(values[3].english.question, null)
  for (const [i, r] of values.entries()) {
    const full = relationshipReading(inputs[i])
    eq(r.rule, full.rule)
    eq(r.english, full.english)
    assert(!('basis' in r) && !('compactEnglish' in r))
    assert(!JSON.stringify(r).includes(inputs[i].date))
  }
})

test('rule statuses, precision, temporary observations and source paths stay distinct', () => {
  const years = ['favorable', 'difficult', 'favorable'].map((outcome, i) => ({
    age: 20 + i,
    outcome,
  }))
  const cases = [
    ['bazi', 'food'],
    ['ziwei', 'lu-horse'],
    ['western', 'grand-trine'],
    ['ziwei', 'return-in-glory'],
    ['ziwei', 'return-in-glory', { youthSetback: true }],
    ['ziwei', 'return-in-glory', { youthSetback: false }],
    ['ziwei', 'return-in-glory'],
    ['ziwei', 'water-stars'],
    ['ziwei', 'water-stars', { yearOutcomes: years }],
    ['ziwei', 'water-stars'],
  ]
  const results = batch(
    cases.map(([system, rule, observations]) => [
      'local_rule',
      { input: precise, system, rule, observations },
    ]),
  )
  eq(
    results.map((x) => x.result.status),
    [
      'review',
      'matched',
      'miss',
      'needs-input',
      'matched',
      'miss',
      'needs-input',
      'needs-input',
      'matched',
      'needs-input',
    ],
  )
  const reader = createLocalRuleReader(precise)
  for (const [i, v] of results.entries()) {
    eq(v, reader.read(...cases[i]))
    assert(!JSON.stringify(v).includes('"outcome"') && !JSON.stringify(v).includes(precise.date))
  }
  reader.close()
  eq(results[0].evidence.basis, 'input')
  assert(results[1].evidence.failedChecks.length > 0)
  eq(results[2].evidence.root.document, 'openfate-western-natal/1')
  eq(results[7].evidence.fields, [])
})

test('reject extra fields, invalid dates and malformed observations without reflecting values', () => {
  const chartArgs = [
    null,
    [],
    { ...a, name: forbidden },
    { ...a, file: forbidden },
    { ...a, date: '1900-01-01' },
    { ...a, date: '2099-02-01' },
    { ...a, date: '2023-02-29' },
    { ...a, time: '24:00' },
    { ...a, time: '5:30' },
    { ...a, gender: 'other' },
    { ...a, offset: 5.751 },
    { ...a, offset: -13 },
    { ...a, latitude: 90 },
    { ...a, longitude: -181 },
    { ...a, solar: 1 },
    { ...a, midnight: null },
    { ...a, timeZone: forbidden },
    { ...a, ['__proto__']: { name: forbidden } },
    { ...a, constructor: forbidden },
  ]
  const invalid = chartArgs.map((input) => ['local_chart', { input }])
  const row = { age: 19, outcome: 'difficult' }
  for (const observations of [
    { yearOutcomes: [row, row] },
    { yearOutcomes: [{ ...row, name: forbidden }] },
    { yearOutcomes: [{ age: 151, outcome: forbidden }] },
    { youthSetback: false },
    {},
    null,
  ])
    invalid.push(['local_rule', { input: a, system: 'ziwei', rule: 'water-stars', observations }])
  invalid.push(
    ['local_chart', { input: a, path: forbidden }],
    ['local_chart', { input: a, includeCycle: 1 }],
    ['local_chart', { input: a, includeClocks: 'true' }],
    ['local_relationship', { input: { date: '2024-02-30', gender: 'female' } }],
    ['local_relationship', { input: { date: a.date, gender: a.gender, latitude: 0 } }],
    ['local_catalog', { system: 'constructor' }],
    ['local_resolve_time', { local: '2023-02-29T00:00', timeZone: 'UTC' }],
    ['local_compare_chapter', { left: a, right: b, system: 'bazi', chapter: 14, language: 'en' }],
    ['local_chapter', { input: a, system: 'ziwei', chapter: 0, language: 'en' }],
    [
      'local_rule',
      { input: a, system: 'bazi', rule: 'food', observations: { youthSetback: false } },
    ],
    [forbidden, { input: a }],
  )
  const denied = invalid.map(([name, args], i) => request(i + 2, name, args))
  const after = [
    request(80, 'local_rule', { input: a, system: 'bazi', rule: forbidden }),
    request(81, 'local_resolve_time', { local: '2024-04-01T10:00', timeZone: 'Test/' + forbidden }),
    request(82, 'local_chart', { input: a }),
  ]
  const [_, ...answers] = lines(encode([init, ready, ...denied, ...after]))
  eq(answers.length, denied.length + after.length)
  for (const r of answers.slice(0, denied.length)) eq(r.error.code, -32602)
  for (const r of answers.slice(-3, -1)) {
    eq(r.result.isError, true)
    assert(!('structuredContent' in r.result))
  }
  eq(value(answers.at(-1)).summary.pillars, '乙亥 壬午 丁丑 乙巳')
})

test('a bounded stream recovers after malformed, duplicated or oversized frames', () => {
  const action = request(8, 'local_chart', { input: a })
  const duplicate = JSON.stringify(action).replace(
    '"date":',
    '"d\\u0061te":"' + forbidden + '","date":',
  )
  const invalid = [
    action,
    init,
    action,
    ready,
    init,
    '{' + forbidden,
    duplicate,
    '['.repeat(25) + ']'.repeat(25),
    'x'.repeat(130000) + JSON.stringify(action),
    { jsonrpc: '2.0', id: 3, method: 'resources/read', params: { uri: forbidden } },
    { jsonrpc: '2.0', id: 4, method: 'tools/call', params: { ...action.params, path: forbidden } },
  ]
  const input = Buffer.concat([
    Buffer.from(encode(invalid)),
    Buffer.from([0xff, 10]),
    Buffer.from(JSON.stringify(action)),
  ])
  const rows = lines(input)
  eq(
    rows.map((r) => r.error?.code ?? r.id),
    [-32600, 1, -32600, -32600, -32700, -32600, -32600, -32600, -32601, -32602, -32700, 8],
  )
  eq(value(rows.at(-1)).summary.pillars, '乙亥 壬午 丁丑 乙巳')
})
