import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import bazi from '@openfate/bazi-engine'
import {
  birthDays, checkSolarMinute, dayPillars, monthAtInstant, monthReading, monthsOfYear, solarMonthReport, terms,
} from '../src/solar-months.mjs'
import { edgeSeconds, deltaHundredths, referenceOffset } from '../src/solar-month-edges.mjs'
const utc = ms => new Date(ms).toISOString()
const cal = (year,timeZone='UTC') => monthsOfYear({year,timeZone})
const date='2000-02-29', timeZone='Asia/Shanghai', birth={date,time:'23:30',timeZone}
const fails=(f,code)=>assert.throws(f,e=>e instanceof TypeError && e.code===code)
const read=s=>readFileSync(new URL('../experiments/solar-months/'+s,import.meta.url),'utf8')

test('12 months run from Lichun through the next January in every display zone',()=>{
  const a=cal(2027,'Asia/Hong_Kong'),b=cal(2027,'America/Los_Angeles')
  assert.equal(a.yearPillar,'丁未')
  assert.equal(a.months[0].start.local,'2027-02-04T09:46:18')
  assert.equal(b.months[0].start.local,'2027-02-03T17:46:18')
  assert.equal(b.months[0].start.offset,'-08:00')
  assert.equal(b.months[2].start.offset,'-07:00')
  assert.equal(a.months[0].start.utc,'2027-02-04T01:46:18Z')
  assert.equal(a.months[0].start.referenceMinusTableSeconds,0.25)
  assert.equal(a.months[6].start.local,'2027-08-08T01:26:46')
  assert.equal(a.months[11].start.local,'2028-01-06T03:54:39')
  assert.equal(a.months[11].end.utc,cal(2028).months[0].start.utc)
  assert.deepEqual(a.months.map(x=>x.term),terms)
  for(let i=0;i<12;i++){
    assert.equal(a.months[i].start.utc,b.months[i].start.utc)
    assert.equal(a.months[i].pillar,b.months[i].pillar)
    assert.equal(a.months[i].number,i+1)
  }
  const jan=monthAtInstant('2027-01-22T12:00:00Z').table
  assert.deepEqual([jan.year,jan.pillar,jan.term,jan.number],[2026,'辛丑','xiaohan',12])
})

test('2,377 half-open term boundaries match the source grid from both sides',()=>{
  const csv=read('boundaries.csv').trim().split('\n').slice(1).map(x=>x.split(','))
  assert.equal(csv.length,2377)
  assert.equal(edgeSeconds.length,csv.length)
  let last=null
  for(const [n,record]of csv.entries()){
    const ms=edgeSeconds[n]*1000
    const [year,index,term,,degree,yr,month,stamp]=record
    assert.equal(Date.parse(stamp),ms)
    const left=monthAtInstant(utc(ms-1)),right=monthAtInstant(utc(ms))
    assert.deepEqual(left.table,last)
    if (n===csv.length-1) {assert.equal(right.status,'outside');continue}
    assert.deepEqual(right.table,{year:+year,number:+index,term,yearPillar:yr,pillar:month})
    assert.equal(+degree,(315+n*30)%360)
    last=right.table
  }
  const first=cal(1901).months[0]
  assert.equal(first.start.referenceUtc,null)
  assert.equal(monthAtInstant(first.start.utc).status,'table_only')
  assert.equal(cal(2098).months.at(-1).end.term,'lichun')
})

test('Independent crossings expose 18 changes at :00 and a different set of 19 rounded displays',()=>{
  const rows=read('skyfield.csv').trim().split('\n').slice(1)
  assert.equal(rows.length,961)
  const changes=[],displays=[]
  for(const [i,line]of rows.entries()){
    const ms=edgeSeconds[i+referenceOffset]*1000
    const sky=Date.parse(line.split(',')[3])
    assert.equal(sky-ms,deltaHundredths[i]*10)
    if(Math.round(ms/60000)!==Math.round(sky/60000)) displays.push(i)
    if(Math.ceil(ms/60000)===Math.ceil(sky/60000))continue
    const p=Math.floor(Math.max(ms,sky)/60000)*60000
    assert.equal(monthAtInstant(utc(p)).status,'different')
    assert.equal(monthAtInstant(utc(p-60000)).status,'same')
    assert.equal(monthAtInstant(utc(p+60000)).status,'same')
    changes.push(i)
  }
  assert.equal(changes.length,18)
  assert.equal(displays.length,19)
  assert(!changes.some(i=>displays.includes(i)))
})

