// SPDX-License-Identifier: MIT
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { locales, prefix, englishOrChinese, data as datasetGuide } from '../web/datasets/model.mjs'
import { languages, words as palaceWords } from '../web/palace-lab/copy.mjs'
import { labels } from '../web/palace-lab/model.mjs'
import { locales as houseCodes, words as houseWords } from '../web/house-lab/copy.mjs'
import { start, examples, topics, address, project, tag, stem, release, folder, esc, json, url, span,
  sourceTitle, citation, commands, summary, compare, sources, destinations } from '../web/case-rows/model.mjs'

const read = name => readFileSync(new URL('../web/case-rows/' + name, import.meta.url), 'utf8')
const raw = read('index.json')
const index = JSON.parse(raw)
const hash = (data, format = 'hex') => createHash('sha256').update(data).digest(format)
// Case Rows 1.0 refers to the original seven-dataset archive manifests. Its
// published ZIP includes even the unused guide descriptions in the reader.
const frozenCatalog = readFileSync(new URL('../huggingface/case-rows/catalog.json', import.meta.url), 'utf8')
const pinnedDescriptions = JSON.parse(read('descriptions.json'))
if (index.catalog_sha256 !== hash(frozenCatalog) || datasetGuide.previous.sha256 !== index.catalog_sha256)
  throw Error('Case rows need the original catalog')
const pinned = JSON.parse(frozenCatalog)
for (const [name, table] of Object.entries(pinned.tables)) {
  if (JSON.stringify(table) !== JSON.stringify(datasetGuide.tables[name]))
    throw Error('Original table changed: ' + name)
}
function pinnedLabels(code, labels) {
  const { update, trace, ...retained } = labels
  const collections = Object.fromEntries(Object.keys(pinned.datasets).map(k => [k, labels.collections[k]]))
  return { ...retained, description: pinnedDescriptions[code], collections }
}
const names = {
  命宮: 'Life', 父母: 'Parents', 福德: 'Inner life', 田宅: 'Home', 官祿: 'Career', 僕役: 'Friends',
  遷移: 'Travel', 疾厄: 'Health', 財帛: 'Wealth', 子女: 'Children', 夫妻: 'Partnership', 兄弟: 'Siblings',
}
const principals = new Set(Object.values(index.palaces).flatMap(r => r.palaces.flatMap(p => p[3])))
const pairs = Object.keys(index.records).filter(k => k.endsWith('A')).map(k => k.slice(0, -2))
const css = read('style.css').trim()
const script = `(() => {
'use strict'
${read('model.mjs').replace(/^export /gm, '')}
${read('client.js')}
})()`
const attr = s => " 'sha256-" + hash(s, 'base64') + "'"
const web = address + 'case-rows/'
const build = tag.slice(tag.indexOf('-v') + 2)
const href = (to, name) => '<a href="' + esc(to) + '">' + esc(name) + '</a>'
const credit = 'FatePal · OpenFate Engineering · OpenFate · SylarLong & iztro contributors · 6tail · Donald Cross'
const cc = 'https://creativecommons.org/licenses/by/4.0/'
const notice = project + '/blob/' + tag + '/huggingface/case-rows/NOTICE.md'
const dir = code => prefix(code) + 'case-rows/'
const logo = `<svg viewBox="0 0 36 36" width="33" height="33" fill="none" aria-hidden="true">
<circle cx="18" cy="18" r="16" stroke="currentColor" stroke-width="1.5"/><path d="M18 4C19 14 22 17 32 18C22 19 19 22 18 32C17 22 14 19 4 18C14 17 17 14 18 4Z" fill="currentColor"/>
<circle cx="26" cy="9" r="2.6" fill="#bc6035"/></svg>`

export const editions = locales.map(({code, L, C}) => {
  const loc = JSON.parse(read(code + '.json'))
  const i = languages.indexOf(code)
  const w = palaceWords(i)
  const f = labels(i)
  const bodyNames = houseWords(houseCodes.indexOf(code)).bodyNames
  const extra = {
    names: Object.fromEntries(Object.entries(names).map(([name, english]) => [name, f.palace({name, english})])),
    starsByName: Object.fromEntries([...principals].map(n => [n, f.star(n)])),
    units: Object.fromEntries(index.order.map(t => [t, C[t][1]])),
    labels: pinnedLabels(code, L), inputLabel: w.data, civil: w.civil, solar: w.solar, bodyNames, code, directory: address + prefix(code) + 'datasets/',
    lab: englishOrChinese(code), page: url(code), dir: dir(code),
  }
  return { ...loc, ...extra }
})

export function rowEntry(code) {
  const e = editions.find(v => v.code === code)
  return [e.page, e.link]
}

