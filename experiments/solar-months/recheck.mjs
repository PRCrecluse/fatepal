// SPDX-License-Identifier: MIT
// A crosswalk to the published Repeated Birth Times study. Preserve every original label.
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { monthAtInstant, checkSolarMinute, monthReading, terms } from '../../src/solar-months.mjs'
const at=p=>new URL(p,import.meta.url)
const save=(n,s)=>{
  if(process.argv.includes('--write'))writeFileSync(at(n),s)
  assert.equal(readFileSync(at(n),'utf8')===s,true,n)
}
const digests={}
function rows(name) {
  const text=readFileSync(at('../repeated-time/data/'+name),'utf8')
  digests[name]=createHash('sha256').update(text).digest('hex')
  // The archived files have one unquoted row per line and no embedded commas.
  assert(!/["\r]/.test(text))
  const [header,...body]=text.trim().split('\n')
  const fields=header.split(',')
  return body.map(line=>{
    const record=line.split(',')
    assert.equal(record.length,fields.length)
    return Object.fromEntries(record.map((s,k)=>[fields[k],s]))
  })
}
const key=x=>[x.id,x.time,x.side].join('/')
const old=rows('readings.csv'),truth=rows('reference.csv')
const refs=new Map(truth.map((x,i)=>[key(x),{...x,n:i+1}]))
const previous=rows('windows.csv')
assert.equal(refs.size,2640)
assert.equal(old.length,5280)
assert.equal(previous.length,24)
const local=new Map(),hist={},ids=new Set(),affected=new Set()
const lines=['case_id,local_minute,occurrence,profile,utc,selected_clock,archived_month,wall_table_month,instant_table_month,skyfield_month,month_changed,day_pillar,archived_role,instant_role,reading_row,reference_row']
const count={windows:previous.length,localMinutes:0,occurrences:refs.size,profiles:2,readings:old.length,wallMatches:0,instantMatches:0,skyfieldMatches:0,changed:0,roleChanged:0,mainChanged:0,pairSetChanged:0}
for(const [i,row]of old.entries()) {
  assert(['civil_00','solar_00'].includes(row.profile))
  const reference=refs.get(key(row))
  assert.equal(reference.utc,row.utc)
  assert.equal(reference.zone,row.zone)
  assert.equal(reference.date,row.date)
  assert.equal(+reference.offset,+row.offset)
  const k=key(row)+'/'+row.profile
  assert(!ids.has(k))
  ids.add(k)
  const shared=row.zone+'/'+row.date+'/'+row.time
  if(!local.has(shared)){
    const result=checkSolarMinute({date:row.date,time:row.time+':00',timeZone:row.zone})
    assert.equal(result.instants,2)
    local.set(shared,result)
  }
  const side=local.get(shared).occurrences[['A','B'].indexOf(row.side)]
  assert.equal(side.offsetSeconds,Number(row.offset)*3600)
  const run=side.runs[0]
  assert.equal(run.utcFrom,row.utc)
  assert.equal(run.utcThrough,row.utc)
  const instant=monthAtInstant(row.utc)
  const selected=monthAtInstant(new Date(row.bazi_clock+'+08:00').toISOString())
  assert.equal(instant.status,'same')
  const [year,archived,day]=row.pillars.split(' ')
  const column=row.profile==='civil_00'?'civil_pillars':'solar_pillars'
  const expected=reference[column].split(' ')[1]
  const sky=instant.reference.pillar,table=instant.table.pillar,wall=selected.table.pillar
  assert.equal(selected.table.yearPillar,year)
  assert.equal(archived,wall)
  if(row.profile==='civil_00')assert.equal(wall,run.wallTable.pillar)
  assert.equal(expected,sky)
  assert.equal(reference.utc,run.utcFrom)
  assert.equal(terms[Math.floor(((Number(reference.sun_deg)-315+360)%360)/30)],instant.table.term)
  const changed=archived!==table
  count.wallMatches+=Number(wall===archived)
  count.instantMatches+=Number(!changed)
  count.skyfieldMatches+=Number(sky===expected)
  const one=monthReading(day,archived)
  const two=monthReading(day,table)
  if(changed){
    count.changed++
    count.roleChanged+=Number(one.role!==two.role)
    count.mainChanged+=Number(one.hidden[0].label!==two.hidden[0].label)
    count.pairSetChanged+=Number(one.interactions.join()!==two.interactions.join())
    hist[row.id]=(hist[row.id]||0)+1
    affected.add(key(row))
  }
  lines.push([row.id,row.time,row.side,row.profile,row.utc,row.bazi_clock,archived,wall,table,sky,changed,day,one.role,two.role,i+1,reference.n].join(','))
}
count.localMinutes=local.size
assert.deepEqual(hist,{'FPX-049':240,'FPX-053':240})
assert.equal(count.localMinutes,1320)
assert.equal(affected.size,240)
assert.equal(count.wallMatches,5280)
assert.equal(count.skyfieldMatches,5280)
assert.equal(count.instantMatches,4800)
assert.equal(count.changed,480)
save('recheck.csv',lines.join('\n')+'\n')
save('recheck.json',JSON.stringify({inputs:digests,counts:count,affectedOccurrences:affected.size,byCase:hist},null,2)+'\n')
console.log(count)
