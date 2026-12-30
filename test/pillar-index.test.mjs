// SPDX-License-Identifier: MIT
import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import engine from '@openfate/bazi-engine'
import solar from '@openfate/true-solar-time'
import lunar from 'lunar-javascript'
import { at, end, find, label, minuteOf, numberOf, policies, rowAt, signature } from '../experiments/pillar-index/index.mjs'
import { buildPillarIndex } from '../scripts/pillar-index-site.mjs'
import { languages } from '../web/reverse-lab/words.mjs'
import { edition } from '../web/pillar-index/links.mjs'

const key = '甲辰 丁卯 戊戌 庚申'
const base = 'https://prcrecluse.github.io/fatepal/'
const file = name => readFileSync(new URL('../experiments/pillar-index/' + name, import.meta.url), 'utf8')
const { cuts, shiftRuns, scan } = JSON.parse(file('boundaries.json'))
const stats = JSON.parse(file('summary.json'))
const H = data => createHash('sha256').update(data).digest('base64')
function direct(t) {
  const [year, month, day, hour, minute] = t.split(/[-T:]/u).map(Number)
  const corrected = solar.calculateTrueSolarTime({
    year, month, day, hour, minute, second: 0, timeZoneOffset: 8, dstOffset: 0,
  }, { longitude: 120 }).trueSolarDateTime
  const values = {}
  for (const p of policies) {
    const clock = p.startsWith('solar') ? corrected : t + ':00'
    const parts = clock.split(/[-T :]/u).map(Number)
    const { pillars } = engine.generatePillarsFromSolar(...parts, p.endsWith('23') ? 'ZI_HOUR_23' : 'MIDNIGHT_00')
    values[p] = ['year', 'month', 'day', 'hour'].map(k => pillars[k].ganZhi).join(' ')
  }
  return { values, corrected }
}

test('fixed grid has a strict whole-minute grammar and a half-open range', () => {
  assert.equal(end, 105190560)
  assert.equal(label(0), '1900-01-01T00:00')
  assert.equal(label(end), '2100-01-01T00:00')
  assert.equal(label(minuteOf('2000-02-29 09:37')), '2000-02-29T09:37')
  for (const bad of [
    '1900-02-29T12:00', '1899-12-31T23:59', '2100-01-01T00:00', '2001-04-31T00:00',
    '2000-10-10T24:00', '2000-01-01T10:10:00', '2000-01-01T00:00Z', '2000-01-01T10:10+08:00', null,
  ]) assert.throws(() => at(bad), RangeError)
  for (const n of [-1, 1.4, end, Number.NaN, Infinity]) assert.throws(() => rowAt(n), RangeError)
  assert.equal(at(label(end - 1)).stop, label(end))
  assert.equal(at(label(0)).solar_00, '己亥 丙子 癸酉 甲子')
  assert.equal(at(label(0)).civil_00, '己亥 丙子 甲戌 甲子')
  assert.equal(scan.samples, end)
  assert.equal(scan.step59 + scan.step60 + scan.step61, end - 1)
  assert.equal(shiftRuns.reduce((n, [count]) => n + count, 0), 73049 * 13)
  assert.equal(cuts.length, 2400)
  assert.ok(cuts.some(([s]) => s % 60 === 0))
})

test('Qingming example crosses the hour first and month second', () => {
  assert.equal(lunar.Solar.fromYmd(2024, 4, 1).getLunar().getNextJie().getSolar().toYmdHms(),
    '2024-04-04 15:02:17')
  for (let i = 2; i <= 6; i++) {
    const t = '2024-04-04T15:0' + i
    const actual = at(t)
    const h = i === 2 ? '14:59:07' : '15:0' + (i - 3) + ':07'
    assert.equal(direct(t).corrected, '2024-04-04 ' + h)
    assert.equal(actual.solar_23 === key, i >= 3 && i <= 5)
    assert.equal(actual.civil_23 === key, i === 2)
  }
  assert.deepEqual(find('甲辰、丁卯 戊戌/庚申', 'solar_23'), [
    { start: '2024-04-04T15:03', stop: '2024-04-04T15:06', minutes: 3 },
    { start: '2084-03-20T15:08', stop: '2084-03-20T17:08', minutes: 120 },
  ])
  assert.deepEqual(find(key, 'civil_23')[0],
    { start: '2024-04-04T15:00', stop: '2024-04-04T15:03', minutes: 3 })
})

