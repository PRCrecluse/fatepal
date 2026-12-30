// Shared by the HTML exporter and in-page calculations. Escape every value coming from a chart.
import { esc as e, fmtOffset, topicIds } from './model.mjs'
import { shortcuts } from './nav.mjs'
import { icon } from './input.mjs'

const list = (values, tag = 'ul') =>
  `<${tag}>${values.map((x) => `<li>${e(x)}</li>`).join('')}</${tag}>`
const kv = (rows) =>
  `<dl>${rows.map(([k, v]) => `<div><dt>${e(k)}</dt><dd>${e(v)}</dd></div>`).join('')}</dl>`
const sideMark = (s) => `<span class="mark mark-${s}">${s}</span>`
const dash = (m, fallback) => (m.length ? list(m) : `<p>${e(fallback)}</p>`)
const time = (s) => s.replace('T', ' ').replace('.000Z', 'Z')
const clockLabel = (w, c) => (c.clock === 'civil' ? w.civil : w.solar)
const clockBrief = (w, c) =>
  `${clockLabel(w, c)} · ${w.t('day starts', '换日', '換日')} ${c.dayStartsAt}`
const line = (w, c) => [time(c.local), fmtOffset(c.offset), clockBrief(w, c)].join('  ·  ')
function clock(w, { side, clocks: c }, input) {
  const { t } = w,
    z = c.zoneCheck,
    term = c.termCheck
  const pair = (p) => p.year + ' ' + p.month
  const rows = [
    [t('Local', '当地时间', '當地時間'), time(c.local) + ' ' + fmtOffset(c.offset)],
    [t('Coordinates', '经度、纬度', '經度、緯度'), input.longitude + '°, ' + input.latitude + '°'],
    [w.fields.gender, input.gender === 'male' ? t('Male', '男') : t('Female', '女')],
    [
      t('Zone check', '时区核对', '時區核對'),
      z
        ? c.timeZone +
          ' · ' +
          (z.count > 1
            ? t('occurrence', '第') + ' ' + z.occurrence + '/' + z.count + t('', ' 次')
            : t('unique minute', '单一时刻', '單一時刻'))
        : t('No named zone supplied', '未指定时区名', '未指定時區名稱'),
    ],
    ['UTC', time(c.instant)],
    [w.fields.solar, clockBrief(w, c)],
    [t('BaZi', '八字时间', '八字時間'), time(c.baziClock)],
    [t('Zi Wei', '紫微时间', '紫微時間'), time(c.ziweiClock)],
    [t('Placement date', '安星日期'), c.ziweiDate],
    [
      t('Zi Wei minus BaZi', '紫微减八字时差', '紫微減八字的時間差'),
      c.clockDeltaSeconds + ' ' + t('seconds', '秒'),
    ],
    [t('Year and month in chart', '排盘年月柱', '排盤年月柱'), pair(term.chart)],
    [t('At the UTC instant', '按 UTC 查表'), pair(term.atInstant) + ' · ' + term.table],
  ]
  return `<section><h4>${sideMark(side)}${w.side} ${side}</h4>${kv(rows)}</section>`
}
function crosscheck(w, report) {
  const c = report.comparison
  const { t } = w
  if (!c) return ''
  const inputNames = c.changedInputs.map((k) => w.fields[k] || k).join(t(', ', '、'))
  return `<section id="changes" class="cross">
 <h3>${t('What moved?', '哪些地方变了？', '哪些地方改變了？')}</h3>
 <p class="inputchange">${t('Changed settings', '改动的条件', '變更的條件')} · <strong>${e(inputNames || w.missing)}</strong></p>
 <div class="spread">
 <section class="moves"><h4>${t('Different', '有差异', '有差異')} <span>${c.changed.length}</span></h4>${dash(c.changed, t('These selected chart features agree.', '本题选择的盘面项目相同。', '本題選取的命盤項目相同。'))}</section>
 <section class="stays"><h4>${t('In common', '保持一致', '維持一致')} <span>${c.stable.length}</span></h4>${dash(c.stable, t('No selected features agree.', '本题所选项目没有相同之处。', '本題所選項目都不同。'))}</section>
 </div>
 <p>${e(c.reading)}</p>
 <details><summary>${t('Check the selected chapters', '核对选读章节', '核對選讀章節')} · ${c.chapters.length}</summary>
 ${c.chapters
   .map((item) => {
     const source = report.sides[0].sections
       .flatMap((s) => s.chapters)
       .find((s) => s.system === item.system && s.number === item.number && s.id === item.id)
     const edit = item.changed.reading,
       refs = item.changed.evidence
     const label =
       edit && refs
         ? t('Text and references changed', '文字和依据改变', '文字和依據改變')
         : edit
           ? t('Only text changed', '只有文字改变', '只有文字改變')
           : refs
             ? t('Only references changed', '只有依据改变', '只有依據改變')
             : t('Unchanged', '一致')
     const changed = [
       [t('Added', '新增'), item.added],
       [t('Removed', '移除'), item.removed],
       [t('Other values', '数值有变', '值有變動'), item.modified],
     ].filter((q) => q[1].length)
     const title = w.system[item.system] + ' ' + item.number + ' · ' + source.title
     return `<div class="chapter"><b>${e(title)}</b><p>${label}</p>${changed.length ? `<details><summary>${t('Changed references', '依据变化', '依據變化')}</summary>${kv(changed.map(([k, v]) => [k, v.join(' · ')]))}</details>` : ''}</div>`
   })
   .join('')}</details></section>`
}
function sourceNote(w, sec) {
  const { t } = w
  return `<details class="source"><summary>${t('View evidence', '查看依据', '查看依據')} · ${sec.evidence.length}</summary>
 <p>${t('Read each path under the named object in this chart.', '按下方的对象名和路径查找本盘的值。', '依下列物件名稱與路徑查找本盤的值。')}</p>
 <dl>${sec.evidence.map(({ root, pointer, value }) => `<div><dt><code>${e(root)}<wbr> ${e(pointer)}</code></dt><dd><code>${e(typeof value === 'string' ? value : JSON.stringify(value))}</code></dd></div>`).join('')}</dl>
 <h5>${w.original}</h5><p>${t('Chapter citations may cover more fields than this question.', '章节引用的字段可能多于本题直接使用的字段。', '章節引用的欄位可能多於本題直接使用的欄位。')}</p>
 ${sec.chapters.map((ch) => `<details><summary>${e(w.system[ch.system])} ${ch.number} · ${e(ch.title)}</summary>${ch.rule ? `<code>${e(ch.rule)}</code>` : ''}${list(ch.pointers, 'ol')}</details>`).join('')}</details>`
}
function readings(w, report) {
  const { t } = w
  return `<section id="readings" class="readings"><h3>${t('Three ways to look at it', '三个角度看这件事', '從三個角度回看這件事')}</h3>
 ${report.sides[0].sections
   .map((section, i) => {
     const sides = report.sides.map((s) => ({ s, part: s.sections[i] }))
     const equal =
       sides.length === 2 &&
       sides[0].part.text === sides[1].part.text &&
       sides[0].part.title === sides[1].part.title
     return `<article class="reading"><h4><span>0${i + 1}</span> ${e(section.title)}</h4>
 ${equal ? `<p class="both">${sideMark('A')}${sideMark('B')}${t('Same reading', '本段文字一致', '本段文字相同')}</p><p>${e(section.text)}</p>` : ''}
 <div class="split">${sides.map(({ s, part }) => `<section><h5>${sideMark(s.side)} ${w.side} ${s.side}</h5>${equal ? '' : `${part.title === section.title ? '' : `<b>${e(part.title)}</b>`}<p>${e(part.text)}</p>`}${sourceNote(w, part)}</section>`).join('')}</div></article>`
   })
   .join('')}</section>`
}

