// SPDX-License-Identifier: MIT
// Gregorian dates, expressed wall clocks and UTC instants are different inputs here.
// This module neither accesses the network nor stores a birth record.
import { edgeSeconds, deltaHundredths, referenceOffset } from './solar-month-edges.mjs'
import { stems, branches, cycle, describe, inspect, tenGod } from '../experiments/pillars/rules.mjs'
import { resolveCivilTime } from '../vendor/fatepal/civil-time.mjs'

export const solarMonthProfile = 'fatepal-solar-months/1'
export const terms = Object.freeze('lichun jingzhe qingming lixia mangzhong xiaoshu liqiu bailu hanlu lidong daxue xiaohan'.split(' '))
export const dayPillars = Object.freeze([...cycle])
const year0 = 1901
const base = Date.UTC(2000,0,7)
const dayMs = 86400000
const iso = (ms) => new Date(ms).toISOString().replace('.000Z','Z')
const two = (n) => String(n).padStart(2,'0')
const mod = (x,n) => (x%n+n)%n
const db = () => typeof process !== 'undefined' ? (process.versions?.tz ?? null) : null
const own = (o,k) => Object.prototype.hasOwnProperty.call(o,k)
function check(ok,code) {
  if (!ok) throw Object.assign(new TypeError(code),{code})
}
function record(x,keys) {
  check(x && typeof x==='object' && !Array.isArray(x) &&
    [null,Object.prototype].includes(Object.getPrototypeOf(x)) &&
    Reflect.ownKeys(x).every((k)=>{
      const d=Object.getOwnPropertyDescriptor(x,k)
      return keys.includes(k) && d.enumerable && own(d,'value') && d.value!==undefined
    }), 'INVALID_FIELDS')
}
function validDate(s, last=2098) {
  check(typeof s==='string' && /^\d{4}-\d\d-\d\d$/.test(s) &&
    s>='1901-01-01' && s<=last+'-12-31' && new Date(s+'T00:00:00Z').toJSON()?.slice(0,10)===s,'INVALID_DATE')
}
function validTime(s) {
  check(typeof s==='string' && /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(s),'INVALID_TIME')
}
function formatter(zone) {
  check(typeof zone==='string' && zone.length<=96 &&
    /^(?:UTC|[A-Za-z_]+(?:\/[A-Za-z0-9_+-]+)+)$/.test(zone),'INVALID_ZONE')
  try {
    return new Intl.DateTimeFormat('en-GB',{
      timeZone:zone, calendar:'gregory', numberingSystem:'latn', hourCycle:'h23',
      year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', second:'2-digit',
    })
  } catch { check(false,'INVALID_ZONE') }
}
function project(fmt,ms) {
  const a = Object.create(null)
  for (const p of fmt.formatToParts(ms)) if (p.type!=='literal') a[p.type]=Number(p.value)
  const v=Date.UTC(a.year,a.month-1,a.day,a.hour,a.minute,a.second)
  check(a.hour<24 && Number.isFinite(v),'ZONE_RUNTIME')
  return v
}
function offset(seconds) {
  const x=Math.abs(seconds)
  return (seconds<0?'-':'+')+two(Math.floor(x/3600))+':'+two(Math.floor(x/60)%60)+(x%60?':'+two(x%60):'')
}
function civil(fmt,ms) {
  const local = project(fmt,ms)
  const shift = (local-ms)/1000
  return {local:iso(local).slice(0,19),offset:offset(shift),offsetSeconds:shift}
}
const at = i=>edgeSeconds[i]*1000
const secondary = i=>at(i)+deltaHundredths[i-referenceOffset]*10
function edge(i,fmt) {
  const t=at(i),delta=deltaHundredths[i-referenceOffset]
  return {term:terms[i%12],longitude:(315+30*i)%360,utc:iso(t),...civil(fmt,t),
    referenceUtc:delta===undefined ? null : iso(secondary(i)),
    referenceMinusTableSeconds:delta===undefined ? null : delta/100}
}
function label(i) {
  const year=year0+Math.floor(i/12), position=i%12
  const n=mod(year-4,60)
  return {year, number:position+1, term:terms[position], yearPillar:dayPillars[n],
    pillar:stems[(2*n+2+position)%10]+branches[(position+2)%12]}
}
function findInterval(value,start,last,valueAt) {
  if (value<valueAt(start) || value>=valueAt(last)) return null
  while (last-start>1) {
    const mid=Math.floor((start+last)/2)
    if (valueAt(mid)<=value) start=mid
    else last=mid
  }
  return start
}
function placement(ms) {
  const n=findInterval(ms,0,edgeSeconds.length-1,at)
  if (n===null) return {status:'outside',table:null,reference:null}
  const other=findInterval(ms,referenceOffset,referenceOffset+deltaHundredths.length-1,secondary)
  return {status:other===null?'table_only':other===n?'same':'different',
    table:label(n),reference:other===null?null:label(other)}
}

