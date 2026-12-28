// node --test test/transit-aspects.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { build } from 'esbuild'
import western from '../vendor/openfate/astrology-engine/src/index.cjs'
import { chart } from '../src/index.mjs'
import { transitAspects, compareTransitAspects, createTransitReader, transitAngles,
  transitBodies, natalPoints } from '../src/transit-aspects.mjs'
import { bracketTransitCrossings as bracket } from '../experiments/transit-aspects/crossings.mjs'
import { morning, afternoon, sharedTime, sunJupiter, edge, foldTargets, phaseTargets,
  plutoUranus, station, spring, zeroSun } from '../experiments/transit-aspects/cases.mjs'

const eq = assert.deepEqual
const close = (x,y,epsilon = 1e-9) => assert.ok(Math.abs(x-y) < epsilon, x + ' ≈ ' + y)
const ref = (doc,path) => path.slice(1).split('/').reduce((o,k) => o[k],doc)
const without = (x,k) => Object.fromEntries(Object.entries(x).filter(([key]) => key !== k))
const scan = (settings) => bracket(morning,settings)
const m = (q) => transitAspects(morning,q)
const receipt = JSON.parse(readFileSync(new URL('../experiments/transit-aspects/audit.json',import.meta.url)))
const fail = (fn,code) => assert.throws(fn,(error) => error.code === code)

test('one fixed transit and two natal clocks reverse the phase of the shared Sun–Jupiter conjunction', () => {
  const { left,right,comparison:c } = compareTransitAspects(morning,afternoon,sharedTime)
  eq([left.counts.pairs,right.counts.pairs],[120,120])
  eq([left.counts.inOrb,right.counts.inOrb,c.shared.length,c.leftOnly.length,c.rightOnly.length],[28,23,20,8,3])
  eq(c.phaseChanges,[{ id:'Sun:conjunction:Jupiter',left:'applying',right:'separating' }])
  eq(left.transit,right.transit)
  eq(left.transit.instant,'2002-12-01T05:00:00.000Z')
  eq(left.transit.precision,'minute')
  eq(left.transit.angles,null)
  close(left.transit.positions[0].longitude,248.816279101)
  close(left.natal.positions[5].longitude,248.821090642)
  close(right.natal.positions[5].longitude,248.801180694)
  left.transit.positions[0].longitude = -1
  assert.ok(right.transit.positions[0].longitude > 0)
  const times = [morning,afternoon].map((x) => bracket(x,sunJupiter).brackets[0])
  eq(times.map((s) => [s.left.utc,s.right.utc]),[
    ['2002-12-01T05:06:50Z','2002-12-01T05:06:51Z'],
    ['2002-12-01T04:38:33Z','2002-12-01T04:38:34Z'],
  ])
})

test('the original tool arguments reproduce all longitude and speed pointers', () => {
  const d = m(spring)
  eq(d.targetRelation,'after')
  eq(d.counts,{ pairs:120,inOrb:37,outside:83 })
  eq(transitBodies.length,10)
  eq(natalPoints.slice(-2),['Ascendant','Midheaven'])
  for (const source of [d.natal,d.transit]) {
    const raw = western.calculateWesternChart(source.input)
    eq(source.positions,raw.positions)
    eq(source.angles,raw.angles)
    eq(source.policy,raw.policy)
    assert.ok(!Object.hasOwn(source,'aspects'))
  }
  eq(new Set(d.rows.map((r) => r.transit + '/' + r.natal)).size,120)
  for (const [i,r] of d.rows.entries()) {
    if (i) assert.ok(r.deviationDeg >= d.rows[i-1].deviationDeg)
    const [moving,fixed,speed] = r.refs.map((p) => ref(d,p))
    const distance = Math.abs(moving-fixed)
    close(r.separationDeg,Math.min(distance,360-distance))
    eq(r.speedDegPerDay,speed)
    eq(r.inOrb,r.marginDeg >= 0)
    eq(r.inOrb,r.phase !== null)
    const possible = Object.values(transitAngles).filter((a) => Math.abs(a-r.separationDeg) <= 6)
    if (r.inOrb) eq(possible,[r.angleDeg])
    else eq(possible,[])
  }
  const uranus = d.rows.filter((r) => r.transit === 'Uranus' && !transitBodies.includes(r.natal))
  eq(uranus.map((r) => r.refs[1]),['/natal/angles/midheaven','/natal/angles/ascendant'])
  eq(uranus.map((r) => r.type),['conjunction','square'])
})

