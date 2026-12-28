import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { chart, directions, offsetText } from '../src/index.mjs'
import { createZiweiPalaceReader, ziweiPalaceEvidence } from '../src/ziwei-palace.mjs'
import { natal } from '../vendor/openfate/ziwei-engine/src/chart.cjs'
import { readZiweiChart } from '../vendor/openfate/ziwei-engine/src/readings.cjs'

const eq = assert.deepStrictEqual
const pairs = readFileSync(new URL('../data/pairs.jsonl', import.meta.url), 'utf8')
  .trim().split('\n').map(JSON.parse)
const morning = Object.freeze({
  date: '1995-06-15', time: '09:37', gender: 'female', offset: 8,
  longitude: 120, latitude: 30, solar: false, midnight: false,
})
const byId = (id) => pairs.find((row) => row.id === id)
const get = (row, path) => row.evidence.fields.find((f) => f.pointer === path).value
const groups = ['majorStars', 'minorStars', 'auxiliaryStars']

test('Travel borrows two names. Their brightness and transformations stay in Life.', () => {
  const report = chart(morning)
  const reader = createZiweiPalaceReader(morning)
  const travel = reader.read('Travel')
  eq(travel.profile, 'fatepal-ziwei-palace/1')
  eq(travel.reading, {
    edition: 'ziwei-readings/1', chapter: 7, id: 'away', rule: 'zw.away.borrow.太陽+太陰',
    mode: 'borrow', sourceIndex: 11, sourcePointer: '/palaces/11/majorStars',
    names: ['太陽', '太陰'],
  })
  eq(travel.reading.rule, report.systems.ziwei.chapters[6].rule)
  const together = report.systems.ziwei.patterns.find((p) => p.id === 'lights-together')
  eq(together.status, 'matched')
  eq(together.checks.children.map((c) => get(travel, c.refs[1])), ['太陽', '太陰'])
  eq(travel.base.majorStars, [])
  eq(travel.base.minorStars, [])
  eq(travel.base.auxiliaryStars.map((star) => star.name), ['封誥', '華蓋', '天月', '截空', '天哭'])
  eq(get(travel, '/palaces/5/majorStars'), [])
  eq(get(travel, '/palaces/5/auxiliaryStars/0/brightness'), null)
  eq(get(travel, '/palaces/11/majorStars/0/brightness'), '不')
  eq(get(travel, '/palaces/11/majorStars/1/brightness'), '廟')
  eq(get(travel, '/palaces/11/majorStars/1/transformation'), '忌')
  eq(travel.transformations.map((t) => t.palaceIndex), [1, 11])
  eq(travel.trines.map((p) => [p.index, p.name]), [[9, '夫妻'], [1, '福德']])
  const life = reader.read('命宫')
  eq(life.base, travel.opposite)
  eq(life.trines.map((p) => [p.index, p.name]), [[3, '官祿'], [7, '財帛']])
  eq(directions('命宮').trines, ['財帛宮', '官祿宮'])
  eq(life.trines[1].majorStars, [])
  eq(life.trines[1].minorStars[0], { name: '文曲', brightness: '廟', transformation: null })
  eq(life.reading.mode, 'seat')
  eq(reader.read('财帛宫').reading.sourceIndex, 1)
  eq(reader.read('遷移'), travel)
  eq(reader.read('迁移宫'), travel)
  eq(reader.read('  trAVel  '), travel)
  eq(reader.read('事業宮'), reader.read('官禄'))
  eq(reader.read('交友'), reader.read('僕役宮'))
  eq(reader.read('仆役'), reader.read('Friends'))
  eq(reader.read('夫妻').base.isBody, true)
  eq(JSON.parse(JSON.stringify(travel)), travel)
  reader.close()
})

