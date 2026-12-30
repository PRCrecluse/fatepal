// SPDX-License-Identifier: MIT
// All twelve guides and the offline copy use the same requests and field checks.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import assert from 'node:assert/strict'
import { project } from '../src/index.mjs'
import { pages, cases, catalog, archive, tag, repo, groups, flags } from '../web/local-tools/catalog.mjs'
import { cities, cityFiles } from '../web/local-tools/cities.mjs'
import { examples, toolList } from './local-examples.mjs'

const read = name => readFileSync(new URL('../web/local-tools/' + name, import.meta.url), 'utf8')
const css = read('style.css')
const js = read('reader.js')
const names = {
  en: 'English', 'zh-CN': '简体中文', 'zh-TW': '繁體中文', ja: '日本語', ko: '한국어',
  vi: 'Tiếng Việt', id: 'Bahasa Indonesia', de: 'Deutsch', 'pt-BR': 'Português do Brasil',
  es: 'Español', fr: 'Français', it: 'Italiano',
}
const escape = x => String(x).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const json = x => JSON.stringify(x).replaceAll('<', '\\u003c')
const pretty = x => JSON.stringify(x, null, 2)
const two = v => String(v).padStart(2, '0')
const check = 'node check.mjs'
const demo = check + ' local_birth_time_report'
const raw = 'local-tools/'
const userGuide = project + '/tree/' + tag + '/web/local-tools'
const terms = repo + 'web/local-tools/NOTICE.md'
const protocol = 'https://modelcontextprotocol.io/specification/' + catalog.protocol
const doc = key => protocol + '/' + key
const cmd = list => 'node fatepal.mjs ' + list.join(' ')
const github = x => x.source.file + '#L' + x.source.line
const result = c => JSON.stringify(c.equals)
const bands = [
  ['15:00', '15:02', 0, 1], ['15:03', '15:05', 2, 1], ['15:06', '15:09', 2, 3],
]
const spans = bands.map(([start, end]) => start + '–' + end)
const text = (n, i) => String.fromCharCode(65 + i) + ' · ' + spans[i] + ' · ' + n
const aliases = [
  'UTC IANA fold New York', 'Ziwei 紫微斗數', 'BaZi Ziwei Western', 'Ziwei 紫微',
  'Western Grand Trine', 'BaZi', 'BaZi', 'BaZi Ziwei Western', 'BaZi', 'Ziwei',
  'Western Venus', 'BaZi', 'Ziwei', 'Western Jupiter', 'BaZi Ziwei Western', 'BaZi', 'BaZi', 'BaZi Ziwei Western',
]
export const editions = Object.entries(names).map(([code, language]) => {
  const prefix = code === 'en' ? '' : code.toLowerCase() + '/'
  const dev = 'https://fatepal.ai/' + (code === 'zh-CN' ? '' : code.toLowerCase() + '/') + 'developers'
  const t = JSON.parse(read(code + '.json'))
  assert.equal(t.items.length, cases.length)
  assert.equal(t.groups.length, groups.length)
  assert(t.items.every(pair => pair.length === 2 && pair.every(s => s.length > 4)))
  return { code, language, prefix, dev, t, url: pages + prefix + raw, dir: prefix + raw }
})

function ld({ code, t, url }) {
  const org = { '@type': 'Organization', name: 'FatePal', url: 'https://fatepal.ai/' }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url + '#page', url, name: t.title + ' · FatePal',
        inLanguage: code, author: org, description: t.lead, license: 'https://creativecommons.org/licenses/by/4.0/',
        mainEntity: { '@id': url + '#tools' }, about: { '@id': pages + raw + '#software' } },
      { '@type': 'SoftwareApplication', '@id': pages + raw + '#software', name: 'FatePal Local Tools',
        author: org, softwareVersion: '1.0.0', softwareRequirements: 'Node.js >= 20', operatingSystem: 'Cross-platform',
        applicationCategory: 'DeveloperApplication', url: project + '/releases/tag/' + tag,
        downloadUrl: archive, isAccessibleForFree: true, license: repo + 'LICENSE',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } },
      { '@type': 'ItemList', '@id': url + '#tools', name: t.guide, numberOfItems: cases.length,
        itemListElement: cases.map((v, i) => ({
          '@type': 'ListItem', position: i + 1,
          item: { '@type': 'Question', name: t.items[i][0], identifier: v.name, url: url + '#' + v.name, inLanguage: code,
            acceptedAnswer: { '@type': 'Answer', text: t.items[i][1], citation: github(v) } },
        })) },
    ],
  }
}

