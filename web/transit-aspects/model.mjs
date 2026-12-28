// MIT. Shared by the page generator and local browser bundle.
import { transitAspects, compareTransitAspects, transitBodies, natalPoints, transitAngles } from '../../src/transit-aspects.mjs'
import { resolveCivilTime } from '../../vendor/fatepal/civil-time.mjs'
import { morning, afternoon, sharedTime, edge, foldTargets, phaseTargets, station, spring } from '../../experiments/transit-aspects/cases.mjs'

export { transitBodies, natalPoints, transitAngles }
export const languages = ['en', 'zh-CN', 'zh-TW']
export const titles = ['English', '简体中文', '繁體中文']
export const prefixes = ['', 'zh-cn/', 'zh-tw/']
export const samples = ['same','edge','outside','new-york-a','new-york-b','auckland-a','auckland-b','passes','station','axes']
export const esc = (x) => String(x).replaceAll('&','&amp;').replaceAll('<','&lt;')
  .replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const pad = (x) => String(x).padStart(2,'0')
export function offsetText(n) {
  const m = Math.round(Math.abs(n) * 60)
  return (n < 0 ? '-' : '+') + pad(Math.floor(m / 60)) + ':' + pad(m % 60)
}
export const utc = (s) => s.replace('.000Z','Z').replace('T',' ')
export const key = (r) => r.transit + ':' + r.natal
export const atUTC = (s) => ({ date:s.slice(0,10),time:s.slice(11,19),offset:0,orb:6 })
const birth = ({ date,time,longitude,latitude,offset }) => ({ date,time,longitude,latitude,offset })
export function preset(id) {
  if (!samples.includes(id)) throw RangeError('Unknown synthetic example')
  const selected = {
    same:[sharedTime,'Sun:Jupiter'], edge:[edge(50),'Sun:Saturn'], outside:[edge(51),'Sun:Saturn'],
    'new-york-a':[foldTargets[0],'Moon:Saturn'], 'new-york-b':[foldTargets[1],'Moon:Saturn'],
    'auckland-a':[phaseTargets[0],'Moon:Midheaven'], 'auckland-b':[phaseTargets[1],'Moon:Midheaven'],
    passes:[atUTC('2023-06-20T14:53:26Z'),'Pluto:Uranus'], station:[station,'Neptune:Pluto'],
    axes:[spring,'Uranus:Midheaven'],
  }[id]
  const [{ date,time,offset,timeZone },pin] = selected
  return { id,a:birth(morning),b:id === 'same' ? birth(afternoon) : null,pin,
    query:{ date,time,offset,orb:6,...(timeZone && { timeZone }) } }
}

export class FieldError extends Error {
  constructor(key,code,slots = []) {
    super(code)
    this.key = key
    this.code = code
    this.slots = slots
  }
}
const bad = (...args) => { throw new FieldError(...args) }
const number = (s) => /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(s) ? Number(s) : NaN
const minute = /^(?:[01]\d|2[0-3]):[0-5]\d$/
const second = /^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d$/
function validateClock(x,side) {
  const target = side === 'q', s = x.date
  if (!/^\d{4}-\d\d-\d\d$/.test(s) ||
    s < (target ? '1900-01-01' : '1901-01-01') || s > (target ? '2099-12-31' : '2098-12-31') ||
    new Date(s + 'T00:00:00Z').toJSON()?.slice(0,10) !== s)
    bad(side + '-date',target ? 'targetDate' : 'birthDate')
  if (!(minute.test(x.time) || (target && second.test(x.time))))
    bad(side + '-time',target ? 'targetTime' : 'birthTime')
}
export function parseOffset(value) {
  const s = String(value).trim().replace(/^UTC/i,'').replace('−','-')
  const parts = /^([+-]?)(\d{1,2}):([0-5]\d)$/.exec(s)
  const n = parts ? (parts[1] === '-' ? -1 : 1) * (+parts[2] * 60 + +parts[3]) / 60 : number(s)
  if (Object.is(n,-0)) return null
  return Number.isFinite(n) && n >= -12 && n <= 14 &&
    Math.abs(n * 60 - Math.round(n * 60)) < 1e-8 ? Math.round(n * 60) / 60 : null
}
export function zoneSlots(x,side) {
  validateClock(x,side)
  if (!x.timeZone) bad(side + '-timeZone','zone')
  let z
  try { z = resolveCivilTime({ local:x.date + 'T' + x.time, timeZone:x.timeZone }) }
  catch { bad(side + '-timeZone','zone') }
  if (z.status === 'gap') bad(side + '-time','gap')
  const slots = z.candidates.map((c) => ({ ...c, chartOffset:c.offsetSeconds % 60 === 0 &&
    c.offsetSeconds >= -43200 && c.offsetSeconds <= 50400 ? c.offsetSeconds / 3600 : null }))
  if (slots.every((s) => s.chartOffset === null)) bad(side + '-timeZone','seconds')
  return slots
}
function clock(x,side) {
  validateClock(x,side)
  const offset = parseOffset(x.offset)
  if (x.timeZone) {
    const slots = zoneSlots(x,side)
    if (!slots.some((s) => s.chartOffset !== null && s.chartOffset === offset))
      bad(side + '-offset',x.offset ? 'mismatch' : slots.length > 1 ? 'fold' : 'choose',slots)
  }
  if (offset === null) bad(side + '-offset','offset')
  return { date:x.date,time:x.time,offset,...(x.timeZone && { timeZone:x.timeZone }) }
}
export function parseBirth(x,side) {
  const c = clock(x,side)
  const longitude = number(x.longitude), latitude = number(x.latitude)
  if (!(Math.abs(longitude) <= 180)) bad(side + '-longitude','longitude')
  if (!(Math.abs(latitude) < 90)) bad(side + '-latitude','latitude')
  return { ...c,longitude,latitude }
}
export function parseQuery(x) {
  const c = clock(x,'q'), orb = number(x.orb)
  if (!(orb >= 0 && orb <= 12)) bad('q-orb','orb')
  return { ...c,orb }
}

