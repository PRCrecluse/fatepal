// SPDX-License-Identifier: MIT
// Used by the static page and the in-browser calculator. No DOM in this file.
import { dayPillars, terms, compareSolarMonths } from '../../src/solar-months.mjs'
import {
  pillarText, roleText, proofText, branchText, reviewId, contexts, boundaryName,
} from '../../src/solar-report-format.mjs'
import {
  escapeText as h, f, pad, publicDates, publicTimes, roundScreen, pillarBase, changed, relatedEdges,
} from './model.mjs'

const cssButton='type="button"'
const list=(a,fn)=>a.map(fn).join('')
const flag=(set,name)=>set?' '+name:''
const selected=(v,i)=>flag(i===v,'selected')
const digit=n=>`<b class="digit">${h(n)}</b>`
const stamp=(label,time,offset='')=>`<div class="stamp"><span>${label}</span><time>${h(time.replace('T',' '))}</time>${offset?`<small>UTC${h(offset)}</small>`:''}</div>`
const pair=(l,r)=>`<div><dt>${l}</dt><dd>${r}</dd></div>`
const hiddenLabel=word=>`<span class="sr-only">${word}</span>`
const textOption=(id,label,active)=>`<option value="${h(id)}"${selected(active,id)}>${label}</option>`

export function examples(t,demo,chosen){
  return `<div class="examples" role="group" aria-label="${t.case.title}">
    <span>${t.case.title}</span>
    ${list(Object.entries(demo==='record'?publicDates:publicTimes),([id,[key]])=>`<button ${cssButton} data-example="${id}" aria-pressed="${id===chosen}">${t.case[key]}</button>`)}
  </div>`
}

const inp=(id,label,value,attrs,caption='')=>`<label class="field" for="${id}">
  <span>${label}</span><input id="${id}" autocomplete="off" spellcheck="false" autocapitalize="none" maxlength="96" value="${h(value)}" ${attrs}>${caption?`<small>${caption}</small>`:''}
</label>`
const zone=(id,label,v)=>inp(id,label,v,'type="text" list="zones" required placeholder="Asia/Hong_Kong"')
const opts=(id,label,entries,active)=>`<label class="field" for="${id}"><span>${label}</span><select id="${id}">${list(entries,([k,v])=>textOption(k,v,active))}</select></label>`
const dateAttrs='type="date" required min="1901-01-01"'
const timeAttrs='type="text" placeholder="HH:mm / HH:mm:ss" inputmode="text"'
const msg=id=>`<p class="notice" role="status" id="${id}" tabindex="-1" hidden></p>`

export function recordForm(t,state) {
  const u=t.form
  const {birth:b,calendar:c}=state.report
  return `<form id="settings" autocomplete="off" novalidate hidden>
    <h2>${u.heading}</h2><p>${u.sub}</p>
    ${examples(t,'record',state.preset)}
    <div class="options">
      ${inp('year',u.year,c.year,'type="number" required min="1901" max="2098" step="1" inputmode="numeric"','1901–2098')}
      ${zone('display-zone',u.showZone,c.timeZone)}
      ${opts('mode',u.mode,['civil','given','calendar'].map(k=>[k,u[k]]),'civil')}
    </div>
    <div class="options" id="civil">
      ${inp('birthday',u.date,b.date,dateAttrs+' max="2098-12-31"')}
      ${inp('wall',u.time,b.time,timeAttrs,u.blank)}
      ${zone('birth-zone',u.birthZone,b.timeZone)}
      ${opts('boundary',u.rule,['both','00','23'].map(v=>[v,boundaryName(t,v)]),b.boundary)}
    </div>
    <div id="given" hidden>${opts('pillar',u.daypillar,dayPillars.map(p=>[p,h(pillarText(t,p))]),b.days[0].dayPillar)}</div>
    <details class="help"><summary>${t.badge.clock}</summary><p>${u.zonehelp}</p><p>${t.detail.startminute}</p><p>${u.manualhelp}</p><p>${t.how.shift}</p></details>
    <div class="actions"><button class="primary" type="submit">${u.run} <span aria-hidden="true">↓</span></button>
      <button ${cssButton} id="restore">${u.reset}</button><button ${cssButton} id="erase">${u.clear}</button>
    </div>
    ${msg('report-alert')}
  </form>`
}

