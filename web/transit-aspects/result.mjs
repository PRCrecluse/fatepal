import { esc as e, valueAt, viewIds, transitBodies, natalPoints, transitAngles, matchingRows,
  pageSize, initialFilters, offsetText, utc } from './model.mjs'
import { icon } from './input.mjs'

export const deg = (n,places = 9) => {
  if (n === null) return '—'
  if (n === 0) return '0°'
  if (Math.abs(n) < 10 ** -places) return n.toExponential(3) + '°'
  return String(+n.toFixed(places)) + '°'
}
const plus = (n) => n > 0 ? '+' + deg(n) : deg(n)
const id = (i) => i ? 'B' : 'A'
const letter = (i) => `<span class="letter">${id(i)}</span>`
const json = (v) => `<pre tabindex="0">${e(JSON.stringify(v,null,2))}</pre>`
const coordinate = (x) => x.longitude + '° · ' + x.latitude + '°'
const fields = (list) => `<dl>${list.map(([k,v]) => `<div><dt>${e(k)}</dt><dd>${e(v)}</dd></div>`).join('')}</dl>`
export const phase = (w,r) => r.phase ? w.views[r.phase] : w.outside
const utcDisplay = (source) => utc(source.instant)
const position = (w,r) => w.aspects[r.type] + ' · ' + deg(r.angleDeg)
const birthLabel = (s) => s.input.datetime.slice(0,16).replace('T',' ') + ' UTC' + s.input.datetime.slice(-6)
const phaseText = (w,x) => x.entries.map((r,i) => id(i) + ' ' + phase(w,r)).join('  /  ')

export function titleOf(w,x) {
  const a = w.planets[x.transit], b = w.planets[x.natal]
  if (x.entries.some((r) => r.type !== x.entries[0].type)) return w.t(
    a + ' and natal ' + b, '行运' + a + '与本命' + b, '行運' + a + '與本命' + b)
  const k = x.entries[0].type
  const en = { conjunction:'conjunct',sextile:'sextile',square:'square',trine:'trine',opposition:'opposite' }[k]
  const zh = { conjunction:'合',sextile:'六合',square:'刑',trine:'拱',opposition:'对冲' }[k]
  return w.t(a + ' ' + en + ' natal ' + b,
    '行运' + a + zh + '本命' + b, '行運' + a + (k === 'opposition' ? '對沖' : zh) + '本命' + b)
}

export function counts(w,d) {
  const summaries = d.docs.map((s,i) => [id(i) + ' · ' + w.inOrb,s.counts.inOrb + ' / ' + s.counts.pairs])
  const c = d.output.comparison
  if (c) summaries.push(
    [w.t('Shared contacts','共同相位','共同相位'),c.shared.length],
    [w.t('Phase changes','状态不同','狀態不同'),c.phaseChanges.length],
  )
  return summaries
}

function scale(x) {
  const max = Math.max(1e-8,...x.entries.map((r) => r.deviationDeg)) * 1.2
  const factor = 10 ** Math.floor(Math.log10(max))
  return [1,2,5,10].map((v) => v * factor).find((n) => n >= max)
}

function gauge(w,r,span,orb) {
  const point = +(150 + 128 * (r.signedErrorDeg || 0) / span).toFixed(4)
  const limit = 128 * orb / span
  const head = r.motion === 'direct' ? 1 : r.motion === 'retrograde' ? -1 : 0
  const fill = r.inOrb ? '#ffda97' : '#d6e4df'
  const arrow = head ? `<path transform="translate(${point} 16) scale(${head} 1)" d="M8 0h15l-5-5m5 5-5 5" stroke="${fill}" stroke-width="2" stroke-linecap="round"/>` : ''
  const markers = orb > 0 && orb <= span ? `<path d="M${150-limit} 9v14M${150+limit} 9v14" stroke="#e8b66d" opacity=".9" stroke-width="2"/>` : ''
  return `<div class="gauge" aria-hidden="true"><svg viewBox="0 0 300 32" fill="none" width="300" height="32">
<path d="M22 16H278M22 12v8M86 12v8M214 12v8M278 12v8" stroke="#a5c5b7"/>
<path d="M150 2v28" stroke="#f2f4e7" stroke-width="1.5" stroke-dasharray="2 2"/>${markers}
<circle cx="${point}" cy="16" r="5.6" fill="${fill}" stroke="#15493d" stroke-width="1.6"/>${arrow}</svg>
<div><span>−${deg(span)}</span><span>0°</span><span>+${deg(span)}</span></div></div>
<div class="motion"><span>${w.motions[r.motion]}</span><span>${w.trend[r.trend]}</span></div>`
}

