import { selected,reference,differences,block,pillars,wall,pad,esc as e,offsetText,symbolic } from './model.mjs'
import { icon } from './input.mjs'

function duration(w,n) {
  const units = w.t(['d','h','min','s'],['天','时','分','秒'],['天','時','分','秒'])
  const amount = Math.abs(n)
  return [Math.floor(amount/86400),Math.floor(amount%86400/3600),Math.floor(amount%3600/60),amount%60]
    .map((v,i) => v ? v + (w.i?'':' ') + units[i] : '').filter(Boolean).join(' ')
}
function delta(w,a,b) {
  const { t } = w, diff = differences(a,b)
  if (!b.onset) return b.utc ? w.missing : w.noInstant
  if (!diff || diff.nominal === null) return w.onset
  const n = diff.nominal
  if (n === 0) return t('Same nominal onset','名义起运相同','名義起運相同')
  const d = duration(w,n)
  return n < 0 ? t(`Onset ${d} earlier`,`起运提前 ${d}`,`起運提早 ${d}`) :
    t(`Onset ${d} later`,`起运推迟 ${d}`,`起運延後 ${d}`)
}
export function comparison(w,d) {
  const s = selected(d), a = reference(d)
  return (a ? a.local.slice(11) + ' → ' : '') + s.local.slice(11) + ' · ' + delta(w,a,s)
}
export function skim(w,d) {
  const s = selected(d), a = reference(d)
  return `<div><b>${s.local.slice(11)}</b> → <strong>${s.onset?.startDate ?? (s.utc?w.missing:w.noInstant)}</strong></div>` +
    (a && a.onset && s.onset ? `<small>${w.t('vs','对照','對照')} ${a.local.slice(11)} · ${delta(w,a,s)}</small>` :
      `<small>${s.onset ? w.onset : w.reason(s.reason)}</small>`)
}

export function picked(w,d) {
  const { t } = w, s = selected(d), a = reference(d), o = s.onset
  const caption = d.report.sample ? t('Recorded time','记录时间','紀錄時間') :
    d.request.input.time === s.local.slice(11) ? t('Recorded second','记录秒','紀錄秒數') :
    t('Candidate','候选时刻','候選時間')
  const diff = differences(a,s)
  const yearChange = a?.onset && o && a.onset.startYear !== o.startYear ?
    w.age + ' · ' + a.onset.startYear + ' / ' + a.onset.startAge + ' → ' + o.startYear + ' / ' + o.startAge : ''
  const noReference = d.compare === 'previous' ?
    t('This minute starts here. Choose a reference second to compare.',
      '这是本分钟的起点。可另选一秒作对照。','這是本分鐘的起點。可另選一秒比較。') :
    t('The two selections point to the same second.','两处选中了同一秒。','兩處選取的是同一秒。')
  const note = a && diff.pillars.length ? diff.pillars.map((k) => a.pillars[k] + ' → ' + s.pillars[k]).join(' · ') : ''
  return `<div class="inspect"><div class="birth-label">${caption} <b>${s.local.slice(11)}</b></div>
<div class="four">${s.pillars ? Object.values(s.pillars).map((v,i) =>
  `<span><small>${w.columns[i]}</small><b>${v}</b></span>`).join('') : ''}</div>
<p class="start-label">${o ? w.onset : s.utc ? w.missing : w.noInstant}</p>
${o ? `<div class="start" id="nominal">${o.startDate}</div>
<p class="direction">${o.isForward?w.forward:w.reverse} · ${w.first} ${o.firstCycle} · ${w.age} ${o.startYear} / ${o.startAge}</p>` :
`<p class="why">${w.reason(s.reason)}</p><code>${e(s.reason)}</code>`}
${a ? `<div class="baseline"><p>${t('Compared with','对照','對照')} <b>${a.local.slice(11)}</b></p>
<p>${a.onset ? a.onset.startDate : a.utc ? w.missing : w.noInstant}</p>
${a.onset && o ? `<strong>${delta(w,a,s)}</strong>` : ''}
${note ? `<p>${note}</p>` : ''}
${yearChange ? `<p>${yearChange}</p>` : ''}</div>` :
  d.report.runs ? `<p class="baseline">${noReference}</p>` : ''}
</div>`
}

