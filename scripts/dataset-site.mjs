// SPDX-License-Identifier: MIT
import { tracePanel, traceData, traceMarkdown, rawTraces, initialTrace } from '../web/datasets/trace.mjs'
import { rowEntry } from './case-rows-site.mjs'
import { describeOverlap, drawOverlap, overlap, sourceRows } from '../web/datasets/overlap.mjs'
import { indexLink, edition as clockText } from '../web/pillar-index/links.mjs'
import { createHash } from 'node:crypto'
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  read,
  data,
  keys,
  groups,
  total,
  repo,
  tag,
  edition,
  release,
  pack,
  policy,
  policies,
  scorer,
  family,
  prefix,
  locales,
  members,
  licenseURL,
  licenseName,
  timingRoute,
  resources,
  snippet,
  schema,
  esc,
  format,
} from '../web/datasets/model.mjs'

const mark = `<svg class="mark" viewBox="0 0 36 36" width="36" height="36" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.35"><circle cx="18" cy="18" r="15"/><circle cx="18" cy="18" r="12" stroke-dasharray="1.14 2"/><path d="M18 0v8M18 28v8M0 18h8M28 18h8"/><path d="M26 8.5 21 21l-11 6.5L15 15z" fill="currentColor"/><circle cx="18" cy="18" r="1.55" stroke="none" fill="white"/></svg>`
const icon = (kind) =>
  `<svg width="18" height="18" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${{ search: 'M16.7 16.7 21 21M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0', down: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4', copy: 'M9 9h11v12H9zM15 6V3H4v12h2', link: 'M9 15l6-6M11 6l1-1a5 5 0 0 1 7 7l-1 1M13 18l-1 1a5 5 0 0 1-7-7l1-1', globe: 'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0m0 0h20M12 2a16 16 0 0 1 0 20M12 2a16 16 0 0 0 0 20', top: 'M6 18 18 6M8 6h10v10', close: 'M5 5 19 19M5 19 19 5', left: 'M15 5l-7 7 7 7', right: 'M9 5l7 7-7 7' }[kind]}"/></svg>`

function dial() {
  // The outer arc has one marker per table. One ray per collection.
  let n = 0
  const sectors = groups
    .map((group) => {
      const count = members(group).length
      const start = n
      n += count
      const mid = ((start + count / 2) * 360) / keys.length
      return `<g transform="rotate(${mid})"><path d="M0 -43V-135" opacity=".36"/><circle cy="-116" r="4.6" fill="#ffe3a2" stroke="none"/></g>`
    })
    .join('')
  const ring = Array.from(
    { length: keys.length },
    (_, i) =>
      `<g transform="rotate(${((i + 0.5) * 360) / keys.length})"><path d="M0 -138v16"/><circle cy="-91" r="2" fill="currentColor"/></g>`,
  ).join('')
  return `<svg class="dial" width="312" height="312" viewBox="-156 -156 312 312" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"><g transform="rotate(-12)">${[42, 64, 88, 96, 116, 135, 141].map((r) => `<circle r="${r}"/>`).join('')}<circle r="152" stroke-dasharray=".9 4.4" stroke-width="6"/>${ring}${sectors}<path d="M-8-7 0-58 8-7 58 0 8 7 0 58-8 7-58 0Z" fill="currentColor"/><circle r="12" fill="#123f39"/><circle r="3" fill="currentColor"/></g></svg>`
}
const current = (yes, where = 'page') => (yes ? ' aria-current="' + where + '"' : '')
const num = (value, code) => value.toLocaleString(code)
const anchor = (url, label, css = '') =>
  `<a href="${esc(url)}"${css ? ' class="' + css + '"' : ''}>${esc(label)}</a>`
const ordinal = (k) => String(keys.indexOf(k) + 1).padStart(2, '0')
const checksum = (ds) => `<code class="digest">${ds.sha256}</code>`
const countPanel = (L, code) =>
  `<aside class="counts">${dial()}<dl>${[groups.length, keys.length, total].map((value, i) => `<div><dt>${esc(L.count[i])}</dt><dd>${num(value, code)}</dd></div>`).join('')}</dl></aside>`
