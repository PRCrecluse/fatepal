import { resolveZone, offsetText } from '../../src/index.mjs'
import { words, languages } from './copy.mjs'
import { firstCase, sample, custom, inspect, close, defaultPalace, labels } from './model.mjs'
import { controls, recipe, render, lead } from './view.mjs'

const $ = (id) => document.getElementById(id)
const w = words(languages.indexOf(document.documentElement.lang))
const l = labels(w.i)
// Capture only the static, synthetic page before constructing any input controls.
const pristine = '<!doctype html>\n' + document.documentElement.outerHTML
const dialog = $('entry')
let state = sample(firstCase), side = 'b', target = 'Career'
let candidates = []

function draw(focus = '', changed = false) {
  const ctx = inspect(state, side, target)
  const current = ctx.view.base
  const keep = !changed && $('comparison')?.open
  target = current.name
  $('headline').textContent = lead(ctx.view, w)
  if (changed) {
    $('tools').innerHTML = controls(ctx, w)
    $('clock').innerHTML = recipe(ctx, w)
    $('open').textContent = state.id ? w.enter : w.edit
    if (w.region) {
      const active = state.id === w.region.sample.id
      $('regional').hidden = !state.id
      $('try-region').textContent = active ? w.region.back : w.region.start
      if (active !== ($('regional').dataset.active === 'yes')) $('regional-note').open = active
      $('regional').dataset.active = active ? 'yes' : 'no'
    }
  }
  $('output').innerHTML = render(ctx, w)
  if (keep) $('comparison').open = true
  for (const btn of document.querySelectorAll('[data-palace]')) btn.disabled = false
  $('live').textContent = [l.full(current), current.branch, current.empty ? w.borrow : w.seat,
    l.main(ctx.view[current.empty ? 'opposite' : 'base'], w.none)].join(' · ')
  if (focus) document.querySelector(focus)?.focus({ preventScroll: true })
}

function replace(next, key, palace, focus = '') {
  const previous = state
  state = next
  side = key
  target = palace
  draw(focus, true)
  close(previous)
}

function reset() {
  replace(sample(firstCase), 'b', defaultPalace(firstCase))
  purge()
}

$('tools').addEventListener('change', (event) => {
  if (event.target.id !== 'preset') return
  const id = event.target.value
  const next = sample(id)
  replace(next, next.b ? 'b' : 'a', defaultPalace(id), '#preset')
})
$('tools').addEventListener('click', (event) => {
  if (event.target.id === 'clear') {
    reset()
    $('open').focus()
    return
  }
  const key = event.target.closest('[data-side]')?.dataset.side
  if (!key || key === side) return
  side = key
  draw(`[data-side="${side}"]`, true)
})

if (w.region) $('try-region').addEventListener('click', () => {
  const id = state.id === w.region.sample.id ? firstCase : w.region.sample.id
  replace(sample(id), 'b', defaultPalace(id), '#preset')
  $('lab').scrollIntoView({ block: 'start' })
})

const picker = $('languages')
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && picker.open) {
    picker.open = false
    picker.querySelector('summary').focus()
  }
})
for (const event of ['click', 'focusin']) document.addEventListener(event, (e) => {
  if (picker.open && !picker.contains(e.target)) picker.open = false
})

function filterFields() {
  const text = $('filter').value.toLowerCase().trim()
  let count = 0
  for (const row of $('fields').querySelectorAll('tbody tr')) {
    row.hidden = text.length > 0 && !row.textContent.toLowerCase().includes(text)
    if (!row.hidden) count++
  }
  $('matches').textContent = count ? String(count) : w.noMatch
}

$('output').addEventListener('input', (event) => {
  if (event.target.id === 'filter') filterFields()
})
$('output').addEventListener('click', (event) => {
  const button = event.target.closest('button')
  if (!button) return
  if (button.hasAttribute('data-palace')) {
    target = Number(button.dataset.palace)
    draw(`[data-palace="${target}"]`)
  } else if (button.hasAttribute('data-path') || button.id === 'reset-search') {
    $('fields').open = true
    $('filter').value = button.dataset.path || ''
    filterFields()
    $('filter').focus({ preventScroll: true })
    $('fields').scrollIntoView({ block: 'start' })
  }
})

