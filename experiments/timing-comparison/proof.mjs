// MIT. Reconstruct the fixed checks from values returned by the two stdio servers.
import assert from 'node:assert/strict'
import stemData from '../../vendor/openfate/ziwei-engine/vendor/iztro/lib/data/heavenlyStems.js'
import names from '../../vendor/openfate/ziwei-engine/vendor/iztro/lib/i18n/locales/zh-TW/star.js'

const eq = assert.deepStrictEqual
const close = (a,b) => assert(Number.isFinite(a) && Number.isFinite(b) && Math.abs(a-b) < 1e-8)
export const rounded = (n) => Number(n.toFixed(9))
const modulo = (v,n) => ((v%n)+n)%n
const cycle = (year) => '甲乙丙丁戊己庚辛壬癸'[modulo(year-4,10)] + '子丑寅卯辰巳午未申酉戌亥'[modulo(year-4,12)]
const pair = (v) => v.stem+v.branch
const levels = [...'祿權科忌']

export function point(root,path) {
  assert(path.startsWith('/'))
  return path.slice(1).split('/').reduce((node,s) => {
    const key = s.replaceAll('~1','/').replaceAll('~0','~')
    assert(Object.hasOwn(node,key))
    return node[key]
  },root)
}

// These fixed births use a +08:00 offset on the 4th or 15th. No end-of-month clamp is needed.
export function checkStart(d) {
  const {timing:t,startOffset,startDate} = d
  eq([t.termTimezone,t.conversionPolicy,t.timezoneBasis,t.resolvedOffsetSeconds],
    ['UTC+08:00','THREE_DAYS_PER_YEAR',8,28800])
  const gap=(Date.parse(t.jieUtc)-Date.parse(t.birthUtc))/1000
  eq(t.intervalSeconds,Math.abs(gap))
  if (gap) eq(d.isForward,gap>0)
  eq(t.intervalSeconds%30,t.sourceRemainderSeconds)
  const h = Math.floor(t.intervalSeconds/30)
  const years = Math.floor(h/8640), months = Math.floor(h/720)%12
  const days = Math.floor(h/24)%30, hours = h%24
  eq(startOffset,{years,months,days,hours})
  const wall = new Date(Date.parse(t.birthUtc)+28800000)
  const day=wall.getUTCDate()
  assert([4,15].includes(day))
  wall.setUTCFullYear(wall.getUTCFullYear()+years,wall.getUTCMonth()+months,day+days)
  wall.setUTCHours(wall.getUTCHours()+hours)
  eq(wall.toISOString().slice(0,19).replace('T',' '),startDate)
}

