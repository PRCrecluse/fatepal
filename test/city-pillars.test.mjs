import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { asJsonLines, hourFromPrintedDay } from '../examples/city-pillars.mjs'

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const file = read('examples/city-pillars.jsonl')
const rows = file.trim().split('\n').map((s) => JSON.parse(s))
const byId = Object.fromEntries(rows.map((row) => [row.id, row]))

test('the city records reproduce all guide settings with stable IDs', () => {
  assert.equal(asJsonLines(), file)
  assert.equal(rows.length, 29)
  assert.equal(Object.keys(byId).length, rows.length)
  assert.equal(new Set(rows.map((r) => r.guide)).size, rows.length)
  for (const row of rows) {
    const [lang, n] = row.id.split(/-(?=\d+$)/)
    assert.equal(row.guide, 'https://prcrecluse.github.io/fatepal/' + lang + '/guides/#step-' + n)
  }
})
test('the printed day determines the Zi stem in five pairs and wraps at Gui', () => {
  for (const [group, result] of [['甲己', '甲子'], ['乙庚', '丙子'], ['丙辛', '戊子'], ['丁壬', '庚子'], ['戊癸', '壬子']]) {
    for (const day of group) assert.equal(hourFromPrintedDay(day, '子'), result)
  }
  assert.equal(hourFromPrintedDay('戊', '丑'), '癸丑')
  assert.equal(hourFromPrintedDay('戊', '寅'), '甲寅')
  for (const input of [['', '丑'], ['癸', ''], ['甲', '申酉'], ['水', '未']])
    assert.throws(() => hourFromPrintedDay(...input), RangeError)
})
test('only the ten late Zi settings prompt review', () => {
  const check = rows.filter((r) => r.comparison === 'review')
  assert.deepEqual(check.map((r) => r.id).sort(),
    ['fr-2', 'it-3', 'ja-2', 'ja-3', 'ko-2', 'pt-br-1', 'pt-br-2', 'vi-1', 'vi-2', 'vi-3'])
  for (const row of check) {
    assert.equal(row.input.midnight, true)
    assert.match(row.baziClock, /T23:/)
    assert.notEqual(row.pillars.split(' ')[3], row.printedDayHour)
  }
  assert.equal(rows.filter((r) => r.comparison === 'match').length, 17)
  assert.equal(byId['fr-2'].pillars, '甲辰 庚午 乙丑 戊子')
  assert.equal(byId['fr-2'].printedDayHour, '丙子')
  assert.equal(byId['fr-3'].pillars, '甲辰 庚午 丙寅 戊子')
  assert.equal(byId['fr-2'].baziClock, byId['fr-3'].baziClock)
})
test('skipped and ambiguous local times stay distinct', () => {
  assert.deepEqual(rows.filter((r) => r.comparison === 'skipped').map((r) => r.id).sort(), ['es-2', 'it-1'])
  assert.equal(byId['es-2'].status, 'gap')
  assert.equal(byId['it-1'].status, 'unknown-hour')
  for (const row of [byId['es-2'], byId['it-1']]) {
    assert.equal(row.pillars, null)
    assert.equal(row.printedDayHour, null)
    assert.equal(row.instant, undefined)
  }
  assert.equal(byId['pt-br-1'].pillars, byId['pt-br-2'].pillars)
  assert.equal(Date.parse(byId['pt-br-2'].instant) - Date.parse(byId['pt-br-1'].instant), 3600000)
})
