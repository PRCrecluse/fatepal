import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  allLookups,
  inspect,
  cycle,
  cycleInfo,
  stems,
  branches,
  gods,
  stages,
  describe,
  tenGod,
  branchReading,
  fourPillars,
  yearExample,
} from '../experiments/pillars/rules.mjs'
import { verify } from '../experiments/pillars/run.mjs'

test('Every day stem sees all ten roles, with polarity and direction explicit', () => {
  const reverse = [0, 4, 3, 2, 1]
  for (const a of stems) {
    const labels = []
    for (const b of stems) {
      const x = tenGod(a, b),
        y = tenGod(b, a)
      labels.push(x.label)
      assert.equal(x.distance, reverse[y.distance])
      assert.equal(x.samePolarity, y.samePolarity)
      assert.equal(x.samePolarity, describe(a).polarity === describe(b).polarity)
    }
    assert.deepEqual(new Set(labels), new Set(gods))
  }
  assert.equal(tenGod('甲', '己').label, '正财')
  assert.equal(tenGod('己', '甲').label, '正官')
  assert.equal(tenGod('癸', '甲').label, '伤官')
  assert.equal(tenGod('甲', '癸').label, '正印')
})

test('Growth stages use a branch and a day stem. Hidden roles use each stem by name', () => {
  for (const d of stems) {
    const group = Array.from(branches, (b) => branchReading(d, b))
    assert.deepEqual(new Set(group.map((a) => a.stage)), new Set(stages))
    for (const row of group) {
      assert.equal(row.hidden.filter((r) => r.main).length, 1)
      assert.equal(row.hidden[0].main, true)
      assert.equal(row.hidden.length, new Set(row.hidden.map((h) => h.stem)).size)
      for (const h of row.hidden) assert.equal(h.label, tenGod(d, h.stem).label)
    }
  }
  assert.deepEqual(
    inspect('甲', '己巳').hidden.map((h) => h.stem + h.label),
    ['丙食神', '戊偏财', '庚七杀'],
  )
  assert.equal(branchReading('甲', '亥').stage, '长生')
  assert.equal(branchReading('乙', '午').stage, '长生')
  assert.equal(branchReading('乙', '巳').stage, '沐浴')
})

test('Sixty legal pairs give 30 Na Yin names and six xun. Recheck every void pair', () => {
  const unique = new Set(cycle)
  assert.equal(unique.size, 60)
  assert.equal(cycle[0], '甲子')
  assert.equal(cycle[59], '癸亥')
  const names = new Set()
  for (const [i, p] of cycle.entries()) {
    const info = cycleInfo(p)
    assert.equal(info.position, i + 1)
    assert.equal(info.naYin, cycleInfo(cycle[i ^ 1]).naYin)
    names.add(info.naYin)
    const n = i - (i % 10)
    const used = cycle.slice(n, n + 10).map((x) => x[1])
    assert.equal(info.voidBranches, [...branches].filter((b) => !used.includes(b)).join(''))
  }
  assert.equal(names.size, 30)
  const map = allLookups()
  assert.equal(new Set(map.map((x) => x.id)).size, 600)
  assert.equal(new Set(map.map((x) => yearExample(x.day, x.pillar))).size, 600)
  assert.equal(yearExample('甲', '己巳'), '1989-07-03')
  assert.equal(yearExample('甲', '甲子'), '1984-07-09')
})

test('The same hour pillar can change its role when the day stem changes', () => {
  const a = fourPillars('甲辰 丙寅 癸亥 甲子'),
    b = fourPillars('甲辰丙寅甲子甲子')
  assert.equal(a[3].pillar, b[3].pillar)
  assert.equal(a[3].visible, '伤官')
  assert.equal(b[3].visible, '比肩')
  assert.equal(a[3].stage, '临官')
  assert.equal(b[3].stage, '沐浴')
  assert.equal(a[3].hidden[0].label, '比肩')
  assert.equal(b[3].hidden[0].label, '正印')
  assert.equal(b[2].displayRole, '日主')
  assert.equal(b[3].displayRole, '比肩')
  assert.equal(a[3].naYin, b[3].naYin)
})

test('Reject malformed inputs, mixed alphabets, invalid pairs and overlong data', () => {
  for (const v of [
    '',
    ' 甲',
    '甲乙',
    'jia',
    'A',
    '+',
    '支',
    '0',
    Number.NaN,
    true,
    [],
    {},
    undefined,
    null,
  ]) {
    assert.throws(() => tenGod(v, '乙'), RangeError)
    assert.throws(() => branchReading('乙', v), RangeError)
    assert.throws(() => inspect('甲', v), RangeError)
  }
  for (const v of [
    null,
    ['甲子'],
    42,
    '甲子'.repeat(5),
    '甲子'.repeat(3),
    '甲丑丙寅甲子甲子',
    '甲辰 丙寅 癸亥 <a>',
    ' '.repeat(129) + '甲子'.repeat(4),
  ]) {
    assert.throws(() => fourPillars(v))
  }
  for (const x of stems)
    for (const y of branches) if (!cycle.includes(x + y)) assert.throws(() => cycleInfo(x + y), RangeError)
})

test('Recalculate all 600 synthetic examples, 168 source pairs and verification files', async () => {
  const { files, summary } = await verify()
  for (const [name, value] of Object.entries(files)) {
    assert.equal(value === readFileSync('experiments/pillars/' + name, 'utf8'), true, name)
  }
  assert.equal(summary.groups.rollover.fixedHourNewRole, 24)
  assert.equal(summary.groups.solar.newRole, 14)
  assert.equal(summary.groups.fold.newRole, 0)
  assert.equal(summary.checks.distinctLookupsInCharts, 600)
  assert.equal(summary.checks.pillarPositions, 4464)
})
