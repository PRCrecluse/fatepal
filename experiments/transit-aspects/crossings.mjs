// MIT. Optional bounded UTC experiment. It brackets sign changes found by the
// sampling grid. It cannot rule out a tangent or a return within a grid cell.
import { createTransitReader, transitAngles, transitBodies, natalPoints } from '../../src/transit-aspects.mjs'

const fields = ['startUtcDate', 'endUtcDate', 'transit', 'natal', 'aspect', 'orb', 'boundary', 'stepHours']
const stamp = (seconds) => new Date(seconds * 1000).toISOString().replace('.000Z','Z')
const signed = (x) => (((x + 180) % 360 + 360) % 360) - 180
const ref = (doc, path) => path.slice(1).split('/').reduce((v,k) => v[k], doc)
function check(value, code) {
  if (!value) throw Object.assign(new RangeError(code), { code })
}
function midnight(date) {
  check(typeof date === 'string' && /^\d{4}-\d\d-\d\d$/.test(date) &&
    date >= '1900-01-01' && date <= '2099-12-31', 'INVALID_UTC_DATE')
  const seconds = Date.parse(date + 'T00:00:00Z') / 1000
  check(Number.isFinite(seconds) && stamp(seconds).startsWith(date), 'INVALID_UTC_DATE')
  return seconds
}

// Each interior aspect angle has two orientations. At 0 and 180 the two
// orientations coincide. Orb boundaries are offsets from the nominal angle.
function axes(angle, offset) {
  const set = new Set()
  for (const x of [angle - offset,angle + offset]) {
    if (x < 0 || x > 180) continue
    set.add(x)
    if (x !== 0 && x !== 180) set.add(-x)
  }
  return [...set]
}

export function bracketTransitCrossings(birth, options) {
  check(options && typeof options === 'object' && [Object.prototype,null].includes(Object.getPrototypeOf(options)) &&
    Reflect.ownKeys(options).every((k) => fields.includes(k) &&
      Object.hasOwn(Object.getOwnPropertyDescriptor(options,k),'value')), 'INVALID_SCAN')
  const { startUtcDate, endUtcDate, transit, natal, aspect, orb = 6, boundary = 'exact', stepHours = 24 } = options
  const from = midnight(startUtcDate), until = midnight(endUtcDate)
  check(until > from && [1,2,3,4,6,8,12,24].includes(stepHours), 'INVALID_SCAN_INTERVAL')
  const step = stepHours * 3600
  check((until - from) / step <= 4096, 'SCAN_LIMIT')
  check(transitBodies.includes(transit) && natalPoints.includes(natal) &&
    typeof aspect === 'string' && Object.hasOwn(transitAngles,aspect), 'INVALID_PAIR')
  check(boundary === 'exact' || boundary === 'orb', 'INVALID_BOUNDARY')
  check(Number.isFinite(orb) && orb <= 12 && orb >= 0 && (orb > 0 || boundary === 'exact'), 'INVALID_ORB')
  const axesDeg = axes(transitAngles[aspect], boundary === 'orb' ? orb : 0)
  const reader = createTransitReader(birth)
  const brackets = []
  let evaluations = 0
  const sample = (t) => {
    check(++evaluations <= 12288, 'SCAN_LIMIT')
    const utc = stamp(t)
    const doc = reader.at({ date:utc.slice(0,10), time:utc.slice(11,19), offset:0, transit, natal, aspect, orb })
    const row = doc.rows[0]
    const { motion, phase, inOrb, deviationDeg, speedDegPerDay } = row
    return { t, utc, delta:ref(doc,row.refs[0]) - ref(doc,row.refs[1]),
      motion, phase, inOrb, deviationDeg, speedDegPerDay }
  }
  const endpoint = ({ t, delta, ...point }, axis) => ({
    ...point, residualDeg:signed(delta - axis),
  })
  function cell(a, b, axis) {
    const error = (point) => signed(point.delta - axis)
    const lo = error(a), hi = error(b)
    // An exactly sampled equality belongs to the interval starting there.
    // A jump between +180 and -180 is the opposite point, never a contact.
    if (lo === 0) b = a
    else if (lo * hi >= 0 || Math.abs(hi - lo) >= 180) return
    while (b.t - a.t > 1) {
      const m = sample(Math.floor((a.t + b.t) / 2))
      const v = error(m)
      if (v === 0) { a = b = m; break }
      if (v * lo < 0) b = m
      else a = m
    }
    brackets.push({
      axisDeg:axis, kind:a.t === b.t ? 'SAMPLED_EQUALITY' : 'SIGN_CHANGE',
      left:endpoint(a,axis), right:endpoint(b,axis),
    })
  }
  try {
    let a = sample(from)
    for (let t = from + step; t <= until; t += step) {
      const b = sample(t)
      for (const axis of axesDeg) cell(a,b,axis)
      a = b
    }
  } finally {
    reader.close()
  }
  brackets.sort((a,b) => a.left.utc < b.left.utc ? -1 : a.left.utc > b.left.utc ? 1 : 0)
  return {
    profile:'fatepal-transit-brackets/1', from:stamp(from), until:stamp(until),
    endExclusive:true, stepHours, boundary, transit, natal, aspect, orb, axesDeg,
    gridSamples:(until-from) / step + 1, evaluations, exhaustive:false, brackets,
  }
}
