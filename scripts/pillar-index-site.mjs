// SPDX-License-Identifier: MIT
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import { edition as txt } from '../web/pillar-index/links.mjs'
import { languages } from '../web/reverse-lab/words.mjs'
import { compareClocks, views } from '../experiments/pillar-index/compare.mjs'
import { at, find, policies, label, minuteOf } from '../experiments/pillar-index/index.mjs'

const repo = 'https://github.com/PRCrecluse/fatepal'
const release = repo + '/releases/tag/pillar-index-v1.0.0'
const download = repo + '/releases/download/pillar-index-v1.0.0/'
const parquet = download + 'intervals.parquet'
const kit = download + 'FatePal-Pillar-Index-1.0.0.zip'
const sources = repo + '/tree/pillar-index-v1.0.0/experiments/pillar-index'
const cc = 'https://creativecommons.org/licenses/by/4.0/'
const host = new URL('../web/pillar-index/', import.meta.url)
const study = new URL('../experiments/pillar-index/', import.meta.url)
const read = (name, folder = host) => readFileSync(new URL(name, folder), 'utf8')
const css = () => read('style.css')
const data = name => read(name, study)
const esc = t => String(t).replaceAll('&', '&amp;').replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const pin = text => "'sha256-" + createHash('sha256').update(text).digest('base64') + "'"
const encode = o => JSON.stringify(o).replaceAll('<', '\\u003c')
const a = (url, name) => `<a href="${esc(url)}">${esc(name)}</a>`
const link = (url, text) => `[${text}](${url})`
const path = l => l.folder + 'pillar-index/'
const place = (l, site) => site + path(l)
const presets = {
  qingming: ['2024-04-04T15:05', 'solar_23'],
  lichun: ['2008-02-04T19:14', 'solar_23'],
  zi: ['1995-06-15T23:37', 'solar_00'],
  june: ['1995-06-15T09:37', 'civil_23'],
  apart: ['1921-11-08T06:30', 'solar_23'],
}
const extras = data('additional.csv').trimEnd().split('\n').slice(1).map(line => {
  const [pairs, start, , minutes, edge] = line.split(',')
  return [start, pairs, +minutes, edge]
})
const fig = [
  ['15:02', '14:59:07', '丁卯', '己未'], ['15:03', '15:00:07', '丁卯', '庚申'],
  ['15:04', '15:01:07', '丁卯', '庚申'], ['15:05', '15:02:07', '丁卯', '庚申'],
  ['15:06', '15:03:07', '戊辰', '庚申'],
]
const records = JSON.parse(data('summary.json'))
const dataset = 'FatePal Pillar Index'
const methods = repo + '/blob/main/notebooks/pillar-index/README.md'
const catalog = (l, site) => site + l.folder + 'datasets/#intervals'
const icon = `<svg viewBox="0 0 42 42" width="36" height="36" fill="none" stroke="currentColor" aria-hidden="true">
<circle cx="21" cy="21" r="19" stroke-width="1.6"/><circle cx="21" cy="21" r="15.5" stroke-width="3" stroke-dasharray=".75 3.308"/><path d="M9 21h24M21 9v24"/><path d="m24 22-9 10 3-12 9-10z" stroke-width="1.4" fill="#dca850"/></svg>`
function arc() {
  const ticks = Array.from({ length: 72 }, (_, i) =>
    `<path transform="rotate(${5 * i})" d="M0 110v${i % 6 ? 5 : 13}"/>`).join('')
  return `<svg class="arc" aria-hidden="true" viewBox="-127 -127 254 254" fill="none" stroke="currentColor">
  <circle r="125"/><circle r="105"/><circle r="79"/><path d="M-125 0h250M0-125v250"/>
  <g>${ticks}</g><g transform="rotate(-30)"><ellipse rx="106" ry="34"/><circle cx="54" cy="29" r="6" fill="currentColor"/></g></svg>`
}

