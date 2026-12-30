// MIT · runs from file:// or HTTPS. No input storage, requests, model calls or query parameters.
import { words, presets, getReport, presetRequest, fmtOffset } from './model.mjs'
import { render } from './view.mjs'
import { markdownWithTerms as reportMarkdown } from '../../src/report-terms.mjs'

const $ = (s) => document.querySelector(s)
const all = (s) => Array.from(document.querySelectorAll(s))
const lang = document.documentElement.lang
const w = words(lang),
  t = w.t
const form = $('#settings'),
  paired = $('#paired'),
  choices = $('#examples')
const problem = $('#problem'),
  result = $('#result'),
  actions = $('#actions'),
  manual = $('#manual')
const alert = $('#pending'),
  status = $('#copyStatus')
let topic = 'work',
  current = null,
  dirty = false
const parts = (side) => all('#edit' + side + ' [data-key]')
const field = (side, key) => document.getElementById(side + '-' + key)
function values(side) {
  const x = {}
  for (const el of parts(side)) {
    const k = el.dataset.key
    if (el.type === 'number') x[k] = el.value === '' && k === 'offset' ? '' : el.valueAsNumber
    else if (k === 'solar' || k === 'midnight') x[k] = el.value === 'true'
    else if (k !== 'timeZone' || el.value.trim()) x[k] = el.value.trim()
  }
  return x
}
function setSide(side, v) {
  for (const el of parts(side)) el.value = String(v[el.dataset.key] ?? '')
}
function clip(side) {
  const v = values(side)
  const when = [
    v.time,
    Number.isFinite(v.offset) ? fmtOffset(v.offset) : '',
    v.midnight ? '00:00' : '23:00',
  ].filter(Boolean)
  $('#clip' + side).textContent = v.date && v.time ? when.join(' · ') : ''
}
const selected = () => {
  for (const b of all('[data-topic]'))
    b.setAttribute('aria-pressed', String(b.dataset.topic === topic))
}
function forget() {
  current = null
  status.textContent = ''
  manual.hidden = true
  manual.value = ''
  actions.hidden = true
  result.hidden = true
  result.replaceChildren()
  problem.hidden = true
  problem.textContent = ''
  for (const el of all('[aria-invalid="true"]')) {
    el.removeAttribute('aria-invalid')
    el.removeAttribute('aria-describedby')
  }
}
function changed() {
  choices.value = ''
  dirty = true
  forget()
  alert.hidden = false
  alert.textContent = w.pending
  clip('A')
  clip('B')
}
const fieldOf = {
  DATE: 'date',
  TIME_REQUIRED: 'time',
  GENDER: 'gender',
  ZONE: 'timeZone',
  ZONE_GAP: 'time',
  FOLD_OFFSET_REQUIRED: 'offset',
  OFFSET_REQUIRED: 'offset',
  OFFSET: 'offset',
  OFFSET_MISMATCH: 'offset',
  UNSUPPORTED_OFFSET: 'time',
  TZDB: 'timeZone',
  TZDB_MISMATCH: 'timeZone',
}
function reject(err) {
  expand(true)
  const side = err.side === 'B' ? 'B' : 'A',
    v = values(side)
  const key =
    err.code === 'COORDINATES'
      ? Number.isFinite(v.longitude) && Math.abs(v.longitude) <= 180
        ? 'latitude'
        : 'longitude'
      : fieldOf[err.code]
  const safe = err.name === 'PersonalReportError'
  problem.textContent =
    (safe && err.side ? w.side + ' ' + side + ' · ' : '') + (safe ? err.message : w.fallback)
  problem.hidden = false
  const input = field(side, key)
  if (input) {
    $('#edit' + side).open = true
    input.setAttribute('aria-invalid', 'true')
    input.setAttribute('aria-describedby', 'problem')
    input.focus({ preventScroll: true })
    input.scrollIntoView({ block: 'center' })
  } else {
    problem.tabIndex = -1
    problem.focus()
  }
}
const narrow = matchMedia('(max-width: 939px)')
const reveal = $('#reveal')
function expand(value) {
  const open = !narrow.matches || value
  reveal.setAttribute('aria-expanded', String(open))
  reveal.textContent = open
    ? t('Close settings', '收起详细设置', '收合詳細設定')
    : t('Edit time and location', '调整时间和地点', '調整時間和地點')
  $('#editBlock').hidden = !open
}
reveal.addEventListener('click', () => expand($('#editBlock').hidden))
narrow.addEventListener('change', () => expand(dirty || !choices.value))
function calculate(focus = false) {
  forget()
  alert.hidden = true
  selected()
  try {
    const request = {
      language: lang,
      topic,
      left: values('A'),
      ...(paired.checked ? { right: values('B') } : {}),
    }
    const report = getReport(request)
    result.innerHTML = render(w, report, request, choices.value)
    $('.jump-save').hidden = false
    current = report
    dirty = false
    actions.hidden = false
    result.hidden = false
    if (focus) {
      if (narrow.matches) expand(false)
      $('#question').focus({ preventScroll: true })
      $('#topics').scrollIntoView({ block: 'start' })
    }
  } catch (err) {
    dirty = true
    reject(err)
  }
}
function mirror() {
  $('#editB').hidden = !paired.checked
  for (const el of parts('B')) el.disabled = !paired.checked
}
function applySample(id) {
  const request = presetRequest(id, lang)
  expand(false)
  topic = request.topic
  choices.value = id
  setSide('A', request.left)
  setSide('B', request.right)
  paired.checked = true
  mirror()
  $('#editA').open = true
  $('#editB').open = false
  clip('A')
  clip('B')
  calculate()
}
function fresh() {
  expand(true)
  paired.checked = false
  mirror()
  for (const side of ['A', 'B']) setSide(side, { solar: false, midnight: true })
  $('#editA').open = true
  $('#editB').open = false
  changed()
  alert.textContent = t(
    'Enter a known birth minute, then generate the report.',
    '填入有记录的出生时间，再生成报告。',
    '請填入有紀錄的出生時間，再產生報告。',
  )
  field('A', 'date').focus()
}
function save(format) {
  if (!current) return
  const md = format === 'md'
  const contents = md ? reportMarkdown(current) : JSON.stringify(current, null, 2) + '\n'
  const blob = new Blob([contents], {
    type: md ? 'text/markdown;charset=utf-8' : 'application/json;charset=utf-8',
  })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = 'FatePal-' + lang + '-' + topic + '.' + format
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 1200)
}
form.addEventListener('submit', (ev) => {
  ev.preventDefault()
  calculate(true)
})
choices.addEventListener('change', () => {
  if (choices.value) applySample(choices.value)
})
for (const side of ['A', 'B'])
  for (const el of parts(side)) {
    el.addEventListener('input', changed)
    el.addEventListener('change', changed)
  }