test('FPX-018 B keeps local 文昌化科 and opposite 天機化權 distinct even in an empty palace', () => {
  const { a, b } = byId('FPX-018')
  const left = ziweiPalaceEvidence(a, 'Career')
  const right = ziweiPalaceEvidence(b, '事业宫')
  eq([left.timing.dayBoundary, right.timing.dayBoundary], ['midnight', 'zi-23'])
  eq([left.reading.rule, right.reading.rule],
    ['zw.work.seat.破軍.change', 'zw.work.borrow.天機+天梁.change'])
  for (const view of [left, right]) {
    eq(view.base.index, 8)
    eq(view.base.minorStars[0], { name: '文昌', brightness: '陷', transformation: '科' })
    eq(get(view, '/palaces/8/minorStars/0/transformation'), '科')
  }
  eq(right.base.empty, true)
  eq(right.base.majorStars, [])
  eq(right.reading.sourcePointer, '/palaces/2/majorStars')
  eq(get(right, '/palaces/2/majorStars/0/transformation'), '權')
  eq(right.transformations.map((t) => [t.pointer, t.ref]), [
    ['/transformations/1', '/palaces/2/majorStars/0/transformation'],
    ['/transformations/2', '/palaces/8/minorStars/0/transformation'],
  ])
  const allEmpty = ziweiPalaceEvidence(byId('FPX-002').b, 'Partnership')
  eq(allEmpty.base.index, 10)
  for (const key of groups) eq(get(allEmpty, '/palaces/10/' + key), [])
  eq(allEmpty.reading.names, ['天同', '太陰'])
})

test('Only valid selectors and complete clock inputs are accepted. Results and private roots detach.', () => {
  for (const bad of [{ time: '' }, { time: '24:00' }, { offset: 3.001 }, { latitude: 90 },
    { timeZone: 'UTC' }, { solar: 0 }, { date: '1995-02-29' }])
    assert.throws(() => createZiweiPalaceReader({ ...morning, ...bad }))
  const reader = createZiweiPalaceReader(morning)
  for (const key of [-1, 12, 1.1, Infinity, NaN, '0', '12', '身宮', 'life-body', '', [], {}, null, undefined])
    assert.throws(() => reader.read(key), RangeError)
  const before = reader.read(5)
  const copy = reader.read(5)
  assert(!JSON.stringify(copy).includes(morning.date))
  assert(!JSON.stringify(copy).includes(morning.time))
  eq(copy.evidence.root.document, 'openfate-ziwei-natal/1')
  copy.opposite.majorStars[1].brightness = 'edited'
  copy.reading.names.push('edited')
  copy.base.majorStars.push('edited')
  copy.transformations[0].ref = 'edited'
  copy.evidence.fields[0].value = 'edited'
  reader.root().palaces[5].name = 'edited'
  reader.list()[5].name = 'edited'
  eq(reader.read(5), before)
  eq(reader.list()[5].name, '遷移')
  eq(reader.root().palaces[5].name, '遷移')
  reader.close()
  reader.close()
  for (const fn of [reader.list, reader.root, () => reader.read(5)]) assert.throws(fn, /closed/)
  eq(before.base.name, '遷移')
  const { midnight, solar, ...defaults } = morning
  eq(ziweiPalaceEvidence(defaults, 'Life').timing,
    { clock: 'apparent-solar', dayBoundary: 'midnight', leapMonth: 'split-halves' })
})

test('The reader keeps the clock and leap-month choices of the full chart', () => {
  for (const input of [
    { ...morning, date: '2020-06-15', time: '02:59', midnight: true },
    { ...morning, date: '2026-08-19', time: '23:12', offset: 5.75,
      longitude: 85.324, latitude: 27.7172, solar: true },
    { ...morning, date: '2024-02-29', time: '23:00', longitude: 123.097, solar: true },
  ]) {
    const reader = createZiweiPalaceReader(input)
    const raw = reader.root()
    const { timing, chapters } = chart(input).systems.ziwei
    eq(raw.timing, timing)
    const life = reader.read('命')
    eq(life.reading.rule, chapters[0].rule)
    eq(life.timing.leapMonth, 'split-halves')
    if (input.date === '2020-06-15')
      eq(raw.lunar, { year: 2020, month: 4, day: 24, isLeap: true })
    if (input.date === '2024-02-29') eq(raw.timing.placementDate, '2024-03-01')
    reader.close()
  }
})

// Cross-check the public inputs directly with the natal engine. Fields are checked
// from the source towards the reader, so dropping a null or an empty group fails too.
function native(input) {
  return natal({
    datetime: input.date + 'T' + input.time + ':00' + offsetText(input.offset),
    gender: input.gender, longitude: input.longitude,
    clock: input.solar ? 'apparent-solar' : 'civil',
    dayBoundary: input.midnight ? 'midnight' : 'zi-23',
  })
}

