// MIT · FatePal contributors. Synthetic inputs only.
import test from 'node:test'
import assert from 'node:assert/strict'
import { cases, example } from '../src/cases.mjs'
import { chart, resolveZone } from '../src/index.mjs'
import { runTool, tools } from '../src/local-tools.mjs'
import { readingComparison } from '../src/reading-comparison.mjs'
import { personalReport, reportMarkdown, reportTopics } from '../src/personal-report.mjs'

const languages = ['en', 'zh-CN', 'zh-TW']
const demo = (id) => cases.find((c) => c.id === id)
const midnight = demo('FPX-018')
const ny = demo('FPX-049')
const earlier = { ...ny.a, timeZone: ny.zone }
const later = { ...ny.b, timeZone: ny.zone }
const invoked = new Set()
function tool(name, args) {
  const r = runTool(name, args)
  assert.ok(r?.structuredContent)
  invoked.add(name)
  return r.structuredContent
}

test('Topic, language, evidence and Markdown survive a JSON round trip', () => {
  assert.deepEqual(reportTopics(), reportTopics('zh-CN'))
  assert.deepEqual(reportTopics().map(({ id }) => id), ['work', 'connection', 'rhythm'])
  const input = Object.freeze({ ...example })
  const source = chart(input)
  for (const language of languages) {
    for (const { id: topic, question } of reportTopics(language)) {
      const r = personalReport(Object.freeze({ left: input, topic, language }))
      assert.equal(r.comparison, null)
      assert.equal(r.profile, 'fatepal-personal-report/1')
      assert.equal(r.question, question)
      assert.equal(r.language, language)
      assert.equal(r.sides.length, 1)
      assert.ok(r.checks.length >= 2)
      assert.notEqual(r.summary, r.sides[0].finding)
      assert.deepEqual(JSON.parse(JSON.stringify(r)), r)
      const md = reportMarkdown(r)
      assert.equal(md, reportMarkdown(JSON.parse(JSON.stringify(r))))
      assert.match(md, /CC BY 4\.0/)
      assert.match(md, /FatePal contributors/)
      assert.ok(md.includes(r.attribution.sources[0]))
      assert.ok(md.includes(r.sides[0].alternative))
      assert.ok(md.includes(r.sides[0].clocks.instant))
      assert.doesNotMatch(md, /undefined|\[object Object\]|NaN|Infinity/)
      assert.deepEqual(r.sides[0].sections.map((s) => s.system), ['bazi', 'ziwei', 'western'])
      for (const s of r.sides[0].sections) {
        const c = source.systems[s.system].chart
        assert.ok(s.chapters.length && s.evidence.length)
        for (const { root, pointer, value } of s.evidence) {
          assert.equal(root, 'systems.' + s.system + '.chart')
          const expected = pointer.slice(1).split('/').reduce((node, k) => node[k], c)
          assert.deepEqual(value, expected)
          assert.ok(md.includes('`' + pointer + '` = `' + JSON.stringify(value) + '`'))
        }
      }
    }
  }
})

