// SPDX-License-Identifier: MIT
// Shared by the HTML, Markdown and discovery links. No upload or Hub API.
import { readFileSync } from 'node:fs'

export const read = (file) => readFileSync(new URL('./' + file, import.meta.url), 'utf8')
export const data = JSON.parse(read('catalog.json'))
export const keys = Object.keys(data.tables)
export const groups = Object.keys(data.datasets)
export const total = keys.reduce((n, name) => n + data.tables[name].rows, 0)
export const repo = 'https://github.com/PRCrecluse/fatepal'
export const tag = 'timing-data-v1.0.0'
export const edition = data.datasets.pairs.tag
export const pack = data.datasets.pairs.url
export const release = repo + '/releases/tag/' + edition
export const scorer = repo + '/releases/download/' + edition + '/FatePal-Clock-Scoring-1.0.0.zip'
export const policy = repo + '/tree/' + edition + '/experiments/hour-policy'
export const policies = data.tables.mcp_checks.samples.map(({ fields }) => fields)
export const languages = [
  'en',
  'zh-CN',
  'zh-TW',
  'ja',
  'ko',
  'vi',
  'id',
  'de',
  'pt-BR',
  'es',
  'fr',
  'it',
]
export const prefix = (code) => (code === 'en' ? '' : code.toLowerCase() + '/')
export const locales = languages.map((code) => ({
  code,
  dir: prefix(code) + 'datasets/',
  L: JSON.parse(read('labels.' + code + '.json')),
  C: JSON.parse(read('copy.' + code + '.json')),
}))
export const members = (group) => keys.filter((name) => data.tables[name].collection === group)
export const licenseURL = (ds) =>
  ds.license === 'mit'
    ? 'https://opensource.org/license/mit'
    : 'https://creativecommons.org/licenses/by/4.0/'
export const licenseName = (ds) => (ds.license === 'mit' ? 'MIT' : 'CC BY 4.0')
export const englishOrChinese = (code) => (languages.slice(0, 3).includes(code) ? code : 'en')
export const toolLanguage = (code, table) =>
  ['reverse-bazi', 'houses', 'palaces', 'pillar-index', 'mcp-hours', 'repeated-time', 'ziwei-palaces'].includes(table.tool) ? code : englishOrChinese(code)
export const timingRoute = (name, fields) => {
  const id = fields.endpoint_id
  switch (name) {
    case 'endpoints':
      return id + '/cycle'
    case 'birth_seconds':
      return id + '/seconds/' + String(fields.second).padStart(2, '0')
    case 'ziwei_layers':
      return (
        id +
        '/ziwei/' +
        fields.layer +
        '/' +
        { 祿: 'lu', 權: 'quan', 科: 'ke', 忌: 'ji' }[fields.mark]
      )
    case 'transit_aspects':
      return id + '/transit/' + fields.transit + '/' + fields.natal
    default:
      throw Error('Unknown timing configuration')
  }
}
export const family = (project, code, sample) =>
  'https://prcrecluse.github.io/fatepal-' + project + '/' + prefix(code) + '#' + sample
function example(site, lang, name, table) {
  if (table.tool === 'mcp-hours')
    return family('mcp', lang, name.startsWith('palace_') ? 'FPX-009-A' : 'FPX-025-A')
  if (table.tool === 'devkit') return family('devkit', lang, 'FPX-001-A')
  if (table.tool === 'ziwei-palaces') {
    const id = { placements: 'ZW-01-01', triplets: 'resolved', minimal_triples: 'triple' }[name]
    return family('ziwei-palaces', lang, id || 'pair')
  }
  const folder = site + prefix(lang) + table.tool + '/'
  if (name === 'intervals') return folder + '#qingming'
  if (table.tool === 'repeated-time') return folder + '#repeat=FPX-049-0100-civil_00'
  return folder
}
export function resources(site, code, name) {
  const table = data.tables[name],
    ds = data.datasets[table.collection]
  const lang = toolLanguage(code, table)
  const notebook = {
    rules: 'rule-evidence/FatePal-Rule-Evidence-Lab',
    studies: 'chart-studies/FatePal-Chart-Studies',
    timing: 'timing/FatePal-Timing',
    index: 'pillar-index/FatePal-Clock-Overlap',
  }[table.collection]
  const lessonRef = table.collection === 'index' ? 'main' : tag
  return {
    tool: example(site, lang, name, table),
    toolLang: lang,
    explorer: table.collection === 'timing' ? site + prefix(lang) + 'timing-data/#' : null,
    notebook: table.tool === 'mcp-hours' && table.collection === 'pairs'
      ? repo + '/blob/' + edition + '/huggingface/catalog/hour_checks.ipynb'
      : notebook ? repo + '/blob/' + lessonRef + '/notebooks/' + notebook + '.ipynb' : null,
    checksum: repo + '/releases/download/' + ds.tag + '/SHA256SUMS',
  }
}

