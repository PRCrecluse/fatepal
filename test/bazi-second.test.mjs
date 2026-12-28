import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { runInNewContext } from 'node:vm'
import { build } from 'esbuild'
import bazi from '@openfate/bazi-engine'
import { baziSecond,baziMinute } from '../src/bazi-second.mjs'
import { chart } from '../src/index.mjs'
import { cases } from '../src/cases.mjs'

const eq = assert.deepStrictEqual
const morning = Object.freeze({
  date:'1995-06-15',time:'09:37',gender:'female',offset:8,
  longitude:120,latitude:30,solar:false,midnight:false,
})
const spring = Object.freeze({ ...morning,date:'2024-02-04',time:'16:27',
  latitude:30.25,midnight:true,timeZone:'Asia/Shanghai' })
function pair(id,side) {
  const p = cases.find((v) => v.id === id)
  return { ...p[side],...(p.zone && { timeZone:p.zone }) }
}
const at = (x,n) => ({ ...x,time:x.time + ':' + String(n).padStart(2,'0') })
const exact = (x,n) => baziSecond(at(x,n))
const ranges = (m) => m.runs.map((r) => [r.fromSecond,r.throughSecond])
const root = fileURLToPath(new URL('..',import.meta.url))

function replay(x) {
  const d = baziMinute(x)
  eq(d.samples.length,60)
  let next = 0
  for (const r of d.runs) {
    eq(r.fromSecond,next)
    assert.ok(r.throughSecond >= next)
    next = r.throughSecond + 1
  }
  eq(next,60)
  for (let second=0; second<60; second++) {
    const a = exact(x,second)
    const [year,month,day] = x.date.split('-').map(Number)
    const [hour,minute] = x.time.split(':').map(Number)
    const native = bazi.calculateBaziChart({
      year,month,day,hour,minute,second,longitude:x.longitude,gender:x.gender,
      timezone:x.offset,dstOffset:0,enableTrueSolarTime:x.solar,
      dayBoundaryMode:x.midnight ? 'MIDNIGHT_00' : 'ZI_HOUR_23',daYunTimingVersion:'DAYUN_SECOND_V2',
    })
    eq(a.sample,d.samples[second])
    eq(a.sample.timing,native.daYun.timing)
    eq(a.chart,native.daYun.timing.status === 'CALCULATED' ? native : { ...native,daYun:null })
    eq(a.chart.calendar.civilSolar.second,second)
  }
  return d
}

test('an omitted birth second in the original chart equals :00, never an unknown-second estimate', () => {
  const old = chart(morning).systems.bazi.chart
  const d = replay(morning)
  const a = exact(morning,0)
  eq([old.pillars,old.daYun],[a.chart.pillars,a.chart.daYun])
  eq(d.counts,{ seconds:60,instants:60,calculated:60,unavailable:0,distinctPillars:1,distinctOnsets:60 })
  eq(ranges(d),[[0,0],[1,30],[31,59]])
  eq(d.runs[1].changed,['days','hours'])
  eq(d.runs[2].changed,['hours'])
  eq(d.samples.slice(0,2).map((s) => [s.timing.intervalSeconds,s.timing.sourceRemainderSeconds,
    s.onset.startDate,s.onset.startOffset]),[
    [1945440,0,'2002-12-17 09:37:00',{ years:7,months:6,days:2,hours:0 }],
    [1945439,29,'2002-12-17 08:37:01',{ years:7,months:6,days:1,hours:23 }],
  ])
  eq(d.samples[31].onset.startDate,'2002-12-17 07:37:31')
  assert.throws(() => chart(at(morning,1)))
  assert.throws(() => baziSecond(morning),{ code:'EXPECTED_HH_MM_SS' })
  assert.throws(() => baziMinute(at(morning,0)),{ code:'EXPECTED_HH_MM' })
})