/** Half-open intervals at physical instants. The time zone affects display only. */
export function monthsOfYear(request) {
  record(request,['year','timeZone'])
  const {year,timeZone}=request
  check(Number.isInteger(year) && year>=year0 && year<=2098,'INVALID_YEAR')
  const fmt=formatter(timeZone)
  const first=(year-year0)*12
  const months=terms.map((_,i)=>{
    const k=first+i
    return {...label(k), start:edge(k,fmt), end:edge(k+1,fmt), seconds:edgeSeconds[k+1]-edgeSeconds[k]}
  })
  return {year,timeZone,tzdb:db(),yearPillar:months[0].yearPillar,months}
}

/** Parse a literal UTC second (optional 1–3 fractional digits). Never assume a client zone. */
export function monthAtInstant(utc) {
  check(typeof utc==='string' && /^\d{4}-\d\d-\d\dT(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,3})?Z$/.test(utc)
    && new Date(utc).toJSON()?.slice(0,19)===utc.slice(0,19),'INVALID_UTC')
  return placement(Date.parse(utc))
}

// Enumerate plausible offsets and require a round trip for each local label, including
// historical second offsets. As in resolveCivilTime(), sample offsets every 30 minutes.
// A hypothetical isolated offset regime shorter than 30 minutes could go undetected.
function offsets(fmt,start,end) {
  const set=new Set()
  for (let t=start-36*3600000;t<=end+36*3600000;t+=1800000) set.add(project(fmt,t)-t)
  return [...set].sort((a,b)=>b-a)
}
function possible(fmt,wall,deltas) {
  return deltas.filter(d=>project(fmt,wall-d)===wall)
}
function segment(list,start,end,group,details) {
  const last=list.at(-1)
  if (last && last.group===group && last.through===start-1) last.through=end
  else list.push({group,from:start,through:end,...details})
}

/** At HH:mm show *every* second. For a known second, supply HH:mm:ss.
 * Runs are closed integer-second ranges within this minute, not probabilities.
 * Repeated local times have separate results for each offset.
 * wallTable replays the written fields directly on the fixed UTC+08 calendar.
 * It answers a different question from the table/reference test at the real instant.
 */
export function checkSolarMinute(query) {
  record(query,['date','time','timeZone'])
  const {date,time,timeZone}=query
  validDate(date,2099)
  validTime(time)
  const fmt=formatter(timeZone)
  const start=Date.parse(date+'T'+time.slice(0,5)+':00Z')
  const first=time.length===5?0:Number(time.slice(6)),last=time.length===5?59:first
  const deltas=offsets(fmt,start,start+59000)
  const gaps=[],byOffset=new Map()
  let labels=0,instants=0,repeats=0
  for (let s=first;s<=last;s++){
    const wall=start+s*1000
    const matches=possible(fmt,wall,deltas)
    if (!matches.length) { gaps.push(s);continue }
    labels++
    if (matches.length>1) repeats++
    for (const delta of matches){
      const ms=wall-delta,instant=placement(ms)
      const wallTable=placement(wall-8*3600000).table
      const wallChanged=instant.table&&wallTable?
        (instant.table.year!==wallTable.year||instant.table.number!==wallTable.number):null
      const row={...instant,wallTable,wallChanged}
      const group=JSON.stringify(row)
      if (!byOffset.has(delta)) byOffset.set(delta,[])
      segment(byOffset.get(delta),s,s,group,row)
      instants++
    }
  }
  const occurrences=[...byOffset].map(([delta,groups])=>({
    offset:offset(delta/1000),offsetSeconds:delta/1000,
    runs:groups.map(({group,...r})=>({...r,utcFrom:iso(start-delta+1000*r.from),
      utcThrough:iso(start-delta+1000*r.through)})),
  })).sort((a,b)=>b.offsetSeconds-a.offsetSeconds)
  return {profile:solarMonthProfile,date,time,timeZone,tzdb:db(),labels,instants,repeats,gaps,occurrences}
}

const rot = (date,extra) => dayPillars[mod((Date.parse(date+'T00:00:00Z')-base)/dayMs+extra,60)]
/** A birth day pillar is supplied directly, or derived from the *recorded civil* clock.
 * No apparent solar correction or guessed birth time. A date alone tests all 1,440
 * HH:mm:00 labels in the named zone. Only the day pillar goes into the monthly rules.
 */
