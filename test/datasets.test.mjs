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
  scorer,
  pack,
  release,
  edition,
  prefix,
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
  equal(groups.length, 10)
  equal(keys.length, 31)
  equal(total, 2008589)
  equal(
    keys.reduce((sum, k) => sum + data.tables[k].samples.length, 0),
    63,
  )
  equal(new Set(groups.map((g) => data.datasets[g].url)).size, 7)
  for (const group of groups) {
    const d = data.datasets[group]
    match(d.sha256, /^[0-9a-f]{64}$/)
    ok(Number.isSafeInteger(d.bytes) && d.bytes > 0)
    equal(d.license, ['checks', 'palace'].includes(group) ? 'mit' : 'cc-by-4.0')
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
    equal(Object.keys(C).length, 31)
    deepEqual(flatten(L).sort(), flatten(locales[0].L).sort())
    equal(new Set(keys.map((k) => C[k][0])).size, 31)
    for (const name of keys) {
      ok(L.topics[data.tables[name].topic])
      ok(C[name].length === 4 && C[name].every((v) => typeof v === 'string' && v.trim()))
      const r = resources(exampleSite, code, name)
      if (['reverse-bazi', 'palaces', 'houses', 'pillar-index', 'mcp-hours', 'repeated-time', 'ziwei-palaces'].includes(data.tables[name].tool))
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
    equal((html.match(/<article id=/g) || []).length, 31)
    equal((md.match(/\x60\x60\x60python/g) || []).length, 31)
    ok(datasetNavigation().includes('href="' + dir + '"'))
    ok(datasetReferences(exampleSite).includes(url + 'index.md'))
    for (const u of urls) ok(html.includes('href="' + u + '"') && md.includes(u + 'index.md'))
    equal((html.match(/<link rel="alternate" hreflang=/g) || []).length, 13)
    const meta = JSON.parse(html.match(/<script type="application\/ld\+json">(.+)<\/script>/)[1])
    deepEqual(meta, schema(exampleSite, locale))
    equal(meta.dataset.length, 10)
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
  const legacy = keys.slice(0, keys.indexOf('intervals'))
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
    ok(h.includes('id="shown">31</strong> / 31'))
    equal(h.split('class="source-record"').length - 1, 5)
    const catalog = schema(exampleSite, locale)
    equal(catalog.hasPart.url, exampleSite + 'datasets/catalog.json')
    const all = catalog.dataset.flatMap((v) => v.variableMeasured)
    deepEqual(all.map((v) => v.name).sort(), [...keys].sort())
    for (const v of all) equal(v.url, exampleSite + dir + '#' + v.name)
  }
})

test('the seven-dataset snapshot, including every original file, remains reproducible', () => {
  const path = new URL('../huggingface/case-rows/catalog.json', import.meta.url)
  const raw = readFileSync(path)
  const initial = JSON.parse(raw)
  equal(createHash('sha256').update(raw).digest('hex'), data.previous.sha256)
  equal(data.previous.sha256, '2ad6f5e11200a3f8ba6658b2a83ed127d7487d3a0463508670084a8fa729eef9')
  deepEqual(Object.keys(initial.tables), keys.slice(0, 15))
  for (const [name, table] of Object.entries(initial.tables)) deepEqual(data.tables[name], table)
  for (const [name, group] of Object.entries(initial.datasets))
    deepEqual(name === 'pairs' ? data.previous.pairs : data.datasets[name], group)
  equal(data.previous.pairs.version, '1.0.0')
  equal(data.datasets.pairs.version, '1.2.0')
  equal(keys.slice(15).reduce((n, name) => n + data.tables[name].rows, 0), 18395)
  equal(keys.slice(0, 15).reduce((n, name) => n + data.tables[name].rows, 0), 1990194)
})

test('same clues, different assumptions, exact candidate sets from the published scorer', () => {
  const path = new URL('../experiments/hour-policy/mcp_checks.jsonl', import.meta.url)
  const raw = readFileSync(path)
  equal(createHash('sha256').update(raw).digest('hex'), '4202c232298c0045299237b63ec43e73adcca762a0e82bd1dbc33e91fc31ca68')
  const rows = raw.toString().trim().split('\n').map((line) => JSON.parse(line))
  equal(rows.length, 858)
  equal(rows.reduce((n, r) => n + r.frequency, 0), 4032)
  equal(new Set(rows.map((r) => r.arguments_json)).size, 858)
  equal(new Set(rows.map((r) => r.group)).size, 29)
  equal(rows.filter((r) => r.matches.length !== r.same_branch.length).length, 382)
  equal(rows.filter((r) => r.matches.length !== r.prior_count).length, 191)
  for (const { index, fields } of data.tables.mcp_checks.samples) {
    for (const [key, val] of Object.entries(fields)) deepEqual(rows[index][key], val)
    equal(fields.hour_pillar, get('side_checks').crossPillar)
    equal(get('side_checks', 1).hourPillar, fields.hour_pillar)
    for (const key of ['life', 'body']) equal(fields[key], get('life_body')[key])
    deepEqual(fields.matches, fields.basis === 'shared' ? [] : [get('life_body').first, get('life_body').second])
  }
  deepEqual(data.tables.mcp_checks.samples.map((s) => s.fields.id), ['FPH-646', 'FPH-074', 'FPH-360'])
})

