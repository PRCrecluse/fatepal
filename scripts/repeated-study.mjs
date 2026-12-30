// SPDX-License-Identifier: MIT
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
export const tag = 'repeated-time-v1.0.0'
export const stem = 'FatePal-Repeated-Time-1.0.0'
export const project = 'https://github.com/PRCrecluse/fatepal'
export const root = 'https://prcrecluse.github.io/fatepal/'
export const kit = project + '/releases/download/' + tag + '/' + stem + '.zip'
export const sourceURL = project + '/tree/' + tag + '/experiments/repeated-time'
export const license = 'https://creativecommons.org/licenses/by/4.0/'
export const version = '1.0.0'
export const category = 'repeated-time/'
export const digest = raw => createHash('sha256').update(raw).digest('hex')
export const location = new URL('../experiments/repeated-time/data/',import.meta.url)
export const read = name => readFileSync(new URL(name,location),'utf8')
export const summary = JSON.parse(read('summary.json'))
export const checks = JSON.parse(read('checks.json'))
const jsonl = name => read(name + '.jsonl').trim().split('\n').map(JSON.parse)
export const windows = jsonl('windows')
const results = jsonl('comparisons')
const output = jsonl('readings')
const paired = read('reference.csv').trim().split('\n').slice(1).map(s=>s.split(','))
const checked = read('comparison.csv').trim().split('\n').slice(1).map(s=>s.split(','))
for (const [name,sha] of Object.entries(checks.table_hashes)) assert.equal(digest(read(name)),sha)
assert.equal(digest(readFileSync(new URL('../data/pairs.jsonl',import.meta.url))),summary.input_sha256)
assert.equal(windows.length,24)
assert.equal(results.length,2640)
assert.equal(paired.length,2640)
assert.equal(checked.length,5280)
assert.equal(output.length,5280)
const start = new Set(windows.map(w=>w.zone))
export const zones = [...start]
assert.equal(zones.length,6)
export const signs = ['Leo','Virgo','Aquarius','Pisces']
export const kinds = ['.','B','E','T']
export const languages = ['en','zh']
export const clocks = ['civil_00','solar_00']
export const first = '#repeat=FPX-050-0130-solar_00'
export const presets = [
  '#repeat=FPX-050-0130-solar_00', '#repeat=FPX-061-0250-solar_00',
  '#repeat=FPX-065-0145-civil_00', '#repeat=FPX-049-0130-solar_00',
]
export function pack() {
  const flags = [], charts = []
  const push = (list,key) => {
    let ix = list.indexOf(key)
    if (ix<0) ix=list.push(key)-1
    return ix
  }
  let m=0
  const events=windows.map(w=>{
    const tables=[]
    for(let i=0;i<w.minutes;i++,m++){
      const time=results[2*m].time
      const common=[]
      assert.equal(results[2*m].id,w.id)
      if(i===0)assert.equal(time,w.first)
      if(i===w.minutes-1)assert.equal(time,w.last)
      const versions=clocks.map((profile,j)=>{
        const current=results[2*m+j]
        assert.deepEqual([current.profile,current.id,current.time],[profile,w.id,time])
        const reports=[0,1].map(k=>{
          const index=4*m+2*j+k
          const r=output[index],ref=paired[2*m+k],status=checked[index]
          const side=k?'B':'A'
          assert.deepEqual([r.id,r.time,r.profile,r.side],[w.id,time,profile,side])
          assert.deepEqual(ref.slice(0,4),[w.id,time,side,w.date])
          assert.deepEqual(status.slice(0,4),[w.id,time,profile,side])
          assert.deepEqual([r.date,r.bazi_clock.slice(0,10),r.ziwei_clock.slice(0,10),r.placement_date],Array(4).fill(w.date))
          assert.equal(ref[6],r.utc)
          assert.ok(signs.includes(r.rising))
          const commonFields=[r.utc,r.ascendant,signs.indexOf(r.rising),r.midheaven]
          if(j===0) common.push(commonFields)
          else assert.deepEqual(common[k],commonFields)
          const record=push(charts,[r.pillars,r.life,r.body].join('|'))
          const expected=ref[12+j].split(' ')[1]
          const month=r.pillars.split(' ')[1]
          const term=expected!==month
          assert.equal(status[4],term?'month':'')
          assert.equal(term,['FPX-049','FPX-053'].includes(w.id))
          return [r.bazi_clock.slice(11),r.ziwei_clock.slice(11),record,term?expected:'']
        })
        const codes=languages.map(lang=>{
          const key=current[lang+'_chapters']
          assert.equal(key.length,39)
          assert.ok([...key].every(v=>kinds.includes(v)))
          return push(flags,key)
        })
        return [reports,codes]
      })
      tables.push([time, common, versions])
    }
    return {...w, rows:tables}
  })
  assert.equal(m,1320)
  return {version,events,flags,charts,chapters:summary.chapters,clocks}
}
export const links = {
  hko:'https://www.hko.gov.hk/en/gts/time/24solarterms.htm',
  time:'https://docs.python.org/3/library/zoneinfo.html',
  data:'https://www.iana.org/time-zones',
  astro:'https://rhodesmill.org/skyfield/positions.html',
}
