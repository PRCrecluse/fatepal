// State stays in the document. No URL parameters, storage or external services.
import { evaluate,parseInput,preset,samples as ids,fields,offsetText,pad,FieldError,zoneSlots,exportData,reference } from './model.mjs'
import { words } from './words.mjs'
import { choices } from './input.mjs'
import { result,skim,picked,evidence,meter,rawData,comparison } from './result.mjs'

const $ = (id) => document.getElementById(id)
const all = (selector) => [...document.querySelectorAll(selector)]
const w = words(document.documentElement.lang)
const form = $('calculator'), box = $('result'), pending = $('pending')
const slots = $('slots'), problem = $('problem'), samples = $('samples')
const compact = matchMedia('(max-width: 929px)')
let current = null

function focus(el,block='center') {
  el.focus({ preventScroll:true })
  el.scrollIntoView({ block,inline:'nearest' })
}
function editor(open) {
  const on = open || !compact.matches
  $('toggle').setAttribute('aria-expanded',String(on))
  $('toggle').textContent = on ? w.hide : w.edit
  $('settings').hidden = !on
}
function clearSlots() {
  slots.hidden = true
  slots.replaceChildren()
}
function showSlots(v) {
  slots.innerHTML = choices(w,v)
  slots.hidden = false
}
function clearErrors() {
  problem.hidden = true
  problem.textContent = ''
  for (const el of all('[aria-invalid=true]')) {
    el.removeAttribute('aria-invalid')
    if (el.id === 'time') el.setAttribute('aria-describedby','format')
    else el.removeAttribute('aria-describedby')
  }
}
function forget() {
  clearErrors()
  current = null
  box.hidden = true
  box.replaceChildren()
}
function changed() {
  forget()
  samples.value = ''
  pending.hidden = false
  pending.textContent = w.pending
  $('solar-help').hidden = $('solar').value !== 'true'
}
function write(x) {
  clearSlots()
  for (const key of fields) {
    $(key).value = key === 'offset' && Number.isFinite(x.offset) ? offsetText(x.offset) : String(x[key] ?? '')
  }
  $('solar-help').hidden = !x.solar
}
function draft() {
  return Object.fromEntries(fields.map((k) => [k,$(k).value.trim()]))
}
function fresh() {
  write({})
  changed()
  editor(true)
  focus($('date'))
}
function fail(error) {
  forget()
  editor(true)
  pending.hidden = true
  const known = error instanceof FieldError
  if (known && error.slots.length) showSlots(error.slots)
  problem.hidden = false
  problem.textContent = w.error(known ? error.code : 'failed')
  const el = $(known ? error.key : 'time')
  el.setAttribute('aria-invalid','true')
  el.setAttribute('aria-describedby',problem.id)
  focus(el)
}
function labelSelection() {
  if (!current?.report.runs) return
  const { pin } = current
  for (const el of all('[data-move]')) {
    const dest = pin + Number(el.dataset.move)
    el.disabled = dest < 0 || dest > 59
  }
  const ref = reference(current)?.second
  for (const row of all('.records tbody tr')) {
    const i = Number(row.rowIndex - 1)
    row.classList.toggle('inspected',i === pin)
    row.classList.toggle('compared',i === ref)
  }
  for (const [i,el] of all('[data-second]').entries()) {
    el.setAttribute('aria-checked',String(i === pin))
    el.tabIndex = i === pin ? 0 : -1
    el.classList.toggle('compared',i === ref)
  }
  for (const [i,r] of current.report.runs.entries()) {
    const on = pin >= r.fromSecond && pin <= r.throughSecond
    all('.ranges tbody tr')[i].classList.toggle('inspected',on)
    all('[data-jump]')[i].setAttribute('aria-pressed',String(on))
  }
}
function inspect(n,moveFocus=false) {
  if (!current?.report.runs || !Number.isInteger(n) || n<0 || n>59) return
  current.pin = n
  $('counter').textContent = ':' + pad(n)
  $('skim').innerHTML = skim(w,current)
  $('picked').innerHTML = picked(w,current)
  $('current').textContent = comparison(w,current)
  $('evidence').innerHTML = evidence(w,current)
  $('meter').innerHTML = meter(w,current)
  $('json').textContent = rawData(current)
  $('saved').textContent = ''
  labelSelection()
  if (moveFocus) document.querySelector('[data-second="' + n + '"]').focus()
}
function render(request,expand=false,scroll=true) {
  forget()
  try {
    const d = evaluate(request,expand)
    box.innerHTML = result(w,d,true)
    current = d
    pending.hidden = true
    box.hidden = false
    labelSelection()
    if (scroll) {
      editor(false)
      focus($('answer'),'start')
    }
  } catch (err) { fail(err) }
}
function show(id,scroll=true) {
  const req = preset(id)
  write(req.input)
  samples.value = id
  render(req,false,scroll)
}
function download() {
  if (!current) return
  const msg = $('saved')
  try {
    const data = JSON.stringify(exportData(current),null,2) + '\n'
    const url = URL.createObjectURL(new Blob([data],{ type:'application/json' }))
    const a = document.createElement('a')
    a.href = url
    a.download = 'fatepal-birth-seconds.json'
    a.click()
    setTimeout(() => URL.revokeObjectURL(url),1500)
    msg.textContent = w.t('Download requested. Store it privately.',
      '已请求下载，请私下保管。','已要求下載，請妥善保管。')
  } catch {
    msg.textContent = w.t('Download unavailable. Open the raw receipt.',
      '暂时无法下载，请查看原始回执。','目前無法下載，請查看原始明細。')
  }
}

