import { esc, icon, nameOf } from './graphics.mjs'
import { signOf } from './report.mjs'
import { names, registry } from './copy.mjs'

const project = 'https://github.com/PRCrecluse/fatepal'
export const source = project + '/tree/main/experiments/house-comparison'
const engine =
  'https://github.com/openfate-ai/astrology-engine/tree/665ff8193a59697414b33fb12a11a54989b194b6'
const folder = project + '/blob/main/experiments/house-comparison/'
const cc = 'https://creativecommons.org/licenses/by/4.0/'
const commands = [
  'node experiments/house-comparison/run.mjs --trace Venus < experiments/house-comparison/example.json',
  'node experiments/house-comparison/run.mjs < experiments/house-comparison/instant.json',
  'node experiments/house-comparison/verify.mjs',
]
function notes(w, root) {
  const local = root + w.companion
  const text = registry[w.i].text
  return {
    ...text,
    formula: [
      'wrap(x) = ((x % 360) + 360) % 360',
      w.whole + ' · B = 30 × floor(A / 30)',
      w.equal + ' · B = A',
      'cusp(h) = wrap(B + 30 × (h − 1))',
      'house(L) = 1 + floor(wrap(L − cusp(1)) / 30)',
    ],
    links: [
      [w.source, source],
      ['JSON', folder + 'observations.json'],
      ['CSV', folder + 'placements.csv'],
      ['Chart Pairs 1.0.0', root + 'data/'],
      [text.positionChecks, local + 'verification/'],
      [w.zoneTool, local + 'birth-time/'],
      ['OpenFate 0.3.0', engine],
      ['Astronomy Engine 2.1.19', 'https://github.com/cosinekitty/astronomy'],
      ['NOTICE', project + '/blob/main/NOTICE.md'],
      ['MIT', project + '/blob/main/LICENSE'],
      ['CC BY 4.0', cc],
    ],
  }
}

function study(n, obs) {
  return [
    n.counters,
    ...[obs.endpoints, obs.distinct].map((obj, i) => [
      n.groups[i],
      obj.charts,
      obj.bodyPlacements,
      obj.changed,
      obj.unchanged,
    ]),
  ]
}
const linkHTML = ([name, url]) => `<a href="${esc(url)}">${esc(name)}</a>`
const linkMD = ([name, url]) => `[${name}](${url})`
const block = (lines) => `<pre>${esc(lines.join('\n'))}</pre>`
const markdownBlock = (lines) => ['\x60\x60\x60', ...lines, '\x60\x60\x60'].join('\n')
const markdownTable = ([head, ...rows]) =>
  [head, head.map(() => '---'), ...rows].map((row) => '| ' + row.join(' | ') + ' |').join('\n')
const heading = (id, name) => `<h2 id="${id}"><a href="#${id}">${name}</a></h2>`

