// SPDX-License-Identifier: MIT
import { compare, stamp, systems } from '../../experiments/time-report/view.mjs'
import { esc, icon } from './model.mjs'

function sample(w, r, i, key) {
  const s = r.slots[i]
  return `<div class="sample">
  <div class="sample-title"><b>${w[key]}</b><time>${stamp(r, i)}</time></div>
  <strong lang="zh">${s.pillars}</strong>
  <span>UTC${s.offset} · ${s.utc}</span>
  </div>`
}
const format = (value) => value === undefined ? '—' : esc(JSON.stringify(value))
function refs(w, diff) {
  const rows = systems.flatMap((system) =>
    diff.differences[system].map((v) =>
      `<div><dt><b>${w[system]}</b> <code>${esc(v.pointer)}</code></dt><dd>A · ${format(v.left)}</dd><dd>B · ${format(v.right)}</dd></div>`))
  return rows.length ? `<details class="reasons"><summary>${w.diff} · ${rows.length} ${icon('down')}</summary><dl>${rows.join('')}</dl></details>` :
    '<p class="cite">' + w.t('No cited field changes between these two instants.', '两个时刻引用的字段相同。','兩個時刻引用的欄位相同。') + '</p>'
}
function clocks(w, r, i) {
  const x = r.slots[i], t = w.t
  const data = [[w.bazi, x.baziClock], [w.ziwei, x.ziweiClock],
    [t('Zi Wei placement date','紫微安星日期'), x.placement],
    [t('Term table','节气表','節氣表'), x.termsAtInstant.year + ' ' + x.termsAtInstant.month]]
  return '<div class="clocks">' + data.map(([name, value]) =>
    '<p><span>' + name + '</span><strong>' + value.replace('T', ' ') + '</strong></p>').join('') + '</div>'
}

export function difference(w, r, a, b) {
  const t = w.t
  const columns = (fn) => '<div class="sides">' + fn(a, 'left') + (b == null ? '' : fn(b, 'right')) + '</div>'
  const top = columns((i, key) => sample(w, r, i, key)) + columns((i) => clocks(w, r, i))
  if (b == null || a === b) return top + (a === b ?
    '<p>' + t('Choose two different instants.', '请选两个不同的时刻。', '請選兩個不同的時刻。') + '</p>' : '')
  const diff = compare(r, a, b)
  const questions = diff.changes.filter((x) => x.sources.length || r.prompts.some((p) => p.id === x.id))
  const changed = questions.filter((x) => x.left !== x.right)
  const sources = questions.filter((x) => x.left === x.right)
  return top + `<div class="pair-detail">
   <h3>${t('Wording that changes', '文字有变化的提示', '文字有變化的提示')} · ${changed.length} / 5</h3>
   ${changed.map((x) => `<div class="changing"><b>${esc(x.label)}</b><p><em>A</em>${esc(x.left)}</p><p><em>B</em>${esc(x.right)}</p></div>`).join('')}
   ${sources.length ? '<p class="note">' + w.sources + ' · ' + sources.map((x) => esc(x.label)).join(' / ') + '</p>' : ''}
   ${refs(w, diff)}
  </div>`
}

function control(w, r, key, i) {
  return `<div class="adjust">
    <label for="${key}">${w[key]} <output for="${key}" id="${key}-label">${stamp(r, i)}</output></label>
    <div><button type="button" aria-label="${w[key]} −1" data-adjust="${key}" data-by="-1"${i ? '' : ' disabled'}>${icon('prev')}</button>
    <input type="range" min="0" max="${r.slots.length - 1}" step="1" value="${i}" id="${key}" aria-valuetext="${stamp(r,i,true)}">
    <button type="button" aria-label="${w[key]} +1" data-adjust="${key}" data-by="1"${i === r.slots.length - 1 ? ' disabled' : ''}>${icon('next')}</button></div>
   </div>`
}
export function details(w, full) {
  const { t } = w, s = full.sides[0]
  return `<p class="cite">${s.clocks.local.replace('T',' ')} · ${s.clocks.instant.replace('.000Z','Z')}</p>
   <p class="lead">${esc(full.summary)}</p>
   ${s.sections.map((section) => `<article><h4>${esc(section.title)}</h4>
    <p>${esc(section.text)}</p>
    <details class="reasons"><summary>${w.evidence} · ${section.evidence.length} ${icon('down')}</summary>
     <p class="cite">${section.chapters.map((c) => c.number + ' · ' + esc(c.title)).join(' / ')}</p>
     <p><code>${esc(section.evidence[0].root)}</code></p>
     <dl>${section.evidence.map(({ pointer, value }) => '<div><dt><code>' + esc(pointer) +
       '</code></dt><dd>' + format(value) + '</dd></div>').join('')}</dl>
    </details></article>`).join('')}
   <h4>${t('An example to check', '可以核对的例子', '可以核對的例子')}</h4><p>${esc(s.finding)}</p>
   <h4>${t('Another explanation', '另一种解释', '另一種解釋')}</h4><p>${esc(s.alternative)}</p>
   <ol>${full.checks.map((v) => '<li>' + esc(v) + '</li>').join('')}</ol>`
}
export function panel(w, r, initial) {
  const { t } = w
  const a = r.focus?.left ?? 0, b = r.focus?.right ?? null
  return `<section class="paper" id="compare" tabindex="-1">
   <div class="chapter"><span>03</span><h2>${b == null ? w.single : w.pair}</h2></div>
   ${b == null ? '' : `<p class="aside-note">${t('These are examples. Slide or step through all valid instants in UTC order.',
     '以下只作对照。拖动或点按箭头，按实际先后逐分查看。', '以下僅供比對。拖動或點選箭頭，依實際順序逐分查看。')}</p>
    <div class="sides controls">${control(w,r,'left',a)}${control(w,r,'right',b)}</div>`}
   <div id="pair">${difference(w, r, a, b)}</div>
   <div class="single">
    <h3>${w.full}</h3>
    <div class="actions"><button type="button" data-detail="left" aria-pressed="${!!initial}">${w.left}</button>${b == null ? '' :
    '<button type="button" data-detail="right" aria-pressed="false">' + w.right + '</button>'}</div>
    <div id="reading">${initial ? details(w, initial) : ''}</div>
   </div>
  </section>`
}
