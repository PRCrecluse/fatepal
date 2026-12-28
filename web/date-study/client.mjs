// MIT. Work only with explicit settings on this page. No persistence or URL input.
import { EntryError, evaluate, preset, shift, words } from './data.mjs'
import { overview, evidence } from './view.mjs'
import { studyText } from '../../src/date-study-text.mjs'
import { resolveCivilTime } from '../../src/index.mjs'

const el = (id) => document.getElementById(id)
const lang = document.documentElement.lang
const w = words(lang),
  { t } = w
const form = el('editor')
const root = el('brand').href
const fields = Object.keys(preset())
let current = null,
  example = 0,
  settings = null
const state = (text) => {
  el('status').textContent = text
}
function toggle() {
  const dual = el('dual').checked
  el('rowB').hidden = !dual
  el('b').disabled = el('offsetB').disabled = !dual
  el('run').firstElementChild.textContent = dual ? w.submit : w.run
}
function clear() {
  for (const f of form.querySelectorAll('.field-error')) f.remove()
  for (const n of form.querySelectorAll('[aria-invalid]')) {
    n.removeAttribute('aria-invalid')
    n.removeAttribute('aria-describedby')
  }
  el('issue').hidden = true
  el('issue').textContent = ''
}
function compact(value) {
  form.classList.toggle('compact', value)
  el('edit').setAttribute('aria-expanded', String(!value))
  el('edit').textContent = value
    ? t('Change settings', '修改排盘条件', '修改排盤條件')
    : t('Hide settings', '收起条件', '收合條件')
}
el('edit').addEventListener('click', () => {
  const hide = !form.classList.contains('compact')
  compact(hide)
  if (!hide) form.scrollIntoView({ block: 'start' })
})
function closeResult() {
  el('status').classList.add('waiting')
  current = settings = null
  for (const id of ['summary', 'evidence']) el(id).replaceChildren()
  for (const id of ['save', 'controls']) el(id).hidden = true
}
function invalid(e) {
  closeResult()
  const issue = el('issue')
  const label = e instanceof EntryError ? e.key : 'invalid'
  issue.hidden = false
  issue.textContent = w.issues[label] ?? w.issues.invalid
  state(issue.textContent)
  compact(false)
  const input = (e instanceof EntryError ? el(e.field) : null) ?? el('run')
  const details = input.closest('details')
  const labelBox = input.closest('label')
  if (labelBox) {
    const fail = document.createElement('span')
    fail.className = 'field-error'
    fail.textContent = issue.textContent
    labelBox.append(fail)
  }
  if (details) details.open = true
  input.setAttribute('aria-invalid', 'true')
  input.setAttribute('aria-describedby', 'issue')
  input.focus()
}
function fill(v) {
  for (const id of fields) {
    if (typeof v[id] === 'boolean') el(id).checked = v[id]
    else el(id).value = v[id]
  }
  toggle()
}
function capture() {
  return Object.fromEntries(
    fields.map((id) => [id, el(id).type === 'checkbox' ? el(id).checked : el(id).value]),
  )
}
function show(v, idx = null, focus = true) {
  clear()
  closeResult()
  try {
    const q = evaluate(v)
    const summary = overview(w, q, idx)
    const details = evidence(w, q, root)
    const zone = (q.data.left ?? q.data).western.targetZone
    el('status').classList.remove('waiting')
    compact(true)
    current = q
    settings = { ...v }
    el('sample').value = idx === null ? 'custom' : String(idx)
    example = idx
    el('summary').innerHTML = summary
    el('evidence').innerHTML = details
    el('controls').hidden = false
    el('save').hidden = false
    el('repeat').hidden = zone?.status !== 'fold' || zone.count !== 2
    if (idx !== null) el('unit').value = String([86400, 60, 86400, 1, 60, 86400][idx])
    state(
      t('Calculated on this device', '已在本机完成计算', '已在這部裝置完成計算') +
        ' · ' +
        q.target.date +
        ' ' +
        q.target.time +
        ' UTC' +
        v.offset,
    )
    if (focus) {
      el('summary').focus({ preventScroll: true })
      el('summary').scrollIntoView({ block: 'start' })
    }
  } catch (e) {
    invalid(e)
  }
}
function load(index, focus = true) {
  const v = preset(index)
  fill(v)
  show(v, index, focus)
}
function dirty() {
  clear()
  toggle()
  example = null
  el('sample').value = 'custom'
  closeResult()
  state(
    t(
      'Settings changed. Calculate to see the new result.',
      '条件已更改，请重新计算。',
      '條件已變更，請重新計算。',
    ),
  )
}
form.addEventListener('input', (event) => {
  if (event.target.id !== 'sample') dirty()
})
form.addEventListener('change', (event) => {
  if (event.target.id === 'sample') {
    if (el('sample').value === 'custom') {
      dirty()
      el('targetDate').focus()
    } else load(Number(el('sample').value))
  } else if (event.target.matches('select,input[type="checkbox"]')) dirty()
})
form.addEventListener('submit', (e) => {
  e.preventDefault()
  show(capture(), example)
})
el('reset').addEventListener('click', () => {
  load(0, false)
  form.scrollIntoView({ block: 'start' })
})
for (const [btn, sign] of [
  ['prior', -1],
  ['next', 1],
]) {
  el(btn).addEventListener('click', () => {
    if (!current) return
    try {
      const v = shift(settings, sign * Number(el('unit').value))
      fill(v)
      show(v, null, false)
    } catch (e) {
      invalid(e)
    }
  })
}
el('repeat').addEventListener('click', () => {
  if (!current) return
  try {
    const { date, time, timeZone, offset } = current.target
    const resolved = resolveCivilTime({ local: date + 'T' + time, timeZone })
    const other = resolved.candidates.find((x) => x.offsetSeconds !== Math.round(offset * 60) * 60)
    if (!other) throw new EntryError('offset', 'mismatch')
    const v = { ...settings, offset: other.offset }
    fill(v)
    show(v, null, false)
  } catch (e) {
    invalid(e)
  }
})
function download(format) {
  if (!current) return
  const json = format === 'json'
  const text = json ? JSON.stringify(current.data, null, 2) + '\n' : studyText(current.data, lang)
  const link = document.createElement('a')
  const url = URL.createObjectURL(
    new Blob([text], { type: json ? 'application/json' : 'text/markdown;charset=utf-8' }),
  )
  link.href = url
  link.download = 'FatePal-Date-Study-' + lang + (json ? '.json' : '.md')
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}
for (const id of ['json', 'markdown']) el(id).addEventListener('click', () => download(id))
el('print').addEventListener('click', () => {
  if (current) window.print()
})
for (const b of document.querySelectorAll('[data-case]')) {
  b.hidden = false
  b.addEventListener('click', () => load(Number(b.dataset.case)))
}
// Restore a public sample if a browser restores the document from its page cache.
window.addEventListener('pageshow', (ev) => {
  if (ev.persisted) load(0, false)
})
form.hidden = false
load(0, false)