function termReview(w, report) {
  if (!report.termReview) return ''
  const { t } = w
  const { title, note, scope, rows } = report.termReview
  const pair = (p) => e(p.year) + ' ' + e(p.month)
  const one = (r) => `<section class="term-row" data-check="${r.different.length ? 'compare' : 'agree'}">
 <h4>${sideMark(r.side)} ${e(r.edge.name)} · ${e(r.position)}</h4>
 <div class="term-pairs">
 <p>${t('Chart used here', '本报告用盘', '本報告採用的命盤')}<strong>${pair(r.chart)}</strong><time>${e(r.chartClock)}</time></p>
 <p>${t('At the birth instant', '按出生瞬间查表', '依出生時刻查表')}<strong>${pair(r.atInstant)}</strong><time>${e(r.standard)} UTC+08</time></p>
 </div><p class="term-table">${e(r.edge.name)} · ${e(r.edge.local)} UTC+08 · ${e(r.table)}</p>
 ${r.monthRole ? `<p class="term-role">${e(r.monthRole.test)}</p>` : ''}
 ${r.cycle ? `<details class="term-cycle"${r.cycle.civil ? ' open' : ''}><summary>${e(r.cycle.title)}</summary>${r.cycle.explanation.map((s) => `<p>${e(s)}</p>`).join('')}</details>` : ''}
 </section>`
  return `<aside class="term-review" aria-labelledby="review-title">
  <h3 id="review-title">${e(title)}</h3><p>${e(scope)}</p>
  ${rows.map(one).join('')}
  <p class="term-note">${e(note)}</p></aside>`
}