function validateFields(result, raw, indices) {
  const fields = new Map(result.evidence.fields.map(({ pointer, value }) => [pointer, value]))
  eq(fields.size, result.evidence.fields.length)
  function consume(value, path) {
    if (value !== null && typeof value === 'object' && Object.keys(value).length) {
      for (const key of Object.keys(value)) consume(value[key], path + '/' + key)
      return
    }
    eq(fields.get(path), value, path)
    fields.delete(path)
  }
  const expected = []
  raw.transformations.forEach((change, k) => {
    if (!indices.includes(change.palaceIndex)) return
    const pointer = '/transformations/' + k
    expected.push({ ...change, pointer })
    eq(fields.get(change.ref), change.type)
    eq(fields.get(change.ref.replace(/transformation$/, 'name')), change.star)
    consume(change, pointer)
  })
  for (const i of indices) consume(raw.palaces[i], '/palaces/' + i)
  eq(result.transformations, expected)
  eq(fields.size, 0)
}

test('168 public pairs cover 336 chart sides and all 4,032 native palace selections', (t) => {
  const counts = {
    sides: 0, selections: 0, empty: 0, allGroupsEmpty: 0, emptyWithLocalChange: 0,
    emptyWithBothChanges: 0, major: 0, minor: 0, auxiliary: 0, minorChanges: 0, wrappedOpposites: 0,
  }
  let pointers = 0
  eq(pairs.length, 168)
  for (const pair of pairs) {
    for (const [side, summary] of [['a', pair.left], ['b', pair.right]]) {
      const raw = native(pair[side])
      const reader = createZiweiPalaceReader(pair[side])
      try {
        eq(reader.root(), raw)
        eq(raw.timing.placementDate, summary.ziweiDate)
        const { chapters } = readZiweiChart(raw)
        const listed = reader.list()
        eq(listed.length, 12)
        eq(new Set(listed.map((item) => item.english)).size, 12)
        counts.sides++
        for (const p of raw.palaces) {
          const i = p.index
          const view = reader.read(i)
          const positions = [view.base, view.opposite, ...view.trines]
          const indices = [i, (i + 6) % 12, (i + 4) % 12, (i + 8) % 12]
          eq(positions.map((q) => q.index), indices)
          eq(view.opposite.opposite, i)
          for (const q of positions) {
            const { english, pointer, empty, ...original } = q
            eq(original, raw.palaces[q.index])
            eq(pointer, '/palaces/' + q.index)
            eq(empty, !q.majorStars.length)
            eq(listed[q.index].english, english)
          }
          if (p.isLife) {
            eq(p.branch, summary.lifeBranch)
            eq(p.majorStars.map((s) => s.name).join(' · ') || '—', summary.lifeStars)
          }
          const source = p.majorStars.length ? p : raw.palaces[p.opposite]
          const reading = view.reading
          eq(reading.mode, source === p ? 'seat' : 'borrow')
          eq(reading.sourceIndex, source.index)
          eq(reading.sourcePointer, '/palaces/' + source.index + '/majorStars')
          eq(reading.names, source.majorStars.map((s) => s.name))
          const chapter = chapters[reading.chapter - 1]
          eq(chapter.refs[0], '/palaces/' + i + '/name')
          eq([reading.id, reading.rule], [chapter.id, chapter.rule])
          validateFields(view, raw, indices)
          pointers += view.evidence.fields.length
          counts.selections++
          counts.major += p.majorStars.length
          counts.minor += p.minorStars.length
          counts.auxiliary += p.auxiliaryStars.length
          counts.minorChanges += p.minorStars.filter((s) => s.transformation !== null).length
          if (i >= 6) counts.wrappedOpposites++
          if (!p.majorStars.length) {
            counts.empty++
            if (!p.minorStars.length && !p.auxiliaryStars.length) counts.allGroupsEmpty++
            if (view.transformations.some((x) => x.palaceIndex === i)) {
              counts.emptyWithLocalChange++
              if (source.majorStars.some((s) => s.transformation !== null)) counts.emptyWithBothChanges++
            }
          }
        }
      } finally {
        reader.close()
      }
    }
  }
  eq(counts, {
    sides: 336, selections: 4032, empty: 670, allGroupsEmpty: 1, emptyWithLocalChange: 15,
    emptyWithBothChanges: 11, major: 4704, minor: 4704, auxiliary: 13440,
    minorChanges: 156, wrappedOpposites: 2016,
  })
  eq(pointers, 480328)
  t.diagnostic(JSON.stringify({ ...counts, pointers }))
})
