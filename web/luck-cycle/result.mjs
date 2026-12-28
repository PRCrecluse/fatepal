import { esc as e, cycle, role, stamp, offsetText, preset } from './model.mjs'
import { headline, errorText, duration } from './words.mjs'
import { icon } from './input.mjs'

const letter = (s) => `<span class="letter">${e(s)}</span>`
const labeledTime = (s) => `<time datetime="${e(s.replace(' ', 'T'))}"><span>${e(s.slice(0, 10))}</span> <span>${e(s.slice(11))}</span></time>`
const json = (x) => `<pre tabindex="0">${e(JSON.stringify(x, null, 2))}</pre>`
const fields = (entries) => `<dl>${entries.map(([key, value]) => `<div><dt>${e(key)}</dt><dd>${e(value)}</dd></div>`).join('')}</dl>`
const offset = (n) => 'UTC' + offsetText(n)
const iso = (s) => s.replace('T', ' ').replace('.000Z', 'Z')
const goTo = (s, name) => `<button type="button" class="link live" data-at="${e(s)}">${e(name)}${icon('arrow')}</button>`

export function starName(w, v) {
  const names = {
    比肩: ['Peer', '比肩'], 劫财: ['Rob Wealth', '劫財'], 食神: ['Eating God', '食神'],
    伤官: ['Hurting Officer', '傷官'], 偏财: ['Indirect Wealth', '偏財'], 正财: ['Direct Wealth', '正財'],
    七杀: ['Seven Killings', '七殺'], 正官: ['Direct Officer', '正官'],
    偏印: ['Indirect Resource', '偏印'], 正印: ['Direct Resource', '正印'],
  }
  const x = names[v]
  return x ? w.t(x[0], v, x[1]) : v
}

export function timingFields(w, side) {
  const { t } = w, { input: v, r } = side
  const opts = [v.solar ? w.solar : w.civil, v.midnight ? '00:00' : '23:00']
  const out = [
    [w.birth, v.date + ' ' + v.time + ' ' + offset(v.offset)],
    [t('Chart setting · clock · day starts', '排盘性别 · 取时 · 换日', '排盤性別 · 取時 · 換日'),
      [v.gender === 'female' ? w.f : w.m, ...opts].join(' · ')],
    [t('Longitude · latitude', '经度 · 纬度', '經度 · 緯度'), v.longitude + '° · ' + v.latitude + '°'],
    [t('Zone check', '时区检查', '時區檢查'), r.zoneCheck ? v.timeZone + ' · ' +
      (r.zoneCheck.occurrence ?? '—') + '/' + r.zoneCheck.count : t('Offset only', '仅数值偏移', '僅數值偏移')],
  ]
  if (r.clock) out.push(
    [t('Birth instant', '出生瞬时', '出生瞬時'), iso(r.clock.instant)],
    [w.time, iso(r.clock.baziClock)],
    [t('Four Pillars', '四柱'), r.pillars],
    [t('Year · month at chart time', '排盘钟年柱 · 月柱', '排盤時鐘年柱 · 月柱'), r.clock.chartTerms.year + ' · ' + r.clock.chartTerms.month],
    [t('Year · month at the instant', '瞬时查表年柱 · 月柱', '瞬時查表年柱 · 月柱'), r.clock.atInstant.year + ' · ' + r.clock.atInstant.month],
  )
  if (r.daYun) {
    const d = r.daYun, h = d.startOffset, s = r.receipt
    const values = [h.years, h.months, h.days, h.hours]
    const names = t(['y', 'mo', 'd', 'h'], ['年', '月', '日', '小时'], ['年', '月', '日', '小時'])
    const jie = d.isForward ? t('Next jie', '后一个节', '下一個節') : t('Previous jie', '前一个节', '上一個節')
    out.push(
      [w.direction, d.isForward ? w.forward : w.reverse],
      [jie + ' · UTC', s.jieName + ' ' + iso(s.jieUtc)],
      [t('Interval in seconds', '距节秒数', '距節秒數'), s.intervalSeconds],
      [t('Symbolic offset', '折算偏移', '折算偏移'), values.map((x, j) => x + names[j]).join(' ')],
      [t('Unused seconds', '余秒', '餘秒'), s.sourceRemainderSeconds],
      [w.firstTime, d.startDate], [w.age, d.startAge], [w.completed, r.ages.completedAnniversaries],
    )
  } else out.push([w.unavailable, r.reason])
  return out
}

