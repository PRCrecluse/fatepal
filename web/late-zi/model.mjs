// SPDX-License-Identifier: MIT
import { readFileSync } from 'node:fs'
import { hourFromPrintedDay } from '../../examples/city-pillars.mjs'

export const read = (f) => readFileSync(new URL(f, import.meta.url), 'utf8')
export const languages = ['en', 'zh-CN', 'zh-TW']
export const text = Object.fromEntries(languages.map((l) => [l, JSON.parse(read('./' + l + '.json'))]))
export const folder = (lang) => (lang === 'en' ? '' : lang.toLowerCase() + '/') + 'late-zi/'
export const sources = '../../experiments/late-zi/'
export const study = JSON.parse(read(sources + 'summary.json'))
export const menu = [['FPW-017', 1], ['FPW-002', 15], ['FPW-003', 31], ['FPW-012', 0]]
export const hash = (id, row) => '#' + id + '-' + row

const verify = (ok, msg) => { if (!ok) throw new Error('Late Zi study · ' + msg) }
export function readRows(csv) {
  // These columns contain only ISO timestamps, case IDs, numbers and pillar characters.
  const [header, ...body] = csv.trim().split('\n')
  verify(header === 'source_index,case,row,local,utc,offset,occurrence,candidates,solar,midnight,clock,pillars,from_day,review', 'header')
  const fields = header.split(',')
  const all = Object.fromEntries(study.windows.map((w) => [w.id, []]))
  const windows = new Map(study.windows.map((w) => [w.id, w]))
  for (const [i, line] of body.entries()) {
    const parts = line.split(',')
    verify(parts.length === fields.length && !line.includes('"'), 'fields')
    const r = Object.fromEntries(fields.map((key, j) => [key, parts[j]]))
    for (const k of ['source_index', 'row', 'occurrence', 'candidates', 'solar', 'midnight', 'review']) {
      verify(/^(0|[1-9][0-9]*)$/.test(r[k]), k)
      r[k] = Number(r[k])
    }
    const list = all[r.case]
    const w = windows.get(r.case)
    verify(w && r.source_index === i && r.row === list.length, 'row index')
    verify(Number(w.solar) === r.solar && Number(w.midnight) === r.midnight, 'settings')
    verify(Date.parse(r.local + r.offset) === Date.parse(r.utc), 'offset')
    verify(list.length === 0 || list.at(-1).utc < r.utc, 'UTC order')
    verify(r.candidates >= r.occurrence && r.occurrence >= 1, 'occurrence')
    verify(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d$/.test(r.clock), 'clock')
    verify(/^([\u3400-\u9fff]{2} ){3}[\u3400-\u9fff]{2}$/.test(r.pillars), 'pillars')
    const [, , day, hour] = r.pillars.split(' ')
    verify(hourFromPrintedDay(day[0], hour[1]) === r.from_day, 'printed day stem')
    verify(Number(hour !== r.from_day) === r.review, 'hour comparison')
    verify(r.review === Number(w.midnight && r.clock.slice(11, 13) === '23'), 'late Zi')
    list.push(r)
  }
  for (const w of study.windows) {
    const a = all[w.id]
    verify(a.length === w.count && a.filter((r) => r.review).length === w.flagged, w.id)
  }
  return all
}
export const rows = readRows(read(sources + 'observations.csv'))

// A run ends on any clock discontinuity, change of label or change of offset.
// The browser reads exact timestamps. It never reconstructs a local zone from the host.
export function runs(list) {
  const chunks = []
  for (const [i, r] of list.entries()) {
    const a = list[i - 1]
    const same = a && ['pillars', 'from_day', 'review', 'occurrence', 'candidates', 'offset'].every((k) => a[k] === r[k])
    if (same && ['local', 'utc', 'clock'].every((k) => {
      const suffix = k === 'utc' ? '' : 'Z'
      return Date.parse(r[k] + suffix) - Date.parse(a[k] + suffix) === 60000
    })) {
      chunks.at(-1).end = i
    } else chunks.push({ start: i, end: i, base: r })
  }
  return chunks
}
export const windows = Object.fromEntries(study.windows.map((w) => [w.id, { ...w, ranges: runs(rows[w.id]) }]))
export const rowCode = read('./lookup.js').trim()
