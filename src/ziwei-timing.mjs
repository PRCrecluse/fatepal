// MIT · FatePal contributors. Date layers for an existing Zhongzhou natal chart.
// Derived from iztro 2.5.8 (SylarLong, MIT), astro/FunctionalAstrolabe.js,
// astro/palace.js and utils/index.js. No mutable astro or locale configuration.
import lunar from 'lunar-lite'
import constants from '../vendor/openfate/ziwei-engine/vendor/iztro/lib/data/constants.js'
import stemTable from '../vendor/openfate/ziwei-engine/vendor/iztro/lib/data/heavenlyStems.js'
import stemNames from '../vendor/openfate/ziwei-engine/vendor/iztro/lib/i18n/locales/zh-TW/heavenlyStem.js'
import starNames from '../vendor/openfate/ziwei-engine/vendor/iztro/lib/i18n/locales/zh-TW/star.js'

export const maxTimingDays = 366
const dayMs = 86400000
const branches = [...'寅卯辰巳午未申酉戌亥子丑']
const palaceNames = ['命宮','父母','福德','田宅','官祿','僕役','遷移','疾厄','財帛','子女','夫妻','兄弟']
const childhood = ['命宮','財帛','疾厄','夫妻','福德','官祿']
const levels = ['祿','權','科','忌']
const moving = ['decadal','age','yearly','monthly']
const mod = (n) => ((n % 12) + 12) % 12
const stemKeys = new Map(Object.entries(stemNames.default).map(([key, name]) => [name, key]))
const natalProfile = 'openfate-ziwei-natal/1'

export class ZiweiTimingError extends RangeError {
  constructor(code, message) {
    super(message)
    this.name = 'ZiweiTimingError'
    this.code = code
  }
}

function check(value, code = 'NATAL', message = 'Use an unmodified OpenFate Zhongzhou natal chart.') {
  if (!value) throw new ZiweiTimingError(code, message)
}

function dateValue(label) {
  const ok = typeof label === 'string' && label.length === 10 && /^\d{4}-\d\d-\d\d$/.test(label) &&
    label >= '1900-01-31' && label <= '2099-12-31'
  const ms = ok ? Date.parse(label + 'T00:00:00Z') : NaN
  check(Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === label,
    'DATE', 'Use a Gregorian calendar date from 1900-01-31 through 2099-12-31 in YYYY-MM-DD form.')
  return ms
}

// The yearly and monthly labels use lunar boundaries at this profile's normal
// setting. Hour index 6 is a fixed argument. No day or hour layer is returned.
function calendar(date) {
  const { lunarYear: year, lunarMonth: month, lunarDay: day, isLeap } = lunar.solar2lunar(date)
  const { yearly, monthly } = lunar.getHeavenlyStemAndEarthlyBranchBySolarDate(date, 6, {
    year: 'normal', month: 'normal',
  })
  const leapShift = Number(isLeap && day > 15)
  return { lunar: { year, month, day, isLeap }, effectiveMonth: month + leapShift, yearly, monthly }
}

function smallStart(branch) {
  for (const [births, start] of [['寅午戌','辰'], ['申子辰','戌'], ['巳酉丑','未'], ['亥卯未','丑']]) {
    if (births.includes(branch)) return branches.indexOf(start)
  }
  check(false)
}