export const timelineName = (w, r, entry) => {
  if (!entry) return w.unavailable
  const c = cycle(r, entry.cycleIndex)
  return c ? c.ganZhi + ' · ' + w.t('#', '第 ') + c.index + w.t('', ' 运', ' 運') : w.phases[entry.phase]
}
export const yearName = (w, r) => cycle(r, r.yearCycleIndex)?.ganZhi ??
  (r.daYun ? w.t('Outside rows', '年份栏外', '年份欄外') : w.unavailable)

function startCard(w, { id, input, r }) {
  const d = r.daYun
  const tag = `<div class="record">${letter(id)}<span>${e(input.date)} · ${e(input.time)} · ${offset(input.offset)}</span></div>`
  if (!d) return `<article class="start" data-card="${id}">${tag}<h3>${w.unavailable}</h3><p>${e(errorText(w, r.reason))}</p>
  ${r.clock ? `<p>${w.time} ${r.clock.chartTerms.year} ${r.clock.chartTerms.month} · UTC+08 ${r.clock.atInstant.year} ${r.clock.atInstant.month}</p>` : ''}
  <code>${e(r.reason)}</code></article>`
  const first = d.cycles[0]
  return `<article class="start" data-card="${id}">
${tag}
<div class="big"><span class="han">${first.ganZhi}</span><span>${w.first} · ${d.isForward ? w.forward : w.reverse}</span></div>
<div class="onset-date">${labeledTime(d.startDate)}</div>
<div class="age"><span>${w.age} <strong>${d.startAge}</strong></span> <span>${w.completed} <strong>${r.ages.completedAnniversaries}</strong></span></div>
</article>`
}

export function pointSummary(w, doc) {
  const { t } = w, { comparison: c, rows, sides } = doc
  if (c) {
    const differing = rows.find((r) => r.entries[0].phase !== r.entries[1].phase ||
      r.entries[0].cycleIndex !== r.entries[1].cycleIndex)
    if (differing) {
      const row = differing
      return row.from + ' · ' + row.entries.map((s, i) =>
        sides[i].id + ' ' + timelineName(w, sides[i].r, s)).join('  /  ')
    }
    const comparable = sides[0].r.pillars === sides[1].r.pillars
    if (!c.sameTenGods) return t('The Ten Gods differ. Check the day pillar and the cycle rows.',
      '两组十神不同，可核对日柱和各步大运。', '兩組十神不同，請核對日柱與各步大運。')
    if (comparable && !c.sameOnset && sides[0].r.receipt.intervalSeconds === sides[1].r.receipt.intervalSeconds)
      return t('The pillars and the term intervals agree. Different birth clock labels move the nominal onset.',
        '两组四柱与距节秒数相同，出生钟表时间不同，名义起运时点随之变化。',
        '兩組四柱及距節秒數相同，出生鐘錶時間不同，名義起運時間也跟著改變。')
    if (comparable && !c.sameOnset) return t('The Four Pillars agree. The interval to the selected solar term changes.',
      '两组四柱相同，出生瞬时与所取节令的间隔不同。', '兩組四柱相同，出生瞬時與所取節令的間隔不同。')
    return (comparable ? t('Same Four Pillars', '四柱相同') : t('Different Four Pillars', '四柱不同')) +
      ' · ' + (c.sameSequence ? t('same cycle sequence', '大运顺序相同', '大運順序相同') : t('different cycle sequence', '大运顺序不同', '大運順序不同'))
  }
  if (sides.length > 1) return t('A two-sided comparison requires two calculated onsets.',
    '须两侧都有可用起运时点才能比较。', '須兩側都有可用的起運時間才能比較。')
  if (!rows.length) return t('Check the recorded time and clock settings.', '请核对原始时间和取时设置。', '請核對原始時間及取時設定。')
  const r = sides[0].r
  return r.pillars + ' · ' + w.years + ' ' + yearName(w, r)
}

