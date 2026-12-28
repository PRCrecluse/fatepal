// Local evidence for a fixed set of published examples. Tool arguments are never paths or URLs.
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { strict as assert } from 'node:assert'
import { bounds, chapterAt, columns, systems, version } from '../experiments/window/scan.mjs'

const folder = new URL('../experiments/window/', import.meta.url)
const read = (name) => readFileSync(new URL(name, folder), 'utf8')
const digest = (text) => createHash('sha256').update(text).digest('hex')
const inputs = new Map(
  read('SHA256SUMS')
    .trimEnd()
    .split('\n')
    .map((line) => {
      const [hash, name] = line.split('  ')
      return [name, hash]
    }),
)
function opened(name) {
  const text = read(name)
  assert.equal(
    digest(text),
    inputs.get(name),
    'Birth Time Windows checksum mismatch. Reinstall the release.',
  )
  return text
}
const summary = JSON.parse(opened('summary.json'))
const studies = opened('changes.jsonl').trimEnd().split('\n').map(JSON.parse)
assert.equal(summary.version, version)
assert.equal(summary.examples.length, 17)
assert.equal(summary.examples.length, studies.length)
const home = 'https://prcrecluse.github.io/fatepal/'
const guide = home + 'birth-time/'
const code = 'https://github.com/PRCrecluse/fatepal/blob/main/'
const dataset = {
  title: 'FatePal Birth Time Windows',
  version,
  synthetic: true,
  license: 'https://creativecommons.org/licenses/by/4.0/',
  credit: 'FatePal contributors. Chart calculations and adapted readings use OpenFate.',
  attribution: code + 'experiments/window/NOTICE.md',
  method: code + 'experiments/window/reference/README.md',
  observations: guide + 'observations.csv',
  changes: guide + 'changes.jsonl',
  sources: guide + 'SHA256SUMS',
  index: guide + 'cases/index.json',
  scope:
    'These examples deliberately exercise time boundaries. Counts describe only this sample. Traditional readings do not establish predictive accuracy.',
}
const numbering =
  'Use number (1-based in UTC order) for chapter comparisons. The published CSV row, segment bounds and firstChange indices are zero-based within each case. A null firstChange means unchanged across all available rows of a comparable case.'
const fieldGuide =
  'month uses the engine clock, instantMonth compares the actual instant to the solar term. If termDifferences is nonempty, report both results. UNAVAILABLE leaves the cycle onset blank. Compare baziClock and ziweiClock separately.'
const topics = [
  'all',
  'fold',
  'gap',
  'solar',
  'day-boundary',
  'solar-term',
  'clock-difference',
  'clock-split',
  'full-day',
]
export const windowTopics = Object.freeze(topics)
function tags(example) {
  const { input, repeated, skipped, wallMinutes, termWarnings, clockWarnings } = example
  return [
    repeated && 'fold',
    skipped && 'gap',
    input.solar && 'solar',
    (input.to < input.from || (input.from < '23:00' && input.to >= '23:00')) && 'day-boundary',
    (termWarnings || example.values.year.length > 1 || example.values.month.length > 1) &&
      'solar-term',
    clockWarnings && 'clock-difference',
    example.boundaryWarnings && 'clock-split',
    wallMinutes === 1440 && 'full-day',
  ].filter(Boolean)
}
const cases = new Map()
for (const [i, example] of summary.examples.entries()) {
  const { id, input, values } = example
  const { clock, stats, segments, ...rest } = studies[i]
  assert.equal(id, 'FPW-' + String(i + 1).padStart(3, '0'))
  assert.equal(rest.id, id)
  assert.equal(rest.version, version)
  assert.deepEqual(input, rest.input)
  assert.equal(clock.unsupported.length, 0)
  assert.equal(clock.wallMinutes, bounds(input).count)
  assert.equal(stats.observations, example.observations)
  assert.deepEqual(Object.keys(values), columns)
  const chapters = rest.chapters.map((entry, j) => {
    assert.equal(entry.system, systems[Math.floor(j / 13)])
    return { ...entry, chapter: (j % 13) + 1 }
  })
  cases.set(id, {
    id,
    input,
    topics: tags(example),
    clock,
    stats,
    fields: values,
    segments,
    chapters,
    rows: [],
  })
}

