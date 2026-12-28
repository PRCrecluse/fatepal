import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { examples } from '../experiments/window/examples.mjs'
import {
  bounds,
  clockSplit,
  timeline,
  scan,
  inputAt,
  chapterAt,
  columns,
} from '../experiments/window/scan.mjs'
import { chart } from '../src/index.mjs'
import { ziweiRuleEvidence } from '../src/ziwei-evidence.mjs'
import { comparisonDetails } from '../src/comparison-details.mjs'
import { words } from '../web/window/words.mjs'
import { guide } from '../web/window/guide.mjs'
import { csv, bands, markdown } from '../web/window/format.mjs'
import { form, summary, reading, details } from '../web/window/view.mjs'

const sample = (n) => examples[n - 1].input
const fixed = { ...sample(1), offset: 8 }
delete fixed.zone
const minute = { ...fixed, to: fixed.from }
const file = (name) =>
  readFileSync(new URL('../experiments/window/' + name, import.meta.url), 'utf8')

test('A range is inclusive and never stretches past the supported last date', () => {
  assert.equal(bounds(minute).count, 1)
  assert.equal(bounds(sample(11)).count, 31)
  assert.equal(bounds(sample(14)).count, 1440)
  assert.equal(bounds({ ...minute, from: '15:31', to: '15:30' }).count, 1440)
  for (const [change, code] of [
    [{ zone: 'Asia/Taipei' }, 'ZONE'],
    [{ offset: 8.001 }, 'OFFSET'],
    [{ offset: 15 }, 'OFFSET'],
    [{ offset: '8' }, 'OFFSET'],
    [{ date: '2025-02-29' }, 'DATE'],
    [{ date: '2098-12-31', to: '01:00' }, 'DATE'],
    [{ to: '24:00' }, 'TIME'],
    [{ latitude: 90 }, 'COORD'],
    [{ longitude: Infinity }, 'COORD'],
    [{ name: 'test' }, 'FIELDS'],
    [{ gender: 0 }, 'CONVENTION'],
    [{ midnight: 'false' }, 'CONVENTION'],
    [{ solar: null }, 'CONVENTION'],
  ])
    assert.throws(
      () => bounds({ ...minute, ...change }),
      (e) => e.code === code,
    )
  assert.throws(
    () => timeline({ ...sample(1), zone: 'Unknown/City' }),
    (e) => e.code === 'TIME_ZONE',
  )
  assert.equal(timeline({ ...minute, offset: 5.75 }).schedule[0].utc, '2024-02-29T17:00:00Z')
})

test('A missing minute, a single instant and an unsupported offset carry no stability count', () => {
  for (const [input, quality, count] of [
    [sample(6), 'gap', 0],
    [minute, 'one', 1],
    [{ ...sample(1), date: '1901-01-01', zone: 'Europe/Paris' }, 'partial', 0],
  ]) {
    const r = scan(input)
    assert.equal(r.stats.quality, quality)
    assert.equal(r.stats.canCompare, false)
    assert.equal(r.stats.stableFields, null)
    assert.equal(r.stats.stableChapters, null)
    assert.deepEqual(r.stats.matchedThroughout, [])
    assert.equal(r.rows.length, count)
    assert.equal(r.segments.length, count)
    if (quality === 'partial') assert.equal(r.clock.unsupported[0].offset, '+00:09:21')
    if (!count)
      assert.throws(
        () => chapterAt(r, 0, 'bazi', 'love'),
        (e) => e.code === 'SELECTION',
      )
  }
  const all = timeline(sample(12))
  assert.deepEqual([all.wallMinutes, all.skipped, all.schedule.length], [1440, 1440, 0])
})