const switchData = (w, doc) => {
  const { t } = w
  return [
    [t('Onset', '起运时点', '起運時間'), doc.comparison.sameOnset],
    [w.direction, doc.comparison.sameDirection], [w.age, doc.comparison.sameYearAge],
    [t('Cycle sequence', '运序', '運序'), doc.comparison.sameSequence],
    [t('Ten Gods', '十神'), doc.comparison.sameTenGods],
  ]
}
function hero(w, doc) {
  const { t } = w
  const ex = doc.req.id
  const original = ex && preset(ex).query
  const label = original && ['year','date','time','termOffset'].every((k) => original[k] === doc.req.query[k])
  const title = !ex ? w.custom : label ? w.sample + ' · ' + w.sampleName(ex) :
    w.sample + (ex.startsWith('FP') ? ' · ' + ex : '') + ' · ' + t('Adjusted period', '已调整查询', '已調整查詢')
  return `<section class="answer" aria-labelledby="answer">
<p class="tagline">${icon('clock')}${e(title)}</p>
<h2 id="answer" tabindex="-1">${e(headline(w, doc))}</h2><p class="finding">${e(pointSummary(w, doc))}</p>
<div class="cards">${doc.sides.map((s) => startCard(w, s)).join('')}</div>
<p class="caption">${doc.comparison && doc.sides[0].input.offset !== doc.sides[1].input.offset ?
    t('The comparison uses local date labels on both sides, without converting them to UTC. ',
      '两侧按当地名义日期比较先后，未换算到 UTC。', '兩側依當地名義日期比較先後，未換算為 UTC。') : ''}${w.ages}</p>
${doc.comparison ? `<div class="verdicts">${switchData(w, doc).map(([label, same]) =>
    `<span>${label} <b${same ? '' : ' class="contrast"'}>${same ? w.same : w.changed}</b></span>`).join('')}</div>` : ''}
</section>`
}

function warning(w, doc) {
  const { t } = w
  return doc.sides.map(({ id, r }) => {
    const b = r.clock?.birthMinute, j = b?.insideJie
    if (j) return `<aside class="warning" data-interior="${id}"><b>${id} · ${e(j.jieName)} · ${e(iso(j.jieUtc))} · +${j.intervalSeconds} ${t('s', '秒')}</b>
<p>${w.note} ${w.warn}</p></aside>`
    if (b?.status === 'CHECK_UNAVAILABLE') return `<p class="warning">${id} · ${errorText(w, 'TERM_LOOKUP_UNAVAILABLE')}</p>`
    return ''
  }).join('')
}

// Equal-length display units use the nominal calendar. Very short intervals
// remain exact in text even if their width is below one screen pixel.
function ribbon(w, doc) {
  if (doc.rows.length < 2) return ''
  const { q, spring } = doc
  const x = (s) => (stamp(s) - stamp(q.from)) / (stamp(q.until) - stamp(q.from)) * 1000
  const p = x(spring.at)
  const lines = doc.sides.map(({ id }, side) => {
    const bars = doc.rows.map((r) => {
      const v = r.entries[side]
      const bg = v?.cycleIndex ? (v.cycleIndex % 2 ? '#167562' : '#805928') : v ? '#dfe6dc' : '#eee9df'
      return `<rect x="${x(r.from)}" y="1" width="${x(r.until)-x(r.from)}" height="10" fill="${bg}"/>`
    }).join('')
    return `<div>${id}<svg viewBox="0 0 1000 12" preserveAspectRatio="none" aria-hidden="true">${bars}${p >= 0 && p < 1000 ? `<path d="M${p} 0v12" stroke="#b15416" stroke-width="2" vector-effect="non-scaling-stroke"/>` : ''}</svg></div>`
  }).join('')
  return `<div class="ribbon" aria-hidden="true">${lines}</div>
<p class="quiet key">${w.t('Pale areas have no cycle. Colors alternate by cycle.', '浅色段未分配大运。深色按步交替。', '淺色段未分配大運。深色依步交替。')} ${p >= 0 && p < 1000 ? w.t('The vertical line marks Li Chun.', '竖线为立春。', '直線標示立春。') : ''}</p>`
}

function occurrenceList(w, id, entry, unique) {
  const { t } = w
  if (!entry?.interactions) return `<article>${letter(id)} ${entry ? w.phases[entry.phase] : w.unavailable}</article>`
  const list = entry.interactions.map((x) => {
    const text = x.pillars.map((p, j) => w.roles[p] + ' ' + x.branches[j]).join(' · ')
    const special = unique?.includes(x.id)
    return `<li data-role="${role(x)}"><strong>${e(w.types[x.type] || x.type)}</strong> ${e(text)}
      ${special ? `<small>${t('Only in ', '仅见于 ', '僅見於 ') + id}</small>` : ''}<code>${e(x.id)}</code></li>`
  }).join('')
  const totals = Object.entries(entry.counts).map(([role, n]) => `<span>${w.groups[role]} <b>${n}</b></span>`).join(' ')
  return `<article><h4>${letter(id)}${w.relations} · ${entry.interactions.length}</h4><p class="totals">${totals}</p>
<ol class="occurrences">${list}</ol>
<details class="raw"><summary>${w.raw} · MCP</summary><code>detect_bazi_interactions</code>${json(entry.interactionInput)}${json(entry.interactions)}</details></article>`
}