export function minuteForm(t,state){
  const u=t.minute
  const {minute:m}=state
  return `<form id="check" autocomplete="off" novalidate hidden>
    ${examples(t,'minute',state.clock)}
    <div class="options">
      ${inp('check-date',u.time,m.date,dateAttrs+' max="2099-12-31"')}
      ${inp('check-wall',u.label,m.time,timeAttrs+' required')}
      ${zone('check-zone',u.zone,m.timeZone)}
    </div>
    <p class="caption">${u.whole}</p>
    <button class="primary" type="submit">${u.run} <span aria-hidden="true">↓</span></button>${msg('minute-alert')}
  </form>`
}

function viaLabels(t,day){
  const q=t.reading
  return list(day.via,v=>`<div class="line"><span>${boundaryName(t,v.boundary)}</span>
    <small>${q.hours} ${digit(v.labels)} · ${q.checks} ${digit(v.instants)}</small></div>`)
}
export function birthView(t,b) {
  const r=t.reading
  if(!b)return `<p class="chip">${t.form.calendar}</p>`
  const supplied=b.basis==='supplied'
  const rules=`<div class="days">${list(b.days,d=>`<div>
    <h4>${r.title} · ${h(pillarText(t,d.dayPillar))}</h4>${viaLabels(t,d)}
  </div>`)}</div>`
  if(supplied)return `<p>${t.form.given}</p>${rules}`
  return `<div class="birth-summary">
    <h3>${b.days.length===1?r.one:r.two}</h3>
    <p><b>${h(b.date)} ${h(b.time||'')}</b> · ${h(b.timeZone)}
    ${b.precision==='minute_start'?`<br>${t.detail.startminute}`:''}</p>
    ${b.resolved?list(b.resolved,c=>`<p class="caption">UTC${h(c.offset)} · ${h(c.utc)}</p>`):`<dl class="counts">
       ${pair(r.hours,digit(b.labels))}${pair(r.checks,digit(b.instants))}${pair(t.detail.folds,digit(b.repeats))}
    </dl><p class="caption">${t.how.daylight}</p>`}
    ${rules}
  </div>`
}

function roleCell(t,m){
  return `<span>${h(roleText(t,m.role))}</span>`
}
export function yearTable(t,report){
  const {calendar:c,readings:s}=report
  const header=[t.event.term,t.detail.column,t.event.start,t.event.end,
    ...s.map(x=>t.reading.role+' · '+pillarText(t,x.dayPillar))]
  return `<details class="year-detail" id="year-table">
  <summary>${t.reading.full} · ${c.year} · ${h(c.timeZone)}</summary>
  <p>${t.event.until}</p>
  <table><caption>${t.event.calendar} · ${t.event.local} · ${h(c.timeZone)}</caption>
  <thead><tr>${list(header,v=>`<th scope="col">${h(v)}</th>`)}</tr></thead>
  <tbody>${list(c.months,(m,i)=>`<tr>
    <th scope="row">${pad(i+1)} · ${t.terms[i]}</th>
    ${list([h(pillarText(t,m.pillar)),...[m.start,m.end].map(e=>`<time>${h(e.local.replace('T',' '))}</time><small>UTC${h(e.offset)}</small>`),
      ...s.map(x=>roleCell(t,x.months[i]))],(v,k)=>`<td>${hiddenLabel(h(header[k+1]))}${v}</td>`)}
  </tr>`)}</tbody></table>
  </details>`
}

export function monthPicker(t,state) {
  return `<div class="months interactive" role="group" aria-label="${t.event.list}">
    ${list(state.report.calendar.months,(m,i)=>`<button ${cssButton} data-month="${m.number}" aria-pressed="${m.number===state.month}">
      <span>${pad(m.number)}</span><strong>${t.terms[i]}</strong><b lang="zh">${h(m.pillar)}</b>
      <time>${h(m.start.local.slice(0,10))}</time></button>`)}
  </div>`
}

