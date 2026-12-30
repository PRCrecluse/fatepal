// SPDX-License-Identifier: MIT
import { createHash } from 'node:crypto'
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Marked } from 'marked'
import { read, text, languages, folder, rows, study, windows, rowCode, menu, hash, sources } from '../web/late-zi/model.mjs'

const repo = 'https://github.com/PRCrecluse/fatepal'
const license = 'https://creativecommons.org/licenses/by/4.0/'
const base = (lang) => lang === 'en' ? '' : lang.toLowerCase() + '/'
const official = (lang) => 'https://fatepal.ai/' + (lang === 'zh-CN' ? '' : lang.toLowerCase() + '/')
const string = (o) => JSON.stringify(o).replaceAll('<', '\\u003c')
const esc = (v) => String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const pin = (s) => "'sha256-" + createHash('sha256').update(s).digest('base64') + "'"
const anchor = (url, label) => '<a href="' + esc(url) + '">' + esc(label) + '</a>'
const link = (label, url) => '[' + label + '](' + url + ')'
const md = new Marked({ gfm: true })
const csv = (site) => site + 'late-zi/observations.csv'
const counts = (site) => site + 'late-zi/summary.json'
const table = (cols, records) => [
  cols, cols.map(() => '---'), ...records,
].map((r) => '| ' + r.join(' | ') + ' |').join('\n')
const date = (s) => s.replace('T', ' ')
const city = (w) => w.id + ' · ' + w.zone.replaceAll('_', ' ')
const start = rows['FPW-017'][1]
const checker = (code) => official(code) + 'developers/examples'
const lesson = (code) => official(code) + 'learn/calendar/zi-hour-rollover'
const urls = (site, code) => [
  repo + '/blob/main/experiments/late-zi/README.md', csv(site), counts(site),
  'https://github.com/PRCrecluse/fatepal-bazi-check', site + base(code) + 'datasets/#observations',
  repo + '/blob/main/NOTICE.md', repo + '/blob/main/docs/places/city-pillars.md',
  site + folder(code) + 'index.md',
]

function body(site, code, page) {
  const t = text[code]
  const url = site + folder(code)
  const sample = (name, id, i) => link(name, (page ? '' : url) + hash(id, i))
  const connections = urls(site, code)
  const summary = study.windows.map((w) => [
    sample(w.id, w.id, w.id === 'FPW-017' ? 1 : 0),
    w.zone, w.date + ' ' + w.from + '–' + w.to,
    w.midnight ? '00:00' : '23:00', w.count, w.flagged,
  ])
  const three = rows['FPW-017'].map((r) => {
    const parts = r.pillars.split(' ')
    return [sample(date(r.local), r.case, r.row), date(r.clock), parts[2], parts[3], r.from_day]
  })
  const matches = study.reverse.map((r) => [sample(r.case, r.case, r.first),
    r.first + '–' + r.last, r.hits, link(r.query, site + base(code) + 'datasets/#pillar_reverse')])
  return [
    '## ' + t.three, t.threeText, table(t.tableHeaders, three),
    '## ' + t.problem, t.reason,
    link(t.check, checker(code)) + ' · ' + link(t.openCourse, lesson(code)),
    '## ' + t.study, t.studyText,
    '## ' + t.rev, t.revText, table(t.revHeaders, matches),
    '## ' + t.detail, t.detailText,
    '## ' + t.second, t.secondText,
    '## ' + t.clockTable, table(t.windowHeaders, summary),
    '## ' + t.source, t.sourceText,
    connections.slice(0, page ? 8 : 7).map((u, i) => '- ' + link(t.links[i], u)).join('\n'),
    t.cite + ' · ' + link('CC BY 4.0', license),
  ].join('\n\n') + '\n'
}

function markdown(site, code) {
  const t = text[code]
  return [
    '# ' + t.h1, t.lead,
    link(t.sample + ' · FPW-017', site + folder(code) + hash('FPW-017', 1)),
    languages.map((l) => link(text[l].lang, site + folder(l) + 'index.md')).join(' · '),
    body(site, code, false),
  ].join('\n\n')
}

function workbench(t, code) {
  const home = windows['FPW-017']
  const picker = study.windows.map((w) =>
    '<option value="' + w.id + '"' + (w.id === start.case ? ' selected' : '') + '>' + esc(city(w)) + '</option>').join('')
  return `<section id="clocks" class="widget" aria-labelledby="intro" tabindex="-1">
    <div class="instructions"><h2 id="intro">${t.start}</h2>
    <label class="js">${t.choose}<select id="window">${picker}</select></label></div>
    <div class="js presets" role="group" aria-label="${t.switch}">${menu.map(([id, i], k) =>
      '<button type="button" data-goto="' + hash(id, i) + '">' + t.jump[k] + '</button>').join('')}</div>
    <div class="display">
      <div class="tags"><span id="zone">${city(home)}</span><span id="rule">${t.solar} · ${t.midnight}</span></div>
      <div id="reading">
        <div class="clockpair">
          <div class="time"><span>${t.input}</span><strong id="civil">00:00:00</strong><time id="civil-day">2024-03-01</time></div>
          <span class="flow" aria-hidden="true">→</span>
          <div class="time"><span>${t.chartTime}</span><strong id="chart">23:59:59</strong><time id="chart-day">2024-02-29</time></div>
        </div>
        <div id="utc">2024-02-29 16:00:00 UTC · UTC+08:00</div>
      </div>
      <div id="void" hidden><h3>${t.empty}</h3><p>${t.gap}</p></div>
      <div class="js" id="controls">
        <div class="stepper"><button id="prev" type="button">‹ ${t.previous}</button>
        <input id="position" type="range" min="0" max="2" step="1" value="1" aria-label="${t.slider}">
        <button id="next" type="button">${t.next} ›</button></div>
      </div>
      <small id="meta">${t.row} 1 / 0–2 · ${t.sourceRow} 1839</small>
    </div>
    <p id="tip" class="js">${t.hint}</p>
    <div id="answer">
      <div class="pillars"><div><small>${t.result}</small><b id="string">${start.pillars}</b></div>
      <div><small>${t.chartHour}</small><b id="actual">甲子</b></div>
      <div><small>${t.expected}</small><b id="expected">壬子</b></div></div>
      <div id="explanation" class="notice hot" role="status" aria-live="polite" aria-atomic="true">
        <h3 id="verdict">${t.warn}</h3><p id="why">${t.explain}</p>
      </div>
      <div class="actions"><button class="js" type="button" id="copy">${t.copy}</button>
      <button class="js" type="button" id="share">${t.share}</button>
      <button class="js" type="button" id="save">${t.download}</button>
      ${anchor(checker(code), t.check + ' ↗')}</div>
    </div>
    <small id="info"></small>
    <p id="feedback" role="status"></p>
    <input id="fallback" readonly hidden aria-label="${t.manual}">
    <noscript><p>${t.nojs}</p></noscript>
  </section>`
}

