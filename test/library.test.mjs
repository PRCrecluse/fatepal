import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { citation, resource, inputCheck, summarize, fields } from '../src/library.mjs'
import { topics, cases } from '../src/cases.mjs'
import { chart, matching } from '../src/index.mjs'

const load = (name) =>
  readFileSync('data/' + name + '.jsonl', 'utf8')
    .trim()
    .split('\n')
    .map(JSON.parse)
const pairs = load('pairs'),
  checks = load('checks/cases')

test('public record links include the exact fragment for each of 216 IDs and three languages', () => {
  for (const row of [...pairs, ...checks]) {
    const c = citation(row.id)
    const sub = row.synthetic ? 'data/four-pillars/' : 'data/'
    assert.deepEqual(resource(c.resource).fixture, row)
    assert.equal(c.url, c.translations.en)
    for (const [lang, path] of Object.entries({ en: '', 'zh-CN': 'zh-cn/', 'zh-TW': 'zh-tw/' })) {
      assert.equal(
        c.translations[lang],
        'https://prcrecluse.github.io/fatepal/' + path + sub + '#' + row.id,
      )
    }
  }
})

test('all 126 group counts use exact same-version field differences', () => {
  const summary = resource('fatepal://library/field-counts')
  assert.equal(fields.length, 18)
  for (const [topic] of topics) {
    const subset = pairs.filter((r) => r.topic === topic)
    const matching = summary.results.find((o) => o.topic === topic)
    for (const field of fields) {
      const result = summarize(topic, field)
      const diff = (row) => JSON.stringify(row.left[field]) !== JSON.stringify(row.right[field])
      assert.equal(result.compared, 24)
      assert.deepEqual(
        result.changed,
        subset.filter(diff).map((r) => r.id),
      )
      assert.deepEqual(
        result.unchanged,
        subset.filter((r) => !diff(r)).map((r) => r.id),
      )
      assert.equal(result.changedCount, matching.changed[field])
      assert.equal(result.sample?.id, result.changed[0])
    }
  }
  assert.throws(() => summarize('minutes', 'unknown'))
  assert.throws(() => summarize('unknown', 'day'))
})

test('input tests retain empty strings and distinguish skipped checks from failures', () => {
  for (const fixture of checks) {
    const { expected } = inputCheck(fixture.id)
    assert.deepEqual(
      expected.filter((i) => i.status === 'fail').map((i) => i.rule),
      fixture.failed,
    )
    assert.deepEqual(
      expected.filter((i) => i.status === 'skip').map((i) => i.rule),
      fixture.skipped,
    )
    assert.equal(expected.length, fixture.failed.includes('format') ? 1 : 6)
  }
  assert.equal(inputCheck('FP-044').expected.find((o) => o.rule === 'day_hour').expected, '甲子')
  assert.throws(() => inputCheck('FP-049'))
})

test('MCP library reads only published resources and returns structured test results', () => {
  const base = readFileSync('examples/library.jsonl', 'utf8')
  const invalid = [
    'fatepal://pairs/FPX-999',
    'fatepal://checks/FP-000',
    'fatepal://library/extra',
    'fatepal://pairs/FPX-001/extra',
  ].map((uri, i) => ({ id: 8 + i, method: 'resources/read', params: { uri } }))
  const extra = [
    ...invalid,
    { id: 12, method: 'resources/read', params: {} },
    {
      id: 13,
      method: 'tools/call',
      params: { name: 'input_check_case', arguments: { id: 'FP-001', input: 'ignored' } },
    },
    {
      id: 14,
      method: 'tools/call',
      params: { name: 'summarize_changes', arguments: { topic: 'minutes', field: 'unknown' } },
    },
  ]
  const proc = spawnSync(process.execPath, ['src/mcp.mjs'], {
    encoding: 'utf8',
    input: base + '\n' + extra.map((o) => JSON.stringify({ jsonrpc: '2.0', ...o })).join('\n'),
  })
  assert.equal(proc.status, 0, proc.stderr)
  const results = proc.stdout.trim().split('\n').map(JSON.parse)
  const r = (id) => results.find((o) => o.id === id)
  assert.equal(results.length, 14)
  assert.equal(r(1).result.serverInfo.version, '1.5.0')
  assert.equal(r(2).result.resources.length, 6)
  assert.equal(r(3).result.resourceTemplates.length, 3)
  assert.equal(r(4).result.structuredContent.changedCount, 5)
  assert.equal(r(5).result.structuredContent.fixture.pillars[1], '')
  assert.deepEqual(JSON.parse(r(6).result.contents[0].text).fixture, pairs[98])
  assert.deepEqual(JSON.parse(r(7).result.contents[0].text).fixture, checks[30])
  for (const { id } of invalid) assert.equal(r(id).error.code, -32002)
  for (const id of [12, 13, 14]) assert.equal(r(id).error.code, -32602)
})

test('only affirmative rule states appear in matches across the three systems', () => {
  const { systems } = chart(cases[0].b)
  for (const [name, id, state] of [
    ['bazi', 'dominant-wood', 'review'],
    ['ziwei', 'return-in-glory', 'needs-input'],
    ['western', 'grand-trine', 'miss'],
  ]) {
    const group = systems[name]
    assert.equal(group.patterns.find((p) => p.id === id).status, state)
    assert(!matching(group).includes(id))
    const positive = name === 'bazi' ? 'match' : 'matched'
    assert.deepEqual(
      matching(group),
      group.patterns
        .filter((r) => r.status === positive)
        .map((r) => r.id)
        .sort(),
    )
  }
})
