// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import {
  checkSolarMinute, compareSolarMonths, dayPillars, monthAtInstant, monthReading, solarMonthReport,
} from '../src/solar-months.mjs'

const load=f=>readFileSync(new URL('../experiments/'+f,import.meta.url),'utf8')
const csv=f=>load(f).trim().split('\n').slice(1).map(s=>s.split(','))
const dt=(y,d,t,z)=>checkSolarMinute({date:y+'-'+d,time:t,timeZone:z})
test('The first and eleventh solar months share a stem and differ in their primary hidden stem',()=>{
  const a=compareSolarMonths('丁巳','壬寅','壬子')
  assert.equal(a.shared.visibleStem,true)
  assert.equal(a.shared.role,true)
  assert.equal(a.shared.main,false)
  assert.deepEqual(a.shared.hidden,[])
  assert.deepEqual(a.leftOnly.hidden,['甲','丙','戊'])
  assert.deepEqual(a.rightOnly.hidden,['癸'])
  assert.deepEqual(a.leftOnly.interactions,['HARM'])
})
test('Shared and distinct evidence partitions are exact for every month pair',()=>{
  for(const [i,a]of dayPillars.entries())for(const [n,b]of dayPillars.entries()){
    const day=dayPillars[(i+3*n)%60]
    const ab=compareSolarMonths(day,a,b),ba=compareSolarMonths(day,b,a)
    assert.equal(ab.shared.role,ab.shared.visibleStem)
    assert.deepEqual(ab.left,ba.right)
    assert.deepEqual(ab.right,ba.left)
    assert.deepEqual(ab.leftOnly,ba.rightOnly)
    assert.deepEqual(ab.rightOnly,ba.leftOnly)
    for(const k of ['hidden','interactions']){
      const actual=k==='hidden'?x=>x.hidden.map(u=>u.stem):x=>x.interactions
      assert.deepEqual([...ab.shared[k]].sort(),[...ba.shared[k]].sort())
      const one=actual(ab.left),two=actual(ab.right)
      assert.deepEqual(ab.shared[k],one.filter(x=>two.includes(x)))
      assert.deepEqual(ab.leftOnly[k],one.filter(x=>!two.includes(x)))
      assert.deepEqual(ab.rightOnly[k],two.filter(x=>!one.includes(x)))
    }
  }
})
test('Every one of 60 day pillars gives 24 same-stem month instances per six-year cycle',()=>{
  for(const dayPillar of dayPillars){
    let twins=0
    for(let year=2024;year<2030;year++){
      const profile=solarMonthReport({year,timeZone:'UTC',birth:{dayPillar}})
      const rows=profile.readings[0].months
      for(const row of rows){
        if(!row.sameStemMonth)continue
        const pair=rows[row.sameStemMonth-1]
        const check=compareSolarMonths(dayPillar,row.monthPillar,pair.monthPillar)
        assert.equal(pair.sameStemMonth,row.number)
        assert.equal(pair.role,row.role)
        assert.notEqual(pair.hidden[0].label,row.hidden[0].label)
        assert.equal(check.shared.main,false)
        twins++
      }
    }
    assert.equal(twins,24)
  }
})
test('Two 01:30s after Lidong agree by instant. Reusing the wall label gives another month.',()=>{
  const r=dt(2021,'11-07','01:30','America/New_York')
  const rows=r.occurrences.map(o=>o.runs[0])
  assert.deepEqual(rows.map(x=>x.utcFrom),['2021-11-07T05:30:00Z','2021-11-07T06:30:00Z'])
  for (const run of rows){
    assert.equal(run.status,'same')
    assert.equal(run.table.pillar,'己亥')
    assert.equal(run.reference.pillar,'己亥')
    assert.equal(run.wallTable.pillar,'戊戌')
    assert.equal(run.wallChanged,true)
  }
  const r2=compareSolarMonths('己未','戊戌','己亥')
  assert.deepEqual(r2.left.interactions,['DESTRUCTION'])
  assert.deepEqual(r2.right.interactions,[])
  assert.deepEqual([r2.left.role,r2.right.role],['劫财','比肩'])
  assert.deepEqual([r2.left.lookup,r2.right.lookup],['FPB-JI-35','FPB-JI-36'])
  const split=dt(2021,'11-07','12:58','America/New_York').occurrences[0].runs
  assert.deepEqual(split.map(x=>[x.from,x.through,x.status,x.wallChanged]),[[0,46,'same',true],[47,59,'same',false]])
  for(const q of dt(2017,'08-07','15:40','Asia/Hong_Kong').occurrences[0].runs)assert.equal(q.wallChanged,false)
  assert.equal(dt(1901,'01-10','11:04','UTC').occurrences[0].runs[0].wallChanged,null)
})
test('The archived rows join in both directions by ID, label, side and profile',()=>{
  const study=csv('solar-months/recheck.csv')
  const old=csv('repeated-time/data/readings.csv')
  const ref=csv('repeated-time/data/reference.csv')
  const unique=new Set(),counter=new Map()
  assert.equal(old.length,study.length)
  for(const row of study){
    const [id,time,side,profile,utc,clock,original,wall,instant,sky,changed,day,before,after,seq,source]=row
    const key=[id,time,side,profile].join('/')
    assert(!unique.has(key));unique.add(key)
    const prev=old[Number(seq)-1],next=ref[Number(source)-1]
    assert.deepEqual(prev.slice(0,4),[id,time,profile,side])
    assert.deepEqual(next.slice(0,3),[id,time,side])
    assert.deepEqual(prev.slice(7,9),[utc,clock])
    assert.equal(prev[11].split(' ')[1],original)
    assert.equal(original,wall)
    assert.equal(next[6],utc)
    assert.equal(next[profile==='civil_00'?12:13].split(' ')[1],sky)
    assert.equal(monthAtInstant(utc).table.pillar,instant)
    assert.equal(instant,sky)
    assert.equal(monthReading(day,original).role,before)
    assert.equal(monthReading(day,instant).role,after)
    assert.equal(changed,String(original!==instant))
    if(changed==='true')counter.set(id,(counter.get(id)||0)+1)
  }
  assert.equal(unique.size,5280)
  assert.deepEqual([...counter.entries()],[['FPX-049',240],['FPX-053',240]])
})