export function navigation() {
  return editions.map(w => `<a href="${w.dir}" lang="${w.code}" hreflang="${w.code}">${esc(w.labels.language)} · ${esc(w.nav)}</a>`).join('')
}

export function references() {
  return editions.map(w => `- [${w.labels.language} · ${w.link}](${w.page}index.md)`).join('\n')
}

export function supplement() {
  const lookup = Object.fromEntries(Object.entries(index.records).map(([key, row]) => [key, row.offsets.slice(8)]))
  const translations = Object.fromEntries(editions.filter(w => w.lab === w.code).map(w =>
    [w.code, [w.page, w.nav, w.brief]]))
  return `<script id="case-row-links">(() => {
${read('attach.js')}attachRows(${json(lookup)}, ${json(translations)})
})()</script>`
}

const ll = (code, page) => `<link rel="alternate" hreflang="${code}" href="${page}">`
const codeFor = key => [commands(key), commands(key, 'ziwei_borrowing', index.records[key].offsets[8]),
  'python audit_rows.py --archives archives index.json'].join('\n')
const sourceFiles = Object.values(index.datasets)
const pageTitle = w => w.title + ' · FatePal'
const faq = w => examples.map((key, i) => ({key, question: w['q' + (i + 1)], answer: w['a' + (i + 1)]}))
function structured(w) {
  const team = {'@type': 'Organization', name: 'FatePal', url: 'https://fatepal.ai/'}
  const page = {
    '@type': 'WebPage', name: pageTitle(w), description: w.lead,
    url: w.page, inLanguage: w.code, publisher: team, mainEntity: {'@id': web + '#table-index'},
    hasPart: faq(w).map(({key,question,answer}) => ({
      '@type': 'Question', name: question, url: w.page + '#' + key,
      acceptedAnswer: {'@type': 'Answer', text: answer},
    })),
  }
  const table = {
    '@type': 'Dataset', '@id': web + '#table-index', url: web, name: 'FatePal Case Rows',
    description: w.lead + ' ' + w.scope, version: build, license: cc, creator: team,
    isBasedOn: sourceFiles.map(ds => ({'@type': 'Dataset', name: ds.name, version: ds.version, url: ds.url})),
    distribution: ['index.json', 'rows.csv'].map(file => ({
      '@type': 'DataDownload', encodingFormat: file.endsWith('.csv') ? 'text/csv' : 'application/json',
      contentUrl: web + file,
    })),
  }
  return {'@context':'https://schema.org', '@graph':[page,table]}
}

// One CSV row per citation, including the exact definition range shared by all inputs.
export function csv() {
  const quote = x => '"' + String(x ?? '').replaceAll('"', '""') + '"'
  const out = []
  let keys
  for (const endpoint of Object.keys(index.records)) {
    for (const ref of citation(index, endpoint).sources) {
      const row = {endpoint, ...ref}
      if (!keys) {
        keys = Object.keys(row)
        out.push(keys.join(','))
      }
      out.push(keys.map(k => quote(row[k])).join(','))
    }
  }
  return out.join('\n') + '\n'
}

