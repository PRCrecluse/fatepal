import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { csv, find, minute, output, run } from '../scripts/rule-index.mjs'
import { chart } from '../src/index.mjs'
import { evaluate } from '../vendor/openfate/atlas/rules.mjs'
import { createPatternLookup } from '../src/pattern-evidence.mjs'

const index = JSON.parse(readFileSync(new URL('../data/rule-index.json', import.meta.url)))
const catalog = JSON.parse(readFileSync(new URL('../data/rules.json', import.meta.url)))
const row = (id) => index.rules.find((r) => r.id === id)
const statusList = (id) => row(id).states

test('The two formats agree with the catalog and the study covers distinct statuses', () => {
  output(index)
  assert.deepEqual(index.rules.map((r) => [r.system, r.id, r.title.zhHant]),
    catalog.map((r) => [r.system, r.id, r.name]))
  assert.equal(find(index).length, 314)
  assert.equal(find(index, ['source=fpx']).length, 273)
  assert.equal(find(index, ['source=minute']).length, 41)
  assert.equal(find(index, ['coverage=minute', 'source=fpx', 'status=matched']).length, 0)
  assert.equal(find(index, ['source=minute', 'status=review']).length, 8)
  assert.equal(find(index, ['coverage=miss-only']).length, 6)
  for (const r of index.rules) {
    assert(r.title.zh && r.title.en && r.title.zhHant)
    const matched = r.states.match ?? r.states.matched
    assert.equal(Boolean(r.reason), !matched)
    assert.equal(Boolean(r.contrast), r.coverage === 'minute')
    if (matched) assert.equal(matched.source, r.coverage)
    for (const [key, state] of Object.entries(r.states)) {
      assert.equal(Boolean(state.failedCheck), ['review', 'miss', 'outside'].includes(key))
      assert.equal(state.pointer === null, state.fieldCount === 0)
    }
  }
})

test('Names, aliases and CSV filters preserve the selected side and rule', () => {
  for (const name of ['三奇嘉会', '三奇嘉會', 'THREE TRANSFORMATIONS', '科权禄拱', '科權祿拱']) {
    const rows = run(['find', name, 'status=matched'])
    assert.deepEqual(rows.map((r) => r.id), ['three-transformations'])
    assert.deepEqual([rows[0].case, rows[0].side], ['FPX-033', 'b'])
  }
  assert.equal(csv(find(index, ['system=western', 'status=matched'])).trim().split('\r\n').length, 37)
  assert.throws(() => find(index, ['typo=minute']))
  assert.throws(() => csv([{ field: '=bad' }]))
})

test('An incidental review uses the requested rule and recomputed four pillars', () => {
  for (const [id, origin, side] of [['lu', 'dominant-metal', 'third'], ['peer', 'follow-dominant', 'earlier']]) {
    const state = statusList(id).review
    const answer = minute(origin, side, id)
    assert.equal(answer.result.id, id)
    assert.equal(answer.result.status, 'review')
    assert.equal(answer.evidence.replay, state.command)
    assert.deepEqual(answer.evidence.fields, [{ pointer: state.pointer, value: state.value }])
    assert.equal(answer.input.time, state.local.slice(-5))
    assert(!answer.id && !answer.evidence.root.command)
  }
  assert.throws(() => run(['minute', 'pearl-at-sea', 'third']))
  assert.throws(() => run(['minute', 'pearl-at-sea', 'earlier', 'lu']))
  assert.throws(() => run(['minute', 'transform-fire', 'earlier', '--root']))
  assert.throws(() => run(['minute', 'FPX-001', 'a']))
})

test('No natal references, an empty star list and missing observations stay distinct', () => {
  const water = statusList('water-stars')['needs-input']
  const youth = statusList('return-in-glory')['needs-input']
  assert.equal(water.basis, 'none')
  assert.equal(water.pointer, null)
  assert(!Object.hasOwn(water, 'value'))
  assert.equal(youth.pointer, '/palaces/8/decadeAges')
  assert.deepEqual(youth.value, [46, 55])
  const { matched, miss } = statusList('pearl-at-sea')
  assert.deepEqual(matched.value, [])
  assert.equal(miss.pointer, '/palaces/0/branch')
  assert.equal(miss.value, '寅')
  assert.equal(miss.failedCheck, '/result/checks/children/0')
  const lookup = createPatternLookup()
  assert.throws(() => lookup('pearl-at-sea', 'earlier', 'ziwei', 'pearl-at-sea'))
  const actual = lookup(miss.id, miss.side, 'ziwei', 'pearl-at-sea')
  assert.equal(actual.result.checks.children[0].status, 'miss')
})

test('A historical label is searchable without adding a branch condition to the rule', () => {
  const target = row('sun-beam-at-mao')
  assert.equal(target.title.en, 'Tai Yang and Tian Liang in Life')
  const hits = find(index, ['Sun and Tian Liang at Mao', 'status=matched'])
  assert.deepEqual(hits.map((r) => [r.id, r.case, r.side]), [[target.id, 'FPX-021', 'a']])
  const lookup = createPatternLookup()
  const natal = lookup('FPX-021', 'a', 'ziwei', target.id, '--root')
  assert.equal(natal.palaces[natal.lifePalaceIndex].branch, '酉')
  assert.equal(lookup('FPX-021', 'a', 'ziwei', target.id).result.status, 'matched')
})

test('The Qi Sha check accepts Wu and the Ke and Quan check accepts separate palaces', () => {
  const lookup = createPatternLookup()
  const qi = lookup('FPX-018', 'a', 'ziwei', 'seven-kill-north', '--root')
  assert.equal(qi.palaces[qi.lifePalaceIndex].branch, '午')
  assert.equal(lookup('FPX-018', 'a', 'ziwei', 'seven-kill-north').result.status, 'matched')
  const ke = lookup('FPX-009', 'b', 'ziwei', 'ke-power', '--root')
  const at = (change) => ke.palaces.find((p) => p.majorStars.some((s) => s.transformation === change))
  assert.equal(at('科').name, '財帛')
  assert.equal(at('權').name, '官祿')
  assert.equal(lookup('FPX-009', 'b', 'ziwei', 'ke-power').result.status, 'matched')
  for (const [alias, id] of [['Qi Sha facing north', 'seven-kill-north'], ['Ke and Quan together', 'ke-power']]) {
    const hits = find(index, [alias, 'status=matched'])
    assert.deepEqual(hits.map((r) => r.id), [id])
    assert.notEqual(hits[0].en, alias)
  }
})

test('Following Authority accepts Direct Officer alone in the Authority group', () => {
  // An independent regression input, outside the 336 + 81 indexed calculations.
  const bazi = chart({
    date: '2023-03-31', time: '06:30', gender: 'female', offset: 8, longitude: 120,
    latitude: 30, solar: false, midnight: true,
  }).systems.bazi
  assert.equal(bazi.chart.fourPillars, '癸卯 乙卯 戊子 乙卯')
  const facts = evaluate(bazi.chart.fourPillars)
  assert.deepEqual(facts.visibleGods, ['正財', '正官', '正官'])
  assert.equal(facts.branchEvidence.filter((v) => v.includes('正官')).length, 3)
  assert(!facts.branchEvidence.some((v) => v.includes('七殺')))
  assert.equal(bazi.patterns.find((p) => p.id === 'follow-power').status, 'match')
  assert.equal(row('follow-power').title.en, 'Following Authority')
  assert.deepEqual(find(index, ['Following Seven Killings', 'status=match']).map((r) => r.id), ['follow-power'])
})
