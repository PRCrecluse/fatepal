// Compare with the upstream repository's published fixtures locally.
// No fetch, no copied ephemeris, no claim that these dates bound other dates.
import { strict as assert } from 'node:assert'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { transitAspects } from '../../src/transit-aspects.mjs'
import { morning } from './cases.mjs'

const commit = '665ff8193a59697414b33fb12a11a54989b194b6'
if (process.argv.length !== 3) throw TypeError('Pass a local checkout of openfate-ai/astrology-engine at ' + commit)
function fixture(name, expected) {
  const bytes = readFileSync(resolve(process.argv[2], 'data', name))
  assert.equal(createHash('sha256').update(bytes).digest('hex'),expected,'Fixture checksum ' + name)
  return JSON.parse(bytes)
}
const ephemeris = fixture('horizons-reference.json',
  '5733d6d235491c8bbb672af59dc67b89a3e5be34853daea730ff20c55c8d8d19')
const geometry = fixture('angles-reference.json',
  '103e6cdbcf51f4b8d573a1e540dab67d98b6078ef2a4a1008d0342ec731a0a7b')
const epoch = (iso) => {
  assert.match(iso,/:\d\d:00Z$/)
  return { date:iso.slice(0,10), time:iso.slice(11,16), offset:0 }
}
const dif = (x,y) => Math.min(Math.abs(x-y),360-Math.abs(x-y))
const lon = [], lat = [], asc = [], mc = []
for (const [datetime,values] of Object.entries(ephemeris.epochs)) {
  const { transit } = transitAspects(morning,epoch(datetime))
  for (const p of transit.positions) {
    const ref = values[p.body]
    lon.push(dif(p.longitude,ref.longitude))
    lat.push(Math.abs(p.latitude-ref.latitude))
  }
}
for (const { datetime,latitude,longitude,ascendant,midheaven } of geometry.cases) {
  const { natal } = transitAspects({ ...morning,...epoch(datetime),latitude,longitude },epoch(datetime))
  asc.push(dif(natal.angles.ascendant,ascendant))
  mc.push(dif(natal.angles.midheaven,midheaven))
}
assert.deepEqual([lon.length,lat.length,asc.length,mc.length],[20,20,4,4])
for (const d of [...lon,...lat,...asc,...mc]) assert.ok(d >= 0 && d < 0.01)
const detail = (rows) => ({ n:rows.length, maxAbsErrorDeg:+Math.max(...rows).toFixed(9) })
console.log(JSON.stringify({
  upstream:'openfate-ai/astrology-engine', commit, toleranceDeg:0.01,
  horizons:{ epochs:Object.keys(ephemeris.epochs), longitude:detail(lon), latitude:detail(lat) },
  angleFixture:{ ascendant:detail(asc),midheaven:detail(mc) },
},null,2))
