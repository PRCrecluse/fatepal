// Progressive enhancement. All rows, stable fragments and links work without JavaScript.
;(() => {
  const $ = (id) => document.getElementById(id)
  const records = Array.from(document.querySelectorAll('.records tbody tr'), (row) => ({
    row,
    value: (row.innerText + ' ' + row.dataset.tags).toLocaleLowerCase(),
  }))
  const { search, category, field } = $('filter').elements
  const filter = () => {
    const q = search.value.trim().toLocaleLowerCase()
    let n = 0
    for (const { row, value } of records) {
      const shown =
        value.includes(q) &&
        (!category.value || row.dataset.category === category.value) &&
        (!field.value || row.dataset.tags.split(' ').includes(field.value))
      row.hidden = !shown
      if (shown) n++
    }
    $('counter').textContent = n + ' / ' + records.length
    $('empty').hidden = n !== 0
    $('scroll').scrollTop = 0
  }
  $('filter').hidden = false
  $('filter').addEventListener('input', filter)
  $('filter').addEventListener('submit', (e) => e.preventDefault())
  $('filter').addEventListener('reset', (event) => {
    event.preventDefault()
    search.value = category.value = field.value = ''
    filter()
  })
  const reveal = () => {
    const row = $(location.hash.slice(1))
    if (!row || row.tagName !== 'TR') return
    if (row.hidden) $('filter').reset()
    requestAnimationFrame(() => row.scrollIntoView({ block: 'center' }))
  }
  window.addEventListener('hashchange', reveal)
  for (const a of document.querySelectorAll('a[href^="#FP"]')) {
    a.addEventListener('click', () => {
      if (a.hash === location.hash) reveal()
    })
  }
  reveal()
})()