const page = (w, offline) => {
  const L = w.labels
  const here = w.page
  const meta = json(structured(w))
  const state = json(index)
  const words = json(w)
  const base = offline ? '../' : web
  const md = offline ? w.code + '.md' : here + 'index.md'
  const policy = "default-src 'none'; base-uri 'none'; object-src 'none'; form-action 'none'; connect-src 'none'; " +
    "img-src data:; style-src" + attr(css) + '; script-src' + [meta, state, words, script].map(attr).join('')
  const language = v => `<a ${offline ? 'data-file' : 'data-language'} lang="${v.code}" hreflang="${v.code}" href="${offline ? v.code + '.html' : v.page}#${start}"${v.code === w.code ? ' aria-current="page"' : ''}>${esc(v.labels.language)}</a>`
  const options = topics.map((topic, i) => {
    const group = pairs.filter(id => index.records[id + '-A'].topic === topic)
    return `<optgroup label="${esc(w.topics[i])}">` + group.map(id =>
      `<option value="${id}"${start.startsWith(id) ? ' selected' : ''}>${id}</option>`
    ).join('') + '</optgroup>'
  }).join('')
  const tab = (id, text) => `<a href="#${id}" data-section="${id}">${esc(text)}</a>`
  return `<!doctype html>
<html lang="${w.code}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${esc(policy)}">
<meta name="referrer" content="no-referrer">
<title>${esc(pageTitle(w))}</title>
<meta name="description" content="${esc(w.lead)}">
<link rel="canonical" href="${here}">
${editions.map(v => ll(v.code, v.page)).join('\n')}
${ll('x-default', web)}
<link rel="alternate" type="text/markdown" href="${md}">
<link rel="describedby" type="application/json" href="${base}index.json">
<link rel="alternate" type="text/csv" href="${base}rows.csv">
<link rel="icon" href="data:,">
<meta name="theme-color" content="#153f37">
<meta property="og:type" content="website">
<meta property="og:site_name" content="FatePal">
<meta property="og:title" content="${esc(pageTitle(w))}">
<meta property="og:description" content="${esc(w.lead)}">
<meta property="og:url" content="${here}">
<script type="application/ld+json">${meta}</script>
<style>${css}</style>
</head>
<body>
<a class="skip" href="#work">${esc(w.select)}</a>
<header><div class="wrap head">
<a class="brand" href="${address}">${logo}FatePal</a>
<span class="route">${esc(w.nav)}</span>
<nav aria-label="${esc(L.tools)}">
${href(w.directory,L.nav)}${href(md,'Markdown')}
<details id="languages"><summary aria-label="${esc(w.switch)}">${esc(L.language)}</summary>
<div>${editions.map(language).join('')}</div></details></nav></div></header>
<main class="wrap">
<section class="intro">
<div><p class="eyebrow">FatePal <b>/</b> Parquet <b>/</b> Python</p>
<h1>${esc(w.title)}</h1><p>${esc(w.lead)}</p></div>
<aside><strong>88 <span>→</span> 336</strong><p><code>chart_id</code> → <code>aliases</code></p>
${tab('examples', w.q1)}</aside>
</section>
<section id="work" aria-label="${esc(w.select)}">
<div class="controls" hidden data-js>
<div class="pick">
<button id="prev" aria-label="${esc(w.previous)}">←</button>
<select id="pick" aria-label="${esc(w.select)}">${options}</select>
<button id="next" aria-label="${esc(w.next)}">→</button>
</div>
<div class="sides" role="group" aria-label="${esc(w.side)}">
<button data-side="A">A</button><button data-side="B">B</button>
</div>
<div class="buttons"><button id="copy">${esc(w.caseLink)}</button>
<button id="save">${esc(w.download)} ↓</button></div>
<input hidden type="text" readonly id="copyFallback" aria-label="${esc(w.caseLink)}">
</div>
<noscript><p>${esc(w.js)}</p></noscript>
<div class="picks" data-js hidden>${examples.map((v,i) => `<button data-preset="${v}"><span>${v}</span> ${esc(w.presets[i])}</button>`).join('')}</div>
<div id="selected" class="sr" role="status" aria-live="polite"></div>
<div id="map">${summary(index, w, start)}</div>
<nav aria-label="${esc(w.detail)}" class="sections">
${tab('tables',w.evidence)}${tab('compare',w.draw)}${tab('examples',w.tutorial)}${tab('replay',w.get)}
</nav>
</section>
<section id="tables" class="segment" tabindex="-1">
<div class="top"><h2>${esc(w.evidence)}</h2><a id="selectedLink" href="${here}#${start}">${start} ↗</a></div>
<p>${esc(w.legend)} ${esc(w.rowsTip)}</p>
<div class="headings"><span>№</span><span>${esc(L.unit)}</span><span>${esc(L.key)}</span><span>${esc(w.offset)}</span><span>${esc(w.index)}</span></div>
<div id="citations">${sources(index,w,start)}</div>
</section>
<section id="compare" class="segment" tabindex="-1">
<h2>${esc(w.draw)}</h2><p>${esc(w.compareTip)} ${esc(w.legend)}</p>
<div id="diff">${compare(index,w,start)}</div>
</section>
<section id="examples" class="segment" tabindex="-1">
<h2>${esc(w.tutorial)}</h2>
<div class="questions">${faq(w).map(({key, question, answer},i) => `<article>
<a class="example" data-key="${key}" href="#${key}">${key} ↗</a>
<h3>${esc(question)}</h3><p>${esc(answer)}</p>
</article>`).join('')}</div>
</section>
<section id="replay" class="segment" tabindex="-1">
<h2>${esc(w.get)}</h2>
<p>${esc(w.how)}</p><p>${esc(w.check)}</p>
<p class="files">${href(release,w.archive + ' ↓')} ${href(folder,'Python ↗')} ${href(base + 'index.json','JSON')} ${href(base + 'rows.csv','CSV')}</p>
<pre id="run" tabindex="0">${esc(codeFor(start))}</pre>
<div class="archives">${sourceFiles.map(ds => `<div>${href(ds.url, ds.name + ' ↓')}<code>${esc(ds.tag)}</code><small>SHA-256 · ${ds.sha256}</small></div>`).join('')}</div>
<p>${esc(L.check)}</p>
</section>
<footer><h2>${esc(L.notes)}</h2><p>${esc(w.scope)}</p><p>${esc(w.attribution)}</p>
<p>${esc(credit)}</p><nav>${href(notice,'NOTICE')}${href(cc,'CC BY 4.0')}${href(project,'GitHub')}${href(w.directory, L.nav)}${href(md,'Markdown')}${href(address, L.lab)}</nav></footer>
</main>
<script id="rows" type="application/json">${state}</script>
<script id="words" type="application/json">${words}</script>
<script>${script}</script>
</body>
</html>
`
}

