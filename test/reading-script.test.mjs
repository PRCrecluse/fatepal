import test from 'node:test'
import assert from 'node:assert/strict'
import { Converter } from 'opencc-js'
import { readingScript, traditionalize } from '../web/reading-script.mjs'
import { renderChapter } from '../web/compare/render.mjs'

const tw = readingScript('zh-TW')
const cn = readingScript('zh-CN')
const en = readingScript('en')

test('Traditional readings retain stems, branches and ordinary words verbatim', () => {
  const text = '紫微斗數。七殺朝斗。乙丑年，時干、藏干、明干、透干。丑位，辰戌丑未。'
    + '還是只是沒想好？原先為了解決的事。做錯了如何收拾？工作一出狀況。午後、皇后。'
  assert.equal(tw(text), text)
  assert.equal(cn(text), Converter({ from: 'tw', to: 'cn' })(text))
  assert.equal(en(text), text)
  assert.equal(tw('乾脆，幹部，戰鬥，醜陋。'), '乾脆，幹部，戰鬥，醜陋。')
})

test('Table cells and simplified UI copy still use the intended script', () => {
  for (const text of ['藏干', '干支', '丑', '子丑', '乙丑', '丁丑', '己丑', '辛丑', '癸丑'])
    assert.equal(traditionalize(text), text)
  assert.equal(traditionalize('七杀、偏财、伤官'), '七殺、偏財、傷官')
  assert.equal(traditionalize('紫微斗数'), '紫微斗數')
  assert.equal(traditionalize('干部、干净、丑陋、战斗、皇后、之后'), '幹部、乾淨、醜陋、戰鬥、皇后、之後')
  assert.equal(traditionalize('一只猫'), '一隻貓')
})

test('Only the separately identified interaction label uses mixed-source spellings', () => {
  const label = 'Clash (丑未相冲)'
  assert.equal(tw(label, 'interaction'), 'Clash (丑未相沖)')
  assert.equal(tw(label), label)
  assert.equal(en(label, 'interaction'), label)
  assert.equal(cn(label, 'interaction'), label)
  assert.equal(tw('三会、无恩之刑、持势之刑、无礼之刑', 'interaction'), '三會、無恩之刑、持勢之刑、無禮之刑')
})

test('The comparison changes only display text and keeps identifiers and evidence escaped', () => {
  const label = 'Clash (丑未相冲)'
  const id = 'CLASH:day:丑|hour:未'
  const pointer = '/interactions/0/id'
  const x = { dayBranch: '丑', hourBranch: '未', ruleId: 'day-hour-clash',
    selected: [{ label, id, pointer }], other: [] }
  const side = { title: '七殺朝斗', parts: [{ name: '藏干', text: '時干甲，丑位。<script>' }], pointers: [pointer] }
  const view = { left: side, right: side, changed: {}, modified: [], kind: 'unchanged' }
  const item = { id: 'love', system: 'bazi', number: 2, zh: view }
  const r = { fields: { bazi: { [pointer]: { left: id, right: id } } }, relationship: { left: x, right: x } }
  const before = JSON.stringify([r, item])
  const html = renderChapter(r, item, 'zh', {}, tw)
  for (const s of ['七殺朝斗', '藏干', '時干甲，丑位。&lt;script&gt;', 'Clash (丑未相沖)', id, pointer])
    assert(html.includes(s), s)
  assert(!html.includes('<script>'))
  assert.equal(JSON.stringify([r, item]), before)
})
