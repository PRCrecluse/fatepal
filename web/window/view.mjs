import {
  esc,
  at,
  utc,
  fmtTime,
  display,
  bands,
  extraKeys,
  context,
  relation,
  edition,
  cite,
  title,
} from './format.mjs'

export function option(value, label) {
  return `<option value="${esc(value)}">${esc(label)}</option>`
}
const field = (id, text, element, cls = '') =>
  `<label class="field ${cls}" for="${id}"><span>${text}</span>${element}</label>`
const input = (id, text, type, params = '', cls = '') =>
  field(id, text, `<input id="${id}" type="${type}" required ${params}>`, cls)
const select = (id, text, items, cls = '') =>
  field(id, text, `<select id="${id}">${items.map((x) => option(...x)).join('')}</select>`, cls)
export const table = (headers, body, cls = '') =>
  `<div class="scroll ${cls}" tabindex="0"><table><thead><tr>${headers.map((x) => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${body
    .map(
      (row) =>
        `<tr><th scope="row">${row[0]}</th>${row
          .slice(1)
          .map((x) => `<td>${x}</td>`)
          .join('')}</tr>`,
    )
    .join('')}</tbody></table></div>`
export function form(z, examples) {
  const demo = examples.map(({ id }, i) => [id, id.slice(4) + ' · ' + z.names[i]])
  return `<form id="record" autocomplete="off">
 <div class="row top"><h2>${z.settings}</h2><span class="tag">01</span></div>
 ${select('example', z.cases, [['', z.custom], ...demo])}
 <div class="form-grid">
 ${input('date', z.date, 'date', 'min="1901-01-01" max="2098-12-31"', 'full')}
 ${input('from', z.from, 'time', 'step="60" aria-describedby="end-help"')}
 ${input('to', z.to, 'time', 'step="60" aria-describedby="end-help"')}
 <p class="hint full" id="end-help">${z.endHelp}</p>
 ${select(
   'basis',
   z.zoneType,
   [
     ['zone', z.named],
     ['offset', z.fixed],
   ],
   'full',
 )}
 ${input('zone', z.zone, 'text', 'list="zones" maxlength="96" autocapitalize="none" spellcheck="false"', 'full')}
 <datalist id="zones"></datalist>
 ${input('offset', z.offset, 'number', 'min="-12" max="14" step="any" disabled', 'full')}
 ${input('longitude', z.east, 'number', 'min="-180" max="180" step="any"')}
 ${input('latitude', z.north, 'number', 'min="-90" max="90" step="any"')}
 ${select('gender', z.gender, [
   ['female', z.female],
   ['male', z.male],
 ])}
 ${select('boundary', z.boundary, [
   ['midnight', z.zero],
   ['zi', z.late],
 ])}
 <label class="toggle full"><input id="solar" type="checkbox"> <span>${z.solar}</span></label>
 </div>
 <button class="primary" type="submit" id="start">${z.start}</button><button id="stop" type="button" hidden>${z.stop}</button>
 <div id="progress" hidden><progress id="meter" aria-label="${z.running}"></progress></div>
 <p role="status" aria-live="polite" id="status"></p>
 <p class="hint">${z.privacy}</p>
 </form>`
}

const jump = (i, label, cls = 'text') =>
  `<button type="button" class="${cls}" data-jump="${i}">${esc(label)}</button>`
const kpi = (label, value) => `<div><b>${value}</b><span>${label}</span></div>`
const pre = (value) => `<pre tabindex="0">${esc(JSON.stringify(value, null, 2))}</pre>`
const pair = (label, value) => `<div><dt>${label}</dt><dd>${esc(value)}</dd></div>`
const expanded = (label, body, cls = '') =>
  `<details class="${cls}"><summary>${label}</summary>${body}</details>`
