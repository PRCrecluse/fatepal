import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import {
  findBirthWindows,
  compareBirthWindow,
  inspectBirthMinute,
  compareWindowChapter,
  caseFile,
  windowIndex,
} from '../src/birth-windows.mjs'
import { resource } from '../src/library.mjs'
import { indexOf, picks, request, stamp } from '../web/mcp/view.mjs'
import { timeline } from '../experiments/window/scan.mjs'

const invoke = (program, args, input) => {
  const p = spawnSync(process.execPath, [program, ...args], {
    input,
    encoding: 'utf8',
    maxBuffer: 8 * 1024 * 1024,
  })
  assert.equal(p.status, 0, p.stderr)
  return p.stdout.trim().split('\n').map(JSON.parse)
}
const sha = (text) => createHash('sha256').update(text).digest('hex')
test('each JSON citation resolves to the same case, fields and UTC observations as the archive', () => {
  const index = windowIndex()
  assert.equal(index.files.length, 17)
  assert.equal(index.dataset.version, '1.0.0')
  const raw = readFileSync('experiments/window/observations.csv', 'utf8').trim().split('\n')
  const names = raw.shift().split(',')
  const restored = []
  let gap = 0,
    fold = 0,
    single = 0,
    crossings = 0,
    total = 0
  for (const [i, window] of index.windows.entries()) {
    const { id } = window
    const receipt = index.files[i]
    const record = caseFile(id)
    assert.equal(sha(record), receipt.sha256)
    assert.equal(receipt.id, id)
    const data = JSON.parse(record)
    assert.equal(data.id, id)
    assert.equal(data.rows.length, window.observations)
    const slots = timeline(data.input).schedule
    assert.equal(slots.length, window.observations)
    const rows = []
    for (let n = 0; n < window.wallMinutes; n++) {
      const local = stamp(window, n),
        time = local.slice(-5)
      assert.equal(indexOf(window, time), n)
      const found = inspectBirthMinute(id, time)
      assert.equal(found.local, local)
      assert.equal(found.citation.sha256, receipt.sha256)
      assert.deepEqual(
        found.citation.pointers,
        found.rows.map((r) => '/rows/' + r.row),
      )
      if (found.status === 'gap') gap++
      else if (found.status === 'fold') fold++
      else {
        assert.equal(found.status, 'unique')
        single++
      }
      assert.equal(found.rows.length, { gap: 0, fold: 2, unique: 1 }[found.status])
      for (const r of found.rows) {
        total++
        if (r.local.slice(0, 10) !== r.utc.slice(0, 10)) crossings++
        assert.equal(r.number, r.row + 1)
        assert.deepEqual(r, data.rows[r.row])
        assert.equal(r.local, local)
        for (const k of ['local', 'utc', 'offset', 'occurrence', 'candidates'])
          assert.equal(r[k], slots[r.row][k])
        rows.push(r)
      }
    }
    for (const r of rows.sort((a, b) => a.row - b.row))
      restored.push(
        names.map((name) => '"' + String(r[name]).replaceAll('"', '""') + '"').join(','),
      )
  }
  assert.deepEqual([single, gap, fold, total, crossings], [1697, 1551, 72, 1841, 638])
  assert.deepEqual(raw, restored)
})
test('clock repeats, skipped dates and a time outside a range remain distinct', () => {
  const a = inspectBirthMinute('FPW-003', '01:30')
  assert.equal(a.status, 'fold')
  assert.deepEqual(
    a.rows.map((r) => [r.number, r.utc, r.offset, r.hour, r.mcSign]),
    [
      [11, '2021-11-07T05:30:00Z', '-04:00', '乙丑', 'Taurus'],
      [32, '2021-11-07T06:30:00Z', '-05:00', '乙丑', 'Gemini'],
    ],
  )
  assert.deepEqual(a.citation.pointers, ['/rows/10', '/rows/31'])
  for (const x of a.rows) {
    assert.equal(x.month, '戊戌')
    assert.equal(x.instantMonth, '己亥')
    assert.equal(x.onsetStatus, 'UNAVAILABLE')
    assert.equal(x.cycleStart, '')
  }
  assert.equal(inspectBirthMinute('FPW-007', '01:45').rows[1].number, 61)
  assert.equal(inspectBirthMinute('FPW-011', '00:00').local, '2024-03-01T00:00')
  assert.equal(inspectBirthMinute('FPW-011', '00:00').rows[0].utc, '2024-02-29T16:00:00Z')
  assert.equal(inspectBirthMinute('FPW-005', '02:30').status, 'gap')
  assert.deepEqual(inspectBirthMinute('FPW-012', '12:00').rows, [])
  assert.throws(() => inspectBirthMinute('FPW-005', '04:00'), /published HH:MM/)
  assert.throws(() => inspectBirthMinute('FPW-003', '1:30'))
  assert.throws(() => compareWindowChapter('FPW-012', 1, 2, 'bazi', 1, 'en'))
})
test('clock precision is different from a change of calendar day or branch', () => {
  const ids = (topic) => findBirthWindows(topic).windows.map((w) => w.id)
  assert.deepEqual(ids('fold'), ['FPW-003', 'FPW-004', 'FPW-007'])
  assert.deepEqual(ids('clock-difference'), ['FPW-004', 'FPW-009', 'FPW-015', 'FPW-016', 'FPW-017'])
  assert.deepEqual(ids('clock-split'), ['FPW-015', 'FPW-016', 'FPW-017'])
  assert.deepEqual(ids('solar-term'), ['FPW-003', 'FPW-004', 'FPW-010'])
  assert.throws(() => findBirthWindows('other'))
  const a = inspectBirthMinute('FPW-016', '23:00').rows[0]
  assert.deepEqual([a.daySplit, a.hourSplit, a.clockDeltaSeconds], [1, 1, 1])
  assert.deepEqual([a.baziClock, a.ziweiClock], ['2024-02-29T22:59:59', '2024-02-29T23:00:00'])
})
test('chapter text may stay fixed as its evidence changes', () => {
  const x = compareWindowChapter('FPW-002', 1, 31, 'bazi', 4, 'en')
  assert.deepEqual(x.changed, { reading: false, evidence: true })
  assert.deepEqual(x.first.parts, x.second.parts)
  const cited = (a) => a.evidence.find((e) => e.pointer === '/pillars/hour/stemTenGod').value
  assert.deepEqual([cited(x.first), cited(x.second)], ['比肩', '伤官'])
  const y = compareWindowChapter('FPW-004', 11, 32, 'ziwei', 1, 'zh')
  assert.deepEqual(y.changed, { reading: true, evidence: true })
  const z = compareWindowChapter('FPW-004', 32, 11, 'ziwei', 1, 'zh')
  assert.deepEqual(z.second, y.first)
  assert.deepEqual(z.first, y.second)
  for (const [first, second] of [
    [0, 3],
    [3, 3],
    [1.5, 2],
    [1, 43],
  ])
    assert.throws(() => compareWindowChapter('FPW-004', first, second, 'ziwei', 1, 'zh'))
  for (const [system, chapter, lang] of [
    ['ziwei', 14, 'en'],
    ['ziwei', 1, 'fr'],
    ['unlisted', 1, 'en'],
  ])
    assert.throws(() => compareWindowChapter('FPW-004', 1, 3, system, chapter, lang))
})
test('matching endpoints do not prove an unchanged full day', () => {
  const summary = compareBirthWindow('FPW-014')
  assert.equal(summary.fields.lifeBranch.length, 12)
  const changed = summary.chapters.find((x) => x.system === 'ziwei' && x.chapter === 1).firstChange
  assert.equal(changed.reading, 60)
  const read = (second) =>
    compareWindowChapter('FPW-014', 1, second, 'ziwei', 1, 'zh').changed.reading
  assert.equal(read(1440), false)
  assert.equal(read(60), false)
  assert.equal(read(61), true)
})
test('resource identifiers are exact, immutable lookups with no open-ended path inputs', () => {
  assert.deepEqual(resource('fatepal://library/birth-windows'), findBirthWindows())
  assert.deepEqual(resource('fatepal://windows/FPW-003'), compareBirthWindow('FPW-003'))
  for (const uri of [
    'fatepal://windows/',
    'fatepal://windows/FPW-003/extra',
    'fatepal://windows/FPW-999',
    'fatepal://windows/FPW-004?data=ignored',
  ])
    assert.equal(resource(uri), null)
  assert.throws(() => {
    inspectBirthMinute('FPW-003', '01:30').rows[0].hour = 'unexpected'
  })
  assert.throws(() => {
    compareBirthWindow('FPW-003').input.from = '01:10'
  })
})
test('the documented transcript and all 17 downloadable requests are valid over stdio', () => {
  const input = readFileSync('examples/birth-windows.jsonl', 'utf8')
  const output = invoke('src/mcp.mjs', [], input)
  assert.equal(output.length, 10)
  assert.equal(output[0].result.serverInfo.version, '1.5.0')
  const results = output.slice(1, 8).map(({ result }) => {
    assert.deepEqual(JSON.parse(result.content[0].text), result.structuredContent)
    return result.structuredContent
  })
  assert.deepEqual(results[0], findBirthWindows('fold'))
  assert.equal(results[1].stats.stableFields, 11)
  assert.equal(results[2].status, 'fold')
  assert.equal(results[3].status, 'gap')
  assert.deepEqual(results[4].changed, { reading: false, evidence: true })
  assert.equal(results[5].changed.reading, true)
  assert.equal(results[6].changed.reading, false)
  assert.deepEqual(JSON.parse(output[9].result.contents[0].text), compareBirthWindow('FPW-014'))
  const messages = findBirthWindows().windows.map(({ id }, i) => request(id, picks[i]).lines)
  const streamed = invoke('src/mcp.mjs', [], messages.join(''))
  assert.equal(streamed.length, 34)
  for (const [i, m] of messages.entries()) {
    const { id, time } = JSON.parse(m.trim().split('\n').at(-1)).params.arguments
    assert.deepEqual(streamed[i * 2 + 1].result.structuredContent, inspectBirthMinute(id, time))
  }
})
test('additional inputs to published tools are rejected without echoing their values', () => {
  const raw = JSON.parse(request('FPW-003', '01:30').lines.split('\n')[0])
  const sentinel = 'synthetic-extra-parameter'
  const calls = [
    ['find_birth_windows', { topic: 'all', input: sentinel }],
    ['inspect_birth_minute', { id: 'FPW-003', time: '01:30', name: sentinel }],
    ['inspect_birth_minute', { id: 'FPW-003', time: '01:60' }],
    ['compare_birth_window', { id: 'FPW-018' }],
    [
      'compare_window_chapter',
      {
        id: 'FPW-003',
        first: 11,
        second: 32,
        system: 'ziwei',
        chapter: 1,
        language: 'en',
        date: sentinel,
      },
    ],
  ]
  const input = [
    raw,
    ...calls.map(([name, args], k) => ({
      jsonrpc: '2.0',
      id: k + 2,
      method: 'tools/call',
      params: { name, arguments: args },
    })),
  ]
  const reply = invoke('src/mcp.mjs', [], input.map((x) => JSON.stringify(x)).join('\n') + '\n')
  assert.equal(reply.length, input.length)
  for (const r of reply.slice(1)) {
    assert.equal(r.error.code, -32602)
    assert(!JSON.stringify(r).includes(sentinel))
  }
})
