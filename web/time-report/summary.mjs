// SPDX-License-Identifier: MIT
import { esc, icon } from './model.mjs'
import { field, track, span, stamp, valueAt, continuous } from '../../experiments/time-report/view.mjs'
import { findings, settings, limits, cautions, nextStep } from '../../experiments/time-report/prose.mjs'

const ribbon = ['#fbca80', '#8cddd1', '#e0ad98', '#bed3f2', '#c6d891']
// One chronological arc per run. No arc length is an estimate of likelihood.
function dial(w, r, runs) {
  const n = r.slots.length
  const ticks = Array.from({ length: 60 }, (_, i) =>
    `<path transform="rotate(${i * 6} 90 90)" d="M90 6v${i % 5 ? 4 : 9}" />`).join('')
  const arcs = runs.map(({ first, last }, k) => {
    const length = 360 * (last + 1 - first) / n
    const degrees = length - (runs.length === 1 ? 0 : Math.min(1.8, length * 0.15))
    return `<circle cx="90" cy="90" r="66" pathLength="360" stroke="${ribbon[k % ribbon.length]}" stroke-width="8" stroke-dasharray="${degrees} ${360 - degrees}" transform="rotate(${360 * first / n - 90} 90 90)"/>`
  }).join('')
  return `<div class="dial"><svg viewBox="0 0 180 180" aria-hidden="true" fill="none" stroke="currentColor">
   <g stroke-width="1.2" opacity=".74">${ticks}</g><circle cx="90" cy="90" r="56" opacity=".55"/>${arcs}
  </svg><div><b>${n}</b><span>${w.unit}</span></div></div>`
}
function clockInfo(w, r) {
  const { t } = w, c = r.clock
  const alert = cautions(r)
  const lines = (set) => set.map((v) => '<li><time>' + v.first.replace('T',' ') + '</time> – <time>' +
    v.last.replace('T',' ') + '</time></li>').join('')
  const part = (label, items, text) => items.length ? '<p>' + label + '</p><ul>' + text + '</ul>' : ''
  const split = (title, test) => {
    const runs = []
    for (const [i, s] of r.slots.entries()) {
      if (!test(s)) continue
      const last = runs.at(-1)
      if (last && last.last === i - 1 && continuous(r.slots[i - 1], s)) last.last = i
      else runs.push({ first: i, last: i })
    }
    return part(title, runs, runs.map((v) => '<li>' + span(r, v) + '</li>').join(''))
  }
  const offsetRuns = []
  for (const x of c.unsupported) {
    const previous = offsetRuns.at(-1)
    if (previous && previous.offset === x.offset &&
      Date.parse(x.utc) - Date.parse(previous.lastUTC) === 60000) {
      previous.lastUTC = x.utc
      previous.last = x.local
    } else offsetRuns.push({ first: x.local, last: x.local, offset: x.offset, lastUTC: x.utc })
  }
  return `<details class="clocknotes"${alert.length || c.unsupported.length ? ' open' : ''}>
  <summary>${icon('clock')} ${t('Local time and clock checks', '当地时间与计时核对', '當地時間與計時核對')}${icon('down')}</summary>
  <div class="details-body"><dl class="counts">${limits(r).map(([label, count]) =>
    '<div><dt>' + label + '</dt><dd>' + count + '</dd></div>').join('')}</dl>
   ${alert.map((v) => '<p class="note">' + v + '</p>').join('')}
   ${part(w.missing, c.gaps, lines(c.gaps))}${part(w.extra, c.overlaps, lines(c.overlaps))}
   ${part(w.unsupported, offsetRuns, offsetRuns.map((v) => '<li>' + v.first.replace('T', ' ') + ' – ' +
     v.last.replace('T', ' ') + ' UTC' + v.offset + '</li>').join(''))}
   ${split(t('Different year or month', '年柱或月柱有差异的时段', '年柱或月柱有差異的時段'), (x) => x.termDifferences.length)}
   ${split(t('Different clock boundaries', '两种用时跨过分界的时段', '兩種用時跨過分界的時段'), (x) => x.split.day || x.split.hour)}
   <p>${t('Separate solar-term check', '节气表复核', '節氣表複核')} · ${r.conventions.termCheck}</p>
  </div></details>`
}
export function overview(w, r, preset) {
  const { t } = w
  const runs = r.slots.length ? track(r, 'pillars') : []
  const [first, second] = findings(r)
  const next = nextStep(r)
  const kicker = preset ? w.example + ' · ' + preset : w.custom
  const word = t('Intervals, shown in UTC order', '按实际先后排列，显示当地时间', '依實際順序排列，顯示當地時間')
  const status = r.status === 'compared' ? w.topics[r.topic] : w[r.status]
  return `<div class="front">
   <div class="night">
    <div class="tagline"><span>${kicker}</span><span>${status}</span></div>
    <div class="readout">
     ${dial(w, r, runs)}
     <div class="inner"><h2>${esc(r.question)}</h2><p>${esc(first)}</p>${second ? '<p>' + esc(second) + '</p>' : ''}</div>
    </div>
    <p class="meta">${esc(settings(r))}</p>
   </div>
   ${next ? '<p class="focus"><b>' + w.record + '</b><span>' + esc(next) + '</span></p>' : ''}
   ${runs.length ? `<div class="spans">
    <h3>${w.pillars}</h3>
    <p class="aside-note">${word} · ${t('Includes endpoints', '含首尾整分', '含頭尾整分')}</p>
    <div class="timeline">${runs.map((run, k) => {
      const count = run.last - run.first + 1
      const iconId = k % ribbon.length
      const button = r.slots.length > 1
      const hint = t('Inspect ', '查看', '查看') + span(r, run)
      const open = button ? '<button type="button" data-run="' + k + '" aria-label="' + hint + '">' : '<div>'
      return open + '<span class="chip tone' + iconId + '" aria-hidden="true"></span><time>' + span(r, run) +
        '</time><strong lang="zh">' + run.value + '</strong><span class="length">' + count +
        t(' min', ' 分钟', ' 分鐘') + '</span>' + (button ? icon('next') + '</button>' : '</div>')
    }).join('')}</div>
   </div>` : ''}
   ${clockInfo(w, r)}
  </div>`
}