function interval(w, doc, row, j) {
  const { t } = w
  const changed = row.entries.length > 1 && row.entries.every(Boolean) &&
    (row.entries[0].phase !== row.entries[1].phase ||
    timelineName(w, doc.sides[0].r, row.entries[0]) !== timelineName(w, doc.sides[1].r, row.entries[1]))
  const items = row.entries.map((v, i) => {
    const { r, id } = doc.sides[i]
    const label = timelineName(w, r, v)
    return `<span class="phase${v?.cycleIndex ? ' active' : ''}"><small>${id} </small>${e(label)}</span>`
  }).join('')
  const flags = []
  if (doc.spring.at === row.from) flags.push(w.terms)
  for (const s of doc.sides) {
    for (const b of s.r.boundaries.filter((b) => b.at === row.from)) {
      flags.push(s.id + ' ' + ({
        BIRTH:t('birth','出生'), ENGINE_FIRST_ONSET:t('onset','起运','起運'),
        DERIVED_ANNIVERSARY:t('derived anniversary','推算周年','推算週年'), DERIVED_LIMIT:t('end of range','范围结束','範圍結束'),
      })[b.source])
    }
  }
  const sections = row.entries.map((s, i) => occurrenceList(w, doc.sides[i].id, s, i ? row.rightOnly : row.leftOnly)).join('')
  const active = row.entries.some((v) => v?.cycleIndex)
  const split = row.entries.flatMap((v, i) => v?.yearLabelMatches === false ? [doc.sides[i].id] : [])
  const note = split.length ? '<p class="split">' + split.join(' · ') + ' · ' +
    t('The year row and the cycle at this time differ. Check the dated boundaries below.',
      '此时大运与年份栏不同，可对照下方九步大运的具体分界。',
      '此時的大運與年份欄不同，請比對下方九步大運標示的分界。') + '</p>' : ''
  return `<details class="span-row${changed ? ' divergent' : ''}" data-row="${j}">
<summary><span class="span-time">${labeledTime(row.from)}${flags.length ? `<em>${flags.join(' · ')}</em>` : ''}</span>
<span class="ganzhi" aria-label="${w.annual} ${e(row.annual)}"><small>${w.annual} </small>${e(row.annual)}</span>${items}${icon('down')}</summary>
<div class="span-body">
${note}<p>${t('Until', '截至', '至')} <b>${labeledTime(row.until)}</b> ${t('(excluded)', '（不含）')} · ${duration(w, (stamp(row.until)-stamp(row.from))/1000)}</p>
${goTo(row.from, t('Inspect this second', '查看这一秒', '查看這一秒'))}
${active ? `<p class="quiet">${t('Branches stay distinct by role. Cycle only and annual only exclude occurrences involving both. Counts do not measure strength or imply transformation.',
'地支按角色保留。含运支与含流年支两组均不含运年同现的记录。数量不表示强弱或合化。',
'地支按角色分列。含運支與含流年支兩組都不含運年同現的紀錄。筆數無法判斷強弱或合化。')}</p>` : ''}
<div class="occ-pair">${sections}</div></div></details>`
}
function timeline(w, doc) {
  const { t } = w, { q, spring: s } = doc
  if (!s) return ''
  const label = doc.sides.map(({ id, r }) => id + ' ' + yearName(w, r)).join(' · ')
  const check = s.at >= q.from && s.at < q.until
  return `<section class="panel timeline" id="timeline"><div class="topline">
<h2>${w.timeline}</h2><span class="chip">${w.years} ${q.year} · ${e(label)}</span></div>
<p class="range">${labeledTime(q.from)} <span aria-hidden="true">→</span> ${labeledTime(q.until)}</p>
<p class="quiet">${w.dates}</p>
<p class="quiet">${t('Start included, end excluded. Open a row for its boundaries and branch roles.',
'时段含起点，不含终点。展开一行查看区间与地支角色。', '時段含起點，不含終點。展開可查區間與地支角色。')}</p>
${ribbon(w, doc)}
<div class="intervals ${doc.sides.length === 1 ? 'single' : ''}">
<div class="head-row"><span>${t('Starts at', '分段起点', '分段起點')}</span><span>${w.annual}</span>
${doc.sides.map(({ id }) => `<span>${id} · ${w.luck}</span>`).join('')}</div>
${doc.rows.map((row, i) => interval(w, doc, row, i)).join('')}
</div>
<p class="calendar-note">${w.calendar}</p>
<details class="guide term-detail"><summary>${w.terms} · ${q.year} · ${s.before} → ${s.after} · ${offset(q.termOffset)}</summary>
${fields([[t('Term table · UTC+08:00', '节气表 · UTC+08:00', '節氣表 · UTC+08:00'), s.tableTime],
    ['UTC', iso(s.utc)], [offset(q.termOffset), s.at]])}
<p>${w.timeBasis} ${check ? '' : t('This term falls outside the selection.', '立春在本次查询时段之外。', '立春在本次查詢時段之外。')}</p>
${goTo(s.at, t('Check Li Chun', '查立春这一秒', '查立春這一秒'))}</details></section>`
}

