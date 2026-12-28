// No URL state, browser storage, network requests, clipboard writes or geolocation.
import { compareHouses, traceBody } from '../../experiments/house-comparison/index.mjs'
import { bodies } from './bodies.mjs'
import { wheel, nameOf, deg } from './graphics.mjs'
import { inputOf, presets, placements, summary, stamp, explain, raw, cusps } from './report.mjs'

const w = __HOUSE_WORDS__
const cases = __HOUSE_CASES__
const by = (id) => document.getElementById(id)
const all = (css) => document.querySelectorAll(css)
const form = by('calculator')
const place = by('located')
let report,
  trace,
  filtered = false

function civil() {
  const date = by('date')
  by('civil').textContent = date.value && date.validity.valid ? date.value + ' UTC · ' : ''
}
function fields() {
  civil()
  const on = place.checked
  by('place').hidden = !on
  by('no-place').hidden = on
  for (const key of ['latitude', 'longitude']) {
    by(key).disabled = !on
    if (!on) by(key).value = ''
  }
  by('submit-text').textContent = on ? w.compare : w.calculate
}
function clearError() {
  by('error').hidden = true
  by('error').textContent = ''
  for (const input of form.querySelectorAll('[aria-invalid]')) {
    input.removeAttribute('aria-invalid')
    input.removeAttribute('aria-describedby')
  }
}
function fail(key) {
  by('error').textContent = w.errors[key]
  by('error').hidden = false
  const input = by(key) || place
  input.setAttribute('aria-invalid', 'true')
  input.setAttribute('aria-describedby', 'error')
  input.focus()
}
function markSample(key) {
  for (const button of all('.preset'))
    button.setAttribute('aria-pressed', String(button.dataset.load === key))
}
function stale() {
  clearError()
  markSample('')
  by('pending').hidden = false
  by('wheel').hidden = by('result').hidden = true
  document.querySelector('.under-wheel').hidden = true
  document.querySelector('.controls').hidden = true
  by('announce').textContent = w.edit
  if (report) {
    for (const id of ['wheel', 'stamp', 'stats', 'list', 'starts', 'explain', 'json', 'caution'])
      by(id).replaceChildren()
    report = trace = null
  }
}
function displayBody(body, keepFilter = false) {
  trace = traceBody(report, body)
  if (!keepFilter && !trace.changed) filtered = false
  const open = by('paths')?.open
  const note = report.changes?.precisionNotes.filter((p) => p.body === body) ?? []
  by('caution').hidden = note.length === 0
  by('caution').textContent = note.length
    ? note.some((p) => p.reportedHouse !== p.intervalHouse)
      ? w.seeConflict
      : w.seePrecision
    : ''
  by('focus').value = body
  by('wheel').innerHTML = wheel(w, report, trace)
  by('list').innerHTML = placements(w, report, trace, filtered)
  by('explain').innerHTML = explain(w, report, trace)
  by('paths').open = !!open
  by('json').textContent = raw(report, trace)
  by('json').scrollTop = 0
  for (const b of all('[data-filter]'))
    b.setAttribute('aria-pressed', String((b.dataset.filter === 'changed') === filtered))
  const details = report.comparison
    ? ', ' + w.whole + ' ' + trace.wholeSign.house + ', ' + w.equal + ' ' + trace.equal.house
    : ''
  by('announce').textContent =
    nameOf(w, body) + ' ' + deg(trace.longitude) + details + ' ' + by('caution').textContent
}
function compute(q, key = '') {
  clearError()
  try {
    report = compareHouses(q)
  } catch (e) {
    stale()
    fail(e.code === 'TIME' ? 'date' : 'calculation')
    return false
  }
  filtered = false
  const has = !!report.comparison
  by('pending').hidden = true
  by('wheel').hidden = by('result').hidden = false
  document.querySelector('.controls').hidden = false
  document.querySelector('.under-wheel').hidden = false
  by('more-help').textContent = has ? w.legend : w.geoHint
  by('keys').hidden = by('filters').hidden = by('cusps').hidden = !has
  by('cusps').open = by('raw').open = false
  if (by('paths')) by('paths').open = false
  by('jump').textContent = (has ? w.jump : w.instantJump) + ' ↓'
  by('result-title').textContent = has ? w.output : w.sky
  by('stamp').innerHTML = stamp(w, report, key)
  by('stats').innerHTML = summary(w, report)
  by('starts').innerHTML = cusps(w, report)
  const n = report.changes?.changedCount || 0
  by('total').textContent = n
  document.querySelector('[data-filter="changed"]').disabled = n === 0
  const initial =
    report.changes?.precisionNotes[0]?.body ||
    (report.changes?.changed.find((x) => x.body === 'Venus')?.body ??
      report.changes?.changed[0]?.body ??
      'Venus')
  displayBody(w.localCases[key]?.focus ?? initial)
  by('announce').textContent =
    (has ? w.changed + ' ' + n + ' / 10' : w.sky) + '. ' + by('announce').textContent
  markSample(key)
  return true
}
function show(element) {
  element.focus({ preventScroll: true })
  element.scrollIntoView({ block: 'start' })
}
function load(key, scroll = false) {
  const row = Object.hasOwn(presets, key)
    ? presets[key]
    : Object.hasOwn(cases, key)
      ? cases[key]
      : w.localCases[key]?.row
  if (!row) {
    stale()
    fail('sample')
    return
  }
  const [dateTime, latitude, longitude] = row
  by('date').value = dateTime.slice(0, 10)
  by('time').value = dateTime.slice(11)
  place.checked = latitude !== undefined
  fields()
  by('latitude').value = latitude ?? ''
  by('longitude').value = longitude ?? ''
  if (Object.hasOwn(cases, key)) by('sample').value = key
  else by('sample').selectedIndex = 0
  if (compute(inputOf(row), key) && scroll) show(by('chart'))
}
// Restrict decimal notation, including the minus sign used in the help text.
function coordinate(id, limit) {
  const source = by(id).value.trim().replace(/^−/, '-')
  const s = w.decimalComma ? source.replace(',', '.') : source
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)) return null
  const value = Number(s)
  return Number.isFinite(value) && Math.abs(value) <= limit ? value : null
}
form.addEventListener('input', () => {
  fields()
  stale()
})
form.addEventListener('submit', (event) => {
  event.preventDefault()
  stale()
  const date = by('date').value,
    time = by('time').value.trim()
  civil()
  if (!date || !by('date').validity.valid) return fail('date')
  if (!/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(time)) return fail('time')
  const q = { datetime: date + 'T' + time + 'Z' }
  if (place.checked) {
    const lat = coordinate('latitude', 90),
      lon = coordinate('longitude', 180)
    if (lat === null || Math.abs(lat) === 90) return fail('latitude')
    if (lon === null) return fail('longitude')
    q.latitude = lat
    q.longitude = lon
  }
  if (compute(q)) show(by('chart'))
})
for (const b of all('[data-load]')) {
  b.addEventListener('click', () => load(b.dataset.load, !b.classList.contains('preset')))
}
by('reset').addEventListener('click', () => load('taipei'))
by('cases').addEventListener('submit', (event) => {
  event.preventDefault()
  load(by('sample').value, true)
})
by('focus').addEventListener('change', () => displayBody(by('focus').value))
for (const b of all('[data-step]'))
  b.addEventListener('click', () => {
    const i = bodies.indexOf(trace.body)
    displayBody(bodies[(i + Number(b.dataset.step) + bodies.length) % bodies.length])
  })
