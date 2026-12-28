// MIT. Run on the fixed public cases only. No remote sessions or model calls.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, realpathSync } from 'node:fs'
import { isAbsolute, join } from 'node:path'
import { isDeepStrictEqual as same } from 'node:util'
import { connect, verify } from './stdio.mjs'

const root = realpathSync(new URL('../../', import.meta.url))
const [folder, option, ...extra] = process.argv.slice(2)
assert(folder && isAbsolute(folder) && (!option || option === '--json') && !extra.length,
  'Expected a trusted absolute path to the compiled OpenFate MCP checkout and optionally --json')
const other = realpathSync(folder)
const versions = verify(root, other)
const sha = (name) => createHash('sha256').update(readFileSync(join(root, name), 'utf8').replaceAll('\r\n', '\n')).digest('hex')
const sources = Object.fromEntries(['src/local-mcp.mjs', 'src/local-tools.mjs', 'package-lock.json'].map(p => [p, sha(p)]))
const base = {
  date: '1995-06-15', time: '09:37', gender: 'female', offset: 8,
  latitude: 30, longitude: 120, solar: false, midnight: false,
}
const taipei = { latitude: 25.033, longitude: 121.5654 }
const systems = ['bazi', 'ziwei', 'western']
const pillarLine = chart => ['year', 'month', 'day', 'hour'].map(k => chart.pillars[k].ganZhi).join(' ')
function bazi({ date, time, offset, gender, longitude, solar, midnight }) {
  const [year, month, day] = date.split('-').map(Number)
  const [hour, minute] = time?.split(':').map(Number) || []
  return { year, month, day, gender,
    ...(time ? { hour, minute, longitude, timezone: offset, dstOffset: 0 } : {}),
    dayBoundaryMode: midnight ? 'MIDNIGHT_00' : 'ZI_HOUR_23', enableTrueSolarTime: !!solar }
}
function resolve(document, pointer) {
  assert(pointer.startsWith('/'))
  return pointer.slice(1).split('/').reduce((v, name) => {
    const key = name.replaceAll('~1', '/').replaceAll('~0', '~')
    assert(Object.hasOwn(v, key), 'Missing field ' + pointer)
    return v[key]
  }, document)
}

function sourceView({ chapter, chart }) {
  const parts = chapter.parts || [{ name: '', text: chapter.text }]
  const pointers = chapter.refs || chapter.evidence
  return { title: chapter.title, parts: parts.map(({ name, text }) => ({ name, text })),
    evidence: pointers.map(p => [p, resolve(chart, p)]) }
}
function localView({ readings, fields }, language) {
  const { title, parts, pointers } = readings[language]
  assert(title && parts.length && parts.every(p => p.text) && pointers.length)
  return { title, parts, evidence: pointers.map(p => {
    assert(Object.hasOwn(fields, p))
    return [p, fields[p]]
  }) }
}
async function chapters(f, o) {
  const result = {}
  for (const system of systems) {
    const input = { ...base, time: '10:30', solar: system === 'bazi', ...(system === 'western' && taipei) }
    const suffix = '+08:00' + (system === 'western' ? '' : '/female')
    const tool = system === 'bazi' ? 'read_bazi_corpus_chapter' : 'read_' + system + '_chapter'
    const { chapters } = await f.call('local_catalog', { system })
    assert.equal(chapters.length, 13)
    assert.equal(new Set(chapters.map(c => c.id)).size, 13)
    const row = { sameSource: 0, orderedValues: 0, ruleIDs: 0, editionLinks: 0, customBothLanguages: 0, sampleIDRefusals: 0 }
    const digest = createHash('sha256')
    for (const { id: topic, number: chapter } of chapters) {
      const a = await o.call(tool, { sampleId: '1995-06-15T10:30:00' + suffix, topic })
      const b = await f.call('local_chapter', { system, chapter, input, language: 'zh' })
      const source = sourceView(a)
      assert.deepEqual(localView(b, 'zh'), source)
      assert.equal(b.rule, a.chapter.rule)
      digest.update(JSON.stringify([topic, source, b.rule]))
      assert(a.edition && a.license && a.readerUrl.startsWith('https://'))
      row.editionLinks++
      if (b.rule) row.ruleIDs++
      row.sameSource++
      row.orderedValues += source.evidence.length
      const custom = await f.call('local_chapter', { system, chapter, input: { ...input, time: '09:37' }, language: 'both' })
      assert.equal(custom.id, topic)
      for (const lang of ['zh', 'en']) localView(custom, lang)
      row.customBothLanguages++
      const reason = await o.call(tool, { sampleId: '1995-06-15T09:37:00' + suffix, topic }, true)
      assert.match(reason, /Use YYYY-MM-DDTHH:30|Use a sample ID in the published edition/)
      row.sampleIDRefusals++
    }
    result[system] = { ...row, chapterSHA256: digest.digest('hex') }
  }
  const input = { ...base, solar: true }
  const left = { ...input, time: '08:30' }, right = { ...input, time: '10:30' }
  const compare = (left, right, chapter) => f.call('local_compare_chapter',
    { left, right, chapter, system: 'bazi', language: 'both' })
  const readings = []
  for (const v of [left, right]) readings.push(sourceView(await o.call('read_bazi_corpus_chapter',
    { sampleId: v.date + 'T' + v.time + ':00+08:00/female', topic: 'work' })))
  const [{ evidence: e1, ...text1 }, { evidence: e2, ...text2 }] = readings
  const { reading, evidence } = (await compare(left, right, 2)).readings.zh.changed
  assert.equal(reading, !same(text1, text2))
  assert.equal(evidence, !same(e1, e2))
  const { zh, en } = (await compare(base, { ...base, time: '13:37' }, 4)).readings
  return { ...result, manualWork: { reading, evidence }, customLove: { zh: zh.changed, en: en.changed } }
}