test('an unrounded six-degree cutoff crosses zero longitude and changes within one second', () => {
  const a = m(edge(50)), b = m(edge(51))
  const [x,y] = [a.rows[0],b.rows[0]]
  close(x.separationDeg,5.999992267)
  close(y.separationDeg,6.000003763)
  eq([x.inOrb,x.phase,x.trend],[true,'separating','opening'])
  eq([y.inOrb,y.phase,y.trend],[false,null,'opening'])
  assert.ok(x.marginDeg > 0 && y.marginDeg < 0)
  const shown = (q) => chart({ ...morning,...q }).systems.western.chart
  eq(shown({}).positions[6].longitude,354.3742)
  // Use the raw second-resolution input for these extra readings. The public
  // chart adapter itself only accepts a birth minute.
  for (const doc of [a,b]) {
    const raw = western.calculateWesternChart({ ...doc.transit.input,latitude:30,longitude:120 })
    eq(western.readWesternChart(raw).chart.positions[0].longitude,0.3742)
  }
  const hit = m({ ...edge(51),orb:y.deviationDeg }).rows[0]
  eq([hit.inOrb,hit.marginDeg],[true,0])
  const cut = scan(zeroSun).brackets[0]
  eq([cut.left.utc,cut.right.utc],['2024-03-20T12:08:50Z','2024-03-20T12:08:51Z'])
})

test('a repeated target minute can change membership or phase, with full UTC dates retained', () => {
  const [x,y] = foldTargets.map(m)
  eq([x.transit.zone.occurrence,y.transit.zone.occurrence],[1,2])
  eq([x.rows[0].phase,y.rows[0].phase],[null,'applying'])
  close(x.rows[0].deviationDeg,6.464826005)
  close(y.rows[0].deviationDeg,5.842934432)
  const [a,b] = phaseTargets.map(m)
  eq([a.transit.instant,b.transit.instant],['2023-04-01T13:30:00.000Z','2023-04-01T14:30:00.000Z'])
  eq([a.rows[0].phase,b.rows[0].phase],['applying','separating'])
  eq(a.rows[0].id,'Moon:square:Midheaven')
  eq(x.natal,y.natal)
  fail(() => m(without(foldTargets[0],'offset')),'TARGET_AMBIGUOUS_CIVIL_TIME')
  fail(() => m({ ...foldTargets[0],offset:-6 }),'TARGET_OFFSET_MISMATCH')
  fail(() => m({ ...foldTargets[0],date:'2021-03-14',time:'02:30' }),'TARGET_NONEXISTENT_CIVIL_TIME')
  fail(() => m({ ...foldTargets[0],requiredTzdb:'0000x' }),'TARGET_TZDB_MISMATCH')
  fail(() => m({ ...foldTargets[0],timeZone:'invalid' }),'TARGET_INVALID_ZONE')
  const repeat = { ...morning,date:'2021-11-07',time:'01:30',timeZone:'America/New_York' }
  fail(() => transitAspects(without(repeat,'offset'),spring),'BIRTH_AMBIGUOUS_CIVIL_TIME')
  fail(() => transitAspects({ ...repeat,offset:-5,date:'2021-03-14',time:'02:30' },spring),'BIRTH_NONEXISTENT_CIVIL_TIME')
  const pair = compareTransitAspects({ ...repeat,offset:-4 },{ ...repeat,offset:-5 },spring)
  assert.notEqual(pair.left.natal.instant,pair.right.natal.instant)
  eq(pair.left.transit,pair.right.transit)
})

