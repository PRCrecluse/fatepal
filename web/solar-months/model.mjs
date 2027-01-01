// SPDX-License-Identifier: MIT
import {
  monthsOfYear, solarMonthReport, solarMonthProfile, checkSolarMinute,
} from '../../src/solar-months.mjs'

export const publicTimes=Object.freeze({
  liqiu:['edge','2017-08-07','15:40','Asia/Hong_Kong'],
  qingming:['qing','2027-04-05','08:17','Asia/Hong_Kong'],
  ny:['ny','2021-11-07','01:30','America/New_York'],
  gap:['gap','2024-03-10','02:30','America/New_York'],
})
export const publicDates=Object.freeze({
  leap:['primary','2000-02-29','23:30','Asia/Shanghai'],
  dhaka:['skipped','2009-06-19','','Asia/Dhaka'],
  santiago:['repeated','2018-05-12','','America/Santiago'],
  apia:['deleted','2011-12-30','','Pacific/Apia'],
})
export const pad=x=>String(x).padStart(2,'0')
export const publicCase=hash=>{
  const k=hash.slice(1)
  if (Object.hasOwn(publicDates,k))return {key:k,kind:'record'}
  if (Object.hasOwn(publicTimes,k))return {key:k,kind:'minute'}
}
export const f=(s,n)=>s.replace('{n}',String(n))
export const escapeText=value=>String(value).replace(/[&<>"']/g,c=>({
  '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;',
})[c])
export function timeExample(k='liqiu'){
  const [,date,time,timeZone]=publicTimes[k]
  return {date,time,timeZone}
}
export function recordExample(k='leap'){
  const [,date,time,zone]=publicDates[k]
  return {year:2027,timeZone:'Asia/Hong_Kong',birth:{
    date,timeZone:zone,...(time?{time}:{}),boundary:'both',
  }}
}
export function calculate(input){
  if ('birth' in input) return solarMonthReport(input)
  return {profile:solarMonthProfile,calendar:monthsOfYear(input),birth:null,readings:[],contrast:[]}
}
export function firstView() {
  return {report:calculate(recordExample()),minute:checkSolarMinute(timeExample()),
    month:7,other:1,topic:'work',marks:{},preset:'leap',clock:'liqiu'}
}
export const pageRoot='https://prcrecluse.github.io/fatepal/'
export const langDir=lang=>lang==='en'?'':lang.toLowerCase()+'/'
export const pillarBase=lang=>pageRoot+(['zh-CN','zh-TW'].includes(lang)?langDir(lang):'')+'pillars/'
export function roundScreen(delta) {
  // The delta is an exact count of hundredths rounded by the ephemeris build.
  return Math.abs(delta).toFixed(2).replace(/\.00$/,'')
}
export function runLength(run){
  return run.through-run.from+1
}
export function changed(marks) {
  return new Set(Object.keys(marks).map(x=>x.split('/')[0])).size
}
export function errorText(t,e) {
  return Object.hasOwn(t.error,e.code)?t.error[e.code]:t.error.DEFAULT
}

/** Which nearby openings could explain this minute? Compare instants, even
 * across an offset change. Local reference time uses its own UTC offset. */
export function relatedEdges(result) {
  const years=new Map(),edges=new Map()
  for(const o of result.occurrences)for(const r of o.runs) {
    for(const x of [r.table,r.reference]){
      if(!x)continue
      if(!years.has(x.year))years.set(x.year,monthsOfYear({year:x.year,timeZone:result.timeZone}))
      const m=years.get(x.year).months[x.number-1]
      const lo=Date.parse(r.utcFrom)-60000
      const hi=Date.parse(r.utcThrough)+60000
      for (const e of [m.start,m.end]){
        if(edges.has(e.utc))continue
        const table=Date.parse(e.utc)
        const ref=e.referenceUtc?Date.parse(e.referenceUtc):null
        if((table>=lo&&table<=hi)||(ref!==null&&ref>=lo&&ref<=hi)){
          const inZone=ref===null?null:localReference(ref,result.timeZone)
          edges.set(e.utc,{edge:e,inZone})
        }
      }
    }
  }
  return [...edges.values()].sort((a,b)=>a.edge.utc.localeCompare(b.edge.utc))
}
function localReference(when,zone){
  const fmt=new Intl.DateTimeFormat('en-GB',{
    timeZone:zone,hourCycle:'h23',calendar:'gregory',numberingSystem:'latn',
    year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',
  })
  const p=Object.fromEntries(fmt.formatToParts(when).map(({type,value})=>[type,value]))
  const clock=`${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}.${pad((when%1000+1000)%1000/10)}`
  const delta=(Date.parse(clock+'Z')-when)/1000,sec=Math.abs(delta)
  const offset=(delta<0?'-':'+')+pad(Math.floor(sec/3600))+':'+pad(Math.floor(sec/60)%60)+(sec%60?':'+pad(sec%60):'')
  return {local:clock,offset}
}
