import { readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { scan, columns, version } from './scan.mjs'
import { examples } from './examples.mjs'
const home = new URL('./', import.meta.url)
const cmd = process.argv[2]
if (process.argv.length > 3)
  throw Error('Pass one example ID, --write, or - for one JSON input on stdin.')
if (cmd === '-' || cmd?.startsWith('FPW-')) {
  const input =
    cmd === '-' ? JSON.parse(readFileSync(0, 'utf8')) : examples.find((x) => x.id === cmd)?.input
  if (!input) throw Error('Unknown example ID.')
  console.log(JSON.stringify(scan(input), null, 2))
} else if (cmd === '--help') {
  console.log(
    'node experiments/window/run.mjs [FPW-001 | - | --write]\\nWith no argument, verify published examples.',
  )
} else {
  if (cmd !== undefined && cmd !== '--write') throw Error('Use --help for options.')
  const groups = [],
    rows = [],
    audit = []
  const headers = [
    'case',
    'row',
    'local',
    'offset',
    'utc',
    'occurrence',
    'candidates',
    ...columns,
    'ascendant',
    'midheaven',
    'sun',
    'moon',
    'baziClock',
    'ziweiClock',
    'clockDeltaSeconds',
    'daySplit',
    'hourSplit',
    'termDifferences',
    'instantYear',
    'instantMonth',
    'onsetStatus',
    'onsetReason',
    'cycleStart',
    'cycleDirection',
    'firstCycle',
  ]
  const quote = (v) => '"' + String(v).replaceAll('"', '""') + '"'
  rows.push(headers.join(','))
  const total = {
    examples: examples.length,
    labels: 0,
    skipped: 0,
    repeated: 0,
    observations: 0,
    unsupported: 0,
    segments: 0,
    clockWarnings: 0,
    boundaryWarnings: 0,
    termWarnings: 0,
  }
  for (const { id, input } of examples) {
    const { clock, stats, fields, segments, rows: minutes, chapters } = scan(input)
    const { tzdb, ...bounds } = clock
    const { wallMinutes, skipped, repeated, extra, unsupported } = bounds
    const {
      observations,
      quality,
      stableChapters,
      stableFields,
      clockWarnings,
      boundaryWarnings,
      termWarnings,
    } = stats
    assert.equal(observations, wallMinutes - skipped + extra - unsupported.length)
    assert.equal(unsupported.length, 0)
    total.labels += wallMinutes
    total.skipped += skipped
    total.repeated += repeated
    total.observations += observations
    total.segments += segments.length
    total.clockWarnings += clockWarnings
    total.boundaryWarnings += boundaryWarnings
    total.termWarnings += termWarnings
    const summary = {
      id,
      input,
      quality,
      wallMinutes,
      observations,
      skipped,
      repeated,
      stableFields,
      stableChapters,
      clockWarnings,
      boundaryWarnings,
      termWarnings,
      segments: segments.length,
      values: Object.fromEntries(fields.map((x) => [x.key, x.values])),
    }
    groups.push(summary)
    audit.push(
      JSON.stringify({
        id,
        version,
        input,
        clock: bounds,
        stats,
        segments,
        chapters: chapters.map(({ id, system, firstChange }) => ({ system, id, firstChange })),
      }),
    )
    for (const [i, row] of minutes.entries()) {
      const data = {
        ...row,
        case: id,
        row: i,
        daySplit: Number(row.clockSplit.day),
        hourSplit: Number(row.clockSplit.hour),
        instantYear: row.atInstant.year,
        instantMonth: row.atInstant.month,
        termDifferences: row.termDifferences.join('+'),
      }
      const values = headers.map((k) => {
        assert(['number', 'string'].includes(typeof data[k]), k)
        return quote(data[k])
      })
      rows.push(values.join(','))
    }
    console.log(
      id,
      observations,
      'instants',
      segments.length,
      'intervals',
      stableFields,
      'stable fields',
    )
  }
  const files = {
    'summary.json': JSON.stringify({ version, total, examples: groups }, null, 2) + '\n',
    'observations.csv': rows.join('\n') + '\n',
    'changes.jsonl': audit.join('\n') + '\n',
  }
  files.SHA256SUMS = Object.entries(files)
    .map(([file, body]) => createHash('sha256').update(body).digest('hex') + '  ' + file + '\n')
    .join('')
  for (const [file, body] of Object.entries(files)) {
    const u = new URL(file, home)
    if (cmd === '--write') writeFileSync(u, body)
    else if (readFileSync(u, 'utf8') !== body)
      throw Error(
        'Different output for ' + file + '. Check the time-zone database and engine versions.',
      )
  }
  console.log(JSON.stringify(total))
}
