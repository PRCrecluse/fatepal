// Local relationship reader, MIT. Source reading by OpenFate, English prompts by FatePal, CC BY 4.0.
import bazi from '@openfate/bazi-engine'
import { chart, evidence } from './index.mjs'
import { englishNotes } from './notes.mjs'

const questions = {
  'day-hour-clash':
    'You agreed on Saturday. Did one of you mean the entire day and the other just lunch?',
  'day-hour-combination-month-clash':
    'If a shift changed after you made plans, which part of the original plan could you still keep?',
  'day-hour-combination':
    'If you both liked a place to live, which costs did you each include when you agreed on a budget?',
  'day-hour-destruction':
    'If an agreed task went unfinished, who thought the other person had taken it over?',
  'day-hour-harm':
    'If you stepped in to help, which decision did the other person still want to make?',
  'day-hour-half-combination':
    'If you agreed to see a second apartment, did either of you take that as permission to pay a deposit?',
  'day-hour-group': 'Which other person or appointment had to be available for your plan to work?',
  'day-hour-punishment':
    'If a familiar argument came up, which specific task did you need to settle that day?',
  'day-hour-no-link': 'What did each of you actually ask for the last time you made a plan?',
}

const credit = {
  rule: 'OpenFate Engineering, @openfate/bazi-engine 2.2.0, readBaziRelationship',
  source:
    'https://github.com/openfate-ai/bazi-engine/blob/185d5177e1c4403110de3fc3e3b1d46e50220309/src/readings/relationship.ts',
  notes: 'FatePal contributors. English questions are optional reflections.',
  license: 'https://creativecommons.org/licenses/by/4.0/',
}

function verify(row, rule) {
  for (const item of [...rule.evidence, ...rule.otherRelations]) {
    const field = evidence(row, { evidence: [item.ref] })[0]
    if (field.value !== item.value) throw Error('The cited relationship field has changed.')
  }
}

// Date only is a separate two-field request. Do not create a full chart or guess a time.
function dateOnly(input) {
  if (
    Object.keys(input).some((k) => !['date', 'gender'].includes(k)) ||
    typeof input.date !== 'string' ||
    !/^\d{4}-\d\d-\d\d$/.test(input.date) ||
    !['female', 'male'].includes(input.gender)
  ) {
    throw TypeError('For an unknown hour supply only date and gender.')
  }
  const [year, month, day] = input.date.split('-').map(Number)
  if (year < 1901 || year > 2098) throw RangeError('Use a date in 1901–2098.')
  const raw = bazi.calculateBaziChart({
    year,
    month,
    day,
    gender: input.gender,
    enableTrueSolarTime: false,
    dayBoundaryMode: 'MIDNIGHT_00',
    daYunTimingVersion: 'DAYUN_SECOND_V2',
  })
  const rule = bazi.readBaziRelationship(raw)
  verify({ chart: raw }, rule)
  if (rule.status !== 'unknown-hour' || raw.pillars.hour !== null) {
    throw Error('The hour must remain unknown.')
  }
  return {
    status: rule.status,
    rule,
    selected: [],
    other: [],
    compactEnglish: null,
    english: {
      evidence:
        'The hour is missing. The day branch in the source refers only to the supplied calendar date. A different clock convention can change the day near midnight.',
      question: null,
    },
    pointerRoot: 'basis',
    basis: { pillars: { day: { branch: raw.pillars.day.branch }, hour: null } },
    credit: { ...credit },
  }
}

function describe(row, field) {
  const item = row.chart.interactions[Number(field.ref.split('/')[2])]
  if (!item || item.id !== field.value) throw Error('Check interaction order and occurrence IDs.')
  const roles = item.pillars.map((role, i) => role + ' ' + item.branches[i])
  return { pointer: field.ref, id: item.id, roles, label: item.description }
}

/** Accept either a complete chart() input or just {date, gender} if the hour is unknown. */
export function relationshipReading(input) {
  if (!input || Object.getPrototypeOf(input) !== Object.prototype)
    throw TypeError('Supply one object.')
  if (!Object.hasOwn(input, 'time')) return dateOnly(input)
  return relationshipForChart(chart(input))
}

// Reuse an existing result in a multi-system report. The cited fields, rule
// and timing information must all come from this same calculation.
export function relationshipForChart(calculation) {
  const row = calculation.systems.bazi
  const rule = bazi.readBaziRelationship(row.chart)
  verify(row, rule)
  const selected = rule.evidence
    .filter((e) => e.ref.startsWith('/interactions/'))
    .map((e) => describe(row, e))
  const other = rule.otherRelations.map((e) => describe(row, e))
  const short = englishNotes('bazi', row).find((c) => c.id === 'love')
  const fields = evidence(row, short)
  const ids = fields.filter((f) => f.pointer.startsWith('/interactions/')).map((f) => f.value.id)
  if (!Object.hasOwn(questions, rule.ruleId))
    throw Error('Review the new upstream relationship rule.')
  const format = (item) => item.label + ' links ' + item.roles.join(' and ') + '.'
  const { day, hour } = row.chart.pillars
  const primary = selected.length
    ? selected.map(format).join(' ')
    : 'This chart lists no direct link between day ' + day.branch + ' and hour ' + hour.branch + '.'
  return {
    status: rule.status,
    rule,
    selected,
    other,
    english: {
      evidence: primary,
      additional: other.map(format),
      question: questions[rule.ruleId],
    },
    compactEnglish: {
      chapter: short,
      fields,
      interactionIds: ids,
      selectedOutsideCompactEvidence: selected
        .filter((item) => !ids.includes(item.id))
        .map((item) => item.id),
    },
    scope:
      'The short note compares day and month. The separate relationship rule checks day and hour and may also cite the month. It selects one reading and preserves other links. No chart establishes how two people behaved.',
    pointerRoot: 'basis',
    basis: { pillars: row.chart.pillars, interactions: row.chart.interactions },
    fourPillars: row.chart.fourPillars,
    clock: {
      solar: calculation.input.solar,
      midnight: calculation.input.midnight,
      at: calculation.timingAudit.baziClock,
    },

    credit: { ...credit },
  }
}
