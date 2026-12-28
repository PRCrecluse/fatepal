// MIT. Single-document state only. No storage, location or network input.
import { words } from './words.mjs'
import { cases, caseById, validDate, addDays, distance, calculate, inspect, pick, lastDate } from './model.mjs'
import { results } from './results.mjs'
import { dateBar, selected, matrix, evidence } from './chart.mjs'
import { rules } from './boundaries.mjs'
import { icon } from './art.mjs'

const w = words(document.documentElement.lang)
const { t } = w
const el = (id) => document.getElementById(id)
const narrow = window.matchMedia('(max-width: 900px)')
const form = el('settings'), out = el('result'), origin = el('example')
let model, view, chosen

function compact(close) {
  const closed = close && narrow.matches
  el('edit-body').hidden = closed
  el('edit-toggle').setAttribute('aria-expanded', String(!closed))
  const editLabel = origin.value === 'custom' ? t('Edit chart','编辑盘面','編輯命盤') :
    t('Enter your own chart','输入自己的盘面','輸入自己的命盤')
  el('edit-toggle').innerHTML = (closed ? editLabel :
    t('Close settings','收起设置','收合設定')) + icon(closed?'next':'back')
}
narrow.addEventListener('change', () => compact(narrow.matches && !out.hidden))
el('edit-toggle').addEventListener('click', () => compact(!el('edit-body').hidden))

function longitudeField() {
  const hide = el('clock').value !== 'apparent-solar'
  el('longitude-field').hidden = hide
  el('longitude').disabled = hide
}

function clearError() {
  const invalid = form.querySelector('[aria-invalid]')
  invalid?.removeAttribute('aria-invalid')
  invalid?.removeAttribute('aria-errormessage')
  el('problem').hidden = true
  el('problem').textContent = ''
}
function problem(error) {
  clearError()
  compact(false)
  const field = el(error?.field) ?? el('birth')
  if (el('birth-editor').contains(field)) el('birth-editor').open = true
  field.setAttribute('aria-invalid','true')
  field.setAttribute('aria-errormessage','problem')
  el('problem').hidden = false
  el('problem').textContent = w.errors[error?.code] ?? w.errors.other
  field.focus()
}
function dirty() {
  clearError()
  origin.value = 'custom'
  el('pending').hidden = false
  out.hidden = true
  el('birth-summary').textContent = ''
  el('announce').textContent = ''
  longitudeField()
}

function announce() {
  const { key, mark, other, otherMark } = chosen
  const a = view.layers[key], b = view.layers[other]
  el('announce').textContent = [
    view.date, w.lunar(view.lunar), w.age(view.nominalAge), w.star(mark),
    w.layerLabel(a,key), w.type(mark.type), w.palace(mark.layerPalace),
    w.layerLabel(b,other), w.type(otherMark?.type), w.palace(b.palaceNames[mark.palaceIndex]),
  ].join(' · ')
}

function armCells() {
  for (const button of el('cells').querySelectorAll('.carrier')) button.disabled = false
}

function centerResult() {
  el('focus-date').focus({ preventScroll:true })
  el('now').scrollIntoView({ block:'start' })
}
function compute(preset, move) {
  clearError()
  const input = Object.fromEntries(Object.keys(cases[0].data).map((key)=>[key,el(key).value.trim().replace(/^−/,'-')]))
  try {
    model = calculate(input)
    view = inspect(model,input.from)
    chosen = pick(view)
    out.innerHTML = results(w,model,view,chosen,preset)
    armCells()
  } catch (error) {
    out.hidden = true
    el('pending').hidden = true
    problem(error)
    return
  }
  el('birth-summary').textContent = input.birth + ' · ' + input.time
  el('pending').hidden = true
  out.hidden = false
  compact(true)
  announce()
  if (move) centerResult()
}
function load(id, move = false) {
  const item = caseById(id)
  if (!item) return
  for (const [key,value] of Object.entries(item.data)) el(key).value = value
  origin.value = id
  longitudeField()
  compute(id,move)
}

function selectionChanged() {
  const open = el('trace')?.open
  el('diagram').innerHTML = selected(w,view,chosen)
  el('evidence').innerHTML = evidence(w,view,chosen)
  if (open) el('trace').open = true
  for (const b of el('cells').querySelectorAll('.carrier')) {
    const { layer, slot } = b.dataset
    b.setAttribute('aria-pressed', String(layer === chosen.key && Number(slot) === chosen.slot))
    b.classList.toggle('related', view.layers[layer].transformations[slot].star === chosen.mark.star)
  }
  announce()
}

function changeDay(date) {
  if (date === view.date || date < model.span.first.date || date > model.span.last.date) return
  const before = document.activeElement?.dataset?.step
  view = inspect(model,date)
  chosen = pick(view,chosen.key,chosen.slot)
  el('date-bar').innerHTML = dateBar(w,view,model.span)
  el('cells').innerHTML = matrix(w,view,chosen)
  armCells()
  selectionChanged()
  el('calculations').innerHTML = rules(w,model.root,view)
  if (el('day-range')) {
    el('day-range').value = distance(model.span.first.date,date)
    el('day-range').setAttribute('aria-valuetext',date)
  }
  for (const li of out.querySelectorAll('[data-event]')) {
    if (li.dataset.event === date) li.setAttribute('aria-current','date')
    else li.removeAttribute('aria-current')
  }
  if (before) {
    const next = out.querySelector('[data-step="' + before + '"]:not(:disabled)') ??
      out.querySelector('[data-step]:not(:disabled)')
    next?.focus({preventScroll:true})
  }
}

form.addEventListener('input',(event) => { if (event.target !== origin) dirty() })
form.addEventListener('change',(event) => {
  if (event.target === origin) {
    if (origin.value === 'custom') {
      compact(false)
      dirty()
      el('birth-editor').open = true
      el('birth').focus()
    } else load(origin.value)
  } else dirty()
})
form.addEventListener('submit',(event)=>{
  event.preventDefault()
  compute(origin.value,true)
})
el('reset').addEventListener('click',()=>load(cases[0].id))
form.addEventListener('click',(event)=>{
  const span = event.target.closest('[data-span]')
  if (!span) return
  dirty()
  const from = el('from').value
  if (!validDate(from)) return problem({field:'from',code:'date'})
  const to = addDays(from,Number(span.dataset.span)-1)
  if (to > lastDate) return problem({field:'to',code:'date'})
  el('to').value = to
})
el('edit-pending').addEventListener('click',()=>{
  compact(false)
  el('apply').focus()
})
out.addEventListener('click',(event)=>{
  const b = event.target.closest('button')
  if (!b || b.disabled || out.hidden) return
  if (b.dataset.step) changeDay(addDays(view.date,Number(b.dataset.step)))
  if (b.dataset.jump) {
    changeDay(b.dataset.jump)
    if (b.classList.contains('jump')) centerResult()
  }
  if (b.dataset.layer) {
    chosen = pick(view,b.dataset.layer,Number(b.dataset.slot))
    selectionChanged()
    if (event.detail && el('diagram').getBoundingClientRect().top < 0) centerResult()
  }
})
out.addEventListener('input',(event)=>{
  if (event.target.id === 'day-range') changeDay(addDays(model.span.first.date,Number(event.target.value)))
})
for (const button of document.querySelectorAll('[data-example]')) {
  button.addEventListener('click',()=>load(button.dataset.example,true))
}
form.hidden = false
document.documentElement.classList.add('ready')
el('static-note').hidden = true
load(cases[0].id)
window.addEventListener('pageshow',(event)=>{ if (event.persisted) load(cases[0].id) })
