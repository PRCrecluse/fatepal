// SPDX-License-Identifier: MIT
import { makeIndex, end, policies, signature, numberOf, label, minuteOf, parsePillars } from '../../experiments/pillar-index/search.mjs'
import { compareClocks, views, includes } from '../../experiments/pillar-index/compare.mjs'

const $ = id => document.getElementById(id)
const { text: t, grid, extras, presets, lang } = JSON.parse($('calendar').textContent)
const index = makeIndex(grid)
const names = new Intl.NumberFormat(lang)
const size = n => names.format(n)
const time = s => s.replace('T', ' ')
const choice = policy => t.choice[policy.startsWith('solar') ? 0 : 1] + ' · ' + policy.slice(-2) + ':00'
const last = row => label(minuteOf(row.start) + row.minutes - 1)
const keys = Object.keys(presets)
const picks = t.pair.map((_, i) => $('pair-' + i))
const policy = () => document.querySelector('[name="clock"]:checked').value + '_' +
  document.querySelector('[name="change"]:checked').value
const fmt = range => {
  const a = range.start, b = last(range)
  if (a === b) return time(a)
  return time(a) + ' – ' + (a.slice(0, 10) === b.slice(0, 10) ? b.slice(11) : time(b))
}
const el = (name, value, cls) => {
  const node = document.createElement(name)
  if (cls) node.className = cls
  if (value !== undefined) node.textContent = value
  return node
}
let active, focus = 0, preview
let cases = []
const select = $('extra')
function setPicks(text) {
  const values = parsePillars(text)
  for (let i = 0; i < 4; i++) picks[i].value = values[i]
}
for (const pick of picks) {
  for (let n = 0; n < 60; n++) {
    const name = signature(n).slice(-2)
    pick.add(new Option(name + ' · ' + String(n + 1).padStart(2, '0'), String(n)))
  }
  pick.addEventListener('change', () => {
    $('pillars').value = picks.map(p => signature(Number(p.value)).slice(-2)).join(' ')
    search()
  })
}
function renderPreview(n, align = false) {
  focus = Math.max(0, Math.min(n, end - 1))
  const s = label(focus)
  const value = index.at(s)
  $('date').value = s.slice(0, 10)
  $('time').value = s.slice(11)
  $('minute').textContent = time(s)
  $('probe-error').hidden = true
  $('prev').disabled = focus === 0
  $('next').disabled = focus === end - 1
  if (align || !preview || focus < preview[0] || focus > preview[1]) {
    const left = Math.max(0, Math.min(focus - 8, end - 17))
    preview = [left, left + 16]
  }
  $('slider').min = preview[0]
  $('slider').max = preview[1]
  $('slider').value = focus
  $('slider').setAttribute('aria-valuetext', time(s))
  $('time-a').textContent = label(preview[0]).slice(11)
  $('time-b').textContent = s.slice(11)
  $('time-c').textContent = label(preview[1]).slice(11)
  for (const k of policies) {
    const line = $(k)
    const spans = line.querySelectorAll('.glyph')
    const target = active?.pillars.split(' ')
    for (const [j, pair] of value[k].split(' ').entries()) {
      spans[j].textContent = pair
      spans[j].classList.toggle('same', !target || target[j] === pair)
    }
    line.setAttribute('aria-pressed', String(active?.policy === k && active.pillars === value[k]))
    line.setAttribute('aria-label', choice(k) + ' · ' + value[k] + ' · ' + t.form[5])
  }
  for (const button of $('clock-results').children) {
    button.setAttribute('aria-current', String(s >= button.dataset.start && s < button.dataset.stop))
  }
  for (const [i, button] of Array.from($('windows').querySelectorAll('button')).entries()) {
    const r = active.windows[i]
    button.setAttribute('aria-current', String(s >= r.start && s < r.stop))
  }
}
function jump(id) {
  const node = $(id)
  node.focus({ preventScroll: true })
  node.scrollIntoView({ block: 'start', behavior: 'instant' })
}
function useExample(id) {
  for (const key of keys) $('eg-' + key).setAttribute('aria-pressed', String(key === id))
  // Only pass a public example to another edition, never the visitor's input.
  for (const link of document.querySelectorAll('#languages a')) link.hash = id || ''
}
const filters = [...document.querySelectorAll('[data-clock]')]
function showOverlap(key) {
  if (!active) return
  const { pillars, boundary, totals, segments } = active.overlap
  const copy = t.clockSummary
  $('clock-heading').textContent = [pillars, boundary + ':00', 'UTC+08:00'].join(' · ')
  for (const k of views) $('total-' + k).textContent = size(totals[k])
  for (const btn of filters) btn.setAttribute('aria-pressed', String(btn.dataset.clock === key))
  const list = $('clock-results')
  const s = label(focus)
  list.replaceChildren()
  for (const r of segments) {
    if (!includes(r, key)) continue
    const mode = r.civil && r.solar ? 'both' : r.solar ? 'solar' : 'civil'
    const b = el('button', undefined, 'clock-row')
    b.type = 'button'
    b.dataset.start = r.start
    b.dataset.stop = r.stop
    b.dataset.mode = mode
    b.setAttribute('aria-current', String(s >= r.start && s < r.stop))
    b.setAttribute('aria-label', [t.results[3], fmt(r), copy[mode], size(r.minutes) + ' ' + copy.minute].join(' · '))
    b.append(el('span', fmt(r)), el('span', copy[mode], 'clock-mode'),
      el('span', size(r.minutes) + ' ' + copy.minute, 'clock-length'))
    b.addEventListener('click', () => {
      renderPreview(minuteOf(r.start), true)
      jump('inspect')
    })
    list.append(b)
  }
  const summary = copy[key] + ' · ' + size(totals[key]) + ' ' + copy.minute
  $('clock-status').textContent = totals[key] ? summary : summary + ' — ' +
    (key === 'both' && totals.either ? copy.none : t.results[5])
  $('clock-compare').hidden = false
}
for (const btn of filters) btn.onclick = () => showOverlap(btn.dataset.clock)
function resultList() {
  const { windows, pillars, policy: p } = active
  $('summary').textContent = pillars
  $('policy').textContent = choice(p)
  $('matches').textContent = size(windows.length)
  $('duration').textContent = size(windows.reduce((a, r) => a + r.minutes, 0))
  $('windows').replaceChildren()
  $('missing').hidden = windows.length !== 0
  $('inclusive').hidden = !windows.length
  for (const [i, r] of windows.entries()) {
    const b = el('button', undefined, 'match')
    b.type = 'button'
    const area = el('span', undefined, 'interval')
    const span = el('span', fmt(r))
    span.prepend(el('span', String(i + 1).padStart(2, '0'), 'number'))
    area.append(span, el('span', size(r.minutes) + ' ' + t.results[7], 'length'))
    b.append(area)
    const bar = el('meter')
    bar.min = 0
    bar.max = Math.max(120, ...windows.map(row => row.minutes))
    bar.value = r.minutes
    bar.setAttribute('aria-hidden', 'true')
    b.append(bar)
    b.setAttribute('aria-label', t.results[3] + ' · ' + fmt(r) + ' · ' + r.minutes + ' ' + t.results[7])
    b.addEventListener('click', () => {
      renderPreview(minuteOf(r.start), true)
      jump('inspect')
    })
    $('windows').append(b)
  }
}
function search(params = {}) {
  let pillars
  try {
    pillars = signature(numberOf($('pillars').value))
  } catch {
    $('pillars').setAttribute('aria-invalid', 'true')
    $('error').textContent = t.errors[0]
    $('error').hidden = false
    clearMatches()
    $('pillars').focus()
    return
  }
  const p = policy()
  const windows = index.find(pillars, p)
  active = { policy: p, pillars, windows, overlap: compareClocks(index.find, pillars, p.slice(-2)) }
  setPicks(pillars)
  $('pillars').value = pillars
  $('pillars').removeAttribute('aria-invalid')
  $('error').hidden = $('dirty').hidden = true
  $('complete').hidden = false
  useExample(params.key)
  resultList()
  showOverlap('either')
  const same = windows.find(w => w.start <= label(focus) && w.stop > label(focus))
  const at = params.at ?? (same ? label(focus) : windows[0]?.start)
  renderPreview(at ? minuteOf(at) : focus, true)
  if (params.move) jump('result')
}
function clearMatches() {
  active = undefined
  $('clock-compare').hidden = true
  $('clock-results').replaceChildren()
  $('clock-heading').textContent = $('clock-status').textContent = ''
  for (const key of views) $('total-' + key).textContent = ''
  $('complete').hidden = true
  $('dirty').hidden = false
  $('windows').replaceChildren()
  useExample()
  renderPreview(focus)
}
function supplied(p, at, key, move) {
  const [a, b] = p.split('_')
  $(a).checked = true
  $('r-' + b).checked = true
  $('pillars').value = index.at(at)[p]
  search({ at, key, move })
}
function chooseExample(key, move = false) {
  const [at, p] = presets[key]
  supplied(p, at, key, move)
}
$('lookup').addEventListener('submit', e => {
  e.preventDefault()
  search({ move: true })
})
$('pillars').addEventListener('input', () => {
  $('error').hidden = true
  $('pillars').removeAttribute('aria-invalid')
  clearMatches()
  try { setPicks($('pillars').value) } catch { /* allow partial typing */ }
})
for (const radio of document.querySelectorAll('input[type=radio]')) radio.onchange = () => search()
for (const key of keys) $('eg-' + key).onclick = () => chooseExample(key)
$('check').onsubmit = e => {
  e.preventDefault()
  try {
    const n = minuteOf($('date').value + 'T' + $('time').value)
    renderPreview(n, true)
  } catch {
    $('probe-error').hidden = false
  }
}
$('prev').onclick = () => renderPreview(focus - 1)
$('next').onclick = () => renderPreview(focus + 1)
$('slider').oninput = () => renderPreview(Number($('slider').value))
for (const k of policies) $(k).onclick = () => supplied(k, label(focus), undefined, true)

