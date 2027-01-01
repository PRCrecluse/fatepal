// SPDX-License-Identifier: MIT
// Minimal local producer for the two derived tables. All probes are UTC instants.
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { dayPillars, monthReading, monthAtInstant } from '../../src/solar-months.mjs'

const source=new URL('../../experiments/solar-months/boundaries.csv',import.meta.url)
const lines=readFileSync(source,'utf8').trimEnd().split('\n').slice(1)
const iso=t=>new Date(t).toISOString().replace('.000Z','Z')
const row=value=>process.stdout.write(JSON.stringify(value)+'\n')
function probes() {
  const seen=new Set()
  for(const line of lines) {
    const [year,n,,,,,,primary,,reference]=line.split(',')
    if(!reference)continue
    const a=Date.parse(primary),b=Date.parse(reference)
    const minutes=new Set([Math.floor(a/60000),Math.floor(b/60000)])
    for(const minute of Array.from(minutes).sort((x,y)=>x-y)) {
      assert(!seen.has(minute))
      seen.add(minute)
      for(let s=0;s<60;s++) {
        const ms=minute*60000+s*1000
        const utc=iso(ms)
        const r=monthAtInstant(utc)
        assert(r.table)
        row({solar_year:+year,month_number:+n,utc,second:s,table_delta_s:(ms-a)/1000,
          sky_delta_cs:(ms-b)/10,table_month:r.table.pillar,skyfield_month:r.reference?.pillar??null,
          status:r.status})
      }
    }
  }
  assert.equal(seen.size,982)
}
function pairs() {
  for(const day of dayPillars)for(const month of dayPillars){
    const a=monthReading(day,month)
    row({day_pillar:day,month_pillar:month,lookup:a.lookup,day_phase:a.day.element,
      month_phase:a.month.element,relation:a.relation,same_polarity:a.samePolarity,
      visible_role:a.role,principal:a.hidden[0].stem,principal_role:a.hidden[0].label,
      hidden_stems:a.hidden.map(x=>x.stem),hidden_roles:a.hidden.map(x=>x.label),
      branch_tests:a.interactions})
  }
}
switch(process.argv[2]){
  case 'seconds': probes(); break
  case 'pillar_pairs': pairs(); break
  default: throw new Error('Choose seconds or pillar_pairs')
}