// For these civil fixtures every second is valid, has a known offset and has a full receipt.
// Rebuild the groups solely from independent OpenFate calls. Keep the actual onset per second.
export function minuteCheck(birth, minute, pairs, masked) {
  eq([pairs.length,minute.unit,minute.pillarClock,minute.dayBoundary],[60,'minute','CIVIL_SECOND','ZI_HOUR_23'])
  assert(!('engineDaYun' in minute) && !('samples' in minute))
  const states=[], samples=[]
  for (const [second,{native,exact}] of pairs.entries()) {
    const d=native.daYun, t=d.timing
    const {startDate,startOffset,startAge,isForward,startYear}=d
    const pillars=Object.fromEntries(['year','month','day','hour'].map(k=>[k,native.pillars[k].ganZhi]))
    const firstCycle=d.cycles[0].ganZhi
    const clock=birth.date+'T'+birth.time+':'+String(second).padStart(2,'0')
    eq(t.status,'CALCULATED')
    eq(Date.parse(t.birthUtc),Date.parse(clock+'+08:00'))
    checkStart(d)
    eq(exact.unit,'second')
    eq(exact.engineDaYun,d)
    eq(exact.receipt,t)
    const sample={second,pillars,status:t.status,reason:null,source:'engine',zoneCheck:null,
      firstCycle,startAge,startOffset,jieName:t.jieName,remainder:t.sourceRemainderSeconds,utc:t.birthUtc,
      clock,onset:startDate,intervalSeconds:t.intervalSeconds,jieUtc:t.jieUtc}
    eq(exact.sample,sample)
    samples.push(sample)
    states.push({zoneStatus:null,occurrence:null,status:t.status,reason:null,...pillars,
      jieName:t.jieName,jieUtc:t.jieUtc,isForward,firstCycle,startYear,startAge,...startOffset})
  }
  const counts={seconds:60,instants:new Set(samples.map(v=>v.utc)).size,calculated:60,unavailable:0,
    distinctPillars:new Set(samples.map(v=>JSON.stringify(v.pillars))).size,
    distinctOnsets:new Set(samples.map(v=>v.onset)).size}
  eq(minute.counts,counts)
  eq(masked.counts,counts)
  const boundaries=[0]
  for (let i=1;i<60;i++) {
    if (Object.keys(states[i]).some(k=>states[i][k]!==states[i-1][k])) boundaries.push(i)
  }
  eq(minute.runs.length,boundaries.length)
  eq(masked.runs.length,boundaries.length)
  const runs=boundaries.map((a,i)=>{
    const b=(boundaries[i+1]??60)-1, state=states[a], first=samples[a], last=samples[b]
    const changed=Object.keys(state).filter(k=>a>0 && state[k]!==states[a-1][k])
    eq(minute.runs[i],{fromSecond:a,throughSecond:b,changed,state,first,last})
    const {jieUtc,startYear,...safe}=state
    eq(masked.runs[i].state,safe)
    eq([masked.runs[i].fromSecond,masked.runs[i].throughSecond],[a,b])
    return {fromSecond:a,throughSecond:b,changed,pillars:Object.values(first.pillars).join(' '),
      isForward:state.isForward,firstCycle:state.firstCycle,offset:first.startOffset,
      firstOnset:first.onset,lastOnset:last.onset}
  })
  return {date:birth.date,time:birth.time,counts,runs}
}

export function receipt(raw, study, year, day, chart) {
  const d = raw.daYun, b = study.bazi, [segment] = b.segments
  const { timing:t, startDate:onset, cycles } = d
  eq([t.status,t.version,t.startDateBasis,t.intervalBasis,t.rounding],
    ['CALCULATED','DAYUN_SECOND_V2','NOMINAL_BIRTHPLACE_CIVIL','CIVIL_INSTANT','WHOLE_SYMBOLIC_HOUR_FLOOR'])
  checkStart(d)
  eq([raw.metadata.trueSolarTimeApplied,raw.metadata.dayBoundaryMode],[false,'ZI_HOUR_23'])
  eq(d.isForward,true)
  eq(cycles.length,9)
  const pillars = ['year','month','day','hour'].map(k=>raw.pillars[k].ganZhi).join(' ')
  eq(b.pillars,pillars)
  const row = cycles.find(c=>c.startYear<=2002 && c.endYear>=2002)
  eq([b.yearCycleIndex,row.index,row.startYear,row.endYear,row.ganZhi,b.first.ganZhi],[1,1,2002,2011,'癸未','癸未'])
  eq(b.onset,onset)
  assert(chart.cycle.fields.length>0)
  for (const f of chart.cycle.fields) eq(f.value,point(raw,f.pointer))
  const phase = '2002-12-01 13:00:00' < onset ? 'BEFORE_ONSET' : 'ACTIVE'
  eq([b.unit,b.segments.length,segment.from,segment.until,segment.endExclusive,segment.phase,segment.annual],
    ['second',1,'2002-12-01 13:00:00','2002-12-01 13:00:01',1,phase,'壬午'])
  eq(segment.yearLabelMatches,phase==='ACTIVE')
  eq([segment.ganZhi,segment.cycleIndex],phase==='ACTIVE'?['癸未',1]:[null,null])
  eq(year.segments.map(x=>[x.from,x.phase,x.annual]),[
    ['2002-01-01 00:00:00','BEFORE_ONSET','辛巳'],
    ['2002-02-04 08:24:05','BEFORE_ONSET','壬午'],
    [onset,'ACTIVE','壬午'],
  ])
  eq(day.segments.length,2)
  const [a,z] = day.segments
  eq([a.until,z.from,a.phase,z.phase,z.endExclusive],[onset,onset,'BEFORE_ONSET','ACTIVE',86400])
  eq(a.endExclusive,z.firstSecond)
  return { pillars,firstCycle:row.ganZhi,yearRange:[row.startYear,row.endYear],onset,phase,yearLabelMatches:segment.yearLabelMatches,
    receipt:{policy:t.version,birthUtc:t.birthUtc,jie:t.jieName,jieUtc:t.jieUtc,intervalSeconds:t.intervalSeconds,offset:d.startOffset,rows:cycles.length},
    onsetDayBoundarySecond:z.firstSecond }
}

