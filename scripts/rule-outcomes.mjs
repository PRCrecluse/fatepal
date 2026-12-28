// 168 paired inputs × 147 rules. Calculate full statuses before grouping them.
import { readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { cases } from '../src/cases.mjs'
import { chart, version } from '../src/index.mjs'
const file = (f) => new URL('../data/' + f, import.meta.url)
const read = (f) => readFileSync(file(f), 'utf8')
const dataset = 'rule-outcomes.json'
const symbols = { a: 'match', b: 'matched', x: 'outside', n: 'miss', r: 'review', u: 'needs-input' }
const code = Object.fromEntries(Object.entries(symbols).map(([k, v]) => [v, k]))
const isHit = (v) => v === 'match' || v === 'matched'
export const key = (system, id) => system + '/' + id

export function calculate() {
  const index = JSON.parse(read('rule-index.json'))
  const rules = index.rules.map((r) => key(r.system, r.id))
  const inputs = read('pairs.jsonl').trim().split('\n').map(JSON.parse)
  const rows = cases.map((pair, i) => {
    const { id, topic } = pair
    assert.equal(inputs[i].id, id)
    const row = { id, topic }
    for (const side of ['a', 'b']) {
      assert.deepEqual(inputs[i][side], pair[side])
      const { systems } = chart(pair[side])
      row[side] = index.rules
        .map((r) => {
          const found = systems[r.system].patterns.find((p) => p.id === r.id)
          assert.equal(found.name, r.title.zhHant)
          const value = code[found.status]
          assert(value)
          return value
        })
        .join('')
    }
    return row
  })
  return {
    format: 'fatepal-rule-outcomes/1',
    version,
    credit: index.credit,
    license: index.license,
    encoding:
      'Each character in a or b represents the unmodified status at the same zero-based position in rules. Decode it using symbols.',
    symbols,
    rules,
    rows,
  }
}

export function unpack(data) {
  assert.equal(data.format, 'fatepal-rule-outcomes/1')
  assert.deepEqual(data.symbols, symbols)
  assert.equal(data.rules.length, 147)
  assert.equal(new Set(data.rules).size, data.rules.length)
  assert.deepEqual(
    data.rows.map(({ id, topic }) => [id, topic]),
    cases.map(({ id, topic }) => [id, topic]),
  )
  const records = []
  for (const { id, topic, a, b } of data.rows) {
    assert.equal(a.length, data.rules.length)
    assert.equal(b.length, data.rules.length)
    data.rules.forEach((k, i) => {
      const [system, rule] = k.split('/')
      const left = symbols[a[i]],
        right = symbols[b[i]]
      assert(left && right)
      records.push({
        id,
        topic,
        system,
        rule,
        a: left,
        b: right,
        changed: left !== right,
        matchChanged: isHit(left) !== isHit(right),
      })
    })
  }
  const diff = records.filter((r) => r.changed)
  assert.equal(records.length, 24696)
  assert.equal(diff.length, 455)
  assert.equal(diff.filter((r) => !r.matchChanged).length, 41)
  assert.equal(new Set(diff.map((r) => r.id)).size, 63)
  return records
}

export function loadOutcomes() {
  const data = JSON.parse(read(dataset))
  return { data, records: unpack(data) }
}

export function serialize(data) {
  const { rows, ...meta } = data
  return (
    JSON.stringify(meta, null, 2).slice(0, -2) +
    ',\n  "rows": [\n' +
    rows.map((r) => '    ' + JSON.stringify(r)).join(',\n') +
    '\n  ]\n}\n'
  )
}

export function run(args) {
  if (args.length !== 1) throw Error('Use --check, --write, FPX-001 or system/rule-id.')
  const [op] = args
  if (['--check', '--write'].includes(op)) {
    const data = calculate(),
      records = unpack(data),
      text = serialize(data)
    if (op === '--write') writeFileSync(file(dataset), text)
    else
      assert(
        read(dataset) === text,
        'Rule outcomes have changed. Review the dataset before updating it.',
      )
    return {
      pairs: data.rows.length,
      rules: data.rules.length,
      outcomes: records.length * 2,
      changes: records.filter((x) => x.changed).length,
    }
  }
  const { data, records } = loadOutcomes()
  if (!data.rules.includes(op) && !data.rows.some((r) => r.id === op))
    throw Error('Expected an existing FPX ID or system/rule-id.')
  const rows = records.filter((r) => r.id === op || key(r.system, r.rule) === op)
  return { scope: op, comparisons: rows.length, changes: rows.filter((r) => r.changed) }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    console.log(JSON.stringify(run(process.argv.slice(2)), null, 2))
  } catch (e) {
    console.error(e.message)
    process.exitCode = 1
  }
}