function card(w,d,x,r,i) {
  const { t } = w, n = d.docs[i].natal
  const sign = t('Signed error','有向偏差','帶正負號的偏差')
  return `<article class="start" data-card="${id(i)}">
<div class="record">${letter(i)}<span>${e(birthLabel(n))}</span></div>
<div class="phase"><strong>${phase(w,r)}</strong><span>${position(w,r)}</span></div>
<div class="deviation"><span>${w.deviation}</span><b>${deg(r.deviationDeg)}</b></div>
${gauge(w,r,scale(x),d.request.query.orb)}
<div class="off"><span>${sign} ${plus(r.signedErrorDeg)}</span><span>${w.margin} ${plus(r.marginDeg)}</span></div>
</article>`
}

export function incident(w,d,x) {
  const { t } = w
  if (d.docs.length === 1) return phase(w,x.entries[0]) + ' · ' + w.deviation + ' ' + deg(x.score)
  if (x.changed) return phaseText(w,x) + ' · ' + t('Same contact, different phase',
    '同一个相位，状态不同','同一個相位，狀態不同')
  if (x.only) return t('Only ','只有 ') + (x.entries[0].inOrb ? 'A' : 'B') + t(' is in orb',' 在容许度内',' 在容許度內')
  return phaseText(w,x)
}

export function feature(w,d,pin) {
  const { t } = w
  const x = d.rows.find((v) => v.key === pin)
  const q = d.request.query
  const before = d.docs.flatMap((s,i) => s.targetRelation === 'before' ? [id(i)] : [])
  const source = d.request.id ? w.sample : w.custom
  const strip = x.entries.some((r) => Math.abs(r.marginDeg) < 0.0001)
  const event = x.entries.some((r) => r.deviationDeg < 0.0001)
  const notice = !strip && !event ? '' : `<p class="near">${strip ?
    t('Near the orb limit. The displayed digits can hide a change of membership.',
      '接近容许度边界。显示值可能相同，命中状态仍会变。','接近容許度邊界。顯示值可能相同，判定仍會改變。') :
    t('Very close to the ideal angle in the model. Do not infer a precise observed crossing.',
      '模型数值接近精确相位，不能据此确定真实过点秒数。','模型數值接近精確相位，無法據此確定實際通過的秒數。')}</p>`
  return `<section class="answer" aria-labelledby="answer" data-pinned="${e(pin)}">
<div class="tagline">${icon('clock')}${source} · ${w.target} ${e(q.date)} ${e(q.time)} UTC${offsetText(q.offset)} · ${w.orb} ${deg(q.orb)}</div>
<h2 id="answer" tabindex="-1">${e(titleOf(w,x))}</h2>
<p class="finding">${e(incident(w,d,x))}</p>
<div class="cards">${x.entries.map((r,i) => card(w,d,x,r,i)).join('')}</div>
<p class="caption">${t('The center is exact. Each dot shows signed error. The arrow follows the moving body. Both ends rescale with the selection.',
  '中线为精确相位，圆点表示有向偏差，箭头表示运行方向。刻度随选择调整。',
  '中線是精確相位，圓點標出帶正負號的偏差，箭頭表示運行方向。刻度隨選取項目調整。')}
${q.orb > 0 && q.orb <= scale(x) ? t('Gold ticks mark the orb limit.','金色刻线为容许度边界。','金色刻線為容許度邊界。') : ''}</p>
${notice}
<div class="verdicts">${counts(w,d).map(([name,value]) => `<div><span>${name}</span><b>${value}</b></div>`).join('')}</div>
</section>
${before.length ? `<div class="warning">${before.join(' · ')} · ${t('The target precedes birth. Read this as an angular check only.',
  '查询早于出生，仅供核对角距。','查詢時間早於出生，僅供驗算角距。')}</div>` : ''}
<nav class="links" aria-label="${w.focus}"><a href="#explore">${w.explore}</a><a href="#proof">${w.proof}</a><a href="#passes">${t('Five passes','五次过点','五次通過')}</a><a href="#methods">${w.methods}</a></nav>`
}

