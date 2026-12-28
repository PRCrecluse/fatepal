// Formatting is shared by the HTML views and the export. Leave raw references untouched.
const signs =
  'Aries Taurus Gemini Cancer Leo Virgo Libra Scorpio Sagittarius Capricorn Aquarius Pisces'.split(
    ' ',
  )
const han = '白羊 金牛 双子 巨蟹 狮子 处女 天秤 天蝎 射手 摩羯 水瓶 双鱼'.split(' ')
const tw = '牡羊 金牛 雙子 巨蟹 獅子 處女 天秤 天蠍 射手 摩羯 水瓶 雙魚'.split(' ')
const fields = [
  'year',
  'month',
  'day',
  'hour',
  'ziweiDate',
  'lifeBranch',
  'lifeStars',
  'bodyBranch',
  'ascendantSign',
  'mcSign',
  'sunSign',
  'moonSign',
]
export const esc = (x) =>
  String(x)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
export const at = (r) => r.local.replace('T', ' ') + ' ' + r.offset
export const fmtTime = (value) => value.replace('T', ' ')
export const utc = (r) => fmtTime(r.utc).replace(':00Z', ' UTC')
export function display(z, key, value, convert = (x) => x) {
  if (key === 'lifeStars' && value === '—') return z.noStars
  const place = signs.indexOf(value)
  if (place >= 0 && z.lang !== 'en') return (z.lang === 'zh-TW' ? tw : han)[place] + '座'
  return convert(String(value))
}
export function bands(result, key) {
  const { rows, segments } = result,
    list = []
  for (const segment of segments) {
    const previous = list.at(-1)
    const { first, last } = segment
    const next = rows[first],
      prev = rows[first - 1]
    if (
      previous &&
      prev[key] === next[key] &&
      prev.offset === next.offset &&
      prev.occurrence === next.occurrence &&
      prev.candidates === next.candidates &&
      Date.parse(next.utc) - Date.parse(prev.utc) === 60000
    )
      previous.last = last
    else list.push({ first, last, value: next[key] })
  }
  return list
}
export function context(side, z, convert) {
  const { body } = side.ziwei
  const d = side.bazi.daYun
  return [
    convert(body.name) + ' · ' + body.branch + ' · ' + body.nominalAges.join('–'),
    d.firstCycle ? d.firstCycle + ' · ' + (z[d.direction] || d.direction) : z.unavailable,
    d.startDate || (d.reason === 'PILLAR_TERM_BOUNDARY_MISMATCH' ? z.termMismatch : z.unavailable),
    side.bazi.day.at(-1) + ' · ' + side.bazi.hour.at(-1),
  ]
}
export const extraKeys = ['bodyAges', 'cycle', 'cycleStart', 'relation']
export function relation(side, z, convert) {
  const { english, rule } = side.bazi.relationship
  return z.lang === 'en'
    ? [english.explanation, english.question]
    : [convert(rule.body || rule.title || z.unavailable), convert(rule.practice || '')]
}
export const cite = (z) => (z.lang === 'en' ? 'englishEvidence' : 'evidence')
export const edition = (z) => (z.lang === 'en' ? 'english' : 'reading')
export const title = (c, z, convert) => (z.lang === 'en' ? c.en : convert(c.title))
const quote = (x) => '"' + String(x).replaceAll('"', '""') + '"'
export function csv(rows) {
  const header = [
    'row',
    'local',
    'offset',
    'utc',
    'occurrence',
    'candidates',
    ...fields,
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
  return (
    [
      header,
      ...rows.map((r, i) => {
        const x = {
          ...r,
          row: i,
          daySplit: Number(r.clockSplit.day),
          hourSplit: Number(r.clockSplit.hour),
          termDifferences: r.termDifferences.join('+'),
          instantYear: r.atInstant.year,
          instantMonth: r.atInstant.month,
        }
        return header.map((k) => x[k])
      }),
    ]
      .map((row) => row.map(quote).join(','))
      .join('\n') + '\n'
  )
}
export function markdown(r, z, convert, detail) {
  const { rows, stats: s, clock: c } = r
  const lines = ['# FatePal · ' + z.title, z.privacy, z.fileHelp, z.limit, '## ' + z.settings]
  const raw = (value) => '```json\n' + JSON.stringify(value, null, 2) + '\n```'
  const table = (headers, entries) =>
    [headers, headers.map(() => '---'), ...entries]
      .map(
        (a) =>
          '| ' +
          a.map((v) => String(v).replaceAll('|', '\\|').replaceAll('\n', ' ')).join(' | ') +
          ' |',
      )
      .join('\n')
  const rowAt = (i) => (i === null ? (s.canCompare ? z.noChange : z.unknown) : at(rows[i]))
  lines.push(
    raw({ input: r.input, appVersion: r.appVersion, studyVersion: r.version, tzdb: c.tzdb }),
    '## ' + z.review,
  )
  lines.push(
    [
      z.record + ' ' + c.wallMinutes,
      z.observations + ' ' + rows.length,
      z.gaps + ' ' + c.skipped,
      z.repeats + ' ' + c.repeated,
    ].join(' · '),
  )
  if (c.unsupported.length) lines.push(z.partial)
  if (c.gaps.length || c.overlaps.length || c.unsupported.length)
    lines.push(raw({ gaps: c.gaps, overlaps: c.overlaps, unsupported: c.unsupported }))
  if (!s.canCompare)
    lines.push(rows.length ? z.oneHelp : c.unsupported.length ? z.empty : z.emptyHelp)
  for (const key of ['boundaryWarnings', 'clockWarnings', 'termWarnings', 'onsetWarnings'])
    if (s[key]) lines.push(s[key] + ' ' + z[key])
  if (rows.length && detail) {
    const { index: i, left, right, comparison, inspection } = detail
    const show = (k, n) => display(z, k, rows[n][k], convert)
    const mode = edition(z)
    if (s.canCompare) lines.push(s.stableFields + ' / 12 ' + z.fixedCount)
    lines.push(
      z.angles,
      '## ' + z.compare,
      z.initial + ' · ' + at(rows[0]) + ' · ' + utc(rows[0]),
      z.selected + ' · ' + at(rows[i]) + ' · ' + utc(rows[i]),
    )
    lines.push(
      table(
        [z.label, z.initial, z.selected, z.values, z.firstChange],
        r.fields.map(({ key, values, firstChange }) => [
          z[key],
          show(key, 0),
          show(key, i),
          values.length,
          rowAt(firstChange),
        ]),
      ),
    )
    lines.push('### ' + z.chartTime, raw([rows[0], rows[i]]))
    lines.push('### ' + z.more, z.relationshipNote)
    const [a, b] = [comparison.left, comparison.right].map((x) => context(x, z, convert))
    lines.push(
      table(
        [z.label, z.initial, z.selected],
        extraKeys.map((k, n) => [z[k], a[n], b[n]]),
      ),
      ...relation(comparison.right, z, convert),
      raw(comparison),
    )
    lines.push(
      '## ' + z.timeline,
      table(
        [z.interval, z.observations, z.delta],
        r.segments.map((v) => [
          at(rows[v.first]) + ' → ' + at(rows[v.last]),
          v.last - v.first + 1,
          v.changes.map((k) => z[k]).join(' · ') || (v.first ? z.split : z.initial),
        ]),
      ),
    )
    lines.push('## ' + z.chapter, z.evidenceNote)
    if (s.canCompare)
      lines.push(
        z.text + ' · ' + s.stableChapters[mode] + ' / ' + r.chapters.length + ' ' + z.sameChapters,
        z.evidence +
          ' · ' +
          s.stableChapters[cite(z)] +
          ' / ' +
          r.chapters.length +
          ' ' +
          z.sameChapters,
      )
    lines.push(
      table(
        [z.system, z.topic, z.text + ' · ' + z.firstChange, z.evidence + ' · ' + z.firstChange],
        r.chapters.map((ch) => [
          z[ch.system],
          title(ch, z, convert),
          rowAt(ch.firstChange[mode]),
          rowAt(ch.firstChange[cite(z)]),
        ]),
      ),
    )
    for (const page of i ? [left, right] : [left]) {
      lines.push('### ' + convert(page.title) + ' · ' + at(rows[page.index]))
      for (const part of page.parts) {
        if (part.name) lines.push('**' + convert(part.name) + '**')
        lines.push(convert(part.text))
      }
      lines.push(raw(page.evidence))
    }
    lines.push(
      '## ' + z.patterns,
      inspection.rule.id +
        ' · ' +
        convert(inspection.rule.name) +
        ' · ' +
        z[inspection.rule.status],
      raw(inspection),
      '## ' + z.rules,
      raw(r.rules),
    )
  }
  const a = r.attribution
  lines.push(
    '## ' + z.notes,
    a.software,
    a.readings,
    ...a.sources,
    a.license,
    'https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/README.md',
  )
  return lines.join('\n\n') + '\n'
}