const warning = (text, detail = '') => `<div class="warning">${text} ${detail}</div>`
function notices(r, z) {
  const { clock: c, stats: s, rows } = r
  let content = ''
  if (c.unsupported.length) content += warning(z.partial, expanded(z.clock, pre(c.unsupported)))
  if (c.skipped)
    content += warning(
      z.gap,
      c.gaps.map((v) => [v.first, v.last].map(fmtTime).join(' – ')).join(', '),
    )
  if (c.repeated)
    content += warning(
      z.fold,
      c.overlaps.map((v) => [v.first, v.last].map(fmtTime).join(' – ')).join(', '),
    )
  for (const [key, fn] of [
    ['boundaryWarnings', (row) => row.clockSplit.day || row.clockSplit.hour],
    ['clockWarnings', (row) => row.clockDeltaSeconds !== 0],
    ['termWarnings', (row) => row.termDifferences.length],
    ['onsetWarnings', (row) => row.onsetStatus !== 'CALCULATED'],
  ])
    if (s[key]) {
      const index = rows.findIndex(fn)
      content += warning(
        `<strong>${s[key]}</strong> ${z[key]}`,
        jump(index, z.jump + ' · ' + at(rows[index])),
      )
    }
  return content
}
function timeline(r, z, convert) {
  const { rows, segments } = r
  const color = ['mint', 'bronze', 'slate', 'wine', 'lake', 'moss']
  const strings = ['day', 'hour', 'lifeBranch', 'ascendantSign']
    .map((key) => {
      const groups = bands(r, key)
      const parts = groups
        .map(({ first, last, value }, n) => {
          const text = esc(display(z, key, value, convert))
          const label =
            esc(z[key] + ' · ' + at(rows[first]) + ' – ' + at(rows[last])) + ' · ' + text
          const weight = last - first + 1
          return `<button class="band ${color[n % color.length]}" data-jump="${first}" data-last="${last}" style="flex:${weight} 0 0%" title="${label}" aria-label="${label}"><span>${text}</span></button>`
        })
        .join('')
      return `<div class="stripe"><span>${z[key]}</span><div class="bands">${parts}</div></div>`
    })
    .join('')
  const all = segments.map(({ first, last, changes }) => [
    jump(
      first,
      at(rows[first]) +
        ' → ' +
        (rows[first].local.slice(0, 10) === rows[last].local.slice(0, 10)
          ? rows[last].local.slice(11)
          : fmtTime(rows[last].local)),
    ),
    last - first + 1,
    changes.length ? changes.map((k) => z[k]).join(' · ') : first ? z.split : z.initial,
  ])
  return `<section class="piece" id="timeline">
  <h3>${z.timeline}</h3><p class="hint">${z.timelineHint}</p>
  <div class="tracks">${strings}</div>
  <div class="ends"><span>${at(rows[0])}</span><span>${at(rows.at(-1))}</span></div>
  <div class="cursor">
   <button data-move="-1" id="prev" type="button" aria-label="${z.prev}">−</button>
   <input type="range" id="slider" aria-label="${z.selected}" min="0" max="${rows.length - 1}" step="1" value="0">
   <button data-move="1" id="next" type="button" aria-label="${z.next}">+</button>
  </div>
  <div class="row near"><button type="button" id="previous" data-interval="-1">${z.previous}</button>
  <button type="button" id="following" data-interval="1">${z.following}</button></div>
  ${expanded(z.allBands + ' · ' + segments.length, table([z.interval, z.observations, z.delta], all, 'segments'))}
 </section>`
}
export function summary(r, z, convert) {
  const { clock: c, stats: s, rows, fields } = r
  const changed = fields.filter((x) => x.values.length > 1)
  const headline = !rows.length
    ? z.empty
    : !s.canCompare
      ? z.one
      : `<b>${s.stableFields}<small> / 12</small></b> ${z.fixedCount}`
  const subtitle = !rows.length
    ? c.unsupported.length
      ? ''
      : z.emptyHelp
    : !s.canCompare
      ? z.oneHelp
      : !changed.length
        ? z.allEqual
        : z.sensitive + ' · ' + changed.map((x) => z[x.key]).join(' · ')
  return `<div class="recap">
   <div class="row top"><h2>${z.review}</h2><span class="tag">02</span></div>
   <p class="headline">${headline}</p><p>${subtitle}</p>
   <div class="stats">${kpi(z.record, c.wallMinutes)}${kpi(z.observations, rows.length)}${kpi(z.repeats, c.repeated)}${kpi(z.gaps, c.skipped)}</div>
  </div>${notices(r, z)}${s.canCompare ? timeline(r, z, convert) : ''}
  ${rows.length ? '<div id="current" class="piece"></div>' : ''}`
}

