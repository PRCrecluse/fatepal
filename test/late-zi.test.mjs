// SPDX-License-Identifier: MIT
import test from 'node:test'
import { deepStrictEqual, equal, ok, throws } from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createHash } from 'node:crypto'
import { rows, readRows, windows, study, rowCode, read, languages, folder, text } from '../web/late-zi/model.mjs'
import { buildLateZiSite } from '../scripts/late-zi-site.mjs'
import { buildDatasetSite } from '../scripts/dataset-site.mjs'

const { lookup } = await import('data:text/javascript;charset=utf-8,' + encodeURIComponent(rowCode + '\nexport {lookup}'))
const all = Object.values(rows).flat()
const review = all.filter((r) => r.review)
const count = (items, key) => new Set(items.map((x) => x[key])).size
const digest = (s) => createHash('sha256').update(s).digest('base64')
const root = 'https://example.org/fatepal/'

test('Late Zi catalog retains the published digest and the original six datasets', () => {
  const local = read('../../experiments/late-zi/catalog.json')
  const pinned = JSON.parse(local)
  const shared = JSON.parse(read('../datasets/catalog.json'))
  equal(createHash('sha256').update(local).digest('hex'), study.catalog)
  equal(pinned.split, shared.split)
  equal(Object.keys(pinned.datasets).length, 6)
  equal(Object.keys(pinned.tables).length, 14)
  for (const group of ['datasets', 'tables']) {
    for (const [name, spec] of Object.entries(pinned[group])) {
      if (group === 'datasets' && name === 'pairs') {
        deepStrictEqual(spec, shared.previous.pairs)
        for (const k of ['name', 'folder', 'license']) equal(spec[k], shared.datasets.pairs[k])
      } else deepStrictEqual(spec, shared[group][name], name)
    }
  }
  equal('intervals' in pinned.tables, false)
  equal(shared.tables.intervals.rows, 1866256)
})

test('late Zi display reconstructs every row across all offsets and changes of date', () => {
  equal(Object.keys(windows).length, 17)
  for (const w of Object.values(windows)) {
    equal(lookup(w, -1), null)
    equal(lookup(w, w.count), null)
    equal(lookup(w, 0.5), null)
    for (const row of rows[w.id]) deepStrictEqual(lookup(w, row.row), row)
  }
  equal(all.length, 1841)
  equal(count(all, 'utc'), 1716)
  equal(count(all, 'pillars'), 26)
  equal(review.length, 93)
  equal(count(review, 'utc'), 61)
  equal(count(review, 'pillars'), 1)
  deepStrictEqual([...new Set(review.map((r) => r.pillars))], ['甲辰 丙寅 癸亥 甲子'])
  deepStrictEqual([...new Set(review.map((r) => r.from_day))], ['壬子'])
})

test('the apparent time at civil midnight has a day pillar from the previous date', () => {
  const [before, at, after] = rows['FPW-017']
  equal(at.local, '2024-03-01T00:00')
  equal(at.clock, '2024-02-29T23:59:59')
  equal(at.source_index, 1839)
  equal(at.pillars, before.pillars)
  equal(after.pillars, '甲辰 丙寅 甲子 甲子')
  equal(after.from_day, '甲子')
  equal(at.from_day, '壬子')
  deepStrictEqual(review.filter((r) => r.local.slice(11, 13) !== '23'), [at])
  const byWindow = study.reverse.map((r) => rows[r.case].slice(r.first, r.last + 1))
  deepStrictEqual(byWindow.map((list) => list.length), [16, 15, 60, 2])
  deepStrictEqual(byWindow.flat(), review)
  const fullHour = new Set(byWindow[2].map((r) => r.utc))
  deepStrictEqual(review.filter((r) => !fullHour.has(r.utc)), [at])
})