const related = (list) =>
  list.map((k) => `<a href="#${k}" data-go="${k}"><code>${k}</code></a>`).join('')

function evidence(samples, L, links, code) {
  const fields = Object.keys(samples[0].fields)
  const value = (v, changed, i) =>
    `<td${samples.length > 2 ? ' data-row="' + esc(L.row) + ' ' + num(samples[i].index + 1, code) + '"' : ''}${changed ? ' class="diff"' : ''}><code>${esc(format(v))}</code></td>`
  return `<div class="matrix"><table data-size="${samples.length}"><caption>${esc(L.selected)}</caption>
 <thead><tr><th scope="col">${esc(L.schema)}</th>${samples.map((s) => `<th scope="col">${links.explorer ? anchor(links.explorer + links.route(s.fields), L.row + ' ' + num(s.index + 1, code) + ' ↗') : esc(L.row) + ' ' + num(s.index + 1, code)}</th>`).join('')}</tr></thead>
 <tbody>${fields
   .map((f) => {
     const vs = samples.map((s) => s.fields[f])
     const changed = vs.some((v) => format(v) !== format(vs[0]))
     return `<tr><th scope="row"><code>${esc(f)}</code></th>${vs.map((v, i) => value(v, changed, i)).join('')}</tr>`
   })
   .join('')}</tbody></table></div>`
}

function compareLinks(site, code) {
  const t = clockText(code)
  return [
    [indexLink(site, code)[0] + '#apart', t.clockQuestion[0]],
    [repo + '/blob/main/notebooks/pillar-index/README.md', t.clockSummary.method],
  ]
}

function hourLesson({ code, L }) {
  const u = L.update
  const placement = (id) => anchor(family('ziwei-palaces', code, id), id + ' ↗')
  const choices = policies.map(({ basis }, i) =>
    `<label><input type="radio" name="boundary" value="${basis}"${i ? '' : ' checked'}><span>${esc(u[basis])}</span></label>`,
  )
  const readings = policies.map(({ basis, id, matches }) => `<div id="${id}" data-basis="${basis}">
 <div class="hour-result"><span>${esc(u[basis])} · <code>${id}</code></span><strong>${esc(u.kept)} · ${matches.length}</strong></div>
 <div class="hour-matches">${matches.length ? matches.map(placement).join('') : esc(u.none)}</div>
 <p>${esc(matches.length ? u.retain : u.exclude)}</p></div>`)
  return `<section class="hour-lesson" aria-labelledby="hour-heading">
 <h3 id="hour-heading" tabindex="-1">${esc(u.title)}</h3>
 <p>${esc(u.clues)} · ${anchor(family('ziwei-palaces', code, 'pair'), '丑 + 卯 ↗')}</p>
 <fieldset hidden><legend>${esc(u.boundaries)}</legend>
 <div>${choices.join('')}</div></fieldset>
 <div role="status" aria-live="polite" aria-atomic="true">${readings.join('\n')}</div>
 <p class="note">${esc(u.errors)}</p>
 <div class="ref">${anchor(scorer, u.score + ' · ZIP')}${anchor(policy, 'Python ↗')}</div>
 </section>`
}

function companions(site, { code }, name) {
  const other = (project, id) => [family(project, code, id), id]
  const alternatives = {
    repeat_windows: [[site + prefix(code) + 'repeated-time/#repeat=FPX-072-0253-solar_00', 'FPX-072 · 02:53']],
    life_body: [other('ziwei-palaces', 'ZW-01-01'), other('ziwei-palaces', 'ZW-07-07')],
    side_checks: [other('mcp', 'FPX-025-B')],
    palace_charts: [other('mcp', 'FPX-025-A')],
    placements: [other('ziwei-palaces', 'ZW-07-07')],
    triplets: [other('ziwei-palaces', 'ZW-07-07')],
  }
  return alternatives[name] || []
}

function legacyLinks({ L }) {
  const old = data.previous.pairs
  return [[old.url, L.update.legacy + ' · ' + old.version], [old.guide, L.guide],
    [old.source, L.source], [repo + '/releases/download/' + old.tag + '/SHA256SUMS', 'SHA256SUMS']]
}

