// SPDX-License-Identifier: MIT
// Recompute both instants of a local clock minute. No account, network or user input.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { appVersion, resolveZone } from '../../src/index.mjs'
import { readingComparison } from '../../src/reading-comparison.mjs'

export const sha = value => createHash('sha256').update(value).digest('hex')
const source = readFileSync(new URL('../../data/pairs.jsonl', import.meta.url))
const archive = 'a53318b5febfc01f37f97406bf299eb55457762cf7c7b1a2d6975d7fececacb5'
assert.equal(sha(source), archive)
export const cases = source.toString('utf8').trim().split('\n').map(JSON.parse).filter(c => c.topic === 'fold')
assert.equal(cases.length, 24)
const pad = n => String(n).padStart(2, '0')
const hhmm = n => pad(Math.floor(n / 60)) + ':' + pad(n % 60)
const minute = str => Number(str.slice(0, 2)) * 60 + Number(str.slice(3))
const kinds = { unchanged: '.', both: 'B', 'reading-only': 'T', 'evidence-only': 'E' }
const languages = ['en', 'zh']
const sideNames = ['left','right']
const flags = (x, lang) => x.chapters.map(c => {
  const code = kinds[c[lang].kind]
  assert.ok(code)
  return code
}).join('')

/** Find the complete repeated interval containing the archived minute, including its endpoints. */
export function windowFor(c) {
  const { id, zone, a, b } = c
  assert.deepEqual({ ...a, offset: b.offset }, b)
  assert.equal(a.solar, false)
  assert.equal(a.midnight, true)
  const width = Math.round(60 * (a.offset - b.offset))
  assert.ok([30, 60].includes(width))
  const sample = minute(a.time)
  const lookup = n => resolveZone({ date: a.date, time: hhmm(n) }, zone)
  let first = sample
  while (first > sample - width && lookup(first - 1).status === 'fold') first--
  const last = first + width - 1
  assert.ok(first > 0 && first <= sample && sample <= last && last < 1439)
  assert.equal(lookup(first - 1).status, 'unique')
  assert.equal(lookup(last + 1).status, 'unique')
  const slots = []
  for (let n = first; n <= last; n++) {
    const z = lookup(n)
    assert.equal(z.status,'fold')
    assert.deepEqual(z.candidates.map(v => v.chartOffset), [a.offset,b.offset])
    const utc = z.candidates.map(v => v.utc)
    assert.equal(Date.parse(utc[1]) - Date.parse(utc[0]), width * 60000)
    slots.push({ time: hhmm(n), utc })
  }
  return { id, zone, date: a.date, latitude: a.latitude, longitude: a.longitude,
    gender: a.gender, sample: a.time, first: hhmm(first), last: hhmm(last),
    minutes: width, earlier_offset: a.offset, later_offset: b.offset, slots }
}

function summarize(c, slot, solar, result, columns) {
  const profile = solar ? 'solar_00' : 'civil_00'
  const key = { id:c.id, time:slot.time, profile }
  const sample = slot.time === c.a.time
  assert.deepEqual(result.changedInputs,['offset'])
  const readings = sideNames.map((name, i) => {
    const s = result[name]
    if (sample && !solar) assert.deepEqual(s, c[name])
    assert.equal(s.instant, slot.utc[i].replace('Z','.000Z'))
    return { ...key, side: i ? 'B' : 'A', zone:c.zone, date:c.a.date,
      offset: (i ? c.b : c.a).offset, utc:slot.utc[i], bazi_clock:s.baziClock, ziwei_clock:s.ziweiClock,
      placement_date:s.ziweiDate, pillars:s.pillars, life:s.lifeBranch, body:s.bodyBranch,
      ascendant:s.ascendant, rising:s.ascendantSign, midheaven:s.midheaven }
  })
  const [a, b] = readings
  const comparison = { ...key, sample, pillars:a.pillars !== b.pillars, life:a.life !== b.life,
    body:a.body !== b.body, rising:a.rising !== b.rising, placement:a.placement_date !== b.placement_date,
    angle:a.ascendant !== b.ascendant, meridian:a.midheaven !== b.midheaven }
  assert.deepEqual(result.chapters.map(c => c.system + '/' + c.id), columns)
  for (const lang of languages) {
    const view = flags(result,lang)
    const count = result.counts[lang]
    assert.equal(view.length,39)
    assert.equal(count.reading, view.replace(/[.E]/g,'').length)
    assert.equal(count.evidence, view.replace(/[.T]/g,'').length)
    assert.equal(count.evidenceOnly, view.replace(/[^E]/g,'').length)
    comparison[lang + '_text'] = count.reading
    comparison[lang + '_cited'] = count.evidence
    comparison[lang + '_evidence_only'] = count.evidenceOnly
    comparison[lang + '_chapters'] = view
  }
  return { readings, comparison }
}

