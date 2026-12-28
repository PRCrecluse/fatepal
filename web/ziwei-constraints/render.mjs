import { createHash } from 'node:crypto'
import { locales, languages } from './words.mjs'
import { placement, short } from './rules.mjs'

const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const hash = body => "'sha256-" + createHash('sha256').update(body).digest('base64') + "'"
const step = (node, path) => path.split('.').reduce((v, n) => v.children[Number(n)], node)
const native = (ex, side, path) => step(ex.sides[side].rule.checks, path)
const name = (c, ex) => ex.titles[c.key]
const heading = (c, ex) => name(c,ex) + (c.i === 2 ? '' : ' · ' + ex.name)
const run = arg => 'node experiments/ziwei-six/run.mjs . ' + arg
const scripts = run('--all') + '\n' + run('--proof')
const cc = 'https://creativecommons.org/licenses/by/4.0/'
const mit = 'https://github.com/PRCrecluse/fatepal/blob/v1.5.0/LICENSE'
const ringOrder = [...'巳午未申辰酉卯戌寅丑子亥']
const logo = '<svg width="34" height="34" aria-hidden="true" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="18" stroke="#247462"/><circle cx="20" cy="20" r="12" stroke="#247462"/><path d="M20 5L23 17L35 20L23 23L20 35L17 23L5 20Q20 20 20 5Z" fill="#b16a2b"/></svg>'
const formula = (s, i) => i === 1 ? s.replaceAll('太陽','太阳').replaceAll('廉貞','廉贞') : s
const valueKey = (v, t) => v === 'matched' ? t.pass : t.fail
const pageCommand = (cmd, t) => `<div class="command"><pre><code>${esc(cmd)}</code></pre><button type="button" hidden data-copy="${t.copy}" data-copied="${t.copied}" data-manual="${t.manual}" aria-live="polite">${t.copy}</button></div>`
const other = (c, ex) => c.examples.find(e => e.id === ex.spec.cross)
const commandTime = side => side.input.time + ' · ' + side.utc
const proofPaths = list => list.map(f => f.pointer + ' = ' + JSON.stringify(f.value)).join('\n')

function hero(c) {
  const { t, i, examples: [e] } = c
  const headline=i===0?t.headline:' <span>'+t.headline.slice(0,8)+'</span><wbr><span>'+t.headline.slice(8)+'</span>'
  const rows = e.spec.checks.map(row => `<tr><th scope="row">${esc(row[i+1])}</th>${[0,1].map(j => {
    const status = native(e,j,row[0]).status
    return `<td class="flag-${status}">${status === 'matched' ? '✓' : '×'} ${valueKey(status,t)}</td>`
  }).join('')}</tr>`).join('')
  return `<section class="hero">
    <div><p class="eyebrow">${t.tag}</p><h1>${headline}</h1><p class="lead">${t.intro}</p>
      <nav class="quick"><a href="#guide">${t.jump}</a><a href="#method">${t.method}</a><a href="#replay">${t.replay}</a></nav>
    </div>
    <aside class="opening"><p class="date">${e.date}</p><h2>${esc(i===0?heading(c,e):name(c,e))}</h2>
      <table><thead><tr><th scope="col">${t.conditions}</th><th scope="col">${e.earlier}</th><th scope="col">${e.later}</th></tr></thead>
      <tbody>${rows}<tr><th scope="row">${t.status}</th>${e.statuses.map(s=>`<td><code>${s}</code></td>`).join('')}</tr></tbody></table>
      <p>${t.teaser}</p><a href="#${e.id}">${t.first} <span aria-hidden="true">↓</span></a>
    </aside>
  </section>`
}

function diagram(c,e,j) {
  const { t, i, order } = c
  const { items, anchor, around } = e.spec
  const side = e.sides[j], pos = side.positions
  const anchorIndices = anchor.map(k => order.indexOf(pos[k]))
  const status = side.rule.status
  const cells = ringOrder.map(b => {
    const k = order.indexOf(b)
    const d = (k - anchorIndices[0] + 12) % 12
    const focus = anchorIndices.includes(k)
    const near = around === 'branch' ? b === '午' : around === 'neighbor' ? [1, 11].includes(d)
      : around === 'external' && [4, 6, 8].includes(d)
    const highlighted = items.filter(name=>pos[name]===b)
    return `<div data-branch="${b}" class="cell${focus?' focus':''}${near?' near':''}${highlighted.length?' placed':''}"><b>${b}</b>${highlighted.map(k=>`<span>${short(k,i)}</span>`).join('')}</div>`
  }).join('')
  return `<div class="map map-${j}" aria-hidden="true" data-time="${side.input.time}">
    <div class="center"><span>${e.date}</span><b>${side.input.time}</b><strong>${t[status]}</strong><code>${status}</code></div>${cells}
  </div>`
}