for (const b of all('[data-filter]'))
  b.addEventListener('click', () => {
    filtered = b.dataset.filter === 'changed'
    const body = filtered && !trace.changed ? report.changes.changed[0].body : trace.body
    displayBody(body, true)
  })
by('list').addEventListener('click', (event) => {
  const row = event.target.closest('[data-part]')
  if (!row || !report) return
  const body = row.dataset.part
  displayBody(body)
  const proof = by('trace')
  if (matchMedia('(max-width: 900px)').matches) show(proof)
  else document.querySelector('[data-body="' + body + '"]').focus({ preventScroll: true })
})
by('select-json').addEventListener('click', () => {
  const range = document.createRange()
  range.selectNodeContents(by('json'))
  const selection = window.getSelection()
  selection.removeAllRanges()
  selection.addRange(range)
})
const langToggle = by('language-toggle')
const languages = by('languages')
function toggleLanguage(open) {
  langToggle.setAttribute('aria-expanded', String(open))
  languages.classList.toggle('expanded', open)
}
langToggle.addEventListener('click', () =>
  toggleLanguage(langToggle.getAttribute('aria-expanded') !== 'true'),
)
document.addEventListener('click', (event) => {
  if (!event.target.closest('.languages')) toggleLanguage(false)
})
document.addEventListener('focusin', (event) => {
  if (languages.classList.contains('expanded') && !event.target.closest('.languages'))
    toggleLanguage(false)
})
matchMedia('(max-width:960px)').addEventListener('change', () => toggleLanguage(false))
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && languages.classList.contains('expanded')) {
    toggleLanguage(false)
    langToggle.focus()
  }
})
window.addEventListener('pagehide', () => load('taipei'))
window.addEventListener('pageshow', (e) => {
  if (e.persisted) load('taipei')
})
by('date').setAttribute('aria-description', w.zoneDescription)
load('taipei')
document.documentElement.classList.add('ready')
