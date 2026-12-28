// From a FatePal checkout: node experiments/ziwei-six/run.mjs . lights-emperor
// A chart and all native results are recomputed from the CSV dates and ordinary inputs.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {load,ids,pending,special,fixed,raw,positions,toBranches,digest,resultText,
        verifyTerms,detectZiweiPatterns,explainZiweiPattern,yearKey} from './kit.mjs'
import {prove} from './proof.mjs'

const {chart,version}=await load('src/index.mjs')
const {ziweiRuleEvidence}=await load('src/ziwei-evidence.mjs')
const [head,...lines]=readFileSync(new URL('./minutes.csv',import.meta.url),'utf8').trim().split(/\r?\n/)
assert.equal(head,'rule,date,earlier,later')
const entries=lines.map(line=>{
  const [id,date,earlier,later,...extra]=line.split(',')
  assert.equal(extra.length,0)
  return {id,date,earlier,later}
})
assert.deepEqual(entries.map(x=>x.id).sort(),[...ids,special].sort())

const pointer=(doc,path)=>path.slice(1).split('/').reduce((x,k)=>{
  const key=k.replaceAll('~1','/').replaceAll('~0','~')
  assert(Object.hasOwn(x,key))
  return x[key]
},doc)
function side(id,date,time){
  const input={date,time,...fixed}
  const report=chart(input)
  const doc=raw(input)
  const p=positions(doc)
  assert.equal(doc.timing.placementDate,date)
  assert.equal(doc.timing.instant,report.summary.instant)
  const direct=detectZiweiPatterns(doc)
  assert.deepEqual([...direct.pending].sort(),pending)
  const six={}
  for(const k of ids){
    const native=verifyTerms(doc,p,k)
    const item=report.systems.ziwei.patterns.find(r=>r.id===k)
    assert.deepEqual(item,native)
    assert.equal(native.status,'miss')
    assert(!direct.matches.includes(k))
    six[k]=native.status
  }
  const data=ziweiRuleEvidence(report,id)
  assert.deepEqual(data.observationKeys,[])
  assert.deepEqual(data.rule,explainZiweiPattern(doc,id))
  assert.deepEqual(data.rule,report.systems.ziwei.patterns.find(r=>r.id===id))
  for(const field of data.fields)assert.deepEqual(pointer(doc,field.pointer),field.value)
  const anchorPaths=['/lifePalaceIndex','/bodyPalaceIndex']
  const sites=toBranches(p)
  for(const i of new Set(Object.keys(sites).map(k=>p[k]))){
    anchorPaths.push('/palaces/'+i+'/branch')
  }
  const anchors=anchorPaths.map(path=>({pointer:path,value:pointer(doc,path)}))
  return {input,utc:doc.timing.instant,lunar:doc.lunar,year_key:yearKey(date,doc.timing.hourIndex),
          positions:sites,body_clear:p.clear,six,root_document:doc.profile,root_sha256:digest(resultText(doc)),
          rule:data.rule,fields:data.fields,additional_anchor_fields:anchors}
}
function example({id,date,earlier,later}){
  const a=side(id,date,earlier),b=side(id,date,later)
  assert.equal(Date.parse(b.utc)-Date.parse(a.utc),60000)
  assert.deepEqual(Object.keys(a.input).filter(k=>a.input[k]!==b.input[k]),['time'])
  const statuses=[a.rule.status,b.rule.status]
  assert.deepEqual(statuses,id===special?['matched','miss']:['miss','miss'])
  const marks=x=>x.rule.checks.children.map(c=>c.status==='matched'?'1':'0').join('')
  return {id,name:a.rule.name,date,earlier,later,statuses,top_level_checks:[marks(a),marks(b)],sides:[a,b]}
}
const which=process.argv[3]
if(which==='--proof'){
  process.stdout.write(resultText(prove()))
}else if(which&&which!=='--all'){
  const entry=entries.find(x=>x.id===which)
  if(!entry)throw RangeError('Choose '+[...ids,special].join(', '))
  process.stdout.write(resultText(example(entry)))
}else{
  const examples=entries.map(example)
  const compact=examples.map(({sides,...rest})=>rest)
  const count=examples.flatMap(x=>x.sides).reduce((n,x)=>n+x.fields.length,0)
  const result={version,profile:examples[0].sides[0].rule.profile,fixed,
                constrained_rules:ids.length,positive_controls:[special],inputs:examples.length*2,
                verified_native_pointers:count,examples:which==='--all'?examples:compact}
  process.stdout.write(resultText(result))
}
