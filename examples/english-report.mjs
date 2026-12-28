// Render the public fixture without reading anyone's birth data.
// node examples/english-report.mjs FPX-001 A > report.md
import { cases } from '../src/cases.mjs'
import { englishReport } from '../src/english.mjs'
import { chapterURL } from '../src/notes.mjs'
import { evidence, project, offsetText } from '../src/index.mjs'
import { notice } from '../web/timing.mjs'

const [id = 'FPX-001', side = 'A', ...extra] = process.argv.slice(2)
const pair = cases.find((c) => c.id === id)
if (!pair || !['A', 'B'].includes(side) || extra.length)
  throw Error('Choose a public pair and side, e.g. FPX-001 A.')
const report = englishReport(pair[side.toLowerCase()])
const { input: x, appVersion, version } = report
const related = 'https://prcrecluse.github.io/fatepal/'
const lines = [
  '# FatePal · ' + id + ' ' + side,
  'English chart notes · Chart Lab ' +
    appVersion +
    ' · Chart Pairs ' +
    version +
    ' · Synthetic example',
  '[Compare both inputs](' +
    related +
    '#case=' +
    id +
    '&lang=en) · [Software](' +
    project +
    '/tree/v' +
    appVersion +
    ') · [Chart fields](' +
    project +
    '/blob/v' +
    appVersion +
    '/docs/english.md)',
  x.date +
    ' ' +
    x.time +
    ' UTC' +
    offsetText(x.offset) +
    ' · ' +
    x.gender +
    ' · ' +
    x.longitude +
    '° longitude, ' +
    x.latitude +
    '° latitude · ' +
    (x.solar ? 'Apparent solar time' : 'Civil time') +
    ' · Day starts at ' +
    (x.midnight ? '00:00' : '23:00'),
  report.scope,
  '## Clock check',
  'UTC instant ' +
    report.summary.instant +
    '. Four Pillars ' +
    report.summary.pillars +
    '. Zi Wei placement date ' +
    report.summary.ziweiDate +
    '.',
  notice(report.timingAudit, (text) => text) ||
    'The chart-clock and instant-based year and month agree in this calculation.',
  '[Review the signed differences for this input](' +
    related +
    'verification/#' +
    id +
    '-' +
    side +
    ')',
  '## Contents',
  Object.values(report.systems)
    .map((r, i) => '- [' + r.name + '](#system-' + (i + 1) + ')')
    .join('\n'),
]
for (const [i, [key, system]] of Object.entries(report.systems).entries()) {
  lines.push('<a id="system-' + (i + 1) + '"></a>', '## ' + system.name)
  for (const [n, note] of system.chapters.entries()) {
    const link = chapterURL(id, 'en', side, key, note.id)
    const fields = evidence(system, note)
    lines.push(
      '### ' + (n + 1) + ' · [' + note.title + '](' + link + ')',
      ...note.parts.map((part) => '**' + part.name + '**\n\n' + part.text),
      'Chart fields · ' + fields.map((f) => '`' + f.pointer + '`').join(', '),
    )
  }
  lines.push('[OpenFate chapter source](' + report.attribution.source[i] + ')')
}
lines.push(
  '## Reproduction and credit',
  'In Chart Lab ' +
    appVersion +
    ' with dependencies installed, run `node examples/english-report.mjs ' +
    id +
    ' ' +
    side +
    '`.',
  report.attribution.notes +
    ' [License and attribution](' +
    report.attribution.license +
    ') · [Source notices](' +
    project +
    '/blob/v' +
    appVersion +
    '/NOTICE.md)',
)
process.stdout.write(lines.join('\n\n') + '\n')