test('an empty interval is kept distinct from an overlap, including a 30 minute shift', () => {
  deepStrictEqual(Object.values(windows).filter((w) => !w.count).map((w) => w.id), ['FPW-006', 'FPW-012'])
  equal(windows['FPW-006'].skipped, 6)
  equal(windows['FPW-012'].skipped, 1440)
  equal(windows['FPW-007'].repeated, 30)
  const early = lookup(windows['FPW-003'], 10)
  const late = lookup(windows['FPW-003'], 31)
  equal(early.local, late.local)
  equal(early.occurrence, 1)
  equal(late.occurrence, 2)
  equal(Date.parse(late.utc) - Date.parse(early.utc), 3600000)
  equal(early.offset, '-04:00')
  equal(late.offset, '-05:00')
})

test('invalid records fail before being embedded in a public page', () => {
  const source = read('../../experiments/late-zi/observations.csv')
  for (const [from, to] of [['case,row', 'case,r'], ['FPW-001,0', 'FPW-001,2'], ['+08:00', '+07:00'],
    ['癸亥,癸亥,0', '癸亥,乙卯,0'], ['壬子,1', '壬子,0']]) {
    ok(source.includes(from))
    throws(() => readRows(source.replace(from, to)), /Late Zi study/)
  }
  throws(() => readRows(source.trim().split('\n').slice(0, -1).join('\n')))
})

test('the seconds are repeated settings and controls are excluded from observed charts', () => {
  deepStrictEqual(study.controls, { cases: 48, expectedHour: 33 })
  equal(study.sides.ids.length, 35)
  equal(new Set(study.sides.ids.map((x) => x.slice(0, 7))).size, 31)
  equal(study.sides.reviewStrings, 24)
  equal(study.sides.pairs * 2, study.sides.rows)
  equal(study.seconds.review, 2100)
  equal(study.seconds.rows, 20160)
  equal(study.seconds.review, study.sides.review * 60)
  equal(study.seconds.onsetUnavailable, 240)
  deepStrictEqual(study.sides.wallOnly, ['FPX-036-B'])
})

test('three native study pages have working static tables, citations, script hashes and local guides', () => {
  const out = mkdtempSync(join(tmpdir(), 'late-zi-'))
  try {
    const urls = buildLateZiSite(out, root)
    buildDatasetSite(out, root)
    deepStrictEqual(urls, languages.map((l) => root + folder(l)))
    for (const lang of languages) {
      const loc = folder(lang)
      const guide = loc.replace('late-zi/', 'datasets/')
      const html = readFileSync(join(out, loc, 'index.html'), 'utf8')
      const plain = readFileSync(join(out, loc, 'index.md'), 'utf8')
      equal((html.match(/<h1>/g) || []).length, 1)
      equal((html.match(/<table>/g) || []).length, 3)
      equal((html.match(/<tbody>/g) || []).length, 3)
      equal((html.match(/<option /g) || []).length, 17)
      equal((html.match(/<link rel="alternate" hreflang=/g) || []).length, 4)
      ok(html.includes('<link rel="canonical" href="' + root + loc + '">'))
      for (const ext of ['html', 'md']) ok(readFileSync(join(out, guide, 'index.' + ext), 'utf8').includes(root + loc))
      for (const phrase of [text[lang].studyText, text[lang].secondText, text[lang].detailText, 'FPW-017.1', '23:59:59']) {
        ok(plain.includes(phrase) && html.includes(phrase))
      }
      for (const u of urls) ok(html.includes('href="' + u + '"') && plain.includes(u + 'index.md'))
      const blocks = [...html.matchAll(/<(style|script)(?: [^>]*)?>([\s\S]*?)<\/\1>/g)]
      equal(blocks.length, 3)
      for (const [, , s] of blocks) ok(html.includes('sha256-' + digest(s)))
      const doc = JSON.parse(blocks[1][2])
      equal(doc.inLanguage, lang)
      equal(doc.url, root + loc)
      equal(doc.about.distribution.length, 2)
      ok(!html.includes('unsafe-inline') && !html.includes('localhost'))
      for (const item of doc.about.distribution) {
        const name = item.contentUrl.split('/').at(-1)
        equal(readFileSync(join(out, 'late-zi', name), 'utf8'), read('../../experiments/late-zi/' + name))
      }
    }
  } finally { rmSync(out, { recursive: true, force: true }) }
})
