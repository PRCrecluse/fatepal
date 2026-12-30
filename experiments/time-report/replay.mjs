// SPDX-License-Identifier: MIT
// Exact agreement with the existing program cannot establish predictive validity.
// Run in Node. The full sweep intentionally uses the slower direct path for every minute.
import { deepStrictEqual as equal, ok } from 'node:assert'
import { createHash } from 'node:crypto'
import { chart } from '../../src/index.mjs'
import { personalReport } from '../../src/personal-report.mjs'
import { explore } from '../../src/personal-report-themes.mjs'
import { wording } from '../../src/personal-report-prompts.mjs'
import { at } from '../pillar-index/index.mjs'
import { inputAt, timeline } from '../window/scan.mjs'
import { cases } from './cases.mjs'
import { observe } from './observe.mjs'

const [choice = 'qingming', language = 'en'] = process.argv.slice(2)
const selected = cases.filter(({ id }) => choice === 'all' || choice.split(',').includes(id))
ok(selected.length && ['en', 'zh-CN', 'zh-TW'].includes(language))
const t = wording(language)
const topics = ['work', 'connection', 'rhythm']
for (const { id, input: raw } of selected) {
  const input = { from: '00:00', to: '23:59', ...raw }
  const { schedule, ...clock } = timeline(input)
  const sets = topics.map((topic) => observe(input, schedule, topic, language, () => {}))
  const out = { id, language, tzdb: clock.tzdb, runtime: process.version, wall: clock.wallMinutes,
    minutes: schedule.length, skipped: clock.skipped, extra: clock.extra,
    unsupported: clock.unsupported.length, states: sets.map((s) => s.states.length),
    pillarIndex: 0, reports: 0, promptTexts: 0, facets: 0, citations: 0 }
  const digest = createHash('sha256')
  for (const [index, base] of schedule.entries()) {
    const local = inputAt(input, base)
    const left = { ...local, ...(input.zone && { timeZone: input.zone }) }
    const full = chart(local)
    const { pillars, midheaven } = full.summary
    if (input.longitude === 120 && base.chartOffset === 8) {
      const policy = (input.solar ? 'solar' : 'civil') + (input.midnight ? '_00' : '_23')
      equal(pillars, at(base.local)[policy])
      out.pillarIndex++
    }
    for (const [k, topic] of topics.entries()) {
      const slot = sets[k].slots[index], group = sets[k].states[slot.state]
      for (const key of Object.keys(base)) equal(slot[key], base[key])
      equal(slot.mcLongitude, midheaven)
      equal(slot.pillars, pillars)
      const report = personalReport({ language, topic, left })
      const side = report.sides[0], c = side.clocks
      equal(slot.utc, c.instant.replace('.000Z', 'Z'))
      if (input.zone) equal(c.zoneCheck.occurrence, slot.occurrence)
      equal(slot.baziClock, c.baziClock)
      equal(slot.ziweiClock, c.ziweiClock)
      equal(slot.placement, c.ziweiDate)
      equal(slot.differenceSeconds, c.clockDeltaSeconds)
      equal(slot.split, c.clockSplit)
      equal(slot.termsAtInstant, c.termCheck.atInstant)
      equal(slot.termDifferences, c.termCheck.different)
      const prompts = [report.summary, side.finding, side.alternative, ...report.checks]
      equal(group.prompts, prompts)
      equal(group.borrowing, side.sections[1].palace.mode === 'borrow')
      equal(group.relation, side.sections[0].relationship?.ruleId ?? null)
      const { facets } = explore(full, topic, language, t)
      equal(group.facets.map(({ label, value, from }) =>
        ({ label, value: from ? slot[from] + '°' : value })), facets)
      out.facets += facets.length
      out.promptTexts += prompts.length
      const sources = {}
      for (const section of side.sections) {
        const refs = section.evidence.map(({ pointer, value }) => ({ pointer, value }))
        equal(group.refs[section.system].map(({ pointer, value, from }) =>
          ({ pointer, value: from ? slot[from] : value })), refs)
        sources[section.system] = refs
        out.citations += refs.length
      }
      digest.update(JSON.stringify([slot, prompts, facets, sources]) + '\n')
      out.reports++
    }
  }
  equal(out.reports, schedule.length * topics.length)
  equal(out.promptTexts, out.reports * 5)
  console.log(JSON.stringify({ ...out, sha256: digest.digest('hex') }))
}