function timeline(t) {
  return `<section class="clock" aria-labelledby="clock-title">
<div class="kicker"><span>15:00 — 15:09</span><span>UTC+08:00</span></div>
<h2 id="clock-title">${escape(t.feature)}</h2>
<p>${escape(t.result)}</p>
<div class="runs js" role="group" aria-label="${escape(t.choose)}">${spans.map((s, i) =>
  `<button type="button" data-run="${i}" aria-pressed="false"><b>${'ABC'[i]}</b>${s}</button>`).join('')}</div>
<p class="prompt">${escape(t.prompt)}</p>
<div class="steps" aria-live="polite">${bands.map(([, , left, right], i) =>
  `<div data-sample="${i}"><div><b>${'ABC'[i]} · ${spans[i]}</b></div><ul><li>${escape(t.terms[left])}</li><li>${escape(t.terms[right])}</li></ul></div>`).join('')}</div>
<a class="jump" href="#local_birth_time_report">${escape(t.jump)} <span aria-hidden="true">↘</span></a></section>`
}

const copy = (id, t, link = false) =>
  `<button type="button" class="copy js" data-copy="${id}"${link ? ' data-link' : ''}>${escape(link ? t.share : t.copy)}</button>`
const shell = (id, value, t) => `<div class="line"><code dir="ltr" id="${id}">${escape(value)}</code>${copy(id, t)}</div>`
function example(i, t, url, base) {
  const v = cases[i], id = v.name
  const [q, a] = t.items[i]
  const tags = [aliases[i], t.groups[v.group], ...v.flags, aliases[i].includes('BaZi') ? t.pillars : ''].join(' ')
  const table = v.checks.map(c => `<div><dt>${c.operation === 'count' ? '<em>' + escape(t.count) + '</em> ' : ''}<code>${escape(c.pointer)}</code></dt><dd><code>${escape(result(c))}</code></dd></div>`).join('')
  return `<article id="${id}" data-terms="${escape(tags)}"><div class="number">${two(i + 1)}</div><div class="body">
<div class="tool"><a href="#${id}"><code>${id}</code></a>${copy(id, t, true)}</div>
<h3>${escape(q)}</h3><p class="answer">${escape(a)}</p>
<details><summary>${escape(t.details)}</summary><div class="inside">
<h4>${escape(t.replay)}</h4>${shell(id + '-check', check + ' ' + id, t)}
<h4>${escape(t.output)} · <code>result.structuredContent</code></h4><dl>${table}</dl>
<div class="tool"><h4>${escape(t.input)} · <code>tools/call</code></h4>${copy(id + '-request', t)}</div>
<pre><code id="${id}-request">${escape(pretty(v.request))}</code></pre>
<h4>${escape(t.flag)}</h4>${shell(id + '-flags', cmd(v.flags), t)}
<div class="refs"><a href="${github(v)}">${escape(t.source)} ${v.source.line}</a>
<a href="${base + v.replay}" download>${escape(t.transcript)} · JSONL</a>
<a href="${url + '#' + id}">${escape(t.cite)} ↗</a></div>
</div></details></div></article>`
}

function setup(t) {
  const buttons = groups.map(([, flag], i) => {
    const n = catalog.groups[i].count
    return `<label><input type="checkbox" value="${flag}" data-flag data-n="${n}"${i ? '' : ' checked disabled'}><span>${escape(t.groups[i])}<code>${flag}</code></span><b>${i ? '+' : ''}${n}</b></label>`
  }).join('')
  return `<section class="start" id="start"><div>
<div class="kicker">Node.js ≥ 20</div><h2>${escape(t.start)}</h2>
<p>${escape(t.run)}</p><h3>${escape(t.replay)}</h3>${shell('demo', demo, t)}
<h3>${escape(t.checks)}</h3>${shell('batch', check, t)}
<p>${escape(t.verify)}</p>
</div>
<div id="server">
<div class="kicker">MCP · stdio</div><h2>${escape(t.setup)}</h2>
<p>${escape(t.enable)}</p>
<fieldset class="js"><legend>${escape(t.shown)} <output aria-live="polite" id="enabled">7 / 18</output></legend>${buttons}
<div class="presets"><button type="button" data-preset="all">${escape(t.all)}</button><button type="button" data-preset="reset">${escape(t.clear)}</button></div></fieldset>
<noscript>${t.groups.map((g,i) => '<p>' + escape(g) + ' · <code>' + flags[i] + '</code></p>').join('')}</noscript>
<h3>${escape(t.commands)}</h3>${shell('launch', cmd([flags[0]]), t)}
</div></section>`
}

