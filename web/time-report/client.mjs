// SPDX-License-Identifier: MIT
import { places } from './places.mjs'
import { example, words, presets, icon } from './model.mjs'
import { render } from './compose.mjs'
import { difference, details } from './compare.mjs'
import { track, stamp } from '../../experiments/time-report/view.mjs'
import { markdown, csv } from '../../experiments/time-report/files.mjs'

const el = (id) => document.getElementById(id)
const form = el('record'), output = el('results'), editor = el('edit')
const language = document.documentElement.lang
const w = words(language), t = w.t
const compact = () => window.matchMedia('(max-width: 875px)').matches
const initial = JSON.parse(el('preset').textContent)
let report = initial, active = 'qingming', worker = null, sequence = 0, running = false
const cases = [...document.querySelectorAll('[data-example]')]
const go = (node) => {
  node.focus({ preventScroll: true })
  node.scrollIntoView({ block: 'start' })
}
const title = (id) => w.preset[presets.findIndex(([key]) => key === id)] || ''
function selectCase(id) {
  active = id
  for (const link of cases) {
    if (link.dataset.example === active) link.setAttribute('aria-current', 'true')
    else link.removeAttribute('aria-current')
  }
}
function updateForm() {
  const part = form.elements.range.value === 'part', fixed = form.elements.zoneMode.value === 'fixed'
  el('from').disabled = el('to').disabled = el('endpoints').hidden = !part
  el('zone').disabled = el('byName').hidden = fixed
  el('offset').disabled = el('byOffset').hidden = !fixed
}
function fill({ input, topic }) {
  el('place').value = ''
  form.elements.range.value = input.from == null ? 'day' : 'part'
  form.elements.zoneMode.value = input.zone ? 'named' : 'fixed'
  form.elements.topic.value = topic
  for (const key of ['date', 'longitude', 'latitude', 'gender']) el(key).value = input[key]
  el('from').value = input.from ?? '00:00'
  el('to').value = input.to ?? '23:59'
  el('zone').value = input.zone ?? ''
  el('offset').value = input.offset ?? ''
  el('solar').value = input.solar ? 'solar' : 'civil'
  el('midnight').value = input.midnight ? 'midnight' : 'zi'
  updateForm()
}
function read() {
  return { language, topic: form.elements.topic.value,
    input: {
      date: el('date').value, longitude: el('longitude').valueAsNumber,
      latitude: el('latitude').valueAsNumber, gender: el('gender').value,
      solar: el('solar').value === 'solar', midnight: el('midnight').value === 'midnight',
      ...(form.elements.range.value === 'part' && { from: el('from').value, to: el('to').value }),
      ...(form.elements.zoneMode.value === 'named' ?
        { zone: el('zone').value.trim() } : { offset: el('offset').valueAsNumber }),
    } }
}
function clear() {
  sequence++
  if (worker) worker.terminate()
  worker = report = null
  document.querySelector('.rail').hidden = true
  el('error').hidden = true
  output.textContent = ''
  running = false
  el('run').disabled = false
  output.removeAttribute('aria-busy')
}
function message(text) {
  output.innerHTML = '<div class="empty"><p></p><button type="button" id="edit-again">' + w.again + ' ' + icon('edit') + '</button></div>'
  output.querySelector('p').textContent = text
}
function failure(code) {
  clear()
  const text = w.errors[code] || (code === 'TIME_ZONE' ? w.errors.ZONE : w.error)
  el('error').textContent = text
  el('error').hidden = false
  editor.open = true
  message(text)
  go(el('run'))
}
function install(result, first) {
  running = false
  el('run').disabled = false
  output.removeAttribute('aria-busy')
  report = result
  output.innerHTML = render(w, result, title(active), first)
  document.querySelector('.rail').hidden = !result.slots.length
  el('spoken').textContent = w.unit + ' · ' + result.slots.length
}
function create() {
  const url = URL.createObjectURL(new Blob([el('engine').textContent], { type: 'text/javascript' }))
  try {
    const current = new Worker(url)
    current.onerror = (event) => {
      event.preventDefault()
      if (current === worker) failure('WORKER')
    }
    current.onmessage = ({ data }) => {
      if (current !== worker) return
      if ((data.type === 'detail' || data.type === 'error') && data.id != null && data.id !== sequence) return
      if (data.type === 'error') failure(data.code)
      if (data.type === 'progress') {
        const progress = el('progress')
        progress.max = data.total
        progress.value = data.done
        el('count').textContent = (data.phase === 'chart' ? w.working : w.waiting) +
          ' · ' + data.done + ' / ' + data.total
      }
      if (data.type === 'result') install(data.report, data.initial)
      if (data.type === 'detail') {
        el('reading').innerHTML = details(w, data.detail)
        el('spoken').textContent = w.minutes + ' · ' + data.detail.sides[0].clocks.local
      }
    }
    return current
  } finally { URL.revokeObjectURL(url) }
}
function run(settings, id, scroll) {
  clear()
  selectCase(id)
  if (compact()) editor.open = false
  running = true
  el('run').disabled = true
  output.setAttribute('aria-busy', 'true')
  output.innerHTML = '<div class="empty"><p id="count">' + w.waiting +
    '</p><progress id="progress" aria-labelledby="count"></progress>' +
    '<button type="button" id="stop">' + w.cancel + '</button></div>'
  if (scroll) go(output)
  try {
    worker = create()
    worker.postMessage({ type: 'start', request: settings })
  } catch { failure('WORKER') }
}