function shade(r,i) {
  return r.state.status === 'UNAVAILABLE' ? 'blocked' : 'band-' + i%3
}
function matrix(w,d,interactive) {
  const { t } = w
  const { samples,runs } = d.report
  const cells = runs.map((r,i) => samples.slice(r.fromSecond,r.throughSecond+1).map((s) => {
    const checked = s.second === d.pin
    const label = s.local.slice(11) + ' · ' + (s.onset ? w.onset + ' ' + s.onset.startDate : w.reason(s.reason))
    const attr = `class="tick ${shade(r,i)}${s.second===r.fromSecond?' cut':''}" aria-label="${e(label)}"`
    return interactive ?
      `<button type="button" role="radio" ${attr} data-second="${s.second}" aria-checked="${checked}" tabindex="${checked?0:-1}">${pad(s.second)}</button>` :
      `<span ${attr}${checked?' aria-current="true"':''}>${pad(s.second)}</span>`
  }).join('')).join('')
  const labels = runs.map((r,i) => {
    const body = `<span class="swatch ${shade(r,i)}"></span>${block(r.fromSecond,r.throughSecond)}`
    return interactive ? `<button type="button" data-jump="${r.fromSecond}">${body}</button>` : `<span>${body}</span>`
  }).join('')
  const entry = (n) => `<option value="${n}">:${pad(n)}</option>`
  return `<div class="matrix">
<div class="topline"><h3 id="second-label">${t('Birth second','出生秒数','出生秒數')}</h3>
<div class="steppers live"><button type="button" data-move="-1" aria-label="${w.previous}">${icon('back')}</button>
<b id="counter">:${pad(d.pin)}</b><button type="button" data-move="1" aria-label="${w.next}">${icon('next')}</button></div></div>
<div id="skim" aria-hidden="true">${skim(w,d)}</div>
<div id="seconds"${interactive?' role="radiogroup" aria-labelledby="second-label" aria-describedby="grid-hint"':''}>${cells}</div>
<div class="bands">${labels}</div>
<p id="grid-hint">${interactive ? t('Pick a second or use the arrow keys. The top marks show where a run starts.',
  '点击或用方向键选秒。顶部短线标出每段的起点。','點選或用方向鍵選秒。上方短線標出每段的起點。') :
  t('Each mark starts a run.','顶部短线标出每段起点。','上方短線標出每段起點。')}
${runs.some((r) => r.state.status === 'UNAVAILABLE') ? t('Stripes mean no V2 onset.','斜纹表示 V2 无法起运。','斜線表示 V2 無法起運。') : ''}</p>
${interactive ? `<label for="compare" class="compare">${t('Compare with','对照基准','對照基準')}
<select id="compare"><option value="previous">${w.previous}</option>${samples.map((s) => entry(s.second)).join('')}</select></label>` : ''}
</div>`
}