test('Rollback visits both offsets in UTC order, including a one-label window', () => {
  const r = timeline(sample(3))
  assert.deepEqual([r.wallMinutes, r.repeated, r.extra, r.schedule.length], [21, 21, 21, 42])
  for (let i = 0; i < 21; i++) {
    const [a, b] = [r.schedule[i], r.schedule[i + 21]]
    assert.equal(a.local, b.local)
    assert.equal(Date.parse(b.utc) - Date.parse(a.utc), 3600000)
    assert.deepEqual([a.occurrence, b.occurrence, a.candidates, b.candidates], [1, 2, 2, 2])
  }
  const one = scan({ ...sample(3), to: '01:20' })
  assert.equal(one.stats.canCompare, true)
  assert.equal(one.stats.termWarnings, 2)
  assert.equal(one.rows[0].atInstant.month, '己亥')
  assert.equal(one.rows[0].month, '戊戌')
  assert.equal(one.segments.length, 2)
  assert.equal(bands(one, 'month').length, 2)
  const lord = timeline(sample(7))
  assert.deepEqual([lord.wallMinutes, lord.repeated, lord.schedule.length], [61, 30, 91])
  const jump = timeline(sample(8))
  assert.deepEqual([jump.skipped, jump.schedule.length], [30, 31])
  assert.equal(timeline(sample(13)).skipped, 15)
})

test('A second can cross the day without crossing a two-hour boundary', () => {
  const pos = (a, b, m) => clockSplit('2024-02-29T' + a, '2024-02-29T' + b, m)
  assert.deepEqual(pos('22:59:59', '23:00:00', true), { day: false, hour: true })
  assert.deepEqual(pos('22:59:59', '23:00:00', false), { day: true, hour: true })
  for (const [n, signed, hour] of [
    [15, -86400, false],
    [16, 1, true],
    [17, 1, false],
  ]) {
    const r = scan(sample(n))
    assert.equal(r.stats.boundaryWarnings, n === 15 ? 3 : 1)
    assert.deepEqual(r.rows[1].clockSplit, { day: true, hour })
    assert.equal(r.rows[1].clockDeltaSeconds, signed)
    if (n === 15) assert.equal(r.rows[1].ziweiDate, '2011-12-30')
  }
})

test('Day changes affect the text and cited fields independently, with exact first-change positions', () => {
  const x = { ...fixed, from: '22:59', to: '23:01' }
  const r = scan(x),
    midnight = scan({ ...x, midnight: true })
  assert.deepEqual([r.stats.stableFields, midnight.stats.stableFields], [6, 9])
  assert.deepEqual(
    r.segments.map((s) => [s.first, s.last]),
    [
      [0, 0],
      [1, 2],
    ],
  )
  assert.deepEqual(r.fields.find((f) => f.key === 'day').values, ['癸亥', '甲子'])
  assert.equal(r.chapters.length, 39)
  assert.equal(r.rules.length, 147)
  assert.equal(r.rules.filter((q) => q.system === 'ziwei').length, 83)
  for (const q of r.rules)
    assert.equal(
      Object.values(q.statuses).reduce((a, b) => a + b),
      3,
    )
  const english = chapterAt(r, 0, 'bazi', 'love', 'en')
  const original = chapterAt(r, 0, 'bazi', 'love', 'zh-CN')
  assert.notEqual(original.title, english.title)
  assert.notDeepEqual(original.evidence, english.evidence)
  assert.throws(
    () => chapterAt(r, 3, 'ziwei', 'life'),
    (e) => e.code === 'SELECTION',
  )
  assert.throws(
    () => chapterAt(r, 1, 'bazi', 'typo'),
    (e) => e.code === 'CHAPTER',
  )
  assert.ok(r.chapters.some((c) => c.firstChange.english !== c.firstChange.evidence))
  assert.deepEqual(
    r.fields.map((x) => x.key),
    columns,
  )
})

