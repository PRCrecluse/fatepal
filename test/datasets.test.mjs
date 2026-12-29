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
import { parseRoute } from '../web/timing-data/common.mjs'

const exampleSite = 'https://example.org/fatepal/'
const digest = (s) => createHash('sha256').update(s).digest('base64')
const get = (k, i = 0) => data.tables[k].samples[i].fields

test('catalog keys, archive references and example projection', () => {
  equal(groups.length, 6)
  equal(keys.length, 14)
  equal(total, 123938)
  equal(
    keys.reduce((sum, k) => sum + data.tables[k].samples.length, 0),
    22,
  )
  equal(new Set(groups.map((g) => data.datasets[g].url)).size, 5)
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
    equal(Object.keys(C).length, 14)
    deepEqual(flatten(L).sort(), flatten(locales[0].L).sort())
    equal(new Set(keys.map((k) => C[k][0])).size, 14)
    for (const name of keys) {
      ok(L.topics[data.tables[name].topic])
      ok(C[name].length === 4 && C[name].every((v) => typeof v === 'string' && v.trim()))
      const r = resources(exampleSite, code, name)
      if (['reverse-bazi', 'palaces', 'houses'].includes(data.tables[name].tool))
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
    equal((html.match(/<article id=/g) || []).length, 14)
    equal((md.match(/\x60\x60\x60python/g) || []).length, 14)
    ok(datasetNavigation().includes('href="' + dir + '"'))
    ok(datasetReferences(exampleSite).includes(url + 'index.md'))
    for (const u of urls) ok(html.includes('href="' + u + '"') && md.includes(u + 'index.md'))
    equal((html.match(/<link rel="alternate" hreflang=/g) || []).length, 13)
    const meta = JSON.parse(html.match(/<script type="application\/ld\+json">(.+)<\/script>/)[1])
    deepEqual(meta, schema(exampleSite, locale))
    equal(meta.dataset.length, 6)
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