export const roles = (interactions) => interactions.map(({id,type,pillars:roles})=>({id,type,roles}))

// The target-only chart supplies the lunar date. Its tenth palace supplies the normal
// tenth lunar month pair by the same five-tiger stem sequence. No solar-term month is substituted.
export function layers(raw, calendar, carriers, local) {
  const {lunar, timing, lifePalaceIndex:life, palaces} = raw
  const target = calendar.lunar
  eq(target,{year:2002,month:10,day:27,isLeap:false})
  eq(lunar,{year:1995,month:5,day:18,isLeap:false})
  eq([raw.input.gender,timing.clock,timing.dayBoundary,timing.leapMonth],['female','civil','zi-23','split-halves'])
  const nominalAge = target.year-lunar.year+1
  eq([local.nominalAge,local.lunar,local.date],[nominalAge,target,'2002-12-01'])
  const year = cycle(target.year), birth = cycle(lunar.year)
  eq([birth,year],['乙亥','壬午'])
  const annualIndex = palaces.findIndex(p=>p.branch===year[1])
  const decade = palaces.find(p=>p.decadeAges[0]<=nominalAge && nominalAge<=p.decadeAges[1])
  // Both fixtures use the female 亥-year sequence, age one at 丑 then one step back per year.
  const age = palaces[modulo(palaces.findIndex(p=>p.branch==='丑')-(nominalAge-1),12)]
  const month = modulo(annualIndex-lunar.month+timing.hourIndex+target.month,12)
  const monthPair = pair(calendar.palaces[target.month-1])
  eq(monthPair,'辛亥')
  const expected = {
    natal:[life,birth],decadal:[decade.index,pair(decade)],age:[age.index,pair(age)],
    yearly:[annualIndex,year],monthly:[month,monthPair],
  }
  let marks = 0
  const monthly = []
  for (const [key,[index,label]] of Object.entries(expected)) {
    const row = local.layers[key]
    eq([row.state,row.index,pair(row)],['available',index,label])
    const seat = point(raw,row.seat.ref)
    eq([seat.index,seat.name,seat.branch],[index,row.seat.name,row.seat.branch])
    eq(row.changes.length,4)
    for (const [i,r] of row.changes.entries()) {
      eq([r.type,r.star],carriers[label[0]][i])
      eq(point(stemData,r.ruleRef),r.starKey)
      eq(names.default[r.starKey],r.star)
      eq(point(raw,r.starRef),r.star)
      const hits = palaces.filter(p=>[...p.majorStars,...p.minorStars].some(t=>t.name===r.star))
      eq(hits.length,1)
      const [p] = hits
      const name = palaces[modulo(life+p.index-index,12)].name
      eq([r.natalPalace,r.layerPalace],[p.name,name])
      assert(r.starRef.startsWith('/palaces/'+p.index+'/'))
      if (key==='monthly') monthly.push({type:r.type,star:r.star,index:p.index,natal:p.name,monthly:name,ref:r.starRef})
      marks++
    }
  }
  eq(marks,20)
  eq(local.layers.monthly.proof,{yearlyIndex:annualIndex,birthMonth:lunar.month,birthHourIndex:timing.hourIndex,
    targetMonth:target.month,birthLeapShift:0,targetLeapShift:0})
  return {nominalAge,birthHourIndex:timing.hourIndex,layers:expected,
    monthlySeat:{name:palaces[month].name,branch:palaces[month].branch},monthly,marks}
}