function comparison(t,e){
  const d=e.referenceMinusTableSeconds
  if(e.referenceUtc===null)return `<p class="caption">${t.event.noReference}</p>`
  const x=d===0?t.event.same:
    (d<0?t.event.before:t.event.later)+' · '+roundScreen(d)+' '+t.event.seconds
  return `<div class="comparison">
    ${stamp(t.event.dates,e.utc)}
    ${stamp(t.event.reference,e.referenceUtc)}
    <p class="delta">${x}</p>
  </div>`
}
function detailProof(t,r,lang) {
  const q=t.reading
  const pairName=[r.dayPillar[1],r.monthPillar[1]].join(' · ')
  const marks=r.interactions
  const info=r.dayPillar[1]===r.monthPillar[1]?`<span class="chip">${q.sameBranch}</span>`:''
  return `<dl class="layers">
    ${pair(q.hidden,`<ul>${list(branchText(t,r),s=>`<li>${h(s)}</li>`)}</ul>`)}
    ${pair(q.relationships,`<strong>${h(pairName)}</strong> ${info}<br>${marks.map(k=>t.pairs[k].label).join(' · ')||q.none}`)}
  </dl>
  <details class="rules">
    <summary>${q.evidence}</summary>
    <ol>${list(proofText(t,r),s=>`<li>${h(s)}</li>`)}</ol>
    <p>${t.detail.precision}</p>
    <a class="role-doc" href="${roleUrl(lang,r.role)}">${t.compare.more} ↗</a><p class="caption">${t.detail.leave}</p>
    <a href="${pillarBase(lang)}#${h(r.lookup)}">${q.proof} · ${h(r.lookup)}${['en','zh-CN','zh-TW'].includes(lang)?'':' (English)'} ↗</a>
  </details>
  <div class="prompts">
    ${marks.length?list(marks,k=>`<p><strong>${t.pairs[k].label}</strong> · ${t.pairs[k].question}</p>`)
      :`<p>${q.nohit}</p>`}
  </div>`
}
export function markBox(t,{marks,month,topic},pillar){
  const key=reviewId(month,pillar,topic)
  const picked=marks[key]
  return `<p class="mark-record">${picked?t.review[topic]+' · '+t.review[picked]:''}</p><div class="mark interactive" data-for="${h(pillar)}" role="group" aria-label="${h(pillar)} · ${t.review[topic]}">
    <p>${t.review.instruction}</p>
    <div class="mark-options">${list(['yes','no','open'],k=>`<button ${cssButton} data-mark="${k}" aria-pressed="${picked===k}">${t.review[k]}</button>`)}
    <button ${cssButton} data-mark="reset"${flag(!picked,'disabled')}>${t.review.reset}</button></div>
  </div>`
}
export function question(t,r,topic){
  const role=t.role[r.role]
  return `<div class="question"><span class="kicker">${t.reading.question} · ${t.review[topic]}</span>
    <p>${role[topic]}</p>
    <div><b>${t.reading.counter}</b> ${role.test}</div>
    <div class="second-question">${hiddenQuestion(t,r,topic)}</div>
  </div>`
}
function readingCard(t,lang,state,set,i){
  const {report,month,topic}=state
  const r=set.months[month-1],a=t.reading
  const day=report.birth.days[i]
  const label=day.via.map(v=>boundaryName(t,v.boundary)).join(' / ')||t.form.given
  const twin=r.sameStemMonth
  return `<article class="reading-card" data-day="${h(set.dayPillar)}">
    <header><div class="kicker">${a.title} · ${label}</div>
    <h4>${h(pillarText(t,set.dayPillar))}</h4>
    <b>${a.role} · ${h(roleText(t,r.role))}</b>
    <p>${t.role[r.role].stem}</p></header>
    <div class="stems" aria-hidden="true">
      <div data-phase="${r.day.element}"><b lang="zh">${r.day.stem}</b>${a.sign}</div>
      <p>${proofText(t,r)[0]}<br>${a.polarity} · ${r.samePolarity?a.equals:a.differs}</p>
      <div data-phase="${r.month.element}"><b lang="zh">${r.month.stem}</b>${a.visible}</div>
    </div>
    ${question(t,r,topic)}
    ${detailProof(t,r,lang)}
    ${twin?`<p>${f(a.echo,twin)} <button class="jump interactive" ${cssButton} data-goto="${twin}">${t.terms[twin-1]} ↗</button></p>`:''}
    ${markBox(t,state,set.dayPillar)}
  </article>`
}
function contextNav(t,state){
  return `<div class="context interactive" role="group" aria-label="${t.review.label}">
    <strong>${t.review.label}</strong>
    ${list(contexts,k=>`<button ${cssButton} data-topic="${k}" aria-pressed="${state.topic===k}">${t.review[k]}</button>`)}
  </div>`
}
export function markSummary(t,state){
  const total=changed(state.marks)
  return `<div class="mark-summary interactive"><p>${t.review.note}</p>
  <div><b role="status">${t.review.all} · ${total} / 12</b>
  <button ${cssButton} id="clear-marks"${flag(!total,'disabled')}>${t.review.clear}</button></div></div>`
}
export function chosenMonth(t,lang,state) {
  const {report,month:n}=state
  const c=report.calendar,m=c.months[n-1],s=report.readings
  const q=t.reading
  const diff=s.length===2?report.contrast[n-1]:null
  return `<div class="chosen">
    <div class="current">
      <div class="title-info"><span class="kicker">${f(t.event.title,n)} · ${m.start.longitude}°</span>
      <h3 id="selected-month" tabindex="-1">${t.terms[n-1]} · ${h(pillarText(t,m.pillar))}</h3>
      <small>${t.event.zone} · ${h(c.timeZone)}</small></div>
      ${stamp(t.event.start,m.start.local,m.start.offset)}
      ${stamp(t.event.end,m.end.local,m.end.offset)}
    </div>
    <p>${t.event.until}</p>
    ${comparison(t,m.start)}
    <button ${cssButton} class="jump interactive" id="try-minute">${t.detail.start} ↓</button>
  </div>
  ${!s.length?'':`<section class="month-result">
    <h3>${diff?q.heading:q.section}</h3>
    ${!diff?'':`<p>${t.detail.changes} <b>${diff.role?q.opposite:q.stable}</b> · ${f(q.count,report.contrast.filter(k=>k.role).length)}</p>`}
    <p>${t.compare.role}</p><p class="caption">${t.compare.names}</p>
    ${contextNav(t,state)}
    <div class="readings">${list(s,(r,i)=>readingCard(t,lang,state,r,i))}</div>
    ${markSummary(t,state)}${monthCompareView(t,state)}<p>${t.compare.caution} ${t.how.credit}</p>
    </section>`}`
}

