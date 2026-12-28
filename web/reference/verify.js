// Progressive enhancement. The full table and downloads also work without JS.
{
  const el = (id) => document.getElementById(id)
  const form = el('filter')
  const rows = Array.from(document.querySelectorAll('#records tbody tr'))
  const search = el('filterText')
  const group = el('filterGroup')
  function filter() {
    let n = 0
    const query = search.value.trim().toLowerCase()
    for (const row of rows) {
      const keep =
        row.dataset.keys.toLowerCase().includes(query) &&
        (!group.value || row.dataset.groups.split(' ').includes(group.value))
      row.hidden = !keep
      if (keep) n++
    }
    el('total').textContent = n + ' / ' + rows.length
    el('scroll').scrollTop = 0
    el('empty').hidden = n > 0
    el('scroll').hidden = !n
  }
  function locate() {
    const key = location.hash.slice(1)
    if (!/^FPX-\d{3}-[AB]$/.test(key) || !el(key)) return
    form.reset()
    el(key).scrollIntoView({ block: 'center' })
  }
  form.hidden = false
  form.addEventListener('input', filter)
  form.addEventListener('submit', (e) => e.preventDefault())
  form.addEventListener('reset', (event) => {
    event.preventDefault()
    search.value = ''
    group.value = ''
    filter()
  })
  window.addEventListener('hashchange', locate)
  filter()
  locate()
}