export function snippet(name) {
  const { samples, file, rows, sha256 } = data.tables[name]
  const fields = Object.keys(samples[0].fields)
  const program = `from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("${file}").resolve(strict=True)
digest = "${sha256}"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == ${rows}
fields = [
    ${fields.map((f) => JSON.stringify(f)).join(',\n    ')},
]
for i in [${samples.map((row) => row.index).join(', ')}]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)`
  if (name !== 'intervals') return program
  // The first part shows the five selected records. The second part verifies
  // that no matching minute was omitted anywhere in the full release.
  return program + `

import pyarrow.compute as pc

table = ds.with_format("arrow")[:]
target = "甲辰 丁卯 戊戌 庚申"
civil = pc.equal(table["civil_23"], target)
solar = pc.equal(table["solar_23"], target)
either = pc.or_(civil, solar)
both = pc.and_(civil, solar)
assert pc.indices_nonzero(either).to_pylist() == [
    ${samples.map((row) => row.index).join(', ')}
]
def minutes(mask):
    return pc.sum(pc.filter(table["minutes"], mask)).as_py()

counts = [
    minutes(civil), minutes(solar), minutes(both),
    minutes(either), minutes(pc.xor(civil, solar))
]
assert counts == [123, 123, 112, 134, 22]
print(counts)`
}

export function schema(site, locale) {
  const { code, C, L, dir } = locale,
    url = site + dir
  const catalog = {
    '@context': 'https://schema.org',
    '@type': 'DataCatalog',
    '@id': url + '#catalog',
    url,
    name: L.title,
    inLanguage: code,
    description: L.description,
    version: edition,
    isAccessibleForFree: true,
    citation: release,
    publisher: { '@type': 'Organization', name: 'FatePal', url: 'https://fatepal.ai/' },
    hasPart: {
      '@type': 'DigitalDocument',
      encodingFormat: 'application/json',
      url: site + 'datasets/catalog.json',
      name: L.catalog,
    },
    dataset: groups.map((group) => {
      const ds = data.datasets[group],
        list = members(group),
        target = url + '#' + ds.folder
      return {
        '@type': 'Dataset',
        '@id': target,
        url: target,
        name: ds.name,
        alternateName: L.collections[group],
        description: list.map((k) => C[k][0] + ' ' + C[k][2]).join(' '),
        citation: repo + '/releases/tag/' + ds.tag,
        variableMeasured: list.map((k) => ({
          '@type': 'PropertyValue',
          name: k,
          description: C[k][1],
          url: url + '#' + k,
        })),
        identifier: ds.folder + '@' + ds.version,
        version: ds.version,
        creator: { '@type': 'Organization', name: 'FatePal contributors', url: repo },
        license: licenseURL(ds),
        isAccessibleForFree: true,
        includedInDataCatalog: { '@id': url + '#catalog' },
        subjectOf: { '@type': 'CreativeWork', url: ds.guide, name: L.guide },
        distribution: {
          '@type': 'DataDownload',
          name: ds.url.split('/').at(-1),
          contentUrl: ds.url,
          identifier: { '@type': 'PropertyValue', propertyID: 'SHA-256', value: ds.sha256 },
          encodingFormat: 'application/zip',
          contentSize: ds.bytes + ' bytes',
        },
      }
    }),
  }
  return catalog
}
export const esc = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
export const format = (v) => (typeof v === 'string' ? v : JSON.stringify(v))