test('Li Chun falls inside a minute, with a zero interval, zero age label and a new symbolic hour', () => {
  const d = replay(spring)
  eq(ranges(d),[[0,6],[7,36],[37,59]])
  eq(d.runs[1].changed,['year','month','isForward','firstCycle'])
  eq(d.runs[2].changed,['hours'])
  const before = d.samples[6], atTerm = d.samples[7]
  eq([Object.values(before.pillars),before.onset.isForward,before.onset.firstCycle],
    [['癸卯','乙丑','戊戌','庚申'],true,'丙寅'])
  eq([Object.values(atTerm.pillars),atTerm.onset.isForward,atTerm.onset.firstCycle],
    [['甲辰','丙寅','戊戌','庚申'],false,'乙丑'])
  eq(atTerm.utc,'2024-02-04T08:27:07Z')
  eq(atTerm.timing.jieUtc,atTerm.utc)
  eq([atTerm.timing.intervalSeconds,atTerm.timing.sourceRemainderSeconds,atTerm.onset.startAge],[0,0,0])
  eq(atTerm.onset.startDate,'2024-02-04 16:27:07')
  eq(d.samples[37].onset.startDate,'2024-02-04 17:27:37')
})

test('forward at the exact table second selects the next jie, not a zero interval', () => {
  const x = exact({ ...spring,gender:'male' },7).sample
  eq([x.onset.isForward,x.timing.jieName,x.timing.jieUtc,x.timing.intervalSeconds],
    [true,'惊蛰','2024-03-05T02:22:45Z',2570138])
  eq(x.timing.selectionPolicy,'PREVIOUS_INCLUSIVE_NEXT_EXCLUSIVE')
})

test('4.0.2 holds the solar correction at the minute while V2 advances the civil instant', () => {
  const x = { ...spring,solar:true }
  const d = replay(x)
  eq(ranges(d),[[0,6],[7,59]])
  eq(d.counts,{ seconds:60,instants:60,calculated:7,unavailable:53,distinctPillars:1,distinctOnsets:7 })
  eq([...new Set(d.samples.map((s) => s.clock))],['2024-02-04T16:13:08'])
  eq(new Set(d.samples.map((s) => s.utc)).size,60)
  for (const row of d.samples.slice(7)) {
    eq([row.reason,row.onset,row.timing.fallbackVersion],
      ['PILLAR_TERM_BOUNDARY_MISMATCH',null,'LEGACY_SHICHEN_V1'])
  }
  const atTerm = exact(x,7)
  const raw = bazi.calculateBaziChart(atTerm.engineInput)
  assert.ok(raw.daYun.cycles.length)
  eq(atTerm.chart.daYun,null)
  eq(atTerm.chart.calendar.calculationSolar.second,8)
  eq(atTerm.chart.calendar.civilSolar.second,7)
})

test('leap day respects midnight and the 23:00 switch without changing UTC or V2 onset', () => {
  const [a,b] = ['a','b'].map((side) => replay(pair('FPX-001',side)))
  eq([a.samples[7].pillars.day,b.samples[7].pillars.day],['癸亥','甲子'])
  eq(a.samples[7].onset.startDate,'2032-08-06 07:55:07')
  for (const [i,s] of a.samples.entries()) {
    eq(s.utc,b.samples[i].utc)
    eq(s.onset,b.samples[i].onset)
  }
  const solar = { ...pair('FPX-001','a'),time:'23:59',longitude:123.095,solar:true }
  eq(exact(solar,59).sample.clock,'2024-02-29T23:58:59')
  eq(exact({ ...solar,date:'2024-03-01',time:'00:00' },0).sample.clock,'2024-02-29T23:59:59')
})

test('a nearby FPX-070 control changes the cycle year across adjacent seconds for one occurrence', () => {
  const [a,b] = ['a','b'].map((side) => replay({ ...pair('FPX-070',side),time:'02:33' }))
  eq(ranges(a),[[0,14],[15,44],[45,59]])
  eq(a.runs[1].changed,['startYear','startAge','hours'])
  eq([a.samples[14].zone.occurrence,b.samples[14].zone.occurrence],[1,2])
  eq([a.samples[14].utc,b.samples[14].utc],['2022-04-02T13:33:14Z','2022-04-02T14:33:14Z'])
  eq([a,b].flatMap((x) => x.samples.slice(14,16).map((s) =>
    [s.onset.startDate,s.onset.startAge,s.onset.firstCycle])),[
    ['2023-01-01 00:33:14',1,'甲辰'],['2022-12-31 23:33:15',0,'甲辰'],
    ['2022-12-27 00:33:14',0,'甲辰'],['2022-12-26 23:33:15',0,'甲辰'],
  ])
  eq(a.samples[14].pillars,a.samples[15].pillars)
  eq(a.samples[14].pillars,b.samples[14].pillars)
  eq(Object.values(a.samples[14].pillars),['壬寅','癸卯','丙戌','己丑'])
})