test('the engine stationary threshold, exact equality and no hit stay distinct', () => {
  const p = m(station).rows[0]
  assert.ok(p.speedDegPerDay > 0 && p.speedDegPerDay < 1e-5)
  eq([p.motion,p.phase,p.orbRateDegPerDay],['stationary','stationary',null])
  const atBirth = { date:morning.date,time:morning.time,offset:morning.offset,orb:0 }
  const d = m(atBirth)
  eq(d.targetRelation,'same')
  eq(d.counts.inOrb,10)
  for (const v of d.rows.filter((r) => r.inOrb))
    eq([v.transit,v.deviationDeg,v.phase,v.orbRateDegPerDay],[v.natal,0,'exact',null])
  const away = m({ ...atBirth,transit:'Sun',natal:'Sun',aspect:'trine' }).rows[0]
  eq([away.inOrb,away.signedErrorDeg,away.phase,away.trend],[false,null,null,'ambiguous'])
  const early = m({ date:'1900-01-01',time:'00:00:00',offset:0 })
  eq(early.targetRelation,'before')
})

test('five Pluto passages alternate direction and reverse phase on both direct and retrograde arcs', () => {
  const d = scan(plutoUranus)
  eq(d.gridSamples,732)
  eq(d.exhaustive,false)
  eq(d.brackets.map((c) => [c.left.utc,c.right.utc,c.left.motion,c.left.phase,c.right.phase]),
    receipt.utcBrackets.plutoUranus)
  eq(d.brackets.map((c) => c.left.motion),['direct','retrograde','direct','retrograde','direct'])
  for (const b of d.brackets) {
    assert.ok(b.left.residualDeg * b.right.residualDeg < 0)
    eq(Date.parse(b.right.utc) - Date.parse(b.left.utc),1000)
    eq([b.left.phase,b.right.phase],['applying','separating'])
  }
})

test('a sign jump at the opposite point cannot create a spurious conjunction', () => {
  const span = { ...sunJupiter,startUtcDate:'2002-01-01',endUtcDate:'2003-01-01' }
  eq(scan(span).brackets.length,1)
  eq(scan({ ...span,aspect:'opposition' }).brackets.length,1)
  eq(scan({ ...span,aspect:'square' }).brackets.map((x) => x.axisDeg).sort((a,b) => a-b),[-90,90])
  eq(scan({ ...span,aspect:'opposition',boundary:'orb' }).brackets.length,2)
  const midnight = { ...morning,date:'2000-02-29',time:'00:00',offset:0 }
  const spec = { ...sunJupiter,natal:'Sun',startUtcDate:'2000-02-29',endUtcDate:'2000-03-01' }
  const right = bracket(midnight,spec)
  eq(right.brackets[0].kind,'SAMPLED_EQUALITY')
  eq(right.brackets[0].left.utc,right.from)
  eq(bracket(midnight,{ ...spec,startUtcDate:'2000-02-28',endUtcDate:'2000-02-29' }).brackets,[])
})

test('civil and apparent solar clock switches do not move a Western geocentric target', () => {
  const baseline = m(spring)
  eq(transitAspects({ ...morning,gender:'male',solar:true,midnight:true },spring),baseline)
  const equivalent = m({ date:spring.date,time:'08:27:07',offset:0 })
  eq(equivalent.transit.instant,baseline.transit.instant)
  eq(equivalent.rows,baseline.rows)
  const distant = transitAspects({ ...morning,longitude:-80,latitude:-22 },spring)
  assert.notEqual(distant.natal.angles.ascendant,baseline.natal.angles.ascendant)
  eq(distant.transit,baseline.transit)
  const planets = (d) => d.rows.filter((r) => transitBodies.includes(r.natal))
  eq(planets(distant),planets(baseline))
})

test('the reusable reader and its returned records cannot alter the next query', () => {
  const input = { ...morning }
  const reader = createTransitReader(input)
  input.time = '11:30'
  const a = reader.at(sharedTime)
  a.natal.positions[0].longitude = -1
  a.rows.length = 0
  eq(reader.at(sharedTime),m(sharedTime))
  eq(reader.at({ ...spring,transit:'Moon' }).rows.length,12)
  eq(reader.at({ ...spring,natal:'Moon' }).rows.length,10)
  reader.close()
  reader.close()
  fail(() => reader.at(sharedTime),'READER_CLOSED')
})

