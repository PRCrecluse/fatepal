// SPDX-License-Identifier: MIT
import { test } from 'node:test'
import { deepEqual, equal, match, ok, throws } from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { buildDatasetSite, datasetNavigation, datasetReferences } from '../scripts/dataset-site.mjs'
import {
  data,
  keys,
  total,
  groups,
  languages,
  locales,
  esc,
  format,
  resources,
  timingRoute,
  snippet,
  schema,
} from '../web/datasets/model.mjs'
import { overlap, target, modes } from '../web/datasets/overlap.mjs'
import { parseRoute } from '../web/timing-data/common.mjs'

const exampleSite = 'https://example.org/fatepal/'
const digest = (s) => createHash('sha256').update(s).digest('base64')
const get = (k, i = 0) => data.tables[k].samples[i].fields

test('catalog keys, archive references and example projection', () => {
  equal(groups.length, 7)
  equal(keys.length, 15)
  equal(total, 1990194)
  equal(
    keys.reduce((sum, k) => sum + data.tables[k].samples.length, 0),
    27,
  )
  equal(new Set(groups.map((g) => data.datasets[g].url)).size, 6)
  for (const group of groups) {
    const d = data.datasets[group]
    match(d.sha256, /^[0-9a-f]{64}$/)
    ok(Number.isSafeInteger(d.bytes) && d.bytes > 0)
    equal(d.license, group === 'checks' ? 'mit' : 'cc-by-4.0')
    ok(d.url.includes('/releases/download/' + d.tag + '/'))
    ok(d.guide.includes('/blob/' + d.tag + '/huggingface/'))
  }
  for (const name of keys) {
    const table = data.tables[name]
    ok(groups.includes(table.collection))
    match(table.sha256, /^[0-9a-f]{64}$/)
    const columns = Object.keys(get(name))
    for (const field of table.key) ok(columns.includes(field))
    for (const field of columns) ok(table.columns.includes(field.split('.')[0]))
    for (const s of table.samples) {
      deepEqual(Object.keys(s.fields), columns)
      ok(s.index >= 0 && s.index < table.rows)
      for (const k of table.key) ok(s.fields[k] != null)
    }
    const code = snippet(name)
    ok(
      code.includes(table.file) &&
        code.includes(table.sha256) &&
        code.includes('assert len(ds) == ' + table.rows),
    )
    ok(!/https?:|\.push_to_hub|token\s*=/.test(code))
  }
})

test('read the original values without interpreting a missing result as a failed decision', () => {
  equal(get('pairs')['left.day'], '癸亥')
  equal(get('pairs')['right.ziweiDate'], '2024-03-01')
  deepEqual(get('checks').failed, ['format'])
  deepEqual(get('checks').skipped, [])
  equal(get('checks').expected_month, null)
  equal(get('windows')['stats.observations'], get('windows')['clock.wallMinutes'] * 2)
  equal(get('observations').local, get('observations', 1).local)
  equal(Date.parse(get('observations', 1).utc) - Date.parse(get('observations').utc), 3600000)
  for (const i of [0, 1]) equal(get('inputs', i).onset_reason, 'PILLAR_TERM_BOUNDARY_MISMATCH')
  const r = get('rules')
  equal(r.positive_sides + r.negative_sides + r.unresolved_sides, data.tables.inputs.rows)
  equal(get('evaluations').other_status, get('evaluations', 1).status)
  equal(get('pillar_reverse').matching_instants + get('pillar_reverse', 1).matching_instants, 42)
  equal(get('ziwei_borrowing').local_change_refs.length, 0)
  equal(get('ziwei_borrowing', 1).local_change_refs.length, 1)
  const h = get('house_placements')
  equal(h.whole_house, 7)
  equal(h.equal_house, 6)
  ok(h.asc_deg + 180 > h.body_deg)
})

test('every timing reference links to its source selector and compares before rounding', () => {
  equal(get('endpoints').year_cycle_index, 2)
  equal(get('endpoints').cycle_index, 1)
  equal(get('birth_seconds').remainder_seconds, 0)
  equal(get('birth_seconds', 1).remainder_seconds, 29)
  equal(get('ziwei_layers').mark, '權')
  equal(get('ziwei_layers', 1).mark, '科')
  for (const i of [0, 1]) {
    const a = get('transit_aspects', i)
    equal(a.deviation_deg.toFixed(3), '6.000')
    equal(a.in_orb, a.deviation_deg <= 6)
    equal(a.in_orb, i === 0)
  }
  for (const name of keys.filter((k) => data.tables[k].collection === 'timing')) {
    for (const { fields } of data.tables[name].samples)
      ok(parseRoute('#' + timingRoute(name, fields)))
  }
  throws(() => timingRoute('other', {}))
})

