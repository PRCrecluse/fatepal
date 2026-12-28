// Each option carries two 147-character strings. Their positions match the static rule order.
const tools = byId('pair-tools'),
  pair = byId('pair'),
  changed = byId('changed')
const statuses = {
  a: 'match',
  b: 'matched',
  x: 'outside',
  n: 'miss',
  r: 'review',
  u: 'needs-input',
}
const normal = (s) => (s === 'b' ? 'match' : s === 'x' ? 'miss' : statuses[s])
function pairSummary() {
  const id = pair.value
  const data = pair.selectedOptions[0].dataset
  changed.disabled = !id
  if (!id) changed.checked = false
  byId('pair-stats').hidden = !id
  byId('pair-report').hidden = !id
  byId('pair-report').href = tools.dataset.compare + '#' + id
  byId('pair-url').href = '#' + (id || 'FPX-001')
  byId('total').textContent = data.n || ''
  byId('pair-url').textContent = id ? id + ' ↗' : byId('pair-url').dataset.original
  return data
}
byId('pair-url').dataset.original = byId('pair-url').textContent
function updatePair(el, data, index) {
  const d = el.dataset,
    chosen = pair.value
  const block = el.querySelector('.current')
  const badge = el.querySelector('.badge')
  if (!badge.dataset.label) badge.dataset.label = badge.textContent
  if (!chosen) {
    badge.textContent = badge.dataset.label
    block.hidden = true
    block.replaceChildren()
    delete d.change
    return { states: d.outcomes.split(' '), same: false }
  }
  const a = data.a[index],
    b = data.b[index]
  d.change = a !== b ? 'yes' : 'no'
  badge.textContent = tools.dataset[a] + ' → ' + tools.dataset[b]
  if (block.dataset.id !== chosen || block.hidden) {
    block.dataset.id = chosen
    block.replaceChildren()
    const ref = document.createElement('a')
    ref.href = tools.dataset.compare + '#' + chosen
    ref.textContent = chosen + ' · ' + badge.textContent
    block.append(ref)
    for (const [side, code] of [
      ['a', a],
      ['b', b],
    ]) {
      const wrap = document.createElement('div'),
        bin = document.createElement('code'),
        button = document.createElement('button')
      const label = document.createElement('p')
      label.textContent =
        side.toUpperCase() + ' · ' + tools.dataset[code] + ' (' + statuses[code] + ')'
      wrap.className = 'cmd'
      bin.textContent = 'node src/cli.mjs case-rule ' + [chosen, side, d.system, d.rule].join(' ')
      button.type = 'button'
      button.dataset.copy = tools.dataset.copy
      button.textContent = tools.dataset.copy
      button.setAttribute('aria-live', 'polite')
      wrap.append(bin, button)
      block.append(label, wrap)
    }
    const foot = document.createElement('strong')
    foot.textContent = tools.dataset.representative
    block.append(foot)
    block.hidden = false
  }
  return { states: [normal(a), normal(b)], same: a === b }
}
function choosePair(id) {
  if (!/^FPX-\d{3}$/.test(id) || !Array.from(pair.options).some((o) => o.value === id)) return false
  controls.reset()
  pair.value = id
  changed.checked = true
  if (pair.selectedOptions[0].dataset.n === '0') changed.checked = false
  visible()
  byId('finder').scrollIntoView({ block: 'start' })
  pair.focus({ preventScroll: true })
  return true
}
