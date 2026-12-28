// Static rule details remain readable without scripting.
const byId = (id) => document.getElementById(id)
const controls = byId('filters'),
  q = byId('search'),
  system = byId('system'),
  group = byId('coverage'),
  state = byId('state')
const canon = (x) => x.toLocaleLowerCase('en-US').normalize('NFKC').replace(/\s+/gu, ' ').trim()
const rules = Array.from(document.querySelectorAll('details.rule'), (el) => ({
  el,
  content: canon(el.dataset.terms + ' ' + el.id + ' ' + el.querySelector('summary').textContent),
}))
// PAIR_CONTROLS
const visible = () => {
  const data = pairSummary()
  const tokens = canon(q.value).split(' ')
  let n = 0
  for (const [i, { el, content }] of rules.entries()) {
    const { same, states } = updatePair(el, data, i)
    const d = el.dataset
    el.hidden = !!(
      (system.value && d.system !== system.value) ||
      (group.value && d.coverage !== group.value) ||
      (changed.checked && same) ||
      (state.value && !states.includes(state.value)) ||
      !tokens.every((s) => content.includes(s))
    )
    if (!el.hidden) n++
  }
  byId('count').textContent = n
  byId('empty').hidden = n !== 0
}
const langs = Array.from(document.querySelectorAll('a[data-locale]'))
function focusRule() {
  const id = location.hash.slice(1)
  if (choosePair(id)) {
    for (const link of langs) link.hash = id
    return
  }
  const rule = byId(id)
  const valid = rule?.matches('details.rule')
  for (const link of langs) link.hash = valid ? id : ''
  if (valid) {
    if (rule.hidden) {
      controls.reset()
      visible()
    }
    rule.open = true
    rule.scrollIntoView({ block: 'start' })
    rule.querySelector('summary').focus({ preventScroll: true })
  }
}
controls.addEventListener('submit', (e) => e.preventDefault())
controls.addEventListener('input', visible)
controls.addEventListener('change', visible)
controls.addEventListener('reset', (event) => {
  event.preventDefault()
  for (const control of [q, system, group, state, pair]) control.value = ''
  visible()
  q.focus()
})
document.getElementById('cards').addEventListener('click', async (event) => {
  const button = event.target.closest('button[data-copy]')
  if (!button) return
  const code = button.previousElementSibling
  const label = button.dataset.copy
  try {
    await navigator.clipboard.writeText(code.textContent)
    button.textContent = controls.dataset.copied
  } catch {
    const range = document.createRange()
    range.selectNodeContents(code)
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    button.textContent = controls.dataset.manual
  }
  setTimeout(() => {
    button.textContent = label
  }, 2300)
})
for (const link of document.querySelectorAll('a[href^="#"]')) {
  link.addEventListener('click', () => {
    if (location.hash === link.hash) focusRule()
  })
}
document.documentElement.classList.add('interactive')
controls.hidden = false
window.addEventListener('hashchange', focusRule)
visible()
focusRule()
