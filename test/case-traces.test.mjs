// SPDX-License-Identifier: MIT
import { test } from 'node:test'
import { createHash } from 'node:crypto'
import { kit } from '../scripts/case-rows-site.mjs'
import { strict as assert } from 'node:assert'
import { readFileSync } from 'node:fs'
import { data, locales, esc } from '../web/datasets/model.mjs'
import { traceIndex, selectedRows } from '../web/datasets/trace-core.mjs'
import { rawTraces, traceData, tracePanel, traceMarkdown } from '../web/datasets/trace.mjs'

const parsed = JSON.parse(rawTraces)
const index = traceIndex(traceData)
const requests = readFileSync(new URL('../experiments/hour-policy/mcp_checks.jsonl', import.meta.url), 'utf8')
  .trim().split('\n').map(k => JSON.parse(k))
const pairs = readFileSync(new URL('../data/pairs.jsonl', import.meta.url), 'utf8')
  .trim().split('\n').map(k => JSON.parse(k))

test('each of the 4,032 routes resolves to its input, clue set, answer and source rows', () => {
  assert.equal(index.size, 4032)
  assert.equal(index.distinct, 858)
  const keys = new Set()
  const counts = new Map()
  const totals = {}
  for (const chart of parsed.cases) {
    const { case: id, rows } = chart
    const pair = pairs[rows.pairs[0] - 1]
    const side = id.at(-1)
    const current = pair[side === 'A' ? 'left' : 'right']
    const other = pair[side === 'A' ? 'right' : 'left']
    assert.equal(pair.id + '-' + side, id)
    assert.equal(chart.life, current.lifeBranch)
    assert.equal(chart.body, current.bodyBranch)
    assert.equal(chart.pillars, current.pillars)
    assert.equal(chart.proposed, other.hour)
    assert.equal(chart.bazi_clock, current.baziClock)
    assert.equal(chart.ziwei_clock, current.ziweiClock)
    assert.equal(chart.requests.length, 12)
    for (const r of chart.requests) {
      const state = index.get('trace=' + r.call)
      const row = requests[state.row - 1]
      const args = JSON.parse(row.arguments_json)
      assert.equal(state.request, row.id)
      assert.equal(state.id, id)
      assert.equal(row.id, r.request)
      assert.equal(row.source_calls.includes(r.call), true)
      assert.equal(state.pillar, args.hourPillar)
      assert.equal(state.basis, args.basis)
      assert.equal(state.clues, String(Object.keys(args.clues).length))
      assert.deepEqual(args.clues, {
        body: chart.body, life: chart.life, ...(state.clues === '3' ? { wenchang: chart.wenchang } : {}),
      })
      assert.equal(state.prior.length, row.prior_count)
      assert.deepEqual(state.kept, row.matches)
      assert.deepEqual(state.kept, r.retained)
      assert.equal(keys.has(state.call), false)
      keys.add(state.call)
      counts.set(state.request, (counts.get(state.request) || 0) + 1)
      const visible = selectedRows(chart, state)
      assert.equal(visible.length, chart.repeated ? 15 : 11)
      for (const [name, n] of visible) {
        assert.ok(Number.isInteger(n) && n >= 1 && n <= data.tables[name].rows)
        if (name === 'mcp_checks') assert.equal(n, state.row)
        if (name === 'hours') assert.equal(n, rows.hours[state.source === 'swap' ? 1 : 0])
        totals[name] = (totals[name] || 0) + 1
      }
    }
  }
  assert.equal(keys.size, 4032)
  assert.equal(counts.size, 858)
  assert.equal(totals.pairs, 4032)
  assert.equal(totals.repeat_windows, 576)
  for (const r of requests) {
    assert.equal(counts.get(r.id), r.frequency)
    assert.equal(index.get(r.id).request, r.id)
  }
})

test('the 48 repeated sides retain both UTC labels and all four source disagreements', () => {
  assert.deepEqual(parsed.summary, {
    calls: 4032, distinct: 858, inputs: 288, placements: 59,
    repeat_reference_disagreements: 4, repeated_sides: 48, sides: 336,
  })
  const repeated = parsed.cases.filter(c => c.repeated)
  assert.equal(repeated.length, 48)
  assert.deepEqual(repeated.filter(c => !c.repeated.same_pillars).map(c => c.case),
    ['FPX-049-A', 'FPX-049-B', 'FPX-053-A', 'FPX-053-B'])
  for (let i = 0; i < repeated.length; i += 2) {
    const a = repeated[i].repeated, b = repeated[i + 1].repeated
    assert.equal(a.zone, b.zone)
    assert.equal(Date.parse(b.utc) - Date.parse(a.utc), (a.offset - b.offset) * 3600000)
    assert.ok(Date.parse(b.utc) > Date.parse(a.utc))
  }
})

test('trace routing accepts the documented IDs only', () => {
  for (const key of ['trace=FPX-000-A-3-own-shared', 'trace=FPX-123-C-2-own-shared', 'FPH-859',
    'FPH-0', 'FPH-123 ', 'constructor', '__proto__', 'trace=FPX-009-B-3-swap-?'])
    assert.equal(index.get(key), undefined)
  assert.deepEqual(index.get('trace=FPX-025-A-2-swap-shared').kept, [])
  assert.deepEqual(index.get('trace=FPX-025-A-2-swap-unknown').kept, ['ZW-01-01', 'ZW-07-07'])
  assert.equal(index.get('trace=FPX-025-A-2-swap-shared').request, 'FPH-360')
})

test('the trace panel and evidence links are localized for all editions', () => {
  const site = 'https://example.org/'
  assert.equal(new Set(locales.map(({L}) => L.trace.title)).size, 12)
  for (const locale of locales) {
    const h = tracePanel(site, locale), md = traceMarkdown(site, locale).join('\n')
    const t = locale.L.trace
    for (const text of [t.title, t.intro, t.how, t.download, t.apply, t.leave]) {
      assert.ok(h.includes(esc(text)))
      assert.ok(md.includes(text))
    }
    assert.equal(h.split('<option value="FPX-').length - 1, 336)
    for (const link of ['datasets/case-traces.json', 'trace=FPX-049-A-2-swap-shared', 'TRACE.md'])
      assert.ok(h.includes(link) && md.includes(link))
  }
})

test('the full Case Rows 1.0 kit, including all offline guides, keeps its published hashes', () => {
  assert.equal(createHash('sha256').update(kit().SHA256SUMS).digest('hex'),
    '9d2dd762b6980bbfed4a4d579b03c1781289d6937186f813fd2e8367987d548d')
})