function showExtra() {
  const filter = $('filter').value
  cases = extras.filter(r => filter === 'any' || (filter === 'one' ? r[2] === 1 : r[3] === filter))
  select.replaceChildren()
  for (const [i, row] of cases.entries()) {
    select.add(new Option(time(row[0]) + ' · ' + row[2] + ' ' + t.results[7], String(i)))
  }
  $('total').textContent = size(cases.length)
  describeSelection()
}
function describeSelection() {
  const [, pillars, , edge] = cases[+select.value]
  const what = t.more[3 + ['startsAtJie', 'endsAtJie', 'clippedAtEnd'].indexOf(edge)]
  $('chosen').textContent = [pillars, what].join(' · ')
}
select.onchange = describeSelection
$('filter').onchange = showExtra
$('load').onclick = () => supplied('solar_23', cases[+select.value][0], undefined, true)
function save(ext) {
  if (!active) return
  const name = 'FatePal-Pillar-Index-1.0.0'
  const records = active.windows.map(r => ({ ...r, last: last(r) }))
  const header = 'version,longitude_east,offset_minutes,dst_minutes,second,policy,pillars,start,stop_exclusive,last,minutes'
  const csv = [header, ...records.map(r => [
    '1.0.0', 120, 480, 0, 0, active.policy, active.pillars, r.start, r.stop, r.last, r.minutes,
  ].join(','))].join('\r\n') + '\r\n'
  const data = JSON.stringify({
    dataset: name, longitudeEast: 120, offsetMinutes: 480, daylightSavingMinutes: 0, second: 0,
    start: label(0), stop: label(end), stopExclusive: true, policy: active.policy, pillars: active.pillars,
    windows: records,
  }, null, 2) + '\n'
  download(name, ext, csv, data)
}
function saveOverlap(ext) {
  if (!active) return
  const { pillars, boundary, totals, segments } = active.overlap
  const records = segments.map(r => ({ ...r, last: last(r) }))
  const header = 'version,longitude_east,offset_minutes,dst_minutes,second,boundary_hour,pillars,start,stop_exclusive,last,minutes,civil,solar'
  const csv = [header, ...records.map(r => [
    '1.0.0', 120, 480, 0, 0, boundary, pillars, r.start, r.stop, r.last, r.minutes, r.civil, r.solar,
  ].join(','))].join('\r\n') + '\r\n'
  const dataset = 'FatePal-Pillar-Index-1.0.0'
  const data = JSON.stringify({
    dataset, longitudeEast: 120, offsetMinutes: 480, daylightSavingMinutes: 0, second: 0,
    start: label(0), stop: label(end), stopExclusive: true, boundary, pillars, totals, segments: records,
  }, null, 2) + '\n'
  download(dataset + '-clocks-' + boundary, ext, csv, data)
}
function download(name, ext, csv, data) {
  const blob = ext === 'json' ? new Blob([data], { type: 'application/json' }) :
    new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8' })
  const a = el('a')
  a.href = URL.createObjectURL(blob)
  a.download = name + '.' + ext
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 15000)
}
$('clock-json').onclick = () => saveOverlap('json')
$('clock-csv').onclick = () => saveOverlap('csv')
$('json').onclick = () => save('json')
$('csv').onclick = () => save('csv')
const menu = $('languages')
document.addEventListener('click', event => { if (!menu.contains(event.target)) menu.open = false })
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false
    menu.querySelector('summary').focus()
  }
})
const example = () => keys.find(k => location.hash === '#' + k)
// A link to the same fragment will not fire another hashchange.
for (const link of document.querySelectorAll('article a')) {
  const key = keys.find(k => link.hash === '#' + k)
  if (!key) continue
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return
    event.preventDefault()
    chooseExample(key)
    $('eg-' + key).focus({ preventScroll: true })
    $('search').scrollIntoView({ block: 'start' })
  })
}
window.addEventListener('hashchange', () => { if (example()) chooseExample(example()) })
showExtra()
chooseExample(example() ?? 'qingming')
$('app').hidden = false
