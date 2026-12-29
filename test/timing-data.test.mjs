// SPDX-License-Identifier: MIT
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {key, line, restore, widths} from '../web/timing-data/restore.mjs'
import {langs, parseRoute, presets, route, selectRow, words, yearBoundary, stateForLine} from '../web/timing-data/common.mjs'
import {paired, pane, raw} from '../web/timing-data/panels.mjs'

const text=readFileSync(new URL('../web/timing-data/compact.json',import.meta.url),'utf8')
const data=JSON.parse(text)
const eq=assert.deepStrictEqual

test('The fixed ZIP and all four table populations remain identifiable',()=>{
  eq(createHash('sha256').update(text).digest('hex'),'fbab1c19b5976462440309896bb1e4155597e8ab70f7b33b7cf504cd9ecad295')
  eq(data.archiveHash,'f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684')
  eq(data.commit,'471acf272f24635fc4481adc9452a7587da2d3a6')
  eq(data.rows.length,336)
  const counts=[0,0,0,0],dates=new Set()
  let active=0,waiting=0,unavailable=0,childhood=0,applying=0,separating=0
  const differences=[],absent=[],rounding=[]
  for(let i=0;i<data.rows.length;i++){
    const group=restore(data,i)
    const [[e],seconds,ziwei,transits]=group
    dates.add(e.birth_utc)
    group.forEach((rows,k)=>{
      eq(rows.length,widths[k])
      counts[k]+=rows.length
    })
    if(e.cycle_phase==='ACTIVE') active++
    if(e.cycle_phase==='BEFORE_ONSET') waiting++
    if(e.year_label_matches===false) differences.push(i)
    if(e.cycle_reason) absent.push(i)
    for(const r of seconds) if(!r.onset){
      eq(r.reason,'PILLAR_TERM_BOUNDARY_MISMATCH')
      unavailable++
    }
    if(ziwei[4].state==='childhood') childhood++
    const proof=JSON.parse(ziwei[16].proof_json)
    eq(proof.targetMonth,7)
    eq((proof.yearlyIndex-proof.birthMonth+proof.birthHourIndex+7+12)%12,ziwei[16].seat_index)
    for(const r of transits){
      if(r.phase==='applying') applying++
      if(r.phase==='separating') separating++
      eq(r.in_orb,r.deviation_deg<=6)
      if(!r.in_orb && r.deviation_deg.toFixed(3)==='6.000') rounding.push([i,r.row_index])
    }
  }
  eq(counts,[336,20160,6720,40320])
  eq([dates.size,active,waiting,unavailable,childhood,applying,separating],[232,300,32,240,26,5062,4980])
  eq(differences,data.disagreements)
  eq(absent,data.unavailable)
  eq(rounding,data.rounding)
  eq([differences.length,absent.length,rounding.length],[10,4,3])
})

test('The six worked links and peer rows select their original records in each language',()=>{
  const states=presets.map(parseRoute)
  const rows=states.map((s,i)=>{
    const group=restore(data,s.i), other=restore(data,s.i^1)
    eq(route(s),presets[i])
    const {table,sub,record}=selectRow(group,s)
    eq(line(s.i,table,sub),[205,132,5761,59,7944,496][i])
    for(const language of langs) {
      const w=words(language)
      const html=pane(w,group,s)+raw(w,data,group,s)+paired(w,group,other,s)
      assert.doesNotMatch(html,/undefined|NaN|Infinity/)
      assert.ok(html.includes(record.endpoint_id))
      assert.ok(html.includes(key(s.i^1).endpoint_id))
      assert.ok(html.includes(w.line(line(s.i,table,sub))))
    }
    return record
  })
  const [e,sec,gap,z,edge,moon]=rows
  eq([e.cycle_index,e.year_cycle_index,e.active_cycle],[1,2,'甲申'])
  eq(yearBoundary(e.first_onset,10),'2025-09-05 16:22:00')
  eq([sec.interval_seconds,sec.onset],[401669,'2001-09-15 19:08:11'])
  eq([gap.utc,gap.onset],['2021-11-07T05:30:00Z',null])
  eq([z.seat_index,z.star,z.star_index,z.natal_mark,z.mark],[9,'武曲',0,'權','科'])
  eq([edge.deviation_deg,edge.phase],[6.000308333624105,null])
  const saturn=selectRow(restore(data,4),{...states[5],natal:'Saturn'}).record
  eq([moon.motion,moon.phase,saturn.phase,saturn.row_index],['retrograde','applying','separating',18])
  eq(moon.orb_rate_deg_day,-saturn.orb_rate_deg_day)
})

test('Only published selectors can be used as a shared row link',()=>{
  for(const hash of [
    '', '#FPX-169-A/cycle', '#FPX-000-B/cycle', '#FPX-001-C/cycle', '#FPX-001-A/seconds/60',
    '#FPX-001-A/ziwei/monthly/other', '#FPX-001-A/transit/Ascendant/Sun',
    '#FPX-001-A/transit/Moon/Sun/extra', '#FPX-001-A/cycle?unknown', '#FPX-001-A/<b>',
  ]) eq(parseRoute(hash),null)
  for(const i of [-1,336,1.5,NaN,'0']) assert.throws(()=>restore(data,i),RangeError)
})


test('One-based file lookups preserve table-specific keys and reject other numbers',()=>{
  for(const [k,width] of widths.entries()){
    for(const n of [1,width,width+1,336*width]){
      const s=stateForLine(data,k,n)
      const selection=selectRow(restore(data,s.i),parseRoute(route(s)))
      eq(line(s.i,selection.table,selection.sub),n)
    }
    for(const n of [0,-1,336*width+1,2.5,'1',NaN]) eq(stateForLine(data,k,n),null)
  }
  eq(stateForLine(data,4,1),null)
  eq(route(stateForLine(data,3,499)),'#FPX-003-A/transit/Saturn/Saturn')
  eq(route(stateForLine(data,1,8)),'#FPX-001-A/seconds/07')
})

