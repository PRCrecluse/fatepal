// Additive view for chart comparisons. Keep the compact summary and reading chapters unchanged.
import bazi from '@openfate/bazi-engine'
import { chart, evidence } from './index.mjs'
import { englishNotes } from './notes.mjs'

const different = (a, b) => JSON.stringify(a) !== JSON.stringify(b)
const chapter = (rows, id) => rows.find((row) => row.id === id)
const text = (row) => row.text ?? row.parts.map((part) => [part.name, part.text])
const fields = (system, refs) => evidence(system, { evidence: refs })

// Original prompts, keyed by the upstream chapter's selected rule. The natal chart alone
// cannot establish how anyone behaved. Secondary interactions stay in otherRelations.
const prompts = {
  'day-hour-clash':
    'Which part of a shared plan can each person move, and which part has a fixed deadline?',
  'day-hour-combination-month-clash':
    'What had you already agreed to when a second commitment came up? Who needed to hear about the change?',
  'day-hour-combination': 'Which part of a recent agreement did each person expect to handle?',
  'day-hour-destruction':
    'When a plan changed in small steps, which step first needed a fresh agreement?',
  'day-hour-harm': 'Which small inconvenience went unmentioned when the plan was made?',
  'day-hour-half-combination':
    'Which part of a joint plan still needs a decision from someone else?',
  'day-hour-group': 'Whose availability mattered in addition to the two people making the plan?',
  'day-hour-punishment': 'Which repeated step would you both like to handle differently next time?',
  'day-hour-no-link':
    'What did each person actually say they wanted? Check that account before drawing a conclusion.',
}

function relationship(system, compact) {
  // The SDK contract is Pick<BaziChart, 'pillars' | 'interactions'>. No separate chart, lookup
  // sample or reordering of year, month, day and hour occurrences is needed here.
  const rule = bazi.readBaziRelationship(system.chart)
  const { day, hour } = system.chart.pillars
  const selected = rule.evidence.filter((e) => e.ref.startsWith('/interactions/'))
  const links = selected.map(({ ref, value }) => {
    const item = system.chart.interactions[Number(ref.split('/')[2])]
    if (!item || item.id !== value) throw Error('Relationship evidence disagrees with the chart')
    return {
      ref,
      id: item.id,
      roles: item.pillars.map((role, i) => role + ' ' + item.branches[i]),
      description: item.description,
    }
  })
  const omitted = selected.filter(
    ({ ref }) => !compact.evidence.some((p) => ref === p || ref.startsWith(p + '/')),
  )
  const explanation = links.length
    ? links
        .map((l) => {
          const roles = l.roles.map((v) => 'the ' + v.replace(' ', ' branch '))
          const joined = roles.slice(0, -1).join(', ') + ' and ' + roles.at(-1)
          return 'The engine links ' + joined + ' through ' + l.description + '.'
        })
        .join(' ')
    : 'The rule found no direct natal link between day ' +
      day.branch +
      ' and hour ' +
      hour.branch +
      '.'
  return {
    rule,
    links,
    english: {
      explanation,
      question: prompts[rule.ruleId] ?? null,
      compactInteractionIds: compact.evidence
        .filter((p) => /^\/interactions\/\d+$/.test(p))
        .map((p) => system.chart.interactions[Number(p.split('/')[2])].id),
      selectedOutsideCompactEvidence: omitted.map((e) => e.value),
    },
  }
}

export function cycleOnset(system) {
  const { timing, isForward, startDate, cycles } = system.chart.daYun
  const calculated = timing.status === 'CALCULATED'
  const refs = ['/daYun/timing/status', '/daYun/timing/version']
  if (timing.reason) refs.push('/daYun/timing/reason')
  if (timing.fallbackVersion) refs.push('/daYun/timing/fallbackVersion')
  if (calculated) refs.push('/daYun/isForward', '/daYun/startDate', '/daYun/cycles/0/ganZhi')
  return {
    version: timing.version,
    status: timing.status,
    reason: timing.reason ?? null,
    fallbackVersion: timing.fallbackVersion ?? null,
    direction: calculated ? (isForward ? 'forward' : 'reverse') : null,
    startDate: calculated ? startDate : null,
    firstCycle: calculated ? cycles[0].ganZhi : null,
    fields: fields(system, refs),
  }
}

function detail(input) {
  const { systems } = chart(input)
  const { ziwei: z, bazi: b } = systems
  const i = z.chart.body
  const p = z.chart.palaces[i]
  const base = '/palaces/' + i
  const enLove = chapter(englishNotes('bazi', b), 'love')
  const enBody = chapter(englishNotes('ziwei', z), 'life-body')
  return {
    values: {
      ziwei: {
        body: { name: p.name, branch: p.branch, nominalAges: p.ages },
        fields: fields(z, ['/body', base + '/name', base + '/branch', base + '/ages']),
      },
      bazi: {
        day: b.chart.pillars.day.ganZhi,
        hour: b.chart.pillars.hour.ganZhi,
        fields: fields(b, ['/pillars/day/ganZhi', '/pillars/hour/ganZhi']),
        daYun: cycleOnset(b),
        relationship: relationship(b, enLove),
      },
    },
    wording: {
      lifeBodyZh: text(chapter(z.chapters, 'life-body')),
      lifeBodyEn: text(enBody),
      loveZh: text(chapter(b.chapters, 'love')),
      loveEn: text(enLove),
    },
  }
}

function watch({ ziwei, bazi }) {
  const d = bazi.daYun
  const { rule } = bazi.relationship
  return {
    bodyPalace: [ziwei.body.name, ziwei.body.branch],
    bodyNominalAges: ziwei.body.nominalAges,
    dayPillar: bazi.day,
    hourPillar: bazi.hour,
    onsetStatus: [d.version, d.status, d.reason, d.fallbackVersion],
    cycleDirection: d.direction,
    cycleStart: d.startDate,
    firstCycle: d.firstCycle,
    relationshipRule: [rule.status, rule.ruleId],
    selectedInteractions: bazi.relationship.links.map((item) => item.id),
    otherDayHourInteractions: rule.otherRelations.map((e) => e.value),
  }
}

/** Call alongside compare(a, b) when cycle timing, Body palace ages or day–hour links matter.
 * Inputs use chart() conventions. References start at each side's corresponding system.chart.
 */
export function comparisonDetails(a, b) {
  const first = detail(a)
  const second = detail(b)
  const left = first.values
  const right = second.values
  const x = watch(left)
  const y = watch(right)
  return {
    profile: 'fatepal-comparison-details/1',
    left,
    right,
    changed: Object.keys(x).filter((k) => different(x[k], y[k])),
    changedText: Object.keys(first.wording).filter((k) =>
      different(first.wording[k], second.wording[k]),
    ),
    scope: [
      'Zi Wei ages mark the Body palace decade in nominal years. BaZi onset dates use local civil time. An unavailable onset stays blank.',
      'The short English relationship note compares the day and month. The separate OpenFate rule checks day and hour and may also cite the month. Its priority applies only to this reading.',
      'The English questions invite reflection. This view computes no annual readings or predictions.',
    ],
  }
}