test('The two day boundaries keep natal stars, borrowed stars and transformations separate', () => {
  const r = personalReport({ left: midnight.a, right: midnight.b, topic: 'work' })
  assert.deepEqual(r.comparison.changedInputs, ['midnight'])
  assert.equal(r.sides[0].clocks.instant, r.sides[1].clocks.instant)
  assert.deepEqual(r.sides.map((s) => s.clocks.ziweiDate), ['2016-06-19', '2016-06-20'])
  const [a, b] = r.sides.map((s) => s.sections[1])
  assert.equal(a.palace.mode, 'seat')
  assert.deepEqual(b.palace, { index: 8, opposite: 2, sourceIndex: 2, mode: 'borrow' })
  assert.match(a.text, /破军/)
  assert.match(b.text, /天机、天梁/)
  const raw = Object.fromEntries(b.evidence.map((f) => [f.pointer, f.value]))
  assert.deepEqual(raw['/palaces/8/stars'], [])
  assert.deepEqual(raw['/palaces/8/changes'], ['文昌化科'])
  assert.deepEqual(raw['/palaces/2/stars'], ['天機', '天梁'])
  assert.deepEqual(raw['/palaces/2/changes'], ['天機化權'])
  assert.equal(b.chapters[0].rule, 'zw.work.borrow.天機+天梁.change')
  assert.ok(r.comparison.stable.includes('天顶黄经 · 262.9198°'))
  assert.match(r.summary, /破军.*天机、天梁/)
  assert.match(r.scope.join(' '), /2016-06-20/)
  const same = personalReport({ topic: 'work', left: midnight.a, right: midnight.a, language: 'en' })
  assert.deepEqual(same.comparison.changed, [])
  assert.deepEqual(same.comparison.changedInputs, [])
  assert.ok(same.comparison.chapters.every((x) => x.kind === 'unchanged'))
})

test('An unchanged chapter can have different evidence', () => {
  const { a: left, b: right } = demo('FPX-121')
  const r = personalReport({ topic: 'work', left, right, language: 'en' })
  const ref = readingComparison(left, right)
  const mc = r.comparison.chapters.find((x) => x.system === 'western' && x.id === 'midheaven')
  assert.equal(mc.kind, 'evidence-only')
  assert.equal(mc.changed.reading, false)
  assert.equal(mc.changed.evidence, true)
  assert.ok(mc.modified.length > 0)
  assert.deepEqual(mc.modified, ref.chapters.find((x) => x.system === 'western' && x.id === mc.id).en.modified)
  assert.match(r.comparison.reading, /1 changed in evidence alone/)
})

test('All seven local tools provide independent checks, without treating a stem role as a pattern match', () => {
  const r = personalReport({ topic: 'connection', left: earlier, right: later, language: 'en' })
  const [a, b] = r.sides
  const resolved = tool('local_resolve_time', { local: a.clocks.local, timeZone: earlier.timeZone })
  assert.equal(resolved.status, 'fold')
  assert.deepEqual(resolved.candidates.map((x) => x.chartOffset), [-4, -5])
  assert.deepEqual([a, b].map((x) => x.clocks.instant),
    ['2021-11-07T05:30:00.000Z', '2021-11-07T06:30:00.000Z'])
  assert.deepEqual([a, b].map((x) => x.clocks.zoneCheck.occurrence), [1, 2])
  assert.match(r.scope.join(' '), /independent record/)
  const local = tool('local_chart', { input: earlier, includeClocks: true })
  assert.deepEqual(a.clocks.zoneCheck, local.zoneChecks.input)
  for (const [k, v] of Object.entries(local.clocks)) assert.equal(a.clocks[k], v)
  for (const k of ['clock', 'dayStartsAt', 'clockDeltaSeconds', 'clockSplit'])
    assert.deepEqual(a.clocks[k], local.timing[k])
  const rel = tool('local_relationship', { input: earlier })
  const reader = a.sections[0].relationship
  assert.equal(reader.ruleId, rel.rule.ruleId)
  assert.deepEqual(reader.selected, rel.rule.evidence.map((x) => x.ref))
  assert.deepEqual(reader.additional, rel.rule.otherRelations.map((x) => x.ref))
  assert.deepEqual(r.attribution.relationship, rel.credit)
  for (const s of a.sections) {
    const catalog = tool('local_catalog', { system: s.system })
    for (const c of s.chapters) {
      assert.deepEqual(catalog.chapters[c.number - 1], { number: c.number, id: c.id })
      const pick = { system: s.system, chapter: c.number, language: 'both' }
      const field = tool('local_chapter', { input: earlier, ...pick })
      assert.deepEqual(c.pointers, field.readings.en.pointers)
      assert.equal(c.title, field.readings.en.title)
      assert.equal(c.rule, field.rule ?? null)
      const item = tool('local_compare_chapter', { left: earlier, right: later, ...pick })
      const delta = r.comparison.chapters.find((x) => x.system === c.system && x.id === c.id)
      for (const key of ['kind', 'changed', 'added', 'removed', 'modified'])
        assert.deepEqual(delta[key], item.readings.en[key])
    }
  }
  const control = demo('FPX-002').a
  const report = personalReport({ left: control, topic: 'work', language: 'en' })
  assert.match(report.sides[0].sections[0].text, /Hurting Officer/)
  assert.equal(tool('local_rule', { input: control, system: 'bazi', rule: 'hurting' }).result.status, 'review')
  assert.deepEqual([...invoked].sort(), tools.map((x) => x.name).sort())
})