function region(entry, base, md = false) {
  const {code,t}=entry
  const city=cities().stations.find(place=>place.language===code)
  const label=t.city
  const at=city.name+' · '+city.date+' · '+city.zone
  const how=check+' --city '+city.key
  const head=[label.label,label.clock,t.pillars,label.field]
  const rows=city.rows.map(row=>{
    const v=row.checks.map(c=>c.equals)
    if (row.name==='local_chart') {
      const angle=v[6]+'°'
      const field=code==='en'?angle:code==='vi'?v[5]+' · '+angle:code==='pt-BR'?v[5]:v[4]
      const date=v[2].slice(0,10)===city.date?'':v[2].slice(0,10)+' '
      return [row.label,date+v[2].slice(11),v[3],field]
    }
    return [row.label,v[0],String(v[1]),'—']
  })
  const refs=[
    ...(city.walkthrough?[[label.full,city.walkthrough]]:[]),
    [t.transcript+' · JSONL',base+city.replay],
    [t.input+' · JSON',base+'cities.json'],[t.srcHelp,city.source],
  ]
  if(md) return ['## '+label.q,at,label.a,
    [head,head.map(()=>'---'),...rows].map(r=>'| '+r.join(' | ')+' |').join('\n'),
    label.try,codeBlock(how),refs.map(([s,u])=>'['+s+']('+u+')').join(' · ')].join('\n\n')
  return `<section id="region" class="region">
<div class="kicker">${escape(at)}</div>
<div class="place"><div><h2>${escape(label.q)}</h2><p>${escape(label.a)}</p>
<h3>${escape(label.try)}</h3>${shell('city',how,t)}</div>
<div><table><caption>${escape(city.name)} · ${escape(city.date)}</caption><thead><tr>${head.map(s=>'<th scope="col">'+escape(s)+'</th>').join('')}</tr></thead>
<tbody>${rows.map(r=>'<tr>'+r.map((v,i)=> i?'<td data-label="'+escape(head[i])+'">'+escape(v)+'</td>':'<th scope="row">'+escape(v)+'</th>').join('')+'</tr>').join('')}</tbody></table>
<div class="refs">${refs.map(([s,url])=>'<a href="'+url+'"'+(url.endsWith('jsonl')?' download':'')+'>'+escape(s)+'</a>').join('')}</div>
</div></div></section>`
}