const official = l => 'https://fatepal.ai/' + (l.lang === 'zh-CN' ? '' : l.lang.toLowerCase() + '/') + 'tools/birth-hour'
function refs(site, l, t) {
  return [
    [kit, t.refs[2]], [parquet, 'Parquet'], [sources, t.refs[1]], [release, dataset + ' 1.0.0'],
    [site + 'pillar-index/additional.csv', t.refs[3]], [site + 'pillar-index/summary.json', 'JSON'],
    [records.comparison.source, 'OpenFate BaZi Corpus 2.1.0'],
    [repo + '/blob/pillar-index-v1.0.0/huggingface/pillar-index/attribution.txt', t.refs[4]],
    [site + l.folder + 'reverse-bazi/', t.nav[2]], [cc, 'CC BY 4.0'],
  ]
}
function display(t, site, l) {
  const reference = refs(site, l, t)
  const table = [t.table, Array(4).fill('---'), ...fig].map(row => '| ' + row.join(' | ') + ' |').join('\n')
  const example = at(presets.qingming[0]).solar_23
  const rule = t.choice[0] + ' · 23:00'
  const readings = find(example, 'solar_23').map(r => {
    const when = r.start.replace('T', ' ') + ' – ' + label(minuteOf(r.stop) - 1).slice(11)
    return when + ' · ' + r.minutes + ' ' + t.results[7]
  })
  const labels = Object.keys(presets).map((key, i) => link(place(l, site) + '#' + key, t.example[i]))
  const content = [
    '# ' + t.meta[3], t.meta[2], t.form[6], link(place(l, site), t.form[5]), labels.join(' · '),
    t.refs[0] + ' · 2024-04-04', '## ' + t.qa[0], '**' + example + '** · ' + rule,
    readings.map(s => '- ' + s).join('\n'), t.results[2], t.qa[1], table, '## ' + t.qa[2], t.qa[3],
    link(records.comparison.source, 'OpenFate BaZi Corpus 2.1.0') + ' · ' + link(site + 'pillar-index/additional.csv', t.refs[3]),
    '## ' + t.clockQuestion[0], t.clockQuestion[1], t.clockQuestion[2],
    link(place(l, site) + '#apart', t.example[4]) + ' · ' + link(methods, t.clockSummary.method),
    '## ' + t.clockSummary.example, t.clockSummary.answer,
    link(catalog(l, site), t.clockSummary.catalog) + ' · ' + link(site + 'datasets/overlap.json', 'JSON'),
    '## ' + t.qa[4], t.qa[5], link(official(l), t.refs[6]), '## ' + dataset + ' 1.0.0', t.refs[5],
    reference.map(([url, text]) => '- ' + link(url, text)).join('\n'),
    languages.map(b => link(place(b, site), b.label)).join(' · '),
  ].join('\n\n') + '\n'
  const html = `<article id="method">
 <div class="kicker">${esc(t.refs[0])} · 2024-04-04</div>
 <h2>${esc(t.qa[0])}</h2>
 <p class="fixed">${example} · ${esc(rule)}</p>
 <ul class="example-list">${readings.map(s => '<li>' + esc(s) + '</li>').join('')}</ul>
 <small>${esc(t.results[2])}</small><p>${esc(t.qa[1])}</p>
 <div class="scroll"><table><thead><tr>${t.table.map(s => `<th scope="col">${esc(s)}</th>`).join('')}</tr></thead>
 <tbody>${fig.map(([civil, solar, month, hour]) => `<tr><th scope="row">${civil}</th><td>${solar}</td><td>${month}</td><td>${hour}</td></tr>`).join('')}</tbody></table></div>
 <h2>${esc(t.qa[2])}</h2><p>${esc(t.qa[3])}</p>
 <p class="cite">${a(records.comparison.source, 'OpenFate BaZi Corpus 2.1.0')} · ${a(site + 'pillar-index/additional.csv', t.refs[3])}</p>
 <h2>${esc(t.clockQuestion[0])}</h2><p>${esc(t.clockQuestion[1])}</p><p>${esc(t.clockQuestion[2])}</p>
 <p class="cite">${a(place(l, site) + '#apart', t.example[4])} · ${a(methods, t.clockSummary.method)}</p>
 <h2>${esc(t.clockSummary.example)}</h2><p>${esc(t.clockSummary.answer)}</p>
 <p class="cite">${a(catalog(l, site), t.clockSummary.catalog)} · ${a(site + 'datasets/overlap.json', 'JSON')}</p>
 <h2>${esc(t.qa[4])}</h2><p>${esc(t.qa[5])}</p>
 <p class="cite">${a(official(l), t.refs[6])}</p>
 <h2 id="data">${dataset} 1.0.0</h2><p>${esc(t.refs[5])}</p>
 <ul class="resources">${reference.map(([url, name]) => `<li>${a(url, name)}</li>`).join('')}</ul>
</article>`
  return { content, html }
}

