// Local-only input state. No storage or user input in links.
import { atUTC, advance, evaluate, esc as e, FieldError, initialFilters, matchingRows, offsetText,
  pageSize, parseBirth, parseOffset, parseQuery, preset, samples, zoneSlots } from './model.mjs'
import { errorText, words } from './words.mjs'
import { feature, listView, proof, result } from './result.mjs'

const $ = (s) => document.getElementById(s)
const list = (s) => [...document.querySelectorAll(s)]
const w = words(document.documentElement.lang), t = w.t
const form = $('calculator'), choices = $('samples'), pair = $('pair')
const display = $('result'), pending = $('pending')
const alerts = [$('birth-error'),$('period-error')]
const compact = matchMedia('(max-width: 929px)')
const inputs = (side) => list((side === 'q' ? '#period' : '#settings-' + side) + ' [data-key]')
let current = null, pin = '', page = 0, filters = initialFilters()

function focus(el,block = 'center') {
  el.focus({ preventScroll:true })
  el.scrollIntoView({ block, inline:'nearest' })
}
function expand(open) {
  const on = open || !compact.matches
  $('toggle').setAttribute('aria-expanded',String(on))
  $('toggle').textContent = on ? t('Hide birth details','收起出生资料','收合出生資料') :
    t('Edit birth details','修改出生资料','修改出生資料')
  $('settings').hidden = !on
}
function draft(side) {
  return Object.fromEntries(inputs(side).map((el) => [el.dataset.key,el.value.trim()]))
}
function clip(side) {
  const v = draft(side)
  if (side === 'q') {
    $('query-zone').textContent = v.timeZone || t('Fixed offset','固定时差','固定時差')
    return
  }
  const n = parseOffset(v.offset)
  $('short-' + side).textContent = [v.date,v.time,n === null ? '' : 'UTC' + offsetText(n)].filter(Boolean)
    .join(' · ') || t('New record','待填写','待填寫')
}
function clearSlots(side) {
  $('slots-' + side).hidden = true
  $('slots-' + side).replaceChildren()
}
function write(side,x) {
  clearSlots(side)
  for (const el of inputs(side)) {
    const k = el.dataset.key
    el.value = k === 'offset' && Number.isFinite(x.offset) ? offsetText(x.offset) : String(x[k] ?? '')
  }
  clip(side)
}
function showB() {
  $('settings-b').hidden = !pair.checked
  for (const el of inputs('b')) el.disabled = !pair.checked
}
function cleanErrors() {
  for (const a of alerts) { a.textContent = ''; a.hidden = true }
  for (const el of list('[aria-invalid="true"]')) {
    el.removeAttribute('aria-invalid')
    el.removeAttribute('aria-describedby')
  }
}
function forget() {
  current = null
  display.replaceChildren()
  display.hidden = true
  cleanErrors()
}
function changed(side) {
  if (side !== 'q') choices.value = ''
  forget()
  pending.hidden = false
  pending.textContent = t('Inputs changed. Calculate again to show the new result.',
    '资料已修改，请重新计算后查看结果。','資料已修改，請重新計算後查看結果。')
}
function showSlots(side,slots) {
  const el = $('slots-' + side)
  el.innerHTML = `<p>${errorText(w,slots.length > 1 ? 'fold' : 'choose')}</p>` + slots.map((s) =>
    `<button type="button" data-use="${side}" data-offset="${e(s.offset)}" ${s.chartOffset === null ? 'disabled' : ''}>UTC${e(s.offset)} · ${e(s.utc.replace('T',' '))}</button>`).join('')
  el.hidden = false
}
function reject(err) {
  forget()
  const known = err instanceof FieldError, key = known ? err.key : 'q-time'
  const side = key[0], isQuery = side === 'q'
  const alert = alerts[isQuery ? 1 : 0]
  if (!isQuery) {
    expand(true)
    $('settings-' + side).open = true
  } else if (key === 'q-timeZone' || err.slots?.length) $('zone-settings').open = true
  if (known && err.slots.length) showSlots(side,err.slots)
  const message = (isQuery ? '' : side.toUpperCase() + ' · ') + errorText(w,err?.code)
  alert.textContent = message
  alert.hidden = false
  pending.hidden = true
  const el = $(key)
  el.setAttribute('aria-invalid','true')
  el.setAttribute('aria-describedby',alert.id)
  focus(el)
}

