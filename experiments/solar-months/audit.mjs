// SPDX-License-Identifier: MIT
// Run without --write to verify the checked-in, birth-data-free results.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import bazi from '@openfate/bazi-engine'
import lunar from 'lunar-javascript'
import { birthDays, checkSolarMinute, dayPillars, monthAtInstant, monthReading, monthsOfYear } from '../../src/solar-months.mjs'

const url=p=>new URL(p,import.meta.url)
const canWrite=process.argv.includes('--write')
const digest=s=>createHash('sha256').update(s).digest('hex')
const read=p=>readFileSync(url(p),'utf8')
function save(p,body) {
  if(canWrite)writeFileSync(url(p),body)
  assert.equal(digest(read(p)),digest(body),p)
}
const edges=read('boundaries.csv').trim().split('\n').slice(1).map(x=>x.split(','))
const stats={days:0,rules:0,pillarPairs:0,branchPairs:0,doubleHits:0,hidden:0,secondaryOrder:[],
  months:0,checkedEdges:0,minuteCrossings:0,minuteSamples:0,timeLabelChanges:0,roundingChanges:0,
  intersection:0,wholeSecondChanges:0,partialReference:0}
const prevTime=Date.UTC(1901,0,1)
for(let ms=prevTime;ms<Date.UTC(2099,0,1);ms+=86400000){
  const t=new Date(ms),date=t.toISOString().slice(0,10)
  const source=lunar.Solar.fromYmdHms(t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate(),23,0,0).getLunar()
  const {days}=birthDays({date,time:'23:00',timeZone:'UTC'})
  assert.equal(days[0].dayPillar,source.getDayInGanZhiExact2(),date)
  assert.equal(days[1].dayPillar,source.getDayInGanZhiExact(),date)
  stats.days++
  stats.rules+=2
}
console.log(stats.rules,'civil day checks')
const pairs=new Set()
const visible=new Map(),hidden=new Set()
for(const d of dayPillars)for(const m of dayPillars){
  const trace=monthReading(d,m)
  const rel=bazi.detectInteractions({month:m[1],day:d[1]})
  const actual=rel.map(r=>r.type)
  assert.deepEqual(trace.interactions,actual)
  assert.equal(trace.role,bazi.calculateTenGod(d[0],m[0]))
  assert.equal(trace.role,lunar.LunarUtil.SHI_SHEN[d[0]+m[0]])
  visible.set(d[0]+m[0],trace.role)
  const ordered=bazi.BRANCH_HIDDEN_STEMS[m[1]].map(x=>x.stem)
  const local=lunar.LunarUtil.ZHI_HIDE_GAN[m[1]]
  assert.equal(ordered[0],local[0])
  assert.deepEqual([...ordered].sort(),[...local].sort())
  if(ordered.join('')!==local.join('')) hidden.add(m[1])
  assert.deepEqual(trace.hidden.map(r=>r.stem),ordered)
  for(const item of trace.hidden) {
    assert.equal(item.label,lunar.LunarUtil.SHI_SHEN[d[0]+item.stem])
    assert.equal(item.main,item.stem===ordered[0])
    stats.hidden++
  }
  stats.pillarPairs++
  pairs.add(d[1]+m[1])
  if (actual.length>1) stats.doubleHits++
}
stats.branchPairs=pairs.size
stats.visibleStemPairs=visible.size
stats.secondaryOrder=[...hidden].sort()
assert.deepEqual(stats.secondaryOrder,['巳'])
const mismatches=['utc_at_second_zero,solar_year,term_id,table_month,reference_month,table_start_utc,reference_start_utc,signed_delta_s']
for(let year=1901;year<=2098;year++){
  for (const r of monthsOfYear({year,timeZone:'Asia/Hong_Kong'}).months){
    const row=edges[stats.months++]
    assert.deepEqual([r.yearPillar,r.pillar,r.start.utc],row.slice(5,8))
    assert.equal(r.start.term,row[2])
    assert.equal(r.start.referenceUtc && Date.parse(r.start.referenceUtc),row[9]?Date.parse(row[9]):null)
    assert.equal(r.start.referenceMinusTableSeconds,row[9]?Number(row[10]):null)
    const table=Date.parse(r.start.utc)
    assert.equal(monthAtInstant(r.start.utc).table.pillar,r.pillar)
    if(!row[9]) continue
    const sky=Date.parse(row[9])
    const lo=Math.min(table,sky),hi=Math.max(table,sky)
    const cut=Math.ceil(lo/60000)*60000
    const display=Math.round(table/60000)!==Math.round(sky/60000)
    const change=cut<hi
    if (display)stats.roundingChanges++
    if (change && display)stats.intersection++
    const affected=Math.ceil(hi/1000)-Math.ceil(lo/1000)
    stats.wholeSecondChanges+=affected
    if(change){
      const label=new Date(cut).toISOString().replace('.000Z','Z')
      const evidence=monthAtInstant(label)
      assert.equal(evidence.status,'different')
      mismatches.push([label,row[0],row[2],evidence.table.pillar,evidence.reference.pillar,row[7],row[9],row[10]].join(','))
      stats.timeLabelChanges++
    }
    const touched=new Set([Math.floor(table/60000),Math.floor(sky/60000)])
    let found=0,partial=false
    for(const minute of touched){
      const t=new Date(minute*60000).toISOString()
      const answer=checkSolarMinute({date:t.slice(0,10),time:t.slice(11,16),timeZone:'UTC'})
      assert.equal(answer.instants,60)
      for(const run of answer.occurrences[0].runs)for(let n=run.from;n<=run.through;n++){
        const ms=minute*60000+n*1000
        const direct=monthAtInstant(new Date(ms).toISOString())
        assert.equal(run.status,direct.status)
        assert.equal(run.table.pillar,direct.table.pillar)
        if(run.status==='table_only') partial=true
        else {
          assert.equal(run.reference.pillar,direct.reference.pillar)
          assert.equal(run.status==='different',ms>=lo && ms<hi)
          if(run.status==='different')found++
        }
        stats.minuteSamples++
      }
      stats.minuteCrossings++
    }
    if(partial)stats.partialReference++
    else assert.equal(found,affected)
    stats.checkedEdges++
  }
}
assert.equal(stats.partialReference,2)
assert.equal(stats.months,2376)
assert.equal(stats.checkedEdges,961)
assert.equal(stats.timeLabelChanges,18)
assert.equal(stats.roundingChanges,19)
assert.equal(stats.intersection,0)
assert.equal(stats.wholeSecondChanges,1004)
save('minute-changes.csv',mismatches.join('\n')+'\n')
save('audit.json',JSON.stringify(stats,null,2)+'\n')
console.log(JSON.stringify(stats))