test('Both round to 15:40, but the first second of that Hong Kong minute changes month',()=>{
  const x={date:'2017-08-07',time:'15:40',timeZone:'Asia/Hong_Kong'}
  const m=checkSolarMinute(x),r=m.occurrences[0].runs
  assert.equal(m.instants,60)
  assert.deepEqual(r.map(q=>[q.from,q.through,q.table.pillar,q.reference.pillar]),
    [[0,0,'丁未','戊申'],[1,59,'戊申','戊申']])
  assert.equal(checkSolarMinute({...x,time:'15:40:01'}).occurrences[0].runs[0].status,'same')
  assert.equal(monthAtInstant('2017-08-07T07:39:59.849Z').status,'same')
  assert.equal(monthAtInstant('2017-08-07T07:39:59.850Z').status,'different')
  assert.equal(monthAtInstant('2017-08-07T07:40:01.000Z').status,'same')
  const t=checkSolarMinute({date:'2024-02-04',time:'16:27',timeZone})
  assert.deepEqual(t.occurrences[0].runs.map(r=>[r.from,r.through,r.status]),[[0,6,'same'],[7,7,'different'],[8,59,'same']])
})

test('Skipped and repeated labels never create an invented instant',()=>{
  const ny='America/New_York',fall={date:'2021-11-07',timeZone:ny}
  const fold=checkSolarMinute({...fall,time:'01:30'})
  assert.deepEqual([fold.labels,fold.instants,fold.repeats],[60,120,60])
  assert.deepEqual(fold.occurrences.map(x=>x.offset),['-04:00','-05:00'])
  assert.equal(birthDays({...fall,time:'01:30'}).resolved.length,2)
  const from=birthDays(fall)
  assert.deepEqual([from.instants,from.repeats,from.gaps],[1500,60,0])
  const spring={date:'2024-03-10',timeZone:ny}
  const empty=checkSolarMinute({...spring,time:'02:30'})
  assert.deepEqual(empty.occurrences,[])
  assert.equal(empty.gaps.length,60)
  assert.equal(birthDays(spring).instants,1380)
  fails(()=>birthDays({...spring,time:'02:30'}),'MISSING_TIME')
  const samoa={date:'2011-12-30',timeZone:'Pacific/Apia'}
  fails(()=>birthDays(samoa),'MISSING_DATE')
  assert.equal(checkSolarMinute({...samoa,time:'12:00'}).gaps.length,60)
  const island={date:'2024-04-07',timeZone:'Australia/Lord_Howe'}
  assert.equal(birthDays(island).instants,1470)
  assert.deepEqual(checkSolarMinute({...island,time:'01:45:30'}).occurrences.map(x=>x.offset),['+11:00','+10:30'])
})

test('A skipped late hour can rule out the alternative day under the 23:00 convention',()=>{
  const x=birthDays({date:'2009-06-19',timeZone:'Asia/Dhaka'})
  assert.deepEqual([x.instants,x.gaps,x.days.map(d=>d.dayPillar)],[1380,60,['乙未']])
  assert.deepEqual(x.days[0].via.map(r=>r.instants),[1380,1380])
  const repeat=birthDays({date:'2018-05-12',timeZone:'America/Santiago'})
  assert.equal(repeat.repeats,60)
  assert.deepEqual(repeat.days[1],{dayPillar:'乙巳',via:[{boundary:'23',labels:60,instants:120}]})
  const known=birthDays({...birth,time:'22:59:59'})
  assert.equal(known.days[0].dayPillar,'丁巳')
  assert.equal(known.days.length,1)
  assert.equal(known.days[0].via.length,2)
  const next=birthDays({...birth,time:'23:00:00'})
  assert.deepEqual(next.days.map(x=>x.dayPillar),['丁巳','戊午'])
  assert.equal(birthDays({...birth,time:'23:59:59',boundary:'00'}).days[0].dayPillar,'丁巳')
  const day=birthDays({date,timeZone,boundary:'23'})
  assert.deepEqual(day.days.map(x=>x.via[0].labels),[1380,60])
  assert.equal(birthDays({date:'1995-06-15',timeZone,boundary:'00'}).days[0].dayPillar,'丁丑')
})

