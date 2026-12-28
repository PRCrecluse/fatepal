import assert from 'node:assert/strict'
import test from 'node:test'
import { natal } from '../vendor/openfate/ziwei-engine/src/chart.cjs'
import iztro from '../vendor/openfate/ziwei-engine/vendor/iztro/lib/index.js'
import table from '../vendor/openfate/ziwei-engine/vendor/iztro/lib/data/heavenlyStems.js'
import { ziweiTiming, ziweiTimingWindow, ZiweiTimingError, maxTimingDays } from '../src/ziwei-timing.mjs'
import { ziweiTimingMarkdown } from '../src/ziwei-timing-text.mjs'

const eq = assert.deepStrictEqual
const ptr = (obj, path) => path.slice(1).split('/').reduce((v, k) => v[k], obj)
const birth = (date = '1995-06-15', opts = {}, time = '09:37') => natal({
  datetime: date + 'T' + time + ':00+08:00', gender: 'female',
  longitude: 120, clock: 'civil', dayBoundary: 'midnight', ...opts,
})
const raw = birth()
const day = '2025-08-08'
const hasCode = (code) => (error) => error instanceof ZiweiTimingError && error.code === code

test('Two identical pairs can place the same star in different layer palaces', () => {
  const before = structuredClone(raw)
  const config = structuredClone(iztro.astro.getConfig())
  const view = ziweiTiming(raw, day)
  eq(view.lunar, { year: 2025, month: 6, day: 15, isLeap: true })
  eq(view.nominalAge, 31)
  const { decadal, age, yearly, monthly } = view.layers
  eq(Object.values(view.layers).map((v) => [v.index, v.stem + v.branch]),
    [[11,'乙亥'],[1,'己卯'],[5,'癸未'],[3,'乙巳'],[9,'癸未']])
  eq([age.seat.name, age.seat.branch, monthly.seat.name, monthly.seat.branch], ['遷移','未','夫妻','亥'])
  eq(decadal.proof.range, [26, 35])
  eq(ptr(raw, decadal.proof.rangeRef), [26, 35])
  eq(monthly.proof, { yearlyIndex: 3, birthMonth: 5, birthHourIndex: 5, targetMonth: 6,
    birthLeapShift: 0, targetLeapShift: 0 })
  assert(view.overlaps.some((o) => o.left === 'age' && o.right === 'monthly' && o.samePair && !o.sameSeat))
  eq(age.transformations.map((r) => [r.star, r.type, r.palaceIndex]),
    [['破軍','祿',8],['巨門','權',1],['太陰','科',11],['貪狼','忌',0]])
  const m = monthly.transformations[2]
  eq([m.star, m.type, m.natalType, m.natalPalace, m.layerPalace], ['太陰','科','忌','命宮','福德'])
  eq([age.transformations[2].layerPalace, yearly.transformations[3].layerPalace], ['遷移','財帛'])
  eq([m.starRef, m.natalTypeRef, m.ruleRef], ['/palaces/11/majorStars/1/name',
    '/palaces/11/majorStars/1/transformation', '/heavenlyStems/guiHeavenly/mutagen/2'])
  eq([ptr(raw, m.starRef), ptr(raw, m.natalTypeRef), ptr(table, m.ruleRef)], ['太陰','忌','taiyinMaj'])
  eq(monthly.transformations[0].natalType, null)
  eq(raw, before)
  eq(iztro.astro.getConfig(), config)
  assert(!JSON.stringify(view).includes('09:37'))
})

