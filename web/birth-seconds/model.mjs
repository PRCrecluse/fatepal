// MIT. The form normalizes human-readable values. Every result uses the published module.
import { baziSecond,baziMinute } from '../../src/bazi-second.mjs'
import { cases } from '../../src/cases.mjs'
import { examples } from '../../experiments/window/examples.mjs'
import { resolveCivilTime } from '../../vendor/fatepal/civil-time.mjs'

export const languages = ['en','zh-CN','zh-TW']
export const titles = ['English','简体中文','繁體中文']
export const prefixes = ['','zh-cn/','zh-tw/']
export const samples = ['hour','exact','spring','solar-clock','fold-a','fold-b','gap','new-york','half-hour',
  'leap','late-zi','history']
export const fields = ['date','time','offset','timeZone','longitude','latitude','gender','solar','midnight']
export const esc = (v) => String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  .replaceAll('"','&quot;').replaceAll("'",'&#39;')
export const pad = (n) => String(n).padStart(2,'0')
export const wall = (v) => v?.replace('T',' ') ?? '—'
export const pillars = (s) => s.pillars ? Object.values(s.pillars).join(' ') : '—'
export const block = (a,b) => a === b ? pad(a) : pad(a) + '–' + pad(b)
export const symbolic = (o) => o ? ['years','months','days','hours'].map((k) => o.startOffset[k]).join(' / ') : '—'
export const selected = (d) => d.report.sample ?? d.report.samples[d.pin]
export function reference(d) {
  if (!d.report.runs) return null
  const i = d.compare === 'previous' ? d.pin - 1 : d.compare
  return i === d.pin ? null : d.report.samples[i] ?? null
}
export function offsetText(n) {
  const m = Math.round(Math.abs(n)*60)
  return (n<0 ? '-' : '+') + pad(Math.floor(m/60)) + ':' + pad(m%60)
}

function variant(id,side) {
  const p = cases.find((x) => x.id === id)
  return { ...p[side],...(p.zone && { timeZone:p.zone }) }
}
function fromWindow(id,time,offset) {
  const { zone,from,to,...input } = examples.find((x) => x.id === id).input
  return { ...input,time,offset,timeZone:zone }
}
export function preset(id) {
  if (!samples.includes(id)) throw RangeError('Unknown example')
  const morning = { date:'1995-06-15',time:'09:37',gender:'female',longitude:120,latitude:30,
    offset:8,solar:false,midnight:false }
  const spring = fromWindow('FPW-010','16:27',8)
  const [input,pin] = {
    hour:[morning,1],
    exact:[{ ...morning,time:'09:37:01' },1],
    spring:[spring,7],
    'solar-clock':[{ ...spring,solar:true },7],
    'fold-a':[{ ...variant('FPX-070','a'),time:'02:33' },15],
    'fold-b':[{ ...variant('FPX-070','b'),time:'02:33' },15],
    gap:[fromWindow('FPW-006','02:17',-5),7],
    'new-york':[variant('FPX-049','a'),7],
    'half-hour':[variant('FPX-066','b'),7],
    leap:[{ ...variant('FPX-001','a'),time:'23:55:07' },7],
    'late-zi':[{ ...variant('FPX-001','b'),time:'23:55:07' },7],
    history:[{ ...fromWindow('FPW-009','23:48',5.5),date:'1919-12-31',solar:false },44],
  }[id]
  return { id,input,pin }
}

export class FieldError extends Error {
  constructor(key,code,slots = []) {
    super(code)
    this.key = key
    this.code = code
    this.slots = slots
  }
}
const bad = (...a) => { throw new FieldError(...a) }
const numeric = (s) => /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(s) ? Number(s) : NaN
export function parseOffset(raw) {
  const s = String(raw).trim().replace(/^UTC/i,'').replace('−','-')
  const p = /^([+-]?)(\d{1,2}):([0-5]\d)$/.exec(s)
  const n = p ? (p[1] === '-' ? -1 : 1) * (+p[2]*60 + +p[3])/60 : numeric(s)
  if (Object.is(n,-0)) return null
  return Number.isFinite(n) && n >= -12 && n <= 14 && Math.round(n*60)/60 === n ? n : null
}