function refs(node, out = new Set()) {
  if (node && typeof node === 'object') {
    if (node.ref) out.add(node.ref)
    for (const p of node.refs || []) out.add(p)
    for (const value of Object.values(node)) refs(value, out)
  }
  return out
}
async function patterns(f, o) {
  const input = { ...base, date: '2026-08-19', time: '23:12', offset: 5.75, latitude: 27.7172, longitude: 85.324, solar: true }
  const instant = { datetime: '2026-08-19T23:12:00+05:45', longitude: input.longitude }
  const result = {}
  for (const system of ['ziwei', 'western']) {
    const args = system === 'ziwei'
      ? { ...instant, clock: 'apparent-solar', gender: 'female', dayBoundary: 'zi-23', leapMonth: 'split-halves' }
      : { ...instant, latitude: input.latitude, houseSystem: 'whole-sign', orb: 6 }
    const tool = 'detect_' + system + '_patterns'
    const { catalog } = await o.call(tool, { mode: 'catalog' })
    const { rules } = await f.call('local_catalog', { system })
    const key = r => r.id + '/' + r.name
    assert.deepEqual(catalog.map(key).sort(), rules.map(key).sort())
    assert.equal(new Set(rules.map(r => r.id)).size, system === 'ziwei' ? 83 : 36)
    const digest = createHash('sha256')
    const statuses = {}
    let references = 0
    for (const { id } of catalog) {
      const { pattern, chart } = await o.call(tool, { ...args, patternId: id })
      const { result, evidence } = await f.call('local_rule', { system, rule: id, input })
      assert.deepEqual(result, pattern)
      assert.equal(evidence.root.document, chart.profile)
      const p = refs(pattern)
      assert.deepEqual(p, new Set(evidence.fields.map(x => x.pointer)))
      for (const field of evidence.fields) assert.deepEqual(field.value, resolve(chart, field.pointer))
      for (const path of evidence.failedChecks) {
        const check = resolve(pattern, path)
        assert(check.ok === false || check.status === 'miss')
      }
      for (const path of evidence.pendingChecks) assert.equal(resolve(pattern, path).status, 'needs-input')
      digest.update(JSON.stringify([pattern, evidence.fields]))
      references += p.size
      statuses[result.status] = (statuses[result.status] || 0) + 1
    }
    result[system] = { statuses, references, ruleSHA256: digest.digest('hex') }
  }
  const food = await f.call('local_rule', { system: 'bazi', rule: 'food', input })
  const { chart } = await o.call('calculate_bazi_chart', bazi(input))
  assert.equal(food.evidence.fields[0].value, pillarLine(chart))
  return { ...result, localBaziReview: food.result.status }
}