test('The three editions and downloads preserve selected times and natal pointers', () => {
  const r = scan({ ...fixed, from: '22:59', to: '23:01' })
  const [a, b] = [0, 1].map((i) => inputAt(r.input, r.rows[i]))
  const comparison = comparisonDetails(a, b),
    rep = chart(b)
  const inspection = ziweiRuleEvidence(rep, 'wealth-shade-seal')
  const data = csv(r.rows)
  assert.equal(data.trim().split('\n').length, 4)
  const labels = file('observations.csv').split('\n')
  assert.equal(data.split('\n')[0].replaceAll('"', ''), labels[0].replace('case,', ''))
  const raw = labels.find((line) => line.startsWith('"FPW-001","15",'))
  assert.equal(data.split('\n')[2], raw.replace('"FPW-001","15",', '"1",'))
  const keys = []
  for (const lang of ['en', 'zh-CN', 'zh-TW']) {
    const z = words(lang),
      convert = (s) => s
    keys.push(Object.keys(z).sort())
    assert.equal(z.names.length, examples.length)
    assert.equal(guide(lang).answer.length, 6)
    const [left, right] = [0, 1].map((i) => chapterAt(r, i, 'bazi', 'love', lang))
    const info = { left, right, index: 1, comparison, inspection }
    const views = [
      form(z, examples),
      summary(r, z, convert),
      reading(r, z, convert, [{ id: inspection.rule.id, name: inspection.rule.name, en: 'test' }]),
      ...Object.values(details(r, info, z, convert)),
    ]
    const doc = markdown(r, z, convert, info)
    for (const body of [...views, doc]) assert.doesNotMatch(body, /undefined|NaN|\[object Object\]/)
    for (const item of [
      '22:59',
      '23:00',
      inspection.fields[0].pointer,
      'creativecommons.org/licenses/by/4.0/',
      left.title,
      z.limit,
    ])
      assert.ok(doc.includes(item), item)
    assert.doesNotMatch(doc, /https?:\/\/\S+\?[^ \n]*(?:from|time|longitude)=/)
  }
  assert.deepEqual(keys[0], keys[1])
  assert.deepEqual(keys[0], keys[2])
})

test('English notes compare their own cited fields, even when the original chapter omits a longitude', () => {
  const x = {
    ...fixed,
    date: '1995-06-15',
    from: '09:30',
    to: '09:31',
    latitude: 30,
    midnight: true,
  }
  const r = scan(x)
  const c = r.chapters.find((ch) => ch.system === 'western' && ch.id === 'sun')
  assert.deepEqual([c.firstChange.evidence, c.firstChange.englishEvidence], [null, 1])
  for (const [mode, lang] of [
    ['evidence', 'zh-TW'],
    ['englishEvidence', 'en'],
  ]) {
    const [a, b] = [0, 1].map((i) => chapterAt(r, i, 'western', 'sun', lang).evidence)
    assert.equal(JSON.stringify(a) === JSON.stringify(b), c.firstChange[mode] === null)
    assert.equal(
      r.stats.stableChapters[mode],
      r.chapters.filter((ch) => ch.firstChange[mode] === null).length,
    )
  }
})

test('A solar-term mismatch can disable cycles without changing any of the twelve labels', () => {
  const r = scan({
    ...sample(1),
    date: '2025-02-03',
    from: '14:09',
    to: '14:12',
    zone: 'Europe/London',
    longitude: -0.1,
    latitude: 51.5,
    midnight: true,
  })
  assert.equal(r.stats.stableFields, 12)
  assert.equal(r.stats.onsetWarnings, 2)
  assert.deepEqual(
    r.rows.map((x) => x.onsetStatus),
    ['CALCULATED', 'CALCULATED', 'UNAVAILABLE', 'UNAVAILABLE'],
  )
  assert.ok(r.rows[0].cycleStart && r.rows[1].firstCycle)
  for (const row of r.rows.slice(2)) {
    assert.equal(row.onsetReason, 'PILLAR_TERM_BOUNDARY_MISMATCH')
    assert.deepEqual([row.cycleDirection, row.cycleStart, row.firstCycle], ['', '', ''])
  }
})