function originalPairs(locale) {
  const { L, code } = locale, old = data.previous.pairs
  const [[url, label], guide, source, hashes] = legacyLinks(locale)
  const mb = num(Math.round(old.bytes / 1e5) / 10, code)
  return `<details data-legacy>
    <summary>${esc(label)}</summary>
    <div class="ref"><a href="${url}">${esc(L.offline)} <small>${mb} MB</small></a>
    ${[guide, source].map(([href, title]) => anchor(href, title + ' ↗')).join('')}</div>
    <div class="hash">${anchor(hashes[0], 'SHA256SUMS ↗')} ${anchor(url, url.split('/').at(-1))}${checksum(old)}</div>
  </details>`
}

function article(site, locale, name) {
  const { C, L, code } = locale
  const table = data.tables[name],
    group = table.collection,
    ds = data.datasets[group],
    links = resources(site, code, name)
  const [question, unit, answer, pitfall] = C[name]
  const siblings = members(group)
  const topic = L.topics[table.topic]
  const other = siblings.filter((k) => k !== name)
  const more = name === 'intervals' ? compareLinks(site, code) : null
  const extra = links.toolLang !== code ? ' (EN)' : ''
  const pairs = [
    [L.config, table.config],
    [L.split, data.split],
    [L.records, num(table.rows, code)],
  ]
  const id = ds.folder
  const extraLinks = companions(site, locale, name)
  return `<article id="${name}" data-topic="${table.topic}" data-group="${id}" aria-labelledby="title-${name}">
 ${siblings[0] === name ? `<span id="${id}"></span>` : ''}
 <header class="article-head">
 <div class="overline"><span class="number">${ordinal(name)}</span>${esc(topic)}<span class="divider">/</span><code>${name}</code></div>
 <h2 id="title-${name}" tabindex="-1">${esc(question)}</h2>
 <p class="answer">${esc(answer)}</p>
 <div class="actions">
 <a class="primary" href="${ds.url}">${icon('down')}${esc(L.offline)} <small>${num(Math.round(ds.bytes / 1e5) / 10, code)} MB</small></a>
 ${anchor(links.tool, L.one + extra + ' ↗', 'secondary')}
 <button hidden type="button" data-copy="url" class="action icon-copy" aria-label="${esc(L.share)}" title="${esc(L.share)}">${icon('link')}<span>${esc(L.share)}</span></button>
 </div>
 </header>
 <div class="body">
 <h3>${esc(L.lookup)}</h3><p class="unit"><strong>${esc(L.unit)}</strong> · ${esc(unit)}</p>
 ${name === 'mcp_checks' ? hourLesson(locale) + tracePanel(site, locale) : ''}
 ${name === 'intervals'
   ? drawOverlap(locale, site + 'datasets/overlap.json') + sourceRows(table.samples, locale)
   : evidence(table.samples, L, { ...links, route: (fields) => timingRoute(name, fields) }, code)}
 <aside class="pitfall"><strong>${esc(L.pitfall)}</strong><p>${esc(pitfall)}</p></aside>
 ${more ? `<p class="clock-example">${anchor(...more[0])}</p>` : links.explorer ? `<div class="sample-links"><strong>${esc(L.examples)}${extra}</strong>${table.samples.map((s) => anchor(links.explorer + timingRoute(name, s.fields), s.fields.endpoint_id + ' · ' + L.row + ' ' + num(s.index + 1, code) + ' ↗')).join('')}</div><p class="note">${esc(L.fixed)}</p>` : ''}
 ${extraLinks.length ? `<div class="sample-links"><strong>${esc(L.examples)}</strong>${extraLinks.map(([u, id]) => anchor(u, id + ' ↗')).join('')}</div>` : ''}
 <h3>${esc(L.download)}</h3>
 ${ds.url === pack ? `<p class="note">${esc(L.update.unpack)}</p>` : ''}
 <div class="dataset"><small>${esc(L.collections[group])}</small><strong>${esc(ds.name)}</strong><div><span>${esc(L.version)} ${ds.version}</span><span>${esc(L.license)} · ${anchor(licenseURL(ds), licenseName(ds))}</span></div></div>
 <dl class="facts">${pairs.map(([label, v]) => `<div><dt>${esc(label)}</dt><dd><code>${esc(v)}</code></dd></div>`).join('')}</dl>
 <dl class="file"><dt>${esc(L.file)}</dt><dd><code>${ds.folder}/${table.file}</code></dd><dt>${esc(L.key)}</dt><dd><code>${table.key.join(' + ')}</code></dd></dl>
 <div class="ref">${anchor(ds.guide, L.guide + ' ↗')}${anchor(ds.source, L.source + ' ↗')}${links.notebook ? anchor(links.notebook, L.workbook + ' ↗') : ''}</div>
 <details><summary>${esc(L.schema)} · ${table.columns.length}</summary><div class="fields">${table.columns.map((v) => `<code>${esc(v)}</code>`).join('')}</div></details>
 <h3>${esc(L.verify)}</h3>
 <p class="note">${esc(L.code)}</p>
 <div class="python"><div><span>Python · datasets</span><button hidden type="button" data-copy="code">${icon('copy')}${esc(L.copy)}</button></div><pre tabindex="0"><code>${esc(snippet(name))}</code></pre></div>
 <p class="note">${esc(L.check)}</p>
 <div class="hash">${anchor(links.checksum, 'SHA256SUMS ↗')} ${anchor(ds.url, ds.url.split('/').at(-1))}${checksum(ds)}</div>
 ${name === 'pairs' ? originalPairs(locale) : ''}
 ${more ? `<p class="clock-example">${anchor(...more[1])}</p>` : other.length ? `<div class="other"><strong>${esc(L.related)}</strong>${related(other)}</div>` : ''}
 <a class="to-list" href="#browse" data-list>↑ ${esc(L.backList)}</a>
 </div></article>`.replace(/^ +$/gm, '')
}