export function birthDays(input) {
  record(input,['dayPillar','date','time','timeZone','boundary'])
  if (own(input,'dayPillar')){
    check(Object.keys(input).length===1 && dayPillars.includes(input.dayPillar),'INVALID_PILLAR')
    return {basis:'supplied',days:[{dayPillar:input.dayPillar,via:[]}]}
  }
  const {date,time,timeZone,boundary='both'}=input
  validDate(date)
  check(['00','23','both'].includes(boundary),'INVALID_RULE')
  const fmt=formatter(timeZone)
  const hasTime=own(input,'time')
  if (hasTime) validTime(time)
  const origin=Date.parse(date+'T00:00:00Z')
  const rules=boundary==='both'?['00','23']:[boundary]
  const deltas=hasTime?null:offsets(fmt,origin,origin+dayMs)
  const stats=new Map(),days=new Map()
  let labels=0,instants=0,repeats=0
  const resolved=hasTime?resolveCivilTime({local:date+'T'+time,timeZone}).candidates:null
  const low=hasTime?Number(time.slice(0,2))*60+Number(time.slice(3,5)):0
  const high=hasTime?low:1439
  for(let k=low;k<=high;k++){
    const count=hasTime?resolved.length:possible(fmt,origin+k*60000,deltas).length
    if(!count)continue
    labels++
    instants+=count
    if(count>1)repeats++
    for (const rule of rules){
      const day=rot(date,Number(rule==='23' && k>=23*60))
      const id=rule+day
      if (!days.has(day)) days.set(day,{dayPillar:day,via:[]})
      if (!stats.has(id)){
        const set={boundary:rule,labels:0,instants:0}
        stats.set(id,set)
        days.get(day).via.push(set)
      }
      stats.get(id).labels++
      stats.get(id).instants+=count
    }
  }
  check(labels>0,hasTime?'MISSING_TIME':'MISSING_DATE')
  return {basis:'civil',date,time:time??null,timeZone,boundary,tzdb:db(),
    precision:!hasTime?'day_grid':time.length===5?'minute_start':'second',
    labels,instants,gaps:high-low+1-labels,repeats,resolved,days:[...days.values()]}
}

// Match two branch positions only. Do not infer the rest of a natal chart, settle
// conflicts, or collapse a pair such as 巳申 to the first relationship found.
function pairTypes(d,m) {
  const a=branches.indexOf(d),b=branches.indexOf(m)
  const result=[]
  if(Math.abs(a-b)===6) result.push('CLASH')
  if((a+b)%12===1) result.push('COMBINATION_2')
  if(Math.abs(a-b)%4===0 && a!==b && (a%3===0 || b%3===0)) result.push('COMBINATION_HALF')
  if((a===b && '辰午酉亥'.includes(d)) || (a+b===3 && a*b===0)) result.push('PUNISHMENT')
  if(['子酉','丑辰','寅亥','卯午','巳申','未戌'].includes(a<b?d+m:m+d)) result.push('DESTRUCTION')
  if((a+b)%12===7) result.push('HARM')
  return result
}

/** One transparent comparison. Use the existing FPB lookup for each cited role. */
export function monthReading(dayPillar,monthPillar) {
  check(dayPillars.includes(dayPillar) && dayPillars.includes(monthPillar),'INVALID_PILLAR')
  const d=dayPillar[0],m=monthPillar[0]
  const fp=inspect(d,monthPillar)
  const visible=tenGod(d,m)
  return {dayPillar,monthPillar,lookup:fp.id,day:describe(d),month:describe(m),
    relation:visible.relation,samePolarity:visible.samePolarity,role:visible.label,
    hidden:fp.hidden,interactions:pairTypes(dayPillar[1],monthPillar[1])}
}

/** The calendar and the interpretation inputs remain separate.
 * If two day pillars survive, preserve both sets of evidence in calendar order. */
export function solarMonthReport(request) {
  record(request,['year','timeZone','birth'])
  const calendar=monthsOfYear({year:request.year,timeZone:request.timeZone})
  const birth=birthDays(request.birth)
  const readings=birth.days.map(({dayPillar})=>({
    dayPillar,months:calendar.months.map(({number,pillar})=>{
      const reading=monthReading(dayPillar,pillar)
      const echo=calendar.months.find(r=>r.number!==number && r.pillar[0]===pillar[0])
      return {number,...reading,sameStemMonth:echo?.number??null}
    }),
  }))
  const contrast=readings.length>1 ? readings[0].months.map((a,i)=>{
    const b=readings[1].months[i]
    return {number:i+1,role:a.role!==b.role,primary:a.hidden[0].label!==b.hidden[0].label,
      interactions:JSON.stringify(a.interactions)!==JSON.stringify(b.interactions)}
  }) : []
  return {profile:solarMonthProfile,calendar,birth,readings,contrast}
}

/** Keep relative role, primary stem and pair rules distinct. An empty intersection
 * can mean that neither comparison triggered a rule. It does not imply a clash. */
export function compareSolarMonths(dayPillar,left,right) {
  const a=monthReading(dayPillar,left)
  const b=monthReading(dayPillar,right)
  const common=(u,v)=>u.filter(k=>v.includes(k))
  const diff=(u,v)=>u.filter(k=>!v.includes(k))
  const stemsA=a.hidden.map(x=>x.stem), stemsB=b.hidden.map(x=>x.stem)
  return {
    dayPillar,left:a,right:b,
    shared:{
      visibleStem:a.month.stem===b.month.stem,
      role:a.role===b.role,
      main:a.hidden[0].stem===b.hidden[0].stem,
      hidden:common(stemsA,stemsB),
      interactions:common(a.interactions,b.interactions),
    },
    leftOnly:{hidden:diff(stemsA,stemsB),interactions:diff(a.interactions,b.interactions)},
    rightOnly:{hidden:diff(stemsB,stemsA),interactions:diff(b.interactions,a.interactions)},
  }
}
