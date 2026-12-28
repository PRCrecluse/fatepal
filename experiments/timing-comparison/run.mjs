// MIT. Fixed synthetic questions only. Compare native replies and explicitly labelled derivations.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, realpathSync } from 'node:fs'
import { isAbsolute, join } from 'node:path'
import { verify } from '../stdio-comparison/stdio.mjs'
import { connect, options } from './stdio.mjs'
import { checkStart, crossChart, layers, minuteCheck, receipt, roles, rounded } from './proof.mjs'

const root = realpathSync(new URL('../../',import.meta.url))
const eq = assert.deepStrictEqual
const hash = (base,file) => createHash('sha256')
  .update(readFileSync(join(base,file),'utf8').replaceAll('\r\n','\n')).digest('hex')
const commit = '610e1ede20f245992b64cdfe11660e7d6a124d74'
const left = { date:'1995-06-15',time:'09:37',offset:8,gender:'female',
  longitude:120,latitude:30,solar:false,midnight:false }
const right = { ...left,time:'13:37' }
const clock = { date:'2002-12-01',time:'13:00:00',offset:8 }
const target = { ...clock,transit:'Sun',natal:'Jupiter',aspect:'conjunction',orb:6 }
const dateTime = (v) => v.date+'T'+v.time+(v.time.length===5?':00':'')+'+08:00'
const zi = (v) => ({ datetime:dateTime(v),gender:'female',clock:'civil',dayBoundary:'zi-23',longitude:120,leapMonth:'split-halves' })
function bz(v) {
  const [year,month,day] = v.date.split('-').map(Number)
  const [hour,minute,second=0] = v.time.split(':').map(Number)
  return { year,month,day,hour,minute,second,gender:'female',longitude:120,timezone:8,dstOffset:0,
    dayBoundaryMode:'ZI_HOUR_23',enableTrueSolarTime:false }
}
function inventory(server) {
  const fields = {}
  for (const {name,inputSchema:s} of server.tools) {
    fields[name] = Object.keys(s.properties??{}).map(k=>k+(s.required?.includes(k)?'':'?')).join(' ')
  }
  return { server:server.info,fields }
}
async function ask(server,name,args) {
  return (await server.call(name,args)).data
}
async function study(f,name,args) {
  const {data,text} = await f.call('local_'+name,args)
  eq([data.profile,data.tool,data.language,data.clocksIncluded],
    ['fatepal-local-timing/1','local_'+name,args.language??'en',!!args.includeClocks])
  if (!args.includeClocks) {
    const encoded = JSON.stringify([text,data])
    assert(!/\d{4}[-/年]\d{1,2}[-/月]\d{1,2}|\d{1,2}:\d{2}/u.test(encoded))
    // In the birth-second result, "hour" holds a stem-branch pair, never a wall-clock time.
    const safe=name==='bazi_seconds' ? encoded.replace(/"hour":"[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]"/gu,'') : encoded
    assert(!/"(?:date|time|offset|hour|longitude|latitude|gender|onset|birthUtc|jieUtc|startYear|endYear|targetUtc|engineDaYun)":/.test(safe))
    if (name==='bazi_seconds') assert(!/"(?:utc|clock|intervalSeconds|receipt)":/.test(safe))
  }
  return {view:data.study,text}
}

let stage = 'versions'
async function branches(f,o,branches) {
  const upstream = async (args) => (await ask(o,'detect_bazi_interactions',args)).interactions
  const original = await upstream(branches)
  const { branchStudy:b } = (await study(f,'branch_interactions',{branches})).view
  eq(b.interactions,original)
  eq(Object.values(b.indices).flat().sort((x,y)=>x-y),original.map((_,i)=>i))
  for (const [i,r] of original.entries()) {
    const contexts = r.pillars.filter(k=>k==='annual'||k==='dayun')
    const key = contexts.length===2?'joint':contexts[0]??'natal'
    assert(b.indices[key].includes(i))
  }
  if (branches.annualBranch && branches.dayunBranch) {
    const {annualBranch,dayunBranch,...natal} = branches
    eq(await upstream(natal),b.indices.natal.map(i=>original[i]))
  }
  for (const role of ['annual','dayun']) {
    const reduced = { ...branches }, key = role+'Branch'
    if (!(key in reduced)) { assert(!b.without[role]); continue }
    delete reduced[key]
    const kept = await upstream(reduced)
    eq(kept,original.filter(row=>!row.pillars.includes(role)))
    eq(b.without[role],{retained:kept.length,removed:original.length-kept.length})
  }
  return b
}