const majors = {conjunction:0,sextile:60,square:90,trine:120,opposition:180}
const delta = (a,b) => modulo(a-b+180,360)-180
export function crossChart(natal, transit, next, western, narrow, all) {
  eq([natal.policy.houseSystem,natal.policy.zodiac,natal.policy.frame],
    ['whole-sign','tropical','geocentric-true-ecliptic-of-date'])
  eq(Date.parse(next.instant)-Date.parse(transit.instant),60000)
  const fixed = [...natal.positions,
    {body:'Ascendant',longitude:natal.angles.ascendant},
    {body:'Midheaven',longitude:natal.angles.midheaven}]
  eq([fixed.length,transit.positions.length,all.length],[12,10,120])
  eq(new Set(all.map(r=>r.id)).size,120)
  const refs = {natal,transit}
  let previous = -1
  for (const r of all) {
    const p = transit.positions.find(x=>x.body===r.transit)
    const n = fixed.find(x=>x.body===r.natal)
    eq([r.transitDegrees,r.natalDegrees,r.speedDegPerDay],[p.longitude,n.longitude,p.speedDegPerDay])
    eq(r.refs.map(ref=>point(refs,ref)),[p.longitude,n.longitude,p.speedDegPerDay])
    const d = Math.abs(delta(p.longitude,n.longitude))
    const [kind,angle] = Object.entries(majors).sort((a,b)=>Math.abs(a[1]-d)-Math.abs(b[1]-d))[0]
    eq([r.type,r.angleDeg,r.inOrb],[kind,angle,Math.abs(angle-d)<=6])
    eq(r.id,p.body+':'+kind+':'+n.body)
    close(r.separationDeg,d)
    close(r.deviationDeg,Math.abs(angle-d))
    close(r.marginDeg,6-Math.abs(angle-d))
    // Check the same selected angle one minute later on these fixtures.
    // This difference test alone cannot locate a crossing or a station.
    const p1 = next.positions.find(t=>t.body===p.body)
    const d1 = Math.abs(delta(p1.longitude,n.longitude))
    const closing = Math.abs(d1-angle)<Math.abs(d-angle)
    eq(r.trend,closing?'closing':'opening')
    eq(r.phase,r.inOrb?(closing?'applying':'separating'):null)
    assert(previous<=r.deviationDeg)
    previous=r.deviationDeg
  }
  const [r] = western.rows
  eq(western.targetUtc,transit.instant)
  eq(r,all.find(t=>t.id==='Sun:conjunction:Jupiter'))
  const sun = transit.positions[0], jupiter = natal.positions[5]
  const signed = delta(sun.longitude,jupiter.longitude)
  const step = Math.abs(delta(next.positions[0].longitude,jupiter.longitude))
  const phase = signed*sun.speedDegPerDay<0?'applying':'separating'
  eq([sun.body,jupiter.body,r.phase,r.inOrb],['Sun','Jupiter',phase,true])
  close(r.signedErrorDeg,signed)
  eq(step<Math.abs(signed),phase==='applying')
  eq(narrow.inOrb,Math.abs(signed)<=0.01)
  eq(narrow.phase,narrow.inOrb?phase:null)
  return { natalJupiter:rounded(jupiter.longitude),signedDegrees:rounded(signed),phase,
    separationOneMinuteLater:rounded(step),orb001:narrow.inOrb,
    checkedPairs:all.length,withinSix:all.filter(t=>t.inOrb).length }
}
