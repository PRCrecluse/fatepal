import { pairFromRepeat } from '../repeated-time/link.mjs'
import { readingScript } from '../reading-script.mjs'
import { readingComparison } from '../../src/reading-comparison.mjs'
import { resolveZone } from '../../src/index.mjs'
import { cases } from '../../src/cases.mjs'
import seed from '../../examples/reading-comparison.json'
import { rulePanel } from './rule-panel.mjs'
import { labels, locales } from './words.mjs'
import { editor, menu, renderChapter, sides } from './render.mjs'

const byId = (id) => document.getElementById(id)
const locale = document.documentElement.lang
const t = labels(locale)
const lang = locale === 'en' ? 'en' : 'zh'
const convert = readingScript(locale)
const inputKeys = ['date', 'time', 'gender', 'offset', 'latitude', 'longitude', 'solar', 'midnight']
const numeric = ['offset', 'latitude', 'longitude']
const flags = ['solar', 'midnight']
const raw = (s) =>
  Object.fromEntries([...inputKeys, 'zone'].map((k) => [k, byId(s + '-' + k).value]))
const assign = (s, data) => {
  for (const k of [...inputKeys, 'zone']) byId(s + '-' + k).value = data[k] ?? ''
  byId(s + '-candidates').replaceChildren()
}