export function current(r, i, z) {
  const row = r.rows[i]
  const occurrence =
    row.candidates > 1 ? ` · ${z.repeated} ${row.occurrence}/${row.candidates}` : ''
  return `<h3>${z.selected} · ${i + 1} / ${r.rows.length}</h3>
 <strong class="stamp">${at(row)}</strong><p class="hint">${utc(row)}${occurrence}</p>
 <dl class="pairs">
 ${pair(z.baziClock, fmtTime(row.baziClock))}${pair(z.ziweiClock, fmtTime(row.ziweiClock))}
 ${pair(z.ziweiDate, row.ziweiDate)}${pair(z.ascendant, row.ascendant.toFixed(4) + '°')}
 ${pair(z.year + ' · ' + z.month, row.year + ' · ' + row.month)}${pair(z.term, row.atInstant.year + ' · ' + row.atInstant.month)}
 </dl>${row.clockSplit.day || row.clockSplit.hour ? warning(z.baziClock + ' ≠ ' + z.ziweiClock + ' · ' + [row.clockSplit.day && z.dateBoundary, row.clockSplit.hour && z.periodBoundary].filter(Boolean).join(' · ')) : ''}${row.termDifferences.length ? warning(z.year + ' · ' + z.month + ' ≠ ' + z.term) : ''}`
}
function first(r, index, z) {
  return index === null
    ? r.stats.canCompare
      ? z.noChange
      : z.unknown
    : jump(index, at(r.rows[index]))
}
export function fieldTable(r, z, convert) {
  return table(
    [z.label, z.initial, z.selected, z.values, z.firstChange],
    r.fields.map(({ key, values, firstChange }) => [
      z[key],
      esc(display(z, key, r.rows[0][key], convert)),
      `<span id="value-${key}"></span>`,
      values.length,
      first(r, firstChange, z),
    ]),
    'compare',
  )
}