function html(entry, offline) {
  const { code, t, prefix, url, dev, language } = entry
  const base = offline ? (prefix ? '../../' : '../') : (prefix ? '../../' : '../') + raw
  const dataset = pages + prefix + 'datasets/'
  const nav = editions.map(e => {
    const go = offline ? (prefix ? '../' : './') + e.prefix + 'index.html' : e.url
    return `<a lang="${e.code}" hreflang="${e.code}" href="${go}" data-lang${e.code === code ? ' aria-current="page"' : ''}>${e.language}</a>`
  }).join('')
  const alternatives = editions.map(e => `<link rel="alternate" hreflang="${e.code}" href="${e.url}">`).join('\n')
  const label = escape(t.title) + ' · FatePal'
  const groupsNav = t.groups.map((s,i) => `<a href="#group-${i}">${escape(s)} <b>${catalog.groups[i].count}</b></a>`).join('')
  const sections = t.groups.map((s, g) =>
    `<section class="tool-group" id="group-${g}"><h2>${escape(s)}</h2>${cases.map((v,i) => v.group === g ? example(i,t,url,base) : '').join('')}</section>`).join('')
  return `<!doctype html>
<html lang="${code}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${label}</title><meta name="description" content="${escape(t.lead)}">
<link rel="canonical" href="${url}">
<link rel="alternate" type="text/markdown" href="${url}index.md">
<link rel="alternate" type="application/json" href="${pages + raw}catalog.json">
${alternatives}
<link rel="alternate" hreflang="x-default" href="${pages + raw}">
<meta property="og:type" content="website"><meta property="og:title" content="${label}"><meta property="og:description" content="${escape(t.lead)}"><meta property="og:url" content="${url}">
<script type="application/ld+json">${json(ld(entry))}</script><style>${css}</style></head>
<body><div class="page" id="top">
<header><a class="brand" href="${pages}"><svg viewBox="0 0 36 36" width="33" height="33" aria-hidden="true"><rect width="36" height="36" rx="10" fill="#194e45"/><g fill="none" stroke="#faffeb" stroke-width="1.6"><circle cx="18" cy="18" r="10"/><path d="M5 18h26M18 5v26M11 11l14 14"/></g><circle cx="18" cy="18" r="4" fill="#f1bf77"/></svg>FatePal</a>
<nav><a href="#tools">${escape(t.guide)}</a><a href="index.md">Markdown</a><a href="${project}">GitHub ↗</a></nav>
<details class="languages"><summary>${language}</summary><nav aria-label="${escape(t.language)}">${nav}</nav></details></header>
<main><div class="hero"><div class="intro"><div class="kicker"><span class="dot"></span>FatePal Local Tools &nbsp; / &nbsp; 1.0.0</div>
<h1>${code.startsWith('zh-') ? escape(t.title).replace(' ', '<br>') : escape(t.title)}</h1><p>${escape(t.lead)}</p>
<div class="actions"><a class="cta" href="${archive}">${escape(t.download)} <span aria-hidden="true">↓</span></a><a href="#start">${escape(t.start)} ↓</a></div>
<div class="refs"><a href="#region">${escape(cities().stations.find(s => s.language === code).name)} ↘</a><a href="${base}catalog.json">${escape(t.examples)} · JSON</a><a href="${base}tools.json">${escape(t.schemas)}</a></div></div>
${timeline(t)}</div>
<aside><strong>${escape(t.privacy)}</strong><p>${escape(t.safety)}</p></aside>
${region(entry,base)}
${setup(t)}
<section id="tools"><div class="tools-top"><div><div class="kicker">18 / MCP</div><h2>${escape(t.guide)}</h2></div>
<div class="find js"><input type="search" id="search" maxlength="200" autocomplete="off" spellcheck="false" aria-label="${escape(t.fallback)}" placeholder="${escape(t.fallback)}"><output id="matches" aria-live="polite">18 / 18</output><button type="button" id="clear">${escape(t.clear)}</button></div></div>
<div class="library"><nav aria-label="${escape(t.guide)}">${groupsNav}<a href="#top">↑ FatePal</a></nav><div>
<p id="empty" role="status" hidden>${escape(t.empty)}</p>${sections}</div></div></section>
<section class="credit"><h2>${escape(t.cite)}</h2><p>${escape(t.credit)}</p>
<div class="refs"><a href="${terms}">${escape(t.license)}</a><a href="${base}answers.json">${escape(t.guide)} · JSON</a><a href="${userGuide}">${escape(t.method)}</a>
<a href="${base}requests.jsonl" download>${escape(t.transcript)} · 18</a>
<a href="${doc('basic/lifecycle')}">MCP ${catalog.protocol}</a><a href="${doc('basic/transports')}">stdio</a><a href="${doc('server/tools')}">tools/call</a></div></section>
</main>
<footer><a href="${dev}">${escape(t.developers)}</a><a href="${dataset}">${escape(t.index)}</a><a href="${project}">${escape(t.srcHelp)}</a><a href="#top">↑ FatePal</a></footer>
<div id="notice" role="status" data-done="${escape(t.copied)}"></div>
<div id="fallback" hidden><div><label for="manual">${escape(t.manual)}</label><button type="button" id="close" aria-label="${escape(t.clear)}">×</button></div><textarea id="manual" readonly></textarea></div>
</div><script>${js}</script></body></html>\n`
}

const codeText = s => '`' + s + '`'
const codeBlock = (s, lang = 'sh') => '```' + lang + '\n' + s + '\n```'
function markdown(entry, offline) {
  const { t, url, dev, prefix } = entry
  const base = offline ? (prefix ? '../../' : '../') : pages + raw
  const link = (s, href) => '[' + s + '](' + href + ')'
  const out = [
    '# ' + t.title + ' · FatePal',
    t.lead,
    [link(t.guide, offline ? 'index.html' : url), link(t.download, archive),
      link('JSON', base + 'catalog.json'), link(t.schemas, base + 'tools.json')].join(' · '),
    '## ' + t.feature, t.result, t.prompt,
    bands.map(([, , a, b], i) => '- ' + text(t.terms[a] + ' / ' + t.terms[b], i)).join('\n'),
    link(t.jump, url + '#local_birth_time_report'),
    '## ' + t.privacy, t.safety, region(entry,base,true), '## ' + t.start, t.run,
    t.replay, codeBlock(demo), t.checks, codeBlock(check), t.verify,
    '## ' + t.setup, t.enable, codeBlock(cmd([flags[0]])),
    catalog.groups.map((g, i) => '- ' + t.groups[i] + ' (' + (i ? '+' : '') + g.count + ') · ' + codeText(g.flag)).join('\n'),
  ]
  for (const [i, row] of cases.entries()) {
    const [q,a] = t.items[i]
    if (i === 0 || cases[i - 1].group !== row.group) out.push('## ' + t.groups[row.group])
    out.push(
      '### ' + two(i + 1) + ' · ' + q, a, link(codeText(row.name), url + '#' + row.name),
      t.replay, codeBlock(check + ' ' + row.name),
      t.output + ' · ' + codeText('result.structuredContent'),
      row.checks.map(c => '- ' + (c.operation === 'count' ? t.count + ' ' : '') +
        codeText(c.pointer) + ' → ' + codeText(result(c))).join('\n'),
      t.input, codeBlock(pretty(row.request), 'json'), t.flag, codeBlock(cmd(row.flags)),
      link(t.source + ' ' + row.source.line, github(row)) + ' · ' + link(t.transcript + ' · JSONL', base + row.replay),
    )
  }
  out.push('## ' + t.cite, t.credit, [link(t.license, terms), link(t.method, userGuide), link(t.guide + ' · JSON', base + 'answers.json'),
    link(t.transcript + ' · 18', base + 'requests.jsonl'), link(t.developers, dev), link(t.index, pages + prefix + 'datasets/'),
    link('MCP ' + catalog.protocol, doc('basic/lifecycle')), link('stdio', doc('basic/transports')),
    link('tools/call', doc('server/tools'))].join(' · '),
  '## ' + t.language,
  editions.map(e => link(e.language, offline ? (prefix ? '../' : './') + e.prefix + 'index.md' : e.url + 'index.md')).join(' · '))
  return out.join('\n\n') + '\n'
}