// The fixed diagram remains an accurate citation even after a local calculation.
function strip(w, r) {
  const x = (degrees) => (degrees + 15) * 10
  const v = x(r.chart.positions[3].longitude)
  const tracks = [r.comparison.wholeSignCusps, r.comparison.equalCusps]
    .map((list, i) => {
      const a = x(list[2].longitude)
      const y = 54 + i * 74
      return `<g class="row-${i}">
       <text x="0" y="${y - 9}" class="strip-name">${i ? w.equal : w.whole}</text>
       <rect x=".5" y="${y}" width="349" height="32" rx="6" class="strip-bg"/>
       <rect x="${i ? 0 : a}" y="${y}" width="${i ? a : 350 - a}" height="32" rx="5" class="strip-on"/>
       <path d="M${a} ${y - 4}v40" class="strip-line"/>
       <text x="60" y="${y + 21}" class="${i ? 'on' : ''}">2</text>
       <text x="290" y="${y + 21}" class="${i ? '' : 'on'}">3</text>
       <text text-anchor="${i ? 'start' : 'end'}" x="${a}" y="${y - 9}" class="degree-label">${i ? '7.7347°' : '0°'}</text>
     </g>`
    })
    .join('')
  return `<svg viewBox="-6 -5 362 177" class="strip" aria-hidden="true">${tracks}
    <path d="M${v} 20V164" class="strip-pointer"/>
    <circle cx="${v}" cy="70" r="3.8"/><circle cx="${v}" cy="144" r="3.8"/>
    <text text-anchor="middle" x="${v}" y="13">${w.bodyNames[3]} · 4.4274°</text></svg>`
}
function localCards(w, regional, md = false) {
  if (!regional) return md ? [] : ''
  const { title, paragraphs, cases, guide } = regional
  const references = guide ? [guide, ['JSON', guide[1] + 'example.json']] : []
  const cards = cases.map(({ label, wall, id, focus, input, t, count }) => {
    const name = nameOf(w, focus)
    const facts = [
      [w.asc, t.ascendant + '°'],
      [name + ' · ' + w.degree, t.longitude + '°'],
      [w.whole + ' → ' + w.equal, t.wholeSign.house + ' → ' + t.equal.house],
      [w.changed, count + ' / 10'],
    ]
    const instant = wall + ' = ' + input.datetime
    const command = `printf '%s\\n' '${JSON.stringify(input)}' | node experiments/house-comparison/run.mjs --trace ${focus}`
    if (md)
      return [
        '### ' + label,
        instant,
        ...facts.map(([k, v]) => '- ' + k + ' · ' + v),
        markdownBlock([command]),
      ].join('\n\n')
    return `<div class="city">
     <h3>${esc(label)}</h3><p><code>${esc(instant)}</code></p>
      <dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      <button type="button" data-load="${id}" class="secondary js">${esc(label)} · ${name} ${icon('up')}</button>
      <details><summary>Node.js · ${name} ${icon('more')}</summary>${block([command])}</details></div>`
  })
  if (md)
    return [
      '## ' + title,
      ...paragraphs,
      ...(guide ? [references.map(linkMD).join(' · ')] : []),
      ...cards,
    ]
  return `<section class="regional">${heading('regional', esc(title))}${paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}${guide ? `<p class="actions">${references.map(linkHTML).join(' ')}</p>` : ''}<div class="local-groups">${cards.join('')}</div></section>`
}
export function article({ w, root, obs, r, ids, licenses, url, regional }) {
  const n = notes(w, root)
  const button = (key) =>
    `<button class="secondary js" type="button" data-load="${key}">${w[key] || key} ${icon('up')}</button>`
  const [head, ...rows] = study(n, obs)
  return `<article id="notes" class="article">
    <div class="example"><div><p class="eyebrow">${w.sample} · ${w.taipei}</p>${heading('taipei', n.taipei)}
    <p>${n.taipei1}</p><p>${n.taipei2}</p><div class="actions js">${button('taipei')}${linkHTML(['JSON', folder + 'observations.json'])}</div></div>
    <div class="example-figure">${strip(w, r)}</div></div>
    ${localCards(w, regional)}
    <div class="columns"><section>${heading('method', w.method)}<p>${n.method1}</p><p>${n.method2}</p>${block(n.formula)}<p>${w.angleCaption}</p></section>
    <section>${heading('instant', n.without)}<p>${n.without1}</p><p>${n.without2}</p>
      <h3 id="date-line">${w.dateline}</h3><p>${n.dateline}</p><div class="actions js">${button('alone')}${button('dateline')}</div></section></div>
    <section class="precision">${heading('limits', n.limits)}<p>${n.precision}</p><p>${n.precision2}</p><div class="actions js">${button('edgeA')}${button('edgeB')}</div></section>
    <section class="study">${heading('study', n.study)}
    <div class="columns"><div><p>${n.totals}</p><p>${n.extremes}</p><div class="actions js">${button('FPX-007-A')}${button('FPX-001-A')}</div>
    <form id="cases" class="js cases" autocomplete="off"><label for="sample">${w.studyId}</label><div class="line">
    <select id="sample">${ids.map((k) => `<option>${k}</option>`).join('')}</select>
    <button class="primary" type="submit">${w.load} ${icon('up')}</button></div></form></div>
    <div><table class="count" aria-label="${n.study}"><thead><tr>${head.map((x) => `<th scope="col">${x}</th>`).join('')}</tr></thead>
    <tbody>${rows
      .map(
        (row) =>
          `<tr><th scope="row">${row[0]}</th>${row
            .slice(1)
            .map((x) => `<td>${x}</td>`)
            .join('')}</tr>`,
      )
      .join('')}</tbody></table><p>${n.check}</p>
    <p class="actions">${n.links.slice(1, 5).map(linkHTML).join(' ')}</p></div></div></section>
    <section class="about">${heading('sources', n.about)}
    <p>${n.profile}</p><p>${n.download}</p><p>${n.run}</p>${block(commands)}<p>${n.credit}</p>
    <div class="actions">${[['Markdown', url + 'index.md'], ...n.links].map(linkHTML).join(' ')}</div>
    <details class="legal"><summary>${n.license} ${icon('more')}</summary><pre lang="en">${esc(licenses)}</pre></details></section>
  </article>`
}
export function markdown({ w, root, url, urls, r, t, obs, regional }) {
  const n = notes(w, root)
  const table = [
    [w.body, w.degree, w.sign, w.whole, w.equal],
    ...r.comparison.positions.map((p, i) => [
      nameOf(w, p.body),
      p.longitude + '°',
      signOf(w, r.chart.positions[i]),
      p.wholeSignHouse,
      p.equalHouse,
    ]),
  ]
  const cuspTable = [
    [w.house, w.whole, w.equal],
    ...r.comparison.wholeSignCusps.map((c, i) => [
      c.house,
      c.longitude + '°',
      r.comparison.equalCusps[i].longitude + '°',
    ]),
  ]
  return [
    '# ' + w.h1,
    w.description,
    linkMD([w.title, url]) +
      ' · ' +
      names.map((name, i) => linkMD([name, urls[i] + 'index.md'])).join(' · '),
    w.utcNote + ' ' + w.private,
    '## ' + w.taipei + ' · ' + n.taipei,
    n.taipei1,
    n.taipei2,
    markdownTable(table),
    w.asc + ' ' + r.chart.angles.ascendant + '° · ' + w.mc + ' ' + r.chart.angles.midheaven + '°',
    '### ' + w.houseStarts,
    w.angleCaption,
    markdownTable(cuspTable),
    '### ' + w.bodyNames[3] + ' · ' + w.where,
    w.rawPaths,
    markdownBlock(JSON.stringify(t, null, 2).split('\n')),
    ...localCards(w, regional, true),
    '## ' + w.method,
    n.method1,
    n.method2,
    markdownBlock(n.formula),
    '## ' + n.without,
    n.without1,
    n.without2,
    '### ' + w.dateline,
    n.dateline,
    '## ' + n.limits,
    n.precision,
    n.precision2,
    '## ' + n.study,
    n.totals,
    markdownTable(study(n, obs)),
    n.extremes,
    n.check,
    '## ' + n.about,
    n.profile,
    n.download,
    n.run,
    markdownBlock(commands),
    n.credit,
    n.links.map(linkMD).join(' · '),
    '',
  ].join('\n\n')
}
