// A necessary-condition proof for one named profile. Values below are palace indices,
// never substitute charts. Only the unmodified engine assigns a status to a chart.
import assert from 'node:assert/strict'
import {annual,branches,engine,empty,ids,mod,outside,projection,rules,starNames,terms,yearKey} from './kit.mjs'

const range=n=>Array.from({length:n},(_,i)=>i)
const index=range(12)
const labels=engine('vendor/iztro/lib/i18n/locales/zh-TW/star.js').default
const active=Object.fromEntries(ids.map(id=>[id,rules.find(r=>r.id===id)]))

// Use the actual rule trees. The single free Boolean denotes absence of the five
// listed empty stars at Body. Allowing both values can only enlarge the search.
function compile(clause){
  const [op,a,...rest]=clause
  if(op==='and'||op==='or'){
    const nodes=clause.slice(1).map(compile)
    return op==='and'?p=>nodes.every(f=>f(p)):p=>nodes.some(f=>f(p))
  }
  const [center,zone]=a.split(':')
  assert([undefined,'外會'].includes(zone))
  if(op==='same')return p=>p[center]===p[rest[0]]
  if(op==='no-star'){
    assert.equal(a,'身')
    assert.deepEqual(rest,empty)
    return p=>p.clear
  }
  if(op==='all-stars'){
    const offsets=zone==='外會'?[4,6,8]:[0]
    return p=>rest.every(s=>offsets.includes(mod(p[s]-p[center])))
  }
  if(op==='flanks'){
    const [l,r]=rest
    return p=>{
      const left=mod(p[center]-1),right=mod(p[center]+1)
      return (p[l]===left&&p[r]===right)||(p[l]===right&&p[r]===left)
    }
  }
  throw Error('Unexpected predicate '+op)
}

export function prove(){
  for(const name of starNames)assert.equal(Object.values(labels).filter(x=>x===name).length,1)
  for(const name of ['命','身','田宅','財帛'])assert(!Object.values(labels).includes(name))
  const yearTable=range(60).map(i=>{
    const date=(1967+i)+'-06-15'
    const key=yearKey(date,0)
    const names=annual(key)
    assert.equal(names.擎羊,mod(names.祿存+1))
    const byBranch=Object.fromEntries(Object.entries(names).map(([k,v])=>[k,branches[v]]))
    return {date,key,names,byBranch}
  })
  assert.equal(new Set(yearTable.map(v=>v.key)).size,60)
  assert(yearTable.every(({key:[stem,branch]})=>'甲乙丙丁戊己庚辛壬癸'.indexOf(stem)%2==='子丑寅卯辰巳午未申酉戌亥'.indexOf(branch)%2))
  const support=k=>[...branches].filter(b=>yearTable.some(y=>y.byBranch[k]===b)).join('')
  const horse=support('天馬'), blade=support('擎羊')
  assert.equal(horse,'寅巳申亥')
  assert.equal(blade,'卯辰午未酉戌子丑')
  assert(![...horse].some(k=>blade.includes(k)))
  const table=Object.fromEntries(ids.map(id=>{
    const [op,...tree]=active[id].tree
    assert.equal(op,id==='wealth-prison'?'or':'and')
    return [id,{operator:op,sub:tree.map(compile),vectors:new Set(),satisfied:0}]
  }))
  const bodyOffsets=[...new Set(index.map(h=>mod(2*h)))]
  assert.deepEqual(bodyOffsets,[0,2,4,6,8,10])
  const geometry=[]
  for(const z of index){
    const p=projection(z,0,0,yearTable[0].names,true)
    const row={z,f:p.天府,sunFromZiwei:mod(p.太陽-z),wuquFromLianzhen:mod(p.武曲-p.廉貞),
               tianliangFromTianxiang:mod(p.天梁-p.天相),wuquFromTianxiang:mod(p.武曲-p.天相)}
    assert.equal(row.sunFromZiwei,9)
    assert.equal(row.wuquFromLianzhen,4)
    assert.equal(row.tianliangFromTianxiang,1)
    assert.equal(row.wuquFromTianxiang%2,0)
    geometry.push(row)
  }
  let tuples=0
  for(const z of index) for(const life of index) for(const delta of bodyOffsets)
    for(const y of yearTable) for(const clear of [false,true]){
      const p=projection(z,life,delta,y.names,clear)
      tuples++
      assert.notEqual(p.身,p.田宅)
      assert(!(outside(p,'天梁')&&outside(p,'天相')))
      for(const id of ids){
        const test=table[id]
        const flags=test.sub.map(check=>check(p))
        // Compare the rule-tree interpretation to separate explicit formulae.
        const expected=terms[id](p)
        assert(flags.length===expected.length&&flags.every((flag,j)=>flag===expected[j]))
        test.vectors.add(flags.map(Number).join(''))
        if(test.operator==='and'?flags.every(Boolean):flags.some(Boolean))test.satisfied++
      }
    }
  assert.equal(tuples,103680)
  const audit=Object.fromEntries(ids.map(id=>{
    const t=table[id]
    assert.equal(t.satisfied,0,id)
    return [id,{name:active[id].name,operator:t.operator,tree:active[id].tree,
                possible_top_level_boolean_vectors_in_superset:[...t.vectors].sort(),
                satisfiable_tuples:t.satisfied,classification:'structurally-unreachable'}]
  }))
  return {profile:'openfate-ziwei-patterns/1',order:branches,
          dimensions:{ziwei:12,life:12,bodyOffsets,years:60,empty_star_clear:[false,true]},
          necessary_condition_tuples:tuples,horse,blade,geometry,rules:audit,
          year_table:yearTable.map(({date,key,byBranch})=>({date,key,...byBranch}))}
}
