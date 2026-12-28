import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { chart, evidence } from '../src/index.mjs'
import { cases } from '../src/cases.mjs'
import { createPatternLookup } from '../src/pattern-evidence.mjs'
import { resource } from '../src/library.mjs'

const read = createPatternLookup()
const args = (system, rule) => ['FPX-001', 'a', system, rule]
const capture = (program, input) =>
  execFileSync(process.execPath, program, { input, encoding: 'utf8' })
const sha = (value) => createHash('sha256').update(value).digest('hex')

test('the public side, CLI document and natal references reproduce the MCP result', () => {
  const params = { id: 'FPX-001', side: 'a', system: 'ziwei', rule: 'lights-together' }
  const calls = [
    ['initialize', { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'test', version: '1' } }],
    ['tools/list', {}],
    ['tools/call', { name: 'explain_pattern', arguments: params }],
    ['tools/call', { name: 'explain_pattern', arguments: { ...params, youthSetback: true } }],
  ]
  const lines = calls.map(([method, params], i) =>
    JSON.stringify({ jsonrpc: '2.0', id: i + 1, method, params }),
  )
  lines.splice(1, 0, JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }))
  const out = capture(['src/mcp.mjs'], lines.join('\n') + '\n').trim().split('\n').map(JSON.parse)
  const tool = out[1].result.tools.find((t) => t.name === 'explain_pattern')
  assert.deepEqual(tool.inputSchema.required, Object.keys(params))
  assert.equal(tool.inputSchema.additionalProperties, false)
  assert.equal(out[3].error.code, -32602)
  const answer = out[2].result.structuredContent
  assert.deepEqual(answer, JSON.parse(out[2].result.content[0].text))
  const e = answer.evidence
  assert.equal(e.input.resource, answer.citation.resource)
  assert.equal(e.input.pointer, '/fixture/a')
  assert.deepEqual(resource(e.input.resource).fixture.a, cases[0].a)
  assert.equal(e.root.document, 'openfate-ziwei-natal/1')
  assert.equal(e.replay, 'node src/cli.mjs case-rule FPX-001 a ziwei lights-together')
  assert.equal(e.root.command, e.replay + ' --root')
  const program = ['src/cli.mjs', 'case-rule', ...args('ziwei', 'lights-together')]
  const replay = JSON.parse(capture(program))
  assert.deepEqual(replay.evidence, e)
  assert.deepEqual(replay.result, answer.result)
  const bytes = capture([...program, '--root'])
  assert.equal(sha(bytes), e.root.sha256)
  assert.equal(answer.result.status, 'miss')
  assert.deepEqual(e.fields, [
    { pointer: '/palaces/0/name', value: '命宮' },
    { pointer: '/palaces/4/majorStars/0/name', value: '太陽' },
    { pointer: '/palaces/6/majorStars/1/name', value: '太陰' },
  ])
  assert.deepEqual(evidence({ chart: JSON.parse(bytes) }, {
    refs: e.fields.map((field) => field.pointer),
  }), e.fields)
})

test('BaZi checks cite only the input actually consumed by the atlas', () => {
  const hit = read(...args('bazi', 'hurting'))
  assert.equal(hit.result.status, 'match')
  assert.equal(hit.evidence.basis, 'input')
  assert.deepEqual(hit.evidence.fields, [{ pointer: '/fourPillars', value: '甲辰 丙寅 癸亥 甲子' }])
  assert.equal(read('FPX-001', 'b', 'bazi', 'dominant-wood').result.status, 'review')
  assert.equal(read(...args('bazi', 'officer')).result.status, 'outside')
})

test('no observation is invented when a Zi Wei pattern needs more input', () => {
  const water = read(...args('ziwei', 'water-stars'))
  assert.equal(water.result.status, 'needs-input')
  assert.equal(water.evidence.basis, 'none')
  assert.deepEqual(water.evidence.fields, [])
  const glory = read(...args('ziwei', 'return-in-glory'))
  assert.equal(glory.result.status, 'needs-input')
  assert(glory.evidence.fields.length > 0)
  assert.equal(read(...args('ziwei', 'brocade')).result.status, 'matched')
})

test('Western failed candidates use full longitude precision, including closest checks', () => {
  const x = read(...args('western', 'grand-trine'))
  assert.equal(x.result.status, 'miss')
  assert.equal(x.result.instances.length, 0)
  const edge = x.result.closest.checks[0]
  const value = (p) => x.evidence.fields.find((v) => v.pointer === p).value
  const [a, b] = edge.refs.map(value)
  const d = Math.abs(a - b)
  assert.equal(edge.separation, Math.min(d, 360 - d))
  assert.notEqual(a, chart(cases[0].a).systems.western.chart.positions[1].longitude)
  const y = read(...args('western', 'sign-stellium'))
  assert.equal(y.result.status, 'matched')
  assert(y.evidence.fields.every((f) => f.pointer.endsWith('/sign')))
  assert.equal(read(...args('western', 'bowl')).evidence.fields.length, 10)
})

test('every rule resolves on a public side and mutations cannot cross calls', () => {
  const report = chart(cases[0].a)
  for (const [system, row] of Object.entries(report.systems)) {
    const root = read(...args(system, row.patterns[0].id), '--root')
    for (const original of row.patterns) {
      const result = read(...args(system, original.id))
      assert.deepEqual(result.result, original)
      assert.equal(result.evidence.root.sha256, sha(JSON.stringify(root, null, 2) + '\n'))
      for (const field of result.evidence.fields)
        assert.deepEqual(evidence({ chart: root }, { refs: [field.pointer] })[0], field)
    }
  }
  const query = args('ziwei', 'lights-together')
  const stable = read(...query)
  const changed = read(...query)
  changed.result.status = 'matched'
  changed.evidence.fields[0].value = 'changed'
  read(...query, '--root').palaces[0].name = 'changed'
  assert.deepEqual(read(...query), stable)
  for (const bad of [['FPX-000', 'a', 'bazi', 'hurting'], ['FPX-001', 'z', 'bazi', 'hurting'],
    args('unknown', 'other'), args('ziwei', 'lights-together extra'), [...query, 'extra']])
    assert.throws(() => read(...bad))
  assert.deepEqual(read(...query), stable)
})