export function evidence(w,d,i,r) {
  const { t } = w, doc = d.docs[i]
  const [moving,fixed] = r.refs.map((path) => valueAt(doc,path))
  const zone = (s) => s.zone ? s.zone.timeZone + ' · ' + s.zone.occurrence + '/' + s.zone.count :
    t('Offset only','仅数值偏移','僅數值偏移')
  const perDay = (x) => x === null ? '—' : plus(x) + '/' + w.day
  const sign = t('Signed error','有向偏差','帶正負號的偏差')
  return [
    [w.birth,utcDisplay(doc.natal)], [t('Birth zone','出生时区','出生時區'),zone(doc.natal)],
    [t('Longitude · latitude','经度 · 纬度','經度 · 緯度'),coordinate(doc.natal.input)],
    [w.target,utcDisplay(doc.transit)], [t('Target zone','查询时区','查詢時區'),zone(doc.transit)],
    [w.moving + ' · ' + w.planets[r.transit],deg(moving)], [w.natal + ' · ' + w.planets[r.natal],deg(fixed)],
    [w.separation,deg(r.separationDeg)], [w.type,position(w,r)], [w.deviation,deg(r.deviationDeg)],
    [sign,plus(r.signedErrorDeg)], [w.orb,deg(doc.selection.orb)], [w.margin,plus(r.marginDeg)],
    [w.speed,perDay(r.speedDegPerDay)], [w.rate,perDay(r.orbRateDegPerDay)], [w.phase,phase(w,r)],
  ]
}

export function proof(w,d,pin) {
  const { t } = w
  const x = d.rows.find((v) => v.key === pin)
  const bodies = x.entries.map((r,i) => {
    const { natal,transit } = d.docs[i]
    const raw = { natalInput:natal.input,transitInput:transit.input,
      values:Object.fromEntries(r.refs.map((p) => [p,valueAt(d.docs[i],p)])),row:r }
    return `<article><h3>${letter(i)} ${position(w,r)}</h3>${fields(evidence(w,d,i,r))}
<details class="raw"><summary>${t('Raw values and paths','原值与路径','原值與路徑')} · JSON</summary><code>${e(r.id)}</code>${json(raw)}</details></article>`
  }).join('')
  return `<section class="panel evidence" id="proof">
<h2>${w.proof}</h2>
<p>${e(titleOf(w,x))} · ${w.convention}</p>
<p>${w.directions}</p>
<div class="cards proof-grid">${bodies}</div>
<p class="quiet">${t('Margin equals the orb limit minus deviation. A negative margin is outside the limit. Signed error identifies the side of the ideal angle. The rate is omitted at numerical equality or a station.',
  '余量为容许度减偏差，负数表示超出范围。有向偏差标明在哪一侧。数值完全相等或处于留时，不列变化率。',
  '餘量為容許度減去偏差，負數代表超出範圍。偏差的正負號標示在哪一側。數值完全相等或處於留時，不列變化率。')}</p>
<p class="quiet">${t('The two input objects replay the raw positions in OpenFate’s local calculate_western_natal_chart tool. Paths start inside each single result. The saved comparison uses left and right.',
  '两份输入可在 OpenFate 本地工具 calculate_western_natal_chart 复算原始位置。路径从单侧结果开始，双侧导出分别从 left 和 right 开始。',
  '兩份輸入可在 OpenFate 本機工具 calculate_western_natal_chart 驗算原始位置。路徑從單側結果開始，雙側匯出分別從 left 和 right 開始。')}</p>
</section>`
}

const select = (key,name,pairs) => `<label for="f-${key}">${name}<select id="f-${key}" data-filter="${key}">${pairs.map(([id,text]) =>
  `<option value="${id}">${e(text)}</option>`).join('')}</select></label>`

export function rowText(w,r) {
  return [w.aspects[r.type], phase(w,r), deg(r.deviationDeg)].join(' · ')
}
function item(w,x,pin,live) {
  const name = w.planets[x.transit] + ' → ' + w.planets[x.natal]
  const cells = x.entries.map((r,i) =>
    `<span class="cell ${r.inOrb ? 'hit' : 'miss'}"><small>${id(i)} </small><span>${w.aspects[r.type]} · ${phase(w,r)}</span><b>${deg(r.deviationDeg)}</b></span>`).join('')
  const content = `<span class="pair-title">${e(name)}</span>${cells}`
  if (!live) return `<li class="pair-row">${content}</li>`
  return `<li><button type="button" class="pair-row" data-pin="${e(x.key)}" aria-pressed="${x.key === pin}">${content}${icon('arrow')}</button></li>`
}