test('a fold may be half an hour and the preceding UTC date is retained', () => {
  const [a,b] = ['a','b'].map((side) => exact(pair('FPX-066',side),7).sample)
  eq([a.utc,b.utc],['2022-04-02T14:45:07Z','2022-04-02T15:15:07Z'])
  eq(a.timing.intervalSeconds-b.timing.intervalSeconds,1800)
  eq([a.onset.startAge,b.onset.startAge],[0,0])
})

test('reject gaps and unresolved folds before charting, even for solar correction', () => {
  const { offset,...ny } = pair('FPX-049','a')
  for (const solar of [false,true]) {
    for (const [local,reason,n] of [
      [{ ...ny,solar },'AMBIGUOUS_CIVIL_TIME',2],
      [{ ...ny,solar,date:'2021-03-14',time:'02:17' },'NONEXISTENT_CIVIL_TIME',0],
    ]) {
      const d = baziMinute(local)
      eq([d.counts.instants,d.counts.calculated,d.counts.distinctPillars],[0,0,0])
      for (const s of d.samples) {
        eq([s.utc,s.clock,s.pillars,s.timing,s.onset],[null,null,null,null,null])
        eq([s.reason,s.zone.candidates.length],[reason,n])
      }
      const x = exact(local,7)
      eq([x.chart,x.engineInput],[null,null])
      const raw = bazi.calculateBaziChart({
        year:2021,month:n ? 11 : 3,day:n ? 7 : 14,hour:n ? 1 : 2,minute:n ? 30 : 17,second:7,
        timezoneId:ny.timeZone,longitude:ny.longitude,gender:ny.gender,
        enableTrueSolarTime:solar,daYunTimingVersion:'DAYUN_SECOND_V2',
      })
      eq(raw.daYun.timing.reason,reason)
    }
  }
  eq(exact({ ...ny,offset:-5,date:'2021-03-14',time:'02:17' },7).sample.reason,'NONEXISTENT_CIVIL_TIME')
  eq(exact({ ...ny,offset:-6 },7).sample.reason,'OFFSET_MISMATCH')
})

test('with a valid New York offset the instant is real even when V2 declines the onset', () => {
  const [a,b] = ['a','b'].map((side) => exact(pair('FPX-049',side),7))
  eq([a.sample.utc,b.sample.utc],['2021-11-07T05:30:07Z','2021-11-07T06:30:07Z'])
  for (const x of [a,b]) {
    eq(x.sample.reason,'PILLAR_TERM_BOUNDARY_MISMATCH')
    eq(x.sample.source,'engine')
    eq(x.chart.daYun,null)
    assert.ok(x.sample.pillars && x.sample.timing)
  }
})

test('zone checks preserve UTC zero, fractional offsets and version mismatches', () => {
  const { offset,...v } = morning
  eq(exact(v,1).sample.reason,'MISSING_TIMEZONE')
  eq(exact({ ...v,timeZone:'UTC' },1).sample.reason,'MISSING_OFFSET')
  eq(exact({ ...v,timeZone:'UTC',offset:0 },1).sample.utc,'1995-06-15T09:37:01Z')
  eq(exact({ ...v,timeZone:'Asia/Kathmandu',offset:5.75 },1).sample.utc,'1995-06-15T03:52:01Z')
  eq(exact({ ...v,timeZone:'Asia/Kathmandu',date:'1901-01-01',offset:5.75 },1)
    .sample.reason,'UNSUPPORTED_ZONE_OFFSET')
  eq(exact({ ...v,timeZone:'UTC',offset:0,requiredTzdb:'0000a' },1).sample.reason,'TZDB_MISMATCH')
  eq(exact({ ...v,timeZone:'Unknown/NoZone',offset:0 },1).sample.reason,'INVALID_TIMEZONE')
  // Numeric offsets whose native floating-point product is nonintegral must not be rounded into V2 success.
  const odd = exact({ ...morning,offset:-511/60 },7).sample
  eq([odd.reason,odd.source,odd.utc],['INVALID_TIMEZONE','engine','1995-06-15T18:08:07Z'])
})

