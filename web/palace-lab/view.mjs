import { allSamples, asUtc, dated, day, groups, labels, quartet, roles, pathFor } from './model.mjs'

export const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;')
const changeHeading = (w) => w.i && !w.changeShort ? w.change :
  `<span class="broad">${w.change}</span><abbr class="brief" title="${w.change}">${w.changeShort || 'Hua 四化'}</abbr>`
const pad = (i) => String(i).padStart(2, '0')
export const slots = [3, 4, 5, 6, 2, 7, 1, 8, 0, 11, 10, 9]
const dot = (key) => `<span class="dot ${key}" aria-hidden="true"></span>`
const place = (p, l) => l.palace(p) + ' · ' + p.branch
const changes = (view, p) => view.transformations.filter((v) => v.palaceIndex === p.index)
export const sampleName = (s, w) => s.id === w.region?.sample.id ? w.region.option : s.id === 'morning' ? w.topic.morning : s.id + ' · ' + w.topic[s.topic]

export function controls(ctx, w) {
  const { state, side } = ctx
  if (!state.id) return `<div class="toolset"><strong>${w.own}</strong>
    <button type="button" class="text-link" id="clear">${w.clear}</button></div>`
  const available = w.region ? [w.region.sample, ...allSamples] : allSamples
  const list = available.map((s) => `<option value="${s.id}"${s.id === state.id ? ' selected' : ''}>${sampleName(s, w)}</option>`).join('')
  const choices = !state.b ? '' : `<div class="switch" role="group" aria-label="${w.other}">
    ${['a', 'b'].map((k) => `<button type="button" data-side="${k}" aria-pressed="${k === side}">${k.toUpperCase()}</button>`).join('')}</div>`
  return `<div class="toolset interactive"><label for="preset">${w.example}</label>
    <select id="preset">${list}</select>${choices}</div>
    <strong class="static">${w.examples} · ${state.id} ${side.toUpperCase()}</strong>`
}

export function facts(ctx, w) {
  const { state, active } = ctx
  const { timing: tm, lunar, input: x } = active
  const l = labels(w.i)
  return [
    [w.local, x.date + ' ' + x.time],
    [w.offset, asUtc(x.offset)],
    ...(state.zone ? [[w.zone, state.zone]] : []),
    [w.archived, dated(tm.instant)],
    [w.coords, x.longitude + '° / ' + x.latitude + '°'],
    [w.gender, w[x.gender]],
    [x.solar ? w.solar : w.civil, dated(tm.clockDateTime)],
    [w.day, day(x)],
    [w.placement, tm.placementDate],
    [w.lunar, [lunar.year, lunar.month, lunar.day].join(' / ') + (lunar.isLeap ? ' · ' + w.leap : '')],
    [w.bureau, w.notation ? l.script(active.fiveElementsClass) : active.fiveElementsClass],
    [w.life, place(active.palaces[active.lifePalaceIndex], l)],
    [w.body, place(active.palaces[active.bodyPalaceIndex], l)],
  ]
}

