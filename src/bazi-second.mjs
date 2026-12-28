// MIT · Gregorian birth seconds for BaZi only. No chart lookup or time inference.
import bazi from '@openfate/bazi-engine'
import { resolveCivilTime } from '../vendor/fatepal/civil-time.mjs'

const profile = 'fatepal-bazi-second/1'
const version = 'DAYUN_SECOND_V2'
const fields = ['date','time','gender','longitude','latitude','offset','solar','midnight',
  'timeZone','requiredTzdb']
const keys = ['year','month','day','hour']
const pad = (n) => String(n).padStart(2,'0')
function requireValue(condition, code) {
  if (!condition) throw Object.assign(new TypeError(code), { code })
}
function validate(v, unit) {
  requireValue(!!v && typeof v === 'object' && !Array.isArray(v) &&
    [null,Object.prototype].includes(Object.getPrototypeOf(v)) &&
    Reflect.ownKeys(v).every((k) => {
      const d = Object.getOwnPropertyDescriptor(v,k)
      return fields.includes(k) && d.enumerable && Object.hasOwn(d,'value')
    }), 'INVALID_INPUT')
  const x = { solar:true, midnight:true, ...v }
  requireValue(typeof x.date === 'string' && /^\d{4}-\d\d-\d\d$/.test(x.date) &&
    x.date >= '1901-01-01' && x.date <= '2098-12-31' &&
    new Date(x.date + 'T00:00:00Z').toJSON()?.slice(0,10) === x.date, 'INVALID_DATE')
  const exact = unit === 'second'
  const pattern = exact ? /^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d$/ : /^(?:[01]\d|2[0-3]):[0-5]\d$/
  requireValue(typeof x.time === 'string' && pattern.test(x.time),
    exact ? 'EXPECTED_HH_MM_SS' : 'EXPECTED_HH_MM')
  requireValue(['female','male'].includes(x.gender), 'INVALID_GENDER')
  requireValue(Number.isFinite(x.longitude) && Math.abs(x.longitude) <= 180 &&
    Number.isFinite(x.latitude) && Math.abs(x.latitude) < 90, 'INVALID_COORDINATES')
  requireValue(typeof x.midnight === 'boolean' && typeof x.solar === 'boolean', 'INVALID_CLOCK')
  if (Object.hasOwn(x,'offset')) {
    requireValue(Number.isFinite(x.offset) && x.offset >= -12 && x.offset <= 14 &&
      Math.round(x.offset * 60) / 60 === x.offset, 'INVALID_OFFSET')
  }
  if (Object.hasOwn(x,'timeZone')) requireValue(typeof x.timeZone === 'string' &&
    x.timeZone.length > 0 && x.timeZone.length <= 96, 'INVALID_ZONE')
  if (Object.hasOwn(x,'requiredTzdb')) requireValue(x.timeZone && typeof x.requiredTzdb === 'string' &&
    /^\d{4}[a-z]+$/.test(x.requiredTzdb), 'INVALID_TZDB')
  return x
}

function describe(input, unit) {
  return { profile, unit, input,
    basis:{
      engine:'@openfate/bazi-engine 2.2.0', solarEngine:'@openfate/true-solar-time 4.0.2',
      terms:'lunar-javascript 1.7.7', version, interval:'CIVIL_INSTANT',
      pillarClock:input.solar ? 'SOLAR_CORRECTION_FROM_MINUTE_00' : 'CIVIL_SECOND',
      onset:'NOMINAL_BIRTHPLACE_CIVIL', offset:'TOTAL_INCLUDING_DST',
      dayBoundary:input.midnight ? 'MIDNIGHT_00' : 'ZI_HOUR_23',
    },
  }
}

// Test the actual second, including at historical transitions. A zone is
// independent evidence for the supplied total offset. Never pick a fold here.
function checkZone(input, local) {
  if (!input.timeZone) return { zone:null, reason:input.offset === undefined ? 'MISSING_TIMEZONE' : null }
  let resolved
  try {
    resolved = resolveCivilTime({ local, timeZone:input.timeZone })
  } catch (error) {
    if (error?.code === 'TIME_ZONE') return { zone:null, reason:'INVALID_TIMEZONE' }
    throw error
  }
  const { status,candidates,tzdb } = resolved
  const valid = (x) => x.offsetSeconds % 60 === 0 &&
    x.offsetSeconds >= -12*3600 && x.offsetSeconds <= 14*3600
  const index = candidates.findIndex((x) => valid(x) && x.offsetSeconds / 3600 === input.offset)
  const zone = { status,tzdb,candidates,occurrence:index === -1 ? null : index+1 }
  const reject = (reason) => ({ zone,reason })
  if (input.requiredTzdb && input.requiredTzdb !== tzdb) return reject('TZDB_MISMATCH')
  if (status === 'gap') return reject('NONEXISTENT_CIVIL_TIME')
  if (!candidates.some(valid)) return reject('UNSUPPORTED_ZONE_OFFSET')
  if (input.offset === undefined) return reject(status === 'fold' ? 'AMBIGUOUS_CIVIL_TIME' : 'MISSING_OFFSET')
  if (index === -1) return reject('OFFSET_MISMATCH')
  return { zone,reason:null }
}

