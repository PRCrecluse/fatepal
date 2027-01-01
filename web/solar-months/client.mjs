// SPDX-License-Identifier: MIT
// Events operate only on in-memory values. No query parsing, storage or uploads.
import { checkSolarMinute } from '../../src/solar-months.mjs'
import { solarCalendarFile } from '../../src/solar-calendar-file.mjs'
import { reviewId, monthlyMarkdown, contexts } from '../../src/solar-report-format.mjs'
import { firstView, publicCase, calculate, recordExample, timeExample, errorText } from './model.mjs'
import { reportView, chosenMonth, minuteView, question, monthComparison, markSummary, markBox } from './view.mjs'

const by=id=>document.getElementById(id)
const value=id=>by(id).value.trim()
const set=(id,v)=>{by(id).value=v}
const from=(e,k)=>e.target.closest(k)
const list=(sel,fn)=>document.querySelectorAll(sel).forEach(fn)
const scroll=node=>{node.focus({preventScroll:true});node.scrollIntoView({block:'start'})}
const lang=document.documentElement.lang
const t=JSON.parse(by('messages').textContent)
let state=firstView()
let valid=true, validMinute=true
const initialDays=['UTC','Asia/Shanghai','Asia/Hong_Kong','Asia/Taipei','Asia/Tokyo','Asia/Seoul',
 'Asia/Ho_Chi_Minh','Asia/Jakarta','Asia/Dhaka','Asia/Singapore','Europe/Paris','Europe/London',
 'Europe/Berlin','Europe/Madrid','Europe/Rome','America/Los_Angeles','America/New_York','America/Sao_Paulo',
 'America/Santiago','Pacific/Apia','Australia/Sydney','Australia/Lord_Howe']