// The square has a two-by-two opening in the middle. Skip it when moving by arrow key.
const grid = [3, 4, 5, 6, 2, null, null, 7, 1, null, null, 8, 0, 11, 10, 9]
$('output').addEventListener('keydown', (event) => {
  if (!event.target.hasAttribute('data-palace')) return
  const step = { ArrowRight: 1, ArrowLeft: -1, ArrowUp: -4, ArrowDown: 4 }[event.key]
  if (!step) return
  event.preventDefault()
  let n = grid.indexOf(Number(event.target.dataset.palace))
  do {
    if (Math.abs(step) === 1) n = 4 * Math.floor(n / 4) + (n + step + 4) % 4
    else n = (n + step + 16) % 16
  } while (grid[n] === null)
  document.querySelector(`[data-palace="${grid[n]}"]`).focus()
})

const opt = (key, text) => `<option value="${key}">${text}</option>`
const input = (id, label, attrs = '') => `<label>${label}<input id="${id}" autocomplete="off" required ${attrs}></label>`
const choice = (id, label, contents) => `<label>${label}<select id="${id}" autocomplete="off">${contents}</select></label>`
dialog.innerHTML = `<form id="chart-form" method="dialog" autocomplete="off" novalidate>
  <div class="item-head"><h2 id="form-title">${w.data}</h2><button type="button" id="dismiss" aria-label="${w.cancel}">×</button></div>
  <p>${w.inputHelp}</p>
  <div class="input-row">${input('date', w.date, 'type="date" min="1901-01-01" max="2098-12-31"')}
    ${input('time', w.time, 'type="time" step="60"')}</div>
  <div class="input-row">
    ${choice('method', w.timeReference, opt('offset', w.offset) + opt('zone', w.zone))}
    <div id="offset-row">${input('offset', w.offset, 'placeholder="+08:00" maxlength="20" spellcheck="false"')}</div>
    <div id="zone-row" hidden>${input('zone', w.zone, `placeholder="${w.region?.sample.zone || 'Asia/Shanghai'}" maxlength="96" spellcheck="false" autocapitalize="off"`)}</div>
  </div>
  <p id="method-help"></p>
  <div class="input-row">${input('longitude', w.longitude, 'maxlength="20" spellcheck="false"')}
    ${input('latitude', w.latitude, 'maxlength="20" spellcheck="false"')}</div>
  <p>${w.coordHelp}</p>
  <div class="input-row conventions">
    ${choice('gender', w.gender, opt('', w.choose) + opt('female', w.female) + opt('male', w.male))}
    ${choice('solar', w.clock, opt('true', w.solar) + opt('false', w.civil))}
    ${choice('midnight', w.day, opt('true', '00:00') + opt('false', '23:00'))}
  </div>
  <div id="error" role="alert" hidden></div>
  <fieldset id="fold" hidden><legend tabindex="-1">${w.fold}</legend><div id="choices"></div></fieldset>
  <p class="privacy">${w.private}</p>
  <div class="actions"><button type="button" class="text-link" id="use-example">${w.try}</button>
    <button type="button" id="cancel">${w.cancel}</button>
    <button id="submit" class="action" type="submit">${w.apply}</button></div>
</form>`

function method() {
  const named = $('method').value === 'zone'
  $('offset-row').hidden = named
  $('zone-row').hidden = !named
  $('method-help').textContent = named ? w.zoneHelp : w.offsetHelp
}
function clearAudit() {
  candidates = []
  $('fold').hidden = true
  $('choices').replaceChildren()
  $('error').textContent = ''
  $('error').hidden = true
  $('submit').hidden = false
  for (const n of dialog.querySelectorAll('[aria-invalid]')) {
    n.removeAttribute('aria-invalid')
    n.removeAttribute('aria-describedby')
  }
}
function purge() {
  $('chart-form').reset()
  for (const n of dialog.querySelectorAll('input')) n.value = ''
  clearAudit()
  method()
}
function fill() {
  clearAudit()
  const active = state[side].input
  for (const key of Object.keys(active)) $(key).value = key === 'offset' ? offsetText(active[key]) : active[key]
  $('zone').value = state.zone
  $('method').value = state.zone ? 'zone' : 'offset'
  method()
}
$('open').addEventListener('click', () => {
  purge()
  if (!state.id) fill()
  $('use-example').hidden = !state.id
  dialog.showModal()
  $('date').focus()
  dialog.scrollTop = 0
})
for (const id of ['cancel', 'dismiss']) $(id).addEventListener('click', () => dialog.close())
$('use-example').addEventListener('click', fill)
dialog.addEventListener('close', purge)
dialog.addEventListener('input', clearAudit)
dialog.addEventListener('change', () => { clearAudit(); method() })

