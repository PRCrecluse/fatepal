import fs from 'node:fs'
import assert from 'node:assert/strict'
import { chart, compare, resolveZone, version } from '../src/index.mjs'
import { cases, topics, example } from '../src/cases.mjs'
const check = process.argv.includes('--check')
function out(path, text) {
  if (check)
    assert.equal(
      fs.readFileSync(path, 'utf8') === text,
      true,
      path + ' differs. Run npm run data and inspect the changes.',
    )
  else fs.writeFileSync(path, text)
}
const expected = {
  rollover: ['midnight', 'day', 'instant', 'ascendant', 'sun', 'hour'],
  solar: ['solar', 'baziClock', 'instant', 'ascendant', 'sun'],
  fold: ['offset', 'instant', 'pillars', 'ziweiClock'],
  hour: ['time', 'hour', 'day', 'ziweiDate'],
  minutes: ['time', 'ascendant', 'day', 'hour'],
  latitude: ['latitude', 'ascendant', 'instant', 'pillars', 'sun', 'moon', 'midheaven'],
  longitude: ['longitude', 'midheaven', 'instant', 'pillars', 'sun', 'moon'],
}
const rows = []
const summary = []
const fields = ['day', 'hour', 'lifeStars', 'ascendant', 'ascendantSign', 'midheaven']
const content = [
  '# FatePal comparison index · ' + version,
  '',
  'Each pair changes one input. Values are outputs of the pinned implementations. A zero count applies only to these fixtures. No population or prediction claim is implied.',
  '',
  'Read [how the pairs were built](../data/README.md) or download [the JSON Lines file](../data/pairs.jsonl). Recompute a row with `node src/cli.mjs case FPX-001`, replacing the case ID.',
  '',
  '## Results by field',
  '',
  '| Group | Pairs | Day pillar | Hour pillar | Life stars | ASC degree | ASC sign | MC degree |',
  '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
]
const detail = []
for (const [topic, name, zh] of topics) {
  const group = cases.filter((p) => p.topic === topic)
  detail.push(
    '',
    '## ' + name + ' · ' + zh,
    '',
    '[Read the calculation guide](' + group[0].guide + ')',
    '',
    '| Case | Local date and time A | Field | A → B | Day | Hour | Ascendant longitude |',
    '| --- | --- | --- | --- | --- | --- | --- |',
  )
  const counts = Object.fromEntries(fields.map((k) => [k, 0]))
  for (const c of group) {
    const { a, b, zone, id } = c
    const result = compare(a, b)
    const [input, change, ...stay] = expected[topic]
    assert.deepEqual(result.changedInputs, [input], id)
    assert(result.changed.includes(change), id + ' ' + change)
    for (const k of stay) assert(result.stable.includes(k), id + ' ' + k)
    if (zone) {
      const r = resolveZone(a, zone)
      assert.equal(r.status, 'fold')
      assert.deepEqual(
        r.candidates.map((t) => t.chartOffset),
        [a.offset, b.offset],
        id,
      )
      assert.deepEqual(
        r.candidates.map((t) => Date.parse(t.utc)),
        [result.left, result.right].map((t) => Date.parse(t.instant)),
      )
    }
    for (const k of fields) if (result.changed.includes(k)) counts[k]++
    rows.push({ ...c, ...result })
    const diff = (u, v) => (u === v ? String(u) : u + ' → ' + v)
    const val = (k) => diff(result.left[k], result.right[k])
    detail.push(
      '| ' +
        [
          id,
          a.date + ' ' + a.time + (zone ? ' ' + zone : ''),
          input,
          diff(a[input], b[input]),
          val('day'),
          val('hour'),
          val('ascendant'),
        ].join(' | ') +
        ' |',
    )
  }
  summary.push({ topic, pairs: group.length, changed: counts })
  content.push('| ' + [name, group.length, ...Object.values(counts)].join(' | ') + ' |')
}
assert.equal(new Set(rows.map((r) => r.id)).size, 168)
assert.equal(new Set(rows.map((r) => JSON.stringify([r.a, r.b]))).size, 168)
out('data/pairs.jsonl', rows.map((r) => JSON.stringify(r)).join('\n') + '\n')
out('data/summary.json', JSON.stringify(summary, null, 2) + '\n')
out('docs/cases.md', content.concat(detail).join('\n') + '\n')

const rules = []
const md = [
  '# Pattern lookup · 规则索引',
  '',
  'Choose a system and rule ID. Run `node src/cli.mjs rule bazi hurting examples/leap-day.json` for the full evidence. Results such as `review` and `needs-input` are kept distinct from matches.',
  '',
  'The names and groupings below follow the [OpenFate releases](../NOTICE.md). This is a catalog of implemented conditions, not a list of predictions.',
  '',
]
for (const [system, row] of Object.entries(chart(example).systems)) {
  md.push(
    '## ' + system + ' · ' + row.patterns.length,
    '',
    '| ID | Name | Group |',
    '| --- | --- | --- |',
  )
  for (const p of row.patterns) {
    const r = {
      system,
      id: p.id,
      name: p.name,
      group: p.group || p.family,
      aliases: [p.english, ...(p.aliases || [])].filter(Boolean),
    }
    rules.push(r)
    md.push(
      '| `' +
        r.id +
        '` | ' +
        [r.name, ...r.aliases].join(' · ').replaceAll('|', '／') +
        ' | ' +
        r.group +
        ' |',
    )
  }
  md.push('')
}
assert.equal(new Set(rules.map((p) => p.system + '/' + p.id)).size, 147)
out('data/rules.json', JSON.stringify(rules, null, 2) + '\n')
out('docs/rules.md', md.join('\n'))
console.log(check ? 'Verified' : 'Generated', rows.length, 'paired cases and', rules.length, 'rules.')