async function clocks(f, o) {
  const timeZone = 'America/New_York'
  const ny = { ...base, timeZone, longitude: -74.006, latitude: 40.7128, solar: true }
  const rows = []
  for (const [date, time] of [['2024-11-03', '01:30'], ['2024-03-10', '02:30']]) {
    const input = { ...ny, date, time }
    const { status, candidates, tzdb } = await f.call('local_resolve_time', { timeZone, local: date + 'T' + time })
    const { timezone, dstOffset, ...args } = bazi(input)
    const { chart } = await o.call('calculate_bazi_chart', { ...args, timezoneId: timeZone })
    const instants = []
    for (const [i, { chartOffset: offset, utc }] of candidates.entries()) {
      assert.match(tzdb, /^[0-9]{4}[a-z]{1,3}$/)
      const local = await f.call('local_chart', { input: { ...input, offset, requiredTzdb: tzdb }, includeClocks: true })
      assert.equal(local.zoneChecks.input.tzdb, tzdb)
      const mismatch = await f.call('local_chart', { input: { ...input, offset, requiredTzdb: '1999zzz' } }, true)
      assert.match(mismatch, /database version mismatch/)
      assert(!mismatch.includes('1999zzz'))
      assert.equal(local.zoneChecks.input.occurrence, i + 1)
      assert.equal(local.clocks.instant.replace('.000Z', 'Z'), utc)
      const fixed = await o.call('calculate_bazi_chart', bazi({ ...input, offset }))
      assert.equal(local.summary.pillars, pillarLine(fixed.chart))
      instants.push({ offset, utc, pillars: local.summary.pillars })
    }
    const err = await f.call('local_chart', { input: { ...input, offset: -3 } }, true)
    assert.match(err, status === 'gap' ? /Gap\./ : /No supported candidate/)
    assert(!err.includes(date) && !err.includes(timeZone))
    rows.push({ date, time, status, instants, zoneOnsetReason: chart.daYun.timing.reason })
  }
  const onset = []
  for (const input of [base, { ...ny, date: '2021-11-07', time: '01:30', offset: -4, solar: false, midnight: true }]) {
    const { cycle } = await f.call('local_chart', { input, includeCycle: true })
    const { chart } = await o.call('calculate_bazi_chart', bazi(input))
    const c = chart.daYun
    assert.equal(cycle.status, c.timing.status)
    for (const field of cycle.fields) assert.deepEqual(field.value, resolve(chart, field.pointer))
    const { status, direction, startDate, firstCycle, reason } = cycle
    if (status === 'CALCULATED') {
      assert.equal(direction, c.isForward ? 'forward' : 'reverse')
      assert.equal(startDate, c.startDate)
      assert.equal(firstCycle, c.cycles[0].ganZhi)
    } else {
      assert.equal(reason, c.timing.reason)
      assert.deepEqual([direction, startDate, firstCycle], [null, null, null])
    }
    onset.push({ status, direction, startDate, firstCycle, reason })
  }
  return { newYork: rows, onset }
}