function problem(id, message) {
  $('error').textContent = message
  $('error').hidden = false
  if (id) {
    $(id).setAttribute('aria-invalid', 'true')
    $(id).setAttribute('aria-describedby', 'error')
    $(id).focus({ preventScroll: true })
  }
  $('error').scrollIntoView({ block: 'nearest' })
}

const decimal = (text) => /^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(text) ? Number(text) : NaN
const clean = (id) => $(id).value.trim().replace(/^−/, '-')
function asOffset(text) {
  const h = /^([+-]?)(\d{1,2}):([0-5]\d)$/.exec(text)
  const value = h ? (h[1] === '-' ? -1 : 1) * (Number(h[2]) + Number(h[3]) / 60) : decimal(text)
  if (!Number.isFinite(value) || value < -12 || value > 14 ||
      Math.abs(value * 60 - Math.round(value * 60)) > 1e-8) return null
  return Math.round(value * 60) / 60
}

function calculate(choice) {
  const date = $('date').value, time = $('time').value, gender = $('gender').value
  if (!/^\d{4}-\d\d-\d\d$/.test(date) || date < '1901-01-01' || date > '2098-12-31')
    return problem('date', w.badDate)
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return problem('time', w.badTime)
  const longitude = decimal(clean('longitude')), latitude = decimal(clean('latitude'))
  if (!Number.isFinite(longitude) || Math.abs(longitude) > 180) return problem('longitude', w.badCoords)
  if (!Number.isFinite(latitude) || Math.abs(latitude) >= 90) return problem('latitude', w.badCoords)
  if (!['female', 'male'].includes(gender)) return problem('gender', w.badGender)
  const named = $('method').value === 'zone'
  const zone = named ? $('zone').value.trim() : ''
  let offset = asOffset(clean('offset'))
  if (named) {
    let local
    try { local = resolveZone({ date, time }, zone) }
    catch { return problem('zone', w.badZone) }
    if (local.status === 'gap') return problem('zone', w.gap)
    if (local.status === 'fold' && choice === undefined) {
      candidates = local.candidates
      $('choices').replaceChildren(...candidates.map((candidate, i) => {
        const n = document.createElement('button')
        n.type = 'button'
        const clock = document.createElement('time')
        clock.dateTime = candidate.utc
        clock.textContent = candidate.utc
        n.append('UTC' + candidate.offset + ' · ', clock)
        n.disabled = candidate.chartOffset === null
        n.dataset.choice = String(i)
        return n
      }))
      $('fold').hidden = false
      $('submit').hidden = true
      $('fold').scrollIntoView({ block: 'nearest' })
      $('fold').querySelector('legend').focus({ preventScroll: true })
      if (candidates.every((item) => item.chartOffset === null)) problem('zone', w.unsupported)
      return
    }
    const selected = local.status === 'unique' ? local.candidates[0] : local.candidates[choice]
    if (!selected || (choice !== undefined && selected.utc !== candidates[choice]?.utc))
      return problem('zone', w.badZone)
    offset = selected.chartOffset
  }
  if (offset === null) return problem(named ? 'zone' : 'offset', named ? w.unsupported : w.badOffset)
  const x = { date, time, gender, longitude, latitude, offset,
    solar: $('solar').value === 'true', midnight: $('midnight').value === 'true' }
  let next
  try { next = custom(x, zone) }
  catch { return problem('', w.invalid) }
  replace(next, 'a', state.id ? 'Life' : target)
  dialog.close()
  $('lab').focus({ preventScroll: true })
  $('lab').scrollIntoView({ block: 'start' })
}
$('chart-form').addEventListener('submit', (event) => {
  event.preventDefault()
  clearAudit()
  calculate()
})
$('choices').addEventListener('click', (event) => {
  const key = event.target.closest('[data-choice]')?.dataset.choice
  if (key !== undefined) calculate(Number(key))
})

$('save').addEventListener('click', () => {
  const link = document.createElement('a')
  const url = URL.createObjectURL(new Blob([pristine], { type: 'text/html;charset=utf-8' }))
  link.href = url
  link.download = 'FatePal-palaces-' + languages[w.i] + '.html'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 5000)
})
window.addEventListener('pagehide', () => {
  if (dialog.open) dialog.close()
  if (!state.id) reset()
  else purge()
  $('filter').value = ''
  filterFields()
})
for (const btn of document.querySelectorAll('[data-palace]')) btn.disabled = false
document.documentElement.classList.add('ready')
