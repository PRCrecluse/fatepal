// Run from any directory. Read the frozen pairs and recalculate both clock conventions.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { appVersion, compare, timingAudit, version } from '../../src/index.mjs'

const source = new URL('../../data/pairs.jsonl', import.meta.url)
const sourceHash = 'a53318b5febfc01f37f97406bf299eb55457762cf7c7b1a2d6975d7fececacb5'
const lines = readFileSync(source, 'utf8')
assert.equal(createHash('sha256').update(lines).digest('hex'), sourceHash)
const pairs = lines.trim().split('\n').map(JSON.parse)
const topics = ['rollover', 'fold', 'hour', 'minutes', 'latitude', 'longitude']
const included = pairs.filter((p) => p.topic !== 'solar')
const fields = Object.keys(pairs[0].left)
const study = '1.0.0'
assert.equal(included.length, 144)
assert.equal(fields.length, 18)
const mode = process.argv.slice(2)
const requested = mode.length === 1 && included.find((p) => p.id === mode[0])
if (!(requested || !mode.length || (mode.length === 1 && mode[0] === '--write'))) {
  console.error(
    'Use no argument to verify, --write to regenerate, or FPX-001…024 / FPX-049…168 for one case.',
  )
  process.exit(1)
}

function calculate({ id, topic, zone, a, b, changedInputs, left, right, changed }) {
  assert.equal(changedInputs.length, 1)
  assert.equal(a.solar, false)
  assert.equal(b.solar, false)
  const civil = compare(a, b)
  for (const [k, v] of Object.entries({ changedInputs, left, right, changed }))
    assert.deepEqual(civil[k], v, id + ' ' + k)
  const solar = compare({ ...a, solar: true }, { ...b, solar: true })
  assert.deepEqual(solar.changedInputs, changedInputs)
  for (const key of ['left', 'right']) {
    for (const field of [
      'instant',
      'sun',
      'moon',
      'ascendant',
      'ascendantSign',
      'midheaven',
      'westernMatches',
    ])
      assert.deepEqual(civil[key][field], solar[key][field], id + ' ' + field)
  }
  const pack = ({ left, right, changed }) => ({ left, right, changed })
  return {
    id,
    study,
    topic,
    zone,
    a,
    b,
    variable: changedInputs[0],
    civil: pack(civil),
    solar: pack(solar),
    civilOnly: changed.filter((k) => !solar.changed.includes(k)),
    solarOnly: solar.changed.filter((k) => !changed.includes(k)),
  }
}

function count(group, k) {
  const both = group.filter(
    (r) => r.civil.changed.includes(k) && r.solar.changed.includes(k),
  ).length
  const civilOnly = group.filter((r) => r.civilOnly.includes(k)).length
  const solarOnly = group.filter((r) => r.solarOnly.includes(k)).length
  return {
    civil: both + civilOnly,
    solar: both + solarOnly,
    civilOnly,
    solarOnly,
    both,
    neither: group.length - both - civilOnly - solarOnly,
  }
}
function csv(value) {
  const str = String(value ?? '')
  return /[",\r\n]/.test(str) ? '"' + str.replaceAll('"', '""') + '"' : str
}
if (requested) console.log(JSON.stringify(calculate(requested), null, 2))
else {
  const cases = included.map(calculate)
  const summary = {
    study,
    appVersion,
    chartPairs: version,
    sourceHash,
    caseCount: cases.length,
    excluded: {
      topic: 'solar',
      reason: 'A and B already compare civil time with apparent solar time.',
      count: pairs.length - cases.length,
    },
    groups: topics.map((topic) => {
      const group = cases.filter((p) => p.topic === topic)
      assert.equal(group.length, 24)
      return {
        topic,
        count: group.length,
        fields: Object.fromEntries(fields.map((k) => [k, count(group, k)])),
      }
    }),
  }
  const header = [
    'id',
    'topic',
    'zone',
    'variable',
    'clock',
    'side',
    'date',
    'time',
    'offset',
    'longitude',
    'latitude',
    'gender',
    'solar',
    'midnight',
  ]
  const csvRows = [[...header, ...fields, 'monthAtInstant', 'termDifference', 'clockDeltaSeconds']]
  for (const c of cases)
    for (const clock of ['civil', 'solar'])
      for (const [side, key] of [
        ['a', 'left'],
        ['b', 'right'],
      ]) {
        const x = c[side],
          y = c[clock][key]
        const audit = timingAudit(y)
        const input = { ...c, ...x, clock, side: side.toUpperCase(), solar: clock === 'solar' }
        csvRows.push([
          ...header.map((k) => input[k]),
          ...fields.map((k) => (Array.isArray(y[k]) ? y[k].join(' | ') : y[k])),
          audit.atInstant.month,
          audit.different.join(' | '),
          audit.clockDeltaSeconds,
        ])
      }
  const files = {
    'comparisons.jsonl': cases.map((v) => JSON.stringify(v)).join('\n') + '\n',
    'clocks.csv': csvRows.map((row) => row.map(csv).join(',')).join('\n') + '\n',
    'summary.json': JSON.stringify(summary, null, 2) + '\n',
  }
  files.SHA256SUMS = Object.entries(files)
    .map(([name, body]) => createHash('sha256').update(body).digest('hex') + '  ' + name + '\n')
    .join('')
  for (const [name, body] of Object.entries(files)) {
    const p = new URL('./' + name, import.meta.url)
    if (mode[0] === '--write') writeFileSync(p, body)
    else if (readFileSync(p, 'utf8') !== body) throw Error('Output mismatch in ' + name)
  }
  console.log(
    mode.length ? 'Wrote' : 'Verified',
    cases.length,
    'experiments,',
    csvRows.length - 1,
    'sides and',
    summary.groups.length * fields.length,
    'field comparisons',
  )
}
