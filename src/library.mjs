// The evidence library reads a fixed set of bundled files once at startup.
// Resource URIs select in-memory records. They never become network or filesystem paths.
import { readFileSync } from 'node:fs'
import { version } from './index.mjs'
import { compareBirthWindow, findBirthWindows } from './birth-windows.mjs'
const load = (path) => readFileSync(new URL('../data/' + path, import.meta.url), 'utf8')
const records = (name) =>
  new Map(
    load(name)
      .trim()
      .split('\n')
      .map((line) => {
        const row = JSON.parse(line)
        return [row.id, row]
      }),
  )
const pairs = records('pairs.jsonl')
const checks = records('checks/cases.jsonl')
const rules = JSON.parse(load('rules.json'))
const schema = JSON.parse(load('schema.json'))
export const serverVersion = '1.4.0'
const proof = (name) => readFileSync(new URL('../verification/' + name, import.meta.url), 'utf8')
const auditRows = proof('rows.jsonl').trim().split('\n').map(JSON.parse)
const auditResults = JSON.parse(proof('results.json'))
export const fields = Object.keys(schema.definitions.summary.properties)
const root = 'https://prcrecluse.github.io/fatepal/'
const licenses = ['https://creativecommons.org/licenses/by/4.0/', root + 'checks/LICENSE']
const titles = ['FatePal Chart Pairs', 'FatePal Four Pillars Checks']
const pages = ['data/', 'data/four-pillars/']
const schemes = ['fatepal://pairs/', 'fatepal://checks/']
const langs = [
  ['en', ''],
  ['zh-CN', 'zh-cn/'],
  ['zh-TW', 'zh-tw/'],
]
const links = (i, id) =>
  Object.fromEntries(
    langs.map(([lang, prefix]) => [lang, root + prefix + pages[i] + (id ? '#' + id : '')]),
  )