function search(t) {
  const radio = (name, ids, options) => `<fieldset><legend>${esc(t.form[name === 'clock' ? 3 : 4])}</legend><div class="choice">${ids.map((key, i) =>
    `<label><input type="radio" name="${name}" id="${name === 'clock' ? key : 'r-' + key}" value="${key}"${i === 0 ? ' checked' : ''}><span>${esc(options[i])}</span></label>`).join('')}</div></fieldset>`
  const heads = t.pair.map((s, i) => `<label>${esc(s)}<select id="pair-${i}"></select></label>`)
  const rows = policies.map((key, i) => `<button id="${key}" type="button" class="pillarrow"><span class="rule">${esc(t.choice[i < 2 ? 0 : 1])} <b>${key.slice(-2)}:00</b></span>${t.pair.map(() => '<span class="glyph"></span>').join('')}</button>`)
  return `<div id="app" hidden>
<div class="presets" id="search" aria-label="${esc(t.nav[4])}">
 ${Object.keys(presets).map((key, i) => `<button id="eg-${key}" type="button"><span id="${key}">${esc(t.example[i])}</span></button>`).join('')}
</div>
<div class="board">
 <form id="lookup" autocomplete="off" novalidate>
  <label for="pillars" class="field">${esc(t.form[0])}</label>
  <input id="pillars" type="text" maxlength="96" placeholder="${esc(t.form[1])}" autocomplete="off" spellcheck="false" aria-describedby="error">
  <p role="alert" id="error" hidden></p>
  <details id="choose"><summary>${esc(t.form[2])}</summary><div class="pickers">${heads.join('')}</div></details>
  ${radio('clock', ['solar', 'civil'], t.choice)}
  ${radio('change', ['23', '00'], t.choice.slice(2))}
  <button type="submit" class="action" id="go">${esc(t.form[5])}<span aria-hidden="true">↗</span></button>
 </form>
 <section class="output" id="result" tabindex="-1" aria-label="${esc(t.results[0])}">
  ${arc()}
  <p id="dirty" hidden>${esc(t.errors[2])}</p>
  <div id="complete">
   <div class="kicker" id="policy"></div>
   <h2 id="summary"></h2>
   <div class="stats" role="status" aria-live="polite" aria-atomic="true">
    <div><strong id="matches"></strong><span>${esc(t.results[0])}</span></div>
    <div><strong id="duration"></strong><span>${esc(t.results[1])}</span></div>
   </div>
   <div id="missing" hidden><p>${esc(t.results[5])}</p><p>${esc(t.results[6])}</p></div>
   <div id="windows"></div>
   <p id="inclusive">${esc(t.results[2])}</p>
   <div class="download">${esc(t.results[4])}<button type="button" id="csv">CSV</button><button type="button" id="json">JSON</button></div>
   <a class="compare-jump" href="#clock-compare">${esc(t.clockSummary.all)} ↓</a>
  </div>
 </section>
</div>
<p class="privacy">${esc(t.form[7])}</p>
<section id="clock-compare" aria-labelledby="clock-title" tabindex="-1" hidden>
 <div class="kicker" id="clock-heading"></div>
 <h2 id="clock-title">${esc(t.clockSummary.compare)}</h2>
 <p class="clock-desc">${esc(t.results[2])}</p>
 <div class="clock-picks" role="group" aria-labelledby="clock-title">
 ${views.map(k => `<button type="button" data-clock="${k}" aria-controls="clock-details" aria-pressed="${k==='either'}"><span>${esc(t.clockSummary[k])}</span><span class="clock-count"><b id="total-${k}"></b> ${esc(t.clockSummary.minute)}</span></button>`).join('')}
 </div>
 <div id="clock-details">
   <p id="clock-status" aria-live="polite" aria-atomic="true"></p>
   <div id="clock-results"></div>
 </div>
 <div class="clock-exports"><span>${esc(t.results[4])} · ${esc(t.clockSummary.either)}</span>
 <button id="clock-csv" type="button">CSV</button><button id="clock-json" type="button">JSON</button></div>
</section>
<section class="inspect" id="inspect" tabindex="-1">
 <h2>${esc(t.inspect[0])}</h2>
 <form id="check" autocomplete="off" novalidate>
  <label>${esc(t.inspect[1])}<input type="date" required id="date" min="1900-01-01" max="2099-12-31"></label>
  <label>${esc(t.inspect[2])}<input type="time" required id="time" step="60"></label>
  <button type="submit" id="probe">${esc(t.inspect[3])}</button>
 </form>
 <p id="probe-error" role="alert" hidden>${esc(t.errors[1])}</p>
 <div class="cursor"><button id="prev" type="button" aria-label="${esc(t.inspect[4])}">−1</button>
 <output id="minute" for="date time slider"></output>
 <button id="next" type="button" aria-label="${esc(t.inspect[5])}">+1</button></div>
 <input type="range" aria-label="${esc(t.inspect[2])}" id="slider" step="1">
 <div class="ticks" aria-hidden="true"><span id="time-a"></span><span id="time-b"></span><span id="time-c"></span></div>
 <div class="pillarrow titles"><span>${esc(t.form[3])}</span>${t.pair.map(v => `<span>${esc(v)}</span>`).join('')}</div>
 ${rows.join('\n')}
 <p class="hint">${esc(t.inspect[6])}</p>
</section>
<section class="more"><h2>${esc(t.more[0])} <span id="total"></span></h2>
 <p class="hint">${esc(t.more[7])}</p>
 <p class="selected" id="chosen" aria-live="polite"></p>
 <div class="pick-extra">
  <select id="filter" aria-label="${esc(t.more[0])}">${['any', 'one', 'startsAtJie', 'endsAtJie', 'clippedAtEnd'].map((v, i) =>
    `<option value="${v}">${esc(t.more[i + 1])}</option>`).join('')}</select>
  <select id="extra" aria-label="${esc(t.nav[4])}"></select><button id="load" type="button">${esc(t.more[6])}</button>
 </div>
</section>
</div>`
}