export function reading(r, z, convert, names) {
  const { stats: s, chapters } = r
  const key = edition(z)
  const toc = chapters.map((c, n) => [
    z[c.system],
    `<button class="text" data-chapter="${n}">${esc(title(c, z, convert))}</button>`,
    first(r, c.firstChange[key], z),
    first(r, c.firstChange[cite(z)], z),
  ])
  const list = names.map(({ id, name, en }) => [
    id,
    (z.lang === 'en' ? en + ' · ' : '') + convert(name),
  ])
  return `${
    s.canCompare
      ? `<div class="dock">
 <a href="#timeline">↑ ${z.checkFields}</a>
 <div><button type="button" data-move="-1" aria-label="${z.prev}">−</button><span id="dock-label"></span><button type="button" data-move="1" aria-label="${z.next}">+</button></div>
 <a href="#downloads">↓ ${z.downloads}</a>
 </div>`
      : ''
  }<section class="panel">
  <div class="row top"><h2>${z.compare}</h2><span class="tag">03</span></div>
  <p id="comparison-times" class="hint"></p>${fieldTable(r, z, convert)}
  <p class="hint">${z.angles}</p>
  <h3>${z.more}</h3>
  <p>${z.relationshipNote}</p><div id="more"></div>
 </section>
 <section class="panel" id="readings">
  <div class="row top"><h2>${z.chapter}</h2><span class="tag">04</span></div>
  <p>${z.chapterLead}</p>
  ${s.canCompare ? `<h3>${z.unchangedCount}</h3><div class="metrics">${kpi(z.text, s.stableChapters[key] + ' / ' + chapters.length)}${kpi(z.evidence, s.stableChapters[cite(z)] + ' / ' + chapters.length)}</div>` : ''}
  ${expanded(z.viewTable, table([z.system, z.topic, z.text + ' · ' + z.firstChange, z.evidence + ' · ' + z.firstChange], toc, 'chapter-index'))}
  <div class="choices">${select(
    'system',
    z.system,
    ['bazi', 'ziwei', 'western'].map((k) => [k, z[k]]),
  )}${select('chapter', z.topic, [])}</div>
  <p id="chapter-links"></p>
  <div id="pages"></div>
  <p class="hint">${z.evidenceNote}</p>
 </section>
 <section class="panel" id="patterns">
  <div class="row top"><h2>${z.patterns}</h2><span class="tag">05</span></div>
  <p>${z.patternLead}</p>
  ${select('rule', z.patternLabel + ' · ' + list.length, list)}
  <div id="inspection"></div>
  <h3>${z.rules} · ${r.rules.length}</h3>
  ${s.canCompare ? `<div class="metrics">${kpi(z.ruleCount, s.changedRules.length)}${kpi(z.stableRules, s.matchedThroughout.length)}</div>` : ''}
  ${expanded(z.raw, pre(r.rules))}
 </section>`
}
export function details(r, info, z, convert) {
  const { left, right, index, comparison, inspection } = info
  const { rule, fields } = inspection
  const { rows, stats: s } = r
  const change =
    JSON.stringify(left.parts) !== JSON.stringify(right.parts) || left.title !== right.title
  const values = JSON.stringify(left.evidence) !== JSON.stringify(right.evidence)
  const chapter = (record, label) =>
    `<article><div class="over">${label} · ${at(rows[record.index])}</div><h3>${esc(convert(record.title))}</h3>${record.parts.map((v) => `<h4>${esc(convert(v.name))}</h4><p>${esc(convert(v.text))}</p>`).join('')}${expanded(z.evidence, pre(record.evidence))}</article>`
  const reading = `${index ? `<p class="result">${change ? z.differentNow : z.sameNow} ${values ? z.evidenceDiff : z.evidenceSame}</p>` : ''}
 <div class="spread ${index ? 'two' : ''}">${chapter(left, index ? z.initial : z.selected)}${index ? chapter(right, z.selected) : ''}</div>`
  const [a, b] = [comparison.left, comparison.right].map((side) => context(side, z, convert))
  const more =
    table(
      [z.label, z.initial, z.selected],
      extraKeys.map((k, n) => [z[k], esc(a[n]), esc(b[n])]),
    ) +
    `<blockquote>${relation(comparison.right, z, convert)
      .filter(Boolean)
      .map((x) => `<p>${esc(x)}</p>`)
      .join('')}</blockquote>` +
    expanded(z.origins, pre(comparison))
  const src = rule.source?.startsWith('https://zh.wikisource.org/')
    ? `<a href="${esc(rule.source)}" rel="noreferrer">${z.ruleSource}</a>`
    : ''
  const judgment = `<p class="over">${at(rows[index])}</p><h3>${esc(convert(rule.name))} · ${z[rule.status]}</h3>
 <p lang="${z.lang === 'zh-CN' ? 'zh-CN' : 'zh-TW'}">${esc(convert(rule.reading))}</p>${rule.status === 'needs-input' ? warning(z.noRule) : ''}
 <p>${src}</p>
 ${
   fields.length
     ? table(
         [z.sourceField, z.originalValue],
         fields.map((x) => [esc(x.pointer), esc(JSON.stringify(x.value))]),
         'paths',
       )
     : ''
 }
 ${expanded(z.raw, pre(inspection))}`
  return { reading, more, judgment }
}
export function links(r, c, z) {
  const a = edition(z)
  return (
    '<b>' +
    z.firstChange +
    '</b> ' +
    [a, cite(z)]
      .map(
        (k) => `<span>${k === a ? z.text : z.evidence} · ${first(r, c.firstChange[k], z)}</span>`,
      )
      .join(' ')
  )
}
export const downloads = (z) => `<h2>${z.downloads}</h2><p>${z.fileHelp}</p>
 <div class="actions">
 <button data-file="md" type="button">${z.report} · MD</button>
 <button data-file="csv" type="button">${z.data} · CSV</button>
 <button data-file="json" type="button">${z.audit} · JSON</button>
 </div>`
