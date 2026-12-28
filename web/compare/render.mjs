// Render with escaped content. Machine-readable values retain their source script.
export const esc = (v) =>
  String(v)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
export const sides = ['left', 'right']
const kinds = ['both', 'evidence-only', 'reading-only', 'unchanged']
export const sideLetter = (s) => (s === 'left' ? 'A' : 'B')
const short = (v) => (typeof v === 'object' ? JSON.stringify(v) : String(v))
const output = (v) => esc(JSON.stringify(v, null, 2))
export function sideInputs(side, t) {
  const prefix = side + '-'
  const select = (k, items) =>
    `<label>${t[k]}<select id="${prefix + k}">${items.map(([v, label]) => `<option value="${esc(v)}">${esc(label)}</option>`).join('')}</select></label>`
  const field = (k, attrs) =>
    `<label>${t[k]}<input id="${prefix + k}" autocomplete="off" ${attrs}></label>`
  return `<fieldset class="box side"><legend>${sideLetter(side)}　${t.labels}</legend>
 <div class="pairs">${field('date', 'type="date" min="1901-01-01" max="2098-12-31" required')}${field('time', 'type="time" required step="60"')}</div>
 <div class="pairs">${field('offset', 'type="number" min="-12" max="14" step="any" required')}${select(
   'gender',
   [
     ['female', t.female],
     ['male', t.male],
   ],
 )}</div>
 <div class="pairs">${field('longitude', 'type="number" min="-180" max="180" step="any" required')}${field('latitude', 'type="number" min="-90" max="90" step="any" required')}</div>
 <div class="pairs">${select('solar', [
   ['false', t.civil],
   ['true', t.apparent],
 ])}${select('midnight', [
   ['true', '00:00'],
   ['false', '23:00'],
 ])}</div>
 <div class="zone">${field('zone', 'type="text" placeholder="Asia/Taipei" maxlength="80" spellcheck="false" autocapitalize="none"')}<button type="button" id="${prefix}check">${t.resolve}</button></div>
 <div id="${prefix}candidates" aria-live="polite" class="candidate"></div></fieldset>`
}

export function editor(t, cases) {
  return `<section class="editor" id="editor"><div class="line"><h2>${t.settings}</h2><span class="tag">${t.local}</span></div>
 <div class="presets"><label>${t.choose}<select id="sample"><option value="sample">${t.sample}</option>${cases.map((c) => `<option value="${c.id}">${c.id} · ${c.a.date} · ${c.a.time}</option>`).join('')}</select></label>
 <button id="fresh" type="button">${t.fresh}</button><button id="clone" type="button">${t.clone}</button><button id="swap" type="button">${t.swap}</button></div>
 <p class="muted">${t.or}</p>
 <div class="dual" id="inputs">${sides.map((s) => sideInputs(s, t)).join('')}</div>
 <p class="muted">${t.zoneHelp}</p>
 <div class="actions"><button type="button" id="compare" class="solid">${t.run} <span aria-hidden="true">↓</span></button><button type="button" id="clear">${t.clear}</button></div>
 <p class="muted">${t.privacy}</p>
 <div role="status" id="feedback"></div>
 </section><div id="computed"></div>`
}
export function summary(r, t) {
  const list = [
    'instant',
    'baziClock',
    'pillars',
    'ziweiClock',
    'ziweiDate',
    'lifeBranch',
    'lifeStars',
    'bodyBranch',
    'ascendant',
    'midheaven',
    'startDate',
    'firstCycle',
  ]
  const audit = Object.fromEntries(['timing', 'boundaries', 'cycle'].map((k) => [k, r[k]]))
  const rows = list
    .map((k) => {
      const values = sides.map((side) =>
        ['startDate', 'firstCycle'].includes(k) ? r.cycle[side][k] : r[side][k],
      )
      const changed = values[0] !== values[1]
      return `<tr class="${changed ? 'different' : ''}"><th scope="row">${t[k]}${changed ? ' <span>≠</span>' : ''}</th>${values
        .map(
          (v) =>
            `<td>${esc(
              v === null || v === undefined || v === ''
                ? t.none
                : short(v)
                    .replace(/T(?=\d\d:)/, ' ')
                    .replace('.000Z', 'Z'),
            )}</td>`,
        )
        .join('')}</tr>`
    })
    .join('')
  const warnings = []
  for (const side of sides) {
    if (r.boundaries[side].clocksDiffer) {
      const clock=r.timing[side]
      warnings.push(sideLetter(side)+' · '+t.baziClock+' '+clock.baziClock.replace('T',' ')+' / '+t.ziweiClock+' '+clock.ziweiClock.replace('T',' ')+'. '+t.mismatch)
    }
  }
  if (sides.some((s) => r.boundaries[s].termDifferences?.length)) warnings.push(t.term)
  return (
    `<details class="box summary"><summary>${t.summary}</summary>
 <table><thead><tr><th>${t.labels}</th><th>A</th><th>B</th></tr></thead><tbody>${rows}</tbody></table>
 <details><summary>${t.timing}</summary><pre>${output(audit)}</pre></details></details>` +
    warnings.map((w) => `<p class="warning">${esc(w)}</p>`).join('')
  )
}

