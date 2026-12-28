import { signs } from './copy.mjs'
import { icon, nameOf, deg, esc } from './graphics.mjs'

export const presets = {
  taipei: ['2024-04-08T18:00:00', 25.033, 121.5654],
  alone: ['2024-04-08T18:00:00'],
  edgeA: ['2024-04-08T18:00:00', 0, 166.5794380492573],
  edgeB: ['2024-04-08T18:00:00', 0, 166.5794400492573],
  dateline: ['2023-12-31T10:25:00', 5, 180],
}
export const inputOf = ([instant, latitude, longitude]) =>
  latitude === undefined
    ? { datetime: instant + 'Z' }
    : { datetime: instant + 'Z', latitude, longitude }
export const signOf = (w, p) => w.signNames[signs.indexOf(p.sign)]
const group = (name, value) => `<div><dt>${name}</dt><dd>${value}</dd></div>`
const exact = (n) => `${n}°`
const pair = (label, a, b) => `<tr><th scope="row">${label}</th><td>${a}</td><td>${b}</td></tr>`
const heads = (labels) =>
  `<thead><tr>${labels.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>`

export function stamp(w, r, key) {
  const label = Object.hasOwn(presets, key) ? w[key] : key
  const source = key ? w.sample + ' · ' + label : w.custom
  const when = r.chart.instant.slice(0, 19).replace('T', ' ') + ' UTC'
  const { latitude: lat, longitude: lon } = r.chart.input
  return `<b>${source}</b><span>${when}</span>${r.comparison ? `<span>${w.latitude} ${lat}° &nbsp; ${w.longitude} ${lon}°</span>` : ''}`
}
export function summary(w, r) {
  if (!r.comparison) return `<p class="note">${w.absent}</p>`
  const { changedCount, unchangedCount, firstCuspShiftDegrees, changedCusps, precisionNotes } =
    r.changes
  const { ascendant, midheaven } = r.chart.angles
  const warnings = precisionNotes
    .map(
      (p) =>
        `<p role="note" class="warn"><b>${nameOf(w, p.body)} · ${p.system === 'wholeSign' ? w.whole : w.equal}</b> · ${p.intervalHouse !== p.reportedHouse ? w.differs : w.near}</p>`,
    )
    .join('')
  return `<dl class="stats">${group(w.changed, changedCount + ' <small>/ 10</small>')}${group(w.stable, unchangedCount + ' <small>/ 10</small>')}
   ${group(w.asc, deg(ascendant))}${group(w.mc, deg(midheaven))}${group(w.first, deg(firstCuspShiftDegrees))}${group(w.allCusps, changedCusps + ' <small>/ 12</small>')}</dl>${warnings}`
}
export function placements(w, r, t, filtered = false, interactive = true) {
  const has = !!r.comparison
  const rows = r.chart.positions
    .map((p, i) => {
      const c = r.comparison?.positions[i]
      const changed = c && c.wholeSignHouse !== c.equalHouse
      if (filtered && !changed) return ''
      const name = nameOf(w, p.body)
      const active = p.body === t.body
      const columns = has
        ? `<td class="house">${c.wholeSignHouse}</td><td class="house">${changed ? icon('arrow') : ''}${c.equalHouse}</td>`
        : `<td>${w.motions[p.motion]}</td>`
      return `<tr data-part="${p.body}" class="${active ? 'active ' : ''}${changed ? 'move' : ''}"><th scope="row">
      ${interactive ? `<button type="button" data-body="${p.body}" aria-pressed="${active}" aria-label="${w.selected} · ${name}">${icon(p.body)}<span>${name}</span></button>` : `${icon(p.body)} ${name}`}</th>
      <td>${deg(p.longitude)}<small>${signOf(w, p)}</small></td>${columns}</tr>`
    })
    .join('')
  return `<table class="bodies" aria-label="${has ? w.output : w.sky}">${heads(has ? [w.body, w.degree, w.whole, w.equal] : [w.body, w.degree, w.motion])}<tbody>${rows}</tbody></table>`
}
function proofTable(w, t) {
  const left = t.wholeSign,
    right = t.equal
  const line = (text, fn) =>
    `<tr><th scope="row">${text}</th><td data-model="${w.whole}">${fn(left)}</td><td data-model="${w.equal}">${fn(right)}</td></tr>`
  const interval = (s) =>
    `<span class="bound">[${exact(s.interval.startInclusive)},</span> <span class="bound">${exact(s.interval.endExclusive)})</span>`
  const wraps = [left, right].some(
    (s) => s.interval.endExclusive > 0 && s.interval.endExclusive < s.interval.startInclusive,
  )
  return `<table class="proof" aria-label="${w.evidence}">${heads([w.house, w.whole, w.equal])}
   <tbody>${line(w.start, (s) => exact(s.firstCusp))}
   ${line(w.arc, (s) => exact(s.arcDegrees))}
   ${line(w.formula, (s) => `<strong>${s.formulaHouse}</strong>`)}
   ${line(w.inside, interval)}
   ${line(w.interval, (s) => s.intervalHouse)}
   ${line(w.nearest, (s) => exact(s.nearestCuspDegrees))}</tbody></table>
   ${wraps ? `<p class="caption">${w.wrap}</p>` : ''}`
}
function pointers(w, r, t, i) {
  const paths = [[t.longitudeRef, t.longitude]]
  if (r.comparison) {
    paths.push([t.ascendantRef, t.ascendant])
    for (const s of [t.wholeSign, t.equal]) {
      paths.push(
        [s.houseRef, s.house],
        [s.firstCuspRef, s.firstCusp],
        [s.interval.startRef, s.interval.startInclusive],
        [s.interval.endRef, s.interval.endExclusive],
      )
    }
  } else {
    for (const k of ['latitude', 'sign', 'degreeInSign', 'speedDegPerDay', 'motion'])
      paths.push(['/chart/positions/' + i + '/' + k, r.chart.positions[i][k]])
  }
  return `<details id="paths"><summary>${w.where} ${icon('more')}</summary>
    <dl class="paths">${Array.from(new Map(paths), ([k, v]) => group(esc(k), esc(v))).join('')}</dl></details>`
}
function story(w, r, t, p) {
  const name = nameOf(w, t.body),
    sign = signOf(w, p)
  if (t.wholeSign.disagreement || t.equal.disagreement) return w.differs
  if (t.wholeSign.nearCusp || t.equal.nearCusp) return w.near
  const a = deg(p.degreeInSign),
    b = deg(t.ascendant % 30)
  const from = t.wholeSign.house,
    to = t.equal.house
  if (t.changed)
    return [
      `${name} is ${a} into ${sign}. The equal cusp for house ${from} is further along at ${b} in this sign, so ${name} falls in house ${to}.`,
      `${name}在${sign}内的度数为 ${a}。等宫制第 ${from} 宫的宫头在同一星座内的 ${b}，还没到这个起点，所以${name}落入第 ${to} 宫。`,
      `${name}在${sign}內的度數為 ${a}。等宮制第 ${from} 宮的宮頭在同一星座內的 ${b}，尚未到達這個起點，因此${name}落在第 ${to} 宮。`,
    ][w.i]
  return [
    `${name} is ${a} into ${sign}, past the equal cusp at ${b} in this sign. It stays in house ${from}.`,
    `${name}在${sign}内的度数为 ${a}，已越过同一星座内 ${b} 的等宫制宫头。两种宫制下都落在第 ${from} 宫。`,
    `${name}在${sign}內的度數為 ${a}，已越過同一星座內 ${b} 的等宮制宮頭。兩種宮制下都落在第 ${from} 宮。`,
  ][w.i]
}
export function explain(w, r, t) {
  const i = r.chart.positions.findIndex((p) => p.body === t.body)
  const p = r.chart.positions[i]
  const label = t.changed ? w.changed : w.stable
  const formula = r.comparison
    ? `<p class="calculation">1 + floor(${w.arc} / 30°) <a href="#method">${w.methodShort} ↘</a></p>`
    : ''
  return `<div class="proof-heading"><div>${icon(t.body)}<h3>${nameOf(w, t.body)}</h3></div>
    <span>${r.comparison ? label : w.geo}</span></div>
    <p class="exact">${exact(p.longitude)} <span>${signOf(w, p)}</span></p>
    ${r.comparison ? `<p class="story">${story(w, r, t, p)}</p>` + proofTable(w, t) + formula : `<p class="caption">${w.geoDetail}</p>`}
    <dl class="facts">
    ${group(w.within, exact(p.degreeInSign))}${group(w.eclipticLat, exact(p.latitude))}
    ${group(w.motion, w.motions[p.motion])}${group(w.speed, p.speedDegPerDay)}
    ${r.comparison ? group(w.original, exact(r.readerChart.positions[i].longitude)) : ''}</dl>
    ${pointers(w, r, t, i)}`
}
export function cusps(w, r) {
  if (!r.comparison) return ''
  const { wholeSignCusps: whole, equalCusps: equal } = r.comparison
  const table = (
    start,
  ) => `<table class="cusp-table" aria-label="${w.houseStarts} · ${start + 1}–${start + 6}">${heads([w.house, w.whole, w.equal])}
    <tbody>${whole
      .slice(start, start + 6)
      .map((c) => pair(c.house, exact(c.longitude), exact(equal[c.house - 1].longitude)))
      .join('')}</tbody></table>`
  return `<p class="caption">${w.angleCaption}</p><div class="cusp-pair">${table(0)}${table(6)}</div>`
}
// Trace paths resolve against this same object. No display values replace engine fields.
export const raw = (r, t) => JSON.stringify({ ...r, trace: t }, null, 2)
