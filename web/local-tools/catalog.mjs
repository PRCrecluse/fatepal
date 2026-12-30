// SPDX-License-Identifier: MIT
// Derive the 18 examples from the same transcripts the source tests use.
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { appVersion, project } from '../../src/index.mjs'
import assert from 'node:assert/strict'

export const tag = 'local-guide-v1.0.0'
export const kit = 'FatePal-Local-Tools-1.0.0'
export const archive = project + '/releases/download/' + tag + '/' + kit + '.zip'
export const repo = project + '/blob/' + tag + '/'
export const pages = 'https://prcrecluse.github.io/fatepal/'
export const groups = [
  ['mcp', '--allow-local-inputs'],
  ['personal-report', '--allow-personal-reports'],
  ['chart-studies', '--allow-chart-studies'],
  ['timing', '--allow-timing'],
  ['birth-time-report', '--allow-birth-time-report'],
]
export const flags = groups.map(([, flag]) => flag)
const hash = (s) => createHash('sha256').update(s).digest('hex')
const checks = [
  ['resolve_time', 0, 4, { '/status': 'fold', '/candidates/0/utc': '2021-11-07T05:30:00Z', '/candidates/1/utc': '2021-11-07T06:30:00Z' }],
  ['catalog', 0, 3, { '/system': 'ziwei', '#/chapters': 13, '#/rules': 83, '/chapters/0/id': 'life' }],
  ['chart', 0, 6, { '/zoneChecks/input/occurrence': 1, '/summary/pillars': '辛丑 戊戌 己未 乙丑', '/summary/lifeBranch': '戌', '/summary/ascendantSign': 'Virgo' }],
  ['chapter', 0, 7, { '/chapter': 1, '/fields/~1palaces~111~1branch': '丑', '/fields/~1palaces~111~1stars': ['太陽', '太陰'], '/rule': 'zw.life.seat.太陽+太陰.change' }],
  ['rule', 0, 8, { '/result/id': 'grand-trine', '/result/status': 'miss', '#/result/instances': 0, '#/evidence/failedChecks': 3 }],
  ['relationship', 0, 11, { '/rule/ruleId': 'day-hour-clash', '/selected/0/id': 'CLASH:day:丑|hour:未', '/selected/0/pointer': '/interactions/0/id' }],
  ['compare_chapter', 0, 13, { '/id': 'love', '/readings/en/kind': 'evidence-only', '/readings/en/changed/reading': false, '/readings/en/changed/evidence': true }],
  ['personal_report', 1, 3, { '/comparison/changedInputs': ['midnight'], '#/comparison/stable': 5, '#/comparison/changed': 5, '/comparison/changed/0': '日干 · 壬 → 癸' }],
  ['reverse_pillars', 2, 3, { '/coverage/checked': 181, '/coverage/matchingMinutes': 120, '/matches/0/fromMinute': 30, '/matches/0/toMinute': 149 }],
  ['ziwei_palaces', 2, 6, { '/lifePalaceIndex': 4, '/bodyPalaceIndex': 4, '/palaces/4/branch': '午', '/palaces/4/majorStars/0/name': '七殺' }],
  ['compare_houses', 2, 9, { '/trace/body': 'Venus', '/trace/wholeSign/house': 3, '/trace/equal/house': 2, '/trace/changed': true }],
  ['luck_cycle', 3, 3, { '/study/bazi/status': 'CALCULATED', '/study/bazi/first/ganZhi': '癸未', '/study/bazi/first/version': 'DAYUN_SECOND_V2', '#/study/bazi/segments': 3 }],
  ['ziwei_timing', 3, 4, { '/study/ziwei/nominalAge': 31, '/study/ziwei/layers/monthly/index': 9, '/study/ziwei/layers/monthly/stem': '癸', '/study/ziwei/layers/monthly/branch': '未' }],
  ['transit_aspects', 3, 5, { '/study/western/rows/0/id': 'Sun:conjunction:Jupiter', '/study/western/rows/0/inOrb': true, '/study/western/rows/0/phase': 'applying' }],
  ['timing_report', 3, 6, { '/study/equal/pillars': false, '/study/equal/firstCycle': true, '/study/equal/monthlyIndex': false, '/study/equal/aspect': true }],
  ['branch_interactions', 3, 9, { '#/study/branchStudy/supplied': 6, '#/study/branchStudy/interactions': 9, '#/study/branchStudy/indices/joint': 1, '/study/branchStudy/indices/joint/0': 5 }],
  ['bazi_seconds', 3, 14, { '/study/precision/counts/seconds': 60, '/study/precision/counts/calculated': 60, '/study/precision/counts/distinctPillars': 1, '/study/precision/counts/distinctOnsets': 60 }],
  ['birth_time_report', 4, 3, { '/coverage/calculated': 10, '/prompts/1/id': 'finding', '/prompts/1/distinct': 3, '/prompts/4/id': 'check2', '/prompts/4/distinct': 1, '/prompts/4/bases': 10 }],
]

export const protocol = '2025-11-25'
export const opening = [
  { jsonrpc: '2.0', id: 1, method: 'initialize', params: {
    protocolVersion: protocol, capabilities: {}, clientInfo: { name: 'fatepal-synthetic-check', version: '1.0.0' },
  }},
  { jsonrpc: '2.0', method: 'notifications/initialized' },
  { jsonrpc: '2.0', id: 2, method: 'tools/list' },
]
export const lines = rows => rows.map(row => JSON.stringify(row) + '\n').join('')
export const transcript = row => lines([...opening, row.request])
export const groupsFor = n => [flags[0], ...(n ? [flags[n]] : [])]
export const cases = checks.map(([key, group, id, expected]) => {
  const file = 'examples/local-' + groups[group][0] + '.jsonl'
  const data = readFileSync(new URL('../../' + file, import.meta.url), 'utf8')
  const entries = data.trim().split('\n').map(JSON.parse)
  const index = entries.findIndex(v => v.id === id)
  assert(index >= 3)
  const request = entries[index]
  const name = 'local_' + key
  assert.equal(request.method, 'tools/call')
  assert.equal(request.params.name, name)
  const row = {
    name, group, flags: groupsFor(group), request,
    source: { file: repo + file, line: index + 1, sha256: hash(data) },
    checks: Object.entries(expected).map(([p, equals]) => ({
      pointer: p.replace(/^#/, ''), operation: p.startsWith('#') ? 'count' : 'value', equals,
    })),
    url: pages + 'local-tools/#' + name,
    replay: 'examples/' + name + '.jsonl',
  }
  return { ...row, sha256: hash(transcript(row)) }
})
export const catalog = {
  profile: 'fatepal-local-examples/1', tag, appVersion, protocol, transport: 'stdio',
  description: 'Synthetic requests. Read pointers from result.structuredContent and count only arrays marked count. The replay digest covers the four UTF-8 lines including the final LF.',
  license: project + '/blob/' + tag + '/web/local-tools/NOTICE.md',
  distribution: archive, schemas: pages + 'local-tools/tools.json',
  groups: groups.map(([key, flag], group) => ({ key, flag, count: cases.filter(t => t.group === group).length })),
  cases,
}
export const allRequests = lines([...opening, ...cases.map(({ request }, i) => ({ ...request, id: i + 3 }))])