test('A daily scan retains both stable first days and the change on leap day 16', () => {
  const span = ziweiTimingWindow(raw, '2025-07-24', '2025-08-24')
  eq(span.days, 32)
  eq(span.events.map((e) => [e.date, e.kind, e.changed, e.layers.monthly.index]), [
    ['2025-07-25','leap-start',[],9],
    ['2025-08-09','leap-second-half',['monthly'],10],
    ['2025-08-23','month-start',[],10],
  ])
  eq(span.endpointChanges, { changed: ['monthly'], seats: ['monthly'], transformations: ['monthly'], status: [] })
  const m = ziweiTiming(raw, '2025-08-09').layers.monthly
  eq([m.stem, m.branch, m.proof.targetMonth, m.proof.targetLeapShift], ['甲','申',7,1])
  const leapBirths = ['2025-08-08','2025-08-09','2025-08-23'].map((label) => {
    const m = ziweiTiming(birth(label), '2026-02-17').layers.monthly
    return [m.proof.birthMonth, m.proof.birthLeapShift, m.index]
  })
  eq(leapBirths, [[6,0,4],[7,1,3],[7,0,3]])
})

test('Nominal age and the yearly layer change at Lunar New Year under the normal profile', () => {
  const span = ziweiTimingWindow(raw, '2026-02-04', '2026-02-17')
  eq(span.events.length, 1)
  const [event] = span.events
  eq([event.previousDate, event.date, event.kind, event.changed],
    ['2026-02-16','2026-02-17','new-year',['age','yearly','monthly']])
  eq([span.first, span.last].map(({ nominalAge, layers: l }) =>
    [nominalAge, l.decadal.index, l.age.index, l.yearly.stem + l.yearly.branch, l.yearly.index, l.monthly.index]),
  [[31,1,5,'乙巳',3,3],[32,1,4,'丙午',4,5]])
  const earlier = birth('2026-02-16', {}, '23:30')
  const later = birth('2026-02-16', { dayBoundary: 'zi-23' }, '23:30')
  eq([earlier, later].map((n) => [n.timing.placementDate, ziweiTiming(n, '2026-02-17').nominalAge]),
    [['2026-02-16',2],['2026-02-17',1]])
  assert.throws(() => ziweiTiming(later, '2026-02-16'), hasCode('BEFORE_PLACEMENT'))
})

test('The childhood row and small limit run independently, and directions can differ', () => {
  const male = birth('1995-06-15', { gender: 'male' })
  const early = ziweiTiming(raw, '1996-06-15').layers
  eq([early.decadal.state, early.decadal.index, early.decadal.seat.name, early.age.index], ['childhood',7,'財帛',10])
  eq(early.decadal.proof.firstDecadeAge, 6)
  const first = ziweiTiming(raw, '2000-06-15').layers.decadal
  eq([first.state, first.index, first.proof.range], ['available',11,[6,15]])
  eq([raw, male].map((n) => {
    const { age, decadal } = ziweiTiming(n, '2026-02-17').layers
    return [age.proof.firstIndex, age.proof.step, age.index, decadal.index]
  }), [[11,-1,4,1],[11,1,6,9]])
})

test('A childhood boundary can leave both the seat and its carriers unchanged', () => {
  const source = birth('1994-06-15')
  eq(source.fiveElementsClass, '水二局')
  const span = ziweiTimingWindow(source, '1995-01-30', '1995-01-31')
  eq([span.first, span.last].map((s) => {
    const d = s.layers.decadal
    return [d.state, d.index, d.stem, d.branch]
  }), [['childhood',11,'丁','丑'],['available',11,'丁','丑']])
  eq(span.events[0].status, ['decadal'])
  assert(span.endpointChanges.changed.includes('decadal'))
  assert(!span.endpointChanges.seats.includes('decadal'))
  assert(!span.endpointChanges.transformations.includes('decadal'))
  assert.match(ziweiTimingMarkdown(span), /childhood ends and the first decade begins/)
})