test('each language includes the same keys, questions, values and working tools', () => {
  equal(languages.length, 12)
  const flatten = (obj, name = '') =>
    typeof obj === 'string'
      ? [name]
      : Object.entries(obj).flatMap(([key, value]) => flatten(value, name + '/' + key))
  for (const locale of locales) {
    const { code, L, C } = locale
    equal(Object.keys(C).length, 15)
    deepEqual(flatten(L).sort(), flatten(locales[0].L).sort())
    equal(new Set(keys.map((k) => C[k][0])).size, 15)
    for (const name of keys) {
      ok(L.topics[data.tables[name].topic])
      ok(C[name].length === 4 && C[name].every((v) => typeof v === 'string' && v.trim()))
      const r = resources(exampleSite, code, name)
      if (['reverse-bazi', 'palaces', 'houses', 'pillar-index'].includes(data.tables[name].tool))
        equal(r.toolLang, code)
      else if (!['zh-CN', 'zh-TW'].includes(code)) equal(r.toolLang, 'en')
    }
  }
})

test('static HTML, readable Markdown, canonical, translations, dataset licenses and CSP agree', (t) => {
  const out = mkdtempSync(join(tmpdir(), 'fatepal-catalog-'))
  t.after(() => rmSync(out, { recursive: true, force: true }))
  const urls = buildDatasetSite(out, exampleSite)
  deepEqual(
    urls,
    locales.map((l) => exampleSite + l.dir),
  )
  for (const locale of locales) {
    const { dir, code, C } = locale,
      url = exampleSite + dir
    const html = readFileSync(join(out, dir, 'index.html'), 'utf8')
    const md = readFileSync(join(out, dir, 'index.md'), 'utf8')
    ok(html.includes('<link rel="canonical" href="' + url + '">'))
    ok(html.includes('<html lang="' + code + '">'))
    equal((html.match(/<article id=/g) || []).length, 15)
    equal((md.match(/\x60\x60\x60python/g) || []).length, 15)
    ok(datasetNavigation().includes('href="' + dir + '"'))
    ok(datasetReferences(exampleSite).includes(url + 'index.md'))
    for (const u of urls) ok(html.includes('href="' + u + '"') && md.includes(u + 'index.md'))
    equal((html.match(/<link rel="alternate" hreflang=/g) || []).length, 13)
    const meta = JSON.parse(html.match(/<script type="application\/ld\+json">(.+)<\/script>/)[1])
    deepEqual(meta, schema(exampleSite, locale))
    equal(meta.dataset.length, 7)
    for (const [i, d] of meta.dataset.entries()) {
      equal(d.distribution.contentUrl, data.datasets[groups[i]].url)
      ok(html.includes('id="' + d.url.split('#')[1] + '"'))
      ok(html.includes('href="' + d.license + '"'))
      ok(md.includes(d.distribution.contentUrl))
    }
    const blocks = [...html.matchAll(/<(style|script)(?: [^>]*)?>([\s\S]*?)<\/\1>/g)]
    equal(blocks.length, 3)
    for (const [, , value] of blocks) ok(html.includes('sha256-' + digest(value)))
    ok(!html.includes('unsafe-inline') && !html.includes('<script src='))
    for (const name of keys) {
      const body = html.split('<article id="' + name + '"')[1].split('</article>')[0]
      for (const v of C[name])
        ok(body.includes(esc(v)) && md.includes(v), code + ' ' + name + ' ' + v)
      for (const { fields } of data.tables[name].samples) {
        for (const v of Object.values(fields))
          ok(body.includes(esc(format(v))) && md.includes(format(v)))
      }
      ok(body.includes(esc(snippet(name))) && md.includes(snippet(name)))
    }
  }
})

