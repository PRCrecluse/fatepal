// Shared by the first, static worked example and the user's local results.
export const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;')
const pad = n => String(n).padStart(2, '0')
const date = local => local.slice(0, 10)
const time = local => local.slice(11, 16)
const minute = local => Date.parse(local + ':00Z') / 60000
const label = ms => new Date(ms * 60000).toISOString().slice(0, 16)
const stamp = local => esc(local.replace('T', ' '))
const digits = (number,t) => String(number).replace(/\B(?=(\d{3})+(?!\d))/g, t.format?.group ?? ',')
export function offset(seconds) {
  const n = Math.abs(seconds)
  return (seconds < 0 ? '−' : '+') + pad(Math.floor(n / 3600)) + ':' +
    pad(Math.floor(n / 60) % 60) + (n % 60 ? ':' + pad(n % 60) : '')
}
const badge = (text, color = '') => '<span class="badge ' + color + '">' + esc(text) + '</span>'
const fact = (key, text, prop = '') => '<div><dt>' + esc(key) + '</dt><dd' +
  (prop ? ' data-field="' + prop + '"' : '') + '>' + esc(text) + '</dd></div>'
const localRange = (a, b) => date(a) === date(b)
  ? esc(date(a)) + ' · <b>' + esc(time(a)) + '–' + esc(time(b)) + '</b>'
  : '<b>' + stamp(a) + ' – ' + stamp(b) + '</b>'
function evidence(t, point) {
  return '<dl class="facts">' + (point.local ? fact(t.local, point.local.replace('T',' '), 'local') : '') +
    fact('UTC', point.utc.replace('T', ' '), 'utc') +
    (point.reason ? '' : fact(t.chart, point.baziClock.replace('T', ' '), 'baziClock') +
      fact(t.four, point.pillars, 'pillars')) + '</dl>' +
    (point.reason ? '<p class="micro">' + esc(t[point.reason]) + '</p>' : '')
}