function validateClock({date,time}) {
  if (typeof date !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(date) ||
    date < '1901-01-01' || date > '2098-12-31' ||
    new Date(date + 'T00:00:00Z').toJSON()?.slice(0,10) !== date) bad('date','date')
  if (typeof time !== 'string' || !/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(time))
    bad('time','time')
}

// Offset choices can change within a historical minute. Check every second
// without selecting an occurrence or passing a second offset to the chart.
export function zoneSlots(x) {
  validateClock(x)
  if (!x.timeZone) bad('timeZone','zone')
  const first = x.time.length === 8 ? Number(x.time.slice(6)) : 0
  const last = x.time.length === 8 ? first : 59
  const slots = []
  let previous
  for (let k=first;k<=last;k++) {
    const local = x.date + 'T' + x.time.slice(0,5) + ':' + pad(k)
    let z
    try { z = resolveCivilTime({ local,timeZone:x.timeZone }) }
    catch { bad('timeZone','zone') }
    const key = z.status + '/' + z.candidates.map((c) => c.offsetSeconds).join('/')
    if (key !== previous) {
      slots.push({ from:k,through:k,status:z.status,candidates:z.candidates.map((c) => ({
        ...c,end:c.utc,supported:c.offsetSeconds%60 === 0 &&
          c.offsetSeconds >= -43200 && c.offsetSeconds <= 50400,
      })) })
    } else {
      const end = slots.at(-1)
      end.through = k
      for (const [i,v] of z.candidates.entries()) end.candidates[i].end = v.utc
    }
    previous = key
  }
  return slots
}

export function parseInput(x) {
  validateClock(x)
  const offset = parseOffset(x.offset)
  if (offset === null) {
    if (x.timeZone && !x.offset) {
      const options = zoneSlots(x)
      if (options.every((s) => s.status === 'gap')) bad('time','gap',options)
      if (!options.some((s) => s.candidates.some((c) => c.supported))) bad('timeZone','unsupported',options)
      bad('offset','choose',options)
    }
    bad('offset','offset')
  }
  const longitude = numeric(x.longitude), latitude = numeric(x.latitude)
  if (!Number.isFinite(longitude) || Math.abs(longitude)>180) bad('longitude','longitude')
  if (!Number.isFinite(latitude) || Math.abs(latitude)>=90) bad('latitude','latitude')
  if (!['female','male'].includes(x.gender)) bad('gender','gender')
  for (const key of ['solar','midnight']) if (!['true','false'].includes(x[key])) bad(key,key)
  return { date:x.date,time:x.time,offset,longitude,latitude,gender:x.gender,
    solar:x.solar === 'true',midnight:x.midnight === 'true',...(x.timeZone && { timeZone:x.timeZone }) }
}

export function evaluate(request,expand = false) {
  const { input } = request
  const exact = input.time.length === 8
  const report = exact && !expand ? baziSecond(input) : baziMinute(
    exact ? { ...input,time:input.time.slice(0,5) } : input)
  const rows = report.samples ?? [report.sample]
  if (rows.every((s) => s.source === 'zone' && s.reason === 'INVALID_TIMEZONE')) bad('timeZone','zone')
  if (rows.every((s) => s.source === 'zone' && s.reason === 'OFFSET_MISMATCH'))
    bad('offset','mismatch',zoneSlots(input))
  const pin = exact ? Number(input.time.slice(6)) :
    request.pin ?? report.runs[1]?.fromSecond ?? 0
  if (!Number.isInteger(pin) || pin<0 || pin>59) throw RangeError('Invalid second')
  return { request,report,pin,compare:'previous' }
}

export function differences(a,b) {
  if (!a || !b) return null
  const start = (s) => Date.parse(s.onset.startDate.replace(' ','T') + 'Z')
  // UTC arithmetic here compares nominal calendar labels, not elapsed UTC time at onset.
  return {
    seconds:b.second-a.second,
    nominal:a.onset && b.onset ? (start(b)-start(a))/1000 : null,
    pillars:a.pillars && b.pillars ? Object.keys(a.pillars).filter((k) => a.pillars[k] !== b.pillars[k]) : [],
  }
}
export function exportData(d) {
  return { recordedInput:d.request.input,example:d.request.id || null,selectedSecond:d.pin,
    comparisonSecond:reference(d)?.second ?? null,result:d.report }
}