test('Day and hour can split at one second. A solar clock need not share the civil date', () => {
  const left = { ...example, time: '23:00', longitude: 123.097, timeZone: 'Asia/Shanghai', solar: true, midnight: false }
  const r = personalReport({ left, topic: 'rhythm', language: 'en' })
  const c = r.sides[0].clocks
  assert.equal(c.baziClock, '2024-02-29T22:59:59')
  assert.equal(c.ziweiClock, '2024-02-29T23:00:00')
  assert.equal(c.ziweiDate, '2024-03-01')
  assert.equal(c.clockDeltaSeconds, 1)
  assert.deepEqual(c.clockSplit, { day: true, hour: true })
  assert.match(r.scope.join(' '), /different sides/)
  const { solar, midnight, ...short } = example
  const implicit = personalReport({ left: short, topic: 'work' })
  const explicit = personalReport({ left: { ...short, solar: true, midnight: true }, topic: 'work' })
  assert.deepEqual(implicit, explicit)
})

test('Reject bad input without falling back to a default hour or echoing rejected data', () => {
  const privateText = 'do-not-repeat-12345'
  const request = { topic: 'work', left: earlier }
  const bad = (v, code, side = 'A') => {
    for (const language of languages) assert.throws(
      () => personalReport({ ...request, ...v, language }),
      (e) => e.code === code && e.side === side && !e.message.includes(privateText) &&
        (language === 'en' ? !/\p{Script=Han}/u.test(e.message) : /\p{Script=Han}/u.test(e.message)),
    )
  }
  bad({ secret: privateText }, 'REQUEST', null)
  bad({ topic: 'constructor' }, 'TOPIC', null)
  bad({ left: null }, 'INPUT')
  bad({ left: { ...earlier, name: privateText } }, 'INPUT')
  bad({ right: { ...later, offset: -6 } }, 'OFFSET_MISMATCH', 'B')
  bad({ right: { ...later, time: '24:00' } }, 'TIME_REQUIRED', 'B')
  const { time, offset, ...partial } = earlier
  for (const [values, code] of [
    [partial, 'TIME_REQUIRED'], [{ ...partial, time }, 'FOLD_OFFSET_REQUIRED'],
    [{ ...earlier, date: '2021-03-14', time: '02:30' }, 'ZONE_GAP'],
    [{ ...earlier, date: '2011-12-30', timeZone: 'Pacific/Apia' }, 'ZONE_GAP'],
    [{ ...example, offset: null }, 'OFFSET_REQUIRED'],
    [{ ...example, offset: 8.0001 }, 'OFFSET'], [{ ...example, offset: -13 }, 'OFFSET'],
    [{ ...example, date: '1900-01-01' }, 'DATE'], [{ ...example, date: '2001-02-29' }, 'DATE'],
    [{ ...example, time: privateText }, 'TIME_REQUIRED'], [{ ...example, gender: 'F' }, 'GENDER'],
    [{ ...example, latitude: -90 }, 'COORDINATES'], [{ ...example, longitude: NaN }, 'COORDINATES'],
    [{ ...example, solar: 'false' }, 'CONVENTION'], [{ ...example, midnight: 1 }, 'CONVENTION'],
    [{ ...example, timeZone: privateText }, 'ZONE'], [{ ...example, timeZone: 'Not/AZone' }, 'ZONE'],
    [{ ...example, requiredTzdb: '2025b' }, 'TZDB'], [{ ...earlier, requiredTzdb: '1111z' }, 'TZDB_MISMATCH'],
  ]) bad({ left: values }, code)
  const paris = { ...example, date: '1901-01-01', time: '12:00', timeZone: 'Europe/Paris', offset: 0.15 }
  if (resolveZone(paris, paris.timeZone).candidates.every((x) => x.chartOffset === null))
    bad({ left: paris }, 'UNSUPPORTED_OFFSET')
  const tzdb = resolveZone(earlier, earlier.timeZone).tzdb
  if (tzdb) {
    const r = personalReport({ topic: 'work', left: { ...earlier, requiredTzdb: tzdb } })
    assert.equal(r.sides[0].clocks.zoneCheck.tzdb, tzdb)
  }
  assert.throws(() => reportTopics('fr'), { code: 'LANGUAGE', side: null })
})