function matrix(c,e) {
  const { t,i }=c
  const { spec, sides } = e
  const header = `<thead><tr><th scope="col">${t.positions}</th><th scope="col">${e.earlier}</th><th scope="col">${e.later}</th></tr></thead>`
  const positions = spec.items.map(k=>`<tr data-key="${k}"><th scope="row">${placement(k,i)}</th>${sides.map(side=>`<td>${side.positions[k]}</td>`).join('')}</tr>`).join('')
  const checks = spec.checks.map(row => {
    const path = row[0]
    const nested = path.includes('.'), parent = native(e,0,path).children
    const values = sides.map((side,j) => {
      const status = native(e,j,path).status
      return `<td data-result="${status}"><span aria-hidden="true">${status==='matched'?'✓':'×'}</span> ${valueKey(status,t)}</td>`
    }).join('')
    return `<tr class="check${nested?' nested':''}${parent?' group':''}" data-check="${path}"><th scope="row">${esc(row[i+1])}</th>${values}</tr>`
  }).join('')
  return `<table class="matrix"><caption class="sr">${esc(heading(c,e))} · ${e.date} · ${t.conditions}</caption>${header}
    <tbody class="positions">${positions}</tbody><tbody>
    <tr class="rule-heading"><th colspan="3" scope="rowgroup">${t[e.spec.mode]}</th></tr>${checks}
    <tr class="full"><th scope="row">${t.status}</th>${e.statuses.map(v=>`<td data-status="${v}">${t[v]}<code>${v}</code></td>`).join('')}</tr></tbody>
  </table>`
}

function evidence(c,e) {
  const { t } = c
  const notes = e.sides.map((s,j) => {
    const lines = e.spec.checks.map(row => {
      const v=native(e,j,row[0])
      return `<li>${esc(v.label)} <code>${v.status}</code></li>`
    }).join('')
    return `<section><h4>${commandTime(s)}</h4><p><code>${esc(s.rule.checks.label)} · ${s.rule.status}</code></p>
        <ul lang="zh-Hant">${lines}</ul><h5>${t.pointers}</h5><pre>${esc(proofPaths(s.fields))}</pre>
        <h5>${t.anchors}</h5><pre>${esc(proofPaths(s.additional_anchor_fields))}</pre>
        <h5>SHA-256</h5><code class="sha">${s.root_sha256}</code></section>`
  }).join('')
  return `<details><summary>${t.native}</summary>
    <div class="detail"><p>${t.profile} · <code>${e.sides[0].root_document}</code></p><p>${t.lookup}</p>
    <div class="evidence">${notes}</div></div></details>`
}

function article(c,e) {
  const {t,i}=c
  const {spec,id}=e, peer=other(c,e)
  const rad = e.sides.map((s,j)=>{
    const key=id+'-time-'+j
    return `<input id="${key}" type="radio" class="choice choice-${j} sr" name="clock-${id}"${j===0?' checked':''}>
      <label for="${key}">${s.input.time}<span class="sr"> · ${t[s.rule.status]} · ${s.utc}</span></label>`
  }).join('')
  const control = id==='blade-at-noon'
  return `<article id="${id}" class="example${control?' comparison':''}">
    <header class="rule-head"><div><p class="eyebrow">${e.number} · ${control?t.control+' · ':''}${e.date}${i===1?' · 原名「'+esc(e.name)+'」':''}</p>
    <h2><a href="#${id}">${esc(name(c,e))}</a>${i!==0?'':` <span lang="zh-Hant">${esc(e.name)}</span>`}</h2></div>
    <div class="link-pair"><a class="permalink" href="#${id}"><code>#${id}</code></a><a href="${c.finder}#ziwei-${id}">${t.catalog} ↗</a></div></header>
    <p class="story">${esc(spec.story[i])}</p>
    <fieldset class="switch"><legend class="sr">${esc(name(c,e))} · ${t.select}</legend>
      <span class="switch-label">${t.select} · UTC+08:00</span>${rad}
      <div class="pair">
        <div class="diagram">
          ${diagram(c,e,0)}${diagram(c,e,1)}
          <div class="legend"><span class="swatch">${t.anchor}</span>${spec.around?`<span class="swatch zone">${t[spec.around]}</span>`:''}</div>
          <p class="instant">${e.sides.map((side,n)=>`<time class="instant-${n}" datetime="${side.utc}">${side.utc}</time>`).join('')}</p>
        </div>
        <div>${matrix(c,e)}</div>
      </div>
    </fieldset>
    <section class="reason"><h3>${control?t.variant:t.reason}</h3><p>${esc(spec.proof[i])}</p>
      ${spec.formula?`<code class="formula">${esc(formula(spec.formula,i))}</code>`:''}
      ${peer?`<a class="peer" href="#${peer.id}">${esc(heading(c,peer))} →</a>`:''}
    </section>
    ${spec.note?`<p class="note"><strong>${t.note}</strong> · ${esc(spec.note[i])}</p>`:''}
    ${evidence(c,e)}
    <div class="replay-row">${pageCommand(run(id),t)}<a href="#guide">↑ ${t.top}</a></div>
  </article>`
}

