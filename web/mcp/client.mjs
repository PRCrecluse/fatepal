import { indexOf, picks, render } from './view.mjs'
const $ = (s) => document.getElementById(s)
const { z, examples } = JSON.parse($('cases').textContent)
const field = $('window-id'),
  slider = $('minute')
let current
function setClip(updateURL) {
  const entry = examples[field.selectedIndex]
  const index = Number(slider.value)
  const selection = render(z, entry, index)
  const { html, time, local, request } = selection
  current = request
  $('wall').textContent = time
  $('when').textContent = local.slice(0, 10) + ' · ' + entry.zone
  $('start').textContent = entry.from
  $('end').textContent = entry.to
  $('result').innerHTML = html
  $('rpc').textContent = JSON.stringify(request.call, null, 2)
  $('cli').textContent = request.command
  $('stdio').textContent = request.pipe
  $('file').textContent = request.filename
  $('before').disabled = index === 0
  $('after').disabled = index === entry.wallMinutes - 1
  $('notice').textContent = ''
  slider.setAttribute('aria-valuetext', local.replace('T', ' '))
  const hash = '#' + entry.id + '@' + time.replace(':', '')
  for (const link of document.querySelectorAll('#editions a')) link.hash = hash
  if (updateURL) {
    try {
      history.replaceState(null, '', hash)
    } catch {
      /* A local viewer may block history changes. */
    }
  }
}
function choose(n, time, change) {
  const entry = examples[n]
  const index = indexOf(entry, time ?? picks[n])
  if (index < 0) return false
  field.selectedIndex = n
  slider.max = entry.wallMinutes - 1
  slider.value = index
  setClip(change)
  return true
}
function load() {
  const match = /^#(FPW-\d{3})(?:@(\d\d)(\d\d))?$/.exec(location.hash)
  if (!match) return false
  const n = examples.findIndex((x) => x.id === match[1])
  return n >= 0 && choose(n, match[2] ? match[2] + ':' + match[3] : null, false)
}
if (!load()) choose(2, null, false)
window.addEventListener('hashchange', load)
field.addEventListener('change', () => choose(field.selectedIndex, null, true))
slider.addEventListener('input', () => setClip(true))
for (const [id, step] of [
  ['before', -1],
  ['after', 1],
])
  $(id).onclick = () => {
    slider.value = String(Number(slider.value) + step)
    setClip(true)
  }
$('save').onclick = () => {
  const url = URL.createObjectURL(new Blob([current.lines], { type: 'application/x-ndjson' }))
  const a = document.createElement('a')
  a.href = url
  a.download = current.filename
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 30000)
}
$('copy').onclick = async () => {
  const value = $('rpc').textContent
  try {
    await navigator.clipboard.writeText(value)
    if (value === $('rpc').textContent) $('notice').textContent = z.copied
  } catch {
    const range = document.createRange()
    range.selectNodeContents($('rpc'))
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    $('notice').textContent = z.selectCopy
  }
}
for (const a of document.querySelectorAll('[data-window]'))
  a.onclick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    choose(Number(a.dataset.window), null, true)
    field.focus({ preventScroll: true })
    $('try').scrollIntoView({ block: 'start' })
  }
$('try').classList.remove('passive')
