// Offline study. The CSV uses ordinary inputs to chart(), without new MCP IDs.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { chart, evidence, version, offsetText } from '../../src/index.mjs'
import { ziweiRuleEvidence } from '../../src/ziwei-evidence.mjs'
import { evaluate } from '../../vendor/openfate/atlas/rules.mjs'
import { getLuYangTuoMaIndex } from '../../vendor/openfate/ziwei-engine/vendor/iztro/lib/star/location.js'
import western from '../../vendor/openfate/astrology-engine/src/index.cjs'

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8').trim()
const pairs = read('../../data/pairs.jsonl').split(/\r?\n/).map(JSON.parse)
const rules = JSON.parse(read('../../data/rules.json'))
const [header, ...lines] = read('minutes.csv').split(/\r?\n/)
assert.equal(header, 'system,rule,date,earlier,later,earlierStatus,laterStatus,third,thirdStatus')
const entries = lines.map((line) => {
  const cells = line.split(',')
  assert.equal(cells.length, 9)
  return Object.fromEntries(header.split(',').map((key, n) => [key, cells[n]]))
})

const fixed = { gender: 'female', offset: 8, longitude: 120, latitude: 30, solar: false, midnight: true }
const systems = ['bazi', 'ziwei', 'western']
const positive = (value) => value === 'matched' || value === 'match'
const pending = ['return-in-glory', 'water-stars']
const bounded = ['horse-and-blade', 'lights-emperor', 'shade-seal-body', 'wealth-prison',
  'wealth-seal-lu', 'wealth-shade-seal']
const idOf = (s, id) => s + '/' + id

// Check actual placements, independently of the published pattern labels.
function positions(row, anchors, offsets) {
  const { palaces, life, body } = row.chart
  const at = (name) => {
    const hits = palaces.flatMap((p, i) => p.stars.includes(name) ? [i] : [])
    assert.equal(hits.length, 1)
    return hits[0]
  }
  const z = at('紫微')
  const t = at('天府')
  const mod = (k) => (k + 12) % 12
  anchors.add(z)
  offsets.add(mod(body - life))
  assert.equal(t, mod(-z))
  assert.equal(at('太陽'), mod(z - 3))
  assert.equal(at('武曲'), mod(z - 4))
  assert.equal(at('廉貞'), mod(z - 8))
  assert.equal(at('天相'), mod(t + 4))
  assert.equal(at('天梁'), mod(t + 5))
  assert.notEqual(at('武曲'), mod(at('天相') - 1))
  assert.equal(palaces[mod(life + 3)].name, '田宅')
  for (const id of bounded) assert.equal(row.patterns.find((p) => p.id === id).status, 'miss')
  for (const id of pending) assert.equal(row.patterns.find((p) => p.id === id).status, 'needs-input')
}

function trace(report, system, rule) {
  const row = report.systems[system]
  const result = row.patterns.find((p) => p.id === rule)
  assert(result)
  if (system === 'bazi') {
    const input = row.chart.fourPillars
    const { entries, branchEvidence } = evaluate(input)
    const entry = entries.find((p) => p.id === rule)
    assert.deepEqual(entry.checks, result.checks)
    assert.equal(entry.status, result.status)
    return {
      result, root: 'systems.bazi.chart', fields: [{ pointer: '/fourPillars', value: input }],
      derived: { branchEvidence },
    }
  }
  if (system === 'ziwei') {
    const ref = ziweiRuleEvidence(report, rule)
    assert.deepEqual(ref.rule, result)
    return { result, root: ref.profile, fields: ref.fields }
  }
  const { date, time, latitude, longitude, offset } = report.input
  const raw = western.calculateWesternChart({
    datetime: date + 'T' + time + ':00' + offsetText(offset), latitude, longitude, houseSystem: 'whole-sign', orb: 6,
  })
  assert.deepEqual(western.explainWesternPattern(raw, rule), result)
  const groups = result.closest ? [result.closest] : result.instances
  const refs = new Set()
  for (const group of groups) {
    for (const check of group.checks) {
      const [a, b] = evidence({ chart: raw }, check).map((field) => field.value)
      const distance = Math.abs(a - b)
      assert.equal(check.separation, Math.min(distance, 360 - distance))
      assert.equal(check.deviation, Math.abs(check.separation - check.angle))
      assert.equal(check.status, check.deviation <= check.orb + 1e-10 ? 'matched' : 'miss')
      for (const p of check.refs) refs.add(p)
    }
  }
  assert(refs.size)
  return { result, root: raw.profile, fields: evidence({ chart: raw }, { refs: [...refs] }) }
}

function calculate(entry, visit = () => {}) {
  const { system, rule, date } = entry
  assert.equal(Boolean(entry.third), system === 'bazi')
  assert.equal(Boolean(entry.thirdStatus), system === 'bazi')
  const clocks = entry.third ? ['earlier', 'later', 'third'] : ['earlier', 'later']
  const sides = clocks.map((side) => {
    const input = { ...fixed, date, time: entry[side] }
    const report = chart(input)
    visit(report, side)
    const value = trace(report, system, rule)
    assert.equal(value.result.status, entry[side + 'Status'])
    return { side, input, utc: report.summary.instant, ...value }
  })
  assert.equal(Date.parse(sides[1].utc) - Date.parse(sides[0].utc), 60000)
  assert.equal(sides.slice(0, 2).filter((x) => positive(x.result.status)).length, 1)
  const expected = system === 'bazi' ? ['match', 'outside', 'review'] : ['matched', 'miss']
  assert.deepEqual(sides.map((s) => s.result.status).sort(), expected)
  return { version, system, rule, sides }
}

