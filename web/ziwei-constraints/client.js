(() => {
  const languages = Array.from(document.querySelectorAll('[data-language]'))
  function keepAnchor() {
    const id = location.hash.slice(1)
    const hash = /^[a-z][a-z-]*$/.test(id) && document.getElementById(id) ? '#' + id : ''
    for (const link of languages) link.href = link.dataset.language + hash
  }
  keepAnchor()
  addEventListener('hashchange', keepAnchor)
  for (const button of document.querySelectorAll('[data-copy]')) {
    const text = button.parentElement.querySelector('code')
    let timer
    button.hidden = false
    button.addEventListener('click', async () => {
      clearTimeout(timer)
      try {
        await navigator.clipboard.writeText(text.textContent)
        button.textContent = button.dataset.copied
      } catch {
        const selected = getSelection(), range = document.createRange()
        range.selectNodeContents(text)
        selected.removeAllRanges()
        selected.addRange(range)
        button.textContent = button.dataset.manual
      }
      timer = setTimeout(() => { button.textContent = button.dataset.copy }, 2400)
    })
  }
})()
