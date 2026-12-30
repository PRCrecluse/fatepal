// SPDX-License-Identifier: MIT
// Report changes at every valid civil minute. Never infer a missing birth hour.
import { attribution } from '../../src/index.mjs'
import { noteSources } from '../../src/notes.mjs'
import { questions, wording } from '../../src/personal-report-prompts.mjs'
import { personalReport } from '../../src/personal-report.mjs'
import { inputAt, timeline, WindowError } from '../window/scan.mjs'
import { observe } from './observe.mjs'
import { exercise } from './exercise.mjs'
import { lines, parts, systems, continuous, evidenceAt, position, valueAt } from './view.mjs'
export * from './view.mjs'
export const version = '1.0.0'
export const profile = 'fatepal-birth-time-report/1'

// The five texts in writing() use these report sections. For safety compare *all*
// cited fields in a contributing section, even when only its wording is requested.
const support = {
  work: [['ziwei'], ['bazi'], ['ziwei'], ['bazi'], ['western']],
  connection: [['ziwei'], ['bazi', 'western'], ['bazi'], ['bazi'], ['ziwei']],
  rhythm: [['bazi'], ['western'], ['ziwei'], ['bazi'], ['bazi']],
}
const fields = ['date', 'from', 'to', 'offset', 'zone', 'latitude', 'longitude', 'gender', 'solar', 'midnight']
function closed(raw, allowed) {
  return raw && typeof raw === 'object' && [Object.prototype, null].includes(Object.getPrototypeOf(raw)) &&
    Reflect.ownKeys(raw).every((k) => {
      const prop = Object.getOwnPropertyDescriptor(raw, k)
      return allowed.includes(k) && prop.enumerable && Object.hasOwn(prop, 'value')
    })
}
function request(raw) {
  if (!closed(raw, ['input', 'language', 'topic'])) throw new WindowError('REQUEST', 'Check the request fields.')
  const { input: values, language = 'zh-CN', topic } = { __proto__: null, ...raw }
  if (typeof language !== 'string') throw new WindowError('LANGUAGE', 'Use en, zh-CN or zh-TW.')
  const t = wording(language)
  if (typeof topic !== 'string' || !Object.hasOwn(questions, topic)) throw new WindowError('TOPIC', 'Choose a topic.')
  if (!closed(values, fields)) throw new WindowError('FIELDS', 'Supply only the documented fields.')
  if (Object.hasOwn(values, 'from') !== Object.hasOwn(values, 'to'))
    throw new WindowError('TIME', 'Supply both endpoints or neither.')
  const input = { from: '00:00', to: '23:59', ...values }
  return { t, language, topic, input }
}

function inventory(result, t) {
  const { fields, prompts, topic, states, slots, status } = result
  if (!slots.length) return
  const labels = [t('Year pillar', '年柱'), t('Month pillar', '月柱'), t('Day pillar', '日柱'), t('Hour pillar', '時柱')]
  fields.push({ id: 'pillars', label: t('Four Pillars', '四柱') })
  parts.forEach((id, i) => fields.push({ id, label: labels[i] }))
  fields.push({ id: 'placement', system: 'ziwei', label: t('Zi Wei placement date', '紫微安星日期') })
  states[0].facets.forEach(({ label }, k) =>
    fields.push({ id: 'f' + k, system: k < 3 ? 'bazi' : k < 7 ? 'ziwei' : 'western', label }))
  const titles = [t('Opening question', '先想一想'), t('One example', '回想一件事'),
    t('Another explanation', '另一種解釋'), t('First check', '先核對這一點'), t('Second check', '再核對這一點')]
  lines.forEach((id, i) => prompts.push({ id, label: titles[i], systems: [...support[topic][i]] }))
  const keys = slots.map((_, i) => Object.fromEntries(systems.map((s) =>
    [s, JSON.stringify(evidenceAt(result, i, s))])))
  for (const row of [...fields, ...prompts]) {
    const words = new Set(), sources = new Set()
    let last, runs = 0
    slots.forEach((slot, i) => {
      const v = valueAt(result, i, row.id)
      words.add(v)
      if (row.systems) sources.add(row.systems.map((s) => keys[i][s]).join('\n'))
      if (!i || v !== last || !continuous(slots[i - 1], slot)) runs++
      last = v
    })
    row.distinct = words.size
    row.runs = runs
    if (row.systems) row.bases = sources.size
    row.status = status !== 'compared' ? status :
      words.size > 1 ? 'conditional' : sources.size > 1 ? 'sources' : 'stable'
  }
}

