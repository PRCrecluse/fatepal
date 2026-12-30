// SPDX-License-Identifier: MIT
// Pure functions shared by the pre-rendered example, the offline kit and the browser.
export const start = 'FPX-025-B'
export const examples = [start, 'FPX-022-B', 'FPX-026-B', 'FPX-049-B']
export const topics = ['rollover', 'solar', 'fold', 'hour', 'minutes', 'latitude', 'longitude']
export const address = 'https://prcrecluse.github.io/fatepal/'
export const project = 'https://github.com/PRCrecluse/fatepal'
export const tag = 'case-rows-v1.0.0'
export const stem = 'FatePal-Case-Rows-1.0.0'
export const release = project + '/releases/download/' + tag + '/' + stem + '.zip'
export const folder = project + '/tree/' + tag + '/huggingface/case-rows'
export const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;')
export const json = data => JSON.stringify(data).replaceAll('<', '\\u003c')
export const span = (first, last) => first === last ? String(first) : first + '–' + last
export const chosen = (data, hash) =>
  /^#FPX-\d{3}-[AB]$/.test(hash) && Object.hasOwn(data.records, hash.slice(1)) ? hash.slice(1) : start
export const url = (code) => address + (code === 'en' ? '' : code.toLowerCase() + '/') + 'case-rows/'

export function citation(data, key) {
  if (!Object.hasOwn(data.records, key)) throw Error('Unknown endpoint')
  const row = data.records[key]
  const sources = data.order.map((table, i) => {
    const tab = data.tables[table]
    const ds = data.datasets[tab.collection]
    const offset = row.offsets[i]
    const length = data.widths[i]
    return {
      table, dataset: ds.name, version: ds.version, config: tab.config, split: data.split,
      offset, length, last: offset + length - 1,
      representative: table === 'ziwei_borrowing' ? row.ziwei : table === 'house_placements' ? row.houses : null,
      tag: ds.tag, archive: ds.url, archive_sha256: ds.sha256, member: ds.folder + '/' + tab.file,
      sha256: tab.sha256,
    }
  })
  return {
    schema: data.schema, endpoint: key, synthetic: true, offset_base: 0,
    catalog_sha256: data.catalog_sha256, license: 'CC-BY-4.0',
    attribution: 'FatePal contributors, OpenFate Engineering, OpenFate, SylarLong and iztro contributors, 6tail and Donald Cross',
    guide: url('en') + '#' + key, code: folder,
    input: row.input, zone: row.zone, occurrence: row.occurrence,
    utc: row.utc, clock: row.clock, pillars: row.pillars, placement_date: row.placement_date,
    onset: row.onset, sources,
  }
}

export const commands = (key, table, offset) => {
  const command = 'python case_rows.py --archives archives --endpoint ' + key
  return table ? command + ' --table ' + table + ' --row ' + offset : command
}

export function destinations(key, words) {
  const pair = key.slice(0, -2)
  const side = key.slice(-1)
  return {
    report: address + '#case=' + pair + '&lang=' + words.lab + '&side=' + side,
    timing: address + (words.lab === 'en' ? '' : words.lab.toLowerCase() + '/') + 'timing-data/#' + key + '/cycle',
  }
}

export const sourceTitle = (key, source) =>
  source.table === 'rules' ? 'system + rule'
    : source.table === 'pairs' ? key.slice(0, -2)
    : ['inputs', 'evaluations'].includes(source.table) ? key.slice(0, -2) + ' · ' + key.slice(-1).toLowerCase()
    : source.representative || key

const identity = (item, w) => {
  const x = item.input
  if (item.changed === 'midnight') return x.midnight ? '00:00' : '23:00'
  if (item.changed === 'solar') return x.solar ? w.solar : w.civil
  if (item.changed === 'offset') return zone(x.offset)
  if (item.changed === 'time') return x.time
  return x[item.changed] + '°'
}
const two = n => String(n).padStart(2, '0')
const zone = n => 'UTC' + (n < 0 ? '−' : '+') + two(Math.floor(Math.abs(n))) + ':' + two(Math.abs(n * 60) % 60)
const aux = (v, other) => v.map(name => other.includes(name) ? esc(name) : '<mark>' + esc(name) + '</mark>').join(' · ') || '—'
const pairOf = (k) => k.slice(0, -1)
const dateTime = s => s.replace('T', ' ')
const smallCode = s => '<code>' + esc(s) + '</code>'
const tableOf = (labels, rows) =>
  '<table><thead><tr>' + labels.map(v => '<th scope="col">' + esc(v) + '</th>').join('') +
  '</tr></thead><tbody>' + rows.map(row => '<tr>' + row.map((v, i) =>
    i ? '<td>' + v + '</td>' : '<th scope="row">' + v + '</th>').join('') + '</tr>').join('') + '</tbody></table>'
const line = (k, v) => '<div><dt>' + esc(k) + '</dt><dd>' + esc(v) + '</dd></div>'
const details = (id, title, html) =>
  '<details id="' + id + '"><summary>' + title + '</summary><div class="inset">' + html + '</div></details>'
