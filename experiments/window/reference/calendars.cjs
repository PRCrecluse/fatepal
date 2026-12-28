// Calendar and shared-dependency controls. No chart or scan module runs here.
'use strict'
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const root = path.resolve(process.argv[2])
const local = require('node:module').createRequire(path.join(root, 'package.json'))
const versions = {}
for (const key of ['lunar-javascript', 'lunar-lite', 'lunar-typescript',
  '@openfate/true-solar-time', '@openfate/bazi-engine', 'astronomy-engine']) {
  const folder = path.join(root, 'node_modules', key)
  versions[key] = JSON.parse(fs.readFileSync(path.join(folder, 'package.json'), 'utf8')).version
}
const { Solar } = local('lunar-javascript')
const lite = local('lunar-lite')
const { calculateMeeusEquationOfTime } = local('@openfate/true-solar-time')
const { dates, solarRows } = JSON.parse(fs.readFileSync(0, 'utf8'))
const solar = solarRows.map(({ id, row, iso, utc, offsetMinutes, lon }) => {
  const origin = Date.parse(iso + ':00Z')
  const eq = calculateMeeusEquationOfTime(new Date(utc))
  const difference = lon - offsetMinutes / 4
  const wrapped = (difference + 540) % 360 - 180
  const bzMinutes = 4 * wrapped + eq
  const zwSeconds = 60 * (4 * lon + eq - offsetMinutes)
  // BaZi extracts the clock's second component after moving the Date.
  // Zi Wei rounds the signed correction first and leaves longitude unwrapped.
  const display = ms => new Date(origin + ms).toISOString().slice(0, 19)
  return {
    id, row, equationMinutes: eq, rawDegrees: difference, wrappedDegrees: wrapped,
    bazi: display(bzMinutes * 60000), ziwei: display(Math.round(zwSeconds) * 1000)
  }
})
const calendarDates = new Set(dates)
for (const [i, { ziwei }] of solar.entries()) {
  const at = new Date(ziwei + 'Z')
  if (!solarRows[i].midnight && at.getUTCHours() === 23) at.setUTCDate(at.getUTCDate() + 1)
  calendarDates.add(at.toISOString().slice(0, 10))
}
const lunarDate = new Intl.DateTimeFormat('en-u-ca-chinese', {
  timeZone: 'UTC', year: 'numeric', month: 'numeric', day: 'numeric'
})
assert.equal(lunarDate.resolvedOptions().calendar, 'chinese')
const gregorian = {}
for (const day of [...calendarDates].sort()) {
  const parts = Object.fromEntries(
    lunarDate.formatToParts(new Date(day + 'T12:00:00Z')).map(k => [k.type, k.value])
  )
  const icu = [Number(parts.relatedYear), Number(parts.month), Number(parts.day)]
  assert(icu.every(Number.isInteger), 'Check lunar leap-month conventions before extending the sample')
  const a = Solar.fromYmd(...day.split('-').map(Number)).getLunar()
  const b = lite.solar2lunar(day)
  assert(!b.isLeap)
  assert.deepEqual(icu, [a.getYear(), a.getMonth(), a.getDay()], day)
  assert.deepEqual(icu, [b.lunarYear, b.lunarMonth, b.lunarDay], day)
  gregorian[day] = icu
}
const terms = {}
for (const [day, name] of [['2021-11-07', '立冬'], ['2024-02-04', '立春']]) {
  const term = Solar.fromYmd(...day.split('-').map(Number)).getLunar().getNextJie()
  assert.equal(term.getName(), name)
  const clock = term.getSolar().toYmdHms().replace(' ', 'T')
  terms[name] = { clock, utc: new Date(clock + '+08:00').toISOString().replace('.000Z', 'Z') }
}
process.stdout.write(JSON.stringify({
  node: process.version, icu: process.versions.icu, versions, gregorian, terms, solar
}))
