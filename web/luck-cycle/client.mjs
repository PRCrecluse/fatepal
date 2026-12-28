// No server, URL input parsing, storage APIs or remote scripts. Revoke exports after use.
import { appVersion } from '../../src/index.mjs'
import { atPoint, esc as e, evaluate, FieldError, move, offsetText, parseBirth, parseOffset,
  parseQuery, preset, samples, unitOf, zoneSlots } from './model.mjs'
import { errorText, words } from './words.mjs'
import { result } from './result.mjs'

const $ = (id) => document.getElementById(id)
const list = (s) => [...document.querySelectorAll(s)]
const w = words(document.documentElement.lang), t = w.t
const form = $('calculator'), choices = $('samples'), pair = $('pair')
const birthAlert = $('birth-error'), periodAlert = $('period-error')
const display = $('result'), pending = $('pending')
const compact = matchMedia('(max-width: 929px)')
const selectors = ['a','b']
const inputs = (s) => list('#settings-' + s + ' [data-key]')
let current = null, mode = 'year'

function writeSide(side, v) {
  for (const el of inputs(side)) {
    const k = el.dataset.key
    el.value = k === 'offset' && Number.isFinite(v.offset) ? offsetText(v.offset) : String(v[k] ?? '')
  }
  clip(side)
}
function draft(side) {
  return Object.fromEntries(inputs(side).map((el) => [el.dataset.key, el.value.trim()]))
}
function clip(side) {
  const v = draft(side), n = parseOffset(v.offset)
  $('short-' + side).textContent = [v.date, v.time, n === null ? '' : 'UTC' + offsetText(n)].filter(Boolean).join(' · ') ||
    t('New record', '待填写', '待填寫')
}
function showB() {
  $('settings-b').hidden = !pair.checked
  for (const el of inputs('b')) el.disabled = !pair.checked
}
function expand(open) {
  const on = !compact.matches || open
  $('toggle').setAttribute('aria-expanded', String(on))
  $('toggle').textContent = on ? t('Hide birth details', '收起出生资料', '收合出生資料') :
    t('Edit birth details', '修改出生资料', '修改出生資料')
  $('settings').hidden = !on
}
function termLabel() {
  const value = parseOffset($('q-termOffset').value)
  $('term-label').textContent = value === null ? '—' : 'UTC' + offsetText(value)
}
function unit(value) {
  mode = value
  for (const key of ['year', 'date', 'time']) {
    const visible = key === 'year' ? mode === 'year' : key === 'date' ? mode !== 'year' :
      mode === 'minute' || mode === 'second'
    $('q-' + key).disabled = !visible
    $('q-' + key).hidden = !visible
  }
  $('q-time').placeholder = mode === 'minute' ? 'HH:mm' : 'HH:mm:ss'
  $('q-time').maxLength = mode === 'minute' ? 5 : 8
  $('period').dataset.mode = mode
  for (const b of list('[data-unit]')) b.setAttribute('aria-pressed', String(b.dataset.unit === mode))
}
function writeQuery(q) {
  unit(unitOf(q))
  $('q-year').value = String(q.year ?? q.date?.slice(0, 4) ?? '')
  $('q-date').value = q.date ?? ''
  $('q-time').value = q.time ?? ''
  $('q-termOffset').value = offsetText(q.termOffset)
  termLabel()
}
function readQuery() {
  return parseQuery({ unit: mode, year: $('q-year').value.trim(), date: $('q-date').value,
    time: $('q-time').value.trim(), termOffset: $('q-termOffset').value.trim() })
}
function clearError() {
  for (const alert of [birthAlert, periodAlert]) {
    alert.hidden = true
    alert.textContent = ''
  }
  for (const el of list('[aria-invalid="true"]')) {
    el.removeAttribute('aria-invalid')
    el.removeAttribute('aria-describedby')
  }
}
function clearSlots(id) {
  $('slots-' + id).hidden = true
  $('slots-' + id).replaceChildren()
}
function forget() {
  current = null
  display.replaceChildren()
  display.hidden = true
  clearError()
}
function changed(isBirth = false) {
  if (isBirth) choices.value = ''
  forget()
  pending.hidden = false
  pending.textContent = t('Settings changed. Calculate again to show the new result.',
    '资料已修改，请重新计算后查看结果。', '資料已修改，請重新計算後查看結果。')
}
function focus(el, block = 'center') {
  el.focus({ preventScroll:true })
  el.scrollIntoView({ block, inline:'nearest' })
}
function showSlots(id, slots) {
  const el = $('slots-' + id)
  const message = slots.length > 1 ? errorText(w, 'fold') : errorText(w, 'choose')
  el.innerHTML = `<p>${message}</p>` + slots.map((s) =>
    `<button type="button" data-use="${id}" data-offset="${e(s.offset)}" ${s.chartOffset === null ? 'disabled' : ''}>UTC${e(s.offset)} · ${e(s.utc.replace('T', ' '))}</button>`).join('')
  el.hidden = false
}
function reject(err) {
  forget()
  const known = err instanceof FieldError
  const key = known ? err.key : 'q-unit'
  const side = key[0], isPeriod = side === 'q'
  const alert = isPeriod ? periodAlert : birthAlert
  if (!isPeriod) {
    expand(true)
    $('settings-' + side).open = true
    if (err.slots.length) showSlots(side, err.slots)
  }
  if (key === 'q-termOffset') $('term-settings').open = true
  const el = $(key)
  const message = (isPeriod ? '' : side.toUpperCase() + ' · ') + (known ? errorText(w, err.code) : w.fallback)
  alert.textContent = message
  alert.hidden = false
  pending.textContent = message
  pending.hidden = true
  if (el) {
    el.setAttribute('aria-invalid', 'true')
    el.setAttribute('aria-describedby', alert.id)
    focus(el)
  } else {
    alert.tabIndex = -1
    focus(alert)
  }
}
function calculate(scroll = true) {
  forget()
  try {
    const a = parseBirth(draft('a'), 'a')
    const b = pair.checked ? parseBirth(draft('b'), 'b') : null
    const query = readQuery()
    const doc = evaluate({ a, b, query, id: choices.value })
    display.innerHTML = result(w, doc)
    current = doc
    pending.hidden = true
    display.hidden = false
    if (scroll) {
      if (compact.matches) expand(false)
      focus($('answer'), 'start')
    }
  } catch (err) { reject(err) }
}
function load(id, scroll = false) {
  const request = preset(id)
  choices.value = id
  for (const key of selectors) clearSlots(key)
  writeSide('a', request.a)
  writeSide('b', request.b || {})
  pair.checked = !!request.b
  showB()
  $('settings-a').open = true
  $('settings-b').open = false
  $('term-settings').open = false
  expand(false)
  writeQuery(request.query)
  calculate(scroll)
}
function clearPersonal() {
  forget()
  form.reset()
  choices.value = ''
  pair.checked = false
  for (const key of selectors) {
    clearSlots(key)
    writeSide(key, { solar:false, midnight:true })
  }
  showB()
  $('settings-a').open = true
  $('settings-b').open = false
  $('term-settings').open = false
  writeQuery({ year:'', termOffset:8 })
}
function fresh() {
  clearPersonal()
  expand(true)
  pending.hidden = false
  pending.textContent = t('Enter a known local birth minute and choose a year, date or time to examine.',
    '填写有记录的出生时分，并选择要查询的年份、日期或时刻。', '填寫有紀錄的出生時間，再選擇要查詢的年份、日期或時刻。')
  focus($('a-date'))
}
function setMode(next) {
  if (mode === next) return
  const date = $('q-date'), time = $('q-time'), year = $('q-year')
  if (mode === 'year' && date.value.slice(0, 4) !== year.value.trim()) date.value = ''
  if (mode !== 'year' && date.value) year.value = date.value.slice(0, 4)
  if (next !== 'year' && !date.value && /^\d{4}$/.test(year.value)) date.value = year.value + '-01-01'
  if (next === 'second' && /^\d\d:\d\d$/.test(time.value)) time.value += ':00'
  if (next === 'minute' && /^\d\d:\d\d:\d\d$/.test(time.value)) time.value = time.value.slice(0, 5)
  unit(next)
  changed()
  $(next === 'year' ? 'q-year' : next === 'day' ? 'q-date' : 'q-time').focus({ preventScroll:true })
}
function save() {
  if (!current) return
  const status = $('save-status')
  try {
    const payload = { appVersion, scope:w.limit, assumptions:[w.calendar, w.timeBasis, w.note],
      credit:'FatePal contributors · OpenFate Engineering · OpenFate · MIT code · CC BY 4.0 examples',
      ...current }
    const blob = new Blob([JSON.stringify(payload, null, 2) + '\n'], { type:'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.download = 'fatepal-luck-cycle.json'
    link.href = url
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 2500)
    status.textContent = t('Download requested. Keep this file private.', '已请求下载，请妥善保管文件。', '已要求下載，請妥善保管檔案。')
  } catch {
    status.textContent = t('This browser blocked the download.', '浏览器阻止了下载。', '瀏覽器已阻擋下載。')
  }
}

form.addEventListener('submit', (event) => { event.preventDefault(); calculate() })
form.addEventListener('input', ({ target }) => {
  if (target === choices || target === pair) return
  if (target.dataset.key) {
    const key = target.id[0]
    clearSlots(key)
    clip(key)
    changed(true)
  } else if (target.id.startsWith('q-')) {
    termLabel()
    changed()
  }
})
choices.addEventListener('change', () => { if (choices.value) load(choices.value) })
pair.addEventListener('change', () => {
  changed(true)
  writeSide('b', pair.checked ? draft('a') : {})
  clearSlots('b')
  showB()
  $('settings-b').open = pair.checked
  if (pair.checked) focus($('b-time'))
})
$('toggle').addEventListener('click', () => expand($('settings').hidden))
$('restore-case').addEventListener('click', () => load('onset', true))
$('mine').addEventListener('click', fresh)
$('clear').addEventListener('click', fresh)
$('clone').addEventListener('click', () => {
  changed(true)
  clearSlots('b')
  writeSide('b', draft('a'))
  focus($('b-time'))
})
document.addEventListener('click', (ev) => {
  const el = ev.target.closest('button')
  if (!el) return
  const data = el.dataset
  if (data.unit) setMode(data.unit)
  if (data.step) {
    let q
    try { q = readQuery() } catch (err) { reject(err); return }
    try { writeQuery(move(q, +data.step)); calculate() }
    catch { reject(new FieldError(mode === 'year' ? 'q-year' : 'q-date', 'edge')) }
  }
  if (data.check) {
    clearError()
    clearSlots(data.check)
    try { showSlots(data.check, zoneSlots(draft(data.check), data.check)) }
    catch (err) { reject(err) }
  }
  if (data.use) {
    const offset = $(data.use + '-offset')
    offset.value = data.offset
    changed(true)
    clearSlots(data.use)
    clip(data.use)
    focus(offset)
  }
  if (data.at && current) {
    writeQuery(atPoint(data.at, current.q.termOffset))
    calculate()
  }
  if (data.demo) load(data.demo, true)
  if (el.id === 'download') save()
  if (el.id === 'print' && current) window.print()
  if (el.id === 'revise') {
    expand(true)
    $('settings-a').open = true
    focus($('a-date'))
  }
})
compact.addEventListener('change', () => expand(!current))
function start() {
  form.reset()
  load(samples.find((s) => '#' + s.toLowerCase() === location.hash) || samples[0])
  $('editor').hidden = false
  $('period').hidden = false
  $('static-note').hidden = true
  document.documentElement.classList.add('ready')
}
addEventListener('pagehide', clearPersonal)
addEventListener('pageshow', (event) => { if (event.persisted) start() })
start()
