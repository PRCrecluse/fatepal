// Local comparison of two complete chart() inputs. No case lookup or persistence.
import { appVersion, chart, evidence, version } from './index.mjs'
import { englishNotes, noteSources } from './notes.mjs'
import { cycleOnset } from './comparison-details.mjs'
import { relationshipForChart } from './relationship.mjs'

const systems = ['bazi', 'ziwei', 'western']
const languages = ['zh', 'en']
const inputs = ['date', 'time', 'gender', 'longitude', 'latitude', 'offset', 'solar', 'midnight']
const different = (a, b) => JSON.stringify(a) !== JSON.stringify(b)
const changedKeys = (a, b) =>
  [...new Set([...Object.keys(a), ...Object.keys(b)])].filter((k) => different(a[k], b[k]))
const pair = (left, right) => ({ left, right, changed: changedKeys(left, right) })

// Preserve multiplicity and source order. Zi Wei can cite one location twice.
function surplus(source, other) {
  const remaining = new Map()
  for (const p of other) remaining.set(p, (remaining.get(p) ?? 0) + 1)
  return source.filter((p) => {
    if (!remaining.get(p)) return true
    remaining.set(p, remaining.get(p) - 1)
    return false
  })
}

// Values are shared by language and chapter within a system, never across charts.
function store(fields, side, entries) {
  return entries.map(({ pointer, value }) => {
    if (!pointer.startsWith('/') || value === undefined) throw Error('Invalid chart reference.')
    const record = (fields[pointer] ??= {})
    record[side] = value
    return pointer
  })
}

function chapterView(row, chapter, fields, side) {
  const pointers = store(fields, side, evidence(row, chapter))
  const parts = chapter.parts
    ? chapter.parts.map(({ name, text }) => ({ name, text }))
    : [{ name: '', text: chapter.text }]
  const view = { title: chapter.title, parts, pointers }
  // Preserve per-paragraph attribution only when the source actually supplies it.
  if (chapter.parts?.some((p) => p.ref)) {
    view.byPart = chapter.parts.map((part) =>
      (part.ref ?? []).map((p) => {
        const i = pointers.indexOf(p)
        if (i < 0) throw Error('Paragraph reference missing from the chapter.')
        return i
      }),
    )
  }
  return view
}

function chapterDelta(left, right, fields) {
  const a = left.pointers
  const b = right.pointers
  const paths = different(a, b)
  const added = paths ? surplus(b, a) : []
  const removed = paths ? surplus(a, b) : []
  const modified = [...new Set(a)].filter(
    (p) => b.includes(p) && different(fields[p].left, fields[p].right),
  )
  const values = modified.length > 0
  const reading = left.title !== right.title || different(left.parts, right.parts)
  const cited = paths || values
  const kind = reading
    ? cited ? 'both' : 'reading-only'
    : cited ? 'evidence-only' : 'unchanged'
  return {
    kind,
    changed: { reading, evidence: cited, paths, values },
    left,
    right,
    added,
    removed,
    modified,
  }
}

function counts(chapters, lang) {
  const result = {
    total: chapters.length, reading: 0, evidence: 0, paths: 0, values: 0,
    readingOnly: 0, evidenceOnly: 0, both: 0, unchanged: 0,
  }
  for (const item of chapters) {
    const { kind, changed } = item[lang]
    for (const k of Object.keys(changed)) if (changed[k]) result[k]++
    if (kind === 'reading-only') result.readingOnly++
    else if (kind === 'evidence-only') result.evidenceOnly++
    else result[kind]++
  }
  return result
}

function chapterMap(list) {
  const byId = new Map(list.map((c) => [c.id, c]))
  if (list.length !== 13 || byId.size !== list.length) throw Error('Check chapter IDs and counts.')
  return byId
}

function compareSystem(system, a, b, fields) {
  const sources = [a, b].map((row) => ({
    zh: chapterMap(row.chapters),
    en: chapterMap(englishNotes(system, row)),
  }))
  return a.chapters.map(({ id }, i) => {
    const result = { system, id, number: i + 1 }
    for (const lang of languages) {
      const [first, second] = sources.map((s) => s[lang].get(id))
      if (!first || !second) throw Error('A translated chapter has no matching ID.')
      result[lang] = chapterDelta(
        chapterView(a, first, fields, 'left'),
        chapterView(b, second, fields, 'right'),
        fields,
      )
    }
    return result
  })
}