test('the related probes, clock profiles, repeated local times and placement records agree', () => {
  const samples = (table, key) => data.tables[table].samples.map((s) => s.fields[key])
  deepEqual(samples('hours', 'result'), ['original', 'alternative', 'none'])
  deepEqual(samples('hours', 'withWenchang'), ['ZW-01-01', null, null])
  deepEqual(samples('clock_settings', 'profile'), ['civil_00', 'civil_23', 'solar_00', 'solar_23'])
  for (const id of samples('clock_settings', 'input_id')) equal(id, get('clock_references').input_id)
  const c = get('clock_settings', 3)
  equal(Date.parse(c.ziwei_clock + 'Z') - Date.parse(c.bazi_clock + 'Z'), 1000)
  const [first, second] = samples('repeat_readings', 'utc')
  equal(Date.parse(second) - Date.parse(first), 3600000)
  deepEqual(samples('repeat_readings', 'utc'), samples('repeat_reference', 'utc'))
  deepEqual(samples('repeat_readings', 'rising'), ['Leo', 'Virgo'])
  deepEqual(samples('repeat_comparisons', 'pillars'), [false, true])
  deepEqual(samples('repeat_windows', 'minutes'), [60, 60])
  deepEqual(samples('life_body', 'count'), [2, 0])
  deepEqual(samples('triplets', 'id'), [...samples('placements', 'id'), null])
  deepEqual(samples('observation_pairs', 'remaining'), [12, 1])
  equal(get('minimal_triples').abc, 1)
  deepEqual(samples('palace_charts', 'wenchang_changed'), [false, true])
  const example = get('palace_charts')
  for (const [i, side] of ['a', 'b'].entries()) {
    equal(example[side + '_ref'], data.tables.palace_reference.samples[i].index + 1)
    equal(example[side + '_id'], get('palace_reference', i).id)
  }
})

test('all twelve guides include the licensed downloads and three shareable clock readings', (t) => {
  const out = mkdtempSync(join(tmpdir(), 'fatepal-hours-'))
  t.after(() => rmSync(out, { recursive: true, force: true }))
  buildDatasetSite(out, exampleSite)
  for (const locale of locales) {
    const { code, dir, L } = locale
    const h = readFileSync(join(out, dir, 'index.html'), 'utf8')
    const md = readFileSync(join(out, dir, 'index.md'), 'utf8')
    const prev = data.previous.pairs
    const urls = [pack, scorer, release, data.previous.catalog, prev.url, prev.guide, prev.source,
      'https://prcrecluse.github.io/fatepal-mcp/' + prefix(code) + '#FPX-025-A',
      'https://prcrecluse.github.io/fatepal-ziwei-palaces/' + prefix(code) + '#ZW-07-07',
      exampleSite + prefix(code) + 'repeated-time/#repeat=FPX-049-0100-civil_00']
    for (const u of urls) ok(h.includes('href="' + u + '"') && md.includes(u), u)
    ok(md.includes(prev.sha256) && h.includes(prev.sha256))
    for (const v of Object.values(L.update)) ok(md.includes(v) && h.includes(esc(v)), code + ' ' + v)
    for (const { fields: row } of data.tables.mcp_checks.samples) {
      ok(h.includes('id="' + row.id + '" data-basis="' + row.basis + '"'))
      ok(h.includes('type="radio" name="boundary" value="' + row.basis + '"'))
      ok(md.includes(exampleSite + dir + '#' + row.id))
    }
    const meta = schema(exampleSite, locale)
    equal(meta.version, edition)
    equal(meta.citation, release)
    for (const [i, d] of meta.dataset.entries()) {
      equal(d.distribution.identifier.value, data.datasets[groups[i]].sha256)
      equal(d.distribution.identifier.propertyID, 'SHA-256')
    }
  }
})