test('Zi hour and midnight use separate day rules without fabricating an hour stem', () => {
  const record = at('1995-06-15T23:37')
  assert.equal(record.solar_00, '乙亥 壬午 丁丑 壬子')
  assert.equal(record.solar_23, '乙亥 壬午 戊寅 壬子')
  assert.equal(find(record.solar_00, 'solar_00').at(-1).minutes, 60)
  assert.equal(find(record.solar_23, 'solar_23').at(-1).minutes, 120)
  assert.deepEqual(find(record.solar_00, 'solar_23'), [])
  const first = at('1995-06-15T09:00')
  assert.equal(first.minutes, 1)
  assert.equal(first.civil_23, '乙亥 壬午 丁丑 乙巳')
  assert.equal(find(first.civil_23, 'civil_23').at(-1).minutes, 120)
})

test('all 2,400 month boundaries split at the first whole minute with the new pair', () => {
  for (const [second, apparent] of cuts) {
    for (const [clock, minute] of [['civil', Math.ceil(second / 60)], ['solar', apparent]]) {
      const left = rowAt(minute - 1), right = rowAt(minute)
      assert.equal(left.stop, right.start)
      for (const suffix of ['_23', '_00']) {
        const k = clock + suffix
        const month = row => Math.floor(row[k] / 3600) % 60
        assert.equal((month(left) + 1) % 60, month(right))
      }
    }
  }
})

test('probe independent engine calculations, including date edges and leap days', () => {
  const points = new Set([0, 3, 4, 59, 60, 1380, 1439, end - 1, minuteOf('2000-02-29T23:59')])
  for (let i = 0; i < 2400; i += 71) {
    for (const m of [cuts[i][1], Math.ceil(cuts[i][0] / 60)]) {
      points.add(m - 1)
      points.add(m)
    }
  }
  let seed = 60123
  for (let i = 0; i < 120; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    points.add(seed % end)
  }
  for (const n of points) {
    const t = label(n), expected = direct(t).values, actual = at(t)
    for (const k of policies) {
      assert.equal(actual[k], expected[k], t + ' ' + k)
      assert(find(actual[k], k).some(r => r.start <= t && r.stop > t))
    }
  }
})

test('each additional signature has exactly one window within the shared dates', () => {
  const rows = file('additional.csv').trimEnd().split('\n').slice(1).map(s => s.split(','))
  assert.equal(new Set(rows.map(r => r[0])).size, 693)
  const totals = { startsAtJie: 0, endsAtJie: 0, clippedAtEnd: 0 }
  const edges = new Set(cuts.map(([s, t]) => label(t)))
  const until = stats.comparison.stop
  let minutes = 0, one = 0
  for (const [p, start, stop, duration, edge] of rows) {
    const partial = find(p, 'solar_23').filter(w => w.start < until)
    assert.equal(partial.length, 1)
    const [r] = partial
    assert.equal(r.start, start)
    assert.equal(r.stop > until ? until : r.stop, stop)
    assert.equal(minuteOf(stop) - minuteOf(start), +duration)
    assert.equal(edge, edges.has(start) ? 'startsAtJie' : edges.has(stop) ? 'endsAtJie' : 'clippedAtEnd')
    assert.equal(at(start).solar_23, p)
    if (stop !== until) assert.notEqual(at(stop).solar_23, p)
    totals[edge]++
    minutes += +duration
    if (duration === '1') one++
  }
  assert.deepEqual(stats.comparison.additional, { signatures: rows.length, minutes, singleMinute: one, ...totals })
  assert.equal(stats.comparison.allMinuteDistinct - stats.comparison.sampledDistinct, rows.length)
  assert.equal(stats.comparison.sampledMinutes * 2, stats.comparison.verifiedKeys)
})