function dirty() {
  updateForm()
  if (!running && !report && !active && el('error').hidden) return
  clear()
  selectCase(null)
  message(w.stale)
  el('spoken').textContent = w.stale
}
function showExample(id, scroll) {
  const settings = example(id, language)
  fill(settings)
  run(settings, id, scroll)
}
function changed(e) {
  const target = e.target
  if (target === el('place') && target.value !== '') {
    const [, , , lat, lon, zone] = places[Number(target.value)]
    form.elements.zoneMode.value = 'named'
    el('zone').value = zone
    el('longitude').value = lon
    el('latitude').value = lat
    el('offset').value = ''
  }
  if (['zone', 'latitude', 'longitude', 'offset'].includes(target.id) || target.name === 'zoneMode')
    el('place').value = ''
  dirty()
}
el('back-edit').addEventListener('click', () => { editor.open = true; go(el('date')) })
form.addEventListener('input', changed)
form.addEventListener('change', changed)
form.addEventListener('submit', (e) => {
  e.preventDefault()
  run(read(), active, true)
})
for (const link of cases) link.addEventListener('click', (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  e.preventDefault()
  const id = link.dataset.example
  // Public synthetic identifiers only. Never include any user-entered data in a URL.
  if (location.hash !== '#' + id) {
    try { history.replaceState(null, '', '#' + id) } catch { /* Some file viewers disable this. */ }
  }
  showExample(id, !link.closest('.samples'))
})
const readPreset = () => presets.find(([id]) => location.hash === '#' + id)?.[0]
window.addEventListener('hashchange', () => {
  const id = readPreset()
  if (id) showExample(id, false)
})

function controls() {
  const a = el('left')?.valueAsNumber ?? 0, b = el('right')?.valueAsNumber ?? null
  return [a, b]
}
function updatePair() {
  sequence++
  const [a, b] = controls()
  for (const key of ['left','right']) {
    const range = el(key)
    el(key + '-label').textContent = stamp(report, range.valueAsNumber)
    range.setAttribute('aria-valuetext', stamp(report, range.valueAsNumber, true))
    for (const control of document.querySelectorAll('[data-adjust="' + key + '"]')) {
      const next = range.valueAsNumber + Number(control.dataset.by)
      control.disabled = next < 0 || next >= report.slots.length
    }
  }
  el('pair').innerHTML = difference(w, report, a, b)
  el('reading').textContent = ''
  for (const node of document.querySelectorAll('[data-detail]')) node.setAttribute('aria-pressed', 'false')
}
function selectInterval({ first, last }) {
  const n = report.slots.length
  if (n < 2) return
  el('left').value = first ? first - 1 : 0
  el('right').value = first || (last + 1 < n ? last + 1 : n - 1)
  updatePair()
  go(el('compare'))
}
function single(key) {
  const i = controls()[key === 'left' ? 0 : 1]
  el('reading').textContent = w.working
  for (const node of document.querySelectorAll('[data-detail]'))
    node.setAttribute('aria-pressed', String(node.dataset.detail === key))
  try {
    const first = !worker
    if (first) worker = create()
    worker.postMessage({ type: 'detail', id: ++sequence, i, ...(first && { initial: report }) })
  } catch { failure('WORKER') }
}
function save(ext) {
  const body = ext === 'csv' ? '\ufeff' + csv(report) : ext === 'md' ? markdown(report) : JSON.stringify(report, null, 2) + '\n'
  const type = { csv: 'text/csv', md: 'text/markdown', json: 'application/json' }[ext]
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([body], { type: type + ';charset=utf-8' }))
  a.download = 'FatePal-time-report-' + language + '.' + ext
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 2500)
}
let opened = []
window.addEventListener('beforeprint', () => {
  opened = [...document.querySelectorAll('#results .list details:not([open]), .clocknotes:not([open]), #pair .reasons:not([open])')]
  for (const d of opened) d.open = true
})
window.addEventListener('afterprint', () => {
  for (const d of opened) d.open = false
  opened = []
})
output.addEventListener('input', (e) => {
  if (e.target.matches('input[type="range"]')) updatePair()
})
output.addEventListener('click', (e) => {
  const b = e.target.closest('button')
  if (!b) return
  if (b.id === 'stop') { dirty(); editor.open = true; go(el('run')); return }
  if (b.id === 'edit-again') { editor.open = true; go(el('date')); return }
  if (!report) return
  const data = b.dataset
  if ('run' in data) selectInterval(track(report, 'pillars')[+data.run])
  if ('step' in data) selectInterval({ first: Number(data.step), last: Number(data.last) })
  if (data.adjust) {
    const range = el(data.adjust)
    range.value = range.valueAsNumber + Number(data.by)
    updatePair()
  }
  if (data.detail) single(data.detail)
  if (data.download) save(data.download)
  if (b.id === 'print') window.print()
})

if (compact()) editor.open = false
document.querySelector('.rail').hidden = false
fill(example('qingming', language))
const selected = readPreset()
if (selected && selected !== 'qingming') showExample(selected, false)
el('app').hidden = false
document.documentElement.classList.add('ready')