function prepare(root) {
  check(root?.profile === natalProfile && Array.isArray(root.palaces) && root.palaces.length === 12 &&
    root.timing && root.lunar && ['female','male'].includes(root.input?.gender))
  const t = root.timing
  check(t.leapMonth === 'split-halves', 'LEAP_MODE', 'This study requires the split-halves leap-month convention.')
  const firstDate = dateValue(t.placementDate)
  const birth = calendar(t.placementDate)
  check(Object.entries(birth.lunar).every(([key, v]) => root.lunar[key] === v))
  check(Number.isInteger(t.hourIndex) && t.hourIndex >= 0 && t.hourIndex <= 11)
  const life = mod(birth.effectiveMonth - 1 - t.hourIndex)
  check(root.lifePalaceIndex === life && root.bodyPalaceIndex === mod(birth.effectiveMonth - 1 + t.hourIndex))
  const firstStem = constants.HEAVENLY_STEMS.indexOf(constants.TIGER_RULE[stemKeys.get(birth.yearly[0])])
  check(firstStem >= 0)
  const palaces = root.palaces
  const stars = new Map()
  const ranges = []
  for (const [index, p] of palaces.entries()) {
    const expectedStem = constants.HEAVENLY_STEMS[(firstStem + index) % 10]
    check(p?.index === index && p.branch === branches[index] && stemKeys.get(p.stem) === expectedStem &&
      p.name === palaceNames[mod(index - life)] && p.isLife === (index === life) &&
      p.isBody === (index === root.bodyPalaceIndex))
    check(Array.isArray(p.decadeAges) && p.decadeAges.length === 2 &&
      Number.isInteger(p.decadeAges[0]) && p.decadeAges[1] === p.decadeAges[0] + 9)
    ranges.push(p.decadeAges[0])
    for (const group of ['majorStars','minorStars']) {
      check(Array.isArray(p[group]))
      for (const [j, star] of p[group].entries()) {
        check(typeof star?.name === 'string' && !stars.has(star.name) &&
          (star.transformation === null || levels.includes(star.transformation)))
        stars.set(star.name, { index, natalType: star.transformation, ref: '/palaces/' + index + '/' + group + '/' + j })
      }
    }
  }
  const firstAge = Math.min(...ranges)
  const maxAge = firstAge + 119
  check(firstAge >= 2 && firstAge <= 6 && ranges[life] === firstAge &&
    root.fiveElementsClass === ['水二局','木三局','金四局','土五局','火六局'][firstAge - 2])
  const direction = (root.input.gender === 'male') === (branches.indexOf(birth.yearly[1]) % 2 === 0) ? 1 : -1
  check(ranges.every((start, i) => start === firstAge + 10 * mod(direction * (i - life))))
  const small = { start: smallStart(birth.yearly[1]), step: root.input.gender === 'male' ? 1 : -1 }
  const carriers = new Map()
  for (const [stem, key] of stemKeys) {
    const rule = stemTable.heavenlyStems[key]?.mutagen
    check(rule?.length === 4)
    carriers.set(stem, rule.map((starKey, k) => {
      const star = starNames.default[starKey]
      const hit = stars.get(star)
      check(hit)
      return {
        type: levels[k], star, palaceIndex: hit.index, natalPalace: palaces[hit.index].name,
        natalType: hit.natalType, starRef: hit.ref + '/name', natalTypeRef: hit.ref + '/transformation',
        ruleRef: '/heavenlyStems/' + key + '/mutagen/' + k, starKey,
      }
    }))
  }
  check(Array.isArray(root.transformations) && root.transformations.length === 4 &&
    [...stars.values()].filter((s) => s.natalType !== null).length === 4)
  for (const [i, row] of carriers.get(birth.yearly[0]).entries()) {
    const recorded = root.transformations[i]
    check(row.type === row.natalType && recorded?.ref === row.natalTypeRef && recorded.type === row.type &&
      recorded.star === row.star && recorded.palaceIndex === row.palaceIndex)
  }
  return { birth, firstDate, firstAge, maxAge, life, palaces, small, carriers, hour: t.hourIndex }
}

function inactive(limit) {
  // iztro can expose default stem names and four stars alongside index -1.
  // There is no palace in that case, so none of those defaults are evidence.
  return { state: 'outside-table', limit, index: null, stem: null, branch: null, seat: null,
    palaceNames: null, transformations: null }
}

function active(ctx, index, [stem, branch], proof, state = 'available') {
  const p = ctx.palaces[index]
  const names = branches.map((_, i) => palaceNames[mod(i - index)])
  check(p && ctx.carriers.has(stem) && branches.includes(branch))
  return {
    state, index, stem, branch,
    seat: { name: p.name, branch: p.branch, ref: '/palaces/' + index },
    proof, palaceNames: names,
    transformations: ctx.carriers.get(stem).map((row) => ({ ...row, layerPalace: names[row.palaceIndex] })),
  }
}

function decade(ctx, age) {
  if (age > ctx.maxAge) return inactive(ctx.maxAge)
  if (age < ctx.firstAge) {
    const p = ctx.palaces.find((p) => p.name === childhood[age - 1])
    check(p)
    return active(ctx, p.index, [p.stem, p.branch], { firstDecadeAge: ctx.firstAge, nominalAge: age }, 'childhood')
  }
  const p = ctx.palaces.find((p) => p.decadeAges[0] <= age && age <= p.decadeAges[1])
  check(p)
  return active(ctx, p.index, [p.stem, p.branch], {
    range: [...p.decadeAges], rangeRef: '/palaces/' + p.index + '/decadeAges',
  })
}

function smallLimit(ctx, nominalAge) {
  if (nominalAge > 120) return inactive(120)
  const { start, step } = ctx.small
  const index = mod(start + step * (nominalAge - 1))
  const p = ctx.palaces[index]
  return active(ctx, index, [p.stem, p.branch], {
    birthBranch: ctx.birth.yearly[1], firstIndex: start, step, nominalAge, limit: 120,
  })
}