export function guides(offline = false) {
  return Object.fromEntries(editions.flatMap(e => {
    const dir = offline ? 'guide/' + e.prefix : e.dir
    return [[dir + 'index.html', html(e,offline)], [dir + 'index.md', markdown(e,offline)]]
  }))
}

export function answers() {
  const rows = {
    profile: 'fatepal-local-answers/1', release: tag, software: catalog.appVersion,
    license: 'https://creativecommons.org/licenses/by/4.0/', attribution: terms,
    catalog: pages + raw + 'catalog.json',
    note: 'Questions and explanations are localized. The checked requests and the original response fields are shared. All inputs are synthetic.',
    editions: editions.map(({ code, language, url, t }) => ({
      language: code, label: language, url, title: t.title, scope: t.safety,
      regional: { url:url+'#region', question:t.city.q, answer:t.city.a, records:pages+raw+'cities.json', key:cities().stations.find(s=>s.language===code).key },
      examples: cases.map((v,i) => ({
        tool: v.name, question: t.items[i][0], answer: t.items[i][1],
        url: url + '#' + v.name, citation: github(v),
        example: '/cases/' + i, checks: v.checks.map(c => c.pointer),
      })),
    })),
  }
  return pretty(rows) + '\n'
}

export function buildLocalGuides(out) {
  const files = { ...guides(), [raw + 'answers.json']: answers() }
  for (const [f, content] of Object.entries({ ...examples(toolList()), ...cityFiles() })) files[raw + f] = content
  for (const [f, data] of Object.entries(files)) {
    const path = join(out,f)
    mkdirSync(dirname(path),{recursive:true})
    writeFileSync(path, data)
  }
  return editions.map(e => e.url)
}
export const guideNavigation = () => '<nav class="dataset-languages" aria-label="FatePal Local Tools">' +
  editions.map(e => '<a hreflang="' + e.code + '" lang="' + e.code + '" href="' + e.url + '">' +
    escape(e.language) + '</a>').join(' ') + '</nav>'
export const guideReferences = () => [
  '## Local BaZi, Zi Wei Dou Shu and Western astrology tools for MCP',
  'FatePal Local Tools 1.0.0 runs offline in Node.js 20 or newer. Seven base tools require explicit permission. Four additional switches expose eleven more tools. Each example traces an answer to a versioned input and checked output fields. These examples use synthetic data. The client may retain requests.',
  '- [Run 18 examples and check 71 fields or counts](' + userGuide + ')',
  '- [Compare ten possible minutes without guessing a birth time](' + pages + raw + '#local_birth_time_report)',
  '- [Requests, SHA-256 digests, flags, result pointers and expected values](' + pages + raw + 'catalog.json)',
  '- [Localized questions with answer sources and tool identifiers](' + pages + raw + 'answers.json)',
  '- [Reproduce 37 requests for twelve locations](' + pages + raw + 'cities.json) Keep missing times, skipped minutes and two occurrences distinct.',
  '- [All input schemas](' + pages + raw + 'tools.json)',
  '- [An offline kit with an example client, server and guides](' + archive + ')',
  ...editions.map(e => '- [' + e.t.readme + '](' + e.url + ') · [Markdown](' + e.url + 'index.md)'),
].join('\n')