const describe = (i) => ({
  title: titles[i],
  creator: 'FatePal contributors',
  version,
  license: licenses[i],
  records: i ? checks.size : pairs.size,
  synthetic: true,
  url: links(i).en,
  translations: links(i),
  jsonl: root + (i ? 'checks/cases.jsonl' : 'pairs.jsonl'),
  parquet: root + (i ? 'checks/cases.parquet' : 'pairs.parquet'),
  scope: i
    ? 'Expected transcription checks only. Preserve the original, including empty fields.'
    : 'One setting per pair. This is a regression set. Counts do not estimate population frequencies or predictive validity.',
  ...(i
    ? {}
    : {
        credit:
          'Computed with OpenFate BaZi 2.2.0, Zi Wei 0.3.0 and Western 0.3.0. Cite the engines, dataset version and case IDs.',
        attribution: root + 'attribution.txt',
      }),
})
export function citation(id) {
  const i = pairs.has(id) ? 0 : checks.has(id) ? 1 : -1
  if (i < 0) throw Error('Unknown fixture ID.')
  return {
    title: titles[i],
    version,
    id,
    url: links(i, id).en,
    translations: links(i, id),
    resource: schemes[i] + id,
    license: licenses[i],
    ...(i
      ? {}
      : { attribution: root + 'attribution.txt', demo: root + '#case=' + id + '&lang=en' }),
  }
}
const verification = {
  title: 'FatePal clock and ephemeris cross-check',
  software: '1.1.0',
  datasetVersion: version,
  method: root + 'verification/',
  source: 'https://github.com/PRCrecluse/fatepal/blob/v1.1.0/verification/check.py',
  units:
    'Published minus reference. Wrapped angle differences in arcseconds. Time differences in seconds. Empty time fields mean no solar correction was requested.',
  scope:
    'Stored independent checks using Skyfield, JPL DE421 and tzdata. Use the chart-clock pillars when reading these reports. Never silently substitute instant-based pillars. No predictive interpretation is tested.',
  credit: 'FatePal contributors, Chart Pairs 1.0.0 with OpenFate outputs, CC BY 4.0.',
  license: licenses[0],
}
export function verifyCase(id) {
  if (!pairs.has(id)) throw Error('Use a Chart Pairs ID such as FPX-049.')
  const rows = auditRows.filter((r) => r.id === id)
  if (rows.length !== 2) throw Error('Missing comparison rows.')
  const differs = rows.some((o) => o.differentPillars)
  return {
    ...verification,
    id,
    rows,
    citation: citation(id),
    ...(differs
      ? {
          warning:
            'In this pair the published month is 戊戌 while the solar-term instant gives 己亥. The engine retained its earlier luck-cycle estimate. Cite the convention.',
          winter225UTC: auditResults.winter225UTC,
        }
      : {}),
  }
}
const catalog = [describe(0), describe(1)]
const topics = [...new Set([...pairs.values()].map((p) => p.topic))]
const groups = new Map(topics.map((t) => [t, [...pairs.values()].filter((r) => r.topic === t)]))
export function summarize(topic, field) {
  const group = groups.get(topic)
  if (!group || !fields.includes(field)) throw Error('Unknown topic or summary field.')
  const changed = group.filter((r) => r.changed.includes(field)).map((r) => r.id)
  const unchanged = group.filter((r) => r.stable.includes(field)).map((r) => r.id)
  return {
    version,
    topic,
    field,
    compared: group.length,
    changedCount: changed.length,
    changed,
    unchanged,
    sample: changed.length ? citation(changed[0]) : null,
    guide: group[0].guide,
    dataset: catalog[0],
  }
}
export function inputCheck(id) {
  const item = checks.get(id)
  if (!item) throw Error('Unknown input test. Use FP-001 to FP-048.')
  const order = item.failed.includes('format')
    ? ['format']
    : ['year', 'month', 'day', 'hour', 'year_month', 'day_hour']
  const expected = order.map((rule) => ({
    rule,
    status: item.failed.includes(rule) ? 'fail' : item.skipped.includes(rule) ? 'skip' : 'pass',
    ...(rule === 'year_month'
      ? { expected: item.expected_month }
      : rule === 'day_hour'
        ? { expected: item.expected_hour }
        : {}),
  }))
  return {
    version,
    id,
    fixture: item,
    expected,
    citation: citation(id),
    guide: 'https://fatepal.ai/en/developers/examples',
    scope: 'This is an expected test result. Confirm the source before changing any input.',
  }
}
const matrix = topics.map((topic) => ({
  topic,
  total: groups.get(topic).length,
  changed: Object.fromEntries(fields.map((key) => [key, summarize(topic, key).changedCount])),
}))
const windows = findBirthWindows()
const entries = [
  ['datasets', 'Dataset versions, credits and downloads', { datasets: catalog }],
  [
    'field-counts',
    'Changes by experiment for all 18 fields',
    { version, results: matrix, dataset: catalog[0] },
  ],
  ['schema', 'Chart Pairs JSON Schema', schema],
  [
    'rules',
    '147 rule identifiers across three systems',
    { version, rules, attribution: root + 'attribution.txt' },
  ],
  [
    'verification',
    'Independent clock and position checks',
    { ...verification, results: auditResults },
  ],
  ['birth-windows', 'Birth Time Windows · 17 synthetic clock examples', windows],
]
export const resources = entries.map(([slug, name]) => ({
  uri: 'fatepal://library/' + slug,
  name,
  mimeType: 'application/json',
}))
export const resourceTemplates = schemes.map((uri, i) => ({
  uriTemplate: uri + '{id}',
  name: titles[i],
  description: i
    ? 'One synthetic transcription test from FP-001 to FP-048.'
    : 'One synthetic pair from FPX-001 to FPX-168.',
  mimeType: 'application/json',
}))
resourceTemplates.push({
  uriTemplate: 'fatepal://windows/{id}',
  name: 'Birth Time Windows',
  description:
    'A window summary, clock gaps, chapter indices and citation for FPW-001 through FPW-017.',
  mimeType: 'application/json',
})
const fixed = new Map(resources.map((o, k) => [o.uri, entries[k][2]]))
export function resource(uri) {
  if (fixed.has(uri)) return fixed.get(uri)
  if (typeof uri !== 'string') return null
  if (uri.startsWith('fatepal://windows/')) {
    const id = uri.slice('fatepal://windows/'.length)
    if (windows.windows.some((r) => r.id === id)) return compareBirthWindow(id)
    return null
  }
  if (uri.startsWith(schemes[0])) {
    const id = uri.slice(schemes[0].length)
    if (pairs.has(id)) return { citation: citation(id), fixture: pairs.get(id) }
  }
  if (uri.startsWith(schemes[1])) {
    const id = uri.slice(schemes[1].length)
    if (checks.has(id)) return inputCheck(id)
  }
  return null
}
