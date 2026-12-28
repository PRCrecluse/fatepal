// Progressive enhancement. No birth data is sent to a server or read from the address bar.
const settings = document.getElementById('choices')
const rows = Array.from(document.querySelectorAll('#panels > div'))
const buttons = Array.from(settings.querySelectorAll('input'))
function show(index) {
  if (!Number.isInteger(index) || index < 0 || index >= rows.length) index = 0
  buttons[index].checked = true
  rows.forEach((box, i) => {
    box.hidden = i !== index
  })
}
function fromUrl() {
  const id = /^#step-([1-4])$/.exec(location.hash)
  show(id ? Number(id[1]) - 1 : 0)
}
settings.addEventListener('change', (event) => {
  const selected = buttons.indexOf(event.target)
  if (selected === -1) return
  show(selected)
  if (location.protocol === 'https:' || location.protocol === 'http:') {
    history.replaceState(null, '', '#step-' + (selected + 1))
  }
})
addEventListener('hashchange', fromUrl)
fromUrl()
settings.hidden = false
const words = document.querySelector('.body').dataset
for (const block of document.querySelectorAll('article pre')) {
  const code = block.querySelector('code')
  const toolbar = document.createElement('div')
  toolbar.className = 'codebar'
  const tag = document.createElement('span')
  tag.textContent = code.className.replace('language-', '') || 'CLI'
  const copy = document.createElement('button')
  copy.type = 'button'
  copy.textContent = words.copy
  copy.setAttribute('aria-live', 'polite')
  let timer
  copy.addEventListener('click', async () => {
    clearTimeout(timer)
    try {
      await navigator.clipboard.writeText(code.textContent)
      copy.textContent = words.done
    } catch {
      const selection = window.getSelection()
      const range = document.createRange()
      range.selectNodeContents(code)
      selection.removeAllRanges()
      selection.addRange(range)
      copy.textContent = words.failed
    }
    timer = setTimeout(() => {
      copy.textContent = words.copy
    }, 3500)
  })
  toolbar.append(tag, copy)
  block.before(toolbar)
}

// Keep the public JSON link usable without JavaScript. Saved HTML files can
// also export the complete calculation records with no network connection.
const ledger = document.querySelector('.ledger a')
ledger.addEventListener('click', (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  const records = JSON.parse(document.getElementById('records').textContent)
  const blob = new Blob([JSON.stringify(records, null, 2) + '\n'], { type: 'application/json' })
  const local = document.createElement('a')
  local.href = URL.createObjectURL(blob)
  local.download = ledger.download
  event.preventDefault()
  local.click()
  setTimeout(() => URL.revokeObjectURL(local.href), 15000)
})