test('each second is checked against the zone, even if one historical minute has a partial fold', () => {
  const x = { ...morning,date:'1919-12-31',time:'23:48',longitude:85.324,latitude:27.7172,
    midnight:true,timeZone:'Asia/Kathmandu',offset:5.5 }
  const d = baziMinute(x)
  eq(ranges(d),[[0,43],[44,47],[48,59]])
  eq(d.counts,{ seconds:60,instants:16,calculated:16,unavailable:44,distinctPillars:1,distinctOnsets:16 })
  for (const s of d.samples) {
    const a = exact(x,s.second)
    eq(a.sample,s)
    if (s.second < 44) {
      eq(s.reason,'UNSUPPORTED_ZONE_OFFSET')
      eq(s.zone.candidates.map((c) => c.offset),['+05:41:16'])
      eq([a.engineInput,a.chart,s.utc],[null,null,null])
    } else {
      eq([s.zone.status,s.zone.occurrence],['fold',2])
      eq(s.zone.candidates.map((c) => c.offset),['+05:41:16','+05:30'])
      eq(a.chart,bazi.calculateBaziChart(a.engineInput))
    }
  }
  eq(d.samples[44].utc,'1919-12-31T18:18:44Z')
  const { offset,...noOffset } = x
  eq(exact(noOffset,44).sample.reason,'AMBIGUOUS_CIVIL_TIME')
})

test('invalid clocks, calendars, field types and unknown keys fail without leaking input', () => {
  const invalid = [null,[],{},{ ...morning },...[
    { date:'2023-02-29' },{ date:'1900-12-31' },{ date:'2099-01-01' },{ date:'2024-04-31' },
    { time:'09:37:60' },{ time:'24:00:00' },{ time:'09:37:04.2' },{ time:'9:37:00' },{ time:null },
    { time:'09:37:00Z' },{ time:'' },{ time:'PRIVATE_INPUT' },{ gender:'unknown' },
    { longitude:181 },{ latitude:-90 },{ offset:'8' },{ offset:14.5 },{ offset:1/3600 },{ offset:null },
    { solar:0 },{ midnight:null },{ timeZone:undefined },{ requiredTzdb:'2026a' },
    { calendarType:'lunar' },{ second:7 },{ invalid:'PRIVATE_INPUT' },{ [Symbol()]:0 },
  ].map((v) => ({ ...at(morning,0),...v }))]
  for (const v of invalid) {
    assert.throws(() => baziSecond(v),(err) => err instanceof TypeError &&
      /^(?:INVALID|EXPECTED)_/.test(err.code) && !err.message.includes('PRIVATE_INPUT'))
  }
  const getter = Object.defineProperty(at(morning,0),'time',{ get(){ throw Error('UNSAFE') } })
  assert.throws(() => baziSecond(getter),{ code:'INVALID_INPUT' })
})

test('the locked calculation bundles without Node imports or an implicit system clock', async () => {
  const result = await build({ absWorkingDir:root,entryPoints:['src/bazi-second.mjs'],bundle:true,
    write:false,format:'iife',globalName:'Bazi',platform:'browser',target:'es2022',
    define:{ 'process.versions.tz':'null' },metafile:true })
  eq(Object.values(result.metafile.outputs)[0].imports,[])
  const x = at(spring,7)
  const out = runInNewContext(result.outputFiles[0].text +
    '\nJSON.stringify(Bazi.baziSecond(' + JSON.stringify(x) + '))',{})
  const expected = baziSecond(x)
  expected.sample.zone.tzdb = null
  eq(JSON.parse(out),JSON.parse(JSON.stringify(expected)))
})

test('CLI stdin accepts a single second or a minute and keeps input out of diagnostics', () => {
  const cli = (value,...args) => spawnSync(process.execPath,['examples/bazi-second.mjs',...args],
    { cwd:root,encoding:'utf8',input:typeof value === 'string' ? value : JSON.stringify(value),env:{ TZ:'UTC' } })
  for (const lang of ['en','zh-cn','zh-tw']) {
    const good = cli(at(morning,1),lang,'--stdin','--json')
    eq(good.status,0)
    eq(JSON.parse(good.stdout).sample,exact(morning,1).sample)
    const minute = cli(morning,lang,'--stdin')
    eq(minute.status,0)
    assert.match(minute.stdout,/:01–:30/)
    assert.match(minute.stdout,/2002-12-17 08:37:01/)
  }
  for (const bad of ['PRIVATE_INPUT','PRIVATE_INPUT'.repeat(500),{ ...morning,time:'PRIVATE_INPUT' }]) {
    const result = cli(bad,'en','--stdin')
    eq([result.status,result.stdout],[1,''])
    assert.doesNotMatch(result.stderr,/PRIVATE_INPUT/)
  }
  eq(cli('','en','__proto__').status,2)
})