export function statusTag(w, row) {
  return '<span class="badge ' + esc(row.status) + '">' + w[row.status] + '</span>'
}
function rows(w, r, item) {
  const values = track(r, item.id)
  if (values.length === 1) return '<p class="one-value">' + esc(values[0].value) + '</p>'
  // Dense angles are traceable in the exact time comparison and CSV.
  if (values.length > 64) {
    return '<p>' + w.t('Use the comparison or the CSV for each angle.', '每个角度请在时刻对照或 CSV 中核对。', '各角度請在時刻比對或 CSV 中核對。') + '</p>'
  }
  return '<div class="versions">' + values.map((v) =>
    '<button type="button" data-step="' + v.first + '" data-last="' + v.last + '">' +
    '<time>' + span(r, v) + '</time><span>' + esc(v.value) + '</span>' + icon('next') + '</button>').join('') + '</div>'
}
export function questions(w, r) {
  const { t } = w
  const first = r.prompts.find((x) => x.status === 'stable') || r.prompts[0]
  return `<section class="paper" id="questions">
   <div class="chapter"><span>01</span><h2>${w.prompts}</h2></div>
   <p class="aside-note">${w.standard}</p>
   <div class="list">${r.prompts.map((item) =>
    `<details data-id="${item.id}"${item === first || item.status === 'stable' ? ' open' : ''}>
     <summary><b>${esc(item.label)}</b>${statusTag(w, item)}${icon('down')}</summary>
     <div class="details-body">
      <p class="cite">${item.systems.map((s) => w[s]).join(' + ')} · ${item.distinct} ${t(item.distinct === 1 ? 'wording' : 'wordings','种文字','種文字')} · ${item.bases} ${t(item.bases === 1 ? 'set of evidence' : 'sets of evidence','组依据','組依據')}</p>
      ${rows(w, r, item)}
      ${item.status === 'sources' ? '<p class="note">' + t('You can keep this question. Recheck the chart values before quoting them.', '这句话可以保留。引用排盘数值前还要核对具体时间。', '這句話可以保留。引用排盤數值前還要核對具體時間。') + '</p>' : ''}
     </div></details>`).join('')}</div>
  </section>`
}
export function fields(w, r) {
  const { t } = w
  const fixed = r.fields.filter((x) => x.status === 'stable' && x.id !== 'pillars')
  return `<section class="paper" id="fields">
   <div class="chapter"><span>02</span><h2>${w.chart}</h2></div>
   ${fixed.length ? '<p class="aside-note">' + t('Fields shared by all calculated times', '所有可计算时刻都相同的项目', '所有可計算時刻都相同的項目') + '</p>' +
     '<dl class="common">' + fixed.map((f) =>
       '<div><dt>' + esc(f.label) + '</dt><dd>' + esc(valueAt(r, 0, f.id)) + '</dd></div>').join('') + '</dl>' : ''}
   <div class="list facts">${r.fields.filter((f) => f.id !== 'pillars' && f.status !== 'stable').map((f) =>
     `<details data-field="${f.id}">
     <summary><b>${esc(f.label)}</b><span>${f.distinct} ${t(f.distinct === 1 ? 'value' : 'values', '种取值', '種取值')}</span>${icon('down')}</summary>
     <div class="details-body">${rows(w, r, f)}</div></details>`).join('')}</div>
  </section>`
}
export function exportsView(w, r) {
  return `<section id="save" class="paper">
   <h2>${w.save}</h2><p>${w.privacy}</p>
   <div class="actions">
   <button type="button" data-download="md">${icon('save')} Markdown</button>
   <button type="button" data-download="json">${icon('save')} JSON</button>
   ${r.slots.length ? '<button type="button" data-download="csv">' + icon('save') + ' CSV</button>' : ''}
   <button type="button" id="print">${icon('print')} ${w.t('Print', '打印', '列印')}</button>
   </div></section>`
}

export function extra(w, r) {
  if (!r.exercise) return ''
  const { system, status, variants, spans, note } = r.exercise
  const { t } = w
  return `<section class="paper practice" id="practice">
    <div class="exercise-tag"><b>${w.exercise} · ${w[system]}</b><span class="exercise-status">${w[status]}</span></div>
    <h2>${w.practice}</h2>
    <p class="aside-note">${esc(note)} ${w.separate}</p>
    ${variants.map((v, index) => {
      const matching = spans.filter((x) => x.variant === index)
      const time = status === 'stable' ? '' :
        '<p class="cite">' + matching.map((x) => span(r, x)).join(' / ') + '</p>'
      const link = status === 'stable' ? '' :
        '<button type="button" class="inspect" data-step="' + matching[0].first + '" data-last="' + matching[0].last + '">' +
        t('Compare at the boundary', '对照分界前后', '比對交界前後') + icon('next') + '</button>'
      return `<article><h3>${esc(v.fact)}</h3>${time}<p>${esc(v.text)}</p>${link}
        <details class="reasons"><summary>${w.evidence} · ${v.evidence.length} ${icon('down')}</summary>
         <dl>${v.evidence.map((f) => '<div><dt><code>' + esc(f.pointer) + '</code></dt><dd>' +
           esc(f.value) + '</dd></div>').join('')}</dl>
        </details>
      </article>`
    }).join('')}
   </section>`
}
