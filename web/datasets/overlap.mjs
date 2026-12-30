// SPDX-License-Identifier: MIT
// Civil start is the lookup key. Rows are half-open and disjoint, even when
// two columns contain the same pillars. Do set operations before summing.
import { data, esc, format } from './model.mjs'

export const target = '甲辰 丁卯 戊戌 庚申'
export const modes = ['civil', 'solar', 'both', 'either', 'only']
const clock = (n) =>
  [Math.floor(n / 60), n % 60].map((v) => String(v).padStart(2, '0')).join(':')
const minute = (s) => Number(s.slice(11, 13)) * 60 + Number(s.slice(14, 16))
const sum = (rows) => rows.reduce((n, row) => n + row.fields.minutes, 0)
function flags(f) {
  const civil = f.civil_23 === target
  const solar = f.solar_23 === target
  return { civil, solar, both: civil && solar, either: civil || solar, only: civil !== solar }
}

export function overlap() {
  const table = data.tables.intervals
  const grouped = new Map()
  let prev = ''
  for (const row of table.samples) {
    const { start, stop, minutes } = row.fields
    const date = start.slice(0, 10)
    if (start < prev || start >= stop || !stop.startsWith(date + 'T') ||
        minute(stop) - minute(start) !== minutes || !flags(row.fields).either)
      throw Error('Expected ordered, disjoint rows within a civil date matching at least one clock')
    prev = stop
    if (!grouped.has(date)) grouped.set(date, [])
    grouped.get(date).push(row)
  }
  const totals = Object.fromEntries(modes.map((k) => [k, 0]))
  const days = []
  for (const [date, rows] of grouped) {
    const results = {}
    for (const k of modes) {
      const accepted = rows.filter((row) => flags(row.fields)[k])
      const spans = []
      for (const { fields: f } of accepted) {
        const last = spans.at(-1)
        if (last && last.stop === f.start) last.stop = f.stop
        else spans.push({ start: f.start, stop: f.stop })
      }
      results[k] = {
        minutes: sum(accepted),
        rows: accepted.map((row) => row.index + 1),
        spans,
      }
      totals[k] += sum(accepted)
    }
    days.push({ date, results })
  }
  return {
    target,
    longitude: 120,
    utcOffset: '+08:00',
    dst: false,
    dayBoundary: '23:00',
    from: '1900-01-01T00:00',
    until: '2100-01-01T00:00',
    interval: '[start, stop)',
    matchColumns: ['civil_23', 'solar_23'],
    file: data.datasets.index.folder + '/' + table.file,
    tableSha256: table.sha256,
    rowNumbersStartAt: 1,
    totals,
    days,
  }
}

const display = ({ start, stop }) =>
  start.slice(11) + '–' + clock(minute(stop) - 1)
const joined = (view) => view.spans.map(display).join(' · ') || '—'
const count = (n, L) => n + ' ' + L.minute
const button = (k, total, L) =>
  `<button type="button" data-clock="${k}" aria-pressed="${k === 'both'}"><span>${esc(L[k])}</span><b>${esc(count(total, L))}</b></button>`

function chart(day, L) {
  const { results: r, date } = day
  // Each day has its own scale. Bars use minute coordinates, exclusive of stop.
  const start = minute(r.either.spans[0].start)
  const stop = minute(r.either.spans.at(-1).stop)
  const block = (span, y, height) =>
    `<rect x="${minute(span.start) - start}" y="${y}" width="${minute(span.stop) - minute(span.start)}" height="${height}"/>`
  const lane = (k, y) => `<g class="lane-${k}">${r[k].spans.map((s) => block(s, y, 9)).join('')}</g>`
  const mask = (k) =>
    `<g data-area="${k}"${k === 'both' ? '' : ' hidden'}>${r[k].spans.map((s) => block(s, 0, 38)).join('')}</g>`
  const text = (k) =>
    `<div class="lane-label ${k}"><span>${esc(L[k])}</span><b>${esc(joined(r[k]))}</b></div>`
  return `<div class="day-view" data-date="${date}">
 <div class="clock-date"><time datetime="${date}">${date}</time><small>${esc(count(stop - start, L))}</small></div>
 ${text('civil')}
 <svg aria-hidden="true" viewBox="0 0 ${stop - start} 38" height="38" preserveAspectRatio="none">
  ${modes.map(mask).join('')}${lane('civil', 6)}${lane('solar', 23)}
 </svg>
 ${text('solar')}
 ${modes.map((k) => `<div class="day-result" data-view="${k}"${k === 'both' ? '' : ' hidden'}><span>${esc(L[k])} · ${esc(count(r[k].minutes, L))}</span><b>${esc(joined(r[k]))}</b></div>`).join('')}
</div>`
}

export function drawOverlap(locale, url) {
  const { L: { overlap: L } } = locale
  const { totals, days } = overlap()
  const amounts = modes.map((k) => button(k, totals[k], L)).join('')
  const values = modes.map((k) =>
    `<span data-total="${k}"${k === 'both' ? '' : ' hidden'}>${esc(L[k])} · ${esc(count(totals[k], L))}</span>`,
  )
  return `<section class="overlap" aria-labelledby="compare-clocks">
 <h3 id="compare-clocks">${esc(L.compare)}</h3>
 <p class="clock-context">${esc(L.limits)}</p>
 <div class="clock-picks" role="group" aria-labelledby="compare-clocks" hidden>${amounts}</div>
 <div class="clock-total" aria-live="polite" aria-atomic="true">${values.join('')}</div>
 <p class="clock-note">${esc(L.how)}</p>
 <div class="clock-grid">${days.map((day) => chart(day, L)).join('')}</div>
 <p class="clock-note">${esc(L.example)}</p>
 <a class="json-link" href="${esc(url)}">${esc(L.compare)} · JSON</a>
</section>`
}

export function sourceRows(samples, locale) {
  const { code, L } = locale
  const render = ({ index, fields }) => {
    const text = (k) => `<code>${esc(format(fields[k]))}</code>`
    const entries = Object.keys(fields).map((k) =>
      `<div><dt><code>${esc(k)}</code></dt><dd>${text(k)}</dd></div>`,
    )
    return `<div class="source-record"><h4>${esc(L.row)} ${(index + 1).toLocaleString(code)}</h4><dl>${entries.join('')}</dl></div>`
  }
  return `<details class="matrix source-rows" open><summary>${esc(L.overlap.show)}</summary>${samples.map(render).join('')}</details>`
}

export function describeOverlap(locale, url) {
  const { L: { overlap: L } } = locale
  const { totals, days } = overlap()
  return [
    '#### ' + L.compare,
    '',
    L.limits,
    '',
    L.how,
    '',
    '| ' + L.compare + ' | ' + days.map((d) => d.date).join(' | ') + ' | ' + L.minute + ' |',
    '| --- | --- | --- | ---: |',
    ...modes.map((k) =>
      '| ' + L[k] + ' | ' + days.map((day) => joined(day.results[k])).join(' | ') + ' | ' + totals[k] + ' |',
    ),
    '',
    L.example,
    '',
    '[' + L.compare + ' · JSON](' + url + ')',
    '',
  ]
}