test('query errors reject illegal pairs and unknown options, without reflecting input', () => {
  for (const bad of ['甲丑乙丑丙寅丁卯', '己亥丙子', '', undefined, {}, '   '.repeat(40) + key]) {
    assert.throws(() => find(bad, 'solar_00'), RangeError)
  }
  assert.throws(() => find(key, 'solar_24'), RangeError)
  assert.equal(signature(numberOf(key.replaceAll(' ', ''))), key)
  const cli = input => spawnSync(process.execPath, ['experiments/pillar-index/query.mjs'], {
    input: JSON.stringify(input), encoding: 'utf8',
  })
  const output = cli({ pillars: key, policy: 'solar_23' })
  assert.equal(output.status, 0)
  assert.deepEqual(JSON.parse(output.stdout).windows, find(key, 'solar_23'))
  assert.equal(JSON.parse(cli({ at: '2024-04-04T15:05' }).stdout).row.solar_00, key)
  for (const bad of [{ at: 'private', extra: 23 }, { 'at,extra': 'private' }, { at: 'private'.repeat(1024) }]) {
    const err = cli(bad)
    assert.equal(err.status, 2)
    assert.equal(err.stdout, '')
    assert(!err.stderr.includes('private'))
  }
})

test('every translated page has an offline reader, static worked example and source links', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'pillar-index-'))
  try {
    const urls = await buildPillarIndex(dir, base)
    assert.equal(new Set(urls).size, 12)
    for (const l of languages) {
      const doc = path => readFileSync(join(dir, l.folder, 'pillar-index', path), 'utf8')
      const html = doc('index.html'), md = doc('index.md'), t = edition(l.lang)
      assert.equal((html.match(/<h1>/gu) ?? []).length, 1)
      for (const [group, words] of Object.entries(t)) {
        const reference = edition('en')[group]
        assert.deepEqual(Object.keys(words), Object.keys(reference))
        if (group !== 'clockSummary') {
          assert.equal(words.length, reference.length)
          assert(Array.isArray(words))
        }
        assert(Object.values(words).every(x => typeof x === 'string' && x.trim()))
      }
      for (const value of [key, t.meta[3], ...t.qa, ...t.clockQuestion, t.clockSummary.answer, '#apart', '15:02:07', '15:00:07', '1.0.0']) {
        assert(md.includes(value) && html.replaceAll('&amp;', '&').includes(value), l.lang + ' ' + value)
      }
      assert.equal((html.match(/data-clock="/g) ?? []).length, 5)
      for (const id of ['clock-status', 'clock-results', 'clock-compare', 'clock-csv', 'clock-json', 'apart']) {
        assert.equal(html.split('id="' + id + '"').length, 2)
      }
      for (const marker of ['datasets/#intervals', 'datasets/overlap.json', '/notebooks/pillar-index/README.md']) {
        assert(html.includes(marker) && md.includes(marker))
      }
      const page = base + l.folder + 'pillar-index/'
      assert(html.includes('rel="canonical" href="' + page + '"'))
      assert(html.includes('type="text/markdown" href="' + page + 'index.md"'))
      for (const u of urls) assert(html.includes('href="' + u + '"') && md.includes(u))
      const blocks = [...html.matchAll(/<(style|script)(?: [^>]*)?>([\s\S]*?)<\/\1>/g)]
      assert.equal(blocks.length, 4)
      for (const [, , s] of blocks) assert(html.includes('sha256-' + H(s)))
      assert.equal(JSON.parse(blocks[0][2])['@graph'][2].distribution.length, 2)
      assert.equal(JSON.parse(blocks[2][2]).extras.length, 693)
      assert(!html.includes('unsafe-inline') && !html.includes('localhost'))
      assert(!html.includes('script src=') && !html.includes('action="'))
    }
  } finally { rmSync(dir, { recursive: true, force: true }) }
})
