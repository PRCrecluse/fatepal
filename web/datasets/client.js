// SPDX-License-Identifier: MIT
;(() => {
  const one = (selector, root = document) => root.querySelector(selector)
  const all = (selector, root = document) => Array.from(root.querySelectorAll(selector))
  const search = one('#search'),
    clear = one('#clear'),
    menu = one('#languages')
  const articles = all('#result article'),
    filters = all('[data-filter]'),
    questions = all('.questions a')
  const list = one('.questions'),
    empty = one('#empty'),
    live = one('#feedback')
  const pages = one('.pages'),
    back = one('#back'),
    next = one('#next')
  const canonical = one('link[rel=canonical]').href
  const letters = (text) =>
    text
      .normalize('NFKD')
      .toLowerCase()
      .replace(/[\u0300-\u036f]/g, '')
  const compactPillars = (text) => text.replace(/([\u3400-\u9fff])[ ,，、]+(?=[\u3400-\u9fff])/g, '$1')
  const getPage = (key) => articles.find((a) => a.id === key || a.dataset.group === key)
  const address = () => location.hash.slice(1)
  const matches = new Map(
    articles.map((a) => [
      a,
      letters(
        [
          a.id,
          a.dataset.group,
          ...all(
            '.overline,h2,.answer,.unit,.matrix,.pitfall,.dataset,.file,.fields,.facts,.overlap',
            a,
          ).map((node) => node.innerText || node.textContent),
          ...all('code', one('.fields', a)).map((c) => c.textContent),
        ].join(' '),
      ),
    ]),
  )
  for (const [page, text] of matches) {
    const compact = compactPillars(text)
    if (compact !== text) matches.set(page, text + ' ' + compact)
  }
  let active = getPage(address()) || articles[0],
    topic = 'all',
    shown = articles.slice(),
    timer
  const languageLinks = all('a[data-lang]')
  const focusResult = () => {
    if (!active || empty.hidden === false) return
    one('h2', active).focus({ preventScroll: true })
    active.scrollIntoView({ block: 'start' })
  }
  const scrollChoice = (a) => {
    const start = a.getBoundingClientRect().top - list.getBoundingClientRect().top
    if (start < 0 || start + a.offsetHeight > list.clientHeight)
      list.scrollTop += start - (list.clientHeight - a.offsetHeight) / 2
  }
  function select(target, write = false, focus = false) {
    active = target
    empty.hidden = Boolean(active)
    articles.forEach((a) => {
      a.hidden = a !== active
    })
    for (const a of questions) {
      const page = getPage(a.dataset.go)
      a.hidden = !shown.includes(page)
      if (page === active) {
        a.setAttribute('aria-current', 'location')
      } else a.removeAttribute('aria-current')
    }
    const pos = shown.indexOf(active)
    pages.hidden = !active
    // The pager changes the list height. Scroll only after filtering every link.
    const choice = one('a[aria-current]', list)
    if (choice) scrollChoice(choice)
    back.disabled = pos <= 0
    next.disabled = pos < 0 || pos === shown.length - 1
    one('#where').textContent = pos + 1 + ' / ' + shown.length
    languageLinks.forEach((a) => {
      a.hash = active ? active.id : ''
    })
    if (write) {
      const hash = active ? '#' + active.id : ''
      if (location.hash !== hash) {
        try {
          history.replaceState(null, '', location.pathname + location.search + hash)
        } catch {
          /* Read-only local file */
        }
      }
    }
    if (focus) focusResult()
  }
  function filter(write = true, preferred = null) {
    const terms = compactPillars(letters(search.value.trim())).split(/\s+/).filter(Boolean)
    shown = articles.filter(
      (a) =>
        (topic === 'all' || topic === a.dataset.topic) &&
        terms.every((word) => matches.get(a).includes(word)),
    )
    one('#shown').textContent = String(shown.length)
    filters.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === topic)))
    clear.disabled = topic === 'all' && !search.value
    select(preferred || (shown.includes(active) ? active : shown[0]), write)
  }
  function reset(page = articles[0], write = true) {
    search.value = ''
    topic = 'all'
    filter(write, page)
  }
  function goTo(page) {
    if (!shown.includes(page)) reset(page, false)
    select(page, true, true)
  }
  for (const b of filters)
    b.addEventListener('click', () => {
      topic = b.dataset.filter
      filter()
    })
  clear.addEventListener('click', () => {
    reset()
    search.focus()
  })
  search.addEventListener('input', () => filter())
  search.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.isComposing && shown.length) {
      e.preventDefault()
      focusResult()
    }
  })
  const step = (delta) => {
    const page = shown[shown.indexOf(active) + delta]
    if (page) select(page, true, matchMedia('(max-width: 820px)').matches)
  }
  back.addEventListener('click', () => step(-1))
  next.addEventListener('click', () => step(1))
  for (const a of all('a[data-go]'))
    a.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
        return
      const page = getPage(a.dataset.go)
      if (!page) return
      e.preventDefault()
      goTo(page)
    })
  for (const a of all('[data-list]'))
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      search.focus({ preventScroll: true })
      one('#browse').scrollIntoView({ block: 'start' })
    })
  function manualCopy(button, value) {
    const field = document.createElement('textarea')
    field.className = 'manual'
    field.readOnly = true
    field.setAttribute('aria-label', button.getAttribute('aria-label') || button.textContent)
    field.value = value
    button.closest('article').querySelector('.manual')?.remove()
    button.parentNode.after(field)
    field.focus()
    field.select()
    field.addEventListener('blur', () => field.remove(), { once: true })
  }
  async function copy(button) {
    const page = button.closest('article')
    const value =
      button.dataset.copy === 'url' ? canonical + '#' + page.id : one('pre code', page).textContent
    try {
      await navigator.clipboard.writeText(value)
      clearTimeout(timer)
      live.textContent = live.dataset.ok
      timer = setTimeout(() => {
        live.textContent = ''
      }, 2300)
    } catch {
      manualCopy(button, value)
    }
  }
  for (const button of all('[data-copy]')) {
    button.hidden = false
    button.addEventListener('click', () => copy(button))
  }
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target)) menu.open = false
  })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.open) {
      menu.open = false
      one('summary', menu).focus()
    }
  })
  window.addEventListener('hashchange', () => {
    const page = getPage(address())
    if (page) {
      reset(page, false)
      focusResult()
    } else if (!address()) reset(articles[0], false)
  })
  const compare = one('.overlap')
  if (compare) {
    const buttons = all('[data-clock]', compare)
    const setClock = (clock) => {
      for (const button of buttons)
        button.setAttribute('aria-pressed', String(button.dataset.clock === clock))
      for (const key of ['area', 'view', 'total'])
        for (const node of all('[data-' + key + ']', compare))
          node.toggleAttribute('hidden', node.dataset[key] !== clock)
    }
    for (const button of buttons)
      button.addEventListener('click', () => setClock(button.dataset.clock))
    one('.clock-picks', compare).hidden = false
  }
  one('.filters').hidden = false
  document.documentElement.classList.add('interactive')
  reset(active, false)
  const keepChoiceVisible = () => {
    const choice = one('a[aria-current]', list)
    if (choice) scrollChoice(choice)
  }
  document.fonts?.ready.then(keepChoiceVisible)
  window.addEventListener('resize', keepChoiceVisible)
  if (getPage(address())) requestAnimationFrame(() => active.scrollIntoView({ block: 'start' }))
})()