function markdown(w) {
  const L = w.labels
  const key = start
  const item = index.records[start]
  const target = destinations(key, w)
  const fence = '\x60\x60\x60'
  const result = [
    '# ' + pageTitle(w), '', w.lead, '',
    `[${w.nav}](${w.page}) · [${L.nav}](${w.directory}) · [JSON](${web}index.json) · [CSV](${web}rows.csv)`, '',
    '## ' + w.evidence + ' · ' + key, '',
    w.how, '', w.legend, '',
    `[${key}](${w.page}#${key}) · [${w.report} (${w.lab})](${target.report}) · [${w.timing} (${w.lab})](${target.timing})`,
    '', `${w.birth} · ${item.input.date} ${item.input.time} UTC+08:00 · ${item.utc}`, '',
    `${w.clock} · ${item.clock} · ${item.pillars}`, '',
    `| Parquet | ${L.key} | ${w.offset} | ${w.index} |`, '|---|---|---|---|',
    ...citation(index,key).sources.map(v =>
      `| [${v.table}](${w.directory}#${v.table}) | ${sourceTitle(key,v)} | ${span(v.offset,v.last)} | ${span(v.offset+1,v.last+1)} |`),
    '', '## ' + w.tutorial, '',
    ...faq(w).flatMap(({key,question,answer}) =>
      ['### ' + question, '', answer, '', `[${key}](${w.page}#${key})`, '']),
    '## ' + w.get, '', w.check, '', `[${w.archive}](${release}) · [Python](${folder})`, '',
    fence + 'sh', codeFor(start), fence, '',
    ...sourceFiles.map(ds => `- [${ds.name}](${ds.url}) · ${ds.tag} · SHA-256 ${ds.sha256}`),
    '', L.check, '', '## ' + L.notes, '', w.scope, '', w.attribution, '', credit, '',
    `[NOTICE](${notice}) · [CC BY 4.0](${cc}) · [GitHub](${project})`, '',
    ...editions.map(v => `- [${v.labels.language} · ${v.nav}](${v.page}index.md)`), '',
  ]
  return result.join('\n')
}

export function buildRows(out) {
  const root = join(out, 'case-rows')
  mkdirSync(root, {recursive:true})
  writeFileSync(join(root, 'index.json'),raw)
  writeFileSync(join(root, 'rows.csv'),csv())
  return editions.map(w => {
    const target = join(out, w.dir)
    mkdirSync(target, {recursive:true})
    writeFileSync(join(target,'index.html'),page(w,false))
    writeFileSync(join(target,'index.md'),markdown(w))
    return w.page
  })
}

export function kit() {
  const files = {
    'index.json': raw, 'catalog.json': frozenCatalog, 'rows.csv': csv(),
    'attach.html': supplement(), 'LICENSE': readFileSync(new URL('../LICENSE',import.meta.url),'utf8'),
    'FPX-025-B.json': JSON.stringify(citation(index,start),null,2) + '\n',
  }
  const noticeFile = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
  for (const [name, path] of Object.entries({
    'chart-pairs': 'data', 'chart-studies': 'huggingface/studies',
    'rule-evidence': 'huggingface/rule-evidence', 'timing': 'huggingface/timing',
  })) {
    const text = noticeFile(path + '/attribution.txt')
    files[name + '-attribution.txt'] = name === 'timing'
      ? text.trimEnd() + '\n\n' + noticeFile('vendor/openfate/ziwei-engine/vendor/iztro/LICENSE') : text
  }
  for (const name of ['README.md','NOTICE.md','CITATION.cff','case_rows.py','audit_rows.py','test_rows.py']) {
    files[name] = readFileSync(new URL('../huggingface/case-rows/' + name,import.meta.url),'utf8')
  }
  for (const w of editions) {
    files['guide/' + w.code + '.html'] = page(w,true)
    files['guide/' + w.code + '.md'] = markdown(w)
  }
  files.SHA256SUMS = Object.keys(files).sort().map(f => hash(files[f]) + '  ' + f + '\n').join('')
  return files
}
export function buildKit(out) {
  const dest = join(out,stem)
  mkdirSync(join(dest,'guide'),{recursive:true})
  for (const [name,content] of Object.entries(kit())) writeFileSync(join(dest,name),content)
}
