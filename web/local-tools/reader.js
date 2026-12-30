// SPDX-License-Identifier: MIT
// All inputs on this page select bundled examples. No calls to a server or a client.
(() => {
  'use strict'
  const one = q => document.querySelector(q)
  const many = q => [...document.querySelectorAll(q)]
  const controls = many('[data-flag]')
  const cards = many('article[id]')
  const output = one('#launch')
  const runs = many('[data-run]')
  const samples = many('[data-sample]')
  const search = one('#search')
  const label = one('#notice')
  const base = document.querySelector('link[rel="canonical"]').href
  const names = new Set(cards.map(c => c.id))

  function showRun(i) {
    runs.forEach((b, index) => b.setAttribute('aria-pressed', index === i ? 'true' : 'false'))
    samples.forEach((row, index) => { row.hidden = index !== i })
  }
  runs.forEach((b, i) => b.addEventListener('click', () => showRun(i)))
  showRun(0)

  function sync() {
    const chosen = controls.filter(c => c.checked)
    one('#enabled').textContent = chosen.reduce((sum, c) => sum + Number(c.dataset.n), 0) + ' / 18'
    output.textContent = ['node', 'fatepal.mjs', ...chosen.map(c => c.value)].join(' ')
  }
  for (const c of controls) c.addEventListener('change', sync)
  for (const b of many('[data-preset]')) b.addEventListener('click', () => {
    for (const c of controls) c.checked = c.disabled || b.dataset.preset === 'all'
    sync()
  })
  sync()
  const normalize = s => s.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g, '').trim()
  const words = cards.map(el => normalize([el.id, el.dataset.terms, el.querySelector('h3').textContent, el.querySelector('.answer').textContent].join(' ')))
  function filter() {
    const keys = normalize(search.value).split(/\s+/)
    const matched = cards.map((c, i) => {
      const visible = keys.every(k => words[i].includes(k))
      c.hidden = !visible
      return visible
    }).filter(Boolean).length
    one('#matches').textContent = matched + ' / 18'
    one('#empty').hidden = matched !== 0
    for (const s of many('.tool-group')) s.hidden = !s.querySelector('article:not([hidden])')
  }
  search.addEventListener('input', filter)
  function reset() {
    search.value = ''
    filter()
  }
  one('#clear').addEventListener('click', () => {
    reset()
    search.focus()
  })
  function reveal(hash) {
    const key = hash.slice(1)
    if (!names.has(key) && !/^group-[0-4]$/.test(key)) return
    const target = document.getElementById(key)
    if (search.value) reset()
    if (names.has(key)) target.querySelector('details').open = true
    requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }))
  }
  for (const a of many('a[href^="#"]')) a.addEventListener('click', e => {
    if (e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) return
    linkToTool(a.hash)
    reveal(a.hash)
  })
  const options = many('a[data-lang]')
  function linkToTool(hash = location.hash) {
    const anchor = names.has(hash.slice(1)) || ['#region','#tools','#start','#server'].includes(hash) ? hash : ''
    for (const a of options) a.hash = anchor
  }
  addEventListener('hashchange', () => {
    linkToTool()
    reveal(location.hash)
  })
  addEventListener('pageshow', () => { sync(); filter() })
  filter()
  linkToTool()
  reveal(location.hash)
  let timer
  function announce(message) {
    clearTimeout(timer)
    label.textContent = message
    timer = setTimeout(() => { label.textContent = '' }, 3000)
  }
  for (const b of many('[data-copy]')) b.addEventListener('click', async () => {
    const source = document.getElementById(b.dataset.copy)
    const link = b.hasAttribute('data-link')
    const value = link ? base + '#' + source.id : source.textContent
    try {
      await navigator.clipboard.writeText(value)
      announce(label.dataset.done)
    } catch {
      const fallback = one('#fallback')
      fallback.hidden = false
      const box = one('#manual')
      box.value = value
      box.focus()
      box.select()
    }
  })
  one('#close').addEventListener('click', () => { one('#fallback').hidden = true })
  const menu = one('.languages')
  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) menu.open = false
  })
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return
    if (!one('#fallback').hidden) one('#fallback').hidden = true
    else if (menu.open) {
      menu.open = false
      menu.querySelector('summary').focus()
    }
  })
  document.documentElement.classList.add('ready')
})()
