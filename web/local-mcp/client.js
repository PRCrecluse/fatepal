;(() => {
  const by = (id) => document.getElementById(id)
  const cards = Array.from(document.querySelectorAll('article[data-id]'))
  const links = Array.from(document.querySelectorAll('[data-choice]'))
  const picker = by('picker')
  const book = by('book')
  const f = (key) => cards.find((q) => q.id === key)
  const hash = () => location.hash.slice(1)
  let current = f(hash()) || cards[0]
  function select(card, move) {
    current = card
    cards.forEach((q) => (q.hidden = q !== current))
    links.forEach((q) => {
      if (q.dataset.choice === current.id) q.setAttribute('aria-current', 'true')
      else q.removeAttribute('aria-current')
    })
    picker.value = current.id
    const n = cards.indexOf(card)
    by('place').textContent = String(n + 1).padStart(2, '0') + ' / ' + cards.length
    by('prev').href = '#' + cards[(n + cards.length - 1) % cards.length].id
    by('next').href = '#' + cards[(n + 1) % cards.length].id
    by('back').href = '#' + card.id
    by('one').textContent = by('one').dataset.command.replace('example.jsonl', card.id + '.jsonl')
    by('ps').textContent = by('ps').dataset.command.replace('example.jsonl', card.id + '.jsonl')
    document.querySelectorAll('a[lang][hreflang]').forEach((l) => {
      l.hash = card.id
    })
    if (move) {
      card.querySelector('h2').focus({ preventScroll: true })
      book.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
  }
  function go(key) {
    const target = f(key)
    if (!target) return
    if (hash() !== key) history.pushState(null, '', '#' + key)
    select(target, true)
  }
  for (const a of document.querySelectorAll('[data-choice], #prev, #next, [data-also], #back')) {
    a.addEventListener('click', (e) => {
      if (e.ctrlKey || e.altKey || e.metaKey || e.shiftKey || e.button !== 0) return
      e.preventDefault()
      go(a.hash.slice(1))
    })
  }
  picker.addEventListener('change', () => go(picker.value))
  window.addEventListener('hashchange', () => {
    const item = f(hash())
    if (item) select(item, true)
    else if (!hash()) select(cards[0], false)
  })
  for (const card of cards) {
    const text = card.querySelector('.wire code').textContent
    const btn = card.querySelector('.copy')
    const pre = card.querySelector('.wire')
    const save = card.querySelector('.save')
    const info = card.querySelector('[role=status]')
    save.href = URL.createObjectURL(
      new Blob([text], { type: 'application/x-ndjson;charset=UTF-8' }),
    )
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(text)
        info.textContent = info.dataset.ok
      } catch {
        pre.closest('details').open = true
        const selected = window.getSelection()
        const range = document.createRange()
        range.selectNodeContents(pre.querySelector('code'))
        selected.removeAllRanges()
        selected.addRange(range)
        info.textContent = info.dataset.fail
        pre.focus({ preventScroll: true })
      }
    })
  }
  select(current, false)
  document.documentElement.classList.add('ready')
  if (f(hash()))
    requestAnimationFrame(() => {
      if (f(hash())) select(f(hash()), true)
    })
})()