export function listView(w,d,filters,pin,index,live = true) {
  const { t } = w
  const rows = matchingRows(d,filters)
  const pages = Math.ceil(rows.length / pageSize)
  const page = Math.max(0,Math.min(index,pages-1))
  const shown = live ? rows.slice(page*pageSize,(page+1)*pageSize) : rows
  const label = rows.length + ' / ' + d.rows.length + ' ' + w.count
  const className = 'items' + (d.docs.length === 1 ? ' solo' : '')
  const pager = pages > 1 && live ? `<div class="pager">
<button type="button" data-page="-1" ${page === 0 ? 'disabled' : ''}>${icon('back')}${t('Previous','上一页','上一頁')}</button>
<span>${page+1} / ${pages}</span>
<button type="button" data-page="1" ${page + 1 === pages ? 'disabled' : ''}>${t('Next','下一页','下一頁')}${icon('next')}</button></div>` : ''
  const empty = rows.length ? '' : `<p class="empty">${t('No pairs match. Try all pairs or remove a filter.',
    '没有符合的组合。可切换到全部组合或清除筛选。','沒有符合的組合。請切換至全部組合或清除篩選。')}</p>`
  return `<div class="list-top"><p tabindex="-1" role="status" id="count">${e(label)}</p>
${live ? `<button type="button" class="link" id="reset-filters">${t('Show all pairs','显示全部组合','顯示全部組合')}</button>` : ''}</div>
${empty}<ol class="${className}">${shown.map((x) => item(w,x,pin,live)).join('')}</ol>${pager}`
}

export function breakdown(w,d) {
  const { t } = w
  const n = (key) => d.rows.filter((r) => r[key]).length
  if (d.docs.length === 1) return ''
  return t('Each pair counts once. Of ' + n('any') + ' pairs in orb on at least one side, ' +
      n('shared') + ' match the same aspect, ' + n('switched') + ' match different aspects and ' +
      n('only') + ' qualify on only one side.',
    '至少一侧命中的 ' + n('any') + ' 组中，' + n('shared') + ' 组相位相同，' + n('switched') +
      ' 组两侧命中不同相位，' + n('only') + ' 组只在一侧命中。每组只计一次。',
    '至少一側符合的 ' + n('any') + ' 組中，' + n('shared') + ' 組相位相同，' + n('switched') +
      ' 組兩側符合不同相位，' + n('only') + ' 組只有一側符合。每組只計一次。')
}

function explorer(w,d,live) {
  const { t } = w, pair = d.docs.length === 2
  const choices = (list,fn) => [['',w.all], ...list.map((k) => [k,fn(k)])]
  return `<section class="panel explore" id="explore"><h2>${w.explore}</h2>
<p>${t('The arrow goes from the moving body to the natal point. The number is the distance from the ideal angle. Rows are ordered by the smallest deviation in each pair.',
  '箭头由行运天体指向本命点。数字是与精确相位的偏差。各组合按最小偏差从小到大排列。',
  '箭頭由行運天體指向本命點。數字是與精確相位的偏差。各組合依最小偏差由小到大排列。')}</p>
${pair ? `<p class="quiet">${breakdown(w,d)}</p>` : ''}
${live ? `<div class="filters">
${select('view',t('Show','查看','檢視'),viewIds(pair).map((v) => [v,w.views[v]]))}
${select('transit',w.moving,choices(transitBodies,(k) => w.planets[k]))}
${select('natal',w.natal,choices(natalPoints,(k) => w.planets[k]))}
${select('type',w.type,choices(Object.keys(transitAngles),(k) => w.aspects[k] + ' ' + deg(transitAngles[k])))}
</div><p class="quiet">${t('Filters narrow the list. Choose a row to update the selected pair and its evidence.',
  '筛选只缩小列表范围。点选一行可更新上方组合和下方原始数值。',
  '篩選只會縮小清單範圍。選取一列可更新上方組合及下方原始數值。')}</p>` : ''}
<div id="list">${listView(w,d,initialFilters(),d.pin,0,live)}</div></section>`
}

export function result(w,d,live = false) {
  const { t } = w
  return `<div id="selected">${feature(w,d,d.pin)}</div>
<p class="quiet precision">${w.precision}</p>
${explorer(w,d,live)}<div id="evidence">${proof(w,d,d.pin)}</div>
<div class="panel actions live"><p>${w.privacy}</p>
<div><button type="button" id="download">${icon('save')}${w.saved}</button>
<button type="button" id="print">${icon('print')}${t('Print','打印','列印')}</button>
<button type="button" id="revise">${icon('edit')}${t('Edit inputs','修改资料','修改資料')}</button></div>
<p id="save-status" role="status"></p></div>`
}
