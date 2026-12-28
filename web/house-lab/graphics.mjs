import { bodies } from './bodies.mjs'

// SVG geometry is for display only. Placements come from the engine.
const strokes = {
  Sun: 'M20 12a8 8 0 1 1-16 0a8 8 0 1 1 16 0M13 12a1 1 0 1 1-2 0a1 1 0 1 1 2 0',
  Moon: 'M17.7 4A9 9 0 1 0 19 19.3 8.8 8.8 0 0 1 17.7 4Z',
  Mercury: 'M17 11.5a5 5 0 1 1-10 0a5 5 0 1 1 10 0M7 2a5 4.5 0 0 0 10 0M12 16.5V22M8.5 19H15.5',
  Venus: 'M18 8.5a6 6 0 1 1-12 0a6 6 0 1 1 12 0M12 14.5V22M8 18.5H16',
  Mars: 'M15 14.5a6 6 0 1 1-12 0a6 6 0 1 1 12 0M13.5 10L21 2.5M14 2.5H21V9.5',
  Jupiter: 'M5 8C2 2 13 1 11 8Q10 12 4 16H21M16.5 3V22',
  Saturn: 'M4 6H13M8 2V16C10 8 21 8 16 16Q13 22 18 21',
  Uranus: 'M5 4V15M19 4V15M3 4H7M17 4H21M5 10H19M12 3V16M15 19a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
  Neptune: 'M3.5 5C4 17 20 17 20.5 5M1.5 7L3.5 4 6.5 6M17.5 6L20.5 4 22.5 7M12 2V22M8 18H16',
  Pluto: 'M15.5 5.5a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0M5 7a7 7 0 0 0 14 0M12 14V22M8 18H16',
  lock: 'M7 10V7a5 5 0 0 1 10 0V10M5 10H19V21H5ZM12 14V17',
  next: 'M9 5L16 12 9 19',
  previous: 'M15 5L8 12 15 19',
  arrow: 'M3 12H21M14 5L21 12 14 19',
  more: 'M4 8L12 16 20 8',
  star: 'M12 1Q13 11 23 12Q13 13 12 23Q11 13 1 12Q11 11 12 1ZM4 4L8 8M16 16L20 20M4 20L8 16M16 8L20 4',
  up: 'M5 19L19 5M7 5H19V17',
  reset: 'M3 10A9 9 0 1 1 5 18M3 4V10H9',
}
export function icon(name) {
  return `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="${strokes[name]}"/></svg>`
}
export const esc = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
export const nameOf = (w, b) => w.bodyNames[bodies.indexOf(b)]
export const deg = (x, n = 4) => String(Math.trunc(x * 10 ** n) / 10 ** n) + '°'
const round = (v) => Math.round(v * 100) / 100
const points = (angle, r) => {
  const a = (angle * Math.PI) / 180
  return [round(-r * Math.cos(a)), round(r * Math.sin(a))]
}
const radial = (angle, r0, r1) => `M${points(angle, r0)}L${points(angle, r1)}`
const repeat = (n, fn) => Array.from({ length: n }, (_, j) => fn(j)).join('')
function sector(a, outer, inner) {
  return `M${points(a, outer)}A${outer} ${outer} 0 0 0 ${points(a + 30, outer)}L${points(a + 30, inner)}A${inner} ${inner} 0 0 1 ${points(a, inner)}Z`
}
function label(a, r, text, cls) {
  const [x, y] = points(a, r)
  const fit =
    cls === 'sign' && String(text).length === 3
      ? ' textLength="25.5" lengthAdjust="spacingAndGlyphs"'
      : ''
  return `<text x="${x}" y="${y}" class="${cls}" dy=".35em"${fit}>${text}</text>`
}
function track(list, selected, origin, outer, inner, cls) {
  return `<g class="${cls}">${list.map((c) => `<path d="${sector(c.longitude - origin, outer, inner)}" class="${selected === c.house ? 'hot' : ''}"/>`).join('')}</g>`
}
function digits(list, selected, origin, r) {
  return list
    .map((c) =>
      label(c.longitude - origin + 15, r, c.house, c.house === selected ? 'hot-number' : 'number'),
    )
    .join('')
}
function dots(report, origin, body, r) {
  // Stagger nearby bodies radially. A dot always stays on its own longitude.
  const lanes = []
  const longitude = report.chart.positions.map((p) => p.longitude)
  return report.chart.positions
    .map((p, i) => {
      if (p.body === body) return ''
      const occupied = new Set()
      for (let j = 0; j < i; j++) {
        const d = Math.abs(longitude[j] - longitude[i])
        if (Math.min(d, 360 - d) < 4.5) occupied.add(lanes[j])
      }
      let lane = 0
      while (occupied.has(lane)) lane++
      lanes[i] = lane
      const [x, y] = points(
        p.longitude - origin,
        lane === 0 ? r : lane === 1 ? r + 7 : 108 - (lane - 2) * 7,
      )
      return `<circle cx="${x}" cy="${y}" r="3.2" class="dot"/>`
    })
    .join('')
}
export function wheel(w, report, t) {
  const has = !!report.comparison
  const { wholeSignCusps: whole, equalCusps: equal } = report.comparison || {}
  const origin = t.ascendant ?? 0
  const a = t.longitude - origin
  const [x, y] = points(a, 195)
  const title = `${has ? w.wheel : w.sky} · ${nameOf(w, t.body)} ${deg(t.longitude, 6)}${has ? ' · ' + w.whole + ' ' + t.wholeSign.house + ' → ' + w.equal + ' ' + t.equal.house : ''}`
  const mark = `<circle cx="${x}" cy="${y}" r="9" class="halo"/><circle cx="${x}" cy="${y}" r="5.2" class="marker"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-233 -233 466 466" class="sky-map" role="img" aria-label="${title}">
    <g class="guide"><circle r="225"/><circle r="195"/><circle r="95"/>
    ${has ? '' : `<circle r="159"/><path d="${repeat(12, (i) => radial(30 * i, 95, 195))}"/>`}
    <path d="${repeat(12, (i) => radial(30 * i - origin, 195, 225))}"/></g>
    <path class="ticks" d="${repeat(180, (i) => radial(i * 2 - origin, 194, i % 15 === 0 ? 181 : i % 5 === 0 ? 184 : 189))}"/>
    ${has ? track(whole, t.wholeSign.house, origin, 177, 146, 'outer') + track(equal, t.equal.house, origin, 144, 113, 'inner') : ''}
    <path class="needle" d="${radial(a, 90, 195)}"/>
    <g text-anchor="middle">${repeat(12, (i) => label(30 * i + 15 - origin, 210, w.signShort[i], 'sign'))}
    ${has ? digits(whole, t.wholeSign.house, origin, 161) + digits(equal, t.equal.house, origin, 128) : repeat(12, (i) => label(30 * i + 15, 144, 30 * i + 15 + '°', 'number'))}</g>
    ${dots(report, origin, t.body, 181)}${mark}
    ${has ? '<path d="M-232 0L-220 -5V5Z" class="pole"/>' : ''}
    <circle r="90" class="hub"/>
   </svg>
   <div class="hub-label" aria-hidden="true">
     ${icon(t.body)}<span>${nameOf(w, t.body)}</span>
     ${has ? `<strong>${t.wholeSign.house} ${icon('arrow')} ${t.equal.house}</strong>` : ''}
     <small>${deg(t.longitude, 4)}</small>
   </div>`
}
