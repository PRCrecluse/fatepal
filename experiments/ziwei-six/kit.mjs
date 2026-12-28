// Read the unmodified Zi Wei engine and FatePal release, without installing any dependencies.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {resolve,join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
export const root=resolve(process.argv[2] || '.')
const req=createRequire(join(root,'package.json'))
const base='vendor/openfate/ziwei-engine/'
export const read=(path)=>readFileSync(join(root,path))
export const parse=(path)=>JSON.parse(read(path))
export const digest=(bytes)=>createHash('sha256').update(bytes).digest('hex')
export const load=(file)=>import(pathToFileURL(join(root,file)).href)
export const engine=(file)=>req('./'+base+file)
export const {natal}=engine('src/chart.cjs')
export const {rules,empty}=engine('src/pattern-rules.cjs')
export const {detectZiweiPatterns,explainZiweiPattern}=engine('src/patterns.cjs')
export const {getLuYangTuoMaIndex}=engine('vendor/iztro/lib/star/location.js')
export const {getHeavenlyStemAndEarthlyBranchBySolarDate}=req('lunar-lite')
export const fixed=parse('experiments/pattern-coverage/summary.json').fixed
assert.deepEqual(fixed,{gender:'female',offset:8,longitude:120,latitude:30,solar:false,midnight:true})
assert.equal(parse('package.json').version,'1.5.0')
export const ids=['horse-and-blade','lights-emperor','shade-seal-body','wealth-prison','wealth-seal-lu','wealth-shade-seal']
export const pending=['return-in-glory','water-stars']
export const special='blade-at-noon'
export const branches='寅卯辰巳午未申酉戌亥子丑'
export const mod=k=>(k%12+12)%12
export const P=(p,k)=>branches[p[k]]
export const starNames=['紫微','天府','太陽','太陰','天相','天梁','武曲','廉貞','祿存','天馬','擎羊']
export const cols=['命','身','田宅','財帛',...starNames]
export const pad=n=>String(n).padStart(2,'0')
export const civil=(date,t)=>({date,time:pad(Math.floor(t/60))+':'+pad(t%60),...fixed})
export function raw(input) {
  const mins=Math.abs(Math.round(input.offset*60))
  const utc=(input.offset<0?'-':'+')+pad(Math.floor(mins/60))+':'+pad(mins%60)
  return natal({datetime:input.date+'T'+input.time+':00'+utc,gender:input.gender,longitude:input.longitude,
                clock:input.solar?'apparent-solar':'civil',dayBoundary:input.midnight?'midnight':'zi-23'})
}
export function yearKey(date,t) {
  return getHeavenlyStemAndEarthlyBranchBySolarDate(date,t,{year:'normal'}).yearly.join('')
}
export function annual(key) {
  const {luIndex,maIndex,yangIndex}=getLuYangTuoMaIndex(...key)
  return {祿存:luIndex,天馬:maIndex,擎羊:yangIndex}
}
// These are necessary positional invariants. A tuple is never passed off as a natal chart.
export function projection(z,life,delta,year,clear){
  const f=mod(-z)
  return {命:life,身:mod(life+delta),田宅:mod(life+3),財帛:mod(life+8),紫微:z,天府:f,
          太陽:mod(z-3),太陰:mod(f+1),武曲:mod(z-4),廉貞:mod(z-8),天相:mod(f+4),天梁:mod(f+5),...year,clear}
}
export function positions(c){
  const p={命:c.lifePalaceIndex,身:c.bodyPalaceIndex,clear:true}
  for(const [i,palace] of c.palaces.entries()){
    assert.equal(palace.index,i)
    assert.equal(palace.branch,branches[i])
    if(palace.name==='田宅'||palace.name==='財帛')p[palace.name]=i
    for(const field of ['majorStars','minorStars','auxiliaryStars']){
      for(const star of palace[field]){
        if(empty.includes(star.name)&&p.身===i)p.clear=false
        if(!starNames.includes(star.name))continue
        assert(!Object.hasOwn(p,star.name),star.name)
        p[star.name]=i
      }
    }
  }
  const key=yearKey(c.timing.placementDate,c.timing.hourIndex)
  const delta=mod(p.身-p.命)
  assert.equal(delta,mod(2*c.timing.hourIndex))
  assert.deepEqual(p,projection(p.紫微,p.命,delta,annual(key),p.clear))
  return p
}
export const outside=(p,star)=>[4,6,8].includes(mod(p[star]-p.身))
export const adjacent=(p,center,star)=>[1,11].includes(mod(p[star]-p[center]))
export function flanks(p,center,a,b){
  return adjacent(p,center,a)&&adjacent(p,center,b)&&p[a]!==p[b]
}
// Direct, deliberately small definitions used only to verify subexpressions against the engine.
export const terms={
  'horse-and-blade':p=>[p.天馬===p.命,p.擎羊===p.命],
  'lights-emperor':p=>[p.紫微===p.命,flanks(p,'命','太陽','太陰')],
  'shade-seal-body':p=>[p.身===p.田宅,outside(p,'天梁')&&outside(p,'天相'),p.clear],
  'wealth-prison':p=>[p.命===p.武曲&&p.命===p.廉貞,p.身===p.武曲&&p.身===p.廉貞],
  'wealth-seal-lu':p=>[[p.命,p.財帛].includes(p.祿存),flanks(p,'祿存','天梁','天相')],
  'wealth-shade-seal':p=>[[p.命,p.田宅].includes(p.天相),flanks(p,'天相','武曲','天梁')],
}
export function verifyTerms(c,p,id){
  const result=explainZiweiPattern(c,id)
  const checks=terms[id](p)
  assert.deepEqual(checks,result.checks.children.map(q=>q.status==='matched'))
  assert.equal(result.status,(id==='wealth-prison'?checks.some(Boolean):checks.every(Boolean))?'matched':'miss')
  return result
}
export const toBranches=p=>Object.fromEntries(cols.map(k=>[k,P(p,k)]))
export const resultText=(r)=>JSON.stringify(r,null,2)+'\n'
