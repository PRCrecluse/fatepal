// SPDX-License-Identifier: MIT
import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { buildRows, kit, editions, csv, supplement, references, navigation } from '../scripts/case-rows-site.mjs'
import { citation, chosen, start, examples, compare, summary, sources, url, esc } from '../web/case-rows/model.mjs'

const read = name => readFileSync(name, 'utf8')
const digest = (s, fmt = 'hex') => createHash('sha256').update(s).digest(fmt)
const raw = read('web/case-rows/index.json')
const d = JSON.parse(raw)
const items = Object.entries(d.records)
const files = kit()

test('ten tables match the pinned catalog and every interval is in bounds', () => {
  const cat = JSON.parse(files['catalog.json'])
  assert.equal(d.catalog_sha256, digest(files['catalog.json']))
  assert.equal(d.split, 'test')
  assert.equal(items.length, 336)
  assert.equal(d.order.length, 10)
  const seen = d.order.map(() => new Set())
  let count = 0
  for (const [key, r] of items) {
    const result = citation(d, key)
    assert.equal(result.endpoint, key)
    assert.equal(result.sources.length, 10)
    assert.equal(result.sources.reduce((n, v) => n + v.length, 0), 519)
    for (const [i, source] of result.sources.entries()) {
      const table = cat.tables[source.table]
      const ds = cat.datasets[table.collection]
      assert(source.offset >= 0 && source.last < table.rows)
      assert.equal(source.last, source.offset + d.widths[i] - 1)
      assert.equal(source.offset, r.offsets[i])
      assert.equal(source.member, ds.folder + '/' + table.file)
      assert.equal(source.archive_sha256, ds.sha256)
      assert.equal(source.sha256, table.sha256)
      for (let n = source.offset; n <= source.last; n++) {
        seen[i].add(n)
        count++
      }
    }
  }
  assert.equal(count, 174384)
  assert.equal(seen.reduce((n, v) => n + v.size, 0), 121959)
  assert.deepEqual(seen.map(v => v.size), d.order.map(k => cat.tables[k].rows))
})

test('representatives and aliases are scoped to their own tables', () => {
  const z = Object.keys(d.palaces)
  const h = Object.keys(d.placements)
  assert.deepEqual([z.length, h.length, z.filter(k => h.includes(k)).length], [125, 288, 88])
  assert.equal(items.filter(([,r]) => r.ziwei !== r.houses).length, 239)
  for (const [name, table] of [['ziwei', d.palaces], ['houses', d.placements]]) {
    const list = []
    for (const [id, group] of Object.entries(table)) {
      assert.equal(id, group.aliases[0])
      for (const key of group.aliases) {
        assert.equal(d.records[key][name], id)
        list.push(key)
      }
    }
    assert.deepEqual(list.sort(), Object.keys(d.records).sort())
  }
  assert.deepEqual(d.stats.shared_within_pair, {both:10, ziwei:96, houses:38, neither:24})
  const example = citation(d, start)
  assert.deepEqual(example.sources.slice(-2).map(s => [s.representative, s.offset, s.last]),
    [['FPX-001-A', 0, 11], ['FPX-025-A', 240, 249]])
  assert.deepEqual(JSON.parse(files['FPX-025-B.json']), example)
})

test('all rule changes are reciprocal and missing times stay missing', () => {
  let changes = 0
  for (const [key, row] of items) {
    const other = d.records[key.slice(0, -1) + (key.endsWith('A') ? 'B' : 'A')]
    assert.equal(row.states.length, 147)
    assert([...row.states].every(index => d.states[index]))
    assert.equal(row.changes, [...row.states].filter((v, i) => v !== other.states[i]).length)
    assert.equal(Boolean(row.onset.first), !d.stats.unavailable.includes(key))
    if (key.endsWith('A')) changes += row.changes
    assert.notEqual(row.input[row.changed], other.input[row.changed])
  }
  assert.equal(changes, 455)
  assert.equal(items.filter(([,r]) => r.clock !== r.ziwei_clock).length, 11)
  assert.equal(items.filter(([,r]) => r.onset.reason === 'PILLAR_TERM_BOUNDARY_MISMATCH').length, 4)
})