export function example(rule) {
  const entry = entries.find((e) => e.rule === rule)
  if (!entry) throw RangeError('Choose a rule from minutes.csv.')
  return calculate(entry)
}

function record(report, statuses, source) {
  for (const system of systems) {
    for (const p of report.systems[system].patterns) {
      const key = idOf(system, p.id) + '/' + p.status
      if (!statuses.has(key) || source.example === p.id) statuses.set(key, source)
    }
  }
}

export function verify(full = false, withIndex = false) {
  assert.equal(pairs.length, 168)
  assert.equal(rules.length, 147)
  assert.equal(entries.length, 33)
  assert.equal(new Set(entries.map((e) => e.rule)).size, entries.length)
  const catalog = new Set(rules.map((r) => idOf(r.system, r.id)))
  const original = new Set(), extra = new Set(), controls = {}
  const baseStates = new Map(), addedStates = new Map()
  let charts = 0
  for (const p of pairs) {
    for (const key of ['a', 'b']) {
      const summary = key === 'a' ? p.left : p.right
      const replay = full ? chart(p[key]) : null
      if (full) record(replay, baseStates, { id: p.id, side: key })
      for (const s of systems) {
        const ids = summary[s + 'Matches']
        if (full) assert.deepEqual(replay.summary[s + 'Matches'], ids)
        for (const id of ids) original.add(idOf(s, id))
      }
    }
  }
  const anchors = new Set(), offsets = new Set()
  for (const e of entries) {
    const key = idOf(e.system, e.rule)
    assert(catalog.has(key) && !original.has(key) && !extra.has(key), key)
    extra.add(key)
    const { sides } = calculate(e, (r, side) => {
      charts++
      if (full) record(r, addedStates, { example: e.rule, side })
      positions(r.systems.ziwei, anchors, offsets)
    })
    const other = sides.slice(0, 2).find((s) => !positive(s.result.status)).result.status
    controls[other] = (controls[other] ?? 0) + 1
  }
  assert.deepEqual(controls, { review: 1, outside: 14, miss: 18 })
  assert.equal(charts, 81)
  assert.equal(anchors.size, 12)
  assert.deepEqual([...offsets].sort((a, b) => a - b), [0, 2, 4, 6, 8, 10])
  // Use the engine's own placement helper for every year stem/branch combination.
  for (let i = 0; i < 60; i++) {
    const x = getLuYangTuoMaIndex('甲乙丙丁戊己庚辛壬癸'[i % 10], '子丑寅卯辰巳午未申酉戌亥'[i % 12])
    for (const n of [x.yangIndex, x.maIndex]) assert(Number.isInteger(n) && n >= 0 && n < 12)
    assert.notEqual(x.yangIndex, x.maIndex)
  }
  assert.equal(original.size, 106)
  const total = new Set([...original, ...extra])
  const unseen = [...catalog].filter((k) => !total.has(k)).sort()
  assert.deepEqual(unseen, [...bounded, ...pending].map((id) => idOf('ziwei', id)).sort())
  const bySystem = Object.fromEntries(systems.map((s) => [s, [original, extra, total].map(
    (set) => [...set].filter((k) => k.startsWith(s + '/')).length,
  )]))
  const out = {
    version, fixed: { ...fixed }, pairs: entries.length, newInputs: charts, adjacentControl: controls,
    originalPositive: original.size,
    combinedPositive: total.size, bySystem, noPositive: unseen, needsInput: [...pending],
  }
  if (full) {
    const lookup = new Map([...addedStates, ...baseStates])
    const states = new Set(lookup.keys())
    const index = {}
    for (const [key, source] of lookup) {
      const [system, rule, status] = key.split('/')
      assert(catalog.has(idOf(system, rule)))
      index[system] ??= {}
      index[system][rule] ??= {}
      index[system][rule][status] = source
    }
    for (const { system, id } of rules) {
      const expected = system === 'bazi' ? ['match', 'outside', 'review']
        : pending.includes(id) ? ['needs-input'] : bounded.includes(id) ? ['miss'] : ['matched', 'miss']
      assert.deepEqual(Object.keys(index[system][id]).sort(), expected)
      if (!pending.includes(id)) assert(baseStates.has(idOf(system, id) + (system === 'bazi' ? '/outside' : '/miss')))
    }
    const newStates = [...states].filter((k) => !baseStates.has(k))
    out.additionalReviews = newStates.filter((key) => key.endsWith('/review')).map((key) => key.split('/')[1]).sort()
    assert.equal(out.additionalReviews.length, 8)
    const count = (names) => [...states].filter((s) => names.includes(s.split('/')[2])).length
    out.outcomes = { original: baseStates.size, combined: states.size,
      positive: count(['match', 'matched']), negative: count(['outside', 'miss']),
      review: count(['review']), needsInput: count(['needs-input']) }
    assert.deepEqual(out.outcomes, {
      original: 273, combined: 314, positive: 139, negative: 145, review: 28, needsInput: 2,
    })
    assert.deepEqual(out, JSON.parse(read('summary.json')))
    if (withIndex) out.index = index
  }
  return out
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [arg, extra] = process.argv.slice(2)
  if (extra !== undefined) throw Error('Use one rule ID, --full, --index or no argument.')
  const result = !arg ? verify() : ['--full', '--index'].includes(arg)
    ? verify(true, arg === '--index') : example(arg)
  console.log(JSON.stringify(result, null, 2))
}