function method(c) {
  const { t, dimensions }=c
  const { ziwei,life,bodyOffsets,years,empty_star_clear }=dimensions
  const factors=[ziwei,life,bodyOffsets.length,years,empty_star_clear.length]
  const combo=factors.map((v,n)=>`<li><b>${v}</b>${t.factors[n]}</li>`).join('')
  return `<section class="method" id="method"><p class="eyebrow">${t.tag}</p><h2>${t.method}</h2>
    <p>${t.methodText}</p>
    <div class="equation"><ul>${combo}</ul><div><b>103,680</b><span>${t.combos}</span></div></div>
    <p>${t.methodEnd}</p><h3>${t.corpus}</h3><p>${t.coverage}</p>
    <p>${t.sourceNote}</p><p>${t.scope}</p>
  </section>
  <section id="replay" class="method"><h2>${t.replay}</h2><p>${t.replayText}</p>
    ${pageCommand(scripts,t)}<p>${t.fallback}</p>${pageCommand(c.fallback,t)}</section>
  <section id="sources" class="sources"><h2>${t.source}</h2>
    <nav>${c.sources.map((s,n)=>`<a href="${s}">${t.links[n]}</a>`).join('')}</nav>
    <p>${t.attribution}</p>
    <p>FatePal ${c.version} · <code>${c.profile}</code> · <a href="${cc}">CC BY 4.0</a> · <a href="${mit}">MIT</a></p>
  </section>`
}

export function html(c){
  const {t,i,url,urls,lang,examples,css,client}=c
  const mark={
    '@context':'https://schema.org','@type':'WebPage','@id':url+'#page',url,
    name:t.title,description:t.intro,inLanguage:lang,isAccessibleForFree:true,
    isPartOf:{'@type':'WebSite',name:'FatePal Chart Lab',url:c.root},
    mainEntity:{'@type':'ItemList',numberOfItems:examples.length,itemListElement:examples.map((e,k)=>({
      '@type':'ListItem',position:k+1,url:url+'#'+e.id,name:heading(c,e),
      item:{'@type':'DefinedTerm','@id':url+'#'+e.id,termCode:e.id,name:name(c,e),alternateName:e.name,description:e.spec.proof[i]},
    }))},
    license:cc,
  }
  const json=JSON.stringify(mark).replaceAll('<','\\u003c')
  const policy=`default-src 'none'; style-src ${hash(css)}; script-src ${hash(client)} ${hash(json)}; base-uri 'none'; form-action 'none'; connect-src 'none'; img-src data:`
  const alts=urls.map((href,n)=>`<link rel="alternate" hreflang="${locales[n]}" href="${href}">`).join('')
  const links=urls.map((href,n)=>`<a data-language="${href}" lang="${locales[n]}" hreflang="${locales[n]}" href="${href}"${i===n?' aria-current="page"':''}>${languages[n]}</a>`).join('')
  const toc=examples.map(e=>`<a href="#${e.id}"><span>${e.number}</span><b>${esc(name(c,e))}</b></a>`).join('')
  return `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${policy}">
<meta name="referrer" content="no-referrer">
<title>${esc(t.title)} · FatePal</title>
<meta name="description" content="${esc(t.intro)}">
<link rel="canonical" href="${url}"><link rel="alternate" type="text/markdown" href="${url}index.md">
${alts}<link rel="alternate" hreflang="x-default" href="${urls[0]}">
<meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.intro)}">
<meta property="og:url" content="${url}"><meta property="og:type" content="website">
<style>${css}</style><script type="application/ld+json">${json}</script>
</head><body id="top">
<a class="skip" href="#guide">${t.skip}</a>
<header class="mast"><a class="brand" href="${c.root}#lang=${lang}">${logo}FatePal</a>
<nav aria-label="${t.language}">${links}</nav><a href="${c.finder}">${t.browse} →</a></header>
<main>${hero(c)}
<section id="guide" class="guide"><div class="guide-head"><h2>${t.jump}</h2><a href="${url}index.md">Markdown ↗</a></div>
<nav aria-label="${t.groups}" class="toc">${toc}</nav><p>${t.setup} ${t.how}</p></section>
${examples.map(e=>article(c,e)).join('\n')}
${method(c)}</main>
<footer>FatePal Chart Lab · v${c.version}<nav><a href="${c.project}">GitHub</a><a href="${c.finder}">${t.browse}</a><a href="#guide">↑ ${t.top}</a></nav></footer>
<script>${client}</script></body></html>
`
}

