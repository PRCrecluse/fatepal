// MIT. Two calls to OpenFate's raw position engine. Cross-chart selection and
// the local direction test are FatePal calculations. No readings are generated.
import western from '../vendor/openfate/astrology-engine/src/index.cjs'
import { resolveCivilTime } from '../vendor/fatepal/civil-time.mjs'

export const transitBodies = Object.freeze([
  'Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto',
])
export const natalPoints = Object.freeze([...transitBodies, 'Ascendant', 'Midheaven'])
export const transitAngles = Object.freeze({
  conjunction: 0, sextile: 60, square: 90, trine: 120, opposition: 180,
})
const types = Object.keys(transitAngles)
const clockKeys = ['date', 'time', 'offset', 'timeZone', 'requiredTzdb']
const birthKeys = [...clockKeys, 'gender', 'latitude', 'longitude', 'solar', 'midnight']
const queryKeys = [...clockKeys, 'orb', 'transit', 'natal', 'aspect']
const datePattern = /^\d{4}-\d\d-\d\d$/
const minute = /^(?:[01]\d|2[0-3]):[0-5]\d$/
const second = /^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d$/
const has = Object.hasOwn
const pad = (x) => String(x).padStart(2, '0')
const signed = (x) => (((x + 180) % 360 + 360) % 360) - 180
const copy = (value) => JSON.parse(JSON.stringify(value))
const profile = 'fatepal-transit-aspects/1'
const method = Object.freeze({
  engine: 'openfate-western-natal/1',
  ephemeris: 'astronomy-engine@2.1.19',
  zodiac: 'tropical',
  frame: 'geocentric-true-ecliptic-of-date',
  natal: 'FIXED_AT_BIRTH',
  orb: 'INCLUSIVE_UNROUNDED_DEGREES',
  velocity: 'OPENFATE_CENTERED_ONE_HOUR_EACH_SIDE',
  direction: 'LOCAL_ORB_RATE_AT_TARGET',
  upstreamTool: 'calculate_western_natal_chart',
})

function check(condition, code) {
  if (!condition) throw Object.assign(new TypeError(code), { code })
}
function record(x, keys) {
  return !!x && typeof x === 'object' && [Object.prototype, null].includes(Object.getPrototypeOf(x)) &&
    Reflect.ownKeys(x).every((key) => {
      const d = Object.getOwnPropertyDescriptor(x, key)
      return keys.includes(key) && d.enumerable && has(d,'value')
    })
}
function dateValid(value, first, last) {
  return typeof value === 'string' && datePattern.test(value) && value >= first + '-01-01' &&
    value <= last + '-12-31' && new Date(value + 'T00:00:00Z').toJSON()?.slice(0,10) === value
}
function offsetText(n) {
  const m = Math.round(Math.abs(n) * 60)
  return (n < 0 ? '-' : '+') + pad(Math.floor(m / 60)) + ':' + pad(m % 60)
}
function clock(x, part) {
  const birth = part === 'BIRTH'
  const require = (c, reason) => check(c, part + '_' + reason)
  require(dateValid(x.date, birth ? 1901 : 1900, birth ? 2098 : 2099), 'INVALID_DATE')
  require(has(x,'time') && x.time !== null && x.time !== '', 'MISSING_TIME')
  require(typeof x.time === 'string' && (minute.test(x.time) || (!birth && second.test(x.time))), 'INVALID_TIME')
  const precision = x.time.length === 5 ? 'minute' : 'second'
  const local = x.date + 'T' + x.time + (precision === 'minute' ? ':00' : '')
  const provided = has(x, 'offset')
  if (provided) require(Number.isFinite(x.offset) && x.offset >= -12 && x.offset <= 14 &&
    Math.abs(x.offset * 60 - Math.round(x.offset * 60)) <= 1e-8, 'INVALID_OFFSET')
  let zone = null
  if (has(x,'requiredTzdb')) require(has(x,'timeZone') && typeof x.requiredTzdb === 'string' &&
    /^\d{4}[a-z]{1,3}$/.test(x.requiredTzdb), 'INVALID_TZDB')
  if (has(x, 'timeZone')) {
    let resolved
    try {
      resolved = resolveCivilTime({ local, timeZone:x.timeZone })
    } catch (err) {
      require(false, err?.code === 'TIME_ZONE' ? 'INVALID_ZONE' : 'ZONE_CHECK_UNAVAILABLE')
    }
    const { candidates, status, tzdb } = resolved
    if (has(x,'requiredTzdb')) require(tzdb === x.requiredTzdb, 'TZDB_MISMATCH')
    require(status !== 'gap', 'NONEXISTENT_CIVIL_TIME')
    require(candidates.some((c) => c.offsetSeconds % 60 === 0 &&
      c.offsetSeconds >= -43200 && c.offsetSeconds <= 50400), 'UNSUPPORTED_ZONE_OFFSET')
    if (status === 'fold') require(provided, 'AMBIGUOUS_CIVIL_TIME')
    require(provided, 'MISSING_OFFSET')
    const index = candidates.findIndex((c) => c.offsetSeconds === Math.round(x.offset * 60) * 60)
    require(index >= 0, 'OFFSET_MISMATCH')
    zone = { timeZone:x.timeZone, status, tzdb, occurrence:index + 1, count:candidates.length }
  }
  require(provided, 'MISSING_OFFSET')
  return { datetime:local + offsetText(x.offset), precision, zone }
}

