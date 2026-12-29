// SPDX-License-Identifier: MIT
// One JSON object per synthetic endpoint, followed by shared evidence. No input records from stdin.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { once } from 'node:events'

const root = process.argv[2] ? pathToFileURL(resolve(process.argv[2]) + '/') : new URL('../../', import.meta.url)
const load = file => import(new URL(file, root))
const { baziMinute } = await load('src/bazi-second.mjs')
const { luckCycle } = await load('src/luck-cycle.mjs')
const { createZiweiPalaceReader } = await load('src/ziwei-palace.mjs')
const { ziweiTiming } = await load('src/ziwei-timing.mjs')
const { transitAspects } = await load('src/transit-aspects.mjs')
const table = 'vendor/openfate/ziwei-engine/vendor/iztro/lib/data/heavenlyStems.js'
const { default: stemTable } = await load(table)
const pairs = readFileSync(new URL('data/pairs.jsonl', root), 'utf8').trim().split('\n').map(JSON.parse)
const target = { date:'2025-08-09', time:'12:00:00', offset:8, orb:6 }
const shared = { target, transit:null, lunar:null, liChun:null, heavenlyStems:{}, stars:{} }
const eq = assert.deepStrictEqual
eq(pairs.length, 168)
const pathValue = (doc, ref) => ref.slice(1).split('/').reduce((v,k) => v[k], doc)
const stamp = s => s.replace('.000Z','Z')
const pillarText = p => [p.year,p.month,p.day,p.hour].join(' ')
const stable = (doc, key, value) => {
  if (doc[key] == null) doc[key] = value
  else eq(doc[key], value)
}
const put = async obj => {
  if (!process.stdout.write(JSON.stringify(obj) + '\n')) await once(process.stdout, 'drain')
}

function bazi(birth, key, recorded) {
  const summary = baziMinute(birth)
  const cycle = luckCycle(birth, {date:target.date, time:target.time, termOffset:target.offset})
  const first = summary.samples[0]
  eq([first.utc, first.clock, pillarText(first.pillars)], [stamp(recorded.instant), recorded.baziClock, recorded.pillars])
  eq([cycle.pillars, cycle.status, cycle.reason], [recorded.pillars, first.status, first.reason])
  const segment = cycle.segments[0]
  if (cycle.daYun) {
    eq(cycle.daYun.timing, first.timing)
    eq(cycle.daYun.startDate, first.onset.startDate)
    eq(cycle.segments.length, 1)
    stable(shared, 'liChun', cycle.liChun)
  } else {
    eq(cycle.segments, [])
    eq(first.onset, null)
  }
  const birth_seconds = summary.samples.map(s => {
    const t = s.timing, o = s.onset
    const run = summary.runs.findIndex(r => r.fromSecond <= s.second && s.second <= r.throughSecond)
    assert(run >= 0 && s.source === 'engine')
    eq(s.zone?.occurrence ?? null, first.zone?.occurrence ?? null)
    if (o) eq(s.utc, t.birthUtc)
    else assert(s.status === 'UNAVAILABLE' && s.reason)
    return {
      ...key, second:s.second, run_index:run, local:s.local, utc:s.utc, pillar_clock:s.clock,
      pillars:pillarText(s.pillars), status:s.status, reason:s.reason, jie:t.jieName ?? null,
      jie_utc:t.jieUtc ?? null, interval_seconds:t.intervalSeconds ?? null,
      remainder_seconds:t.sourceRemainderSeconds ?? null, forward:o?.isForward ?? null,
      years:o?.startOffset.years ?? null, months:o?.startOffset.months ?? null,
      days:o?.startOffset.days ?? null, hours:o?.startOffset.hours ?? null,
      onset:o?.startDate ?? null, first_cycle:o?.firstCycle ?? null, engine_start_age:o?.startAge ?? null,
    }
  })
  const rows = cycle.daYun?.cycles
  const endpoint = {
    birth_utc:first.utc, fold_occurrence:first.zone?.occurrence ?? null,
    candidate_offsets_min:first.zone?.candidates.map(c=>c.offsetSeconds/60) ?? null,
    pillar_clock:first.clock, pillars:recorded.pillars, seconds_calculated:summary.counts.calculated,
    distinct_onsets:summary.counts.distinctOnsets, runs:summary.runs.length,
    cycle_status:cycle.status, cycle_reason:cycle.reason, first_onset:first.onset?.startDate ?? null,
    cycle_table:rows?.map(r=>({index:r.index,pair:r.ganZhi,start_year:r.startYear,end_year:r.endYear})) ?? null,
    annual_pair:segment?.annual ?? null, cycle_phase:segment?.phase ?? null,
    cycle_index:segment?.cycleIndex ?? null, active_cycle:rows?.[segment?.cycleIndex-1]?.ganZhi ?? null,
    year_cycle_index:cycle.yearCycleIndex, year_label_matches:segment?.yearLabelMatches ?? null,
    cycle_basis:segment?.source ?? null, branch_ids:segment?.interactions?.map(x=>x.id) ?? null,
  }
  return { endpoint, birth_seconds }
}

