import { readAll, offsetText } from './engines.mjs'
import { resolveCivilTime } from '../vendor/fatepal/civil-time.mjs'
import { directions } from '../vendor/fatepal/palaces.mjs'
export { resolveCivilTime, directions, offsetText }

import { reportTiming } from './timing.mjs'
export { appVersion, verificationVersion, timingAudit } from './timing.mjs'
// Keep this value tied to the chart data and report engine for stable exports.
export const version = '1.0.0'
export const project = 'https://github.com/PRCrecluse/fatepal'
export const source = [
  'https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0',
  'https://github.com/openfate-ai/ziwei-engine/releases/tag/corpus-v1.0.0',
  'https://github.com/openfate-ai/astrology-engine/releases/tag/corpus-v1.0.0',
]
export const attribution = {
  software: 'FatePal contributors · ' + project + ' · MIT',
  scope:
    'Reproducible chart conventions for cultural study. Interpretations have no established predictive validity.',
  readings: 'OpenFate · adapted selection, presentation and optional script conversion',
  sources: source,
  license: 'https://creativecommons.org/licenses/by/4.0/',
}
const keys = ['date', 'time', 'gender', 'longitude', 'latitude', 'offset', 'solar', 'midnight']
const systems = ['bazi', 'ziwei', 'western']

/** Named zones are resolved separately. Never silently choose a side of a clock fold. */
export function resolveZone(input, timeZone) {
  const result = resolveCivilTime({ local: input.date + 'T' + input.time, timeZone })
  return {
    ...result,
    candidates: result.candidates.map((c) => ({
      ...c,
      chartOffset:
        c.offsetSeconds % 60 === 0 && c.offsetSeconds >= -43200 && c.offsetSeconds <= 50400
          ? c.offsetSeconds / 3600
          : null,
    })),
  }
}

export function normalize(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input))
    throw TypeError('Expected one chart input.')
  if (Object.keys(input).some((k) => !keys.includes(k)))
    throw TypeError('Unknown input field. Resolve a named zone separately.')
  for (const k of keys.slice(0, 6)) if (!Object.hasOwn(input, k)) throw TypeError('Missing ' + k)
  return { solar: true, midnight: true, ...input }
}

export function matching(row) {
  return row.patterns
    .filter((p) => ['match', 'matched'].includes(p.status))
    .map((p) => p.id)
    .sort()
}

function snapshot([b, z, w]) {
  const life = z.chart.palaces[z.chart.life]
  return {
    instant: z.timing.instant,
    baziClock: b.chart.trueSolarDateTime?.replace(' ', 'T') || z.timing.clockDateTime,
    pillars: b.chart.fourPillars,
    day: b.chart.pillars.day.ganZhi,
    hour: b.chart.pillars.hour.ganZhi,
    ziweiClock: z.timing.clockDateTime,
    ziweiDate: z.timing.placementDate,
    lifeBranch: life.branch,
    lifeStars: life.stars.join(' · ') || '—',
    bodyBranch: z.chart.palaces[z.chart.body].branch,
    sun: w.chart.positions.find((p) => p.body === 'Sun').longitude,
    moon: w.chart.positions.find((p) => p.body === 'Moon').longitude,
    ascendant: w.chart.ascendant.longitude,
    ascendantSign: w.chart.ascendant.sign,
    midheaven: w.chart.midheaven.longitude,
    baziMatches: matching(b),
    ziweiMatches: matching(z),
    westernMatches: matching(w),
  }
}

export function chart(input) {
  const normalized = normalize(input)
  const rows = readAll(normalized)
  const summary = snapshot(rows)
  return {
    version,
    input: normalized,
    timingAudit: reportTiming(rows),
    summary,
    systems: Object.fromEntries(systems.map((s, i) => [s, rows[i]])),
    attribution,
  }
}

/** Only summary fields participate in this diff. Full reports are available separately. */
export function compare(a, b) {
  const [first, second] = [a, b].map(normalize)
  const changedInputs = keys.filter((k) => first[k] !== second[k])
  const [left, right] = [first, second].map((i) => snapshot(readAll(i)))
  const changed = [],
    stable = []
  for (const key of Object.keys(left)) {
    const same = JSON.stringify(left[key]) === JSON.stringify(right[key])
    ;(same ? stable : changed).push(key)
  }
  return { version, changedInputs, left, right, changed, stable }
}

/** Use the short paths printed by the chapter, relative to its own chart. */
export function evidence(system, chapter) {
  const refs = chapter.evidence ?? chapter.refs
  return refs.map((pointer) => {
    const value = pointer
      .slice(1)
      .split('/')
      .reduce((obj, k) => {
        if (obj == null || !Object.hasOwn(obj, k)) throw Error('Unresolved reference ' + pointer)
        return obj[k]
      }, system.chart)
    return { pointer, value }
  })
}