test('Ten Gods, all hidden stems and all simultaneous pair matches agree on 60 × 60 assignments',()=>{
  let multi=0,empty=0
  for(const d of dayPillars)for(const m of dayPillars){
    const row=monthReading(d,m)
    assert.equal(row.role,bazi.calculateTenGod(d[0],m[0]))
    assert.deepEqual(row.hidden,bazi.BRANCH_HIDDEN_STEMS[m[1]].map(({stem,isMain})=>({
      stem,main:!!isMain,label:bazi.calculateTenGod(d[0],stem),
    })))
    assert.deepEqual(row.interactions,bazi.detectInteractions({day:d[1],month:m[1]}).map(r=>r.type))
    if(row.interactions.length>1)multi++
    if(!row.interactions.length)empty++
  }
  assert.deepEqual([multi,empty],[100,1950])
})

test('Same visible stem, distinct branch evidence, two different birth-day assumptions',()=>{
  const x=solarMonthReport({year:2027,timeZone:'UTC',birth})
  assert.equal(x.readings.length,2)
  const [a,b]=x.readings.map(r=>r.months)
  assert.deepEqual(a[6].interactions,['COMBINATION_2','DESTRUCTION'])
  assert.deepEqual(b[6].interactions,[])
  assert.deepEqual([a[6].role,b[6].role],['伤官','比肩'])
  assert.equal(a[0].sameStemMonth,11)
  assert.equal(a[10].sameStemMonth,1)
  assert.equal(a[0].role,a[10].role)
  assert.notEqual(a[0].hidden[0].label,a[10].hidden[0].label)
  assert.deepEqual(a.filter(m=>m.sameStemMonth!==null).map(x=>x.number),[1,2,11,12])
  assert.equal(x.contrast.filter(z=>z.role && z.primary).length,12)
  const direct=solarMonthReport({year:2027,timeZone:'UTC',birth:{dayPillar:'丁巳'}})
  assert.deepEqual(direct.readings,[x.readings[0]])
  assert.equal(direct.birth.basis,'supplied')
  assert.deepEqual(direct.contrast,[])
})

test('Requests are closed, Gregorian and reproducible without reading getters',()=>{
  for(const year of [null,'2027',1900,2099,2001.5])fails(()=>cal(year),'INVALID_YEAR')
  for(const z of ['','-05:00','Someone/Home','UTC\n'])fails(()=>cal(2027,z),'INVALID_ZONE')
  for(const d of ['2001-02-29','2023-11-31','1999-3-15','2000-01-01\n'])fails(()=>birthDays({...birth,date:d}),'INVALID_DATE')
  for(const t of ['24:00','09:60','00:12:60','1:30','',null])fails(()=>birthDays({...birth,time:t}),'INVALID_TIME')
  for(const v of ['甲丑','丑甲','甲','2024-02-29','乙亥丙寅'])fails(()=>birthDays({dayPillar:v}),'INVALID_PILLAR')
  fails(()=>birthDays({...birth,dayPillar:'甲子'}),'INVALID_PILLAR')
  for(const t of [null,'2027-02-01','2027-02-01T02:03:04','2027-02-29T11:14:17Z','2024-01-01T25:00:00Z'])fails(()=>monthAtInstant(t),'INVALID_UTC')
  fails(()=>solarMonthReport({year:2027,timeZone,birth,longitude:30}),'INVALID_FIELDS')
  let used=false
  fails(()=>birthDays({get date(){used=true;return date},timeZone}),'INVALID_FIELDS')
  assert(!used)
  const input=Object.freeze({year:2028,timeZone,birth:Object.freeze(birth)})
  const copy=solarMonthReport(input)
  copy.readings[0].months[0].hidden[0].stem='changed'
  assert.notDeepEqual(copy,solarMonthReport(input))
  assert.deepEqual(solarMonthReport(input),solarMonthReport(input))
})