test('invalid dates, missing values, extra fields and nonfinite numbers are rejected', () => {
  for (const [patch,code] of [
    [{ date:'1900-01-01' },'BIRTH_INVALID_DATE'], [{ time:'' },'BIRTH_MISSING_TIME'],
    [{ time:'09:37:00' },'BIRTH_INVALID_TIME'], [{ offset:5.333 },'BIRTH_INVALID_OFFSET'],
    [{ gender:'none' },'INVALID_BIRTH_SETTINGS'], [{ solar:0 },'INVALID_BIRTH_SETTINGS'],
    [{ latitude:90 },'INVALID_BIRTH_COORDINATES'], [{ longitude:Infinity },'INVALID_BIRTH_COORDINATES'],
    [{ chart:{} },'INVALID_BIRTH'],
  ]) fail(() => transitAspects({ ...morning,...patch },spring),code)
  fail(() => transitAspects(without(morning,'offset'),spring),'BIRTH_MISSING_OFFSET')
  fail(() => m(without(spring,'offset')),'TARGET_MISSING_OFFSET')
  fail(() => m(without(spring,'time')),'TARGET_MISSING_TIME')
  for (const [patch,code] of [
    [{ date:'2023-02-29' },'TARGET_INVALID_DATE'], [{ date:'2100-01-01' },'TARGET_INVALID_DATE'],
    [{ offset:undefined },'TARGET_INVALID_OFFSET'], [{ offset:14.25 },'TARGET_INVALID_OFFSET'],
    [{ time:'23:59:60' },'TARGET_INVALID_TIME'], [{ time:'9:22' },'TARGET_INVALID_TIME'],
    [{ time:'24:00' },'TARGET_INVALID_TIME'], [{ orb:null },'INVALID_ORB'], [{ orb:-1 },'INVALID_ORB'],
    [{ orb:12.01 },'INVALID_ORB'], [{ orb:NaN },'INVALID_ORB'], [{ transit:'Ascendant' },'INVALID_TRANSIT'],
    [{ natal:'NorthNode' },'INVALID_NATAL'], [{ aspect:'quintile' },'INVALID_ASPECT'],
    [{ minute:1 },'INVALID_TARGET'], [{ requiredTzdb:'2026e' },'TARGET_INVALID_TZDB'],
  ]) fail(() => m({ ...spring,...patch }),code)
  for (const [patch,code] of [
    [{ stepHours:0 },'INVALID_SCAN_INTERVAL'], [{ stepHours:1 },'SCAN_LIMIT'],
    [{ endUtcDate:'2023-01-01' },'INVALID_SCAN_INTERVAL'], [{ aspect:'bad' },'INVALID_PAIR'],
    [{ boundary:'orb',orb:0 },'INVALID_ORB'], [{ startUtcDate:'2023-02-29' },'INVALID_UTC_DATE'],
  ]) fail(() => scan({ ...plutoUranus,...patch }),code)
})

test('one browser bundle replays the fold without process, fetch or a host timezone', async () => {
  const bundle = await build({
    entryPoints:['src/transit-aspects.mjs'], bundle:true, write:false, metafile:true,
    format:'iife', globalName:'transits', platform:'browser', target:'es2022', minify:true,
    define:{ 'process.versions.tz':'null' },
  })
  eq(bundle.outputFiles.length,1)
  eq(Object.values(bundle.metafile.outputs)[0].imports,[])
  const request = JSON.stringify([morning,foldTargets[1]])
  const js = bundle.outputFiles[0].text + '\nJSON.stringify(transits.transitAspects(...' + request + '))'
  const result = JSON.parse(runInNewContext(js,{}, { timeout:5000 }))
  const node = m(foldTargets[1])
  node.transit.zone.tzdb = null
  eq(result,node)
})
