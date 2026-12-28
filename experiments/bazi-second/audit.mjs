// MIT. Extend each published synthetic birth minute with seconds 00..59.
// No private records. Print aggregate counts only. See docs/bazi-second.md.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import bazi from '@openfate/bazi-engine'
import { chart } from '../../src/index.mjs'
import { baziMinute,baziSecond } from '../../src/bazi-second.mjs'

const require = createRequire(import.meta.url)
const fromEngine = createRequire(require.resolve('@openfate/bazi-engine'))
const versions = Object.fromEntries(['@openfate/bazi-engine','@openfate/true-solar-time','lunar-javascript']
  .map((name) => [name,fromEngine(name + '/package.json').version]))
const eq = assert.deepStrictEqual
eq(Object.values(versions),['2.2.0','4.0.2','1.7.7'])
const pairs = readFileSync(new URL('../../data/pairs.jsonl',import.meta.url),'utf8')
  .trim().split('\n').map(JSON.parse)
eq(pairs.length,168)
const stats = {
  pairs:pairs.length,minutes:0,foldMinutes:0,solarMinutes:0,minuteChartChecks:0,
  nativeComparisons:0,calculated:0,unavailable:0,unavailableMinutes:[],
  constantPillars:0,constantCalculationClock:0,distinctOnsetsPerMinute:{},runsPerMinute:{},
}
const increment = (c,k) => { c[k] = (c[k] ?? 0) + 1 }
const pad = (v) => String(v).padStart(2,'0')

function replay(p,side) {
  const v = p[side], input = p.zone ? { ...v,timeZone:p.zone } : v
  const summary = baziMinute(input)
  const prior = chart(v).systems.bazi.chart
  const [year,month,day] = v.date.split('-').map(Number)
  const [hour,minute] = v.time.split(':').map(Number)
  eq(summary.samples.length,60)
  const seen = new Set()
  for (let second = 0; second < 60; second++) {
    const local = v.date + 'T' + v.time + ':' + pad(second)
    const utc = new Date(Date.UTC(year,month-1,day,hour,minute,second) - v.offset * 3600000)
      .toISOString().slice(0,19) + 'Z'
    const expectedInput = {
      year,month,day,hour,minute,second,calendarType:'solar',gender:v.gender,
      longitude:v.longitude,timezone:v.offset,dstOffset:0,enableTrueSolarTime:v.solar,
      dayBoundaryMode:v.midnight ? 'MIDNIGHT_00' : 'ZI_HOUR_23',
      daYunTimingVersion:'DAYUN_SECOND_V2',
    }
    const raw = bazi.calculateBaziChart(expectedInput)
    const one = baziSecond({ ...input,time:v.time + ':' + pad(second) })
    const row = summary.samples[second], d = raw.daYun, receipt = d.timing
    eq(one.engineInput,expectedInput)
    eq(one.sample,row)
    eq([row.local,row.utc,row.second,row.source],[local,utc,second,'engine'])
    eq(row.pillars,Object.fromEntries(Object.entries(raw.pillars).map(([k,v]) => [k,v.ganZhi])))
    eq(row.timing,receipt)
    eq([row.status,row.reason],[receipt.status,receipt.reason ?? null])
    eq(row.clock,raw.solarTimeInfo?.trueSolarDateTime.replace(' ','T') ?? local)
    if (p.zone) eq([row.zone.status,row.zone.occurrence],['fold',side === 'a' ? 1 : 2])
    if (second === 0) {
      eq([prior.pillars,prior.daYun,prior.trueSolarDateTime],
        [raw.pillars,d,raw.solarTimeInfo?.trueSolarDateTime ?? null])
      stats.minuteChartChecks++
    }
    if (receipt.status === 'CALCULATED') {
      eq(one.chart,raw)
      eq(receipt.birthUtc,utc)
      eq(row.onset,{
        startDate:d.startDate,startOffset:d.startOffset,isForward:d.isForward,
        startYear:d.startYear,startAge:d.startAge,firstCycle:d.cycles[0].ganZhi,
      })
      // Independent arithmetic check of the receipt's signed elapsed interval.
      const n = (Date.parse(receipt.jieUtc) - Date.parse(utc)) / (d.isForward ? 1000 : -1000)
      assert.ok(n >= 0 && Number.isInteger(n))
      eq([receipt.intervalSeconds,receipt.sourceRemainderSeconds],[n,n%30])
      eq(d.startOffset,{ years:Math.floor(n/259200),months:Math.floor(n%259200/21600),
        days:Math.floor(n%21600/720),hours:Math.floor(n%720/30) })
      stats.calculated++
    } else {
      eq(one.chart,{ ...raw,daYun:null })
      eq(row.onset,null)
      eq(receipt.reason,'PILLAR_TERM_BOUNDARY_MISMATCH')
      stats.unavailable++
    }
    stats.nativeComparisons++
    seen.add(utc)
  }
  eq(seen.size,60)
  const runs = summary.runs
  eq(runs.flatMap((r) => Array.from({length:r.throughSecond-r.fromSecond+1},(_,k) => r.fromSecond+k)),
    Array.from({length:60},(_,k) => k))
  stats.minutes++
  if (v.solar) stats.solarMinutes++
  if (p.zone) stats.foldMinutes++
  if (summary.counts.unavailable) stats.unavailableMinutes.push([p.id,side,summary.counts.unavailable])
  if (summary.counts.distinctPillars === 1) stats.constantPillars++
  if (new Set(summary.samples.map((r) => r.clock)).size === 1) stats.constantCalculationClock++
  increment(stats.distinctOnsetsPerMinute,summary.counts.distinctOnsets)
  increment(stats.runsPerMinute,runs.length)
}
for (const p of pairs) for (const side of ['a','b']) replay(p,side)
eq(stats.nativeComparisons,168*2*60)
eq(stats.calculated + stats.unavailable,stats.nativeComparisons)
eq(stats.minuteChartChecks,336)
console.log(JSON.stringify({ versions,tzdb:process.versions.tz ?? null,stats },null,2))
