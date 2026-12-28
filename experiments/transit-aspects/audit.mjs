// Recompute with node experiments/transit-aspects/audit.mjs [--check].
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { cases } from '../../src/cases.mjs'
import { chart } from '../../src/index.mjs'
import { compareTransitAspects, transitAspects } from '../../src/transit-aspects.mjs'
import western from '../../vendor/openfate/astrology-engine/src/index.cjs'
import { bracketTransitCrossings } from './crossings.mjs'
import { morning, afternoon, sharedTime, sunJupiter, zeroSun, plutoUranus } from './cases.mjs'

const target = { date:'2024-12-31', time:'13:00', offset:8 }
const bodies = ['Sun','Moon','Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto']
const degrees = { conjunction:0, sextile:60, square:90, trine:120, opposition:180 }
const rad = Math.PI / 180
const arc = (a,b) => Math.abs(Math.atan2(Math.sin((a-b)*rad),Math.cos((a-b)*rad))) / rad
const pointer = (x,path) => path.slice(1).split('/').reduce((v,k) => v[k],x)
const truncate = (v) => Math.floor(v * 10000) / 10000
const pos = (second) => western.calculateWesternChart({
  datetime:new Date(Date.parse('2024-12-31T05:00:00Z') + 1000*second).toISOString().replace('.000Z','Z'),
}).positions
const [before,center,after] = [-1,0,1].map(pos)
const natalChecks = { sides:0, points:0, sameInstantAspects:0, identicalBodyConjunctions:0 }
const cross = { checked:0, inOrb:0, outside:0, byType:{}, byPhase:{}, byMotion:{}, nearCut:0, rateChecks:0 }
const fold = { targetPairs:0, pairsWithHitChange:0, pairsWithPhaseChange:0, hitChanges:0, phaseChanges:0, affected:[] }
const inc = (obj,k) => { obj[k] = (obj[k] ?? 0) + 1 }
const addZone = (v,z) => z ? { ...v,timeZone:z } : v
const asTarget = ({ date,time,offset },z) => ({ date,time,offset,timeZone:z })
for (const pair of cases) {
  const [a,b] = [pair.a,pair.b].map((v) => addZone(v,pair.zone))
  const task = compareTransitAspects(a,b,target)
  assert.deepEqual(task.left.transit,task.right.transit)
  for (const [i,doc] of [task.left,task.right].entries()) {
    const v = i ? pair.b : pair.a
    const x = i ? b : a
    natalChecks.sides++
    assert.equal(doc.targetRelation,'after')
    assert.deepEqual(doc.transit.positions,center)
    const compact = chart(v).systems.western.chart
    const n = doc.natal
    for (const [k,p] of n.positions.entries()) {
      assert.equal(compact.positions[k].body,p.body)
      assert.equal(compact.positions[k].longitude,truncate(p.longitude))
      natalChecks.points++
    }
    for (const k of ['ascendant','midheaven']) {
      assert.equal(compact[k].longitude,truncate(n.angles[k]))
      natalChecks.points++
    }
    const raw = western.calculateWesternChart(n.input)
    assert.deepEqual(raw.positions,n.positions)
    assert.deepEqual(raw.angles,n.angles)
    const self = transitAspects(x,{ date:v.date,time:v.time,offset:v.offset })
    assert.equal(self.targetRelation,'same')
    const same = self.rows.filter((r) => r.transit === r.natal)
    assert.equal(same.length,10)
    assert.ok(same.every((r) => r.type === 'conjunction' && r.phase === 'exact' && r.deviationDeg === 0))
    natalChecks.identicalBodyConjunctions += same.length
    // Orient each pair in the same order as the upstream i<j within-chart loop.
    const ordinary = self.rows.filter((r) => r.inOrb && bodies.indexOf(r.transit) < bodies.indexOf(r.natal))
    assert.equal(ordinary.length,raw.aspects.length)
    for (const { type,angle,orb,separation,bodies:[first,second] } of raw.aspects) {
      const hit = ordinary.find((r) => r.transit === first && r.natal === second)
      assert.ok(hit)
      assert.deepEqual([hit.type,hit.angleDeg,hit.deviationDeg,hit.separationDeg],[type,angle,orb,separation])
      natalChecks.sameInstantAspects++
    }
    assert.equal(doc.rows.length,120)
    assert.equal(new Set(doc.rows.map((r) => [r.transit,r.natal].join('/'))).size,120)
    for (const row of doc.rows) {
      const [moving,fixed,speed] = row.refs.map((p) => pointer(doc,p))
      const j = bodies.indexOf(row.transit)
      assert.equal(moving,center[j].longitude)
      assert.equal(speed,center[j].speedDegPerDay)
      const k = bodies.indexOf(row.natal)
      assert.equal(fixed,k >= 0 ? raw.positions[k].longitude :
        raw.angles[row.natal === 'Ascendant' ? 'ascendant' : 'midheaven'])
      // Independent short arc and a two-second finite difference, sharing the
      // ephemeris with the source but neither its wrap formula nor the ±1 h step.
      const distance = (p) => Math.abs(arc(p.longitude,fixed) - row.angleDeg)
      const d = arc(moving,fixed)
      const ideal = Object.entries(degrees).sort(([,a],[,b]) => Math.abs(a-d)-Math.abs(b-d))[0]
      assert.equal(row.type,ideal[0])
      assert.equal(row.angleDeg,ideal[1])
      assert.ok(Math.abs(row.separationDeg - d) < 1e-10)
      assert.ok(Math.abs(row.deviationDeg - distance(center[j])) < 1e-10)
      assert.equal(row.inOrb,distance(center[j]) <= 6)
      const difference = distance(after[j]) - distance(before[j])
      if (row.deviationDeg < Math.abs(speed) / 86400) cross.nearCut++
      else {
        assert.ok(Math.abs(difference) > 1e-11)
        assert.equal(Math.sign(row.orbRateDegPerDay),Math.sign(difference))
        cross.rateChecks++
      }
      cross.checked++
      if (row.inOrb) {
        assert.equal(row.phase,row.orbRateDegPerDay < 0 ? 'applying' : 'separating')
        cross.inOrb++
        inc(cross.byType,row.type)
        inc(cross.byPhase,row.phase)
        inc(cross.byMotion,row.motion)
      } else {
        assert.equal(row.phase,null)
        cross.outside++
      }
    }
  }
  if (pair.zone) {
    const pairOfTimes = [pair.a,pair.b].map((v) => transitAspects(morning,asTarget(v,pair.zone)))
    assert.deepEqual(pairOfTimes.map((d) => d.transit.zone.occurrence),[1,2])
    const [L,R] = pairOfTimes.map((d) => new Map(d.rows.filter((r) => r.inOrb).map((r) => [r.id,r.phase])))
    const ids = [...new Set([...L.keys(),...R.keys()])]
    const changes = ids.filter((id) => L.has(id) !== R.has(id))
    const phase = ids.filter((id) => L.has(id) && R.has(id) && L.get(id) !== R.get(id))
    fold.targetPairs++
    fold.pairsWithHitChange += Number(changes.length > 0)
    fold.pairsWithPhaseChange += Number(phase.length > 0)
    fold.hitChanges += changes.length
    fold.phaseChanges += phase.length
    if (changes.length || phase.length) fold.affected.push({
      id:pair.id, leftOnly:changes.filter((id) => L.has(id)), rightOnly:changes.filter((id) => R.has(id)),
      phase:phase.map((id) => ({ id,left:L.get(id),right:R.get(id) })),
    })
  }
}
const shared = compareTransitAspects(morning,afternoon,sharedTime)
const scan = (birth,options) => bracketTransitCrossings(birth,options).brackets.map((b) => [
  b.left.utc,b.right.utc,b.left.motion,b.left.phase,b.right.phase,
])
const passages = scan(morning,plutoUranus)
assert.deepEqual(scan(morning,{ ...plutoUranus,stepHours:6 }),passages)
const report = {
  inputPairs:cases.length,natalChecks,target,cross,fold,
  sameTarget:{
    ...sharedTime, left:shared.left.counts.inOrb,right:shared.right.counts.inOrb,
    shared:shared.comparison.shared.length,phaseChanges:shared.comparison.phaseChanges,
  },
  utcBrackets:{ sunJupiter:[...scan(morning,sunJupiter),...scan(afternoon,sunJupiter)],
    sunSaturnOrb:scan(morning,zeroSun),plutoUranus:passages,gridHoursChecked:[24,6] },
}
if (process.argv.length === 2) console.log(JSON.stringify(report,null,2))
else {
  assert.deepEqual(process.argv.slice(2),['--check'])
  assert.deepEqual(report,JSON.parse(readFileSync(new URL('./audit.json',import.meta.url))))
  console.log(JSON.stringify({ checked:true,sides:natalChecks.sides,pairs:cross.checked,foldTargets:fold.targetPairs }))
}
