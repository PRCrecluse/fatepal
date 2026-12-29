// SPDX-License-Identifier: MIT
// Published IDs only. The current panel lives in the fragment so a copied link can reproduce it.
import {words, init, tabs, parseRoute, route, indexOfId, selectRow, stateForLine} from './common.mjs'
import {restore, key, pad, marks, names, line, widths} from './restore.mjs'
import {summary, pane, controls, paired, raw} from './panels.mjs'

const get=id=>document.getElementById(id)
const all=selector=>document.querySelectorAll(selector)
const data=JSON.parse(get('timing-index').textContent)
const w=words(document.documentElement.lang), {t}=w
const canonical=document.querySelector('link[rel=canonical]').href
const info=data.rows.map(([flat],i)=>({...key(i),...Object.fromEntries(data.fields.map((k,j)=>[k,flat[j]]))}))
const groups={
  all:info.map((_,i)=>i), mismatch:data.disagreements, missing:data.unavailable,
  rounding:data.rounding.map(r=>r[0]),
  childhood:info.flatMap((_,i)=>data.rows[i][5][1][2]==='childhood'?[i]:[]),
  ...Object.fromEntries(Object.keys(w.topic).map(topic=>[topic,info.flatMap((e,i)=>e.topic===topic?[i]:[])])),
}
let chosen=groups.all
let state=parseRoute(location.hash)??init(), group, other, loaded=-1, token=0
const say=(message,flash=true)=>{get('notice').classList.toggle('flash',flash); get('notice').textContent=message}
const description=()=>key(state.i).endpoint_id+' · '+w.tabNames[tabs.indexOf(state.tab)]
const selectRecord=()=>{
  get('filter').value=Object.keys(groups).find(k=>groups[k]===chosen)??'all'
  get('records').innerHTML=chosen.map(i=>`<option value="${i}">${info[i].endpoint_id} · ${info[i].birth_date} ${info[i].birth_time}</option>`).join('')
  get('count').textContent=chosen.length
}
function refreshRows() {
  const more=get('answer').querySelector('details')?.open
  const previous=get('raw').querySelector('details')?.open
  const compare=get('counterpart').querySelector('details')?.open
  get('answer').innerHTML=pane(w,group,state)
  if (more && get('answer').querySelector('details')) get('answer').querySelector('details').open=true
  get('counterpart').innerHTML=paired(w,group,other,state)
  if (compare) get('counterpart').querySelector('details').open=true
  get('raw').innerHTML=raw(w,data,group,state)
  if (previous) get('raw').querySelector('details').open=true
}
function syncControl() {
  if (state.tab==='seconds') {
    get('second').value=state.second
    get('value').value=pad(state.second)
    get('second').setAttribute('aria-valuetext',group[1][state.second].local.slice(11))
    for (const b of all('[data-step]')) b.disabled=state.second+Number(b.dataset.step)<0||state.second+Number(b.dataset.step)>59
  }
  if (state.tab==='ziwei') {
    for (const b of all('[data-layer]')) b.setAttribute('aria-pressed',String(+b.dataset.layer===state.layer))
    for (const b of all('[data-mark]')) {
      const j=+b.dataset.mark
      b.setAttribute('aria-pressed',String(j===state.mark))
      b.innerHTML=`<span>${w.level(marks[j])}</span> ${w.star(group[2][state.layer*4+j].star)}`
    }
  }
  if (state.tab==='transit') {
    get('transit').value=state.transit
    get('natal').value=state.natal
  }
}
function updateLinks(write) {
  const link=route(state)
  for (const a of all('[data-lang]')) a.href=a.dataset.lang+link
  for (const a of all('[data-preset]')) a.setAttribute('aria-current',a.hash===link?'true':'false')
  if (write && link!==location.hash) {
    try { history.replaceState(null,'',link) } catch { location.hash=link }
  }
}
function show(next,{write=true,announce=true}={}) {
  const changed=next.i!==loaded, rebuild=loaded===-1||state.tab!==next.tab
  state=next
  token++
  get('copy-fallback').hidden=true
  get('bad-id').hidden=true
  get('lookup').removeAttribute('aria-invalid')
  if (changed) {
    loaded=state.i
    group=restore(data,loaded)
    other=restore(data,loaded^1)
    if (!chosen.includes(loaded)) { chosen=groups.all; selectRecord() }
    const settings=get('identity').querySelector('details')?.open
    get('identity').innerHTML=summary(w,group[0][0])
    if (settings) get('identity').querySelector('details').open=true
    for (const button of all('[data-side]')) button.setAttribute('aria-pressed',String(+button.dataset.side===loaded%2))
  }
  get('lookup').value=info[loaded].endpoint_id
  get('records').value=String(loaded)
  if (rebuild) {
    for (const button of all('[data-tab]')) {
      const active=button.dataset.tab===state.tab
      button.setAttribute('aria-selected',String(active))
      button.tabIndex=active?0:-1
    }
    get('result').setAttribute('aria-labelledby','tab-'+state.tab)
    get('chooser').innerHTML=controls(w,group,state)
    get('answer').innerHTML=''
    get('raw').innerHTML=''
  }
  syncControl()
  refreshRows()
  updateLinks(write)
  const {table,sub}=selectRow(group,state)
  const n=line(state.i,table,sub)
  get('file').value=table
  get('source-line').value=n
  indicateLimit()
  if (announce) say(description()+' · '+w.line(n),false)
}
function focusResults() {
  const panel=get('card')
  if (panel.getBoundingClientRect().top<0 || window.innerWidth<850) panel.scrollIntoView({block:'start'})
  document.querySelector('[aria-selected="true"][data-tab]').focus({preventScroll:true})
}
function inspect(i) {
  if (get('filter').value==='rounding' && data.rounding.some(a=>a[0]===i)) {
    const r=restore(data,i)[3][data.rounding.find(a=>a[0]===i)[1]]
    show({...state,i,tab:'transit',transit:r.transit,natal:r.natal})
  } else show({...state,i})
}
function indicateLimit() {
  get('bad-line').hidden=true
  get('source-line').removeAttribute('aria-invalid')
  get('limit').textContent=String(widths[Number(get('file').value)]*data.rows.length)
}
get('file').addEventListener('change',()=>{
  indicateLimit()
  get('source-line').value=''
})
get('locate').addEventListener('submit',event=>{
  event.preventDefault()
  const input=get('source-line'), text=input.value.trim()
  const state=/^[0-9]{1,5}$/.test(text)?stateForLine(data,Number(get('file').value),Number(text)):null
  if (!state) {
    input.setAttribute('aria-invalid','true')
    get('bad-line').hidden=false
    input.focus()
    input.select()
    return
  }
  show(state)
  get('raw').querySelector('details').open=true
  focusResults()
})
get('search').addEventListener('submit',event=>{
  event.preventDefault()
  const i=indexOfId(get('lookup').value)
  if (i<0) {
    get('bad-id').hidden=false
    get('lookup').setAttribute('aria-invalid','true')
    get('lookup').focus()
    get('lookup').select()
    return
  }
  chosen=groups.all
  selectRecord()
  show({...state,i})
  focusResults()
})
get('filter').addEventListener('change',()=>{
  const value=get('filter').value
  chosen=groups[value]
  selectRecord()
  if (value==='rounding') inspect(chosen[0])
  else {
    const tab=['mismatch','missing'].includes(value)?'cycle':value==='childhood'?'ziwei':value==='solar'?'seconds':state.tab
    show({...state,i:chosen[0],tab,layer:value==='childhood'?1:state.layer})
  }
})
get('records').addEventListener('change',e=>inspect(Number(e.target.value)))
get('chooser').addEventListener('input',e=>{
  if (e.target.id!=='second') return
  show({...state,second:Number(e.target.value)})
})
get('chooser').addEventListener('change',e=>{
  if (['transit','natal'].includes(e.target.id)) show({...state,[e.target.id]:e.target.value})
})
get('tabs').addEventListener('keydown',e=>{
  if (!e.target.dataset.tab) return
  const i=tabs.indexOf(e.target.dataset.tab)
  const next={ArrowRight:(i+1)%4, ArrowLeft:(i+3)%4, Home:0, End:3}[e.key]
  if (next===undefined) return
  e.preventDefault()
  show({...state,tab:tabs[next]})
  get('tab-'+state.tab).focus()
})
function saveRow() {
  const {table,sub,record}=selectRow(group,state)
  const file=key(state.i).endpoint_id+'-'+names[table]+'-L'+line(state.i,table,sub)+'.jsonl'
  const href=URL.createObjectURL(new Blob([JSON.stringify(record)+'\n'],{type:'application/x-ndjson;charset=utf-8'}))
  const a=document.createElement('a')
  a.href=href
  a.download=file
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(()=>URL.revokeObjectURL(href),2000)
  say(file)
}
async function copyLink() {
  const link=canonical+route(state), current=++token
  try {
    await navigator.clipboard.writeText(link)
    if (current===token) say(t('Link copied','已复制链接','已複製連結'))
  } catch {
    if (current!==token) return
    const box=get('copy-fallback')
    box.value=link
    box.hidden=false
    box.focus()
    box.select()
    say(t('Select and copy this link','请复制下方链接','請複製下方連結'))
  }
}
document.addEventListener('click',e=>{
  const item=e.target.closest('button,a[data-preset]')
  if (!item || item.disabled) return
  const d=item.dataset
  if ('preset' in d) {
    if (e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||e.button!==0) return
    const next=parseRoute(item.hash)
    if (!next) return
    e.preventDefault()
    chosen=groups.all
    selectRecord()
    show(next)
    focusResults()
  } else if ('nav' in d) {
    const j=(chosen.indexOf(state.i)+Number(d.nav)+chosen.length)%chosen.length
    inspect(chosen[j])
  } else if ('side' in d) {
    const i=(state.i&~1)+Number(d.side)
    inspect(i)
  } else if ('tab' in d) show({...state,tab:d.tab})
  else if ('step' in d) {
    const second=state.second+Number(d.step)
    if (second>=0&&second<=59) show({...state,second})
    if (item.disabled) get('second').focus({preventScroll:true})
  } else if ('jump' in d) {
    show({...state,second:Number(d.jump)})
    document.querySelector('[data-jump="'+d.jump+'"]')?.focus({preventScroll:true})
  } else if ('layer' in d) show({...state,layer:+d.layer})
  else if ('mark' in d) show({...state,mark:+d.mark})
  else if ('short' in d) {
    const list=group[3]
    const selected=d.short==='nearest'?list[0]:d.short==='edge'?
      list.reduce((p,r)=>Math.abs(r.margin_deg)<Math.abs(p.margin_deg)?r:p):list.find(r=>r.phase===d.short)
    if (selected) show({...state,transit:selected.transit,natal:selected.natal})
    else say(t('No matching pair','没有符合的组合','沒有符合的組合'))
  } else if ('save' in d) saveRow()
  else if ('copy' in d) copyLink()
})
window.addEventListener('hashchange',()=>{
  const next=parseRoute(location.hash)
  if (next) show(next,{write:false})
  else if (!location.hash) show(init(),{write:false})
})
selectRecord()
show(state,{write:false,announce:false})
document.querySelector('.card > .static-other')?.remove()
document.documentElement.classList.add('interactive')