function finder({ code, L, C }) {
  return `<section id="browse" aria-labelledby="explore-title"><h2 id="explore-title">${esc(L.browse)}</h2>
 <div class="filters" hidden>
 <label class="search-label" for="search">${esc(L.search)}</label>
 <label class="search">${icon('search')}<input id="search" type="search" autocapitalize="none" autocomplete="off" spellcheck="false" maxlength="96" placeholder="${esc(L.search)}" aria-label="${esc(L.search)}"></label>
 <div id="topics" role="group" aria-label="${esc(L.filter)}">${Object.entries({
   all: L.all,
   ...L.topics,
 })
   .map(
     ([id, label]) =>
       `<button type="button" data-filter="${id}" aria-pressed="${id === 'all'}">${esc(label)}</button>`,
   )
   .join('')}</div>
 <div class="matches"><div role="status" aria-live="polite" aria-atomic="true">${esc(L.showing)} <strong id="shown">${keys.length}</strong> / ${keys.length}</div><button type="button" id="clear">${icon('close')}${esc(L.clear)}</button></div>
 </div>
 <div class="choices">
 <nav class="questions" aria-label="${esc(L.browse)}">
 ${keys.map((name) => `<a data-go="${name}" href="#${name}"><span>${ordinal(name)}</span><div><b>${esc(C[name][0])}</b><small>${esc(L.collections[data.tables[name].collection])} · <code>${num(data.tables[name].rows, code)}</code></small></div>${icon('right')}</a>`).join('\n')}</nav>
 </div>
 <div class="pages" hidden><button type="button" id="back" aria-label="${esc(L.back)}">${icon('left')}</button><span id="where"></span><button type="button" id="next" aria-label="${esc(L.next)}">${icon('right')}</button><a href="#result">${esc(L.jumpResults)} ↓</a></div></section>`
}