function refreshList() {
  const n = matchingRows(current,filters).length
  page = Math.max(0,Math.min(page,Math.ceil(n/pageSize)-1))
  $('list').innerHTML = listView(w,current,filters,pin,page)
}
function setFilters(f) {
  filters = f
  for (const el of list('[data-filter]')) el.value = f[el.dataset.filter]
  page = 0
  refreshList()
}
function inspect(next) {
  if (!current.rows.some((v) => v.key === next)) return
  pin = next
  $('selected').innerHTML = feature(w,current,pin)
  $('evidence').innerHTML = proof(w,current,pin)
  for (const el of list('[data-pin]')) el.setAttribute('aria-pressed',String(el.dataset.pin === pin))
  focus($('answer'),'start')
}
function calculate(scroll = true) {
  forget()
  try {
    const a = parseBirth(draft('a'),'a')
    const b = pair.checked ? parseBirth(draft('b'),'b') : null
    const query = parseQuery(draft('q'))
    const d = evaluate({ a,b,query,id:choices.value,pin })
    display.innerHTML = result(w,d,true)
    current = d
    pin = d.pin
    filters = initialFilters()
    page = 0
    pending.hidden = true
    display.hidden = false
    if (scroll) {
      if (compact.matches) expand(false)
      focus($('answer'),'start')
    }
  } catch (err) { reject(err) }
}
function load(id,scroll = false,utcTime) {
  const request = preset(id)
  choices.value = id
  pair.checked = !!request.b
  showB()
  write('a',request.a)
  write('b',request.b || {})
  write('q',utcTime ? atUTC(utcTime) : request.query)
  $('step').value = '1'
  $('settings-a').open = true
  $('settings-b').open = false
  $('zone-settings').open = false
  expand(false)
  pin = request.pin
  calculate(scroll)
}
function clearPersonal() {
  forget()
  form.reset()
  choices.value = ''
  pair.checked = false
  showB()
  write('a',{})
  write('b',{})
  write('q',{ orb:6 })
  $('settings-a').open = true
  $('settings-b').open = false
  $('zone-settings').open = false
  pin = ''
  filters = initialFilters()
  page = 0
}
function fresh() {
  clearPersonal()
  expand(true)
  pending.hidden = false
  pending.textContent = t('Supply the recorded local birth minute and a target time, each with its own UTC offset.',
    '填写有记录的出生时分与查询时刻，并分别填写 UTC 时差。',
    '填寫有紀錄的出生時間及查詢時間，並分別填寫 UTC 時差。')
  focus($('a-date'))
}
function save() {
  if (!current) return
  const status = $('save-status')
  try {
    const exportData = {
      appVersion:document.documentElement.dataset.version,
      credit:'FatePal contributors · OpenFate · Donald Cross · MIT code · CC BY 4.0 examples',
      assumptions:[w.limit,w.precision,w.convention,w.directions], selected:pin,filters,
      result:current.output,
    }
    const blob = new Blob([JSON.stringify(exportData,null,2) + '\n'],{ type:'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.download = 'fatepal-transit-aspects.json'
    link.href = url
    link.click()
    setTimeout(() => URL.revokeObjectURL(url),2500)
    status.textContent = t('Download requested. Keep the file private.','已请求下载，请妥善保管文件。','已要求下載，請妥善保管檔案。')
  } catch {
    status.textContent = t('This browser blocked the download.','浏览器阻止了下载。','瀏覽器已阻擋下載。')
  }
}

form.addEventListener('submit',(ev) => { ev.preventDefault(); calculate() })
form.addEventListener('input',({ target }) => {
  if (!target.dataset.key) return
  const side = target.id[0]
  clearSlots(side)
  clip(side)
  changed(side)
})
form.addEventListener('change',({ target }) => {
  if (target.dataset.filter && current) {
    filters[target.dataset.filter] = target.value
    page = 0
    refreshList()
  }
})
choices.addEventListener('change',() => { if (choices.value) load(choices.value) })
pair.addEventListener('change',() => {
  changed('b')
  write('b',pair.checked ? draft('a') : {})
  showB()
  $('settings-b').open = pair.checked
  if (pair.checked) focus($('b-time'))
})
$('mine').addEventListener('click',fresh)
$('clear').addEventListener('click',fresh)
$('restore-case').addEventListener('click',() => load('same',true))
$('toggle').addEventListener('click',() => expand($('settings').hidden))
$('clone').addEventListener('click',() => {
  write('b',draft('a'))
  changed('b')
  focus($('b-time'))
})
document.addEventListener('click',(event) => {
  const el = event.target.closest('button')
  if (!el) return
  const data = el.dataset
  if (data.demo) load(data.demo,true,data.utc)
  if (data.step) {
    try {
      const q = advance(parseQuery(draft('q')),+data.step * +$('step').value)
      write('q',q)
      calculate()
    } catch (err) { reject(err) }
  }
  if (data.check) {
    clearSlots(data.check)
    cleanErrors()
    try { showSlots(data.check,zoneSlots(draft(data.check),data.check)) }
    catch (err) { reject(err) }
  }
  if (data.use) {
    const input = $(data.use + '-offset')
    input.value = data.offset
    clearSlots(data.use)
    clip(data.use)
    changed(data.use)
    focus(input)
  }
  if (!current) return
  if (data.pin) inspect(data.pin)
  if (data.page) {
    page += Number(data.page)
    refreshList()
    focus($('count'),'start')
  }
  if (el.id === 'reset-filters') {
    setFilters({ ...initialFilters(),view:'all' })
    focus($('f-view'))
  }
  if (el.id === 'download') save()
  if (el.id === 'print') window.print()
  if (el.id === 'revise') {
    expand(true)
    $('settings-a').open = true
    focus($('a-date'))
  }
})
compact.addEventListener('change',() => expand(!current))
function start() {
  form.reset()
  load(samples.find((id) => '#' + id === location.hash) || 'same')
  $('editor').hidden = false
  $('period').hidden = false
  $('static-note').hidden = true
  document.documentElement.classList.add('ready')
}
addEventListener('beforeprint',() => {
  if (current) $('list').innerHTML = listView(w,current,filters,pin,0,false)
})
addEventListener('afterprint',() => { if (current) refreshList() })
addEventListener('pagehide',clearPersonal)
addEventListener('pageshow',(event) => { if (event.persisted) start() })
start()