export function reportView(t,lang,state) {
  const {report,preset}=state
  const {calendar:c,birth:b}=report
  return `<div class="result-head">
    <p class="kicker">${preset?t.badge.example+' · '+(preset==='FPX-049'?t.case.ny+' · FPX-049':t.case[publicDates[preset][0]]):t.badge.local}</p>
    <h2 tabindex="-1" id="result-title">${c.year} · ${t.event.list}</h2>
    <p>${t.badge.year} · <b>${h(pillarText(t,c.yearPillar))}</b> &nbsp; ${t.event.zone} · <b>${h(c.timeZone)}</b></p>
    ${birthView(t,b)}
  </div>
  ${monthPicker(t,state)}
  <div id="selected">${chosenMonth(t,lang,state)}</div>
  ${yearTable(t,report)}
  <div class="downloads interactive">
    <h3>${t.links.output}</h3>
    <p>${t.how.privacy}</p>
    <dl>
      ${pair(`<button ${cssButton} class="primary" data-download="ics">${t.event.export}</button>`,t.event.notice)}
      ${pair(`<button ${cssButton} data-download="md">${t.badge.report}</button>`,b?t.detail.summary:t.badge.public)}
      ${pair(`<button ${cssButton} data-download="json">${t.badge.file}</button>`,b?t.detail.export:t.badge.public)}
    </dl>
    <button ${cssButton} id="print">${t.detail.printer}</button>
  </div>`
}