test('the six original collections remain separate from the interval table', () => {
  const legacy = keys.filter((name) => name !== 'intervals')
  equal(legacy.length, 14)
  equal(legacy.reduce((sum, k) => sum + data.tables[k].rows, 0), 123938)
  equal(legacy.reduce((sum, k) => sum + data.tables[k].samples.length, 0), 22)
  equal(data.tables.intervals.rows, 1866256)
  equal(data.tables.intervals.collection, 'index')
  deepEqual(data.tables.intervals.key, ['start'])
  equal(data.tables.intervals.file, 'intervals.parquet')
  equal(data.datasets.index.version, '1.0.0')
  match(data.datasets.index.url, /pillar-index-v1\.0\.0\/FatePal-Pillar-Index-1\.0\.0\.zip$/)
  equal(data.tables.intervals.samples.length, 5)
  for (const l of languages) {
    match(resources(exampleSite, l, 'intervals').notebook, /\/main\/notebooks\/pillar-index\/FatePal-Clock-Overlap\.ipynb$/)
    match(resources(exampleSite, l, 'endpoints').notebook, /\/timing-data-v1\.0\.0\/notebooks\/timing\//)
    equal(resources(exampleSite, l, 'intervals').tool, exampleSite + (l === 'en' ? '' : l.toLowerCase() + '/') + 'pillar-index/#qingming')
  }
})

test('civil and apparent solar matches overlap on one date only', () => {
  const { days: [qingming, later], totals } = overlap()
  deepEqual(totals, { civil: 123, solar: 123, both: 112, either: 134, only: 22 })
  equal(qingming.date, '2024-04-04')
  equal(later.date, '2084-03-20')
  deepEqual(qingming.results.both, { rows: [], spans: [], minutes: 0 })
  deepEqual(qingming.results.either, {
    rows: [1159606, 1159607],
    spans: [{ start: '2024-04-04T15:00', stop: '2024-04-04T15:06' }],
    minutes: 6,
  })
  deepEqual(later.results.only, {
    rows: [1719053, 1719055],
    spans: [
      { start: '2084-03-20T15:00', stop: '2084-03-20T15:08' },
      { start: '2084-03-20T17:00', stop: '2084-03-20T17:08' },
    ],
    minutes: 16,
  })
  deepEqual(later.results.both.rows, [1719054])
  deepEqual(later.results.solar.spans, [{ start: '2084-03-20T15:08', stop: '2084-03-20T17:08' }])
  equal(totals.civil + totals.solar, totals.either + totals.both)
})

test('each accepted source minute occurs exactly once in its merged span', () => {
  const { days } = overlap()
  const minutes = (row) => {
    const toMinute = (t) => Date.parse(t + ':00+08:00') / 60000
    const from = toMinute(row.start), until = toMinute(row.stop)
    return Array.from({ length: until - from }, (_, i) => from + i)
  }
  for (const { date, results } of days) {
    const raw = data.tables.intervals.samples.filter((s) => s.fields.start.startsWith(date))
    for (const mode of modes) {
      const res = results[mode]
      const include = ({ fields: f }) => {
        const a = f.civil_23 === target, b = f.solar_23 === target
        switch (mode) {
          case 'civil': return a
          case 'solar': return b
          case 'only': return a !== b
          case 'both': return a && b
          case 'either': return a || b
          default: throw Error(mode)
        }
      }
      const expected = raw.filter(include).flatMap(({ fields }) => minutes(fields))
      equal(new Set(expected).size, expected.length)
      equal(expected.length, res.minutes)
      deepEqual(res.spans.flatMap(minutes), expected)
    }
  }
})

test('all 12 guides carry the same five examples, machine files, citation links and clock controls', (t) => {
  const out = mkdtempSync(join(tmpdir(), 'fatepal-overlap-'))
  t.after(() => rmSync(out, { recursive: true, force: true }))
  buildDatasetSite(out, exampleSite)
  const read = (name) => readFileSync(join(out, name), 'utf8')
  deepEqual(JSON.parse(read('datasets/catalog.json')), data)
  deepEqual(JSON.parse(read('datasets/overlap.json')), overlap())
  for (const locale of locales) {
    const { dir, L } = locale
    const h = read(dir + 'index.html')
    const md = read(dir + 'index.md')
    for (const link of [
      exampleSite + dir.slice(0, -'datasets/'.length) + 'pillar-index/#apart',
      'https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/README.md',
      exampleSite + 'datasets/overlap.json',
      exampleSite + 'datasets/catalog.json',
      'https://github.com/PRCrecluse/fatepal/raw/timing-data-v1.0.0/web/datasets/catalog.json',
    ]) ok(h.includes('href="' + link + '"') && md.includes(link), link)
    for (const k of modes) {
      ok(h.includes('data-clock="' + k + '"') && md.includes(L.overlap[k]))
      equal(h.split('data-area="' + k + '"').length, 3)
    }
    for (const sample of ['15:03–15:05', '15:08–16:59', '17:00–17:07'])
      ok(h.includes(sample) && md.includes(sample))
    ok(h.includes('id="shown">15</strong> / 15'))
    equal(h.split('class="source-record"').length - 1, 5)
    const catalog = schema(exampleSite, locale)
    equal(catalog.hasPart.url, exampleSite + 'datasets/catalog.json')
    const all = catalog.dataset.flatMap((v) => v.variableMeasured)
    deepEqual(all.map((v) => v.name), keys)
    equal(all.at(-1).url, exampleSite + dir + '#intervals')
  }
})