async function birthMinute(f,o,birth) {
  const check=async (input,includeClocks,language='en')=>
    (await study(f,'bazi_seconds',{birth:input,includeClocks,language})).view.precision
  const minute=await check(birth,true,'zh-CN')
  const masked=await check(birth,false,'zh-TW')
  const pairs=[]
  for (let second=0;second<60;second++) {
    const input={...birth,time:birth.time+':'+String(second).padStart(2,'0')}
    const native=(await ask(o,'calculate_bazi_chart',bz(input))).chart
    const exact=await check(input,true)
    if (second===1) {
      const brief=await check(input,false)
      const {utc,clock,onset,intervalSeconds,jieUtc,...safe}=exact.sample
      eq(brief.sample,safe)
      assert(!('engineDaYun' in brief) && !('receipt' in brief))
    }
    pairs.push({native,exact})
  }
  return minuteCheck(birth,minute,pairs,masked)
}

async function run(f,o) {
  const result = {
    source:{ openfateCommit:commit,options },
    tools:{ openfate:inventory(o),fatepal:inventory(f) },
    fixture:{ left,right,target },
  }
  stage='one target in three languages'
  const args = {left,right,target}
  const full = (await study(f,'timing_report',{...args,includeClocks:true})).view
  const heads = { en:'Date study','zh-CN':'日期对照','zh-TW':'日期對照' }
  let standard
  for (const [language,header] of Object.entries(heads)) {
    const {view,text} = await study(f,'timing_report',{...args,language})
    assert(text.includes(header) && text.includes('辛亥') && text.includes('癸未'))
    if (standard) eq(view,standard)
    else standard=view
    eq(view.equal,full.equal)
  }
  eq(full.equal,{pillars:false,firstCycle:true,singlePhase:false,monthlyIndex:false,monthlyCarriers:true,
    aspect:true,inOrb:true,inOrbPhase:false})
  const narrow = (await study(f,'timing_report',{...args,target:{...target,orb:0.01}})).view
  eq([narrow.equal.inOrb,narrow.equal.inOrbPhase],[false,null])
  result.sameAtSix = full.equal
  result.languages = Object.keys(heads)

  stage='target clock and geocentric Sun'
  const bare = async (time) => ask(o,'calculate_western_natal_chart',{datetime:dateTime({...clock,time})})
  const transit = await bare('13:00:00'), next = await bare('13:01:00')
  const h = await ask(f,'local_compare_houses',{input:{datetime:dateTime(clock)}})
  eq(h.mode,'geocentric')
  eq(h.chart.positions,transit.positions.map(({body,longitude,sign,house})=>({body,longitude,sign,house})))
  assert(transit.positions.every(p=>p.house===null))
  eq(transit.instant,'2002-12-01T05:00:00.000Z')
  result.sun = { utc:transit.instant,longitude:rounded(transit.positions[0].longitude),
    speedDegPerDay:rounded(transit.positions[0].speedDegPerDay),oneMinuteLater:rounded(next.positions[0].longitude),
    matchingGeocentricPositions:h.chart.positions.length }

  stage='lunar inputs and transformation carriers'
  const calendar = await ask(o,'calculate_ziwei_chart',zi(clock))
  const carriers = {}
  // Separate synthetic years expose the engine's stem table as natal transformations.
  // Only their carrier names are reused. Their own star locations play no part.
  for (const [stem,year] of Object.entries({乙:1995,丁:1997,己:1999,辛:2001,壬:2002})) {
    const doc = year===2002 ? calendar :
      await ask(o,'calculate_ziwei_chart',zi({...left,date:year+'-06-15'}))
    eq(doc.lunar.year,year)
    carriers[stem]=doc.transformations.map(r=>[r.type,r.star])
  }
  result.lunar = { target:calendar.lunar, pairIndex:calendar.lunar.month-1, carriers }
  stage='annual cutoff at UTC+08:00'
  const boundary = []
  for (const time of ['08:24:04','08:24:05']) {
    const {chart} = await ask(o,'calculate_bazi_chart',bz({date:'2002-02-04',time}))
    boundary.push([time,chart.pillars.year.ganZhi])
  }
  eq(boundary,[['08:24:04','辛巳'],['08:24:05','壬午']])
  result.liChun = {date:'2002-02-04',offset:8,boundary}

  for (const [side,input] of Object.entries({left,right})) {
    stage=side+' onset, year and table'
    const source = (await ask(o,'calculate_bazi_chart',bz(input))).chart
    eq(Date.parse(source.daYun.timing.birthUtc),Date.parse(dateTime(input)))
    const chart = await ask(f,'local_chart',{input,includeCycle:true})
    const luck = async (query,flags={includeClocks:true}) =>
      (await study(f,'luck_cycle',{input,query:{...query,termOffset:8},...flags})).view.bazi
    const query = {date:target.date,time:target.time}
    const both = await luck(query,{includeTable:true,includeClocks:true})
    const {engineDaYun,table,...regular} = both
    eq(engineDaYun,source.daYun)
    eq(table.rows,source.daYun.cycles)
    eq(table.isForward,source.daYun.isForward)
    eq(regular,full[side].bazi)
    eq(regular,await luck(query))
    const partial = await luck(query,{includeTable:true})
    eq(partial.table.rows,source.daYun.cycles.map(({startYear,endYear,...rest})=>rest))
    assert(!('engineDaYun' in partial))
    const year = await luck({year:2002})
    const day = await luck({date:source.daYun.startDate.slice(0,10)})
    const bazi = receipt(source,full[side],year,day,chart)
    eq(bazi.onset,side==='left'?'2002-12-17 09:37:00':'2002-11-27 13:37:00')
    eq(bazi.phase,side==='left'?'BEFORE_ONSET':'ACTIVE')

    stage=side+' branch roles'
    const branchesInput = Object.fromEntries(['year','month','day','hour'].map(k=>[k+'Branch',source.pillars[k].branch]))
    branchesInput.annualBranch='午'
    if (bazi.phase==='ACTIVE') branchesInput.dayunBranch='未'
    const roleView = await branches(f,o,branchesInput)
    const active = regular.segments[0]
    if (side==='right') {
      eq(active.relations,roles(roleView.interactions))
      eq(active.interactionInput,branchesInput)
      eq(roleView.interactions.length,9)
    } else eq(active.relations,null)
    const branchCheck = { input:branchesInput,ids:roleView.interactions.map(x=>x.id),indices:roleView.indices,
      without:roleView.without,activeSegmentIncludesRelations:active.relations!==null }

    stage=side+' Zi Wei positions'
    const raw = await ask(o,'calculate_ziwei_chart',zi(input))
    const layer = (await study(f,'ziwei_timing',{input,date:target.date,includeClocks:true})).view.ziwei
    eq(layer,full[side].ziwei)
    const ziwei = layers(raw,calendar,carriers,layer)
    eq(ziwei.layers.monthly,[side==='left'?2:4,'辛亥'])

    stage=side+' natal and transit longitudes'
    const natal = await ask(o,'calculate_western_natal_chart',{
      datetime:dateTime(input),longitude:120,latitude:30,houseSystem:'whole-sign',orb:6,
    })
    eq(natal.instant,raw.timing.instant)
    eq(Date.parse(natal.instant),Date.parse(dateTime(input)))
    const aspects = async (target,options) =>
      (await study(f,'transit_aspects',{input,target,...options})).view.western
    eq(await aspects(target,{includeClocks:true}),full[side].western)
    const rows=[]
    for (let start=0;start<120;start+=12) {
      const page=await aspects(clock,{start,size:12})
      eq([page.start,page.next,page.rows.length],[start,start===108?null:start+12,12])
      rows.push(...page.rows)
    }
    const western = crossChart(natal,transit,next,full[side].western,narrow[side].western.rows[0],rows)
    result[side] = { bazi,branchCheck,ziwei,western }
  }

  stage='omitted hour and second precision'
  const bareBranches = await branches(f,o,{yearBranch:'亥',monthBranch:'午',dayBranch:'丑'})
  eq(bareBranches.supplied,['year','month','day'])
  result.omittedHour = bareBranches.interactions.map(r=>r.id)
  const second = (await ask(o,'calculate_bazi_chart',{...bz(left),second:1})).chart.daYun
  checkStart(second)
  const invalid = await f.invalid('local_luck_cycle',{
    input:{...left,time:'09:37:01'},query:{year:2002,termOffset:8},
  })
  eq([second.timing.intervalSeconds,second.timing.sourceRemainderSeconds,second.startDate],
    [1945439,29,'2002-12-17 08:37:01'])
  const birth={...left,time:'09:37:01'}
  const timingInvalid=await f.invalid('local_timing_report',{left:birth,right,target})
  const {precision}= (await study(f,'bazi_seconds',{birth,includeClocks:true})).view
  eq(precision.engineDaYun,second)

  stage='three-system form'
  const form=await import('../../web/date-study/data.mjs')
  const example=form.preset()
  const values=form.evaluate(example)
  eq([values.left,values.right,values.target],[left,right,target])
  eq(JSON.parse(JSON.stringify(values.data)),full)
  for (const field of ['a','b']) {
    assert.throws(()=>form.evaluate({...example,[field]:birth.time}),
      e=>e instanceof form.EntryError && e.key==='time' && e.field===field)
  }
  result.birthSecond = { time:birth.time, openfate:{intervalSeconds:second.timing.intervalSeconds,
    remainder:second.timing.sourceRemainderSeconds,onset:second.startDate},
    localLuckCycleError:invalid,localTimingReportError:timingInvalid,formBirthUnit:'minute',
    localBaziSeconds:{engineDaYunMatches:true,onset:precision.sample.onset} }

  stage='sixty birth seconds in one hour pillar'
  const ordinary=await birthMinute(f,o,left)
  eq(ordinary.runs.map(r=>r.fromSecond),[0,1,31])
  eq(ordinary.runs[1].firstOnset,second.startDate)
  eq(ordinary.runs[0].firstOnset,result.left.bazi.onset)
  stage='sixty birth seconds across Li Chun'
  const atTerm=await birthMinute(f,o,{...left,date:'2002-02-04',time:'08:24'})
  eq(atTerm.runs.map(r=>r.fromSecond),[0,5,35])
  eq(atTerm.runs.map(r=>r.isForward),[true,false,false])
  result.birthMinutes={ordinary,atTerm}

  stage='unadvertised target argument'
  const extra = {targetDate:target.date}
  for (const {name,inputSchema} of o.tools.filter(t=>t.name.startsWith('calculate_'))) {
    assert(!Object.hasOwn(inputSchema.properties,'targetDate'), name)
  }
  eq(await ask(o,'calculate_bazi_chart',{...bz(left),...extra}),await ask(o,'calculate_bazi_chart',bz(left)))
  await o.call('calculate_ziwei_chart',{...zi(left),...extra},true)
  await o.call('calculate_western_natal_chart',{datetime:dateTime(left),...extra},true)
  result.undeclaredTargetDate = { bazi:'same response',ziwei:'isError',western:'isError' }
  result.tools.openfate.asked = [...o.asked].sort()
  result.tools.fatepal.asked = [...f.asked].sort()
  return result
}