// Select two examples that reveal a change, never a preferred, median or likely time.
// A year/month boundary outranks a day change, a repeated label, then an hour change.
function focus(result) {
  const { slots, states } = result
  if (slots.length < 2) return null
  const first = new Map()
  let best = 0, choice = { left: 0, right: slots.length - 1, reason: 'ends' }
  function pair(score, left, right, reason) {
    if (score > best) { best = score; choice = { left, right, reason } }
  }
  for (const [i, slot] of slots.entries()) {
    if (first.has(slot.local)) pair(6, first.get(slot.local), i, 'repeat')
    else first.set(slot.local, i)
    if (!i || !continuous(slots[i - 1], slot)) continue
    const a = slots[i - 1]
    const left = a.pillars.split(' '), right = slot.pillars.split(' ')
    const k = left.findIndex((x, j) => x !== right[j])
    if (k >= 0) pair([9, 8, 7, 5][k], i - 1, i, parts[k])
    else if (a.placement !== slot.placement) pair(4, i - 1, i, 'placement')
    else if (states[a.state].prompts.some((text, j) => text !== states[slot.state].prompts[j]))
      pair(3, i - 1, i, 'prompts')
    else if (a.state !== slot.state) pair(1, i - 1, i, 'chart')
  }
  return choice
}

export function timeReport(raw, progress = () => {}) {
  const { input, topic, language, t } = request(raw)
  const { schedule, ...clock } = timeline(input, progress)
  let measured
  try {
    measured = observe(input, schedule, topic, language, progress)
  } catch (error) {
    if (error?.code === 'SOURCE') throw error
    throw new WindowError('CALCULATION', 'A candidate could not be calculated. No summary was produced.')
  }
  const { slots, states } = measured
  const status = clock.unsupported.length ? 'partial' :
    slots.length > 1 ? 'compared' : slots.length === 1 ? 'one' : 'gap'
  const result = {
    profile, version, language, topic, input, question: t(...questions[topic]),
    wholeDate: input.from === '00:00' && input.to === '23:59', status, clock,
    conventions: { second: 0, endpoints: 'inclusive', houseSystem: 'whole-sign',
      termCheck: 'lunar-javascript 1.7.7, UTC+08:00', evidence: 'whole contributing sections' },
    warnings: {
      clocks: slots.filter((x) => x.split.day || x.split.hour).length,
      terms: slots.filter((x) => x.termDifferences.length).length,
    },
    slots, states, fields: [], prompts: [], focus: null,
    attribution: { ...attribution, sources: [...attribution.sources], notes: noteSources,
      relationship: 'https://github.com/openfate-ai/bazi-engine',
      method: 'https://github.com/PRCrecluse/fatepal/blob/main/experiments/time-report/README.md' },
  }
  inventory(result, t)
  result.focus = focus(result)
  result.exercise = exercise(result, t)
  return result
}

// Recompute the original single-time report on demand. Keep UTC occurrence, offset
// and zone. A stored report must still agree with local time-zone rules and the text.
export function reportAt(result, i) {
  const { slot, state } = position(result, i)
  const { input, topic, language } = result
  const left = { ...inputAt(input, slot), ...(input.zone && { timeZone: input.zone }) }
  const detail = personalReport({ left, topic, language })
  const side = detail.sides[0], c = side.clocks
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b)
  if (c.instant !== new Date(slot.utc).toISOString() ||
    (c.zoneCheck && (c.zoneCheck.occurrence !== slot.occurrence || c.zoneCheck.count !== slot.candidates)) ||
    c.baziClock !== slot.baziClock || c.ziweiClock !== slot.ziweiClock ||
    c.ziweiDate !== slot.placement || !same(c.termCheck.different, slot.termDifferences) ||
    !same([detail.summary, side.finding, side.alternative, ...detail.checks], state.prompts) ||
    !side.sections.every((s) => same(s.evidence.map(({ pointer, value }) => ({ pointer, value })),
      evidenceAt(result, i, s.system)))) throw new WindowError('SOURCE', 'Recalculate this range first.')
  return detail
}
