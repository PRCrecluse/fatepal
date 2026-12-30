// SPDX-License-Identifier: MIT
import { createHash } from 'node:crypto'
import { deepStrictEqual as same, strictEqual as eq } from 'node:assert'
import { data, read, repo, edition, esc, family } from './model.mjs'
import { traceIndex } from './trace-core.mjs'

export const rawTraces = read('case-traces.json')
const source = JSON.parse(rawTraces)
const digest = '4100e08c1b4042d96233b1bba25c8e99fe93086c769323fcd1f5889264711c18'
eq(createHash('sha256').update(rawTraces).digest('hex'), digest)
eq(source.sha256, data.datasets.pairs.sha256)
eq(source.row_base, 1)
for (const [key, meta] of Object.entries(source.sources)) {
  const t = data.tables[key]
  eq(data.datasets[t.collection].folder + '/' + t.file, meta.file)
  eq(t.sha256, meta.sha256)
  eq(t.rows, meta.rows)
}

// Index retained IDs once across calls. No browser calculations or remote fetches.
const cases = {}, retained = {}
for (const { requests, case: id, ...chart } of source.cases) {
  cases[id] = chart
  eq(requests.length, 12)
  for (const [i, r] of requests.entries()) {
    const row = chart.rows.mcp_checks[i]
    eq(r.request, 'FPH-' + String(row).padStart(3, '0'))
    if (row in retained) same(retained[row], r.retained)
    retained[row] = r.retained
  }
}
export const traceData = { cases, retained }
const index = traceIndex(traceData)
eq(index.size, 4032)
eq(index.distinct, 858)
for (const chart of source.cases)
  for (const r of chart.requests) eq(index.get('trace=' + r.call).request, r.request)

export const initialTrace = 'trace=FPX-025-A-2-swap-shared'
export const traceGuide = repo + '/blob/' + edition + '/huggingface/catalog/TRACE.md'
export const traceDownload = site => site + 'datasets/case-traces.json'
export const traceKey = (id) => 'trace=' + id + '-2-swap-shared'
const presets = ['FPX-025-A', 'FPX-009-B', 'FPX-049-A']

export function tracePanel(site, { L, code }) {
  const t = L.trace, u = L.update
  const select = (id, label, list) => `<label>${esc(label)}<select id="trace-${id}">${list.map(([k, v]) => `<option value="${esc(k)}">${esc(v)}</option>`).join('')}</select></label>`
  const pair = (label, key) => `<div><dt>${esc(label)}</dt><dd data-fact="${key}"></dd></div>`
  const jump = presets.map(id => `<a href="#${traceKey(id)}">${id}</a>`)
  return `<details class="trace-panel" id="trace" data-palaces="${family('ziwei-palaces', code, '')}" data-mcp="${family('mcp', code, '')}">
    <summary>${esc(t.title)} <span>336 × 12</span></summary>
    <p>${esc(t.intro)}</p>
    <div id="trace-reader" hidden>
      <div class="trace-picks">${jump.join('')}</div>
      <div class="trace-set">
       ${select('case', t.chart, Object.keys(cases).map(k => [k, k]))}
       ${select('clues', t.clues, [['2', t.two], ['3', t.three]])}
       ${select('source', t.origin, [['own', t.own], ['swap', t.swap]])}
       ${select('basis', u.boundaries, ['unknown', 'separate', 'shared'].map(k => [k, u[k]]))}
      </div>
      <div class="trace-result" role="status" aria-live="polite" aria-atomic="true">
        <div class="hour-result"><a data-fact="chart"></a><code data-fact="profile"></code></div>
        <dl>
          ${pair(t.bazi, 'bazi')}${pair(t.ziwei, 'ziwei')}
          ${pair(t.clues, 'clues')}${pair(t.pillar, 'pillar')}
        </dl>
        <p class="trace-rule" data-rule="leave">${esc(t.leave)}</p>
        <p class="trace-rule" data-rule="apply">${esc(t.apply)}</p>
        <div class="trace-verdict">
          <div><span>${esc(t.before)}</span><div data-fact="prior"></div></div>
          <div><span>${esc(u.kept)} · <b data-fact="count"></b></span><div data-fact="kept" data-empty="${esc(u.none)}"></div></div>
        </div>
        <p class="trace-ref">${esc(t.request)} · <code data-fact="request"></code></p>
        <div data-fact="repeat">
          <p><code data-fact="instant"></code></p>
          <div data-fact="disagreement" class="pitfall">
            <p>${esc(t.difference)}</p>
            <p>${esc(t.chart)} · <code data-fact="original"></code></p>
            <p>${esc(t.independent)} · <code data-fact="reference"></code></p>
          </div>
        </div>
      </div>
      <button type="button" data-copy="trace">${esc(t.share)}</button>
      <details class="trace-source"><summary>${esc(t.rows)}</summary>
        <p class="note">${esc(t.how)}</p><dl id="trace-rows"></dl>
        <code data-fact="input"></code>
      </details>
    </div>
    <div class="ref"><a href="${traceDownload(site)}">${esc(t.download)} · JSON</a>
    <a href="${traceGuide}">${esc(L.guide)} ↗</a><a href="#mcp_checks">↑ ${esc(t.back)}</a></div>
  </details>`
}

export function traceMarkdown(site, { L, dir }) {
  const t = L.trace
  return ['#### ' + t.title, '', t.intro, '',
    ...presets.map(id => '- [' + id + '](' + site + dir + '#' + traceKey(id) + ')'),
    '', t.apply, '', t.leave, '', t.how, '',
    '[' + t.download + ' · JSON](' + traceDownload(site) + ') · [' + L.guide + '](' + traceGuide + ')', '']
}