function raw(c, extra) {
  let value
  try {
    value = western.calculateWesternChart({ datetime:c.datetime, ...extra })
  } catch (err) {
    if (extra.latitude !== undefined && err instanceof RangeError)
      check(false, 'BIRTH_ANGLES_UNAVAILABLE')
    throw err
  }
  const { profile, input, policy, instant, positions, angles } = value
  check(profile === method.engine && policy.ephemeris === method.ephemeris &&
    policy.frame === method.frame && policy.zodiac === method.zodiac &&
    positions.length === transitBodies.length && positions.every((p,i) =>
      p.body === transitBodies[i] && Number.isFinite(p.longitude) && Number.isFinite(p.speedDegPerDay)),
  'UNEXPECTED_WESTERN_PROFILE')
  // Keep the original paths used by the upstream tool. No within-chart aspects
  // or prose summaries participate in the cross-chart calculation.
  return { profile, input, policy, instant, positions, angles, precision:c.precision, zone:c.zone }
}

function birthSource(x) {
  check(record(x,birthKeys), 'INVALID_BIRTH')
  const c = clock(x, 'BIRTH')
  check(['female','male'].includes(x.gender) &&
    ['solar','midnight'].every((k) => !has(x,k) || typeof x[k] === 'boolean'), 'INVALID_BIRTH_SETTINGS')
  check(Number.isFinite(x.longitude) && Math.abs(x.longitude) <= 180 &&
    Number.isFinite(x.latitude) && Math.abs(x.latitude) < 90, 'INVALID_BIRTH_COORDINATES')
  return raw(c, { latitude:x.latitude, longitude:x.longitude, houseSystem:'whole-sign', orb:6 })
}

function selection(q) {
  check(record(q,queryKeys), 'INVALID_TARGET')
  const c = clock(q, 'TARGET')
  const orb = has(q,'orb') ? q.orb : 6
  check(Number.isFinite(orb) && orb >= 0 && orb <= 12, 'INVALID_ORB')
  for (const [k, options] of [['transit',transitBodies], ['natal',natalPoints], ['aspect',types]])
    check(!has(q,k) || options.includes(q[k]), 'INVALID_' + k.toUpperCase())
  return { c, orb, transit:q.transit ?? null, natal:q.natal ?? null, aspect:q.aspect ?? null }
}

function fixedPoints(natal) {
  return [
    ...natal.positions.map((p, i) => ({
      body:p.body, longitude:p.longitude, ref:'/natal/positions/' + i + '/longitude',
    })),
    { body:'Ascendant', longitude:natal.angles.ascendant, ref:'/natal/angles/ascendant' },
    { body:'Midheaven', longitude:natal.angles.midheaven, ref:'/natal/angles/midheaven' },
  ]
}