export function checkpoints(w,d) {
  const s = selected(d), a = reference(d)
  const { t } = w
  const first = (s) => s.onset ? (s.onset.isForward ? w.forward : w.reverse) + ' · ' + s.onset.firstCycle : '—'
  const year = (s) => s.onset ? s.onset.startYear + ' / ' + s.onset.startAge : '—'
  const term = (s) => s.onset ? s.timing.jieName + ' · ' + wall(s.timing.jieUtc) : '—'
  const zone = (s) => s.zone?.occurrence ? s.zone.occurrence + ' / ' + s.zone.candidates.length : s.zone ? '—' : w.fixed
  const list = [
    [w.local,(v) => wall(v.local)],
    [w.utc,(v) => wall(v.utc)],
    [t('Occurrence','出现次序','出現順序'),zone],
    [w.clock,(v) => wall(v.clock)],
    [w.pillar,pillars],
    [w.first,first],
    [t('Selected jie · UTC','取节 · UTC','取節 · UTC'),term],
    [w.interval,(v) => v.timing?.intervalSeconds ?? '—'],
    [w.rest,(v) => v.timing?.sourceRemainderSeconds ?? '—'],
    [w.units,(v) => symbolic(v.onset)],
    [w.onset,(v) => v.onset?.startDate ?? '—'],
    [w.age,year],
    [t('V2 status','V2 状态','V2 狀態'),(v) => v.reason ?? v.status],
  ]
  return {
    heads:[t('Field','字段','欄位'),...(a ? [a.local.slice(11)] : []),s.local.slice(11)],
    rows:list.map(([title,show]) => [title,...(a ? [show(a)] : []),show(s)]),
  }
}
function cell(v) {
  return e(v).replace(/\b\d{4}-\d\d-\d\d\b/g,'<span class="nowrap">$&</span>')
    .replace(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/g,'<span class="nowrap">$&</span>')
}
function table(data,cls='') {
  const row = (values,head) => `<tr>${values.map((v,i) => head ? `<th scope="col">${e(v)}</th>` :
    !i ? `<th scope="row">${e(v)}</th>` : `<td>${cell(v)}</td>`).join('')}</tr>`
  return `<table class="${cls}"><thead>${row(data.heads,true)}</thead><tbody>${data.rows.map((r) => row(r,false)).join('')}</tbody></table>`
}
export function evidence(w,d) {
  const { t } = w
  const s = selected(d), a = reference(d)
  const { heads,rows } = checkpoints(w,d)
  return `<div class="topline"><h3>${w.proof}</h3><small>${t('Birth → pillar clock → term','民用时 → 排柱 → 取节','民用時間 → 排柱 → 取節')}</small></div>
<table id="clocks" class="${a?'paired':'single'}"><thead><tr>${heads.map((v) => `<th scope="col">${v}</th>`).join('')}</tr></thead>
<tbody>${rows.map(([k,...v]) => `<tr${a && v[0]!==v[1]?' class="changed"':''}><th scope="row">${k}</th>${v.map((x) => `<td>${cell(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>
<p class="quiet">${t('The last column is selected. The age label is the start year minus the year of birth. Zero is valid. A dash means unavailable.',
  '最右列是所选秒。起岁按起始年减出生年计算。0 是有效值，横线表示不可用。',
  '最右欄是選取的秒數。起歲以起始年減出生年計算。0 是有效值，橫線表示無法取得。')}</p>
${!s.onset && s.timing ? `<p class="problem">${t('The native receipt reports a legacy fallback. Its cycle values are withheld here.',
  '原始回执标明回退旧版，此处不把旧版大运列作 V2。','原始明細註記改用舊版，此處不列出舊版大運。')}</p>` : ''}`
}

export function meter(w,d) {
  const { t } = w, s = selected(d)
  if (!s.onset) return `<h3>${w.missing}</h3><p>${w.reason(s.reason)}</p><p class="quiet">${s.utc ? wall(s.utc) : w.noInstant}</p>`
  const n = s.timing.intervalSeconds, r = s.timing.sourceRemainderSeconds
  const units = t('whole symbolic hours','个折算整小时','個換算整小時')
  const a = reference(d)
  let step = ''
  if (a?.onset && a.timing.jieUtc === s.timing.jieUtc) {
    const h = Math.floor(a.timing.intervalSeconds/30), k = Math.floor(n/30)
    if (h !== k) {
      step = `<p class="change">:${pad(a.second)} → :${pad(s.second)} · ${t('Whole symbolic hours','折算整小时','換算整小時')}
        <b>${h} → ${k}</b> · ${w.rest} <b>${a.timing.sourceRemainderSeconds} → ${r}</b></p>`
    }
  }
  return `<div class="topline"><h3>${t('The 30-second step','30 秒如何取整','30 秒如何取整')}</h3>
<span class="tag">${w.rest} <b id="remainder">${r}</b> / 30</span></div>
<div class="ruler" aria-hidden="true">${Array.from({length:30},(_,i) => `<i${i<r?' class="filled"':''}></i>`).join('')}</div>
<p class="eq">${n} ÷ 30 = <b>${Math.floor(n/30)}</b> ${units} · ${w.rest} <b>${r}</b></p>
<p>${w.units} · <strong>${symbolic(s.onset)}</strong></p>${step}
<p class="quiet">${t('Each complete 30 seconds of the term interval adds one symbolic hour. V2 keeps the remainder on the receipt. It adds years, months, days and whole hours to the civil birth clock.',
  '与节相距的秒数每满 30 秒折一小时，余秒只记入回执。V2 把折出的年、月、日和整小时依次加到出生民用时间上。',
  '與節相距的秒數每滿 30 秒換算成一小時，餘秒只記入明細。V2 將換算出的年、月、日和整小時依序加到出生的民用時間。')}</p>`
}

export function runTable(w,d) {
  return { heads:[w.t('Sec','秒段','秒數'),w.pillar,w.units,w.t('Onset at first second','段首名义起运','段首名義起運')],
    rows:d.report.runs.map((r) => {
      const s = d.report.samples[r.fromSecond]
      return [block(r.fromSecond,r.throughSecond),pillars(s),symbolic(s.onset),s.onset?.startDate ?? s.reason]
    }) }
}
export function allTable(w,d) {
  return { heads:[w.t('Sec','秒'),w.interval,w.rest,w.onset],
    rows:d.report.samples.map((s) => [pad(s.second),s.timing?.intervalSeconds ?? '—',
      s.timing?.sourceRemainderSeconds ?? '—',s.onset?.startDate ?? s.reason]) }
}
export function rawData(d) {
  const s = selected(d)
  return JSON.stringify({ path:d.report.sample ? '/result/sample' : '/result/samples/'+d.pin,
    basis:d.report.basis, ...s },null,2)
}
export function result(w,d,interactive=false) {
  const { t } = w
  const { input,id } = d.request, { counts:c } = d.report
  const isExact = input.time.length === 8
  const zone = input.timeZone || w.fixed
  const tag = [id ? w.sample : w.custom,input.date + ' ' + input.time,'UTC'+offsetText(input.offset)].join(' · ')
  const note = t('The ranges include both ends. A run keeps the pillars, zone occurrence, timing status, term, direction, first cycle, rounded offset and year labels fixed. The exact nominal start can still change every second. Counts do not give probabilities.',
    '秒段含首尾。四柱、起运状态、顺逆、取节、首运和折算单位等条件相同才合并。段内每秒的名义起运仍可能不同，候选数不代表概率。',
    '每段包含首尾兩秒。四柱、起運狀態、順逆、取節、首運和換算單位等條件相同才合併。段內每秒的名義起運仍可能不同，候選數量不代表機率。')
  const title = c ? t('One minute, 60 candidates','这一分钟的 60 个候选秒','這一分鐘的 60 個候選秒') :
    t('One recorded second','按记录秒计算','依紀錄的秒數計算')
  const counts = c ? [
    [t('Selected UTC','已选定 UTC','已選定 UTC'),c.instants + '/60'],
    [t('Pillar sets','四柱组合','四柱組合'),c.distinctPillars],
    [t('V2 results','V2 可算','V2 可算'),c.calculated + '/60'],
    [t('Distinct starts','起运时点','起運時間'),c.distinctOnsets],
  ] : []
  return `<section class="answer">
<div class="tagline">${icon('clock')}${e(tag)}</div><h2 id="answer" tabindex="-1">${title}</h2>
<p class="convention">${e(zone)} · ${input.solar?w.solar:w.civil} · ${input.midnight?w.midnight:w.late}</p>
${input.solar ? `<p class="solar-flag">${w.solarNote}</p>` : ''}
<div class="board ${c?'':'one'}">${c ? matrix(w,d,interactive) : ''}
<div id="picked">${picked(w,d)}</div></div>
${c ? `<dl class="counts">${counts.map(([k,v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}
${isExact ? `<button type="button" id="expand" class="live">${c?w.exact:w.minute}${icon('arrow')}</button>` : ''}
</section>
<p id="current" class="sr" role="status" aria-atomic="true">${comparison(w,d)}</p>
<div id="links" class="links"><a href="#proof">${w.proof}${icon('down')}</a>${c ? `<a href="#breaks">${w.breaks}${icon('down')}</a>` : ''}
<a href="#lessons">${t('Boundary cases','边界案例','邊界範例')}${icon('down')}</a></div>
<div class="panel" id="meter">${meter(w,d)}</div>
${c ? `<section id="breaks" class="panel">
<h3>${w.breaks}</h3>${table(runTable(w,d),'ranges')}
<p class="quiet">${note}</p>
<details class="raw" id="all"><summary>${t('Inspect all 60 receipts','查看 60 个候选明细','查看 60 個候選的明細')}</summary>${table(allTable(w,d),'records')}</details>
</section>` : ''}
<section class="panel" id="proof"><div id="evidence">${evidence(w,d)}</div>
<details class="raw" id="raw"><summary>${t('Selected fields and raw receipt','所选秒的字段和原始回执','所選秒數的欄位與原始明細')}</summary>
<pre id="json" tabindex="0">${e(rawData(d))}</pre></details>
<p class="quiet">${t('Nominal starts are local calendar labels without future UTC offsets.',
  '名义起运是出生地的历法标签，不附加未来的 UTC 偏移。','名義起運是出生地的曆法時間標記，未附加未來的 UTC 時差。')}</p></section>
<div class="panel actions live"><div>
<button type="button" id="download">${icon('save')}${t('Save JSON','保存 JSON','儲存 JSON')}</button>
<button type="button" id="print">${icon('print')}${t('Print','打印','列印')}</button>
<button type="button" class="link" id="revise">${w.edit}</button></div>
<p>${w.privacy}</p><p id="saved" role="status"></p></div>`
}
