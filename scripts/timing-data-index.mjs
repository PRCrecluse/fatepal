// SPDX-License-Identifier: MIT
// Optional offline data refresh. Site builds read the committed index and need no archive.
import {createHash} from 'node:crypto'
import {readFileSync, writeFileSync, statSync} from 'node:fs'
import {resolve, join} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {names,widths,key,restore} from '../web/timing-data/restore.mjs'

const archiveHash='f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684'
const manifestHash='6625bb36deaa79c9aae1cb9e700ae156ced09023f8f07662324977c53e045b2e'
const commit='471acf272f24635fc4481adc9452a7587da2d3a6'
const dest=new URL('../web/timing-data/compact.json',import.meta.url)
const sha=bytes=>createHash('sha256').update(bytes).digest('hex')
const eq=assert.deepStrictEqual
const stars=xs=>xs.map(s=>s.transformation===null ? [s.name] : [s.name,s.transformation])

function pack(data, seen, groups) {
  const [[e],seconds,ziwei,aspects]=groups
  const raw=e.ziwei
  const projection=[raw.lifePalaceIndex,raw.bodyPalaceIndex,raw.palaces.map(p=>[
    p.stem,p.decadeAges[0],stars(p.majorStars),stars(p.minorStars),
  ])]
  const fingerprint=JSON.stringify(projection)
  if (!seen.has(fingerprint)) {
    seen.set(fingerprint,data.palaces.length)
    data.palaces.push(projection)
  }
  const sky=[...e.natal.positions.map(p=>p.longitude),e.natal.angles.ascendant,e.natal.angles.midheaven]
  const cycles=e.cycle_table ? [e.cycle_table[0].start_year,...e.cycle_table.map(d=>d.pair)] : null
  const first=seconds[0]
  const runs=seconds.filter((s,j)=>!j||s.run_index!==seconds[j-1].run_index)
  const clock=[first.jie,first.jie_utc,first.forward,first.interval_seconds,runs.map(s=>[
    s.second,s.years,s.months,s.days,s.hours,s.onset?.slice(0,17) ?? null,s.engine_start_age,
  ])]
  const marks=ziwei.filter((r,j)=>j%4===0).map(r=>[r.seat_index,r.layer_pair,r.state,JSON.parse(r.proof_json)])
  if (!data.fields.length) data.fields=Object.keys(e).filter(name=>
    !['endpoint_id','pair_id','side','ziwei','natal','cycle_table'].includes(name))
  const index=data.rows.length
  eq(e.endpoint_id,key(index).endpoint_id)
  data.rows.push([data.fields.map(k=>e[k]),seen.get(fingerprint),sky,cycles,clock,marks])
  if (e.year_label_matches===false) data.disagreements.push(index)
  if (e.cycle_reason) data.unavailable.push(index)
  for (const a of aspects) {
    if ((Number(a.deviation_deg.toFixed(3))<=6)!==a.in_orb) data.rounding.push([index,a.row_index])
  }
}

export function makeTimingIndex(folder, archive) {
  const bytes=path=>readFileSync(path)
  const dataFile=name=>bytes(join(folder,name))
  eq(sha(bytes(archive)),archiveHash)
  const manifest=dataFile('SHA256SUMS')
  eq(sha(manifest),manifestHash)
  const files={}
  for (const row of manifest.toString().trimEnd().split('\n')) {
    const [,digest,name]=row.match(/^([a-f0-9]{64})  ([a-zA-Z0-9_.-]+)$/)
    eq(sha(dataFile(name)),digest)
    files[name]=digest
  }
  eq(Object.keys(files).length,14)
  const p=JSON.parse(dataFile('provenance.json'))
  eq([p.timing_commit,p.timing_tag,p.version,p.source_status,Object.keys(p.source_sha256).length],
     [commit,'timing-v1.0.0','1.0.0','pinned-checkout',138])
  const data={
    release:'timing-data-v1.0.0',version:p.version,commit,archiveHash,manifestHash,
    archiveBytes:statSync(archive).size,reference:p.reference,licenses:dataFile('attribution.txt').toString(),
    software:dataFile('LICENSE').toString(),files,fields:[],palaces:[],rows:[],disagreements:[],unavailable:[],rounding:[],
  }
  const tables=names.map((name,k)=>{
    const lines=dataFile(name+'.jsonl').toString().trimEnd().split('\n')
    eq(lines.length,p.test_rows[name])
    eq(lines.length,widths[k]*336)
    return lines
  })
  const seen=new Map()
  const slice=i=>tables.map((group,j)=>group.slice(i*widths[j],(i+1)*widths[j]).map(JSON.parse))
  for (let i=0;i<336;i++) pack(data,seen,slice(i))
  eq([data.disagreements.length,data.unavailable.length,data.rounding.length],[10,4,3])
  const json=JSON.stringify(data)+'\n'
  // Compare from the serialized representation, with no source data reused for decoding.
  const decoded=JSON.parse(json)
  for (let i=0;i<336;i++) {
    const source=slice(i), copy=restore(decoded,i)
    for (let table=0;table<names.length;table++) {
      for (let row=0;row<widths[table];row++) eq(copy[table][row],source[table][row])
    }
  }
  return json
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href===import.meta.url) {
  const [folder,archive,mode='--check',...extra]=process.argv.slice(2)
  assert(folder&&archive&&!extra.length&&['--write','--check'].includes(mode),
    'Use node scripts/timing-data-index.mjs DIRECTORY ARCHIVE [--check|--write]')
  const body=makeTimingIndex(resolve(folder),resolve(archive))
  if (mode==='--write') writeFileSync(dest,body)
  else eq(sha(readFileSync(dest)),sha(body))
  console.log(JSON.stringify({rows:67536,indexBytes:Buffer.byteLength(body),sha256:sha(body),mode}))
}
