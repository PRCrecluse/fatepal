import { locales, names, registry, bodies } from './copy.mjs'
import { icon, wheel, esc } from './graphics.mjs'
import { placements, summary, stamp, explain, cusps, raw } from './report.mjs'
import { article, source } from './article.mjs'

function form(w, root) {
  const field = (id, label, value, extra, help = '') => `<label for="${id}">${label}
    <input id="${id}" autocomplete="off" value="${value}" spellcheck="false" required ${extra}>
    ${help ? `<small>${help}</small>` : ''}</label>`
  return `<form id="calculator" class="panel js" novalidate autocomplete="off">
   <div class="presets"><span>${w.examples}</span><div class="samples" role="group" aria-label="${w.examples}">${['taipei', 'alone', 'dateline'].map((key) => `<button class="preset" type="button" data-load="${key}" aria-pressed="${key === 'taipei'}">${w[key]}</button>`).join('')}</div></div>
   <div class="pair">
     ${field('date', w.date, '2024-04-08', 'type="date" min="1900-01-01" max="2099-12-31"')}
     ${field('time', w.time, '18:00:00', `type="text" aria-description="${w.timeHint}" placeholder="HH:mm:ss" maxlength="64"`)}
   </div>
   <div class="utc-note"><span id="civil" aria-hidden="true"></span> ${w.utcNote} <a href="${root + w.companion}birth-time/">${w.zoneTool} ↗</a></div>
   <label class="switch" for="located"><input id="located" type="checkbox" role="switch" checked><span aria-hidden="true"></span>${w.location}</label>
   <div id="place" class="pair">
     ${field('latitude', w.latitude, '25.033', 'type="text" maxlength="64" placeholder="−90 … +90"', w.north)}
     ${field('longitude', w.longitude, '121.5654', 'type="text" maxlength="64" placeholder="−180 … +180"', w.east)}
   </div>
   <p id="no-place" class="note" hidden>${w.noLocation}</p>
   <p id="error" class="warn" role="alert" hidden></p>
   <div class="form-actions">
     <button type="submit" class="primary"><span id="submit-text">${w.compare}</span>${icon('arrow')}</button>
     <button type="button" class="reset" id="reset" title="${w.resetTitle}">${icon('reset')}${w.reset}</button>
   </div>
   <p class="private">${icon('lock')}<span>${w.private}</span></p>
  </form>
  <div class="static"><p>${w.noscript}</p><p>${w.taipei} · 2024-04-08 18:00:00 UTC<br>${w.latitude} 25.033° · ${w.longitude} 121.5654°</p><a href="#taipei">${w.method} ↓</a></div>`
}
function chart(w, r, t) {
  return `<div class="orbits" id="chart" tabindex="-1">
    <div class="stage">
      <div id="wheel">${wheel(w, r, t)}</div>
      <div id="pending" hidden><span>${icon('star')}${w.edit}</span></div>
      <div class="controls js">
       <button aria-label="${w.previous}" type="button" data-step="-1">${icon('previous')}</button>
       <button aria-label="${w.next}" type="button" data-step="1">${icon('next')}</button>
      </div>
    </div>
    <div class="under-wheel">
      <div class="keys" id="keys"><span>${w.whole} <small>${w.wholeRing}</small></span><span>${w.equal} <small>${w.equalRing}</small></span></div>
      <p class="sky-caption"><span id="ring-help">${w.ringHint}</span> <span id="more-help">${w.legend}</span></p>
      <p class="caution" id="caution" hidden></p><div class="quick js">
        <label class="body-select" for="focus"><select id="focus" aria-label="${w.focus}">${bodies.map((b, i) => `<option value="${b}"${b === t.body ? ' selected' : ''}>${w.bodyNames[i]}</option>`).join('')}</select>${icon('more')}</label>
        <a href="#result" id="jump">${w.jump} ↓</a>
      </div>
    </div>
  </div>`
}
function result(w, r, t) {
  return `<section id="result" tabindex="-1">
    <div class="context" id="stamp">${stamp(w, r, 'taipei')}</div>
    <div id="stats">${summary(w, r)}</div>
    <div class="reading">
      <div class="compare" id="body-table">
        <div class="result-head"><h2 id="result-title">${w.output}</h2>
        <div class="filters js" id="filters" role="group" aria-label="${w.output}">
          <button type="button" data-filter="all" aria-pressed="true">${w.all}</button>
          <button type="button" data-filter="changed" aria-pressed="false">${w.changed} <span id="total">${r.changes.changedCount}</span></button>
        </div></div>
        <p class="caption js">${w.pick} <a id="proof-link" href="#trace">${w.evidence} ↓</a></p>
        <div id="list">${placements(w, r, t, false, false)}</div>
      </div>
      <section class="detail" id="trace" tabindex="-1"><h2 class="eyebrow">${w.evidence}</h2>
        <div id="explain">${explain(w, r, t)}</div><a class="js back" href="#body-table">↑ ${w.back}</a>
      </section>
    </div>
    <details id="cusps"><summary>${w.houseStarts} ${icon('more')}</summary>
      <div id="starts">${cusps(w, r)}</div></details>
    <details id="raw"><summary>${w.raw} ${icon('more')}</summary>
      <p>${w.rawHelp} ${w.rawPaths}</p>
      <button type="button" id="select-json" class="js secondary">${w.selectJson}</button>
      <pre id="json" tabindex="0">${esc(raw(r, t))}</pre>
    </details>
  </section>`
}
export function page(ctx) {
  const { w, r, t, root, url, urls, css, js, digest } = ctx
  const lang = w.lang
  const ld = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: w.title,
    url,
    inLanguage: lang,
    description: w.description,
    applicationCategory: 'ReferenceApplication',
    operatingSystem: 'Any',
    browserRequirements: 'JavaScript',
    isAccessibleForFree: true,
    author: { '@type': 'Organization', name: 'FatePal', url: 'https://fatepal.ai/' },
    isPartOf: { '@type': 'WebSite', name: 'FatePal Chart Lab', url: root },
    citation: source,
    hasPart: [
      ['taipei', w.taipei],
      ['method', w.method],
      ['instant', w.alone],
      ['study', w.studyId],
      ...(ctx.regional ? [['regional', ctx.regional.title]] : []),
    ].map(([fragment, name]) => ({ '@type': 'WebPageElement', name, url: url + '#' + fragment })),
  }).replaceAll('<', '\\u003c')
  const csp = `default-src 'none'; style-src ${digest(css)}; script-src ${digest(ld)} ${digest(js)}; base-uri 'none'; form-action 'none'; object-src 'none'; connect-src 'none'; img-src data:`
  const favicon = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="#103b34" rx="5"/><path d="M12 1Q13 11 23 12Q13 13 12 23Q11 13 1 12Q11 11 12 1" fill="#ffda99"/></svg>`,
  )
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="referrer" content="no-referrer"><meta name="theme-color" content="#103b34">
<title>${esc(w.title)}</title><meta name="description" content="${esc(w.description)}">
<link rel="icon" href="data:image/svg+xml,${favicon}">
<link rel="canonical" href="${url}">${urls.map((u, i) => `<link rel="alternate" hreflang="${locales[i]}" href="${u}">`).join('')}
<link rel="alternate" hreflang="x-default" href="${urls[0]}"><link rel="alternate" type="text/markdown" href="${url}index.md">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(w.title)}"><meta property="og:description" content="${esc(w.description)}">
<meta property="og:url" content="${url}"><meta property="og:locale" content="${registry[w.i].og}">
<style>${css}</style><script type="application/ld+json">${ld}</script></head>
<body${registry[w.i].longLabels ? ' class="long-labels"' : ''}>
<a class="skip" href="#chart">${w.skip}</a>
<header><div class="wrap top">
  <a class="brand" href="${root}">${icon('star')}FatePal <span>Chart Lab</span></a>
  <div class="languages${urls.length > 6 ? ' many' : ''}">
  <button class="js" id="language-toggle" type="button" aria-controls="languages" aria-expanded="false" aria-label="${w.languages} · ${names[w.i]}">${names[w.i]} ${icon('more')}</button>
  <nav id="languages" aria-label="${w.languages}">${names.map((name, i) => `<a href="${urls[i]}" lang="${locales[i]}" hreflang="${locales[i]}"${i === w.i ? ' aria-current="page"' : ''}>${name}</a>`).join('')}</nav></div>
  <a class="github" href="${source}">GitHub ${icon('up')}</a>
</div></header>
<main>
 <section class="hero" id="lab">
   <div class="wrap console"><div class="entry">
     <p class="eyebrow">${icon('star')}${w.kicker}</p>
     <h1>${w.h1}</h1><p class="intro">${w.intro}</p>
     ${form(w, root)}
     ${ctx.regional ? `<a class="local-shortcut" href="#regional">${esc(ctx.regional.shortcut)} ↓</a>` : ''}
   </div>${chart(w, r, t)}</div>
   <p class="sr" id="announce" role="status" aria-live="polite" aria-atomic="true"></p>
 </section>
 <div class="wrap below">${result(w, r, t)}${article(ctx)}</div>
</main>
<footer><div class="wrap"><a href="${root}">${icon('star')}FatePal Chart Lab</a>
  <a href="#lab">${w.h1} ↑</a></div></footer>
<script>${js}</script></body></html>`
}