function edgeView(t,e,alternate) {
  return `<div class="nearby">
    <h4>${t.terms[terms.indexOf(e.term)]} · ${e.longitude}°</h4>
    <div class="edge-pair">
      ${stamp(t.event.calendar,e.local,e.offset)}
      ${alternate?stamp(t.event.reference,alternate.local,alternate.offset):''}
    </div>
    ${comparison(t,e)}
  </div>`
}
function oneRun(t,r,time) {
  const clock=s=>time.slice(0,5)+':'+pad(s)
  const start=clock(r.from),end=clock(r.through)
  const pretty=a=>a?[pillarText(t,a.pillar),t.terms[a.number-1],a.year].map(h).join(' · '):'—'
  return `<div class="run" data-kind="${r.status}">
    <div><strong>${r.reference?'UTC · '+t.minute[r.status]:t.minute[r.status]}</strong>
      <p>${start}${start===end?'':' – '+end}</p></div>
    <dl>${pair(t.event.calendar,pretty(r.table))}
    ${pair(t.event.reference,pretty(r.reference))}</dl>
    ${r.wallChanged!==null?`<details class="wall-check"${r.wallChanged?' open':''}>
      <summary>${r.wallChanged?t.wall.changed:t.wall.same}</summary>
      <dl>${pair(t.wall.direct,pretty(r.wallTable))}${pair(t.wall.instant,pretty(r.table))}</dl>
      <small>${t.wall.note}</small>
    </details>`:''}
    <details><summary>UTC · ${r.through-r.from+1} / 60</summary>
      <p>${t.minute.left} · ${r.utcFrom}</p><p>${t.minute.end} · ${r.utcThrough}</p></details>
  </div>`
}
function ticks(o) {
  const seconds=Array(60).fill('blank')
  for(const run of o.runs)seconds.fill(run.status,run.from,run.through+1)
  return `<div class="ticks" aria-hidden="true"><div class="scale"><span>00</span><span>15</span><span>30</span><span>45</span><span>59</span></div>
    <div>${list(seconds,s=>`<i class="tick-${s}"></i>`)}</div></div>`
}
export function minuteView(t,state) {
  const {minute:m,clock}=state
  const q=t.minute
  const data=relatedEdges(m)
  const trials=m.occurrences.flatMap(a=>a.runs)
  const requestable=new Map()
  for (const r of trials)for(const x of [r.table,r.reference])if(x)requestable.set(x.year+'-'+x.number,x)
  const disclaimer=trials.some(r=>r.status==='table_only')?`<p>${q.limited}</p>`:''
  const explicit=m.time.length===8
  return `<div class="minute-summary">
    <span class="kicker">${clock?t.badge.example+' · '+t.case[publicTimes[clock][0]]:q.result}</span>
    <h3 id="minute-title" tabindex="-1">${h(m.date)} · ${h(m.time)}</h3><p>${h(m.timeZone)}</p>
    <p>${explicit?q.exact:''}</p>
    <dl class="counts">${pair(t.detail.second,digit(m.labels))}${pair(q.count,digit(m.instants))}</dl>
    ${m.repeats?`<p class="callout">${q.duplicate}</p>`:''}
    ${m.gaps.length?`<p class="callout">${m.instants?q.partial+' ('+m.gaps.map(pad).join(', ')+')':q.gap}</p>`:''}
    ${list(m.occurrences,o=>`<div class="occurrence"><h4>UTC${h(o.offset)}</h4>
      ${explicit?'':ticks(o)}
      ${list(o.runs,r=>oneRun(t,r,m.time))}
    </div>`)}
    ${disclaimer}
    ${clock==='ny'?`<p class="replay-caption"><a href="#FPX-049">${t.wall.question} ↓</a></p>`:''}
    ${list(data,d=>edgeView(t,d.edge,d.inZone))}
    <button class="interactive" type="button" id="print-minute">${t.detail.printer}</button>
    ${requestable.size?`<div class="actions interactive">${list([...requestable.values()],x=>
      `<button ${cssButton} data-calendar="${x.year}" data-ordinal="${x.number}">${q.action} · ${x.year} · ${t.terms[x.number-1]} · ${h(x.pillar)} ↑</button>`)}</div>`:''}
  </div>`
}