function calculate(input, second) {
  const time = input.time.slice(0,5) + ':' + pad(second)
  const local = input.date + 'T' + time
  const { zone,reason } = checkZone(input,local)
  if (reason) {
    const sample = { second,local,utc:null,zone,clock:null,pillars:null,status:'UNAVAILABLE',
      reason,source:input.timeZone ? 'zone' : 'input',timing:null,onset:null }
    return { sample, engineInput:null, chart:null }
  }
  const utc = new Date(Date.parse(local + 'Z') - Math.round(input.offset * 60) * 60000)
    .toISOString().replace('.000Z','Z')
  if (zone && zone.candidates[zone.occurrence-1].utc !== utc) throw Error('ZONE_INSTANT_MISMATCH')
  const [year,month,day] = input.date.split('-').map(Number)
  const [hour,minute] = time.split(':').map(Number)
  const engineInput = {
    year,month,day,hour,minute,second,gender:input.gender,longitude:input.longitude,
    timezone:input.offset,dstOffset:0,calendarType:'solar',enableTrueSolarTime:input.solar,
    dayBoundaryMode:input.midnight ? 'MIDNIGHT_00' : 'ZI_HOUR_23',daYunTimingVersion:version,
  }
  const native = bazi.calculateBaziChart(engineInput)
  const { timing,isForward,startDate,startOffset,startYear,startAge,cycles } = native.daYun
  const ok = timing.status === 'CALCULATED'
  if (timing.version !== version || (ok ? timing.birthUtc !== utc :
    timing.status !== 'UNAVAILABLE' || !timing.reason)) throw Error('ENGINE_RECEIPT_MISMATCH')
  // The pinned true-solar dependency uses minute:00 as the base of its
  // correction. Its displayed seconds must never be incremented by hand.
  const clock = input.solar ? native.solarTimeInfo.trueSolarDateTime.replace(' ','T') : local
  const pillars = Object.fromEntries(keys.map((key) => [key,native.pillars[key].ganZhi]))
  const onset = ok ? { isForward,startDate,startOffset,startYear,startAge,firstCycle:cycles[0].ganZhi } : null
  const sample = { second,local,utc,zone,clock,pillars,status:timing.status,
    reason:timing.reason ?? null,source:'engine',timing,onset }
  // V2 may return legacy cycle values alongside an unavailable receipt.
  // Preserve the receipt, never promote that fallback to a second-level result.
  return { sample,engineInput,chart:ok ? native : { ...native,daYun:null } }
}

/** One stated HH:mm:ss. Reject minutes here so a missing second cannot become 00. */
export function baziSecond(value) {
  const input = validate(value,'second')
  return { ...describe(input,'second'), ...calculate(input,Number(input.time.slice(6))) }
}

// Group only by these discrete fields. Instants, raw intervals, remainders,
// and nominal onset timestamps are still available in every sample.
function state(s) {
  const o = s.onset
  return {
    zoneStatus:s.zone?.status ?? null,occurrence:s.zone?.occurrence ?? null,
    status:s.status,reason:s.reason,
    ...Object.fromEntries(keys.map((k) => [k,s.pillars?.[k] ?? null])),
    jieName:s.timing?.jieName ?? null,jieUtc:s.timing?.jieUtc ?? null,
    isForward:o?.isForward ?? null,firstCycle:o?.firstCycle ?? null,
    startYear:o?.startYear ?? null,startAge:o?.startAge ?? null,
    years:o?.startOffset.years ?? null,months:o?.startOffset.months ?? null,
    days:o?.startOffset.days ?? null,hours:o?.startOffset.hours ?? null,
  }
}

/** All 60 integer-second labels in HH:mm. Runs are inclusive, in birth order.
 * An unresolved local second still gets a row and a reason, never a guessed UTC.
 */
export function baziMinute(value) {
  const input = validate(value,'minute')
  const samples = Array.from({ length:60 },(_,second) => calculate(input,second).sample)
  const runs = []
  let previous = null
  for (const s of samples) {
    const current = state(s)
    const changed = previous ? Object.keys(current).filter((k) => current[k] !== previous[k]) : []
    if (!previous || changed.length) {
      runs.push({ fromSecond:s.second,throughSecond:s.second,changed,state:current })
    } else {
      runs.at(-1).throughSecond = s.second
    }
    previous = current
  }
  const calculated = samples.filter((s) => s.onset !== null)
  const counts = {
    seconds:samples.length,instants:samples.filter((s) => s.utc !== null).length,
    calculated:calculated.length,unavailable:samples.length-calculated.length,
    distinctPillars:new Set(samples.filter((s) => s.pillars).map((s) => Object.values(s.pillars).join(' '))).size,
    distinctOnsets:new Set(calculated.map((s) => s.onset.startDate)).size,
  }
  return { ...describe(input,'minute'),counts,runs,samples }
}