// The versioned exporter quotes every data cell and never emits multiline text.
// Match each cell to the published format instead of splitting the line at commas.
const numeric = new Set([
  'row',
  'occurrence',
  'candidates',
  'ascendant',
  'midheaven',
  'sun',
  'moon',
  'clockDeltaSeconds',
  'daySplit',
  'hourSplit',
])
const [header, ...lines] = opened('observations.csv').trimEnd().split('\n')
const names = header.split(',')
assert.equal(new Set(names).size, 36)
assert.equal(lines.length, summary.total.observations)
for (const line of lines) {
  const values = Array.from(line.matchAll(/(?:^|,)"((?:[^"]|"")*)"/g), (m) =>
    m[1].replaceAll('""', '"'),
  )
  assert.equal(values.length, names.length)
  assert.equal(values.map((x) => '"' + x.replaceAll('"', '""') + '"').join(','), line)
  const record = Object.fromEntries(
    names.map((key, i) => {
      if (!numeric.has(key)) return [key, values[i]]
      const value = Number(values[i])
      assert(values[i] !== '' && Number.isFinite(value))
      return [key, value]
    }),
  )
  const study = cases.get(record.case)
  assert(study)
  assert.equal(study.rows.length, record.row)
  if (record.row) assert(record.utc > study.rows.at(-1).utc)
  assert.equal(Date.parse(record.local + ':00' + record.offset), Date.parse(record.utc))
  study.rows.push({ ...record, number: record.row + 1 })
}
const localMinute = new Map()
const receipts = new Map()
export function caseFile(id) {
  const data = entry(id)
  return JSON.stringify({ dataset, numbering, fieldGuide, ...data }) + '\n'
}
function entry(id) {
  if (!cases.has(id))
    throw Error('Unknown window. Use find_birth_windows or FPW-001 through FPW-017.')
  return cases.get(id)
}
for (const [id, study] of cases) {
  const { rows, stats, clock, input } = study
  assert.equal(rows.length, stats.observations)
  assert.equal(rows.length, clock.wallMinutes - clock.skipped + clock.extra)
  assert.equal(study.chapters.length, rows.length ? 39 : 0)
  const wall = new Map()
  const { start, count } = bounds(input)
  for (let i = 0; i < count; i++) {
    const local = new Date(start + i * 60000).toISOString().slice(0, 16)
    wall.set(local.slice(-5), { local, rows: [] })
  }
  assert.equal(wall.size, count)
  for (const r of rows) {
    const slot = wall.get(r.local.slice(-5))
    assert.equal(slot.local, r.local)
    assert.equal(r.occurrence, slot.rows.length + 1)
    slot.rows.push(r)
  }
  const all = [...wall.values()]
  assert.equal(all.filter((x) => !x.rows.length).length, clock.skipped)
  assert.equal(all.filter((x) => x.rows.length > 1).length, clock.repeated)
  for (const x of all) for (const r of x.rows) assert.equal(x.rows.length, r.candidates)
  localMinute.set(id, wall)
  const translations = Object.fromEntries(
    [
      ['en', ''],
      ['zh-CN', 'zh-cn/'],
      ['zh-TW', 'zh-tw/'],
    ].map(([lang, prefix]) => [lang, home + prefix + 'birth-time/#' + id]),
  )
  receipts.set(id, {
    id,
    version,
    calculator: translations.en,
    translations,
    json: guide + 'cases/' + id + '.json',
    sha256: digest(caseFile(id)),
    source: dataset.observations,
    method: dataset.method,
    attribution: dataset.attribution,
    license: dataset.license,
    credit: dataset.credit,
  })
}
function seal(node) {
  if (node && typeof node === 'object' && !Object.isFrozen(node)) {
    for (const item of Object.values(node)) seal(item)
    Object.freeze(node)
  }
}
seal(dataset)
seal(summary)
for (const item of cases.values()) seal(item)
for (const item of receipts.values()) seal(item)
for (const table of localMinute.values()) for (const slot of table.values()) seal(slot)