// Date arithmetic advances the entered wall label. The explicit offset stays
// fixed. The next parse checks any named zone before computing a new result.
export function advance(q,seconds) {
  if (![1,60,3600,86400].includes(Math.abs(seconds))) bad('q-time','targetTime')
  const start = q.date + 'T' + q.time + (q.time.length === 5 ? ':00' : '') + 'Z'
  const at = new Date(Date.parse(start) + seconds * 1000).toISOString()
  const end = q.time.length === 5 && Math.abs(seconds) > 1 ? 16 : 19
  const next = { ...q,date:at.slice(0,10),time:at.slice(11,end) }
  if (next.date < '1900-01-01' || next.date > '2099-12-31') bad('q-date','edge')
  return next
}

// The common chart schema requires a gender flag. Western geometry ignores it.
// Do not ask for, retain or infer a person's gender in this browser tool.
const adapter = (v) => ({ ...v,gender:'female' })
export function evaluate(request) {
  const { a,b,query } = request
  const pair = b ? compareTransitAspects(adapter(a),adapter(b),query) : null
  const output = pair || transitAspects(adapter(a),query)
  const docs = pair ? [pair.left,pair.right] : [output]
  const right = pair ? new Map(pair.right.rows.map((v) => [key(v),v])) : null
  const rows = docs[0].rows.map((x) => {
    const entries = right ? [x,right.get(key(x))] : [x]
    const contacts = entries.filter((r) => r.inOrb)
    const shared = contacts.length === 2 && contacts[0].type === contacts[1].type
    return { key:key(x),transit:x.transit,natal:x.natal,entries,shared,
      any:contacts.length > 0,only:entries.length === 2 && contacts.length === 1,
      switched:contacts.length === 2 && !shared,
      changed:shared && contacts[0].phase !== contacts[1].phase,
      score:Math.min(...entries.map((r) => r.deviationDeg)) }
  }).sort((a,b) => a.score-b.score)
  const preferred = rows.find((r) => r.key === request.pin) ||
    rows.find((r) => r.changed) || rows.find((r) => r.only) || rows[0]
  return { request,output,docs,rows,pin:preferred.key }
}

export const pageSize = 10
export const initialFilters = () => ({ view:'either', transit:'',natal:'',type:'' })
export const viewIds = (pair) => ['either','all',...(pair ? ['shared','only','switched','changed'] : []),
  'applying','separating','stationary','exact','outside']
export function matchingRows(d,filters) {
  const { view,transit,natal,type } = filters
  if (!viewIds(d.docs.length === 2).includes(view)) throw RangeError('Unknown view')
  return d.rows.filter((r) => {
    if ((transit && transit !== r.transit) || (natal && natal !== r.natal)) return false
    const entries = r.entries.filter((v) => !type || v.type === type)
    if (!entries.length) return false
    if (view === 'all') return true
    if (view === 'either') return entries.some((v) => v.inOrb)
    if (view === 'outside') return !r.any
    if (view === 'only') return r.only && entries.some((v) => v.inOrb)
    if (view === 'shared') return r.shared
    if (view === 'switched') return r.switched
    if (view === 'changed') return r.changed
    return entries.some((v) => v.phase === view)
  })
}
export const valueAt = (o,p) => p.slice(1).split('/').reduce((v,k) => v[k],o)