export function render(w, report, req, sample) {
  const { t } = w
  const name = sample ? w.sample + ' · ' + sample : w.custom
  return `<div class="answer ${report.sides.length === 1 ? 'solo' : ''}">
 <header class="verdict">
 <div class="cap"><span class="stamp">${e(name)}</span><span>${w.topics[topicIds.indexOf(report.topic)]}</span></div>
 <h2 tabindex="-1" id="question">${e(report.question)}</h2>
${termReview(w, report)}
 <p class="summary">${e(report.summary)}</p>
 <div class="sides">${report.sides.map((s) => `<p>${sideMark(s.side)}<span>${e(line(w, s.clocks))}</span></p>`).join('')}</div>
 ${shortcuts(w, report)}
 </header>
 <section class="scene"><h3>${t('Start with one memory', '从一件小事开始', '從一件小事開始')}</h3>
 <div class="split">${report.sides.map((s) => `<section><h4>${sideMark(s.side)}${w.side} ${s.side}</h4><p>${e(s.finding)}</p><aside><b>${t('Another possibility', '另一种可能', '另一種可能')}</b><p>${e(s.alternative)}</p></aside></section>`).join('')}</div>
 </section>
 ${crosscheck(w, report)}
 ${readings(w, report)}
 <section id="checks" class="checks"><h3>${t('What can you verify?', '拿什么来核对？', '可以怎麼核對？')}</h3>${list(report.checks, 'ol')}</section>
 <section id="clock-notes" class="clocknotes">
 <h3>${w.scope}</h3>${list(report.scope)}
 <details><summary>${icon('clock')}${t('Clocks, dates and conventions', '时钟、日期与计算规则', '時鐘、日期與計算規則')}</summary>
 <div class="split">${report.sides.map((s) => clock(w, s, s.side === 'A' ? req.left : req.right)).join('')}</div></details>
 </section></div>`
}

export function actions(w) {
  const { t } = w
  return `<div id="actions" hidden>
 <h3>${w.download}</h3>
 <p>${t('Review the dates, times and chart details before sharing a file.', '文件含有时间和盘面细节，分享前请检查。', '檔案內含時間和命盤細節，分享前請確認。')}</p>
 <div class="buttons">
 <button type="button" data-save="md" class="primary">${icon('save')}Markdown</button>
 <button type="button" data-save="json">${icon('save')}JSON</button>
 <button type="button" id="copy">${icon('copy')}${t('Copy text', '复制文字', '複製文字')}</button>
 <button type="button" id="print">${icon('print')}${w.printable}</button>
 </div><p role="status" id="copyStatus"></p>
 <textarea readonly id="manual" aria-label="${t('Select and copy', '选中复制', '選取並複製')}" hidden></textarea>
 </div>`
}