const dateLabels=new Set(initialDays)
try {for(const zone of Intl.supportedValuesOf('timeZone'))dateLabels.add(zone)} catch {/* Fallback list above. */}
for (const z of dateLabels) {
  const opt=document.createElement('option')
  opt.value=z
  by('zones').append(opt)
}
function status(id,text,level='note',move=false) {
  const el=by(id)
  el.hidden=!text
  el.dataset.level=level
  el.textContent=text
  if(move)scroll(el)
}
function toggle(id,key) {
  list('#'+id+' [data-example]',el=>el.setAttribute('aria-pressed',String(el.dataset.example===key)))
}
function showMode(){
  for(const id of ['civil','given']) {
    const off=value('mode')!==id
    by(id).hidden=off
    list('#'+id+' input,#'+id+' select',el=>{el.disabled=off})
  }
}
function recordInput(){
  const year=Number(value('year')),timeZone=value('display-zone'),mode=value('mode')
  if(mode==='calendar')return {year,timeZone}
  const time=value('wall')
  const birth=mode==='given'?{dayPillar:value('pillar')}:
   {date:value('birthday'),timeZone:value('birth-zone'),...(time?{time}:{}),boundary:value('boundary')}
  return {year,timeZone,birth}
}
function invalidate(){
  showMode()
  valid=false
  state.preset=null
  toggle('settings',null)
  by('result').hidden=true
  status('report-alert',t.form.changed)
}
function minuteInput(){
  return {date:value('check-date'),time:value('check-wall'),timeZone:value('check-zone')}
}
function invalidateMinute(){
  validMinute=false
  state.clock=null
  toggle('check',null)
  by('minute-result').hidden=true
  status('minute-alert',t.form.changed)
}
const paired=(n,fallback)=>n<=2?n+10:n>=11?n-10:(n===fallback?1:fallback)
function showReport(n=state.month,move=true,feedback=''){
  showMode()
  try {
    const report=calculate(recordInput())
    const old=state.report
    const same=old&&old.calendar.timeZone===report.calendar.timeZone&&old.calendar.year===report.calendar.year
      &&JSON.stringify(old.birth)===JSON.stringify(report.birth)
    const next={...state,report,month:n,other:paired(n,state.other),marks:same?state.marks:{}}
    const html=reportView(t,lang,next)
    by('result').innerHTML=html
    by('result').hidden=false
    state=next
    valid=true
    toggle('settings',state.preset)
    status('report-alert',feedback)
    if(move)scroll(by('result-title'))
  }catch(e) {
    valid=false
    by('result').hidden=true
    status('report-alert',errorText(t,e),'error',move)
  }
}
function showMinute(move=true) {
  try {
    const next={...state,minute:checkSolarMinute(minuteInput())}
    by('minute-result').innerHTML=minuteView(t,next)
    by('minute-result').hidden=false
    state=next
    validMinute=true
    toggle('check',state.clock)
    status('minute-alert','')
    if(move)scroll(by('minute-title'))
  }catch(e) {
    validMinute=false
    by('minute-result').hidden=true
    status('minute-alert',errorText(t,e),'error',move)
  }
}
function checkAt(input,id=null,move=true){
  set('check-date',input.date)
  set('check-wall',input.time)
  set('check-zone',input.timeZone)
  state.clock=id
  toggle('check',id)
  showMinute(move)
}
function example({key,kind},move=true){
  if(kind==='minute')return checkAt(timeExample(key),key,move)
  const {year,timeZone,birth}=recordExample(key)
  set('year',year)
  set('display-zone',timeZone)
  set('mode','civil')
  set('birthday',birth.date)
  set('wall',birth.time||'')
  set('birth-zone',birth.timeZone)
  set('boundary',birth.boundary)
  set('pillar','丁巳')
  state.preset=key
  state.topic='work'
  state.marks={}
  toggle('settings',key)
  showReport(7,move)
}
function clearBirth(){
  set('mode','calendar')
  for (const id of ['birthday','wall','birth-zone'])set(id,'')
  set('boundary','both')
  set('pillar','甲子')
  state.report=null
  state.preset=null
  state.marks={}
  state.topic='work'
  by('result').replaceChildren()
  toggle('settings',null)
  showReport(state.month,false,t.detail.removed)
}
function viewMonth(n,jump=false){
  if(!valid||n<1||n>12||!Number.isInteger(n))return
  state.other=paired(n,state.other)
  state.month=n
  list('[data-month]',b=>b.setAttribute('aria-pressed',String(+b.dataset.month===n)))
  by('selected').innerHTML=chosenMonth(t,lang,state)
  const first=by('selected')
  // Keyboard users can keep focus on the month selector.
  if(jump)scroll(by('selected-month'))
  else if(first.getBoundingClientRect().top>window.innerHeight-150)first.scrollIntoView({block:'start'})
  by('narrate').textContent=by('selected-month').textContent
}
function refreshMarks(){
  list('.reading-card',card=>{
    card.querySelector('.mark-record').remove()
    card.querySelector('.mark').outerHTML=markBox(t,state,card.dataset.day)
  })
  by('selected').querySelector('.mark-summary').outerHTML=markSummary(t,state)
}
function changeTopic(k) {
  if(!valid||!contexts.includes(k))return
  state.topic=k
  list('[data-topic]',b=>b.setAttribute('aria-pressed',String(b.dataset.topic===k)))
  list('.reading-card',(card,i)=>{
    card.querySelector('.question').outerHTML=question(t,state.report.readings[i].months[state.month-1],k)
  })
  refreshMarks()
  by('comparison').innerHTML=monthComparison(t,state)
}
function mark(button){
  const who=button.closest('.mark').dataset.for
  const key=reviewId(state.month,who,state.topic)
  const what=button.dataset.mark
  if(what==='reset')delete state.marks[key]
  else if(['yes','no','open'].includes(what))state.marks[key]=what
  refreshMarks()
  const card=document.querySelector('[data-for="'+who+'"]')
  const focus=card.querySelector('[data-mark="'+(what==='reset'?'yes':what)+'"]')
  focus.focus({preventScroll:true})
}
function download(ext){
  if(!valid)return
  const {report,topic,marks}=state
  const year=report.calendar.year
  const data=ext==='ics'?solarCalendarFile(year,t.terms):
    ext==='md'?monthlyMarkdown(report,t,topic,marks):
    JSON.stringify({report,context:topic,marks,lang},null,2)+'\n'
  const kind={ics:'text/calendar',md:'text/markdown',json:'application/json'}[ext]
  const url=URL.createObjectURL(new Blob([data],{type:kind+';charset=utf-8'}))
  const a=document.createElement('a')
  a.download='FatePal-'+year+'-'+lang+'.'+ext
  a.href=url
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(()=>URL.revokeObjectURL(url),20000)
}
function useCalendar(button){
  if(!validMinute)return
  const {calendar:year,ordinal:n}=button.dataset
  if(valid&&state.report.calendar.year===+year&&state.report.calendar.timeZone===state.minute.timeZone){
    viewMonth(+n,true)
    return
  }
  set('year',year)
  set('display-zone',state.minute.timeZone)
  state.preset=null
  toggle('settings',null)
  showReport(+n)
}
function act(e){
  const el=from(e,'button')
  if(!el||el.disabled)return
  const d=el.dataset
  if(d.example)return example(publicCase('#'+d.example))
  if(el.id==='restore')return example(publicCase('#leap'))
  if(el.id==='erase')return clearBirth()
  if(d.calendar)return useCalendar(el)
  if(el.id==='print-minute'&&validMinute)return printView('minute')
  if(!valid)return
  if(el.id==='swap'){
    const before=state.month
    viewMonth(state.other,true)
    state.other=before
    set('other',before)
    compareNow()
    return
  }
  if(d.month)return viewMonth(+d.month)
  if(d.goto)return viewMonth(+d.goto,true)
  if(d.topic)return changeTopic(d.topic)
  if(d.mark)return mark(el)
  if(d.download)return download(d.download)
  if(el.id==='print')return printView('report')
  if(el.id==='clear-marks'){
    state.marks={}
    refreshMarks()
    by('narrate').textContent=t.review.all+' · 0 / 12'
    by('selected-month').focus({preventScroll:true})
  }
  if(el.id==='try-minute'){
    const cal=state.report.calendar,m=cal.months[state.month-1]
    checkAt({date:m.start.local.slice(0,10),time:m.start.local.slice(11,16),timeZone:cal.timeZone})
  }
}
by('settings').addEventListener('submit',e=>{e.preventDefault();showReport()})
by('check').addEventListener('submit',e=>{e.preventDefault();showMinute()})
for(const event of ['input','change']){
  by('settings').addEventListener(event,e=>{if(e.target.matches('input,select'))invalidate()})
  by('check').addEventListener(event,e=>{if(e.target.matches('input,select'))invalidateMinute()})
}
function compareNow(){
  const n=Number(value('other'))
  if(!valid||!Number.isInteger(n)||n===state.month||n<1||n>12)return
  state.other=n
  by('comparison').innerHTML=monthComparison(t,state)
  by('narrate').textContent=t.compare.target+' · '+t.terms[n-1]
}
by('result').addEventListener('change',e=>{if(e.target.id==='other')compareNow()})
document.addEventListener('click',act)
function priorCase(){
  // Reproduce a published side without carrying any of the previous birth inputs.
  set('mode','given')
  set('pillar','己未')
  set('year',2021)
  set('display-zone','America/New_York')
  for(const id of ['birthday','wall','birth-zone'])set(id,'')
  set('boundary','both')
  state.topic='work'
  state.preset='FPX-049'
  state.marks={}
  state.other=9
  checkAt(timeExample('ny'),'ny',false)
  showReport(10,false)
  by('compare').scrollIntoView({block:'start'})
}
function anchor(){
  if(location.hash==='#replay-049'){
    priorCase()
    return
  }
  if(location.hash==='#compare'){
    example(publicCase('#leap'),false)
    viewMonth(1)
    by('compare').scrollIntoView({block:'start'})
    return
  }
  const sample=publicCase(location.hash)
  if(sample)example(sample)
}
document.addEventListener('click',e=>{
  const link=from(e,'a[data-load]')
  if(link&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&e.button===0&&location.hash===link.hash){
    e.preventDefault()
    anchor()
  }
})
const menu=document.querySelector('details.languages')
document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.open){
    menu.open=false
    menu.querySelector('summary').focus()
  }
})
window.addEventListener('hashchange',anchor)
function printView(scope){
  document.documentElement.dataset.print=scope
  window.print()
}
let openTable=false
window.addEventListener('beforeprint',()=>{
  if(by('year-table')){
    openTable=by('year-table').open
    by('year-table').open=true
  }
})
window.addEventListener('afterprint',()=>{
  delete document.documentElement.dataset.print
  if(by('year-table'))by('year-table').open=openTable
})
// The initial HTML contains a fixed synthetic record, never a prior visitor's input.
by('settings').hidden=false
by('check').hidden=false
document.documentElement.classList.add('ready')
example(publicCase('#leap'),false)
checkAt(timeExample(),'liqiu',false)
anchor()
