// Ship readable static chapters with progressive enhancement. Run every request before publishing.
import { createHash } from 'node:crypto'
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { appVersion, project } from '../src/index.mjs'
import { names, locales, paths, words } from '../web/local-mcp/copy.mjs'
import { facts } from '../web/local-mcp/facts.mjs'
import { groups } from '../web/local-mcp/stories.mjs'
import { verifyExamples } from '../web/local-mcp/verified.mjs'

const esc = (text) =>
  String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const digest = (s) => "'sha256-" + createHash('sha256').update(s).digest('base64') + "'"
const cat = (f) => readFileSync('web/local-mcp/' + f, 'utf8').replaceAll('\r\n', '\n')
const tag = 'local-mcp-v' + appVersion
const zip = project + '/releases/download/' + tag + '/FatePal-Local-MCP-' + appVersion + '.zip'
const protocol = project + '/blob/' + tag + '/docs/local-mcp.md'
const license = project + '/blob/' + tag + '/NOTICE.md'
const cmd = 'node fatepal-local.mjs --allow-local-inputs < example.jsonl'
const ps = 'Get-Content -Encoding UTF8 example.jsonl | node fatepal-local.mjs --allow-local-inputs'
const full = cmd.replace('example.jsonl', 'requests.jsonl')
const docs = (ctx) => [
  [ctx.w.protocol, protocol],
  [ctx.w.tools, ctx.urls[0] + 'tools.json'],
  [ctx.w.archive, ctx.urls[0] + 'requests.jsonl'],
  [ctx.w.public, ctx.local + 'mcp/'],
  [ctx.w.constraints, ctx.local + 'ziwei-rules/'],
  [ctx.w.credit, license],
]
const link = ([t, u], attr = '') => '<a href="' + esc(u) + '" ' + attr + '>' + esc(t) + '</a>'
const mdl = ([t, u]) => '[' + t + '](' + u + ')'
const pre = (s, cl = '') => '<pre tabindex="0" class="' + cl + '"><code>' + esc(s) + '</code></pre>'
const pad = (n) => String(n).padStart(2, '0')
function diagram(w) {
  const ticks = Array.from(
    { length: 60 },
    (_, i) =>
      `<path d="M0 -88V-${i % 5 ? 84 : 77}" stroke="${i % 5 ? '#82ad9f' : '#fed392'}" stroke-width="${i % 5 ? 1 : 2}" transform="rotate(${i * 6})"/>`,
  ).join('')
  return `<div class="dial"><svg role="img" aria-label="${w.wall} 01:30 · UTC 05:30 / 06:30" viewBox="0 0 452 240">
 <g transform="translate(117 120)" fill="none"><circle r="104" stroke="#598a7d" stroke-dasharray="1 5"/><circle r="94" stroke="#679b89"/>${ticks}<circle r="65" fill="#103832" stroke="#46786a"/>
 <g stroke-linecap="round"><path d="M0 0V59" stroke="#ffda94" stroke-width="4"/><path d="M0 0L30 -30" stroke="#fff4d7" stroke-width="5"/><circle r="6" stroke="#ffda94" stroke-width="3" fill="#143e36"/></g>
 <path d="M-44 -48Q-67 -24 -64 10M-70 -1L-64 10L-57 -1" stroke="#94bfb0" stroke-width="1.6"/>
 </g>
 <path fill="none" stroke="#eabc74" d="M211 120H229Q243 120 243 106V77Q243 63 257 63H284M229 120Q243 120 243 134V163Q243 177 257 177H284"/>
 <g fill="#f9ce88"><circle cx="284" cy="63" r="4"/><circle cx="284" cy="177" r="4"/></g>
 <g fill="#fff6db" font-family="ui-monospace,monospace"><text x="299" y="72" font-size="29">05:30Z</text><text x="299" y="186" font-size="29">06:30Z</text></g>
 <g fill="#b7d8c9" font-size="14"><text x="299" y="45">UTC−04:00</text><text x="299" y="159">UTC−05:00</text></g>
 </svg><p>${w.wall} <b>01:30</b><span>2021-11-07</span></p></div>`
}
function render(q, ctx) {
  const { i, items, w } = ctx
  const next = items.find((p) => p.key === q.related)
  return `<article id="${q.key}" data-id="${q.id}">
 <div class="row"><span>${w.request} ${pad(q.id)}</span><code>${q.name}</code></div>
 <h2 tabindex="-1">${esc(q.titles[i])}</h2>
 <dl>${facts(q, i)
   .map(
     ([k, v]) =>
       `<div><dt>${esc(k)}</dt><dd class="${String(v).length > 11 ? 'compact' : ''}">${esc(v)}</dd></div>`,
   )
   .join('')}</dl>
 <p class="reading">${esc(q.explains[i])}</p>
 <p class="also">${w.see} · ${link([next.labels[i], '#' + next.key], 'data-also')}</p>
 <details><summary>${w.expand}<span>JSON</span></summary>${pre(q.detail)}</details>
 <details><summary>${w.replay}<span>JSONL</span></summary><p>${w.note}</p>${pre(q.run, 'wire')}</details>
 <div class="js actions"><a class="btn save" download="${q.key}.jsonl">↓ &nbsp;${w.save}</a><button class="btn copy" type="button">${w.copy}</button>
 <span role="status" data-ok="${w.copied}" data-fail="${w.manual}"></span></div>
 </article>`
}
function page(ctx) {
  const { i, items, urls, url, root, local, w, css, js } = ctx
  const lang = locales[i]
  const ld = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: w.title,
    url,
    inLanguage: lang,
    description: w.description,
    author: { '@type': 'Organization', name: 'FatePal', url: 'https://fatepal.ai/' },
    about: {
      '@type': 'SoftwareSourceCode',
      name: 'FatePal Local MCP',
      codeRepository: project,
      programmingLanguage: 'JavaScript',
      version: appVersion,
      url: project + '/releases/tag/' + tag,
      license: project + '/blob/' + tag + '/LICENSE',
    },
    isPartOf: { '@type': 'WebSite', name: 'FatePal Chart Lab', url: root },
    hasPart: items.map((q) => ({
      '@type': 'WebPageElement',
      name: q.titles[i],
      url: url + '#' + q.key,
      description: q.explains[i],
    })),
  }).replaceAll('<', '\\u003c')
  const policy = `default-src 'none'; style-src ${digest(css)}; script-src ${digest(ld)} ${digest(js)}; base-uri 'none'; form-action 'none'; object-src 'none'; connect-src 'none'`
  const nav = groups
    .map(
      ([label, cases]) =>
        `<div><b>${label[i]}</b>${cases.map(([key, id, , titles]) => `<a data-choice="${key}" href="#${key}"><small>#${pad(id)}</small>${titles[i]}</a>`).join('')}</div>`,
    )
    .join('')
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${policy}"><meta name="referrer" content="no-referrer">
<title>${w.title} · 15 ${['examples', '个示例', '個範例'][i]}</title><meta name="description" content="${esc(w.description)}">
<link rel="canonical" href="${url}">${urls.map((u, k) => `<link rel="alternate" hreflang="${locales[k]}" href="${u}">`).join('')}
<link rel="alternate" hreflang="x-default" href="${urls[0]}"><link rel="alternate" type="text/markdown" href="${url}index.md">
<meta property="og:type" content="article"><meta property="og:title" content="${w.title}"><meta property="og:description" content="${esc(w.description)}"><meta property="og:url" content="${url}">
<style>${css}</style><script type="application/ld+json">${ld}</script></head>
<body><a href="#book" class="skip">${w.skip}</a><header><div class="wrap top">
<a class="brand" href="${root}"><span aria-hidden="true">✳</span> FatePal</a>
<nav aria-label="${w.languages}">${names.map((name, k) => link([name, urls[k]], 'lang="' + locales[k] + '" hreflang="' + locales[k] + '"' + (k === i ? ' aria-current="page"' : ''))).join('')}</nav>
<a class="gh" href="${project}">GitHub ↗</a></div>
<div class="wrap hero"><div><p class="eyebrow">${w.kicker} &nbsp; / &nbsp; v${appVersion} &nbsp; · &nbsp; stdio</p><h1>${w.h1}</h1><p class="lead">${w.lead}</p>
<div class="hero-buttons">${link([w.zip + '  ↓', zip], 'class="btn"')}${link([w.setup + ' ↘', '#setup'])}</div></div>${diagram(w)}</div></header>
<main><div class="wrap" id="book">
<div class="strip"><strong>${w.browse}</strong><span>${w.noInput}</span></div>
<div class="grid">
<nav class="rail" aria-label="${w.select}">${nav}</nav>
<div class="stage"><label class="pick" for="picker">${w.select}<select id="picker">${groups.map(([label, cases]) => `<optgroup label="${label[i]}">${cases.map(([key, id, , titles]) => `<option value="${key}">${pad(id)} · ${titles[i]}</option>`).join('')}</optgroup>`).join('')}</select></label>
${items.map((q) => render(q, ctx)).join('\n')}
<div class="pager js"><a id="prev" href="#square">← ${w.prev}</a><span id="place"></span><a id="next" href="#gap">${w.next} →</a></div>
</div></div></div>
<section id="setup"><div class="wrap guide"><div><h2>${w.install}</h2><p>${w.intro}</p><a href="${zip}">FatePal-Local-MCP-${appVersion}.zip ↓</a><p class="js">${w.once}</p>
<pre class="js" tabindex="0"><code id="one" data-command="${esc(cmd)}">${esc(cmd)}</code></pre>
<details class="js"><summary>Windows PowerShell</summary><pre tabindex="0"><code id="ps" data-command="${esc(ps)}">${esc(ps)}</code></pre></details>
<p>${w.all}</p>${pre(full)}<a id="back" href="#fold">↑ ${w.rest}</a>
</div><div><h3>${w.client}</h3><p>${w.use}</p><p class="notice">${w.privacy}</p><h3>${w.verify}</h3><p>${w.convention}</p><p>${w.zone}</p></div></div></section>
</main>
<footer><div class="wrap"><div>${[...docs(ctx), [w.full, url + 'index.md']].map((r) => link(r)).join('')}</div><p>${w.scope}</p>
<p>${link(['FatePal', root])} · ${link(['OpenFate', license])} · ${link(['CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/'])} · ${link(['MIT', project + '/blob/' + tag + '/LICENSE'])}</p></div></footer>
<script>${js}</script></body></html>
`
}
function markdown(ctx) {
  const { i, w, items, url } = ctx
  const block = (lang, text) => ['', '~~~' + lang, text.trimEnd(), '~~~', ''].join('\n')
  return [
    '# ' + w.title,
    '',
    w.description,
    '',
    w.noInput,
    '',
    mdl([w.zip, zip]),
    '',
    ...docs(ctx).map((v) => '- ' + mdl(v)),
    '',
    '## ' + w.install,
    '',
    w.intro,
    '',
    w.all,
    block('sh', full),
    w.use,
    '',
    w.privacy,
    '',
    w.convention,
    '',
    w.zone,
    '',
    w.scope,
    '',
    ...items.flatMap((q) => [
      '## ' + q.titles[i],
      '',
      mdl([w.request + ' ' + q.id, url + '#' + q.key]) + ' · `' + q.name + '`',
      '',
      q.explains[i],
      '',
      ...facts(q, i).map(([k, v]) => '- ' + k + ' · ' + v),
      '',
      '### ' + w.excerpt,
      block('json', q.detail),
      '### ' + w.replay,
      '',
      w.note,
      block('jsonl', q.run),
    ]),
  ].join('\n')
}
export function buildLocalSite(out, root) {
  const example = verifyExamples()
  const urls = paths.map((v) => root + v + 'local-mcp/')
  const css = cat('style.css'),
    js = cat('client.js')
  for (const [i, url] of urls.entries()) {
    const dir = join(out, paths[i], 'local-mcp')
    mkdirSync(dir, { recursive: true })
    const ctx = {
      i,
      w: words(i),
      items: example.items,
      url,
      urls,
      root,
      local: root + paths[i],
      css,
      js,
    }
    writeFileSync(join(dir, 'index.html'), page(ctx))
    writeFileSync(join(dir, 'index.md'), markdown(ctx))
    if (i === 0) {
      writeFileSync(join(dir, 'requests.jsonl'), example.input)
      writeFileSync(join(dir, 'tools.json'), example.schema)
    }
  }
  return urls
}