test('An out-of-range index suppresses all placeholder transformations only in that layer', () => {
  const source = birth('1901-06-15')
  const oracle = iztro.astro.bySolar('1901-06-15', 5, '女', true, 'zh-TW')
  const invalid = oracle.horoscope('2021-07-01', 6).age
  eq([invalid.index, invalid.heavenlyStem, invalid.earthlyBranch, invalid.mutagen.length], [-1,'jia','zi',4])
  eq(ziweiTiming(source, '2020-07-01').layers.age.index, 6)
  const view = ziweiTiming(source, '2021-07-01')
  eq([view.nominalAge, view.layers.decadal.index], [121,9])
  eq(view.layers.age, { state: 'outside-table', limit: 120, index: null, stem: null,
    branch: null, seat: null, palaceNames: null, transformations: null })
  assert(!view.overlaps.some((o) => o.left === 'age' || o.right === 'age'))
  eq(ziweiTiming(source, '2024-07-01').layers.decadal.index, 9)
  const next = ziweiTiming(source, '2025-07-01')
  eq(next.layers.decadal.limit, 124)
  eq(next.layers.decadal.transformations, null)
  eq([next.layers.yearly.index, next.layers.monthly.index], [3,10])
  eq(ziweiTimingWindow(source, '2024-12-01', '2025-04-01').endpointChanges.status, ['decadal'])
  assert.match(ziweiTimingMarkdown(next, 'zh-TW'), /大限表只列到虛歲 124/)
})

test('Date labels, input profile, window length and internal references are checked', () => {
  for (const d of ['1900-01-31','2099-12-31']) eq(ziweiTiming(birth(d), d).nominalAge, 1)
  for (const d of [0, null, new Date(0), '2025-02-29','2025-2-09',day + '\n',day + 'T00:00:00Z','1900-01-30','2100-01-01'])
    assert.throws(() => ziweiTiming(raw, d), hasCode('DATE'))
  eq(ziweiTimingWindow(raw, day, day).events, [])
  eq(ziweiTimingWindow(raw, '2024-01-01', '2024-12-31').days, maxTimingDays)
  assert.throws(() => ziweiTimingWindow(raw, '2024-01-01', '2025-01-01'), hasCode('WINDOW'))
  assert.throws(() => ziweiTimingWindow(raw, day, '2025-08-07'), hasCode('WINDOW'))
  assert.throws(() => ziweiTimingWindow(raw, '1995-06-14', '1995-06-15'), hasCode('BEFORE_PLACEMENT'))
  assert.throws(() => ziweiTiming(birth('1995-06-15', { leapMonth: 'same-month' }), day), hasCode('LEAP_MODE'))
  assert.throws(() => ziweiTiming({ palaces: raw.palaces }, day), hasCode('NATAL'))
  for (const corrupt of [
    (n) => { n.palaces[1].decadeAges[0]++ },
    (n) => { n.transformations[0].ref = '/other' },
    (n) => { n.palaces[11].majorStars.pop() },
    (n) => { n.timing.hourIndex = 12 },
    (n) => { n.lunar.isLeap = true },
    (n) => { n.input.gender = 'male' },
  ]) {
    const copy = structuredClone(raw)
    corrupt(copy)
    assert.throws(() => ziweiTiming(copy, day), hasCode('NATAL'))
  }
})

test('All three renderings retain the same raw evidence and date labels', () => {
  const view = ziweiTiming(raw, day)
  const span = ziweiTimingWindow(raw, '2025-07-24', '2025-08-24')
  for (const [language, sample] of [['en','Tai Yin [11] Inner life'],['zh-CN','太阴 [11] 福德'],['zh-TW','太陰 [11] 福德']]) {
    const md = ziweiTimingMarkdown(view, language)
    for (const phrase of [sample,'癸未','/palaces/11/majorStars/1/transformation','taiyinMaj','/heavenlyStems/guiHeavenly/mutagen/2'])
      assert(md.includes(phrase))
    const dates = ziweiTimingMarkdown(span, language)
    for (const event of span.events) assert(dates.includes(event.date))
    assert(!/undefined|\[object Object\]|09:37/.test(md + dates))
  }
  assert.throws(() => ziweiTimingMarkdown(view, 'unknown'), RangeError)
  assert.throws(() => ziweiTimingMarkdown(raw), TypeError)
})