function structured(l, t, site) {
  const url = place(l, site), main = place(languages[0], site)
  const creator = { '@type': 'Organization', name: 'FatePal', url: 'https://fatepal.ai/' }
  const id = (name) => ({ '@id': url + '#' + name })
  const app = { '@type': 'WebApplication', ...id('app'), url, name: t.meta[0], description: t.meta[2], inLanguage: l.lang,
    isBasedOn: { '@id': main + '#data' }, applicationCategory: 'EducationalApplication', operatingSystem: 'Any',
    isAccessibleForFree: true, creator, softwareVersion: '1.1.0',
    featureList: [t.form[5], t.inspect[0], t.clockSummary.compare] }
  const web = { '@type': 'WebPage', '@id': url, inLanguage: l.lang, url, name: t.meta[0], description: t.meta[2],
    mainEntity: id('app'), about: { '@id': main + '#data' }, author: creator }
  const source = { '@type': 'Dataset', '@id': main + '#data', url: main, name: dataset, description: t.refs[5] + ' ' + t.form[6],
    license: cc, version: '1.0.0', identifier: release, creator, isAccessibleForFree: true, temporalCoverage: '1900-01-01/2099-12-31',
    variableMeasured: ['start', 'stop', 'minutes', ...policies], citation: records.comparison.source,
    distribution: [{ '@type': 'DataDownload', contentUrl: parquet, encodingFormat: 'application/vnd.apache.parquet' },
      { '@type': 'DataDownload', contentUrl: kit, encodingFormat: 'application/zip' }] }
  return encode({ '@context': 'https://schema.org', '@graph': [web, app, source] })
}

async function script() {
  const output = await build({
    entryPoints: [fileURLToPath(new URL('client.mjs', host))], bundle: true,
    minify: true, charset: 'utf8', legalComments: 'inline', write: false, target: 'es2022',
    platform: 'browser', format: 'iife',
  })
  return output.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')
}

