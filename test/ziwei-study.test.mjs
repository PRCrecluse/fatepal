import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const root = new URL('../', import.meta.url)
const read = (file) => readFileSync(new URL('experiments/ziwei/' + file, root), 'utf8')
const rows = read('cases.jsonl').trim().split('\n').map(JSON.parse)
const cases = Object.fromEntries(rows.map((c) => [c.id, c]))
const { contrasts, glossary, minorStarTrace } = JSON.parse(read('summary.json'))
const node = (...args) => execFileSync(process.execPath, args, { cwd: root, encoding: 'utf8' })

test('a fresh process rebuilds all 35 linked cases without writing files', () => {
  assert.match(node('experiments/ziwei/run.mjs'), /^Verified 35 Zi Wei cases/)
  assert.equal(Object.keys(cases).length, 35)
  for (const [kind, n] of Object.entries({ star: 14, stem: 10, palace: 9, layer: 2 }))
    assert.equal(rows.filter((c) => c.kind === kind).length, n)
  const docs = read('README.md')
  for (const c of rows) {
    for (const url of Object.values(c.sources)) assert(docs.includes('](' + url + ')'))
    assert.equal(c.sources.zhHans, 'https://fatepal.ai/learn/ziwei-' + c.id)
    assert.equal(c.sources.zhHant, 'https://fatepal.ai/zh-tw/learn/ziwei-' + c.id)
  }
})

test('a palace name and a branch answer different questions', () => {
  const ring = Object.keys(glossary.branches)
  for (const { trace, star } of rows.filter((r) => r.kind === 'star')) {
    assert.equal(trace.A.branch, trace.B.branch)
    assert.notEqual(trace.A.palace, trace.B.palace)
    assert.notEqual(trace.A.branch, trace.C.branch)
    for (const p of Object.values(trace)) {
      assert(p.major.includes(star))
      assert.equal(p.opposite.branch, ring[(ring.indexOf(p.branch) + 6) % 12])
    }
  }
  assert.equal(Object.keys(minorStarTrace).length, 14)
  for (const { A, C } of Object.values(minorStarTrace)) assert.deepEqual(A, C)
  const travel = cases['travel-palace']
  assert.deepEqual(travel.A.center.major, [])
  assert.deepEqual(travel.A.opposite.major, ['Tai Yang', 'Tai Yin'])
  assert.deepEqual(travel.B.sameName.major, ['Qi Sha'])
  assert.equal(travel.B.sameBranch.palace, 'Health')
  const t = cases['star-tianji']
  assert.equal(t.trace.C.birthMark, 'Lu')
  assert.equal(t.trace.C.branch, '亥')
  assert.equal(t.follow['Lu Cun'].C.branch, '卯')
})

test('repeated origins do not inflate the 40 stem and marker pairs', () => {
  const wu = cases['flying-wu']
  assert.deepEqual(
    wu.origins.A.map((x) => x.branch),
    ['寅', '子'],
  )
  assert.equal(wu.targets.Lu.trace.A.branch, '寅')
  const { Ji, Ke } = cases['flying-xin'].targets
  assert.deepEqual(
    [Ji.star, Ji.trace.B.branch, Ke.star, Ke.trace.B.branch],
    ['Wen Chang', '辰', 'Wen Qu', '戌'],
  )
  assert.deepEqual(contrasts.hour.stemMarkerPairs, {
    branchOnly: 2,
    palaceOnly: 36,
    both: 2,
    neither: 0,
  })
  assert.deepEqual(contrasts.date.stemMarkerPairs, {
    branchOnly: 0,
    palaceOnly: 0,
    both: 34,
    neither: 6,
  })
})

test('the decade spans both observations and the annual carriers change', () => {
  const overlay = cases['decadal-overlay'].trace
  assert.deepEqual(
    overlay.map((l) => l.lifeBranch),
    ['丑', '卯', '午', '未'],
  )
  assert.deepEqual(
    overlay.map((l) => l.palaceAtMao),
    ['Wellbeing', 'Life', 'Children', 'Wealth'],
  )
  const [birth, decade, y26, y27] = cases['annual-mutagen-layers'].trace
  assert.equal(birth.carriers.Lu, 'Tian Ji')
  assert.equal(decade.carriers.Ke, 'Tian Liang')
  assert.equal(y26.carriers.Quan, 'Tian Ji')
  assert.equal(y27.carriers.Ke, 'Tian Ji')
  assert.equal(y27.carriers.Ji, 'Ju Men')
})

test('the Chart Lab adapter and the default engine differ at Chen in A', () => {
  // Both use zh-TW. Keep the adapter and its process-wide configuration isolated.
  const standard = JSON.parse(
    node(
      '-e',
      [
        "const z = require('./vendor/openfate/ziwei-engine/vendor/iztro/lib/index.js')",
        "const a = z.astro.bySolar('1995-06-15', 5, '女', true, 'zh-TW')",
        "console.log(JSON.stringify(a.palaces.find(p => p.earthlyBranch === '辰').adjectiveStars.map(s => s.name)))",
      ].join('\n'),
    ),
  )
  const lab = JSON.parse(
    node(
      '-e',
      [
        "const { natal } = require('./vendor/openfate/ziwei-engine/src/chart.cjs')",
        "const a = natal({datetime:'1995-06-15T09:30:00+08:00',gender:'female',clock:'civil'})",
        "console.log(JSON.stringify(a.palaces.find(p => p.branch === '辰').auxiliaryStars.map(s => s.name)))",
      ].join('\n'),
    ),
  )
  assert.deepEqual(standard, ['紅鸞', '天官', '月德'])
  assert.deepEqual(lab, [...standard, '大耗'])
})