let result, inputs, current, source, closePanel
function clearResult(message) {
  closePanel?.()
  closePanel = undefined
  result = null
  inputs = null
  current = null
  byId('computed').replaceChildren()
  byId('feedback').textContent = message
  byId('feedback').className = message ? 'hint' : ''
}
function fail(msg) {
  clearResult(msg)
  byId('feedback').className = 'warning'
}
function dirty() {
  source = null
  clearResult(t.pending)
}
function check(s, requireOffset) {
  const { date, time, zone, offset } = raw(s)
  const box = byId(s + '-candidates')
  box.replaceChildren()
  if (!zone.trim() && requireOffset) return true
  let status, candidates
  try {
    if (!zone.trim() || !date || !time) throw Error()
    const data = resolveZone({ date, time }, zone.trim())
    status = data.status
    candidates = data.candidates
  } catch {
    box.textContent = t.badZone
    return false
  }
  const note = document.createElement('p')
  note.textContent = status === 'fold' ? t.fold : status === 'gap' ? t.gap : t.unique
  box.append(note)
  for (const choice of candidates) {
    const button = document.createElement('button')
    button.type = 'button'
    button.textContent = choice.offset + ' · ' + choice.utc.replace('T', ' ')
    button.disabled = choice.chartOffset === null
    button.setAttribute(
      'aria-pressed',
      String(offset !== '' && Number(offset) === choice.chartOffset),
    )
    button.onclick = () => {
      const control = byId(s + '-offset')
      control.value = String(choice.chartOffset)
      dirty()
      check(s, false)
      control.focus()
    }
    box.append(button)
  }
  return (
    offset !== '' &&
    candidates.some((item) => item.chartOffset !== null && item.chartOffset === Number(offset))
  )
}
function read(s) {
  const v = raw(s)
  for (const k of inputKeys) {
    const node = byId(s + '-' + k)
    if (!node.checkValidity() || v[k] === '') throw Error(k)
  }
  return Object.fromEntries(
    inputKeys.map((k) => [
      k,
      numeric.includes(k) ? Number(v[k]) : flags.includes(k) ? v[k] === 'true' : v[k],
    ]),
  )
}
function choose(index, focus = false) {
  current = index
  const item = result.chapters[current]
  byId('pick').value = String(index)
  byId('chapter').innerHTML = renderChapter(result, item, lang, t, convert)
  byId('chapter')
    .querySelectorAll('a[href^="#"]')
    .forEach((a) =>
      a.addEventListener('click', (e) => {
        e.preventDefault()
        const dest = byId(a.hash.slice(1))
        if (!dest) return
        if (dest.tagName === 'DETAILS') dest.open = true
        const parent = dest.closest('details')
        if (parent) parent.open = true
        dest.tabIndex = -1
        dest.focus({ preventScroll: true })
        dest.scrollIntoView({ block: 'center' })
      }),
    )
  if (focus) byId('topic').focus({ preventScroll: true })
}
function filter(initial) {
  const kind = byId('filter').value
  const list = result.chapters
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => kind === 'all' || item[lang].kind === kind)
  const picker = byId('pick')
  picker.replaceChildren()
  for (const { item, index } of list) {
    const row = document.createElement('option')
    row.value = String(index)
    row.textContent = t[item.system] + ' ' + item.number + ' · ' + convert(item[lang].left.title)
    picker.append(row)
  }
  byId('prev').disabled = byId('next').disabled = list.length < 2
  choose(list.some((x) => x.index === initial) ? initial : list[0].index)
}
function move(delta) {
  const picker = byId('pick')
  const next = (picker.selectedIndex + delta + picker.length) % picker.length
  choose(Number(picker.options[next].value))
}
function save() {
  const payload = { inputs, report: result }
  const a = document.createElement('a')
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(payload, null, 2) + '\n'], { type: 'application/json' }),
  )
  a.download = 'FatePal-reading-comparison.json'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 15000)
}
function compare(focus = false, chapter = null) {
  clearResult('')
  let a, b
  try {
    a = read('left')
    b = read('right')
  } catch {
    fail(t.error)
    return
  }
  const ok = sides.map((s) => check(s, true))
  if (ok.includes(false)) {
    fail(t.chooseOffset)
    return
  }
  try {
    const value = readingComparison(a, b)
    inputs = { a, b }
    result = value
    byId('computed').innerHTML = menu(
      value,
      t,
      lang,
      source === 'sample' ? t.sample : source || t.custom,
    )
    closePanel = rulePanel(byId('computed'), inputs, locale)
    const first =
      source === 'sample'
        ? value.chapters.findIndex((c) => c.system === 'bazi' && c.id === 'love')
        : value.chapters.findIndex((c) => c[lang].kind !== 'unchanged')
    filter(Number.isInteger(chapter) ? chapter : first)
    byId('filter').onchange = () => filter(current)
    byId('pick').onchange = (e) => choose(Number(e.currentTarget.value))
    byId('prev').onclick = () => move(-1)
    byId('next').onclick = () => move(1)
    byId('json').onclick = save
    byId('print').onclick = () => window.print()
    if (focus) {
      byId('results').focus({ preventScroll: true })
      byId('results').scrollIntoView({ block: 'start' })
    }
  } catch {
    fail(t.error)
  }
}
let repeated
function reset(sample) {
  const pair = cases.find((c) => c.id === sample)
  const special = sample === 'repeat' && repeated
  const data = special || pair || seed
  byId('sample').value = special ? 'repeat' : pair?.id || 'sample'
  source = special ? byId('sample').selectedOptions[0].textContent : pair?.id || 'sample'
  assign('left', { ...data.a, zone: data.zone })
  assign('right', { ...data.b, zone: data.zone })
  compare(false, special ? special.chapter : null)
}
function boot() {
  if (!locales.includes(locale)) return
  byId('app').innerHTML = editor(t, cases)
  for (const s of sides) {
    for (const k of [...inputKeys, 'zone']) {
      byId(s + '-' + k).oninput = () => {
        dirty()
        if (['zone', 'date', 'time', 'offset'].includes(k))
          byId(s + '-candidates').replaceChildren()
      }
    }
    byId(s + '-check').onclick = () => check(s, false)
  }
  byId('compare').onclick = () => compare(true)
  byId('fresh').onclick = () => reset(byId('sample').value)
  byId('clone').onclick = () => {
    dirty()
    assign('right', raw('left'))
  }
  byId('swap').onclick = () => {
    const left = raw('left')
    dirty()
    assign('left', raw('right'))
    assign('right', left)
  }
  byId('clear').onclick = () => {
    source = null
    for (const s of sides) assign(s, { gender: 'female', solar: false, midnight: true })
    clearResult(t.cleared)
    byId('left-date').focus()
    byId('editor').scrollIntoView({ block: 'start' })
  }
  openLink()
  window.addEventListener('hashchange', () => {
    if (/^#(?:repeat=|FPX-)/.test(location.hash)) openLink()
  })
  if (location.protocol === 'file:') byId('offline').hidden = true
}
function openLink() {
  // No user data, query parameters, third-party requests or browser storage.
  byId('sample').querySelector('[value="repeat"]')?.remove()
  repeated = null
  const targets = document.querySelectorAll('header .nav a[hreflang], #repeat-guide')
  for (const link of targets) link.hash = ''
  const id = /^#(FPX-\d{3})$/.exec(location.hash)?.[1]
  if (location.hash.startsWith('#repeat=')) {
    repeated = pairFromRepeat(location.hash)
    if (repeated) {
      const clock = {
        en: ['Civil clock', 'Apparent solar time'],
        'zh-CN': ['钟表时间', '真太阳时'],
        'zh-TW': ['鐘錶時間', '真太陽時'],
      }[locale][Number(repeated.a.solar)]
      const label = [repeated.id, repeated.a.date, repeated.time, clock].join(' · ')
      byId('sample').add(new Option(label, 'repeat'))
      for (const link of targets) {
        link.hash = location.hash
      }
      reset('repeat')
      const target = Number.isInteger(repeated.chapter) ? byId('topic') : byId('results')
      if (result && target) {
        requestAnimationFrame(() => {
          target.focus({ preventScroll: true })
          target.scrollIntoView({ block: 'start' })
        })
      }
    } else {
      fail({
        en:'This link does not select a verified repeated minute. Choose a sample or enter two times.',
        'zh-CN':'这个链接没有对应的回拨分钟。请选一组样例，或在下方输入两个时间。',
        'zh-TW':'連結未指定有效的回撥時間。請選擇一組範例，或在下方輸入兩個時間。',
      }[locale])
    }
  } else reset(id)
}
boot()