function boundaries({ input, summary, timingAudit }) {
  const originalDate = input.date
  const baziDay = summary.baziClock.slice(0, 10)
  const ziweiDay = summary.ziweiClock.slice(0, 10)
  return {
    offset: input.offset,
    clock: input.solar === false ? 'civil' : 'apparent-solar',
    dayStartsAt: input.midnight === false ? '23:00' : '00:00',
    baziClockDateChanged: baziDay !== originalDate,
    ziweiClockDateChanged: ziweiDay !== originalDate,
    placementDateChanged: summary.ziweiDate !== ziweiDay,
    clocksDiffer: timingAudit.clockDeltaSeconds !== 0,
    termDifferences: timingAudit.different,
  }
}

function onset(system, fields, side) {
  const { fields: refs, ...result } = cycleOnset(system)
  return { ...result, pointers: store(fields, side, refs) }
}

function relationship(report, fields, side, reading) {
  const { rule, selected, other, compactEnglish } = reading
  const refs = [...rule.evidence, ...rule.otherRelations]
  const actual = evidence(report.systems.bazi, { evidence: refs.map((f) => f.ref) })
  if (actual.some((r, i) => different(r.value, refs[i].value))) {
    throw Error('The relationship rule and chart disagree.')
  }
  return {
    status: rule.status,
    ruleId: rule.ruleId,
    rulesVersion: rule.rulesVersion,
    dayBranch: report.systems.bazi.chart.pillars.day.branch,
    hourBranch: report.systems.bazi.chart.pillars.hour.branch,
    pointers: store(fields, side, actual),
    selected,
    other,
    selectedOutsideCompactEvidence: compactEnglish.selectedOutsideCompactEvidence,
  }
}

/** Each cited pointer starts at chart(input).systems[system].chart for its own side.
 * A comparison of endpoints does not establish any unobserved intermediate state.
 */
export function readingComparison(a, b) {
  for (const item of [a, b]) {
    if (!item || typeof item.time !== 'string' || !Object.hasOwn(item, 'time')) {
      throw new TypeError('Supply a known local time for each chart. An unknown hour must stay unknown.')
    }
  }
  const [first, second] = [a, b].map((input) => chart(input))
  // The public reader also validates the OpenFate rule and secondary interactions.
  const [leftRule, rightRule] = [first, second].map(relationshipForChart)
  const { summary: left } = first
  const { summary: right } = second
  const changed = changedKeys(left, right)
  const fields = { bazi: {}, ziwei: {}, western: {} }
  const chapters = systems.flatMap((system) =>
    compareSystem(system, first.systems[system], second.systems[system], fields[system]),
  )
  return {
    profile: 'fatepal-reading-comparison/1',
    version,
    appVersion,
    changedInputs: inputs.filter((k) => first.input[k] !== second.input[k]),
    changed,
    stable: Object.keys(left).filter((k) => !changed.includes(k)),
    left,
    right,
    timing: pair(first.timingAudit, second.timingAudit),
    boundaries: pair(boundaries(first), boundaries(second)),
    counts: { zh: counts(chapters, 'zh'), en: counts(chapters, 'en') },
    chapters,
    fields,
    cycle: pair(
      onset(first.systems.bazi, fields.bazi, 'left'),
      onset(second.systems.bazi, fields.bazi, 'right'),
    ),
    relationship: pair(
      relationship(first, fields.bazi, 'left', leftRule),
      relationship(second, fields.bazi, 'right', rightRule),
    ),
    scope: [
      'Only the two supplied inputs are compared. More than one setting can change at once.',
      'A cited object can change while the text stays the same. Citations alone cannot establish the cause of a wording change. Treat uncited differences as separate observations.',
      'The separate relationship rule can cite different interactions from the short English chapter.',
      'Traditional interpretations do not establish predictive accuracy or behavior.',
    ],
    attribution: {
      ...first.attribution,
      sources: [...first.attribution.sources],
      notes: noteSources,
      relationship: leftRule.credit,
    },
  }
}