// Pick the closest of the five angles unless a particular one was requested.
// Adjacent angles are at least 30 degrees apart. At orb <= 12 no hit can tie.
function contact(p, index, n, q) {
  const delta = signed(p.longitude - n.longitude)
  const separation = Math.abs(delta)
  let type = q.aspect ?? types[0]
  let deviation = Math.abs(separation - transitAngles[type])
  let tie = false
  if (!q.aspect) {
    for (let i = 1; i < types.length; i++) {
      const error = Math.abs(separation - transitAngles[types[i]])
      if (error === deviation) tie = true
      if (error < deviation) {
        type = types[i]
        deviation = error
        tie = false
      }
    }
  }
  const angle = transitAngles[type]
  const inOrb = deviation <= q.orb
  // A fixed non-nearest angle can be on either side at 0 or 180 degrees.
  // No unique signed error is available at such an out-of-orb cusp.
  const cusp = deviation !== 0 && (separation === 0 || separation === 180)
  const signedErrorDeg = cusp ? null : delta - (delta < 0 ? -angle : angle)
  const rate = !cusp && deviation !== 0 && p.motion !== 'stationary'
    ? Math.sign(signedErrorDeg) * p.speedDegPerDay : null
  const trend = cusp ? 'ambiguous' : deviation === 0 ? 'exact' :
    p.motion === 'stationary' ? 'stationary' : rate < 0 ? 'closing' : 'opening'
  const phase = !inOrb ? null :
    trend === 'closing' ? 'applying' : trend === 'opening' ? 'separating' : trend
  return {
    id:[p.body,type,n.body].join(':'), transit:p.body, natal:n.body, type,
    angleDeg:angle, separationDeg:separation, deviationDeg:deviation,
    signedErrorDeg, marginDeg:q.orb - deviation, inOrb, nearestTie:tie,
    motion:p.motion, speedDegPerDay:p.speedDegPerDay, orbRateDegPerDay:rate, trend, phase,
    refs:['/transit/positions/' + index + '/longitude', n.ref, '/transit/positions/' + index + '/speedDegPerDay'],
  }
}

function target(query) {
  const q = selection(query)
  return { q, transit:raw(q.c, { orb:q.orb }) }
}

function read(natal, { q, transit }) {
  const rows = []
  const fixed = fixedPoints(natal).filter((n) => !q.natal || n.body === q.natal)
  for (const [i,p] of transit.positions.entries()) {
    if (q.transit && q.transit !== p.body) continue
    for (const n of fixed) rows.push(contact(p,i,n,q))
  }
  // ES stable sort keeps the engine body order on an exact tie.
  rows.sort((a,b) => a.deviationDeg - b.deviationDeg)
  const inOrb = rows.filter((x) => x.inOrb).length
  return {
    profile, method, natal:copy(natal), transit,
    targetRelation:transit.instant < natal.instant ? 'before' : transit.instant === natal.instant ? 'same' : 'after',
    selection:{ transit:q.transit, natal:q.natal, aspect:q.aspect, orb:q.orb },
    counts:{ pairs:rows.length, inOrb, outside:rows.length - inOrb },
    rows,
  }
}

/** Fixed natal longitudes, repeatable single-instant queries. No process or network I/O. */
export function createTransitReader(birth) {
  let natal = birthSource(birth)
  return {
    at(query) {
      check(natal !== null, 'READER_CLOSED')
      return read(natal,target(query))
    },
    close() { natal = null },
  }
}

export function transitAspects(birth, query) {
  return read(birthSource(birth),target(query))
}


/** Compare two natal charts at one fixed target instant. Only matching
 * body, aspect and natal point IDs participate in a phase comparison. */
export function compareTransitAspects(first, second, query) {
  const { q, transit } = target(query)
  const left = read(birthSource(first), { q,transit })
  const right = read(birthSource(second), { q,transit:copy(transit) })
  const hits = (side) => new Map(side.rows.filter((r) => r.inOrb).map((r) => [r.id,r.phase]))
  const a = hits(left), b = hits(right)
  const only = (x,y) => [...x.keys()].filter((id) => !y.has(id))
  const shared = [...a.keys()].filter((id) => b.has(id))
  const phaseChanges = shared.filter((id) => a.get(id) !== b.get(id))
    .map((id) => ({ id, left:a.get(id), right:b.get(id) }))
  return {
    profile, left, right,
    comparison:{ shared, leftOnly:only(a,b), rightOnly:only(b,a), phaseChanges },
  }
}