const tick=String.fromCharCode(96)
const inline=x=>tick+x+tick
const fenced=(text,language='text')=>tick.repeat(3)+language+'\n'+text+'\n'+tick.repeat(3)
const link=(label,href)=>'['+label+']('+href+')'

export function markdown(c){
  const { t,i,url,urls,examples }=c
  const out=[
    '# '+t.title,
    link(t.jump,url+'#guide')+' · '+link(t.browse,c.finder)+' · '+urls.map((u,n)=>link(languages[n],u+'index.md')).join(' · '),
    t.intro,t.scope,t.setup,
    examples.map(e=>e.number+'. '+link(heading(c,e),url+'#'+e.id)).join('\n'),
  ]
  for(const e of examples){
    const {spec}=e
    out.push('## '+heading(c,e),inline(e.id)+' · '+link(e.date,url+'#'+e.id)+' · '+link(t.catalog,c.finder+'#ziwei-'+e.id),
      spec.story[i])
    const table=['| '+t.positions+' | '+e.earlier+' | '+e.later+' |','| --- | --- | --- |']
    for(const k of spec.items)table.push('| '+placement(k,i)+' | '+e.sides.map(s=>s.positions[k]).join(' | ')+' |')
    out.push(table.join('\n'), '**'+t[spec.mode]+'**')
    const matrix=['| '+t.conditions+' | '+e.earlier+' | '+e.later+' |','| --- | --- | --- |']
    for(const row of spec.checks){
      const values=e.sides.map((s,j)=>{
        const check=native(e,j,row[0])
        return valueKey(check.status,t)+' '+inline(check.status)
      })
      matrix.push('| '+(row[0].includes('.')?'↳ ':'')+row[i+1]+' | '+values.join(' | ')+' |')
    }
    matrix.push('| **'+t.status+'** | '+e.statuses.map(v=>t[v]+' '+inline(v)).join(' | ')+' |')
    out.push(matrix.join('\n'),spec.proof[i])
    if(spec.formula)out.push(inline(formula(spec.formula,i)))
    if(spec.note)out.push('**'+t.note+'** · '+spec.note[i])
    if(spec.cross)out.push(link(heading(c,other(c,e)),url+'#'+spec.cross))
    out.push('### '+t.native,t.lookup)
    for(const [j,s] of e.sides.entries()){
      out.push('#### '+commandTime(s),
        inline(s.root_document)+' · SHA-256 '+inline(s.root_sha256),
        fenced([s.rule.checks.label+' = '+s.rule.status,...spec.checks.map(([p])=>{
          const n=native(e,j,p)
          return (p.includes('.')?'    ':'  ')+n.label+' = '+n.status
        })].join('\n')),
        t.pointers, fenced(proofPaths(s.fields)),
        t.anchors, fenced(proofPaths(s.additional_anchor_fields)))
    }
    out.push(fenced(run(e.id),'sh'))
  }
  out.push('## '+t.method,t.methodText,
    [12,12,6,60,2].map((n,k)=>n+' '+t.factors[k]).join(' × ')+' = 103,680 '+t.combos,
    t.methodEnd, '### '+t.corpus,t.coverage,t.sourceNote,t.scope,
    '## '+t.replay,t.replayText,fenced(scripts,'sh'),t.fallback,fenced(c.fallback,'sh'),
    '## '+t.source,c.sources.map((href,n)=>link(t.links[n],href)).join(' · '),t.attribution,
    'FatePal '+c.version+' · '+inline(c.profile)+' · '+link('CC BY 4.0',cc)+' · '+link('MIT',mit))
  return out.join('\n\n')+'\n'
}