const compact = (value) => JSON.stringify(value).replaceAll('<', '\\u003c')
const pin = (s) => "'sha256-" + createHash('sha256').update(s).digest('base64') + "'"
const headLink = (lang, url) => `<link rel="alternate" hreflang="${lang}" href="${esc(url)}">`
const previousCatalog = repo + '/raw/' + tag + '/web/datasets/catalog.json'
const notice = repo + '/blob/' + tag + '/NOTICE.md'
const label = (locale) => locale.L.title + (/FatePal/i.test(locale.L.title) ? '' : ' · FatePal')

function lateZi(site, code) {
  const examples = {
    en: ['late-zi/', 'Why do 93 rows flagged for review correspond to just 61 instants?'],
    'zh-CN': ['zh-cn/late-zi/', '六套数据交叉复算，93 条时柱提示为何只对应 61 个瞬间？'],
    'zh-TW': ['zh-tw/late-zi/', '交叉比對六套資料集，93 筆時柱提示為何只對應 61 個時間點？'],
  }
  const sample = examples[code]
  return sample && [site + sample[0], sample[1]]
}

function html(site, locale) {
  const catalogURL = site + 'datasets/catalog.json'
  const { code, L, dir } = locale
  const example = lateZi(site, code)
  const title = label(locale),
    url = site + dir
  const ld = compact(schema(site, locale)),
    css = read('style.css').trim(),
    js = read('client.js').trim().replace('/* chart trace */', () => [
      read('trace-core.mjs').replace(/^export /gm, ''),
      'const traceData = ' + compact(traceData),
      'const initialTrace = ' + compact(initialTrace),
      read('trace-client.js'),
    ].join('\n'))
  const policy =
    "default-src 'none'; base-uri 'none'; object-src 'none'; form-action 'none'; connect-src 'none'; img-src data:; style-src " +
    pin(css) +
    '; script-src ' +
    [ld, js].map(pin).join(' ')
  return `<!doctype html>
<html lang="${code}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${esc(policy)}">
<meta name="referrer" content="no-referrer">
<title>${esc(title)}</title>
<meta name="description" content="${esc(L.description)}">
<link rel="canonical" href="${url}">
${locales.map((l) => headLink(l.code, site + l.dir)).join('\n')}
${headLink('x-default', site + locales[0].dir)}
<link rel="alternate" type="text/markdown" href="${url}index.md">
<link rel="describedby" type="application/json" href="${catalogURL}">
<link rel="icon" href="data:,">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(L.description)}">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="FatePal">
<meta name="theme-color" content="#113f38">
<script type="application/ld+json">${ld}</script>
<style>${css}</style>
</head>
<body>
<a class="skip" href="#browse">${esc(L.jump)}</a>
<header class="site"><div class="frame">
 <a class="brand" href="${site}">${mark}FatePal</a><span class="section">${esc(L.nav)}</span>
 <nav aria-label="${esc(L.tools)}">
 ${anchor(repo, 'GitHub ↗', 'source')}
 ${anchor(url + 'index.md', 'Markdown', 'source')}
 <details id="languages"><summary>${icon('globe')}${esc(L.language)}<span aria-hidden="true">⌄</span></summary>
 <div>${locales.map((l) => `<a data-lang lang="${l.code}" hreflang="${l.code}" href="${site + l.dir}"${current(code === l.code)}>${esc(l.L.language)}</a>`).join('')}</div></details>
 </nav></div>
</header>
<main class="frame" id="catalog">
 <section class="hero">
  <div><div class="eyebrow"><span></span>FatePal · Parquet &amp; Python</div><h1>${esc(L.title)}</h1>
  <p class="lead">${esc(L.intro)}</p></div>
  ${countPanel(L, code)}
 </section>
${example ? ' <p class="scope">' + anchor(...example) + '</p>\n' : ''} <p class="scope">${esc(L.scope)}</p>
 <p class="scope" data-index-link>FatePal Pillar Index · ${anchor(...indexLink(site, code))} · <a href="#intervals" data-go="intervals">${esc(L.overlap.show)}</a></p>
 <p class="scope" data-source-rows>${anchor(...rowEntry(code))} · FPX-025-B</p>
 <p class="scope" data-hour-link><a href="#mcp_checks" data-go="mcp_checks">${esc(L.update.title)}</a> · <a href="#trace">${esc(L.trace.title)}</a> · ${anchor(pack, L.update.all + ' · ZIP')} · ${anchor(scorer, L.update.score)}</p>
 <div class="work">
 ${finder(locale)}
 <section id="result" aria-label="${esc(L.lookup)}">
 <p hidden id="empty">${esc(L.empty)}</p>
 ${keys.map((k) => article(site, locale, k)).join('\n')}
 </section>
 </div>
 <footer>
  <section><h2>${esc(L.notes)}</h2><p>${esc(L.cite)}</p><p>${anchor(catalogURL, L.catalog + ' · JSON')} · ${anchor(data.previous.catalog, L.update.previous + ' · JSON')} · ${anchor(previousCatalog, L.overlap.previous + ' · JSON')} · ${anchor(release, edition)} · ${anchor(notice, 'NOTICE.md')} · ${anchor(url + 'index.md', L.markdown)}</p></section>
  <section><h2>${esc(L.join)}</h2><p>${esc(L.joinText)}</p><p>${anchor(repo, L.source + ' ↗')} · ${anchor(site, L.lab + ' ↗')} · ${anchor('#catalog', '↑ ' + L.jump)}</p></section>
 </footer>
</main>
<div id="feedback" data-ok="${esc(L.copied)}" role="status" aria-live="polite"></div>
<script>${js}</script>
</body>
</html>
`
}
function markdown(site, locale) {
  const catalogURL = site + 'datasets/catalog.json'
  const example = lateZi(site, locale.code)
  const { code, L, C, dir } = locale
  const url = site + dir
  const link = (text, target) => '[' + text + '](' + target + ')'
  const line = (...parts) => parts.filter(Boolean).join(' · ')
  const [indexUrl, indexLabel] = indexLink(site, code)
  const tick = (s) => '\x60' + String(s).replaceAll('\x60', '') + '\x60'
  const md = [
    `# ${label(locale)}`,
    '',
    L.description,
    '',
    L.intro,
    '',
    line(link(L.nav, url), link(L.source, repo), link(L.catalog, catalogURL), link(L.update.previous, data.previous.catalog), link(L.overlap.previous, previousCatalog)),
    '',
    line(...locales.map((l) => link(l.L.language, site + l.dir + 'index.md'))),
    '',
    line(...L.count.map((l, i) => num([groups.length, keys.length, total][i], code) + ' ' + l)),
    '',
    ...(example ? [link(example[1], example[0]), ''] : []),
    L.scope,
    '',
    link(rowEntry(code)[1], rowEntry(code)[0]) + ' · FPX-025-B',
    '',
    'FatePal Pillar Index · ' + link(indexLabel, indexUrl) + ' · ' + link(L.overlap.show, url + '#intervals'),
    '',
    line(link(L.update.title, url + '#mcp_checks'), link(L.update.all + ' · ZIP', pack), link(edition, release)),
    '',
    '## ' + L.browse,
    '',
    ...keys.map((k) => '- ' + link(C[k][0], url + '#' + k) + ' · ' + tick(k)),
    '',
  ]
  for (const group of groups) {
    const ds = data.datasets[group]
    md.push(
      '## ' + ds.name + ' · ' + L.collections[group],
      '',
      line(
        L.version + ' ' + tick(ds.version),
        link(licenseName(ds), licenseURL(ds)),
        link(L.guide, ds.guide),
        link(L.source, ds.source),
      ),
      '',
      line(
        link(L.offline, ds.url),
        link('SHA256SUMS', resources(site, code, members(group)[0]).checksum),
      ),
      '',
      'SHA-256 · ' + tick(ds.sha256),
      '',
    )
    if (ds.url === pack) md.push(L.update.unpack, '')
    if (group === 'pairs') md.push(line(...legacyLinks(locale).map(([u, label]) => link(label, u))), '',
      'SHA-256 · ' + tick(data.previous.pairs.sha256), '')
    if (group === 'timing') md.push(L.fixed, '')
    for (const name of members(group)) {
      const t = data.tables[name],
        [question, unit, answer, pitfall] = C[name],
        links = resources(site, code, name)
      md.push(
        '### ' + question,
        '',
        answer,
        '',
        unit,
        '',
        line(
          link(name, url + '#' + name),
          link(L.one + (links.toolLang === code ? '' : ' (EN)'), links.tool),
          links.notebook && link(L.workbook, links.notebook),
          ...companions(site, locale, name).map(([u, id]) => link(id, u)),
        ),
        '',
        '- ' + L.file + ' · ' + tick(ds.folder + '/' + t.file),
        '- ' +
          line(
            L.records + ' ' + num(t.rows, code),
            L.split + ' ' + tick(data.split),
            L.config + ' ' + tick(t.config),
          ),
        '- ' + L.key + ' · ' + tick(t.key.join(' + ')),
        '- ' + L.schema + ' · ' + t.columns.map(tick).join(', '),
        '',
        ...(name === 'intervals' ? describeOverlap(locale, site + 'datasets/overlap.json') : []),
        ...(name === 'mcp_checks' ? [
          '#### ' + L.update.title, '',
          L.update.clues + ' · ' + link('丑 + 卯', family('ziwei-palaces', code, 'pair')), '',
          L.update.boundaries, '',
          ...policies.map(({ basis, id, matches }) => '- ' + line(L.update[basis], link(tick(id), url + '#' + id),
            L.update.kept + ' ' + matches.length, matches.length
            ? matches.map((k) => link(k, family('ziwei-palaces', code, k))).join(', ') : L.update.none)),
          '', L.update.retain, '', L.update.exclude, '', L.update.errors, '',
          line(link(L.update.score + ' · ZIP', scorer), link('Python', policy)), '',
          ...traceMarkdown(site, locale),
        ] : []),
        L.selected,
        '',
      )
      for (const s of t.samples) {
        const row = L.row + ' ' + num(s.index + 1, code)
        md.push(
          '**' +
            (links.explorer ? link(row, links.explorer + timingRoute(name, s.fields)) : row) +
            '**',
          '',
          ...Object.entries(s.fields).map(([k, v]) => '- ' + tick(k) + ' = ' + tick(format(v))),
          '',
        )
      }
      md.push(
        '**' + L.pitfall + '** · ' + pitfall,
        '',
        ...(name === 'intervals' ? [compareLinks(site, code).map(([to, label]) => link(label, to)).join(' · '), ''] : []),
        '#### ' + L.verify,
        '',
        L.code,
        '',
        '\x60\x60\x60python',
        snippet(name),
        '\x60\x60\x60',
        '',
      )
    }
  }
  md.push(
    '## ' + L.join,
    '',
    L.joinText,
    '',
    '## ' + L.notes,
    '',
    L.check,
    '',
    L.cite,
    '',
    line(link('NOTICE.md', notice), link(L.lab, site), link(L.source, repo)),
    '',
  )
  return md.join('\n')
}

export function buildDatasetSite(out, site) {
  const root = join(out, 'datasets')
  mkdirSync(root, { recursive: true })
  writeFileSync(join(root, 'catalog.json'), read('catalog.json'))
  writeFileSync(join(root, 'case-traces.json'), rawTraces)
  writeFileSync(join(root, 'overlap.json'), JSON.stringify(overlap(), null, 2) + '\n')
  return locales.map((locale) => {
    const folder = join(out, locale.dir)
    mkdirSync(folder, { recursive: true })
    writeFileSync(join(folder, 'index.md'), markdown(site, locale))
    writeFileSync(join(folder, 'index.html'), html(site, locale))
    return site + locale.dir
  })
}

export function datasetNavigation() {
  return locales
    .map(
      ({ code, dir, L }) =>
        `<a href="${dir}" lang="${code}" hreflang="${code}">${esc(L.language)} · ${esc(L.nav)}</a>`,
    )
    .join('')
}

export function datasetReferences(site) {
  return locales
    .map(
      ({ code, dir, L }) =>
        `- [${L.language} · ${L.nav}](${site + dir}index.md) — ${L.description}`,
    )
    .join('\n')
}
