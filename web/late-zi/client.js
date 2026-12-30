// SPDX-License-Identifier: MIT
// Inputs are fixed synthetic rows. Nothing here reads a live clock or sends form data.
const $ = (id) => document.getElementById(id)
const day = (s) => s.slice(0, 10)
const time = (s) => s.slice(11, 19)
const key = (id, i) => '#' + id + '-' + i
const presets = [...document.querySelectorAll('[data-goto]')]
const links = [...document.querySelectorAll('#languages a')]
let active, position, selected
const fallback = $('fallback')
const original = ['FPW-017', 1]

function parse(hash) {
  const m = /^#(FPW-\d{3})-(0|[1-9]\d{0,3})$/.exec(hash)
  const n = m && dataset[m[1]]
  if (!n || Number(m[2]) >= Math.max(1, n.count)) return null
  return [m[1], Number(m[2])]
}

function change(id, index, updateURL = true) {
  active = dataset[id]
  position = index
  selected = lookup(active, index)
  const address = key(id, index)
  const hasRow = !!selected
  $('window').value = id
  $('tip').hidden = !(id === original[0] && index === original[1])
  $('intro').textContent = id === original[0] ? label.start : label.clockTable
  $('position').max = String(Math.max(active.count - 1, 0))
  $('position').value = String(index)
  $('prev').disabled = index === 0
  $('next').disabled = index >= active.count - 1
  $('reading').hidden = $('controls').hidden = $('answer').hidden = !hasRow
  $('void').hidden = hasRow
  $('zone').textContent = id + ' · ' + active.zone
  $('rule').textContent = (active.solar ? label.solar : label.wall) + ' · ' + (active.midnight ? label.midnight : label.late)
  $('info').textContent = [active.date + ' ' + active.from + '–' + active.to, active.longitude + '°',
    label.total + ' ' + active.count, label.hits + ' ' + active.flagged, label.missing + ' ' + active.skipped,
    label.folds + ' ' + active.repeated].join('  ·  ')
  for (const b of presets) b.setAttribute('aria-pressed', String(b.dataset.goto === address))
  for (const a of links) a.hash = address
  $('feedback').textContent = ''
  fallback.hidden = true
  fallback.value = ''
  if (hasRow) {
    const r = selected
    $('civil').textContent = time(r.local) + ':00'
    $('civil-day').textContent = day(r.local)
    $('chart').textContent = time(r.clock)
    $('chart-day').textContent = day(r.clock)
    $('utc').textContent = r.utc.slice(0, -1).replace('T', ' ') + ' UTC · UTC' + r.offset +
      (r.candidates > 1 ? ' · ' + label.repeat + ' ' + r.occurrence + '/' + r.candidates : '')
    $('meta').textContent = label.row + ' ' + index + ' / 0–' + (active.count - 1) + ' · ' + label.sourceRow + ' ' + r.source_index
    $('position').setAttribute('aria-valuetext', label.row + ' ' + index + ', ' + r.local.replace('T', ' ') + ' UTC' + r.offset)
    $('string').textContent = r.pillars
    $('expected').textContent = r.from_day
    $('actual').textContent = r.pillars.split(' ')[3]
    $('verdict').textContent = r.review ? label.warn : label.ok
    $('why').textContent = r.review ? label.explain : label.same
    $('explanation').classList.toggle('hot', !!r.review)
  } else {
    $('meta').textContent = label.emptyChoice
    $('position').removeAttribute('aria-valuetext')
    for (const k of ['civil', 'civil-day', 'chart', 'chart-day', 'utc', 'string', 'expected',
      'actual', 'verdict', 'why']) $(k).textContent = ''
  }
  if (updateURL && location.hash !== address) {
    try { history.replaceState(null, '', address) } catch { location.hash = address }
  }
}

async function copy(value) {
  const before = selected
  try {
    await navigator.clipboard.writeText(value)
    if (before === selected) $('feedback').textContent = label.done
  } catch {
    if (before !== selected) return
    fallback.value = value
    fallback.hidden = false
    fallback.focus()
    fallback.select()
    $('feedback').textContent = label.manual
  }
}

function scrollToClock() {
  $('clocks').focus({ preventScroll: true })
  $('clocks').scrollIntoView({ block: 'start' })
}

$('window').addEventListener('change', (e) => {
  const id = e.target.value
  change(id, id === original[0] ? original[1] : 0)
})
$('position').addEventListener('input', (e) => change(active.id, Number(e.target.value)))
$('prev').addEventListener('click', () => change(active.id, position - 1))
$('next').addEventListener('click', () => change(active.id, position + 1))
$('copy').addEventListener('click', () => { if (selected) copy(selected.pillars) })
$('share').addEventListener('click', () => { if (selected) copy(canonical + key(active.id, position)) })
$('save').addEventListener('click', () => {
  if (!selected) return
  const { ranges, ...source } = active
  const item = { url: canonical + key(active.id, position), window: source, observation: selected }
  const blob = new Blob([JSON.stringify(item, null, 2) + '\n'], { type: 'application/json' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = active.id + '-' + position + '.json'
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 30000)
})
for (const b of presets) b.addEventListener('click', () => change(...parse(b.dataset.goto)))
for (const a of document.querySelectorAll('article a[href^="#FPW-"]')) {
  a.addEventListener('click', (e) => {
    if (e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) return
    const target = parse(a.hash)
    if (!target) return
    e.preventDefault()
    change(...target)
    scrollToClock()
  })
}
window.addEventListener('hashchange', () => {
  const target = parse(location.hash)
  if (target) { change(...target, false); scrollToClock() }
  else if (!location.hash || location.hash.startsWith('#FPW-')) change(...original, false)
})
const initial = parse(location.hash)
change(...(initial || original), false)
document.documentElement.classList.add('ready')
if (initial) scrollToClock()