// An extra synthetic witness for the precedence rule absent from the 168 fixed pairs.
test('A day–hour combination can coexist with a month–hour clash', () => {
  const left = { ...example, date: '2024-12-09', time: '12:00' }
  const source = chart(left)
  assert.equal(source.summary.pillars, '甲辰 丙子 丁未 丙午')
  const rule = tool('local_relationship', { input: left }).rule
  assert.equal(rule.ruleId, 'day-hour-combination-month-clash')
  for (const language of languages) {
    const s = personalReport({ topic: 'connection', language, left }).sides[0].sections[0]
    assert.equal(s.relationship.ruleId, rule.ruleId)
    assert.deepEqual(s.relationship.selected, rule.evidence.map((item) => item.ref))
    assert.deepEqual(s.evidence.map((f) => f.value),
      ['未', '午', 'COMBINATION_2:day:未|hour:午', 'CLASH:month:子|hour:午'])
  }
})

test('Lord Howe alternatives are thirty minutes apart. A day boundary does not alter elapsed UTC time', () => {
  const { a, b, zone } = demo('FPX-065')
  assert.equal(zone, 'Australia/Lord_Howe')
  const left = { ...a, timeZone: zone }
  const right = { ...b, timeZone: zone }
  const r = personalReport({ topic: 'rhythm', left, right, language: 'zh-TW' })
  const [first, second] = r.sides.map((s) => s.clocks)
  assert.deepEqual([first.offset, second.offset], [11, 10.5])
  assert.equal(Date.parse(second.instant) - Date.parse(first.instant), 1800000)
  assert.equal(first.local, second.local)
  assert.match(r.summary, /兩個不同的 UTC 時刻/)
  const bumped = personalReport({ topic: 'rhythm', left, right: { ...right, midnight: false } })
  assert.deepEqual(bumped.comparison.changedInputs, ['offset', 'midnight'])
  assert.equal(bumped.sides[1].clocks.instant, second.instant)
  assert.match(bumped.summary, /多个输入栏位同时改变/)
})

test('A shared clock can shift the Midheaven between whole-sign houses at a fixed longitude', () => {
  const {a: left,b: right} = demo('FPX-121')
  const r = personalReport({ topic: 'work', left, right, language: 'en' })
  assert.deepEqual(r.comparison.changedInputs, ['latitude'])
  assert.equal(r.sides[0].clocks.instant, r.sides[1].clocks.instant)
  assert.match(r.summary, /161\.0221°.*house 10.*house 11/)
  assert.ok(r.comparison.stable.includes('Midheaven longitude · 161.0221°'))
  assert.ok(r.comparison.changed.some((x) => x.includes('house 10 → Virgo · house 11')))
})
