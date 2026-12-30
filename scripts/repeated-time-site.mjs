// SPDX-License-Identifier: MIT
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { locales, prefix, englishOrChinese } from '../web/datasets/model.mjs'
import { pack, presets, first, category, read, windows, signs, clocks, tag, root, version, links,
  summary, checks, project, license, kit, sourceURL, digest } from './repeated-study.mjs'
import { pad, locate, study, strip, codeOf } from '../web/repeated-time/model.mjs'
import { escapeText as esc, types, symbols, itemNames, caption, times, fieldRows, rowsOfStrip,
  stateLabel, editionLinks, cityOf } from '../web/repeated-time/html.mjs'

const web = filename => readFileSync(new URL('../web/repeated-time/'+filename,import.meta.url),'utf8')
const css = web('style.css').trim()
const inline = name => web(name).replace(/^import .*$/gm,'').replace(/^export /gm,'')
const js = "(() => {\n'use strict'\n" + ['model.mjs','html.mjs','client.js'].map(inline).join('\n') + '\n})()'
const sha = text => "'sha256-" + createHash('sha256').update(text).digest('base64') + "'"
const safe = data => JSON.stringify(data).replaceAll('<','\\u003c')
const dataset = root + category
const datasetID = dataset + '#data'
const devkit = root.slice(0,-1) + '-devkit/'
const repoNotice = project + '/blob/' + tag + '/experiments/repeated-time/NOTICE.md'
const readEdition = code => JSON.parse(web(code+'.json'))
const languageName = key => locales.find(l => l.code === key).L.language
const initial = code => Number(code.startsWith('zh'))
const path = code => prefix(code) + category
const url = code => root + path(code)
const names = ['comparisons.csv','readings.csv','windows.csv','reference.csv','comparison.csv','checks.json','summary.json','source.json','devkit.json']
const db = {...pack(), signs, presets, source: sourceURL}
const getHash = (w, c=1) => codeOf(w.id,w.sample,clocks[c])
const credit = 'FatePal contributors · OpenFate Engineering'
const max = checks.totals
const totals = [summary.count.minutes,max.civil_pillars,max.solar_pillars,max.civil_rising,max.civil_angle]
const labels = readEdition('en')
const captions = Object.keys(labels)
const questions = [1,2,3,4,5]
const overlapCases = [
  '#repeat=FPX-052-0130-solar_00','#repeat=FPX-050-0130-solar_00',
  '#repeat=FPX-072-0253-solar_00','#repeat=FPX-061-0230-solar_00',
]
const questionSamples = [presets[0],presets[1],presets[2],presets[0],overlapCases[2]]
const outcome = (h,s) => (h ? 0 : 2) + (s ? 0 : 1)
const overlapCounts = [0,0,0,0]
for (const event of db.events) {
  const [hour,rising] = strip(db,event,1)
  hour.forEach((h,k)=>overlapCounts[outcome(h,rising[k])]++)
}
assert.deepEqual(overlapCounts,[379,245,10,686])
export function overlap(t) {
  return overlapCases.map((hash,i)=>{
    const state = locate(db,hash,t.initial)
    const view = study(db,state)
    const [h,s] = strip(db,view.event,state.profile)
    assert.equal(outcome(h[state.slot],s[state.slot]),i)
    return {hash, cells:[
      t.labels[i<2?6:5],t.labels[i%2===0?6:5],overlapCounts[i],
      [cityOf(t,state.e),view.event.date.slice(0,4),view.time].join(' · '),
    ]}
  })
}
const headings = t => [t.hour,t.fields[7],t.table[2],t.table[5]]
function matrix(t) {
  const labels = headings(t)
  const body = overlap(t).map(({hash,cells})=>
    `<tr>${cells.map((v,i)=>`<td data-head="${esc(labels[i])}">${i === 3 ? jump(hash,v+' ↗') : esc(v)}</td>`).join('')}</tr>`
  ).join('')
  return `<table class="overlap"><caption>${esc(t.inputs[5])} · ${esc(t.totals[0])} · ${nums(t)(totals[0])}</caption><thead><tr>${labels.map(x=>`<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table>`
}

export const editions = locales.map(({code,L})=>{
  const t = readEdition(code)
  assert.deepEqual(Object.keys(t),captions)
  for (const key of captions) {
    if (Array.isArray(t[key])) assert.equal(t[key].length,labels[key].length,key)
    assert.ok([t[key]].flat().every(v => typeof v === 'string' && v.trim()),key)
  }
  const language = englishOrChinese(code)
  const official = language === 'en' ? 'en/' : language === 'zh-CN' ? '' : 'zh-tw/'
  return { ...t, language:L.language, code, dir:path(code), page:url(code), initial:initial(code),
    official:'https://fatepal.ai/'+official+'developers', pairs:root+prefix(language)+'data/',
    devkit:devkit+prefix(language), langCode:language, sourceLang:languageName(language),
    reports:['en', code === 'zh-TW' ? 'zh-TW':'zh-CN'].map(q=>({
      code:q, title:languageName(q), url:root+prefix(q)+'compare/',
    })),
  }
})

export function repeatedNavigation() {
  return editions.map(t=>`<a href="${t.dir}" lang="${t.code}" hreflang="${t.code}">${esc(t.language)} · ${esc(t.name)}</a>`).join('')
}
export function repeatedReferences() {
  return editions.map(t=>`- [${t.language} · ${t.link}](${t.page}index.md)`).join('\n')
}
export function more(t) {
  const d = t.download
  return [
    [d[1],sourceURL], [d[2],kit], [d[6],t.page+'index.md'],
    [d[3]+' · CSV',dataset+'comparisons.csv'], [d[4]+' · CSV',dataset+'readings.csv'],
    [t.all+' · CSV',dataset+'windows.csv'], [d[5]+' · CSV',dataset+'reference.csv'],
    ['Δ · CSV',dataset+'comparison.csv'], ['Skyfield · JSON',dataset+'checks.json'],
    ['DevKit · JSON',dataset+'devkit.json'], ['Σ · JSON',dataset+'summary.json'],
    ['IANA',links.data], ['Python zoneinfo',links.time], ['Skyfield',links.astro], ['HKO · 225°',links.hko],
    ['CC BY 4.0',license], ['NOTICE',repoNotice], ['FatePal.ai · '+t.sourceLang,t.official],
  ]
}
function schema(t) {
  const id = t.page + '#page'
  const author = {'@type':'Organization',name:'FatePal',url:'https://fatepal.ai/'}
  const question = questions.map(i=>({
    '@type':'ListItem',position:i,item:{'@type':'Question',name:t['q'+i],url:t.page+'#q'+i,
      acceptedAnswer:{'@type':'Answer',text:t['a'+i]}},
  }))
  return {
    '@context':'https://schema.org','@graph':[
      {'@type':'WebPage','@id':id,url:t.page,inLanguage:t.code,name:t.title,description:t.lead,
        publisher:author,mainEntity:{'@id':datasetID},mentions:{'@id':t.page+'#questions'},
        relatedLink:[t.official,t.pairs,t.devkit],isPartOf:{'@type':'WebSite',name:'FatePal Chart Lab',url:root}},
      {'@type':'ItemList','@id':t.page+'#questions',itemListElement:question,numberOfItems:questions.length},
      {'@type':'Dataset','@id':datasetID,name:'FatePal Repeated Birth Times',version,url:dataset,
        alternateName:t.all,description:t.readme+' '+t.scope+' '+t.method,license,creator:author,
        creditText:credit,isBasedOn:[project+'/tree/v1.0.0/data',sourceURL],temporalCoverage:'2021/2024',
        spatialCoverage:db.events.filter((_,i)=>i%4===0).map((w,i)=>({
          '@type':'Place',name:t.cities[i],geo:{'@type':'GeoCoordinates',longitude:w.longitude,latitude:w.latitude},
        })),
        distribution:names.filter(v=>v.endsWith('.csv')).map(f=>({
          '@type':'DataDownload',name:f,encodingFormat:'text/csv',contentUrl:dataset+f,
          contentSize:Buffer.byteLength(read(f))+' bytes',sha256:digest(read(f)),
        })),
      },
    ],
  }
}
const stats = db.events.map(w=>strip(db,w,1).map(bits=>bits.filter(Boolean).length))
assert.equal(stats.reduce((v,r)=>v+r[0],0),totals[2])
assert.equal(stats.reduce((v,r)=>v+r[1],0),totals[3])
assert.equal(db.events.flatMap(w=>strip(db,w,0)[0]).filter(Boolean).length,totals[1])
export const listRows = t => windows.map((w,i) => ({
  hash:getHash(w, w.zone === 'Australia/Lord_Howe' ? 0 : 1),
  cells:[cityOf(t,i)+' · '+w.date,w.first+'–'+w.last,w.minutes,...stats[i],w.id],
}))
const option = (value,label,pick) => `<option value="${esc(value)}"${pick?' selected':''}>${esc(label)}</option>`
const a = (href,label) => `<a href="${esc(href)}">${esc(label)}</a>`
const jump = (hash,label) => `<a href="${hash}" data-preset="${hash}">${esc(label)}</a>`
const nums = t => n => new Intl.NumberFormat(t.code).format(n)
const chartLinks = (t,v,st)=>{
  const chapters = editionLinks(t,st,v)
  const names = itemNames(t)
  const links = (id,url,label) => `<a id="${id}" href="${url}" hreflang="${chapters.report.code}">${esc(label)} <span>${esc(chapters.report.title)} ↗</span></a>`
  const groups = t.systems.map((name,g) => {
    const buttons = names.slice(g*13,g*13+13).map((label,k)=>{
      const n = g*13+k
      const f = v.flags[n]
      return `<button type="button" data-chapter="${n}" data-kind="${f}" aria-pressed="${n===v.focus}"><small>${pad(k+1)}</small><span>${esc(label)}</span><span class="dot" aria-hidden="true">${symbols[f]}</span><span class="sr"> · ${esc(stateLabel(t,f))}</span></button>`
    }).join('')
    return `<div class="chapter-list" role="group" aria-label="${esc(name)}"><h3>${esc(name)}</h3>${buttons}</div>`
  }).join('')
  return `<section id="chapters" class="paper">
    <div class="split"><h2>${esc(t.matrix[3])}</h2>
      <div class="switch" role="group" aria-label="${esc(t.version[0])}">${t.languages.map((l,i)=>`<button type="button" id="language-${i}" aria-pressed="${i===st.language}">${esc(l)}</button>`).join('')}</div>
    </div>
    <div class="scores">${v.count.map((value,i)=>`<div><strong id="score-${i}">${value}</strong><small> / 39</small><span>${esc(t.matrix[i+4])}</span></div>`).join('')}</div>
    <p class="muted">${esc(t.explain)}</p>
    <ul class="legend">${types.map(f=>`<li data-kind="${f}"><span class="dot" aria-hidden="true">${symbols[f]}</span> ${esc(stateLabel(t,f))}</li>`).join('')}</ul>
    <div class="chapters">${groups}</div>
    <div class="selection"><div><b id="active-name">${esc(chapters.section)} · ${esc(chapters.name)}</b><small id="active-status">${esc(chapters.label)}</small></div>
      ${links('selected',chapters.chapter,t.action[3])}${links('all-reports',chapters.reports,t.action[4])}
    </div>
  </section>`
}

function controls(t,v,st) {
  const q = t.inputs
  const {event} = v
  const select = (label,id,items) =>
    `<label><span>${esc(label)}</span><select id="${id}">${items.join('')}</select></label>`
  return `<section class="chooser paper" id="controls" tabindex="-1" aria-label="${esc(t.name)}">
    <div class="pick">
      ${select(q[0],'city',t.cities.map((city,i)=>option(i,city,i===Math.floor(st.e/4))))}
      ${select(q[1],'year',[2021,2022,2023,2024].map((year,i)=>option(year,year,i===st.e%4)))}
    </div>
    <div class="step">
      <button id="move-back" type="button" aria-label="${esc(q[6])}" title="${esc(q[6])}">←</button>
      ${select(q[2],'minute',event.rows.map(([time],i)=>option(i,time,i===st.slot)))}
      <button id="move-forward" type="button" aria-label="${esc(q[7])}" title="${esc(q[7])}">→</button>
    </div>
    <div class="minor" id="clock-label">${esc(q[3])}</div>
    <div class="switch" role="group" aria-labelledby="clock-label">
      ${[0,1].map(i=>`<button type="button" id="clock-${i}" aria-pressed="${st.profile===i}">${esc(q[4+i])}</button>`).join('')}
    </div>
    <a class="quick" href="#title"><span>${esc(t.labels[4])}</span> <b id="brief-time">${v.time} · ${v.charts.map(c=>c.utc.slice(11,16)).join(' / ')} UTC</b> ↓</a>
    <p class="muted">${esc(t.rule)}</p>
    <div class="share"><button id="copy" type="button">${esc(t.action[0])}</button><button id="download" type="button">${esc(t.action[2])}</button></div>
    <input id="manual-link" aria-label="${esc(t.action[0])}" readonly hidden>
    <details><summary>${esc(t.practical[1])}</summary><p id="inputs">${esc([event.id,event.date,v.time,event.zone,event.latitude+'°, '+event.longitude+'°',t.practical[event.gender==='female'?3:4]].join(' · '))}</p>
      <p>${esc(t.practical[5])}</p>
      <p><a id="original" hreflang="${t.langCode}" href="${t.pairs}#${event.id}">${esc(t.action[5])} · ${event.sample} ↗</a> <small>${esc(t.sourceLang)}</small></p>
      <p><a id="kit-reference" hreflang="${t.langCode}" href="${t.devkit}#${event.id}-A">DevKit · ${event.id}-A ↗</a> <small>${esc(t.sourceLang)}</small></p>
    </details>
  </section>`
}
function results(t,v,st) {
  const {event,time} = v
  const bands = strip(db,event,st.profile)
  return `<section class="paper results" aria-labelledby="title">
    <div class="cover">
      <small id="raw">${event.id} · ${esc(event.zone)}</small><h2 id="title">${esc(caption(t,st,v))}</h2>
      <div class="times" id="chart-times" role="group" aria-label="${esc(t.fields[0])}">${times(t,v)}</div>
    </div>
    <div class="strip" role="group" aria-labelledby="range-label">
      <div class="split"><h3 id="range-label">${esc(t.matrix[0])}</h3><output id="selected-minute" for="slider">${time}</output></div>
      <div id="bands">${rowsOfStrip(t,v,bands,st.slot)}</div>
      <input type="range" min="0" max="${event.minutes-1}" value="${st.slot}" step="1" aria-label="${esc(t.inputs[2])}" aria-valuetext="${time}" id="slider">
      <div class="ends"><span id="first">${event.first}</span><span id="last">${event.last}</span></div>
    </div>
    <p id="warning" role="note"${v.charts[0].ref?'':' hidden'}>${esc(t.caution)}</p>
    <table class="readings">
      <thead><tr><th scope="col">${esc(t.practical[6])}</th><th scope="col">A · ${esc(t.labels[0])}</th><th scope="col">B · ${esc(t.labels[1])}</th></tr></thead>
      <tbody id="field-rows">${fieldRows(t,v)}</tbody>
    </table>
    <div class="footnote">= ${esc(t.labels[5])}　≠ ${esc(t.labels[6])}</div>
  </section>`
}
function anthology(t) {
  return `<section id="questions">
    ${questions.map(i=>`<article id="q${i}"><div class="letter">0${i}</div><h2>${esc(t['q'+i])}</h2>
    <p>${esc(t['a'+i])}</p>${jump(questionSamples[i-1],t.action[6]+' ↗')}${i===5?matrix(t):''}</article>`).join('')}
  </section>
  <section class="paper" id="data">
    <h2>${esc(t.all)}</h2>
    <div class="totals">${totals.map((n,i)=>`<div><b>${nums(t)(n)}</b>${esc(t.totals[i])}</div>`).join('')}</div>
    <p>${esc(t.readme)}</p>
    <p class="muted">${esc(t.scope)}</p>
    <table class="dates"><thead><tr>${t.table.map(x=>`<th scope="col">${esc(x)}</th>`).join('')}</tr></thead>
    <tbody>${listRows(t).map(({hash,cells})=>`<tr><th scope="row">${esc(cells[0])}</th>${cells.slice(1).map((val,i)=>`<td data-head="${esc(t.table[i+1])}">${i===4?jump(hash,val+' ↗'):esc(val)}</td>`).join('')}</tr>`).join('\n')}</tbody>
    </table>
  </section>
  <section id="method"><h2>${esc(t.download[0])}</h2>
    <p>${esc(t.method)}</p>
    <p class="notice">${esc(t.caution)}</p>
    <nav class="downloads" aria-label="${esc(t.download[0])}">${more(t).map(([label,href])=>a(href,label)).join(' ')}</nav>
  </section>`
}
const logo = '<svg aria-hidden="true" width="32" height="32" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="18" stroke="#247462"/><circle cx="20" cy="20" r="12" stroke="#247462"/><path d="M20 5L23 17L35 20L23 23L20 35L17 23L5 20Q20 20 20 5Z" fill="#a75b1e"/></svg>'
export function page(locale, offline = false) {
  const t = offline ? {...locale,reports:locale.reports.map(r=>({...r,url:'../reports/'+r.code+'.html'}))} : locale
  const st = locate(db,first,t.initial)
  const v = study(db,st)
  const ld = safe(schema(t))
  const scope = safe({db,t})
  const csp = "default-src 'none'; base-uri 'none'; object-src 'none'; connect-src 'none'; form-action 'none'; img-src data:; script-src " + [sha(js),sha(ld),sha(scope)].join(' ') + '; style-src ' + sha(css)
  const title = esc(t.title) + ' · FatePal'
  const alt = editions.map(q=>`<link rel="alternate" hreflang="${q.code}" href="${q.page}">`).join('\n')
  const options = editions.map(q=>`<a lang="${q.code}" hreflang="${q.code}" href="${offline?q.code+'.html':q.page}" data-edition="${q.initial}"${q.code===t.code?' aria-current="page"':''}>${esc(q.language)}</a>`).join('')
  return `<!doctype html>
<html lang="${t.code}">
<head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${csp}"><meta name="referrer" content="no-referrer">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#12463f">
<title>${title}</title><meta name="description" content="${esc(t.lead)}">
<link rel="canonical" href="${t.page}"><link rel="alternate" type="text/markdown" href="${t.page}index.md">
${alt}<link rel="alternate" hreflang="x-default" href="${dataset}">
<meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${esc(t.lead)}"><meta property="og:url" content="${t.page}"><meta property="og:site_name" content="FatePal">
<script type="application/ld+json">${ld}</script>
<style>${css}</style></head>
<body>
<header>
  <a href="${root}" class="brand">${logo} FatePal</a>
  <nav aria-label="FatePal"><a href="#chapters">${esc(t.matrix[3])}</a><a href="#data">${esc(t.all)}</a><a href="#method">${esc(t.download[0])}</a></nav>
  <details class="languages"><summary aria-label="${esc(t.action[7])}">◎　${esc(t.language)}</summary><nav>${options}</nav></details>
</header>
<main>
  <div class="intro"><p class="eyebrow">${esc(t.name)}　/　2021 — 2024</p>
    <h1>${esc(t.title)}</h1><p>${esc(t.lead)}</p>
  </div>
  <nav class="presets" aria-label="${esc(t.table[5])}">${presets.map((hash,i)=>jump(hash,t.preset[i])).join('')}</nav>
  <noscript><p>${esc(t.readme)} ${a('#data',t.all)}</p></noscript>
  <p id="invalid" role="alert" hidden>${esc(t.practical[0])}</p>
  <p id="summary" aria-live="polite" class="sr"></p>
  <div class="grid">${controls(t,v,st)}${results(t,v,st)}</div>
  ${chartLinks(t,v,st)}
  ${anthology(t)}
</main>
<footer><span>${credit} · ${version}</span>${a(project,'GitHub')}${a(license,'CC BY 4.0')}</footer>
<script type="application/json" id="study">${scope}</script><script>${js}</script>
</body></html>
`
}

export function markdown(t) {
  const st = locate(db,first,t.initial)
  const v = study(db,st)
  const ed = editionLinks(t,st,v)
  const link = (label,url) => `[${label}](${url})`
  const anchor = (h,label) => link(label,t.page+h)
  const row = a => '| '+a.join(' | ')+' |'
  const table = (header,rows) => [row(header),row(header.map(()=> '---')),...rows.map(row)].join('\n')
  const ab = [
    ['A','B'].map((_,i)=>v.charts[i].utc),
    ...['bazi','ziwei','pillars','life','body','ascendant','sign','midheaven','date'].map(field =>
      v.charts.map(c => ['ascendant','midheaven'].includes(field) ? c[field].toFixed(4)+'°' :
        field === 'date' ? v.event.date : field === 'sign' ? t.signs[c.sign] : c[field])),
  ]
  return [
    '# '+t.title,link('FatePal · '+t.name,t.page),t.lead,t.readme,
    presets.map((h,i)=>'- '+anchor(h,t.preset[i])).join('\n'),
    '## '+caption(t,st,v),t.rule,
    table([v.event.id,'A · '+t.labels[0],'B · '+t.labels[1]],ab.map((a,i)=>[t.fields[i],...a])),
    t.languages[st.language]+' · '+v.count.map((value,i)=>t.matrix[i+4]+' '+value+'/39').join(' · '),
    t.explain, link(t.action[3]+' · '+ed.name+' · '+ed.report.title,ed.chapter)+' · '+link(t.action[4]+' · '+ed.report.title,ed.reports),
    questions.map(i=>'## '+t['q'+i]+'\n\n'+t['a'+i]+'\n\n'+anchor(questionSamples[i-1],t.action[6])).join('\n\n'),
    '### '+t.inputs[5]+' · '+t.totals[0]+' · '+nums(t)(totals[0]),
    table(headings(t),overlap(t).map(({hash,cells})=>[...cells.slice(0,-1),anchor(hash,cells.at(-1))])),
    '## '+t.all,t.scope,
    totals.map((n,i)=>'- '+t.totals[i]+' · '+nums(t)(n)).join('\n'),
    table(t.table,listRows(t).map(({hash,cells})=>[...cells.slice(0,-1),anchor(hash,cells.at(-1))])),
    '## '+t.download[0],t.method,t.caution,
    more(t).filter(([,href])=>href!==t.page+'index.md').map(([label,href])=>'- '+link(label,href)).join('\n'),
    credit+' · '+version,
    editions.map(q=>link(q.language,q.page+'index.md')).join(' · '),
  ].join('\n\n') + '\n'
}

export function buildRepeatedTime(out) {
  const dest = join(out,category)
  mkdirSync(dest,{recursive:true})
  for (const name of names) writeFileSync(join(dest,name),read(name))
  return editions.map(t=>{
    const target = join(out,t.dir)
    mkdirSync(target,{recursive:true})
    writeFileSync(join(target,'index.html'),page(t))
    writeFileSync(join(target,'index.md'),markdown(t))
    return t.page
  })
}