export function replay(id, time, progress = () => {}) {
  const selected = id ? cases.filter(c => c.id === id) : cases
  if (!selected.length || (time && !id)) throw RangeError('Select FPX-049 through FPX-072.')
  const windows = [], readings = [], comparisons = []
  let columns
  for (const c of selected) {
    const {slots, ...record} = windowFor(c)
    windows.push(record)
    const subset = time ? slots.filter(m => m.time === time) : slots
    if (!subset.length) throw RangeError('Choose a repeated HH:mm minute on this local date.')
    for (const slot of subset) {
      for (const solar of [false,true]) {
        const [a,b] = [c.a,c.b].map(x => ({...x,time:slot.time,solar}))
        const full = readingComparison(a,b)
        columns ??= full.chapters.map(c => c.system + '/' + c.id)
        const output = summarize(c,slot,solar,full,columns)
        readings.push(...output.readings)
        comparisons.push(output.comparison)
      }
    }
    progress(c.id, comparisons.length)
  }
  const totals = {}
  for (const name of ['civil_00','solar_00']) {
    const rows = comparisons.filter(r => r.profile === name)
    const sum = { minutes:rows.length }
    for (const k of ['pillars','life','body','rising','placement','angle','meridian']) {
      sum[k] = rows.filter(r => r[k]).length
    }
    for (const lang of languages) {
      const count = suffix => rows.map(r => r[lang + '_' + suffix])
      sum[lang] = {
        text:count('text').filter(Boolean).length,
        citations:count('cited').filter(Boolean).length,
        onlyCitations:rows.filter(r => !r[lang + '_text'] && r[lang + '_cited']).length,
        someChapterEvidenceOnly:count('evidence_only').filter(Boolean).length,
        chapterComparisons:rows.length * 39,
        textChanges:count('text').reduce((a,b)=>a+b,0),
        citedChanges:count('cited').reduce((a,b)=>a+b,0),
        evidenceOnly:count('evidence_only').reduce((a,b)=>a+b,0),
      }
    }
    totals[name] = sum
  }
  const summary = { version:'1.0.0', appVersion, input_sha256:archive,
    count:{windows:windows.length, minutes:comparisons.length/2, comparisons:comparisons.length, readings:readings.length},
    totals, legend:kinds, chapters:columns }
  if (!id) assert.deepEqual(summary.count,{windows:24,minutes:1320,comparisons:2640,readings:5280})
  return { windows, readings, comparisons, summary }
}

const csvValue = v => {
  const s = String(v)
  return /[,\n"\r]/.test(s) ? '"' + s.replaceAll('"','""') + '"' : s
}
export function files({windows,readings,comparisons,summary}) {
  const output = { 'summary.json':JSON.stringify(summary,null,2)+'\n' }
  for (const [name,rows] of Object.entries({windows,readings,comparisons})) {
    const keys = Object.keys(rows[0])
    const table = [keys, ...rows.map(row => keys.map(k => row[k]))]
    output[name + '.csv'] = table.map(row=>row.map(csvValue).join(',')).join('\n')+'\n'
    output[name + '.jsonl'] = rows.map(row=>JSON.stringify(row)).join('\n')+'\n'
  }
  return output
}
function main(args) {
  if (args[0] === '--out' && args.length === 2) {
    const folder = resolve(args[1])
    mkdirSync(folder)
    console.error('Node',process.versions.node,'tzdb',process.versions.tz)
    const data = replay(undefined,undefined,(id,n)=>console.error(id,n))
    for (const [name,body] of Object.entries(files(data))) writeFileSync(join(folder,name),body,{flag:'wx'})
    console.log(JSON.stringify(data.summary.count))
    return
  }
  if (args.length !== 2) throw TypeError('Use FPX-065 01:45, or --out followed by a new folder.')
  console.log(JSON.stringify(replay(...args),null,2))
}
if (process.argv[1] && import.meta.url===pathToFileURL(resolve(process.argv[1])).href) main(process.argv.slice(2))