export const indexLinks = (site, format = 'html') => languages.map(l => {
  const name = txt(l.lang).meta[0], u = place(l, site)
  return format === 'html' ? `<div lang="${l.lang}">${a(path(l), name)}</div>` :
    `- ${link(u, name)} · ${link(u + 'index.md', l.label + ' Markdown')}`
}).join('\n')

export async function buildPillarIndex(out, site) {
  const js = await script()
  const grid = JSON.parse(data('boundaries.json'))
  const style = css()
  const home = place(languages[0], site)
  if (extras.length !== 693 || find('甲辰 丁卯 戊戌 庚申', 'solar_23')[0].minutes !== 3) {
    throw new Error('Unexpected index edition')
  }
  const sample = compareClocks(find, '辛酉 己亥 乙亥 己卯', '23')
  if (sample.totals.civil !== 14 || sample.totals.solar !== 14 || sample.totals.both ||
      sample.segments[0].start !== presets.apart[0] || sample.segments[1].start !== '1921-11-08T06:46')
    throw new Error('Unexpected 14-minute example')
  const target = join(out, 'pillar-index')
  mkdirSync(target, { recursive: true })
  for (const f of ['additional.csv', 'summary.json']) writeFileSync(join(target, f), data(f))
  return languages.map(l => {
    const t = txt(l.lang)
    const url = place(l, site)
    const ld = structured(l, t, site)
    const payload = encode({ text: t, grid, extras, presets, lang: l.lang })
    const csp = "default-src 'none'; base-uri 'none'; object-src 'none'; connect-src 'none'; form-action 'none'; img-src data:; style-src " +
      pin(style) + '; script-src ' + [ld, payload, js].map(pin).join(' ')
    const title = esc(t.meta[0]) + ' · FatePal'
    const desc = esc(t.meta[2])
    const nav = languages.map(b => `<a href="${place(b, site)}" lang="${b.lang}" hreflang="${b.lang}"${l === b ? ' aria-current="page"' : ''}>${esc(b.label)}</a>`)
    const langs = languages.map(b => `<link rel="alternate" hreflang="${b.lang}" href="${place(b, site)}">`)
    const { content, html } = display(t, site, l)
    const output = `<!doctype html>
<html lang="${l.lang}"><head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${esc(csp)}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="referrer" content="no-referrer">
<title>${title}</title><meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
${langs.join('\n')}
<link rel="alternate" hreflang="x-default" href="${home}">
<link rel="alternate" type="text/markdown" href="${url}index.md">
<meta property="og:type" content="website"><meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}"><meta property="og:url" content="${url}">
<meta property="og:site_name" content="FatePal"><meta property="og:locale" content="${l.og}">
<meta name="twitter:card" content="summary"><meta name="theme-color" content="#122e40">
<script type="application/ld+json">${ld}</script>
<style>${style}</style>
</head><body>
<a class="skip" href="#search">${esc(t.nav[1])}</a>
<header><a class="brand" href="${site}">${icon}FatePal</a>
<nav>${a(site + l.folder + 'reverse-bazi/', t.nav[2])} ${a('#method', t.nav[3])}</nav>
<details id="languages"><summary aria-label="${esc(t.nav[0])}">${esc(l.label)}</summary>
<div>${nav.join('')}</div></details></header>
<main>
<div class="headline"><div class="kicker">${esc(t.meta[1])}<span>1900 — 2099</span></div>
<h1>${esc(t.meta[3])}</h1><p>${esc(t.meta[4])}</p><p class="fixed">${esc(t.form[6])}</p></div>
${search(t)}
${html}
</main>
<footer>${a(site, 'FatePal Chart Lab')} ${a(url + 'index.md', 'Markdown')} ${a(repo, 'GitHub ↗')}</footer>
<details class="license"><summary>MIT · ${esc(t.refs[4])}</summary><pre>${esc(readFileSync(new URL('../LICENSE', import.meta.url), 'utf8'))}</pre></details>
<script type="application/json" id="calendar">${payload}</script>
<script>${js}</script>
</body></html>
`
    const dir = join(out, path(l))
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, 'index.html'), output)
    writeFileSync(join(dir, 'index.md'), content)
    return url
  })
}