function cycles(w, { id, r }) {
  const { t } = w, d = r.daYun
  if (!d) return `<article>${letter(id)} ${w.unavailable}</article>`
  const items = d.cycles.map((c, i) => {
    const at = r.boundaries[i + 1].at
    const type = i ? t('Derived', '推算') : t('Onset', '首运', '首運')
    return `<li data-cycle="${c.index}"${c.index === r.yearCycleIndex ? ' class="marked"' : ''}>
<div class="label-year"><b>${c.index} · ${c.ganZhi}</b><span>${c.startYear}–${c.endYear}</span><span>${w.age} ${c.startAge}–${c.endAge}</span></div>
<div>${e(starName(w, c.stemTenGod))} · ${e(starName(w, c.branchTenGod))}</div>
<div class="go">${type} ${labeledTime(at)}
<button type="button" class="live" data-at="${e(at)}" aria-label="${e(t('Check start', '查看起点', '查看起點') + ' ' + id + ' ' + at)}">${icon('arrow')}</button></div>
</li>`
  }).join('')
  return `<article><h3>${letter(id)} ${d.isForward ? w.forward : w.reverse} · ${t('Day Master', '日主')} ${e(r.dayMaster)}</h3>
<ol class="cycles">${items}</ol><p class="quiet">${t('Derived limit', '推算终点', '推算終點')} · ${labeledTime(r.boundaries.at(-1).at)}</p>
<details class="raw"><summary>${w.raw} · daYun.cycles</summary>${json(d.cycles)}</details></article>`
}
function details(w, doc) {
  const { t } = w
  const panels = doc.sides.map((s) => {
    const { id, r } = s
    return `<article><h3>${letter(id)}<span class="pillars">${e(r.pillars || w.unavailable)}</span></h3>
${fields(timingFields(w, s))}
<details class="raw"><summary>${w.raw} · DAYUN_SECOND_V2</summary>
<code>systems.bazi.chart.daYun.timing</code>${json(r.receipt ?? { reason:r.reason })}
${r.daYun ? json({ startOffset:r.daYun.startOffset, startAge:r.daYun.startAge, startDate:r.daYun.startDate }) : ''}</details>
</article>`
  }).join('')
  return `<section class="panel evidence" id="proof"><h2>${w.proof}</h2>
<p>${w.conversion} ${w.note}</p>
<div class="cards proof-grid">${panels}</div></section>
${doc.spring ? `<section class="panel sequence" id="cycles"><h2>${w.sequence}</h2>
<p>${t('Each row gives the engine years and year differences, then the Ten Gods for the stem and the branch’s main qi. Shading marks the selected year row. Arrows query the displayed onset or derived time.',
'各步先列引擎年份与年份差，再列天干、地支本气的十神。底色标出查询年对应的年份行。可用箭头查首运或推算的分界秒。',
'各步先列引擎年份與年份差，再列天干、地支本氣的十神。底色標示查詢年對應的年表列。可用箭頭查首次起運或推算的分界秒。')}</p>
<div class="cards proof-grid">${doc.sides.map((s) => cycles(w, s)).join('')}</div></section>` : ''}`
}

export function result(w, doc) {
  const { t } = w
  return `${hero(w, doc)}${warning(w, doc)}
<nav class="links" aria-label="${t('Result sections', '结果导航', '結果導覽')}">
${doc.spring ? `<a href="#timeline">${w.timeline}</a><a href="#cycles">${w.sequence}</a>` : ''}
<a href="#proof">${w.proof}</a><a href="#methods">${w.methods}</a></nav>
${timeline(w, doc)}${details(w, doc)}
<div class="panel actions live"><p>${w.privacy}</p>
<div><button type="button" id="download">${icon('save')}${w.saved}</button>
<button type="button" id="print">${icon('print')}${t('Print', '打印', '列印')}</button>
<button type="button" id="revise">${icon('edit')}${t('Edit inputs', '修改资料', '修改資料')}</button></div>
<p id="save-status" role="status"></p></div>`
}