const link = (href, text) => '<a href="' + esc(href) + '">' + esc(text) + '</a>'

function chartGroup(w, item, data, i, name, caption, text, key) {
  const first = item.offsets[i]
  const list = data.order[i]
  const group = i === 8 ? data.palaces[item.ziwei] : data.placements[item.houses]
  return `<div class="branch ${i === 8 ? 'violet' : 'ochre'}">
    <div class="branchName"><strong>${esc(name)}</strong><code>${list}</code></div>
    <div class="ribbon"><span>${esc(w.representative)} <b>${group.id}</b></span>
    <a href="#table-${list}" data-jump="${list}"><span>${esc(w.offset)}</span> <b>${span(first, first + data.widths[i] - 1)}</b> ↘</a></div>
    <p>${caption}</p><p>${text}</p>
    ${details('alias-' + list, esc(w.shared) + ' · ' + group.aliases.length, '<div class="aliases">' +
      group.aliases.map(v => v === key ? '<b aria-current="true">' + v + '</b>' : '<a href="#' + v + '" data-key="' + v + '">' + v + '</a>').join('') + '</div>')}
  </div>`
}

export function summary(data, w, key) {
  const item = data.records[key]
  const a = data.records[pairOf(key) + 'A']
  const b = data.records[pairOf(key) + 'B']
  const z = data.palaces[item.ziwei]
  const h = data.placements[item.houses]
  const life = z.palaces[z.life]
  const source = z.palaces[life[2]]
  const sun = h.houses[0]
  const label = (entry, i) => esc(w.names[entry[0]] + ' ' + entry[1]) + ' · ' + (item.offsets[8] + i)
  const major = life[3].map(n => w.starsByName[n] || n).join(' · ') || '—'
  const alt = destinations(key, w)
  const time = item.input
  const lang = w.code === w.lab ? '' : ' (' + w.lab + ')'
  const on = item.onset
  return `<div class="input">
    <div class="changed">${esc(w.change)} · ${esc(w.topics[topics.indexOf(item.topic)])}</div>
    <div class="from"><span ${key.endsWith('A') ? 'class="on"' : ''}>A · ${esc(identity(a, w))}</span>
      <span aria-hidden="true">→</span><span ${key.endsWith('B') ? 'class="on"' : ''}>B · ${esc(identity(b, w))}</span></div>
    <h2>${key}</h2>
    <div class="pillar" aria-label="${esc(w.pillars)}">${esc(item.pillars)}</div>
    <dl>${line(w.birth + ' · ' + zone(time.offset), time.date + ' ' + time.time)}
    ${line(item.zone ? 'UTC · ' + item.zone : 'UTC', dateTime(item.utc))}
    ${line(w.clock, dateTime(item.clock))}
    ${line(w.zclock, dateTime(item.ziwei_clock))}
    ${line(w.date, item.placement_date)}</dl>
    <div class="outLinks">${link(alt.report, w.report + lang + ' ↗')}${link(alt.timing, w.timing + lang + ' ↗')}</div>
    ${details('input-fields', esc(w.inputLabel), '<pre>' + esc(JSON.stringify({ ...item.input, zone: item.zone, fold_occurrence: item.occurrence }, null, 2)) + '</pre>')}
  </div>
  <div class="rails">
  ${chartGroup(w, item, data, 8, w.ziwei, label(life, z.life) + (life[2] === z.life ? '' : '　' + esc(w.source) + ' · ' + label(source, life[2])),
    esc(w.stars) + ' · <b>' + esc(major) + '</b>', key)}
  ${chartGroup(w, item, data, 9, w.west,
    esc(w.sun) + ' · ' + (Math.round(sun[2] * 1e6) / 1e6) + '° · ' + item.offsets[9],
    esc(w.whole) + ' <b>' + sun[0] + '</b>　' + esc(w.equal) + ' <b>' + sun[1] + '</b>', key)}
  </div>
  <div class="start${on.first ? '' : ' alert'}">
    <span>${esc(w.onset)}</span> <b>${esc(on.first || w.missing)}</b>
    <code>${on.first ? 'birth_seconds · ' + item.offsets[5] : esc(on.reason)}</code>${on.first ? '' : '<span>' + esc(item.pillars) + ' ≠ ' + esc(item.instant_pillars) + '</span>'}
  </div>`
}