export function findBirthWindows(topic = 'all') {
  if (!topics.includes(topic)) throw Error('Unknown topic. Choose ' + topics.join(', ') + '.')
  const windows = [...cases.values()]
    .filter((d) => topic === 'all' || d.topics.includes(topic))
    .map(({ id, input, topics, clock, stats }) => {
      const { date, zone, from, to, solar, midnight } = input
      const { wallMinutes, skipped, repeated } = clock
      const { observations, stableFields } = stats
      return {
        id,
        date,
        zone,
        from,
        to,
        solar,
        midnight,
        topics,
        wallMinutes,
        skipped,
        repeated,
        observations,
        stableFields,
      }
    })
  return {
    topic,
    windows,
    topics,
    dataset,
    coverage: summary.total,
    definitions: {
      'clock-difference': 'The two displayed clocks differ by one or more seconds.',
      'clock-split': 'The two clocks disagree on the day or two-hour branch.',
      'solar-term': 'The year or month changes within this range or differs by clock convention.',
      'day-boundary':
        'The clock interval reaches 23:00 or crosses midnight, even if the local date is skipped.',
    },
    scope:
      'Coverage totals describe all 17 windows. Topic filters may overlap. Use compare_birth_window with one ID for exact fields and chapter changes.',
  }
}
export function windowIndex() {
  return { ...findBirthWindows(), numbering, fieldGuide, files: [...receipts.values()] }
}
export function compareBirthWindow(id) {
  const { rows, ...content } = entry(id)
  return { ...content, numbering, fieldGuide, scope: dataset.scope, citation: receipts.get(id) }
}
export function inspectBirthMinute(id, time) {
  const { input } = entry(id)
  const slot = localMinute.get(id).get(time)
  if (!slot)
    throw Error(
      'Choose a published HH:MM from the given window. A time outside the range is not a clock gap.',
    )
  const { local, rows } = slot
  const status = rows.length === 0 ? 'gap' : rows.length > 1 ? 'fold' : 'unique'
  const note = {
    gap: 'This clock label never occurred here. Do not infer a chart or silently move to another time.',
    fold: 'Keep each offset and UTC instant. A clock label alone cannot distinguish these observations.',
    unique: 'One UTC instant matches this published clock label.',
  }[status]
  return {
    id,
    time,
    local,
    zone: input.zone,
    status,
    note,
    rows,
    numbering,
    fieldGuide,
    scope: dataset.scope,
    citation: {
      ...receipts.get(id),
      pointers: rows.map((r) => '/rows/' + r.row),
      clockPointer: '/clock',
    },
  }
}
function offsetHours(offset) {
  assert(/^[+-]\d\d:\d\d$/.test(offset))
  return (
    ((offset[0] === '-' ? -1 : 1) * (Number(offset.slice(1, 3)) * 60 + Number(offset.slice(-2)))) /
    60
  )
}
export function compareWindowChapter(id, first, second, system, chapter, language) {
  const study = entry(id)
  if (!study.stats.canCompare) throw Error('This window has no pair of computable observations.')
  if (
    !Number.isInteger(first) ||
    !Number.isInteger(second) ||
    first === second ||
    Math.min(first, second) < 1 ||
    Math.max(first, second) > study.rows.length
  )
    throw Error(
      'Choose two different published observation numbers, starting at 1. Inspect a minute first.',
    )
  const key = study.chapters.find((c) => c.system === system && c.chapter === chapter)
  if (!key || !['zh', 'en'].includes(language))
    throw Error('Choose bazi, ziwei or western, chapter 1 to 13, and zh or en.')
  const project = (number) => {
    const r = study.rows[number - 1]
    const source = { ...r, chartOffset: offsetHours(r.offset) }
    // Supply just this row. No time zone lookup or arbitrary chart input is needed.
    const { title, parts, evidence } = chapterAt(
      { input: study.input, rows: [source] },
      0,
      system,
      key.id,
      language,
    )
    const {
      row,
      local,
      offset,
      utc,
      baziClock,
      ziweiClock,
      termDifferences,
      year,
      instantYear,
      month,
      instantMonth,
      onsetStatus,
      onsetReason,
    } = r
    return {
      number,
      row,
      local,
      offset,
      utc,
      baziClock,
      ziweiClock,
      termDifferences,
      year,
      instantYear,
      month,
      instantMonth,
      onsetStatus,
      onsetReason,
      title,
      parts,
      evidence,
    }
  }
  const a = project(first),
    b = project(second)
  const different = (x, y) => JSON.stringify(x) !== JSON.stringify(y)
  return {
    id,
    system,
    chapter,
    chapterId: key.id,
    language,
    first: a,
    second: b,
    changed: {
      reading: different([a.title, a.parts], [b.title, b.parts]),
      evidence: different(a.evidence, b.evidence),
    },
    scope:
      'This comparison covers exactly two observations. Agreement between endpoints alone cannot show that the full window was stable. Readings describe a cultural tradition.',
    fieldGuide,
    numbering,
    citation: {
      ...receipts.get(id),
      pointers: ['/rows/' + a.row, '/rows/' + b.row, '/chapters/' + study.chapters.indexOf(key)],
      replay: `node src/cli.mjs window-chapter ${id} ${first} ${second} ${system} ${chapter} ${language}`,
    },
  }
}
