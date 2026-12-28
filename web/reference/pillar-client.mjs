import { inspect, fourPillars } from '../../experiments/pillars/rules.mjs'
import { parseId, draw, chartHTML, chartMarkdown } from './pillar-view.mjs'
const $ = (id) => document.getElementById(id)
const { t, examples, root, input } = JSON.parse($('source-data').textContent)
const select = $('column')
let row, rows
function show(info) {
  row = info
  const id = row.id
  for (const a of document.querySelectorAll('[data-master]'))
    a.setAttribute('aria-pressed', String(a.dataset.master === row.day))
  select.value = row.pillar
  $('record').textContent = id
  $('reading').innerHTML = draw(t, row, examples[id])
  $('share').href = root + '#' + id
  for (const a of document.querySelectorAll('[data-alt]')) a.href = a.dataset.alt + '#' + id
  for (const e of document.querySelectorAll('[data-role],[data-stage],[data-pair]')) {
    e.classList.toggle(
      'chosen',
      e.dataset.role === row.day + row.pillar[0] ||
        e.dataset.stage === row.day + row.pillar[1] ||
        e.dataset.pair === row.pillar,
    )
  }
  $('use').onclick = () => {
    setChart(examples[id].pillars)
    focusArea('four')
  }
}
function focusArea(name) {
  const el = $(name)
  el.focus({ preventScroll: true })
  el.scrollIntoView({ block: 'start' })
}
function choose(info, move = false) {
  show(info)
  try {
    history.replaceState(null, '', '#' + row.id)
  } catch {}
  if (move) focusArea('calculator')
}
function setChart(value) {
  $('error').textContent = ''
  try {
    rows = fourPillars(value)
    $('pillars').value = rows.map((r) => r.pillar).join(' ')
    $('chart-results').innerHTML = chartHTML(t, rows)
    $('pillars').removeAttribute('aria-invalid')
    $('download').disabled = false
    $('hour-summary').textContent = rows[3].day + ' · ' + rows[3].id
  } catch {
    rows = null
    $('chart-results').replaceChildren()
    $('hour-summary').textContent = ''
    $('pillars').setAttribute('aria-invalid', 'true')
    $('error').textContent = t.error
    $('download').disabled = true
  }
}
$('entry').addEventListener('submit', (e) => {
  e.preventDefault()
  setChart($('pillars').value)
})
$('pillars').addEventListener('input', () => {
  $('download').disabled = true
  $('pillars').removeAttribute('aria-invalid')
  $('error').textContent = ''
  $('hour-summary').textContent = ''
  $('chart-results').replaceChildren()
  rows = null
})
$('reset').onclick = () => {
  setChart(input)
  $('error').textContent = t.resetDone
}
$('download').onclick = () => {
  if (!rows) return
  const blob = new Blob([chartMarkdown(t, rows, root)], { type: 'text/markdown;charset=utf-8' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = 'FatePal-four-pillars-' + t.lang + '.md'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 2000)
}
for (const a of document.querySelectorAll('[data-master]'))
  a.onclick = () => choose(inspect(a.dataset.master, row.pillar))
select.addEventListener('change', () => choose(inspect(row.day, select.value)))
for (const a of document.querySelectorAll('[data-turn]'))
  a.onclick = () => {
    const i = (select.selectedIndex + Number(a.dataset.turn) + select.length) % select.length
    choose(inspect(row.day, select.options[i].value))
  }
document.addEventListener('click', (e) => {
  if (e.button !== 0 || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return
  const trig = e.target.closest('[data-lookup]')
  if (!trig) return
  const picked = parseId(trig.dataset.lookup)
  if (!picked) return
  e.preventDefault()
  choose(picked, true)
})
window.addEventListener('hashchange', () => {
  const info = parseId(location.hash)
  if (info) {
    show(info)
    focusArea('calculator')
  }
})
$('fields').disabled = false
setChart(input)
show(parseId(location.hash) ?? inspect('甲', '己巳'))
document.documentElement.classList.add('js')