// One cell represents the instant at second zero. Both endpoints belong to the segment.
// Placement is in civil minutes, so repeated labels on different UTC tracks align vertically.
function diagram(t, { query, matches }) {
  const from = minute(query.from), to = minute(query.to)
  const first = Math.min(...matches.map(m => minute(m.first.local)))
  const last = Math.max(...matches.map(m => minute(m.last.local)))
  const zoom = to - from > Math.max(240, last - first + 60)
  const start = zoom ? Math.max(from, first - 30) : from
  const end = zoom ? Math.min(to, last + 30) : to
  const total = end - start + 1
  const axisLabel = n => date(label(start)) === date(label(end)) ? time(label(n)) : label(n).slice(5).replace('T', ' ')
  const step = [1, 5, 10, 15, 30, 60, 120, 240, 720, 1440, 10080, 43200].find(s => total/s <= 24)
  const ticks = []
  for (let value = Math.ceil(start / step) * step; value <= end; value += step)
    ticks.push('<line x1="' + (value - start + 0.5) + '" x2="' + (value - start + 0.5) + '" y1="4" y2="14"/>')
  const probe = query.probe && minute(query.probe)
  const marked = probe !== undefined && probe >= start && probe <= end
  const pin = marked ? '<line class="pin" x1="'+ (probe - start + 0.5) +'" x2="'+ (probe - start + 0.5) +'" y1="0" y2="18"/>' : ''
  const bars = matches.map((item, i) => {
    const x = minute(item.first.local) - start
    const occurrence = item.candidates > 1 ? ' · ' + t.occurrence + ' ' + item.occurrence + '/' + item.candidates : ''
    const shift = 'UTC' + offset(Math.round(item.offset * 3600))
    return '<div class="band" data-interval="' + i + '"><div class="band-line"><span>' +
      localRange(item.first.local, item.last.local) + '</span><span class="quantity">' +
      digits(item.minutes,t) + ' ' + t.minutes + '</span></div>' +
      '<svg aria-hidden="true" viewBox="0 0 ' + total + ' 18" preserveAspectRatio="none">' +
      '<rect y="4" height="10" width="' + total + '" class="rail"/>' +
      '<rect y="4" height="10" x="' + x + '" width="' + item.minutes + '" class="fill"/>' +
      ticks.join('') + pin + '</svg>' +
      '<div class="axis"><span>'+ axisLabel(start) +'</span><span class="shift">' + shift + occurrence +
      '</span><span>'+ axisLabel(end) +'</span></div></div>'
  }).join('')
  const checks = matches.map((m, i) =>
    '<details class="endpoints"><summary>' + t.endpoints +
    (matches.length > 1 ? ' · ' + (i + 1) + ' · UTC' + offset(Math.round(m.offset * 3600)) : '') +
    '</summary><div class="proofs">' +
    [m.first, m.last].map((p,k) => '<div><h4>' + (k ? t.last : t.first) + '</h4>' +
      evidence(t,p) + '</div>').join('') + '</div></details>').join('')
  return '<section class="plot"><div class="row"><h3>' + t.periods + '</h3><span class="micro">' +
    (start === from && end === to ? t.plotNote : t.zoom) + '</span></div>' + bars +
    (marked ? '<p class="pin-key">' + t.probePin + ' · ' + stamp(query.probe) + '</p>' : '') +
    checks + '</section>'
}
function probeCard(t, probe) {
  const cells = probe.candidates.map(p => {
    const flag = p.match === null ? badge(t.untested, 'amber') : p.match ? badge(t.fits) : badge(t.miss, 'muted')
    const nth = probe.candidates.length > 1 ? t.occurrence + ' ' + p.occurrence + ' · ' : ''
    return '<div class="probe-readout" data-occurrence="' + p.occurrence + '">' +
      '<div class="row"><h4>' + nth + 'UTC' + offset(p.offsetSeconds) + '</h4>' + flag + '</div>' + evidence(t,p) + '</div>'
  })
  return '<section class="probe"><div class="row"><h3>' + t.probeTitle + '</h3><b>' +
    stamp(probe.local) + '</b></div>' + (cells.length ? cells.join('') : '<p>' + t.gapNote + '</p>') + '</section>'
}
function anomalies(t, rows) {
  return '<section class="changes"><h3>'+t.changes+'</h3>' + rows.map(r => {
    const name = r.status === 'fold' ? t.repeat : r.status === 'gap' ? t.skipped : t.irregular
    return '<div class="change"><h4>' + name + ' · ' + digits(r.minutes,t) + ' ' + t.minutes +
      '</h4><p>' + localRange(r.from, r.to) + '</p>' +
      r.offsets.map(o => '<p class="micro">UTC' + offset(o.seconds) +
        (o.reason ? ' · ' + esc(t[o.reason]) : '') + '</p>').join('') + '</div>'
  }).join('') + '</section>'
}
export function reportHtml(r, t, sample = false) {
  const q = r.query, c = r.coverage
  const flag = r.status === 'matched' ? '' : r.status === 'incomplete' ? 'amber' : 'muted'
  const help = { 'no-instants': t.skipText, incomplete: t.partialText, none: t.noneText }[r.status]
  const stats = ['matchingMinutes','matchingInstants'].map(k =>
    '<div><dt>' + t[k] + '</dt><dd data-count="' + k + '">' + digits(c[k],t) + '</dd></div>').join('')
  const counters = ['wallMinutes','gapMinutes','foldMinutes','instants','checked','unsupported'].map(k =>
    '<div><dt>' + t[k] + '</dt><dd data-count="' + k + '">' + digits(c[k],t) + '</dd></div>').join('')
  const zone = q.timeZone || 'UTC' + offset(Math.round(q.offset * 3600))
  const longitude = q.longitude === 0 ? '0°' :
    (q.longitude < 0 ? t.west : t.east).replace('{degrees}', String(Math.abs(q.longitude)).replace('.', t.format?.decimal ?? '.'))
  return '<article data-result="' + r.status + '"><div class="row title"><h2>' +
    (sample ? t.sample : t.live) + '</h2>' + badge(t[r.status], flag) + '</div>' +
    '<p class="context">' + esc(q.pillars) + ' <span>·</span> ' + esc(zone) + ' <span>·</span> ' +
    esc(longitude) + ' <span>·</span> ' + (q.solar ? t.solar : t.standard) + ' <span>·</span> ' + t.boundary + ' ' + (q.midnight ? '00:00' : '23:00') + '</p>' +
    '<p class="micro span">' + t.range + ' · ' + localRange(q.from,q.to) + '</p>' +
    (help ? '<p class="notice">'+help+'</p>' : '') +
    '<dl class="stats">' + stats + '</dl>' +
    (r.matches.length ? diagram(t, r) : '') +
    (r.probe ? probeCard(t,r.probe) : '') +
    (r.anomalies.length ? anomalies(t,r.anomalies) : '') +
    '<details class="totals"><summary>' + t.tally + '</summary><p>' +
    stamp(q.from) + ' – ' + stamp(q.to) + '</p><dl>' + counters + '</dl><p>' +
    t.tallyTip + '</p>' + (q.timeZone ? '<p>' + (r.tzdb ? 'tzdb ' + esc(r.tzdb) : t.current) + '</p>' : '') +
    '</details><p class="micro purpose">' + t.purpose + '</p>' +
    '<button class="revise" type="button">↑ ' + t.revise + '</button></article>'
}