$('#mine').addEventListener('click', fresh)
paired.addEventListener('change', () => {
  if (paired.checked) {
    setSide('B', values('A'))
    $('#editB').open = true
  } else {
    setSide('B', {})
    $('#editB').open = false
  }
  mirror()
  changed()
  if (paired.checked) field('B', 'date').focus()
})
$('#clone').addEventListener('click', () => {
  setSide('B', values('A'))
  changed()
  field('B', 'time').focus()
})
for (const b of all('[data-topic]'))
  b.addEventListener('click', () => {
    topic = b.dataset.topic
    selected()
    calculate()
  })
for (const b of all('[data-save]')) b.addEventListener('click', () => save(b.dataset.save))
$('#copy').addEventListener('click', async () => {
  if (!current) return
  const target = current,
    md = reportMarkdown(current)
  try {
    await navigator.clipboard.writeText(md)
    if (target === current)
      status.textContent = t('Copied as Markdown.', '已复制 Markdown。', '已複製 Markdown。')
  } catch {
    if (target !== current) return
    status.textContent = t(
      'Select the text below and copy it.',
      '请选中下面的文字复制。',
      '請選取下方文字再複製。',
    )
    manual.hidden = false
    manual.value = md
    manual.focus()
    manual.select()
  }
})
// Include the cycle evidence on paper even when its row was collapsed on screen.
let printRows = null
function preparePrint() {
  if (printRows) return
  printRows = all('#result .term-cycle:not([open])')
  for (const el of printRows) el.open = true
}
function restorePrint() {
  for (const el of printRows || []) el.open = false
  printRows = null
}
addEventListener('beforeprint', preparePrint)
addEventListener('afterprint', restorePrint)
addEventListener('pagehide', restorePrint)
$('#print').addEventListener('click', () => {
  if (current) window.print()
})
for (const b of all('[data-preset]'))
  b.addEventListener('click', () => {
    applySample(b.dataset.preset)
    if (current) {
      $('#question').focus({ preventScroll: true })
      $('#topics').scrollIntoView({ block: 'start' })
    }
  })
function start() {
  const example = presets.find((p) => location.hash === '#' + p.anchor) || presets[0]
  form.reset()
  applySample(example.id)
  form.hidden = false
  $('#topics').hidden = false
  for (const b of all('[data-preset]')) b.hidden = false
  $('#static-note').hidden = true
}
// Browsers may restore forms from their back/forward cache. Discard any custom report as we leave.
addEventListener('pagehide', () => {
  forget()
  form.reset()
  choices.value = ''
  for (const side of ['A', 'B']) setSide(side, {})
  $('#clipA').textContent = ''
  $('#clipB').textContent = ''
})
addEventListener('pageshow', (ev) => {
  if (ev.persisted) start()
  // Share only the four published examples. A fragment never carries form settings.
  if (presets.some((p) => location.hash === '#' + p.anchor)) {
    requestAnimationFrame(() => $('#topics').scrollIntoView({ block: 'start' }))
  }
})
start()