const godPaths={
  比肩:'peer',劫财:'rob-wealth',食神:'eating-god',伤官:'hurting-officer',偏财:'indirect-wealth',
  正财:'direct-wealth',七杀:'seven-killings',正官:'direct-officer',偏印:'indirect-resource',正印:'direct-resource',
}
export function roleUrl(lang,role){
  return 'https://fatepal.ai/'+(lang==='zh-CN'?'':lang.toLowerCase()+'/')+'learn/ten-gods/'+godPaths[role]
}
function hiddenQuestion(t,r,topic){
  const main=r.hidden[0]
  if(main.label===r.role)return `<p>${t.compare.same}</p>`
  const q=t.role[main.label]
  return `<p><b>${t.compare.hidden} · ${main.stem} ${h(roleText(t,main.label))}</b></p>
    <p>${q[topic]}</p>
    <div><b>${t.reading.counter}</b> ${q.test}</div>`
}
export function monthComparison(t,state) {
  const {report,month,other,topic}=state
  const cal=report.calendar,compare=t.compare,q=t.reading
  const left=cal.months[month-1],right=cal.months[other-1]
  function column(row,label,n){
    const main=row.hidden[0]
    return `<div class="compare-column">
      <span>${label} · ${pad(n)}</span>
      <h5>${t.terms[n-1]} · ${h(pillarText(t,row.monthPillar))}</h5>
      <dl>${pair(q.role,roleText(t,row.role))}
        ${pair(q.main,main.stem+' · '+roleText(t,main.label))}
        ${pair(q.relationships,[row.dayPillar[1],row.monthPillar[1]].join(' · ')+' · '+(row.interactions.map(k=>t.pairs[k].label).join(' + ')||q.none))}
      </dl>
      <p><b>${t.review[topic]}</b> · ${t.role[row.role][topic]}</p>
      ${main.label!==row.role?`<p><b>${t.compare.hidden}</b> · ${t.role[main.label][topic]}</p>`:''}
    </div>`
  }
  return list(report.readings,set=>{
    const g=compareSolarMonths(set.dayPillar,left.pillar,right.pillar)
    const matched=g.shared.hidden.map(c=>c+' '+roleText(t,g.left.hidden.find(v=>v.stem===c).label))
    return `<article class="compare-set"><h4>${q.title} · ${h(pillarText(t,set.dayPillar))}</h4>
      <p>${g.shared.visibleStem?compare.tie:q.opposite} · ${compare.common} · ${matched.join(' / ')||compare.none}</p>
      <div class="compare-grid">${column(g.left,compare.left,month)}${column(g.right,compare.target,other)}</div>
    </article>`
  })
}
export function monthCompareView(t,state) {
  if(!state.report.birth)return ''
  const m=state.report.calendar.months.filter(x=>x.number!==state.month).map(m=>[m.number,
    pad(m.number)+' · '+m.pillar+' · '+t.terms[m.number-1]])
  return `<section id="compare">
    <h3>${t.compare.title}</h3><p>${t.compare.guidance}</p>
    <div class="actions interactive">
      ${opts('other',t.compare.target,m,state.other)}
      <button ${cssButton} id="swap">${t.compare.start} ↑</button>
    </div>
    <div id="comparison">${monthComparison(t,state)}</div>
  </section>`
}