export function recipe(ctx, w) {
  const { input: x } = ctx.active
  return `<details id="settings"><summary><span>${x.date} · ${x.time} · ${asUtc(x.offset)}</span><small class="boundary">${w.day} ${day(x)}</small>
    <span class="setting-link">${w.details}</span></summary><dl class="facts">
    ${facts(ctx, w).map(([key, value]) => `<div><dt>${key}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl></details>`
}

// Index 0 (寅) starts at lower left. The diameter and the triangle share only the current palace.
function center(data, palaces) {
  const at = (i, radius) => {
    const rad = (135 + i * 30) * Math.PI / 180
    return [120 + radius * Math.cos(rad), 120 + radius * Math.sin(rad)].map((n) => n.toFixed(2))
  }
  const line = (from, to, cls) => `<line class="${cls}" x1="${from[0]}" y1="${from[1]}" x2="${to[0]}" y2="${to[1]}"/>`
  const a = at(data.base.index, 78)
  const points = (xs) => xs.map((p) => at(p.index, 78).join(',')).join(' ')
  return `<div class="center" aria-hidden="true"><svg viewBox="0 0 240 240" focusable="false">
    <g class="orbits"><circle cx="120" cy="120" r="108"/><circle cx="120" cy="120" r="78"/>
    <circle cx="120" cy="120" r="54"/><circle cx="120" cy="120" r="26"/>
    ${Array.from({ length: 48 }, (_, k) => line(at(k / 4, k % 4 ? 111 : 108), at(k / 4, 114), 'tick')).join('')}
    ${palaces.slice(0, 6).map((p) => line(at(p.index, 78), at(p.opposite, 78), 'spoke')).join('')}</g>
    <polygon class="triangle" points="${points([data.base, ...data.trines])}"/>
    ${line(a, at(data.opposite.index, 78), 'axis')}
    <path class="star" d="M120 107 L123 117 133 120 123 123 120 133 117 123 107 120 117 117Z"/>
    ${palaces.map((p) => {
      const role = roles[quartet(data).findIndex((v) => v.index === p.index)] || 'plain'
      const [x, y] = at(p.index, 78), [tx, ty] = at(p.index, 97)
      return `<g class="${role}">${role === 'base' ? `<circle class="ring" cx="${x}" cy="${y}" r="10"/>` : ''}
      <circle class="node" cx="${x}" cy="${y}" r="${role === 'plain' ? 2 : 5}"/>
      <text x="${tx}" y="${ty}" dy=".36em" text-anchor="middle">${p.branch}</text></g>`
    }).join('')}</svg></div>`
}

function map(ctx, w, l) {
  const { active, view } = ctx
  const buttons = slots.map((i) => {
    const p = active.palaces[i]
    const role = roles[quartet(view).findIndex((v) => v.index === i)] || 'plain'
    const stars = p.majorStars.map((s) => l.script(s.name)).join(' ')
    const title = [l.full(p), p.stem + p.branch, w[role], p.isBody ? w.body : '',
      l.main(p, w.empty)].filter(Boolean).join(' · ')
    return `<button type="button" disabled data-palace="${i}" class="cell ${role}${l.palace(p).length >= 10 ? ' long-label' : ''}" aria-pressed="${role === 'base'}"
      title="${esc(title)}" aria-label="${esc(title)}"><span class="branch">${p.branch}</span>
      ${p.isBody ? `<span class="body-mark">${w.bodyMark}</span>` : ''}
      <strong>${l.palace(p)}</strong><span class="natal">${stars || w.emptyShort}</span></button>`
  }).join('')
  return `<figure class="map"><div class="grid" role="group" aria-label="${w.chart}">${buttons}${center(view, active.palaces)}</div>
    <figcaption>${['base', 'opposite', 'trine'].map((key) => `<span>${dot(key)}${key === 'trine' ? w.trines : w[key]}</span>`).join('')}</figcaption></figure>`
}

export function lead(v, w) {
  const l = labels(w.i)
  const here = l.full(v.base)
  const there = l.full(v.opposite)
  if (w.lead) return w.lead(here, there, v.base.empty)
  return v.base.empty ? w.t(
    `${v.base.english} borrows principal stars from ${v.opposite.english}. Select a palace to trace its stars.`,
    `${here}向${there}借主星。点选任一宫，查看星曜来源。`,
    `${here}向${there}借主星。點選任一宮，查看星曜來源。`,
  ) : w.t(
    `${v.base.english} has its own principal stars. Select any palace to compare.`,
    `${here}有主星坐守。点选任一宫，核对本宫、对宫和三合宫。`,
    `${here}有主星坐守。點選任一宮，核對本宮、對宮及三合宮。`,
  )
}

export function explain(v, w) {
  const l = labels(w.i)
  const home = l.full(v.base)
  const from = l.full(v.opposite)
  if (w.explain) return w.explain(home, from, l.message(v.reading.names), v.base.empty)
  const names = v.reading.names.map((s) => w.i ? l.script(s) : l.star(s)).join(w.i ? '、' : ' and ')
  if (v.base.empty) return w.t(
    `This palace has no principal stars. Its chapter borrows ${names} from ${v.opposite.english}.`,
    `${home}无主星，解读时借对宫${from}的${names}。`,
    `${home}無主星，解讀時借對宮${from}的${names}。`,
  )
  return w.t(
    `The chapter uses ${names} in this palace. No borrowing is needed.`,
    `${home}有主星${names}，解读取本宫主星，不借对宫。`,
    `${home}有主星${names}，解讀取本宮主星，無須向對宮借星。`,
  )
}

function changeList(view, p, l) {
  return changes(view, p).map((v) => `<span class="change" data-ref="${v.ref}">${l.change(v)}${l.original ? `<small>${v.star}化${v.type}</small>` : ''}</span>`).join('') || '—'
}

function panel(ctx, w, l) {
  const { view } = ctx
  const p = view.base
  const rows = quartet(view).map((item, j) => `<tr data-at="${item.index}" class="${roles[j]}">
    <th scope="row"><small>${dot(roles[j])}${w[roles[j]]}</small><strong>${place(item, l)}</strong></th>
    <td>${item.majorStars.map((s) => `<span class="principal">${l.star(s.name)}</span>`).join('') || `<span class="empty">${w.none}</span>`}</td>
    <td>${changeList(view, item, l)}</td></tr>`).join('')
  const from = view.reading.sourcePointer
  return `<section class="panel" aria-labelledby="chosen">
    <div class="item-head"><span class="tag">${w.base} · ${pad(p.index)} / ${p.stem}${p.branch}</span>
      <span class="badge">${p.empty ? w.borrow : w.seat}</span></div>
    <h2 id="chosen">${l.full(p)}</h2>
    <p class="explain">${explain(view, w)}</p>
    <table class="quadrant"><caption class="sr">${w.four}</caption>
    <thead><tr><th>${w.place}</th><th>${w.principal}</th><th>${changeHeading(w)}</th></tr></thead>
    <tbody>${rows}</tbody></table>
    <div class="read-from"><span>${w.source}</span><code data-source>${from}</code>
      <button class="trace interactive" type="button" data-path="${from}">${w.trace} ↘</button></div>
  </section>`
}

export function pairRows(ctx, w) {
  if (!ctx.pair.length) return []
  const l = labels(w.i)
  const cols = [ctx.state.a, ctx.state.b]
  return [
    [w.local, ...cols.map(({ input: p }) => p.date + ' ' + p.time + ' ' + asUtc(p.offset))],
    [w.coords, ...cols.map(({ input: p }) => p.longitude + '° / ' + p.latitude + '°')],
    [w.clock, ...cols.map(({ timing: tm, input: p }) => dated(tm.clockDateTime) + ' · ' + (p.solar ? w.solar : w.civil))],
    [w.day, ...cols.map(({ input }) => day(input))],
    [w.placement, ...cols.map(({ timing }) => timing.placementDate)],
    [w.base, ...ctx.pair.map((v) => place(v.base, l))],
    [w.principal, ...ctx.pair.map((v) => l.main(v.base, w.none))],
    [w.source, ...ctx.pair.map((v) => place(v.base.empty ? v.opposite : v.base, l))],
    [w.change, ...ctx.pair.map((v) => changes(v, v.base).map(l.change).join(' · ') || '—')],
  ]
}

function compare(ctx, w) {
  if (!ctx.pair.length) return ''
  return `<details id="comparison" class="case box"><summary>${w.compare}
    <small>${ctx.state.id} · ${labels(w.i).full(ctx.view.base)}</small></summary>
    <table><thead><tr><th>${w.side}</th><th>A</th><th>B</th></tr></thead>
    <tbody>${pairRows(ctx, w).map(([label, a, b]) => `<tr${a !== b ? ' class="diff"' : ''}>
    <th scope="row">${label}</th><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table></details>`
}

function stars(v, w, l) {
  return quartet(v).map((p, n) => {
    const rows = groups.map((group, k) => {
      const source = pathFor(p, group)
      const stars = p[group].map((s, j) =>
        `<tr data-star="${source}/${j}"><td>${l.star(s.name)}</td><td>${l.script(s.brightness) || '—'}</td>
          <td>${s.transformation ? l.type(s.transformation) : '—'}</td></tr>`).join('')
      return `<tbody><tr><th scope="rowgroup" colspan="3"><div class="group-label"><strong>${w.group[k]} · ${p[group].length}</strong>
        <button type="button" class="trace interactive" data-path="${source}">${w.trace} ↘</button></div></th></tr>${stars}</tbody>`
    }).join('')
    return `<details class="native box ${roles[n]}" data-index="${p.index}"${n === 0 ? ' open' : ''}>
    <summary><span>${dot(roles[n])}${w[roles[n]]} · ${l.full(p)}</span><small>${p.stem}${p.branch} · ${pad(p.index)}</small></summary>
    <table><thead><tr><th>${w.star}</th><th>${w.light}</th><th>${changeHeading(w)}</th></tr></thead>${rows}</table>
    <p class="ages">${w.age} · ${p.decadeAges.join('–')} <code>${p.pointer}</code></p></details>`
  }).join('')
}

function evidence(view, w) {
  const { fields } = view.evidence
  const rows = fields.map(({ pointer, value }) =>
    `<tr><th scope="row"><code>${pointer}</code></th><td><code>${esc(JSON.stringify(value))}</code></td></tr>`).join('')
  return `<details class="sources box" id="fields"><summary>${w.fields}<small>${fields.length}</small></summary>
  <p>${w.rawNote}</p>
  <div class="search interactive"><input type="search" id="filter" autocomplete="off" spellcheck="false" aria-label="${w.search}" placeholder="${w.search}">
    <button type="button" id="reset-search" class="text-link">${w.reset}</button>
    <output id="matches" aria-live="polite">${fields.length}</output></div>
  <table><thead><tr><th>${w.field}</th><th>${w.value}</th></tr></thead><tbody>${rows}</tbody></table></details>`
}

export function render(ctx, w) {
  const l = labels(w.i)
  return `<div class="workspace">${map(ctx, w, l)}${panel(ctx, w, l)}</div>
    ${compare(ctx, w)}
    <section class="more" aria-labelledby="native-title"><h2 id="native-title">${w.native}</h2>
    <p>${w.nativeNote}</p>
    <div class="star-grid">${stars(ctx.view, w, l)}</div>
    <p class="rule">${w.chapter} ${ctx.view.reading.chapter} · ${w.rule} <code>${ctx.view.reading.rule}</code></p>
    ${evidence(ctx.view, w)}</section>`
}
