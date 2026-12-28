#!/usr/bin/env node
// Rebuild the synthetic comparison and compare alternative lookup conventions.
// Run the app or import rules.mjs without either verification dependency.
import { readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import {
  allLookups,
  stems,
  branches,
  cycle,
  describe,
  tenGod,
  branchReading,
  fourPillars,
  inspect,
  yearExample,
} from './rules.mjs'
const base = new URL('./', import.meta.url)
const path = (name) => new URL(name, base)
const read = (name) => readFileSync(path(name), 'utf8')
const digest = (b) => createHash('sha256').update(b).digest('hex')
const csv = (rows) =>
  rows
    .map((row) =>
      row
        .map((x) => {
          const v = String(x)
          assert.ok(!/^[\s=+@-]/u.test(v), 'Unsafe CSV cell')
          return /[,"\r\n]/.test(v) ? '"' + v.replaceAll('"', '""') + '"' : v
        })
        .join(','),
    )
    .join('\n') + '\n'

export function changes(rows) {
  const hours = [
    [
      'id',
      'group',
      'pillars_a',
      'pillars_b',
      'hour_a',
      'hour_b',
      'day_stem_a',
      'day_stem_b',
      'hour_role_a',
      'hour_role_b',
      'main_hidden_stem_a',
      'main_hidden_stem_b',
      'main_hidden_role_a',
      'main_hidden_role_b',
      'unchanged_hour_new_role',
    ],
  ]
  const groups = {}
  for (const { left, right, topic, id } of rows) {
    const a = fourPillars(left.pillars)[3],
      b = fourPillars(right.pillars)[3]
    const same = a.pillar === b.pillar,
      changed = a.visible !== b.visible
    const v = (groups[topic] ??= {
      pairs: 0,
      fixedHour: 0,
      newRole: 0,
      fixedHourNewRole: 0,
      newMainHiddenRole: 0,
    })
    v.pairs++
    if (same) v.fixedHour++
    if (changed) v.newRole++
    if (same && changed) v.fixedHourNewRole++
    if (a.hidden[0].label !== b.hidden[0].label) v.newMainHiddenRole++
    hours.push([
      id,
      topic,
      left.pillars,
      right.pillars,
      a.pillar,
      b.pillar,
      a.day,
      b.day,
      a.visible,
      b.visible,
      a.hidden[0].stem,
      b.hidden[0].stem,
      a.hidden[0].label,
      b.hidden[0].label,
      same && changed,
    ])
  }
  return { groups, hours }
}

export async function verify() {
  const { default: bz } = await import('@openfate/bazi-engine')
  const {
    default: { LunarUtil: u },
  } = await import('lunar-javascript')
  const version = (name) => JSON.parse(read('../../node_modules/' + name + '/package.json')).version
  assert.equal(version('@openfate/bazi-engine'), '2.2.0')
  assert.equal(version('lunar-javascript'), '1.7.7')
  let tenGods = 0,
    hiddenPositions = 0
  const order = []
  for (const day of stems) {
    for (const other of stems) {
      const label = tenGod(day, other).label
      assert.equal(label, bz.calculateTenGod(day, other))
      assert.equal(label, u.SHI_SHEN[day + other])
      tenGods++
    }
    for (const branch of branches) {
      const hidden = branchReading(day, branch).hidden
      const theirs = bz.BRANCH_HIDDEN_STEMS[branch].map((x) => x.stem)
      const lookup = u.ZHI_HIDE_GAN[branch]
      assert.deepEqual(
        hidden.map((x) => x.stem),
        theirs,
      )
      assert.equal(lookup[0], theirs[0])
      assert.deepEqual([...lookup].sort(), [...theirs].sort())
      if (day === '甲' && theirs.join('') !== lookup.join(''))
        order.push({ branch, display: theirs.join(''), lunar: lookup.join('') })
      hiddenPositions += hidden.length
    }
  }
  assert.deepEqual(order, [{ branch: '巳', display: '丙戊庚', lunar: '丙庚戊' }])
  const modes = new Set(),
    stageKeys = new Set(),
    pillarKeys = new Set()
  let total = 0
  function check(input, expected) {
    const [year, month, day] = input.date.split('-').map(Number),
      [hour, minute] = input.time.split(':').map(Number)
    const r = bz.calculateBaziChart({
      year,
      month,
      day,
      hour,
      minute,
      gender: input.gender,
      timezone: input.offset,
      longitude: input.longitude,
      dstOffset: 0,
      dayBoundaryMode: input.midnight ? 'MIDNIGHT_00' : 'ZI_HOUR_23',
      enableTrueSolarTime: input.solar,
      daYunTimingVersion: 'DAYUN_SECOND_V2',
    })
    const text = ['year', 'month', 'day', 'hour'].map((key) => r.pillars[key].ganZhi).join(' ')
    if (expected) assert.equal(text, expected)
    const rows = fourPillars(text)
    for (const row of rows) {
      const p = r.pillars[row.slot]
      assert.equal(row.visible, bz.calculateTenGod(row.day, p.stem))
      assert.equal(row.displayRole, p.stemTenGod)
      assert.equal(row.stage, p.growthStage)
      assert.equal(row.naYin, p.naYin)
      assert.equal(row.naYin, u.NAYIN[row.pillar])
      assert.equal(row.xun, p.xun)
      assert.equal(row.voidBranches, p.voidBranches.join(''))
      assert.deepEqual(
        row.hidden,
        p.hiddenStems.map((h) => ({ stem: h.stem, label: h.tenGod, main: !!h.isMain })),
      )
      pillarKeys.add(row.pillar)
      stageKeys.add(row.day + row.pillar[1])
      modes.add(row.id)
      total++
    }
    return rows
  }
  // Cover the entire 60-day cycle and each day stem against all 12 hour branches.
  // Civil UTC+8 at 120 E, day changes at midnight. No DST or solar correction.
  const civil = (i, h) => ({
    date: new Date(Date.UTC(2024, 2, 1 + i)).toISOString().slice(0, 10),
    time: String(h).padStart(2, '0') + ':00',
    solar: false,
    midnight: true,
    offset: 8,
    longitude: 120,
    gender: 'female',
  })
  for (let i = 0; i < 60; i++) {
    const rows = check(civil(i, 12))
    assert.equal(rows[2].pillar, cycle[i])
  }
  const combinations = new Set()
  for (let d = 0; d < 10; d++) {
    for (let h = 0; h < 24; h += 2) {
      const r = check(civil(d, h))[3]
      combinations.add(r.day + r.pillar[1])
      assert.equal(r.pillar[1], branches[h / 2])
    }
  }
  assert.equal(combinations.size, 120)
  const grid = new Map()
  for (const row of allLookups()) {
    const date = yearExample(row.day, row.pillar)
    const annual = check({ ...civil(0, 12), date })
    assert.equal(annual[0].id, row.id)
    assert.ok(!grid.has(row.id))
    grid.set(row.id, { date, pillars: annual.map((r) => r.pillar).join(' ') })
  }
  assert.equal(grid.size, 600)
  const cases = read('../../data/pairs.jsonl').trim().split('\n').map(JSON.parse)
  for (const r of cases) {
    check(r.a, r.left.pillars)
    check(r.b, r.right.pillars)
  }
  assert.equal(cases.length, 168)
  assert.equal(total, 4464)
  assert.equal(modes.size, 600)
  assert.equal(stageKeys.size, 120)
  assert.equal(pillarKeys.size, 60)
  const { groups, hours } = changes(cases)
  const summary = {
    version: '1.0.0',
    license: 'CC-BY-4.0',
    attribution:
      'FatePal contributors · Synthetic Chart Pairs 1.0.0 · OpenFate BaZi 2.2.0 · 6tail lunar-javascript 1.7.7',
    scope: 'Conventions and selected synthetic inputs only. The two reference packages share calendar code.',
    records: { lookups: 600, tenGods, dayBranch: stageKeys.size, hiddenPositions, pillars: pillarKeys.size },
    checks: {
      chartPairs: cases.length,
      consecutiveNoons: 60,
      hourGrid: combinations.size,
      julyNoons: grid.size,
      pillarPositions: total,
      distinctLookupsInCharts: modes.size,
    },
    order,
    groups,
  }
  const table = [
    [
      'day_stem',
      'day_element',
      'day_polarity',
      'target_stem',
      'target_element',
      'target_polarity',
      'relationship_from_day',
      'same_polarity',
      'ten_god',
      'english',
    ],
  ]
  for (const day of stems)
    for (const stem of stems) {
      const a = describe(day),
        b = describe(stem),
        t = tenGod(day, stem)
      table.push([
        day,
        a.element,
        a.polarity,
        stem,
        b.element,
        b.polarity,
        t.relation,
        t.samePolarity,
        t.label,
        t.english,
      ])
    }
  const all = allLookups()
  assert.equal(all.length, summary.records.lookups)
  const files = {
    'ten-gods.csv': csv(table),
    'hours.csv': csv(hours),
    'lookups.jsonl': all.map((r) => JSON.stringify({ ...r, yearExample: grid.get(r.id) })).join('\n') + '\n',
    'summary.json': JSON.stringify(summary, null, 2) + '\n',
  }
  files.SHA256SUMS = Object.entries(files)
    .map(([f, b]) => digest(b) + '  ' + f + '\n')
    .join('')
  return { files, summary }
}

async function run(args) {
  if (args.length === 2) {
    console.log(JSON.stringify(inspect(...args), null, 2))
    return
  }
  if (args.length === 1 && args[0] !== '--write') {
    console.log(JSON.stringify(fourPillars(args[0]), null, 2))
    return
  }
  if (args.length) assert.deepEqual(args, ['--write'])
  const { files, summary } = await verify()
  for (const [name, value] of Object.entries(files)) {
    if (args[0] === '--write') writeFileSync(path(name), value)
    else assert.ok(read(name) === value, 'Unexpected change in ' + name)
  }
  console.log(JSON.stringify(summary, null, 2))
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  try {
    await run(process.argv.slice(2))
  } catch (e) {
    console.error(e.message)
    process.exitCode = 1
  }
}