async function main() {
  const [folder,mode,...rest] = process.argv.slice(2)
  assert(folder && isAbsolute(folder) && [undefined,'--json','--sources'].includes(mode) && !rest.length)
  const other = realpathSync(folder)
  const versions = verify(root,other)
  eq(versions.openfate.version,'0.8.0')
  const table = 'vendor/iztro/lib/data/heavenlyStems.js'
  eq(hash(root,'vendor/openfate/ziwei-engine/'+table),hash(other,'engines/ziwei/'+table))
  if (mode==='--sources') {
    const files = ['package-lock.json','src/local-mcp.mjs','src/local-tools.mjs','src/local-date-study.mjs',
      'web/date-study/data.mjs','src/branch-interactions.mjs','src/bazi-second.mjs','src/local-bazi-seconds.mjs','src/date-study.mjs','src/date-study-text.mjs',
      'src/luck-cycle.mjs','src/ziwei-timing.mjs','src/transit-aspects.mjs','vendor/openfate/ziwei-engine/'+table]
    const fatepal = Object.fromEntries(files.map(file=>[file,hash(root,file)]))
    console.log(JSON.stringify({openfateCommit:commit,versions,fatepal},null,2))
    return
  }
  stage='network permission controls'
  assert(process.allowedNodeEnvironmentFlags.has('--allow-net'))
  stage='stdio initialization'
  const f = await connect(root,false)
  let actual
  try {
    const o = await connect(other,true)
    try {
      eq([f.info.version,o.info.version],[versions.fatepal.version,versions.openfate.version])
      actual = await run(f,o)
    } finally { await o.close() }
  } finally { await f.close() }
  if (mode==='--json') console.log(JSON.stringify(actual,null,2))
  else {
    stage='recorded observations'
    eq(actual,JSON.parse(readFileSync(new URL('observations.json',import.meta.url),'utf8')))
    console.log('Verified both synthetic clocks, 120 birth seconds, onset receipts, branch roles, 40 Zi Wei marks and 240 cross-chart pairs.')
  }
}

main().catch(()=>{
  console.error('Comparison stopped at '+stage+'. Use trusted compiled copies, Node with network restrictions available and the documented absolute path.')
  process.exitCode=1
})
