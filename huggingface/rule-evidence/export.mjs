// Stream exactly the archived pairs. Never read user input, a custom chart or other experiments.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { once } from 'node:events'

if (process.argv.length !== 3) throw Error('Pass the local project directory.')
const base = resolve(process.argv[2])
const load = p => import(pathToFileURL(resolve(base, p)).href)
const file = p => readFileSync(resolve(base, p), 'utf8')
const { createPatternLookup } = await load('src/pattern-evidence.mjs')
const { chart, appVersion } = await load('src/index.mjs')
const { cases } = await load('src/cases.mjs')
const rules = JSON.parse(file('data/rules.json'))
const pairs = file('data/pairs.jsonl').trimEnd().split('\n').map(JSON.parse)
const lookup = createPatternLookup()
const sha = value => createHash('sha256').update(value).digest('hex')
const systems = ['bazi', 'ziwei', 'western']
assert.equal(appVersion, '1.5.0')
assert.equal(cases.length, 168)
assert.equal(pairs.length, 168)
assert.equal(rules.length, 147)
const key = r => r.system + '/' + r.id
assert.equal(new Set(rules.map(key)).size, rules.length)

for (const [i, pair] of pairs.entries()) {
  const id = 'FPX-' + String(i + 1).padStart(3, '0')
  assert.equal(pair.id, id)
  assert.equal(pair.version, '1.0.0')
  for (const k of Object.keys(cases[i])) assert.deepEqual(cases[i][k], pair[k])
  for (const side of ['a', 'b']) {
    const report = chart(pair[side])
    const summary = pair[side === 'a' ? 'left' : 'right']
    assert.deepEqual(report.summary, summary)
    const roots = {}
    const rows = []
    for (const system of systems) {
      const src = report.systems[system].patterns
      const catalog = rules.filter(r => r.system === system)
      assert.deepEqual(src.map(r => r.id).sort(), catalog.map(r => r.id).sort())
      const doc = lookup(id, side, system, catalog[0].id, '--root')
      const raw = JSON.stringify(doc, null, 2) + '\n'
      const rootHash = sha(raw)
      roots[system] = { sha256: rootHash, raw }
      for (const rule of catalog) {
        const { result, evidence: e } = lookup(id, side, system, rule.id)
        assert.deepEqual(result, src.find(r => r.id === rule.id))
        assert.equal(result.name, rule.name)
        assert.equal(e.root.sha256, rootHash)
        assert.equal(e.input.resource, 'fatepal://pairs/' + id)
        assert.equal(e.input.pointer, '/fixture/' + side)
        assert.equal(e.replay, ['node src/cli.mjs case-rule', id, side, system, rule.id].join(' '))
        assert.equal(e.root.command, e.replay + ' --root')
        assert.equal(['match', 'matched'].includes(result.status), summary[system + 'Matches'].includes(rule.id))
        const pointers = new Set()
        for (const {pointer, value} of e.fields) {
          assert(!pointers.has(pointer))
          pointers.add(pointer)
          const actual = pointer.slice(1).split('/').reduce((o, p) => {
            const k = p.replaceAll('~1', '/').replaceAll('~0', '~')
            assert(Object.hasOwn(o, k))
            return o[k]
          }, doc)
          assert.deepEqual(actual, value)
        }
        rows.push({system, rule: rule.id, document: e.root.document, basis: e.basis,
          scope: e.scope, fields: e.fields, replay: e.replay, result_json: JSON.stringify(result)})
      }
    }
    const line = JSON.stringify({id, side, roots, timing: report.timingAudit, rows}) + '\n'
    if (!process.stdout.write(line)) await once(process.stdout, 'drain')
  }
}