test('the seven changed palace rows are visible even when the main stars agree', () => {
  const a = d.palaces['FPX-022-A'].palaces
  const b = d.palaces['FPX-022-B'].palaces
  assert.deepEqual(a.map(p => p.slice(0,4)), b.map(p => p.slice(0,4)))
  assert.deepEqual(a.flatMap((p,i) => JSON.stringify(p[4]) === JSON.stringify(b[i][4]) ? [] : [i]), [0,1,2,3,6,7,8])
  const html = compare(d, editions[0], 'FPX-022-B')
  for (const star of ['恩光', '三台', '天貴', '八座']) assert.equal(html.split('<mark>' + star + '</mark>').length, 3)
  assert(html.includes('7 / 12'))
})

test('only known public endpoints may select a chart', () => {
  for (const [key] of items) assert.equal(chosen(d, '#' + key), key)
  for (const key of ['constructor','__proto__','FPX-000-A','FPX-001-B?time=12','FPX-169-A','%3C','FPX-003-X']) {
    assert.equal(chosen(d, '#' + key), start)
    assert.throws(() => citation(d, key))
  }
  const script = supplement()
  for (const [key, r] of items) assert(script.includes('"' + key + '":[' + r.offsets.slice(-2).join(',') + ']'))
  assert(!script.includes('localStorage') && !script.includes('fetch('))
})

test('the offline kit has self-contained guides, fixed file names and reproducible citations', () => {
  const list = files.SHA256SUMS.trimEnd().split('\n')
  assert.equal(list.length, Object.keys(files).length - 1)
  for (const line of list) {
    const [hash, name] = line.split('  ')
    assert.equal(hash, digest(files[name]))
  }
  assert.equal(files['index.json'], raw)
  assert.equal(files['rows.csv'], csv())
  assert.equal(files['rows.csv'].trimEnd().split('\n').length, 3361)
  for (const w of editions) {
    const page = files['guide/' + w.code + '.html']
    assert(page.includes('href="../index.json"') && page.includes('href="../rows.csv"'))
    for (const v of editions) assert(page.includes('href="' + v.code + '.html#' + start + '"'))
    assert(!page.includes('<script src=') && !page.includes('unsafe-inline'))
  }
})

test('12 matching HTML and Markdown guides carry the original examples, languages and policies', () => {
  const tmp = mkdtempSync(join(tmpdir(), 'fatepal-rows-'))
  try {
    const links = buildRows(tmp)
    assert.equal(new Set(links).size, 12)
    assert.equal(new Set(editions.map(w => w.title)).size, 12)
    for (const w of editions) {
      const html = read(join(tmp, w.dir, 'index.html'))
      const md = read(join(tmp, w.dir, 'index.md'))
      assert(links.includes(url(w.code)) && html.includes('href="' + w.page + '"'))
      assert(references().includes(w.page + 'index.md') && navigation().includes(w.dir))
      assert.equal((html.match(/<link rel="alternate" hreflang=/g) || []).length, 13)
      assert.equal((html.match(/<option value="FPX-/g) || []).length, 168)
      assert.equal((html.match(/<details id="table-/g) || []).length, 10)
      const blocks = [...html.matchAll(/<(style|script)(?: [^>]*)?>([\s\S]*?)<\/\1>/g)]
      assert.equal(blocks.length, 5)
      for (const [, , body] of blocks) assert(html.includes('sha256-' + digest(body, 'base64')))
      const [page, dataset] = JSON.parse(blocks[0][2])['@graph']
      assert.equal(page.inLanguage, w.code)
      assert.equal(page.hasPart.length, 4)
      assert.equal(dataset.isBasedOn.length, 4)
      for (const s of [w.title, w.lead, w.scope, w.q1, w.q2, w.q3, w.q4, w.a1, w.a2, w.a3, w.a4]) {
        assert(html.includes(esc(s)) && md.includes(s))
      }
      for (const v of Object.values(d.datasets)) assert(html.includes(v.url) && md.includes(v.url))
      for (const key of examples) {
        const map = summary(d,w,key)
        const rows = sources(d,w,key)
        assert(![map, rows, compare(d,w,key)].some(text => /undefined|NaN|\[object Object\]/.test(text)))
        assert(map.includes(key) && map.includes(d.records[key].pillars))
        assert.equal((rows.match(/--row /g) || []).length,10)
      }
    }
  } finally {
    rmSync(tmp, {recursive:true, force:true})
  }
})
