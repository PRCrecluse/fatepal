import { reportHtml, esc, offset } from './report.mjs'

function parseOffset(value) {
  const s = value.trim().replace('−','-')
  const match = /^([+-]?)(\d{1,2}):([0-5]\d)$/.exec(s)
  if (match) return (match[1] === '-' ? -1 : 1) * (Number(match[2]) + Number(match[3]) / 60)
  return /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(s) ? Number(s) : NaN
}
function pairs(value) {
  const list = value.trim().split(/[\s,，、]+/u)
  if (list.length === 1 && list[0].length === 8) return value.trim().match(/.{2}/gu).join(' ')
  return list.join(' ')
}

export function start(t, presets, workerText) {
  const id = name => document.getElementById(name)
  const form = id('conditions'), result = id('result'), live = id('announcer')
  const controls = form.elements
  const normalize = value => t.format ? value.replace(t.format.decimal, '.') : value
  const defaults = ['pillars','from','to','longitude','offset','timeZone','probe']
  const options = Array.from(document.querySelectorAll('[data-case]'))
  const lookup = id('search'), cancel = id('cancel'), more = id('other-examples')
  let current
  const set = (k,v) => { controls[k].value = v }
  const focus = el => el.focus({preventScroll:true})
  const announce = value => { live.textContent = value }
  const clearError = () => {
    for (const el of form.querySelectorAll('[aria-invalid]')) el.removeAttribute('aria-invalid')
    id('issue').hidden = true
    id('issue').textContent = ''
  }
  function syncZone() {
    const named = controls.mode.value === 'named'
    for (const [key, active] of [['offset', !named],['timeZone', named]]) {
      controls[key].disabled = !active
      controls[key].closest('label').hidden = !active
    }
    id('zoneHint').textContent = named ? t.namedHint : t.fixedHint
  }
  function finish() {
    const job = current
    current = undefined
    if (job) {
      clearTimeout(job.alertTimer)
      job.worker.terminate()
      URL.revokeObjectURL(job.url)
    }
    result.setAttribute('aria-busy','false')
    lookup.hidden = false
    cancel.hidden = true
  }
  function placeholder(title, message, busy = false) {
    result.innerHTML = '<div class="placeholder"><h2>' + esc(title) + '</h2><p>' + esc(message) +
      '</p>' + (busy ? '<progress aria-label="' + esc(title) + '"></progress>' : '') + '</div>'
  }
  function fail(code, key) {
    finish()
    const field = key || ({ PILLARS:'pillars', DATE:'from', PROBE:'probe', RANGE:'to',
      CLOCK:'longitude', OFFSET:'offset', ZONE:'timeZone', ZONE_DATA:'timeZone' })[code]
    const message = t.errors[code] || t.errors.CALCULATION
    const el = id('issue')
    const target = field && controls[field]
    if (target) (target.closest('.zone') || target.closest('label')).after(el)
    el.textContent = message
    el.hidden = false
    placeholder(t.review, message)
    if (field) {
      controls[field].setAttribute('aria-invalid','true')
      focus(target)
      target.scrollIntoView({block:'center'})
    } else el.focus()
  }
  function selectCase(key) {
    for (const button of options)
      button.setAttribute('aria-pressed',String(button.dataset.case === key))
    more.value = Array.from(more.options).some(o => o.value === key) ? key : ''
  }
  function load(key) {
    finish()
    clearError()
    const q = presets[key]
    for (const k of defaults) set(k, q[k] ?? '')
    if (t.format) set('longitude', String(q.longitude).replace('.', t.format.decimal))
    if ('offset' in q) set('offset',offset(Math.round(q.offset * 3600)).replace('−','-'))
    set('mode',q.timeZone ? 'named' : 'fixed')
    set('solar',String(q.solar))
    set('midnight',String(q.midnight))
    syncZone()
    selectCase(key)
  }
  function clear() {
    finish()
    clearError()
    form.reset()
    for (const k of defaults) set(k,'')
    set('mode','fixed')
    selectCase('')
    syncZone()
    placeholder(t.empty,t.inputTip)
    announce(t.empty)
  }
  function startSearch(move = true) {
    finish()
    clearError()
    const value = k => controls[k].value.trim()
    const longitude = normalize(value('longitude'))
    const q = {
      pillars: pairs(value('pillars')), from: value('from'), to: value('to'),
      longitude: Number(longitude.replace('−','-')),
      solar: value('solar') === 'true', midnight: value('midnight') === 'true',
    }
    if (!q.pillars) return fail('PILLARS')
    for (const k of ['from','to','probe']) {
      const el = controls[k]
      if (!el.validity.valid || (k !== 'probe' && !q[k])) return fail(k === 'probe' ? 'PROBE' : 'DATE', k)
    }
    if (value('probe')) q.probe = value('probe')
    if (!longitude || !/^[+\-−]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(longitude)) return fail('CLOCK')
    if (value('mode') === 'named') q.timeZone = value('timeZone')
    else q.offset = parseOffset(normalize(value('offset')))
    if (!value('solar') || !value('midnight')) return fail('CLOCK')
    let url
    try {
      url = URL.createObjectURL(new Blob([workerText],{type:'text/javascript'}))
      const worker = new Worker(url)
      current = {worker,url}
      result.setAttribute('aria-busy','true')
      lookup.hidden = true
      cancel.hidden = false
      placeholder(t.busy, t.wait, true)
      announce(t.busy)
      if (move) {
        focus(cancel)
        // Only reposition for long searches. Short examples go straight to their results.
        current.alertTimer = setTimeout(() => {
          if (current?.worker === worker) cancel.scrollIntoView({block:'nearest'})
        }, 320)
      }
      worker.onmessage = ({data}) => {
        if (current?.worker !== worker) return
        if (!data.report) return fail(data.code)
        const r = data.report
        finish()
        result.innerHTML = reportHtml(r,t)
        announce(t[r.status] + '. ' + t.matchingMinutes + ' ' + r.coverage.matchingMinutes +
          '. ' + t.matchingInstants + ' ' + r.coverage.matchingInstants)
        if (move) {
          focus(result)
          if (matchMedia('(max-width: 869px)').matches || result.getBoundingClientRect().top < 0)
            result.scrollIntoView({block:'start'})
        }
      }
      worker.onmessageerror = () => { if (current?.worker === worker) fail('WORKER') }
      worker.onerror = e => {
        e.preventDefault()
        if (current?.worker === worker) fail('WORKER')
      }
      worker.postMessage(q)
    } catch {
      if (url && !current) URL.revokeObjectURL(url)
      fail('WORKER')
    }
  }
  function altered() {
    const busy = Boolean(current)
    finish()
    clearError()
    syncZone()
    selectCase('')
    placeholder(t.dirty,t.runAgain)
    announce(busy ? t.stopped : '')
  }
  form.addEventListener('submit', e => { e.preventDefault(); startSearch() })
  form.addEventListener('input', altered)
  form.addEventListener('change', e => {
    if (e.target.type === 'radio') syncZone()
    if (e.target.id === 'pillars') set('pillars',pairs(e.target.value))
  })
  for (const button of options) button.addEventListener('click', () => {
    load(button.dataset.case)
    startSearch()
  })
  more.addEventListener('change', () => {
    if (more.value) {
      load(more.value)
      startSearch()
    }
  })
  id('clear').addEventListener('click', () => { clear(); controls.pillars.focus() })
  cancel.addEventListener('click', () => {
    finish()
    placeholder(t.stopped,t.runAgain)
    announce(t.stopped)
    focus(lookup)
  })
  result.addEventListener('click', e => {
    if (!e.target.closest('.revise')) return
    focus(controls.pillars)
    form.scrollIntoView({block:'start'})
  })
  // Clear the form before a page can be restored from the back/forward cache.
  window.addEventListener('pagehide', clear)
  window.addEventListener('pageshow', e => { if (e.persisted) clear() })
  load('civil')
  for (const elem of document.querySelectorAll('[data-js]')) elem.hidden = false
  document.documentElement.classList.add('active')
}