async function matchedCharts(f, o) {
  const checked = []
  for (const input of [base, { ...base, time: '23:37' }, { ...base, time: '23:37', midnight: true }]) {
    const { summary, clocks } = await f.call('local_chart', { input, includeClocks: true })
    const { chart } = await o.call('calculate_bazi_chart', bazi(input))
    const datetime = input.date + 'T' + input.time + ':00+08:00'
    const { longitude, latitude, gender } = input
    const z = await o.call('calculate_ziwei_chart', { datetime, gender, longitude,
      clock: 'civil', dayBoundary: input.midnight ? 'midnight' : 'zi-23', leapMonth: 'split-halves' })
    const w = await o.call('calculate_western_natal_chart', { datetime, longitude, latitude, houseSystem: 'whole-sign', orb: 6 })
    const life = z.palaces[z.lifePalaceIndex]
    assert.equal(summary.pillars, pillarLine(chart))
    assert.equal(summary.lifeBranch, life.branch)
    assert.equal(summary.bodyBranch, z.palaces[z.bodyPalaceIndex].branch)
    assert.equal(summary.lifeStars, life.majorStars.map(s => s.name).join(' · ') || '—')
    assert.equal(clocks.instant, w.instant)
    assert.equal(w.instant, z.timing.instant)
    const actual = { sun: w.positions[0].longitude, moon: w.positions[1].longitude,
      ascendant: w.angles.ascendant, midheaven: w.angles.midheaven }
    for (const [key, value] of Object.entries(actual)) {
      const delta = value - summary[key]
      assert(delta >= 0 && delta < 0.00010000001)
    }
    checked.push({ time: input.time, midnight: input.midnight, pillars: summary.pillars,
      life: summary.lifeBranch, body: summary.bodyBranch, stars: summary.lifeStars })
  }
  return checked
}

async function otherTasks(f, o) {
  const relationships = []
  for (const input of [base, { ...base, time: '13:37' }, { date: base.date, gender: base.gender }]) {
    const { rule, status } = await f.call('local_relationship', { input })
    const { reading, chart } = await o.call('read_bazi_relationship', bazi(input))
    assert.deepEqual(reading, rule)
    for (const x of [...rule.evidence, ...rule.otherRelations]) assert.deepEqual(resolve(chart, x.ref), x.value)
    relationships.push({ status, rule: rule.ruleId })
  }
  const line = (await f.call('local_chart', { input: base })).summary.pillars
  const { matches } = await o.call('reverse_bazi_to_solar_times',
    { bazi: line, startYear: 1995, endYear: 1995, dayBoundaryMode: 'ZI_HOUR_23', limit: 20 })
  for (const { solarDateTime } of matches) {
    const input = { ...base, date: solarDateTime.slice(0, 10), time: solarDateTime.slice(11, 16) }
    assert.equal((await f.call('local_chart', { input })).summary.pillars, line)
    assert.equal(pillarLine((await o.call('calculate_bazi_chart', bazi(input))).chart), line)
  }
  const datetime = '2024-04-09T02:00:00+08:00'
  const h = await o.call('compare_western_houses', { ...taipei, datetime })
  assert(h.wholeSignCusps.length === 12 && h.equalCusps.length === 12)
  const venus = h.positions.find(p => p.body === 'Venus')
  const w = await f.call('local_chapter', { input: { ...base, ...taipei, date: '2024-04-09', time: '02:00' },
    chapter: 4, system: 'western', language: 'both' })
  assert.equal(w.fields['/positions/3'].house, venus.wholeSignHouse)
  const bare = await o.call('calculate_western_natal_chart', { datetime })
  assert(bare.positions.length === 10 && bare.positions.every(p => p.house === null))
  const { interactions } = await o.call('detect_bazi_interactions', {
    yearBranch: '午', monthBranch: '寅', dayBranch: '午', hourBranch: '子', dayunBranch: '子', annualBranch: '子',
  })
  assert(interactions.some(x => x.pillars.includes('annual')) && interactions.some(x => x.pillars.includes('dayun')))
  return { relationships, reversed: { pillars: line, confirmed: matches.map(x => x.solarDateTime) },
    venus: { wholeSign: venus.wholeSignHouse, equal: venus.equalHouse },
    positionsWithoutLocation: bare.positions.length, interactions: interactions.length }
}

const f = await connect(root, false)
let o
try {
  o = await connect(other, true)
  const result = { versions, sources, charts: await matchedCharts(f, o), chapters: await chapters(f, o), rules: await patterns(f, o),
    clocks: await clocks(f, o), more: await otherTasks(f, o) }
  if (option === '--json') console.log(JSON.stringify(result, null, 2))
  else {
    assert.deepEqual(result, JSON.parse(readFileSync(new URL('observations.json', import.meta.url))))
    console.log('Both stdio processes reproduced the recorded observations.')
  }
} finally {
  await Promise.all([f.close(), o?.close()])
}
