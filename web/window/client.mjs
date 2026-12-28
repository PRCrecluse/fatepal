import { Converter } from 'opencc-js'
import { words } from './words.mjs'
import { examples } from '../../experiments/window/examples.mjs'
import { option, summary, current, reading, details, links, downloads } from './view.mjs'
import { csv, markdown, display, at, utc, title } from './format.mjs'

const $ = (id) => document.getElementById(id)
const lang = document.documentElement.lang
const z = words(lang)
const traditional = lang === 'zh-TW'
const cc =
  lang === 'en'
    ? null
    : Converter({ from: traditional ? 'cn' : 'tw', to: traditional ? 'tw' : 'cn' })
const convert = (x) =>
  cc ? cc(String(x).replaceAll('丑', '\ue190')).replaceAll('\ue190', '丑') : String(x)
const zones = Intl.supportedValuesOf?.('timeZone') || []
$('zones').innerHTML = [...new Set([...examples.map((x) => x.input.zone), 'UTC', ...zones])]
  .sort()
  .map((x) => option(x, x))
  .join('')

let worker = null,
  result = null,
  info = null,
  index = 0,
  seq = 0,
  timer
const status = (text, kind = '') => {
  $('status').textContent = text
  $('status').className = kind
}
function pending(busy) {
  $('progress').hidden = !busy
  $('stop').hidden = !busy
  $('start').hidden = busy
  $('outcome').setAttribute('aria-busy', String(busy))
}
function discard(message = '', kind = '') {
  clearTimeout(timer)
  worker?.terminate()
  worker = null
  result = null
  info = null
  seq++
  for (const id of ['summary', 'report', 'downloads']) {
    $(id).replaceChildren()
    $(id).hidden = true
  }
  $('outcome').hidden = true
  pending(false)
  status(message, kind)
}
function basis() {
  for (const key of ['zone', 'offset']) {
    const hidden = key !== $('basis').value
    $(key).disabled = hidden
    $(key).parentNode.hidden = hidden
  }
}
function input() {
  const strings = ['date', 'from', 'to', 'gender']
  const fields = Object.fromEntries(strings.map((k) => [k, $(k).value]))
  fields.solar = $('solar').checked
  fields.midnight = $('boundary').value === 'midnight'
  for (const k of ['longitude', 'latitude']) fields[k] = $(k).valueAsNumber
  if ($('basis').value === 'zone') fields.zone = $('zone').value.trim()
  else fields.offset = $('offset').valueAsNumber
  return fields
}
// Only an ID from the public example list may appear in links. Edited inputs never leave this page.
const knownCase = (id) => examples.some((o) => o.id === id)
function linkExample(id, bookmark = false) {
  const sample = knownCase(id) ? id : ''
  for (const a of document.querySelectorAll('#editions a')) a.hash = sample
  if (!bookmark || (!sample && !knownCase(location.hash.slice(1)))) return
  const url = new URL(location.href)
  url.hash = sample
  try {
    history.replaceState(null, '', url.href)
  } catch {
    // A locked-down offline viewer may disallow replacing the URL.
  }
}
function selectExample(id, bookmark = false) {
  const selected = examples.find((o) => o.id === id)
  if (!selected) return
  linkExample(id, bookmark)
  const x = selected.input
  for (const k of ['date', 'from', 'to', 'latitude', 'longitude', 'gender', 'zone'])
    $(k).value = x[k]
  $('example').value = id
  $('basis').value = 'zone'
  $('offset').value = ''
  $('boundary').value = x.midnight ? 'midnight' : 'zi'
  $('solar').checked = x.solar
  basis()
  run()
}
function changeChapter(keep) {
  const system = $('system').value
  const list = result.chapters.filter((c) => c.system === system)
  $('chapter').innerHTML = list.map((c) => option(c.id, title(c, z, convert))).join('')
  if (keep && list.some((c) => c.id === keep)) $('chapter').value = keep
}
function updateDetails() {
  if (!worker || !result?.rows.length) return
  const system = $('system').value,
    chapterId = $('chapter').value,
    ruleId = $('rule').value
  const chapter = result.chapters.find((x) => x.system === system && x.id === chapterId)
  $('chapter-links').innerHTML = links(result, chapter, z)
  info = null
  for (const el of document.querySelectorAll('[data-file]')) el.disabled = true
  const local = ++seq
  clearTimeout(timer)
  for (const id of ['more', 'pages', 'inspection']) {
    $(id).setAttribute('aria-busy', 'true')
    $(id).textContent = z.running + '…'
  }
  timer = setTimeout(() => {
    if (seq === local)
      worker?.postMessage({ type: 'inspect', seq: local, index, system, chapterId, ruleId, lang })
  }, 45)
}
function move(i) {
  if (!result?.rows[i]) return
  index = i
  const row = result.rows[i],
    first = result.rows[0]
  $('current').innerHTML = current(result, i, z)
  $('comparison-times').textContent = at(first) + ' → ' + at(row)
  if ($('slider')) {
    $('slider').value = String(i)
    $('slider').setAttribute('aria-valuetext', at(row) + ' · ' + utc(row))
    $('dock-label').textContent = at(row)
    for (const button of document.querySelectorAll('[data-move]'))
      button.disabled = !result.rows[i + Number(button.dataset.move)]
    const segment = result.segments.findIndex((s) => s.first <= i && i <= s.last)
    $('previous').disabled = segment === 0
    $('following').disabled = segment === result.segments.length - 1
    for (const el of document.querySelectorAll('.band')) {
      el.setAttribute(
        'aria-pressed',
        String(Number(el.dataset.jump) <= i && i <= Number(el.dataset.last)),
      )
    }
  }
  for (const { key } of result.fields) {
    const node = $('value-' + key)
    node.textContent = display(z, key, row[key], convert)
    node.classList.toggle('diff', row[key] !== first[key])
  }
  updateDetails()
}
function output(data) {
  result = data.result
  $('summary').innerHTML = summary(result, z, convert)
  $('outcome').hidden = $('summary').hidden = false
  $('downloads').innerHTML = downloads(z)
  $('downloads').hidden = false
  pending(false)
  if (result.rows.length) {
    $('report').innerHTML = reading(result, z, convert, data.names)
    $('report').hidden = false
    changeChapter()
    const warn = result.rows.findIndex((r) => r.clockSplit.hour || r.clockSplit.day)
    const focus = result.segments.find((x) => x.changes.length)?.first
    move(warn >= 0 ? warn : (focus ?? result.rows.length - 1))
  } else {
    worker?.terminate()
    worker = null
    status(z.empty)
  }
}
function onmessage({ data }) {
  if (data.seq !== undefined && seq !== data.seq) return
  if (data.type === 'error') {
    discard(Object.hasOwn(z, data.code) ? z[data.code] : z.error, 'invalid')
    return
  }
  if (data.type === 'progress') {
    $('meter').max = data.total
    $('meter').value = data.n
    status((data.phase === 'clock' ? z.planning : z.running) + ' · ' + data.n + ' / ' + data.total)
  } else if (data.type === 'done') output(data)
  else if (data.type === 'detail') {
    const { more, reading, judgment } = details(result, data, z, convert)
    $('more').innerHTML = more
    $('pages').innerHTML = reading
    $('inspection').innerHTML = judgment
    for (const id of ['more', 'pages', 'inspection']) $(id).setAttribute('aria-busy', 'false')
    for (const el of document.querySelectorAll('[data-file]')) el.disabled = false
    info = data
    status(z.ready + ' · ' + z.observations + ' ' + result.rows.length)
  }
}
function run() {
  discard()
  if (!$('record').reportValidity()) return
  pending(true)
  $('meter').value = 0
  status(z.planning)
  const blob = new Blob([$('logic').textContent], { type: 'text/javascript' })
  const url = URL.createObjectURL(blob)
  try {
    const active = new Worker(url)
    worker = active
    active.onmessage = (message) => {
      if (worker === active) onmessage(message)
    }
    active.onerror = () => {
      if (worker === active) discard(z.error, 'invalid')
    }
    active.postMessage({ type: 'run', input: input() })
  } catch {
    discard(z.error, 'invalid')
  } finally {
    URL.revokeObjectURL(url)
  }
}
function download(kind) {
  if (!result || (!info && result.rows.length)) return
  let content, type
  if (kind === 'csv') {
    type = 'text/csv'
    content = '\ufeff' + csv(result.rows)
  } else if (kind === 'json') {
    type = 'application/json'
    content = JSON.stringify({ study: result, selection: info, language: lang }, null, 2) + '\n'
  } else if (kind === 'md') {
    type = 'text/markdown'
    content = markdown(result, z, convert, info)
  } else return
  const el = document.createElement('a')
  el.download = 'fatepal-birth-time-' + lang + '.' + kind
  el.href = URL.createObjectURL(new Blob([content], { type: type + ';charset=utf-8' }))
  document.body.append(el)
  el.click()
  el.remove()
  setTimeout(() => URL.revokeObjectURL(el.href), 30000)
}
$('record').addEventListener('submit', (e) => {
  e.preventDefault()
  run()
})
$('record').addEventListener('input', (e) => {
  if (e.target.id === 'example') return
  $('example').value = ''
  linkExample('', true)
  basis()
  discard(z.pending)
})
$('example').onchange = () => {
  const id = $('example').value
  if (!id) {
    linkExample('', true)
    discard(z.pending)
    return
  }
  selectExample(id, true)
}
$('stop').onclick = () => discard(z.stopped)
$('outcome').addEventListener('change', (e) => {
  if (e.target.id === 'system') changeChapter()
  if (['system', 'chapter', 'rule'].includes(e.target.id)) updateDetails()
})
$('outcome').addEventListener('input', (e) => {
  if (e.target.id === 'slider') move(e.target.valueAsNumber)
})
$('outcome').addEventListener('click', (e) => {
  const button = e.target.closest('button')
  if (!button || button.disabled || !result) return
  const a = button.dataset
  if (a.file) download(a.file)
  if (a.jump !== undefined) {
    const src = button.closest('section')?.id
    move(Number(a.jump))
    if (!['timeline', 'readings'].includes(src) && !button.classList.contains('band'))
      $('current').scrollIntoView({ block: 'center' })
  }
  if (a.move) move(index + Number(a.move))
  if (a.interval) {
    const s = result.segments
    const n = s.findIndex((x) => x.first <= index && index <= x.last)
    const to = s[n + Number(a.interval)]
    if (to) move(to.first)
  }
  if (a.chapter !== undefined) {
    const c = result.chapters[Number(a.chapter)]
    $('system').value = c.system
    changeChapter(c.id)
    updateDetails()
    $('chapter').focus()
    $('chapter').scrollIntoView({ block: 'center' })
  }
})
function selectFromHash() {
  const id = location.hash.slice(1)
  if (knownCase(id)) {
    selectExample(id)
    $('record').scrollIntoView({ block: 'start' })
    return true
  }
  return false
}
window.addEventListener('hashchange', selectFromHash)
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[data-case]')
  if (
    !a ||
    e.defaultPrevented ||
    e.button !== 0 ||
    e.ctrlKey ||
    e.metaKey ||
    e.shiftKey ||
    e.altKey
  )
    return
  if (a.hash === location.hash) {
    e.preventDefault()
    selectFromHash()
  }
})
// A matching ID on the static table would make the browser jump past a loaded result.
for (const { id } of examples) {
  const tableLink = $(id)
  tableLink.removeAttribute('id')
  const target = document.createElement('span')
  target.id = id
  target.className = 'example-target'
  target.setAttribute('aria-hidden', 'true')
  $('record').prepend(target)
}
$('interactive').hidden = false
if (!selectFromHash()) selectExample(examples[0].id)
