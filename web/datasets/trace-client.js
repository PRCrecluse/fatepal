// SPDX-License-Identifier: MIT
// Inserted inside the same CSP-pinned closure as client.js and trace-core.mjs.
const panel = one('#trace')
const findTrace = traceIndex(traceData)
const traceFor = (key) => {
  if (example(key)) return null
  return findTrace.get(key === 'trace' ? initialTrace : key)
}
const oneFact = (k) => one('[data-fact="' + k + '"]', panel)
const settings = ['case', 'clues', 'source', 'basis'].map((k) => one('#trace-' + k))
const toTrace = () => 'trace=' + settings.map((el) => el.value).join('-')
function renderTrace(state) {
  const chart = traceData.cases[state.id]
  const selected = [state.id, state.clues, state.source, state.basis]
  settings.forEach((el, i) => (el.value = selected[i]))
  const link = (url, text) => {
    const a = document.createElement('a')
    a.href = url
    a.textContent = text
    return a
  }
  for (const a of all('.trace-picks a', panel)) {
    if (a.hash === '#' + state.hash) a.setAttribute('aria-current', 'true')
    else a.removeAttribute('aria-current')
  }
  const write = (key, value) => (oneFact(key).textContent = value)
  write('chart', state.id + ' ↗')
  oneFact('chart').href = panel.dataset.mcp + state.id
  write('profile', chart.profile)
  write('bazi', chart.bazi_clock.replace('T', ' '))
  write('ziwei', chart.ziwei_clock.replace('T', ' '))
  write('clues', [chart.life, chart.body, state.clues === '3' ? chart.wenchang : ''].filter(Boolean).join(' · '))
  write('pillar', state.pillar)
  write('request', state.request + ' · ' + state.call)
  write('count', state.kept.length)
  write('input', 'input_id · ' + chart.input_id)
  for (const [key, ids] of [['prior', state.prior], ['kept', state.kept]]) {
    const div = oneFact(key)
    div.replaceChildren(...ids.map(id => link(panel.dataset.palaces + id, id)))
    if (!ids.length) div.textContent = div.dataset.empty
  }
  for (const p of all('[data-rule]', panel))
    p.hidden = p.dataset.rule !== (state.basis === 'shared' ? 'apply' : 'leave')
  const fold = chart.repeated
  oneFact('repeat').hidden = !fold
  oneFact('disagreement').hidden = !fold || fold.same_pillars
  write('instant', fold ? fold.zone + ' · ' + fold.utc : '')
  write('original', fold ? chart.pillars : '')
  write('reference', fold ? fold.reference : '')
  const numbers = []
  for (const [key, row] of selectedRows(chart, state)) {
    const dt = document.createElement('dt')
    const dd = document.createElement('dd')
    dt.append(link('#' + key, key))
    dd.textContent = row
    numbers.push(dt, dd)
  }
  one('#trace-rows').replaceChildren(...numbers)
}
function publishTrace(id) {
  recordLink(id)
  for (const link of languageLinks) link.hash = id
}
for (const picker of settings) {
  picker.addEventListener('change', () => {
    const chosen = traceFor(toTrace())
    if (!chosen) return
    renderTrace(chosen)
    publishTrace(chosen.hash)
  })
}
panel.addEventListener('toggle', () => {
  if (!active?.contains(panel)) return
  if (panel.open && !traceFor(address())) publishTrace(toTrace())
  if (!panel.open && traceFor(address())) publishTrace('mcp_checks')
})
renderTrace(traceFor(address()) || findTrace.get(initialTrace))
one('#trace-reader').hidden = false