form.addEventListener('submit',(event) => {
  event.preventDefault()
  try {
    const input = parseInput(draft())
    const demo = samples.value ? preset(samples.value) : null
    const matches = demo && fields.every((k) => input[k] === demo.input[k])
    if (!matches) samples.value = ''
    render(matches ? demo : { id:'',input })
  } catch (err) { fail(err) }
})
form.addEventListener('input',({target}) => {
  if (!fields.includes(target.id)) return
  if (['date','time','timeZone'].includes(target.id)) clearSlots()
  changed()
})
samples.addEventListener('change',() => {
  if (samples.value) show(samples.value)
})
form.addEventListener('change',({target}) => {
  if (target.id !== 'compare' || !current) return
  current.compare = target.value === 'previous' ? 'previous' : Number(target.value)
  inspect(current.pin)
})
document.addEventListener('click',(event) => {
  const el = event.target.closest('button')
  if (!el) return
  const { demo,move,jump,second,use } = el.dataset
  if (demo) return show(demo)
  if (use) {
    $('offset').value = use
    changed()
    clearSlots()
    focus($('offset'))
    return
  }
  if (second !== undefined) return inspect(Number(second),true)
  if (jump !== undefined) return inspect(Number(jump),true)
  if (move && current) {
    const next = current.pin+Number(move)
    return inspect(next,next===0 || next===59)
  }
  switch (el.id) {
    case 'toggle': return editor($('settings').hidden)
    case 'mine':
    case 'clear': return fresh()
    case 'restore': return show('hour')
    case 'check':
      clearErrors()
      clearSlots()
      try { showSlots(zoneSlots(draft())) }
      catch (err) { fail(err) }
      return
    case 'revise':
      editor(true)
      focus($('time'))
      return
    case 'expand': if (current) render(current.request,!!current.report.sample)
      return
    case 'download': return download()
    case 'print': window.print()
  }
})
form.addEventListener('keydown',(event) => {
  if (!current?.report.runs || event.target.dataset.second === undefined ||
    event.altKey || event.metaKey || event.ctrlKey) return
  const n = current.pin
  const dest = { ArrowRight:n+1,ArrowLeft:n-1,ArrowUp:n-10,ArrowDown:n+10,
    Home:0,End:59,PageUp:0,PageDown:59 }[event.key]
  if (Number.isInteger(dest)) {
    event.preventDefault()
    inspect(Math.max(0,Math.min(59,dest)),true)
  }
})

function start() {
  editor(false)
  show('hour',false)
  $('editor').hidden = false
  $('static-note').hidden = true
  document.documentElement.classList.add('ready')
  const anchor = location.hash.slice(1)
  if (ids.includes(anchor)) show(anchor,false)
}
compact.addEventListener('change',() => editor(!current))
window.addEventListener('pagehide',() => {
  forget()
  write({})
  samples.value = ''
  pending.hidden = true
})
window.addEventListener('pageshow',(e) => { if (e.persisted) start() })
start()