function ziwei(input, key, recorded) {
  const reader = createZiweiPalaceReader(input)
  let doc
  try { doc = reader.root() } finally { reader.close() }
  const view = ziweiTiming(doc, target.date)
  stable(shared, 'lunar', view.lunar)
  eq(view.lunar, {year:2025,month:6,day:16,isLeap:true})
  eq([doc.timing.placementDate, doc.timing.clockDateTime], [recorded.ziweiDate, recorded.ziweiClock])
  eq([doc.palaces[doc.lifePalaceIndex].branch,doc.palaces[doc.bodyPalaceIndex].branch],
    [recorded.lifeBranch,recorded.bodyBranch])
  const stars = a => a.map(({name,transformation})=>({name,transformation}))
  const projection = {
    lifePalaceIndex:doc.lifePalaceIndex, bodyPalaceIndex:doc.bodyPalaceIndex,
    palaces:doc.palaces.map(p=>({
      index:p.index, name:p.name, branch:p.branch, stem:p.stem, decadeAges:p.decadeAges,
      majorStars:stars(p.majorStars), minorStars:stars(p.minorStars),
    })),
  }
  const ziwei_layers = []
  for (const [layer, value] of Object.entries(view.layers)) {
    // The chosen date keeps this cohort within both age tables. Fail if that premise changes.
    assert(['available','childhood'].includes(value.state) && value.transformations.length === 4)
    eq(pathValue(projection,value.seat.ref).index,value.index)
    const proof = JSON.stringify(value.proof,Object.keys(value.proof).sort())
    for (const t of value.transformations) {
      eq(pathValue(projection,t.starRef), t.star)
      eq(pathValue(projection,t.natalTypeRef), t.natalType)
      eq(pathValue(stemTable,t.ruleRef), t.starKey)
      const ruleKey=t.ruleRef.split('/')[2]
      stable(shared.heavenlyStems,ruleKey,{stem:value.stem,mutagen:stemTable.heavenlyStems[ruleKey].mutagen})
      stable(shared.stars,t.starKey,t.star)
      ziwei_layers.push({
        ...key, target_date:target.date, nominal_age:view.nominalAge, layer, state:value.state,
        layer_pair:value.stem+value.branch, seat_index:value.index, seat_name:value.seat.name,
        seat_branch:value.seat.branch, seat_ref:value.seat.ref, proof_json:proof,
        mark:t.type, star:t.star, star_key:t.starKey, star_index:t.palaceIndex,
        natal_palace:t.natalPalace, layer_palace:t.layerPalace, natal_mark:t.natalType,
        star_ref:t.starRef, natal_mark_ref:t.natalTypeRef, rule_ref:t.ruleRef,
      })
    }
  }
  const endpoint={
    ziwei_clock:doc.timing.clockDateTime, placement_date:doc.timing.placementDate,
    lunar_year:doc.lunar.year, lunar_month:doc.lunar.month, lunar_day:doc.lunar.day,
    leap:doc.lunar.isLeap, hour_index:doc.timing.hourIndex, nominal_age:view.nominalAge,
    ziwei:projection,
  }
  return { endpoint, ziwei_layers }
}

function western(birth,key,recorded) {
  const m=transitAspects(birth,target)
  eq(m.targetRelation,'after')
  eq(m.natal.instant,recorded.instant)
  eq(m.transit.instant,'2025-08-09T04:00:00.000Z')
  eq(m.rows.length,120)
  stable(shared,'transit',{
    instant:m.transit.instant, positions:m.transit.positions.map(({body,longitude,speedDegPerDay,motion})=>
      ({body,longitude,speedDegPerDay,motion})),
  })
  const { ascendant,midheaven }=m.natal.angles
  const natal={
    positions:m.natal.positions.map(({body,longitude})=>({body,longitude})),
    angles:{ ascendant,midheaven },
  }
  const transit_aspects=m.rows.map((a,row_index)=>{
    const [transit_deg,natal_deg,speed]=a.refs.map(ref=>pathValue({natal,transit:shared.transit},ref))
    eq(speed,a.speedDegPerDay)
    return {
      ...key, row_index, target_utc:stamp(m.transit.instant), transit:a.transit, natal:a.natal,
      aspect:a.type, angle_deg:a.angleDeg, transit_deg, natal_deg,
      separation_deg:a.separationDeg, signed_error_deg:a.signedErrorDeg,
      deviation_deg:a.deviationDeg, margin_deg:a.marginDeg, in_orb:a.inOrb, nearest_tie:a.nearestTie,
      motion:a.motion, speed_deg_day:speed, orb_rate_deg_day:a.orbRateDegPerDay,
      trend:a.trend, phase:a.phase, refs:a.refs,
    }
  })
  return { endpoint:{natal, in_orb_count:m.counts.inOrb}, transit_aspects }
}

for (const [i,pair] of pairs.entries()) {
  eq(pair.id,'FPX-'+String(i+1).padStart(3,'0'))
  for (const [side,source] of [['A','left'],['B','right']]) {
    const input=pair[side.toLowerCase()], recorded=pair[source]
    const key={endpoint_id:pair.id+'-'+side,pair_id:pair.id,side}
    const birth=pair.zone ? {...input,timeZone:pair.zone} : input
    const b=bazi(birth,key,recorded), z=ziwei(input,key,recorded), w=western(birth,key,recorded)
    const endpoint={
      ...key,topic:pair.topic,birth_date:input.date,birth_time:input.time,offset_min:60*input.offset,
      zone:pair.zone,gender:input.gender,longitude:input.longitude,latitude:input.latitude,
      solar:input.solar,midnight:input.midnight, ...b.endpoint,...z.endpoint,...w.endpoint,
    }
    await put({endpoints:[endpoint],birth_seconds:b.birth_seconds,ziwei_layers:z.ziwei_layers,transit_aspects:w.transit_aspects})
  }
}
await put({shared})

