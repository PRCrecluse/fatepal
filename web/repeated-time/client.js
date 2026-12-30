// SPDX-License-Identifier: MIT
// The renderer and its bundled records are sufficient even when opened as a file.
const $ = id => document.getElementById(id)
const { db, t } = JSON.parse($('study').textContent)
const hashDefault = db.presets[0]
const start = () => locate(db,hashDefault,t.initial)
let state = start()
let canonical = ''
let timeout
let pending, previous = -Infinity
// WebKit limits history changes. Coalesce rapid drags without delaying the
// chart, the copy button, the download or links to the full reports.
function updateAddress(hash) {
  clearTimeout(pending)
  if (hash === location.hash) return
  const commit = () => {
    if (canonical !== t.page + hash) return
    previous = performance.now()
    try { history.replaceState(null, '', hash) }
    catch { /* The copy button works even when a file viewer forbids history. */ }
  }
  const remaining = 400 - (performance.now() - previous)
  if (remaining <= 0) commit()
  else pending = setTimeout(commit, remaining + 2)
}
const write = (id,text) => { $(id).textContent = text }

function draw(update = true) {
  const v = study(db,state)
  const {e,slot,profile,language} = state
  const {event,charts,flags,count,focus,time} = v
  const ed = editionLinks(t,state,v)
  const ix = Math.floor(e/4)
  const bands = strip(db,event,profile)
  const title = caption(t,state,v)
  const local = v.fragment(t.initial)
  canonical = t.page + local
  if (update) updateAddress(local)
  clearTimeout(timeout)
  $('manual-link').hidden = true
  write('copy',t.action[0])
  $('city').value = String(ix)
  $('year').value = event.date.slice(0,4)
  if ($('minute').dataset.interval !== event.first) {
    $('minute').replaceChildren(...event.rows.map(([value],i)=>new Option(value,String(i))))
    $('minute').dataset.interval = event.first
  }
  $('minute').value = String(slot)
  $('move-back').disabled = slot === 0
  $('move-forward').disabled = slot === event.rows.length - 1
  $('slider').max = event.minutes - 1
  $('slider').value = slot
  $('slider').setAttribute('aria-valuetext',time)
  for (let i=0; i<2; i++) {
    $('clock-'+i).setAttribute('aria-pressed',String(i === profile))
    $('language-'+i).setAttribute('aria-pressed',String(i === language))
  }
  for (const a of document.querySelectorAll('[data-edition]')) {
    const base = a.getAttribute('href').split('#')[0]
    a.setAttribute('href',base + v.fragment(Number(a.dataset.edition)))
  }
  for (const a of document.querySelectorAll('[data-preset]')) {
    if (a.dataset.preset === v.raw) a.setAttribute('aria-current','true')
    else a.removeAttribute('aria-current')
  }
  write('raw',event.id + ' · ' + event.zone)
  write('title',title)
  write('inputs',[event.id,event.date,time,event.zone,event.latitude + '°, ' + event.longitude + '°',t.practical[event.gender === 'female'?3:4]].join(' · '))
  $('original').href = t.pairs + '#' + event.id
  write('original',t.action[5] + ' · ' + event.sample + ' ↗')
  $('kit-reference').href = t.devkit + '#' + event.id + '-A'
  write('kit-reference','DevKit · ' + event.id + '-A ↗')
  $('chart-times').innerHTML = times(t,v)
  $('field-rows').innerHTML = fieldRows(t,v)
  $('bands').innerHTML = rowsOfStrip(t,v,bands,slot)
  $('warning').hidden = !charts[0].ref
  write('first',event.first)
  write('last',event.last)
  write('selected-minute',time)
  count.forEach((n,i)=>write('score-'+i,n))
  for (const b of document.querySelectorAll('[data-chapter]')) {
    const i = Number(b.dataset.chapter)
    const flag = flags[i]
    const marker = b.querySelector('.dot')
    marker.textContent = symbols[flag]
    b.dataset.kind = flag
    b.setAttribute('aria-pressed',String(i === focus))
    b.querySelector('.sr').textContent = ' · ' + stateLabel(t,flag)
  }
  write('active-name',ed.section + ' · ' + ed.name)
  write('active-status',ed.label)
  $('selected').href = ed.chapter
  $('all-reports').href = ed.reports
  for (const link of [$('selected'),$('all-reports')]) {
    link.setAttribute('hreflang',ed.report.code)
    link.querySelector('span').textContent = ed.report.title + ' ↗'
  }
  write('brief-time',time + ' · ' + charts.map(c => c.utc.slice(11,16)).join(' / ') + ' UTC')
  const notice = bands.map((bits,i)=>t.matrix[i+1]+' · '+(bits[slot]?'✓':'×')).join(' / ')
  write('summary',[title,notice,ed.section,ed.name,ed.label].join(' · '))
}

function visit(hash,user = false) {
  const result = locate(db,hash,user ? state.language : t.initial)
  if (!result && !hash.startsWith('#repeat=')) return
  $('invalid').hidden = Boolean(result)
  state = result || start()
  draw(user)
  if (user) {
    $('controls').focus({preventScroll:true})
    $('controls').scrollIntoView({block:'start'})
  }
}

function change(patch) {
  $('invalid').hidden = true
  state = {...state,...patch}
  draw()
}

$('city').onchange = () => {
  const e = 4*Number($('city').value) + state.e % 4
  const evt = db.events[e]
  change({e, slot:evt.rows.findIndex(([time])=>time === evt.sample)})
}
$('year').onchange = () => change({e:4*Math.floor(state.e/4) + $('year').selectedIndex})
$('minute').onchange = () => change({slot:Number($('minute').value)})
$('slider').oninput = () => change({slot:Number($('slider').value)})
$('move-back').onclick = () => change({slot:Math.max(0,state.slot - 1)})
$('move-forward').onclick = () => change({slot:Math.min(db.events[state.e].minutes - 1,state.slot + 1)})
for (const key of ['clock','language']) {
  for (const i of [0,1]) $(key+'-'+i).onclick = () => change({[key === 'clock' ? 'profile' : key]:i})
}
for (const button of document.querySelectorAll('[data-chapter]')) {
  button.onclick = () => change({chapter:Number(button.dataset.chapter)})
}
document.addEventListener('click',e=>{
  const a = e.target.closest('a[data-preset]')
  if (!a || e.metaKey || e.shiftKey || e.ctrlKey || e.altKey || e.button !== 0) return
  e.preventDefault()
  visit(a.dataset.preset,true)
})
$('copy').onclick = async () => {
  const link = canonical
  try {
    await navigator.clipboard.writeText(link)
    if (canonical !== link) return
    write('copy',t.action[1])
    timeout = setTimeout(()=>write('copy',t.action[0]),2600)
  } catch {
    if (canonical !== link) return
    $('manual-link').hidden = false
    $('manual-link').value = link
    $('manual-link').select()
    $('manual-link').focus()
  }
}
$('download').onclick = () => {
  const data = record(db,state,canonical)
  const blob = new Blob([JSON.stringify(data,null,2)+'\n'],{type:'application/json'})
  const anchor = document.createElement('a')
  anchor.download = 'FatePal-' + data.id + '-' + fullTime(data.time) + '-' + data.profile + '.json'
  anchor.href = URL.createObjectURL(blob)
  anchor.click()
  setTimeout(()=>URL.revokeObjectURL(anchor.href),30000)
}
window.addEventListener('hashchange',()=>{
  clearTimeout(pending)
  if (location.hash.startsWith('#repeat=')) visit(location.hash)
})
visit(location.hash || hashDefault)
if (!canonical) draw(false)
document.documentElement.classList.add('active')