export function compare(data, w, key) {
  const a = data.records[pairOf(key) + 'A']
  const b = data.records[pairOf(key) + 'B']
  const left = data.palaces[a.ziwei]
  const right = data.palaces[b.ziwei]
  const housesA = data.placements[a.houses]
  const housesB = data.placements[b.houses]
  const lineNum = n => '<b class="offset">' + n + '</b> '
  const title = (label, n, total) => '<span>' + esc(label) + '</span><code>' + n + ' / ' + total + '</code>'
  const changed = data.rules.flatMap(([system, rule, name], i) => {
    if (a.states[i] === b.states[i]) return []
    const found = row => lineNum(row.offsets[3] + i) + smallCode(data.states[row.states[i]])
    return [[lineNum(i) + esc(name) + '<br>' + smallCode(system + ' · ' + rule), found(a), found(b)]]
  })
  const zRows = []
  let zDiff = 0
  for (const [i, entry] of left.palaces.entries()) {
    // Never compare by array index when the same palace has moved to another branch.
    const j = right.palaces.findIndex(p => p[0] === entry[0])
    const other = right.palaces[j]
    const same = entry[1] === other[1] && JSON.stringify(entry.slice(3)) === JSON.stringify(other.slice(3))
      && left.palaces[entry[2]][1] === right.palaces[other[2]][1]
    if (!same) zDiff++
    const row = (base, k, p, peer) =>
      lineNum(base + k) + esc(p[1]) + ' ← ' + (base + p[2]) +
      '<br>' + (p[3].map(s => esc(w.starsByName[s] || s)).join(' · ') || '—') +
      '<br><small>' + esc(w.aux) + ' · ' + aux(p[4], peer[4]) + '</small>'
    zRows.push([esc(w.names[entry[0]]) + (same ? '' : ' <mark>≠</mark>'),
      row(a.offsets[8], i, entry, other), row(b.offsets[8], j, other, entry)])
  }
  const hRows = []
  let hDiff = 0
  data.bodies.forEach((body, i) => {
    const h1 = housesA.houses[i], h2 = housesB.houses[i]
    const same = h1[0] === h2[0] && h1[1] === h2[1]
    if (!same) hDiff++
    const value = (first, h) => lineNum(first + i) + h[0] + ' / ' + h[1] +
      '<br><small>' + h[2].toFixed(6) + '°</small>'
    hRows.push([esc(w.bodyNames[i]) + (same ? '' : ' <mark>≠</mark>'), value(a.offsets[9], h1), value(b.offsets[9], h2)])
  })
  const timeFields = [
    [w.birth, r => r.input.date + ' ' + r.input.time + ' ' + zone(r.input.offset)],
    ['UTC', r => dateTime(r.utc)], [w.clock, r => dateTime(r.clock)], [w.pillars, r => r.pillars],
    [w.zclock, r => dateTime(r.ziwei_clock)], [w.date, r => r.placement_date],
    [w.onset, r => r.onset.first || w.missing],
  ]
  const timeRows = timeFields.map(([label, read]) => {
    const x = read(a), y = read(b)
    return [esc(label) + (x === y ? '' : ' <mark>≠</mark>'), esc(x), esc(y)]
  })
  const clocks = details('compare-time', esc(w.clocks),
    tableOf(['endpoints', 'A · ' + a.offsets[4], 'B · ' + b.offsets[4]], timeRows))
  return clocks + details('compare-rules', title(w.diff, changed.length, 147), '<p>' + esc(w.ruleTip) + '</p>' +
    (changed.length ? tableOf(['rules', 'A · evaluations', 'B · evaluations'], changed) : '<p>A = B</p>')) +
    details('compare-z', title(w.ziwei + ' · ≠', zDiff, 12),
      '<p>' + esc(w.offset + ' · ' + w.ziwei + ' ← ' + w.source + ' · ' + w.stars + ' · ' + w.aux) + '</p>' +
      tableOf([w.ziwei, 'A · ' + left.id, 'B · ' + right.id], zRows)) +
    details('compare-h', title(w.west + ' · ≠', hDiff, 10),
      '<p>' + esc(w.offset + ' · ' + w.whole + ' / ' + w.equal) + '</p>' +
      tableOf([w.planet, 'A · ' + housesA.id, 'B · ' + housesB.id], hRows))
}

export function sources(data, w, key) {
  const cite = citation(data, key)
  return cite.sources.map((v, i) => {
    const tab = data.tables[v.table]
    const title = `<span class="seq">${two(i + 1)}</span>
      <span><b>${v.table}</b><small>${esc(w.units[v.table])}</small></span>
      <code>${esc(sourceTitle(key, v))}</code>
      <strong>${span(v.offset, v.last)}</strong><span>${span(v.offset + 1, v.last + 1)}</span>`
    const top = '<div class="dataset">' + link(v.archive, v.dataset + ' ' + v.version + ' · ZIP ↓') +
      link(w.directory + '#' + v.table, w.guide + ' ↗') + '</div>'
    const sample = commands(key, v.table, v.offset)
    return details('table-' + v.table, title, top + '<dl>' +
      line(w.labels.config + ' / ' + w.labels.split, v.config + ' / ' + v.split) +
      line(w.labels.key, tab.key.join(' + ')) + line(w.nav, sourceTitle(key, v) + ' · ' + span(v.offset, v.last)) + line(w.labels.file, v.member) +
      line('Parquet · SHA-256', v.sha256) + line('ZIP · SHA-256', v.archive_sha256) +
      '</dl><pre tabindex="0">' + esc(sample) + '</pre>')
  }).join('')
}
