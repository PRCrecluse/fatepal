// FatePal browser adapter. Uses the published calculation and prose rules directly.
// Never snap a user's birth input to the nearest entry in OpenFate's corpus.
import { rules, evaluate } from '../vendor/openfate/atlas/rules.mjs'
import {
  listZiweiPatterns,
  explainZiweiPattern,
} from '../vendor/openfate/ziwei-engine/src/patterns.cjs'
import bz from '@openfate/bazi-engine'
import { lifeBook } from '../vendor/openfate/corpus/book.mjs'
import { natal } from '../vendor/openfate/ziwei-engine/src/chart.cjs'
import { readZiweiChart } from '../vendor/openfate/ziwei-engine/src/readings.cjs'
import western from '../vendor/openfate/astrology-engine/src/index.cjs'
const pad = (n) => String(n).padStart(2, '0')
export function offsetText(x) {
  const n = Math.round(Math.abs(x * 60))
  return (x < 0 ? '-' : '+') + pad(Math.floor(n / 60)) + ':' + pad(n % 60)
}
export function readAll({
  date,
  time,
  gender,
  offset,
  longitude,
  latitude,
  solar = true,
  midnight = true,
}) {
  if (
    !['female', 'male'].includes(gender) ||
    typeof midnight !== 'boolean' ||
    typeof solar !== 'boolean'
  )
    throw new TypeError('Invalid gender or clock convention.')
  if (typeof date !== 'string' || typeof time !== 'string')
    throw new TypeError('Expected date and time strings.')
  const [year, month, day] = date.split('-').map(Number)
  const [hour, minute] = time.split(':').map(Number)
  if (
    !/^\d{4}-\d\d-\d\d$/.test(date) ||
    !/^([01]\d|2[0-3]):[0-5]\d$/.test(time) ||
    year < 1901 ||
    year > 2098 ||
    new Date(Date.UTC(year, month - 1, day)).toISOString().slice(0, 10) !== date
  )
    throw RangeError('Use a valid local date and HH:mm time in 1901–2098.')
  if (
    ![latitude, longitude, offset].every(Number.isFinite) ||
    Math.abs(longitude) > 180 ||
    Math.abs(latitude) >= 90 ||
    offset < -12 ||
    offset > 14 ||
    Math.abs(offset * 60 - Math.round(offset * 60)) > 1e-8
  )
    throw RangeError('Check longitude, latitude and the UTC offset in hours.')
  const datetime = date + 'T' + time + ':00' + offsetText(offset)
  const base = bz.calculateBaziChart({
    year,
    month,
    day,
    hour,
    minute,
    gender,
    timezone: offset,
    longitude,
    dstOffset: 0,
    dayBoundaryMode: midnight ? 'MIDNIGHT_00' : 'ZI_HOUR_23',
    enableTrueSolarTime: solar,
    daYunTimingVersion: 'DAYUN_SECOND_V2',
  })
  const row = {
    id: datetime + '/' + gender,
    dayMaster: base.dayMaster.char,
    pillars: base.pillars,
    interactions: base.interactions,
    daYun: base.daYun,
    fourPillars: Object.values(base.pillars)
      .map((p) => p.ganZhi)
      .join(' '),
    trueSolarDateTime: base.solarTimeInfo?.trueSolarDateTime ?? null,
    lunar: base.calendar.lunar,
  }
  const bazi = {
    chart: row,
    chapters: Object.entries(lifeBook(row)).map(([id, chapter]) => ({ id, ...chapter })),
  }
  const ziCore = natal({
    datetime,
    gender,
    longitude,
    clock: solar ? 'apparent-solar' : 'civil',
    dayBoundary: midnight ? 'midnight' : 'zi-23',
  })
  const westCore = western.calculateWesternChart({
    datetime,
    latitude,
    longitude,
    houseSystem: 'whole-sign',
    orb: 6,
  })
  const ziwei = readZiweiChart(ziCore),
    astro = western.readWesternChart(westCore)
  const assessment = evaluate(row.fourPillars)
  bazi.patterns = rules.map((r) => ({ ...r, ...assessment.entries.find((v) => v.id === r.id) }))
  ziwei.patterns = listZiweiPatterns().map((r) => explainZiweiPattern(ziCore, r.id))
  astro.patterns = western
    .listWesternPatterns()
    .map((r) => western.explainWesternPattern(westCore, r.id))
  return [bazi, { ...ziwei, timing: ziCore.timing }, astro]
}
