// From a FatePal checkout with dependencies available, run node PATH/TO/replay.mjs.
// Uses only the frozen solar pairs and the public chart API. Writes JSON to stdout.
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'

const { chart, appVersion, version } = await import(pathToFileURL(resolve('src/index.mjs')))
const pairs = readFileSync('data/pairs.jsonl', 'utf8').trim().split('\n').map(line => JSON.parse(line))
const selected = pairs.filter(p => p.topic === 'solar')
assert.equal(selected.length, 24)
assert.equal(appVersion, '1.5.0')
assert.equal(version, '1.0.0')
const columns = ['instant', 'baziClock', 'pillars', 'day', 'hour', 'ziweiClock', 'ziweiDate', 'lifeBranch', 'ascendant']
const cases = selected.map((p,i) => {
  const line = i + 25
  assert.equal(p.id, 'FPX-' + String(line).padStart(3, '0'))
  assert.equal(pairs[line-1], p)
  assert.equal(p.version, version)
  assert.deepEqual(p.changedInputs, ['solar'])
  assert.equal(p.a.midnight, true)
  assert.equal(p.a.solar, false)
  assert.deepEqual(p.b, {...p.a, solar: true})
  function read(side, midnight) {
    const input = {...p[side], midnight}
    const { summary, timingAudit } = chart(input)
    if (midnight) assert.deepEqual(summary, side === 'a' ? p.left : p.right)
    assert.equal(timingAudit.instant, summary.instant)
    assert.equal(timingAudit.baziClock, summary.baziClock)
    assert.equal(timingAudit.ziweiClock, summary.ziweiClock)
    return {
      side, origin:midnight ? 'archive' : 'derived', input,
      ...Object.fromEntries(columns.map(k => [k,summary[k]])),
      clockDeltaSeconds:timingAudit.clockDeltaSeconds,
      differingTermFields:timingAudit.different
    }
  }
  const midCivil=read('a',true), midSolar=read('b',true), ziCivil=read('a',false), ziSolar=read('b',false)
  const states={midCivil,midSolar,ziCivil,ziSolar}
  for (const k of ['instant','ascendant']) assert.equal(new Set(Object.values(states).map(s=>s[k])).size,1)
  for (const k of ['baziClock','ziweiClock']) {
    assert.equal(midCivil[k],ziCivil[k])
    assert.equal(midSolar[k],ziSolar[k])
  }
  return { id:p.id, line, ...states }
})
const contrasts = Object.fromEntries([
  ['solarAtMidnight','midCivil','midSolar'],
  ['solarAtZi','ziCivil','ziSolar'],
  ['boundaryOnCivilClock','midCivil','ziCivil'],
  ['boundaryOnSolarClock','midSolar','ziSolar'],
].map(([name,left,right]) => [name, Object.fromEntries(columns.map(k =>
  [k,cases.filter(c=>c[left][k]!==c[right][k]).map(c=>c.id)]))]))
assert.deepEqual(contrasts.solarAtMidnight.day, [])
assert.deepEqual(contrasts.solarAtZi.day, ['FPX-036'])
assert.deepEqual(contrasts.solarAtMidnight.ziweiDate, [])
assert.deepEqual(contrasts.solarAtZi.ziweiDate, ['FPX-036'])
assert.deepEqual(contrasts.boundaryOnCivilClock.day, ['FPX-036','FPX-048'])
assert.deepEqual(contrasts.boundaryOnSolarClock.day, ['FPX-048'])
assert.deepEqual(contrasts.boundaryOnCivilClock.ziweiDate, ['FPX-036','FPX-048'])
assert.deepEqual(contrasts.boundaryOnSolarClock.ziweiDate, ['FPX-048'])
console.log(JSON.stringify({appVersion, chartPairsVersion:version,
  credit:'FatePal contributors, FatePal Chart Pairs 1.0.0, FPX-025 through FPX-048. Derived runs use the 23:00 boundary. Retain OpenFate credit and NOTICE.md.',
  license:'https://creativecommons.org/licenses/by/4.0/',contrasts,cases},null,2))
