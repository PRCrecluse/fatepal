// SPDX-License-Identifier: MIT
const one = s => document.querySelector(s)
const all = s => Array.from(document.querySelectorAll(s))
const data = JSON.parse(one('#rows').textContent)
const w = JSON.parse(one('#words').textContent)
const keys = Object.keys(data.records)
const pairs = [...new Set(keys.map(k => k.slice(0, -2)))]
let active = start
let copyTimer

function show(key, write) {
  if (!Object.hasOwn(data.records, key)) return
  if (write && location.hash !== '#' + key) {
    try {
      history.pushState(null, '', '#' + key)
    } catch {
      location.hash = key
    }
  }
  if (active !== key) {
    const expanded = all('#diff details[open], #citations details[open]').map(v => v.id)
    one('#map').innerHTML = summary(data, w, key)
    one('#diff').innerHTML = compare(data, w, key)
    one('#citations').innerHTML = sources(data, w, key)
    for (const id of expanded) one('#' + id).open = true
    active = key
  }
  const pair = key.slice(0, -2)
  one('#pick').value = pair
  one('#prev').disabled = pair === pairs[0]
  one('#next').disabled = pair === pairs.at(-1)
  one('#run').textContent = commands(key) + '\n' + commands(key, 'ziwei_borrowing', data.records[key].offsets[8]) +
    '\npython audit_rows.py --archives archives index.json'
  one('#selected').textContent = key + ' · ' + data.records[key].pillars
  one('#selectedLink').href = url(w.code) + '#' + key
  one('#selectedLink').textContent = key + ' ↗'
  one('#copyFallback').hidden = true
  one('#copy').textContent = w.caseLink
  for (const el of all('[data-side]')) el.setAttribute('aria-pressed', String(key.endsWith(el.dataset.side)))
  for (const el of all('[data-preset]')) el.setAttribute('aria-pressed', String(key === el.dataset.preset))
  for (const el of all('[hreflang][data-language]')) el.hash = key
  for (const el of all('[data-file]')) el.hash = key
}

function move(by) {
  const next = pairs[pairs.indexOf(active.slice(0, -2)) + by]
  if (next) show(next + '-' + active.at(-1), true)
}

function gotoPicker() {
  one('#pick').focus({preventScroll: true})
  one('#work').scrollIntoView({block: 'start'})
}

one('#pick').addEventListener('change', e => show(e.target.value + '-' + active.at(-1), true))
one('#prev').addEventListener('click', () => move(-1))
one('#next').addEventListener('click', () => move(1))
one('#copy').addEventListener('click', async () => {
  const key = active
  const text = url(w.code) + '#' + key
  try {
    await navigator.clipboard.writeText(text)
    if (active !== key) return
    one('#copy').textContent = w.labels.copied
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => { one('#copy').textContent = w.caseLink }, 1800)
  } catch {
    if (active !== key) return
    const input = one('#copyFallback')
    input.hidden = false
    input.value = text
    input.focus()
    input.select()
  }
})
one('#save').addEventListener('click', () => {
  const encoded = JSON.stringify(citation(data, active), null, 2) + '\n'
  const link = document.createElement('a')
  link.download = 'FatePal-' + active + '-sources.json'
  const src = URL.createObjectURL(new Blob([encoded], {type: 'application/json'}))
  link.href = src
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(src), 10000)
})
document.addEventListener('click', e => {
  if (e.altKey || e.ctrlKey || e.shiftKey || e.metaKey || e.button !== 0) return
  const node = e.target.closest('[data-side],[data-preset],[data-key],[data-jump],[data-section]')
  if (!node) return
  e.preventDefault()
  const { side, preset, key, jump, section } = node.dataset
  if (side) show(pairOf(active) + side, true)
  if (preset) show(preset, true)
  if (key) {
    show(key, true)
    gotoPicker()
  }
  if (jump) {
    const table = one('#table-' + jump)
    table.open = true
    table.querySelector('summary').focus({preventScroll: true})
    table.scrollIntoView({block: 'start'})
  }
  if (section) {
    const el = document.getElementById(section)
    el.focus({preventScroll: true})
    el.scrollIntoView({block: 'start'})
  }
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && one('#languages').open) {
    one('#languages').open = false
    one('#languages summary').focus()
  }
})
document.addEventListener('click', e => {
  if (!one('#languages').contains(e.target)) one('#languages').open = false
})
window.addEventListener('hashchange', () => {
  if (!location.hash || location.hash.startsWith('#FPX-')) show(chosen(data, location.hash), false)
})
window.addEventListener('pageshow', () => {
  if (location.hash.startsWith('#FPX-')) show(chosen(data, location.hash), false)
})
show(chosen(data, location.hash), false)
all('[data-js]').forEach(el => { el.hidden = false })
document.documentElement.classList.add('ready')
