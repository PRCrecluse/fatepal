// SPDX-License-Identifier: MIT
// Every city replays its own records. A skipped month or hour is never filled in.
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { guideLanguages, example } from '../guides/cities.mjs'
import { opening, lines, repo, pages, flags, tag } from './catalog.mjs'

const cityKeys = {
  en:'new-york', 'zh-CN':'beijing', 'zh-TW':'taipei', ja:'sapporo', ko:'busan',
  vi:'ho-chi-minh', id:'jakarta', de:'berlin', 'pt-BR':'cuiaba', es:'las-palmas',
  fr:'brest', it:'naples',
}
const inputs = [
  ['en', 'New York', 'America/New_York', '2021-11-07', 40.7128, -74.006, [
    ['01:30 UTC−04:00', '01:30', -4, false, true],
    ['01:30 UTC−05:00', '01:30', -5, false, true],
  ]],
  ['zh-CN', '北京', 'Asia/Shanghai', '2024-02-04', 39.9042, 116.4074, [
    ['16:26', '16:26', 8, false, false],
    ['16:30', '16:30', 8, false, false],
  ]],
  ['zh-TW', '臺北', 'Asia/Taipei', '2024-04-04', 25.033, 121.5654, [
    ['14:58 標準時間', '14:58', 8, false, false],
    ['14:58 真太陽時', '14:58', 8, true, false],
    ['15:02 標準時間', '15:02', 8, false, false],
    ['15:02 真太陽時', '15:02', 8, true, false],
  ]],
]
const expected = JSON.parse(readFileSync(new URL('expected.json',import.meta.url), 'utf8'))
const columns = {
  local_chart: ['/zoneChecks/input/status','/clocks/instant','/clocks/baziClock','/summary/pillars',
    '/summary/lifeBranch','/summary/ascendantSign','/summary/midheaven'],
  local_relationship: ['/status','/rule/ruleId'],
  local_resolve_time: ['/status','/candidates'],
}

let cache
export function cities() {
  if (cache) return cache
  const custom = inputs.map(([language,name,zone,date,latitude,longitude,times]) => ({
    language,name,zone,date,rows:times.map(([label,time,offset,solar,midnight])=>({
      label,input:{date,time,latitude,longitude,offset,gender:'female',solar,midnight},
    })),
  }))
  const stations = [...custom, ...guideLanguages.map(example)].map(station=>{
    const { language, name, zone, date } = station
    const key = cityKeys[language]
    assert(key)
    assert.equal(station.rows.length,expected[language].length)
    const rows = station.rows.map(({label, status, input, local},i)=>{
      const params = status === 'unknown-hour' ? { name:'local_relationship', arguments:{input} }
        : status === 'gap' ? { name:'local_resolve_time', arguments:{ local, timeZone:zone } }
        : { name:'local_chart', arguments:{ input:{...input,timeZone:zone}, includeClocks:true } }
      const request = { jsonrpc:'2.0', id:i+3, method:'tools/call', params }
      const values = expected[language][i]
      assert.equal(columns[params.name].length,values.length)
      const checks = columns[params.name].map((pointer,j) => ({
        pointer,operation:pointer==='/candidates'?'count':'value',equals:values[j],
      }))
      return {label, name:params.name, request, checks}
    })
    const text = lines([...opening,...rows.map(v=>v.request)])
    const prefix = language==='en' ? '' : language.toLowerCase()+'/'
    const original = guideLanguages.includes(language)
    return {
      key, language, name, zone, date, rows, flags:[flags[0]],
      url:pages+prefix+'local-tools/#region',
      walkthrough:original?pages+prefix+'guides/':null,
      source:repo+(original?'web/guides/cities.mjs':'web/local-tools/cities.mjs'),
      replay:'cities/'+key+'.jsonl', sha256:createHash('sha256').update(text).digest('hex'),
    }
  })
  const rows = stations.flatMap(s=>s.rows)
  assert.equal(new Set(stations.map(s=>s.key)).size,12)
  assert.equal(rows.length,37)
  assert.equal(rows.flatMap(v=>v.checks).length,249)
  cache = { profile:'fatepal-local-cities/1', tag, license:repo+'web/local-tools/NOTICE.md', stations }
  return cache
}

export function cityFiles() {
  const group=cities()
  return {
    'cities.json': JSON.stringify(group,null,2)+'\n',
    ...Object.fromEntries(group.stations.map(station=>[
      station.replay,lines([...opening,...station.rows.map(v=>v.request)]),
    ])),
  }
}