function layers(ctx, date, target) {
  const nominalAge = target.lunar.year - ctx.birth.lunar.year + 1
  const year = branches.indexOf(target.yearly[1])
  const proof = {
    yearlyIndex: year, birthMonth: ctx.birth.effectiveMonth,
    birthHourIndex: ctx.hour, targetMonth: target.effectiveMonth,
    birthLeapShift: ctx.birth.effectiveMonth - ctx.birth.lunar.month,
    targetLeapShift: target.effectiveMonth - target.lunar.month,
  }
  const month = mod(year - proof.birthMonth + ctx.hour + proof.targetMonth)
  return {
    date, lunar: target.lunar, nominalAge,
    layers: {
      natal: active(ctx, ctx.life, ctx.birth.yearly, { lifeRef: '/lifePalaceIndex' }),
      decadal: decade(ctx, nominalAge),
      age: smallLimit(ctx, nominalAge),
      yearly: active(ctx, year, target.yearly, { lunarYear: target.lunar.year }),
      monthly: active(ctx, month, target.monthly, proof),
    },
  }
}

const sources = () => ({
  natal: natalProfile,
  rule: 'vendor/openfate/ziwei-engine/vendor/iztro/lib/data/heavenlyStems.js',
  calendar: 'lunar-lite 0.2.9 · lunar-typescript 1.8.7',
  profile: 'OpenFate Zi Wei 0.3.0 · iztro 2.5.8 · Zhongzhou · split-halves',
  code: 'FatePal contributors · OpenFate Engineering · SylarLong · 6tail · MIT',
  examples: 'https://creativecommons.org/licenses/by/4.0/',
})

function afterBirth(ctx, ms) {
  check(ms >= ctx.firstDate, 'BEFORE_PLACEMENT', 'The target date precedes the natal placement date.')
}

/** Supply the raw OpenFate natal document and an effective Gregorian calendar label. */
export function ziweiTiming(natal, date) {
  const ms = dateValue(date)
  const ctx = prepare(natal)
  afterBirth(ctx, ms)
  const view = layers(ctx, date, calendar(date))
  const overlaps = []
  const keys = Object.keys(view.layers)
  for (const [i, left] of keys.entries()) for (const right of keys.slice(i + 1)) {
    const a = view.layers[left], b = view.layers[right]
    if (a.index === null || b.index === null) continue
    const sameStem = a.stem === b.stem, sameSeat = a.index === b.index
    if (sameStem || sameSeat) overlaps.push({
      left, right, sameStem, sameSeat, samePair: sameStem && a.branch === b.branch,
    })
  }
  return { profile: 'fatepal-ziwei-timing/1', ...view, overlaps, sources: sources() }
}

function compact(r) {
  const entries = moving.map((key) => {
    const { index, state, stem, branch } = r.layers[key]
    return [key, { state, index, stem, branch }]
  })
  return { date: r.date, lunar: r.lunar, nominalAge: r.nominalAge, layers: Object.fromEntries(entries) }
}

function transition(before, after) {
  const changed = [], seats = [], transformations = [], status = []
  for (const key of moving) {
    const a = before.layers[key], b = after.layers[key]
    if (a.index !== b.index) seats.push(key)
    if (a.stem !== b.stem) transformations.push(key)
    if (a.state !== b.state) status.push(key)
    if (a.index !== b.index || a.stem !== b.stem || a.branch !== b.branch || a.state !== b.state) changed.push(key)
  }
  return { changed, seats, transformations, status }
}

/** Inspect every calendar label, retaining month starts even when no layer changed. */
export function ziweiTimingWindow(natal, from, to) {
  const start = dateValue(from), end = dateValue(to)
  const days = (end - start) / dayMs + 1
  check(days > 0 && days <= maxTimingDays, 'WINDOW', 'Use an ordered span of 1 to 366 dates, inclusive.')
  const ctx = prepare(natal)
  afterBirth(ctx, start)
  const first = compact(layers(ctx, from, calendar(from)))
  let last = first
  const events = []
  for (let ms = start + dayMs; ms <= end; ms += dayMs) {
    const date = new Date(ms).toISOString().slice(0, 10)
    const next = compact(layers(ctx, date, calendar(date)))
    const delta = transition(last, next)
    const l = next.lunar
    const kind = l.year !== last.lunar.year ? 'new-year'
      : l.day === 1 ? (l.isLeap ? 'leap-start' : 'month-start')
      : l.isLeap && l.day === 16 ? 'leap-second-half' : 'other'
    if (kind !== 'other' || delta.changed.length) {
      events.push({ date, previousDate: last.date, lunar: l, nominalAge: next.nominalAge,
        kind, ...delta, layers: next.layers })
    }
    last = next
  }
  return {
    profile: 'fatepal-ziwei-timing-window/1', days, first, last, events,
    endpointChanges: transition(first, last), sources: sources(),
  }
}