export function menu(r, t, lang, label) {
  const c = r.counts[lang]
  const badge = (value, name) => `<div><b>${value}</b><span>${name}</span></div>`
  return `<section id="results" tabindex="-1"><div class="line"><h2>${t.results}</h2><span class="tag">${esc(label)}</span></div>
 <p id="delta">${t.changedInputs}　<strong>${r.changedInputs.map((k) => esc(t[k])).join(' · ') || t.noChange}</strong></p>
 <div class="metrics">${badge(c.total, t.chapters)}${badge(c.reading, t.read)}${badge(c.evidence, t.refs)}${badge(c.evidenceOnly, t['evidence-only'])}</div>
 <p class="muted">${t.countNote}</p>
 ${summary(r, t)}
 <div class="chapter-nav"><label>${t.filter}<select id="filter"><option value="all">${t.all} (39)</option>${kinds
   .map((k) => {
     const count = r.chapters.filter((ch) => ch[lang].kind === k).length
     return `<option value="${k}"${count ? '' : ' disabled'}>${t[k]} (${count})</option>`
   })
   .join('')}</select></label>
 <label>${t.select}<select id="pick"></select></label>
 <div class="buttons"><button type="button" id="prev" aria-label="${t.prev}" title="${t.prev}">←</button><button type="button" id="next" aria-label="${t.next}" title="${t.next}">→</button></div></div>
 <div id="chapter"></div>
 <div class="actions printbar"><button type="button" id="json">${t.download}</button><button type="button" id="print">${t.print}</button></div>
 <p class="muted">${t.limits}</p></section>`
}
export function renderChapter(r, item, lang, t, convert) {
  const top = item[lang]
  const writeBlock = (side) => {
    const reading = top[side]
    return `<div class="box prose">${top.changed.reading || byPartChanged ? ' <b class="side-id">' + sideLetter(side) + '</b>' : '<b class="side-id">' + t.shared + '</b>'}<h4>${esc(convert(reading.title))}</h4>
   ${reading.parts
     .map((part, i) => {
       const tag = reading.byPart?.[i]?.length
         ? `<small class="ref">${reading.byPart[i].map((j) => `<a href="#ref-${side}-${j}">${sideLetter(side)}${j + 1}</a>`).join(' ')}</small>`
         : ''
       return `<div class="part">${part.name ? '<b>' + esc(convert(part.name)) + '</b>' : ''}<p>${esc(convert(part.text))}</p>${tag}</div>`
     })
     .join('')}</div>`
  }
  const refs = (view) => (view.byPart || []).map((indexes) => indexes.map((i) => view.pointers[i]))
  const byPartChanged = JSON.stringify(refs(top.left)) !== JSON.stringify(refs(top.right))
  const fields = r.fields[item.system]
  const states = ['modified', 'removed', 'added', 'same']
  const classify = (ptr) =>
    !top.left.pointers.includes(ptr)
      ? 'added'
      : !top.right.pointers.includes(ptr)
        ? 'removed'
        : top.modified.includes(ptr)
          ? 'modified'
          : 'same'
  const pointers = [...new Set([...top.left.pointers, ...top.right.pointers])].sort(
    (a, b) => states.indexOf(classify(a)) - states.indexOf(classify(b)),
  )
  const rows = pointers
    .map((ptr, index) => {
      const type = classify(ptr)
      const values = sides.map((side) => {
        const present = top[side].pointers.includes(ptr)
        const field = present ? fields[ptr][side] : undefined
        const rendered = !present
          ? `<p class="muted">${t.notCited}</p>`
          : `<pre>${output(field)}</pre>`
        return `<div><b class="side-id">${sideLetter(side)}</b>${rendered}</div>`
      })
      const visible =
        type === 'modified' &&
        short(fields[ptr].left).length < 100 &&
        short(fields[ptr].right).length < 100
      const brief = visible
        ? `<span class="value">${esc(short(fields[ptr].left))} → ${esc(short(fields[ptr].right))}</span>`
        : ''
      return `<details class="evidence" id="pointer-${index}"><summary><code>${esc(ptr)}</code> <span class="tag ${type}">${t[type]}</span>${brief}</summary><div class="dual">${values.join('')}</div></details>`
    })
    .join('')
  const ordered = sides
    .map(
      (side) =>
        `<div><b class="side-id">${sideLetter(side)}</b><ol>${top[side].pointers.map((ptr, i) => `<li id="ref-${side}-${i}"><a href="#pointer-${pointers.indexOf(ptr)}">${esc(ptr)}</a></li>`).join('')}</ol></div>`,
    )
    .join('')
  return `<div class="line"><h3 id="topic" tabindex="-1">${t[item.system]} · ${item.number}</h3><strong class="tag ${top.kind}" aria-live="polite">${t[top.kind]}</strong></div>
 ${top.changed.reading ? '' : '<p class="muted">' + t.equality + '</p>'}
 ${byPartChanged ? '<p class="hint part-change">' + t.partChange + '</p>' : ''}
 <div id="readings" class="${top.changed.reading || byPartChanged ? 'dual' : ''}">${writeBlock('left')}${top.changed.reading || byPartChanged ? writeBlock('right') : ''}</div>
 <section class="box citations"><h3>${t.basis} · ${pointers.length}</h3>
 <p class="muted">${t.citationNote}</p>${top.changed.paths ? '<p class="hint">' + t.pathChange + '</p>' : ''}
 ${rows}
 <details id="original-order"><summary>${t.pathOrder}</summary><div class="dual">${ordered}</div></details>
 </section>
 ${item.system === 'bazi' && item.id === 'love' ? relationCards(r, t, convert) : ''}`
}
function relationCards(r, t, convert) {
  const cards = sides
    .map((s) => {
      const x = r.relationship[s]
      const terms = (items) =>
        items
          .map(
            (m) =>
              `<p><strong>${esc(convert(m.label, 'interaction'))}</strong><br><code>${esc(m.id)}</code><br><code>${esc(m.pointer)}</code></p>`,
          )
          .join('') || `<p>${t.absent}</p>`
      return `<div><b class="side-id">${sideLetter(s)}</b> <strong>${esc(x.dayBranch)} · ${esc(x.hourBranch)}</strong><p><code>${esc(x.ruleId)}</code></p><h4>${t.link}</h4>${terms(x.selected)}${x.other.length ? '<h4>' + t.other + '</h4>' + terms(x.other) : ''}</div>`
    })
    .join('')
  return `<section class="box relations"><h3>${t.rule}</h3><p class="muted">${t.ruleScope}</p><div class="dual">${cards}</div></section>`
}