function structured(site, code) {
  const t = text[code], url = site + folder(code)
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    url,
    headline: t.h1,
    description: t.description,
    inLanguage: code,
    articleSection: t.series,
    author: { '@type': 'Organization', name: 'FatePal', url: 'https://fatepal.ai/' },
    citation: [urls(site, code)[0], repo + '/blob/timing-data-v1.0.0/web/datasets/catalog.json'],
    about: {
      '@type': 'Dataset',
      '@id': site + 'late-zi/#observations',
      name: 'FatePal Late Zi · FPW-001–017',
      description: t.studyText,
      url: site + 'late-zi/',
      license,
      version: '1',
      distribution: [
        { '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: csv(site) },
        { '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: counts(site) },
      ],
    },
  }
}

function html(site, code) {
  const t = text[code], url = site + folder(code)
  const alternates = [...languages, 'x-default'].map((l) =>
    '<link rel="alternate" hreflang="' + l + '" href="' + esc(site + folder(l === 'x-default' ? 'en' : l)) + '">').join('\n')
  const css = read('./style.css').trim()
  const ld = string(structured(site, code))
  const js = ["'use strict'", 'const label = ' + string(t), 'const dataset = ' + string(windows),
    'const canonical = ' + string(url), rowCode, read('./client.js').trim()].join('\n')
  const policy = "default-src 'none'; base-uri 'none'; object-src 'none'; connect-src 'none'; form-action 'none'; img-src data:; style-src " +
    pin(css) + '; script-src ' + [ld, js].map(pin).join(' ')
  const heads = languages.map((k) => '<a hreflang="' + k + '" lang="' + k + '" href="' +
    esc(site + folder(k)) + '"' + (k === code ? ' aria-current="page"' : '') + '>' + text[k].lang + '</a>').join('')
  const metric = [93, 61, 1].map((n, i) => '<div><b>' + n + '</b><span>' + t.metrics[i] + '</span></div>').join('')
  let tableNumber = 0
  const bodyText = md.parse(body(site, code, true)).replaceAll('<table>', () =>
    '<div class="table" tabindex="0" role="region" aria-label="' +
    esc([t.three, t.rev, t.clockTable][tableNumber++]) + '"><table>').replaceAll('</table>', '</table></div>')
  return `<!doctype html>
<html lang="${code}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${esc(policy)}">
<meta name="referrer" content="no-referrer">
<title>${esc(t.title)} · FatePal</title>
<meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${esc(url)}">
<link rel="alternate" type="text/markdown" href="${esc(url)}index.md">
${alternates}
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.description)}">
<meta property="og:type" content="article">
<meta property="og:url" content="${esc(url)}">
<meta property="og:site_name" content="FatePal">
<style>${css}</style>
<script type="application/ld+json">${ld}</script>
</head>
<body>
<a class="skip" href="#clocks">${t.skip}</a>
<header>
 <a class="logo" href="${esc(site)}" aria-label="FatePal · ${t.home}">FatePal</a>
 <a class="parent" href="${esc(site + base(code) + 'datasets/')}">${t.directory}</a>
 <nav aria-label="${t.selector}" id="languages">${heads}</nav>
</header>
<main>
 <div class="title"><span>${t.series}</span><span>${t.trace}</span></div>
 <h1>${esc(t.h1).replace(/，(.+)$/u, '，<span>$1</span>')}</h1>
 <p class="lead">${t.lead}</p>
 ${workbench(t, code)}
 <section class="numbers" id="observations" aria-label="${t.study}">${metric}</section>
 <article>${bodyText}</article>
</main>
<footer>${anchor(site, 'FatePal Chart Lab')} ${anchor(url + 'index.md', 'Markdown')} ${anchor(repo, 'GitHub ↗')}</footer>
<script>${js}</script>
</body></html>
`
}

export function buildLateZiSite(out, site) {
  const root = join(out, folder('en'))
  mkdirSync(root, { recursive: true })
  for (const f of ['observations.csv', 'summary.json']) writeFileSync(join(root, f), read(sources + f))
  return languages.map((code) => {
    const dir = join(out, folder(code))
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, 'index.html'), html(site, code))
    writeFileSync(join(dir, 'index.md'), markdown(site, code))
    return site + folder(code)
  })
}
