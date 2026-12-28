// Produce stable public records and a local preview. Every URL is a fixed published example.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { buildSync } from 'esbuild'
import { project } from '../src/index.mjs'
import { serverVersion } from '../src/library.mjs'
import { windowIndex, caseFile } from '../src/birth-windows.mjs'
import { copy } from '../web/mcp/text.mjs'
import { indexOf, picks, render, columns } from '../web/mcp/view.mjs'
import { esc } from '../web/window/format.mjs'
import { badge, edition } from './window.mjs'

const safe = (s) => JSON.stringify(s).replaceAll('<', '\\u003c')
const line = (a) => '| ' + a.join(' | ') + ' |'
const anchor = (url, title, atts = '') => `<a href="${esc(url)}"${atts}>${esc(title)}</a>`
const mdLink = (url, title) => '[' + title + '](' + url + ')'
const read = (f) => readFileSync(f, 'utf8')
export function buildMcpSite(out, root) {
  const catalog = windowIndex()
  const { dataset } = catalog
  const folder = out + 'birth-time/cases/'
  assert.equal(root + 'birth-time/cases/index.json', dataset.index)
  mkdirSync(folder, { recursive: true })
  const examples = catalog.windows.map((item, i) => {
    const record = caseFile(item.id)
    const receipt = catalog.files[i]
    const digest = createHash('sha256').update(record).digest('hex')
    assert.equal(receipt.sha256, digest)
    writeFileSync(folder + item.id + '.json', record)
    const slots = {}
    for (const r of JSON.parse(record).rows) {
      const key = r.local.slice(-5)
      if (r.termDifferences)
        assert(r.month === '戊戌' && r.instantMonth === '己亥' && r.termDifferences === 'month')
      const sample = columns.map((k) => r[k])
      assert(!sample.includes(undefined))
      ;(slots[key] ??= []).push(sample)
    }
    assert(indexOf(item, picks[i]) >= 0)
    return { ...item, slots, json: receipt.json }
  })
  writeFileSync(folder + 'index.json', JSON.stringify(catalog, null, 2) + '\n')
  const css = read('web/window/style.css').split('.top {')[0] + read('web/mcp/board.css')
  const script = buildSync({
    entryPoints: ['web/mcp/client.mjs'],
    write: false,
    bundle: true,
    minify: true,
    charset: 'utf8',
    platform: 'browser',
    target: 'es2022',
  }).outputFiles[0].text.replace(/<\/script/gi, '<\\/script')
  const pages = edition.map(([, prefix]) => root + prefix + 'mcp/')
  const source = project + '/blob/main/'
  const docs = source + 'docs/agents.md'
  const lessons = ['FPW-003', 'FPW-003', 'FPW-004', 'FPW-005', 'FPW-014', 'FPW-016']
  for (const [i, [lang, prefix]] of edition.entries()) {
    const z = copy(lang)
    const url = pages[i]
    const locale = lang === 'en' ? 'en/' : lang === 'zh-TW' ? 'zh-tw/' : ''
    const nav = edition
      .map(([key, , title], j) =>
        anchor(
          pages[j],
          title,
          ` lang="${key}" hreflang="${key}"${key === lang ? ' aria-current="page"' : ''}`,
        ),
      )
      .join('')
    const ranges = examples.map((r) => ({
      ...r,
      calculator: root + prefix + 'birth-time/#' + r.id,
    }))
    const active = ranges[2]
    const initial = indexOf(active, picks[2])
    const preview = render(z, active, initial)
    const call = JSON.stringify(preview.request.call, null, 2)
    const tableHeaders = ['ID', z.select, z.minute, z.obs, z.test, 'JSON']
    const table = ranges.map((r, k) => [
      r.id,
      z.names[k],
      r.from + '–' + r.to,
      String(r.observations),
      picks[k],
      r.json,
    ])
    const localUrl = root + prefix + 'local-mcp/'
    const localText = [
      'To use a custom time, try the separate local MCP server. It requires explicit opt-in and a trusted client.',
      '需要输入自己的时刻时，请另用本机 MCP 服务。只在可信客户端中明确启用。',
      '若要自行輸入時刻，請另用本機 MCP 服務。僅在可信任的用戶端中手動啟用。',
    ][i]
    const links = [
      [docs, z.sourceLink],
      [dataset.index, z.catalog],
      [dataset.method, z.independent],
      [dataset.observations, 'CSV · 1,841'],
      [root + prefix + 'birth-time/', z.full],
      [source + 'src/birth-windows.mjs', z.source + ' · ' + serverVersion],
      ['https://fatepal.ai/' + locale + 'developers/examples', z.dev],
      [dataset.attribution, 'FatePal · OpenFate'],
      [dataset.license, 'CC BY 4.0'],
      ['https://modelcontextprotocol.io/specification/2025-11-25/server/tools', 'MCP · tools/call'],
    ]
    const title = z.title + ' · FatePal Chart Lab'
    const author = { '@type': 'Organization', name: 'FatePal', url: 'https://fatepal.ai/' }
    const jsonld = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': url + '#page',
          url,
          name: title,
          inLanguage: lang,
          description: z.desc,
          publisher: author,
          mainEntity: { '@id': url + '#preview' },
          about: { '@id': url + '#software' },
        },
        {
          '@type': 'WebApplication',
          '@id': url + '#preview',
          name: z.title,
          url,
          description: z.desc,
          applicationCategory: 'DeveloperApplication',
          inLanguage: lang,
          operatingSystem: 'Web browser',
          author,
          isBasedOn: dataset.index,
        },
        {
          '@type': 'SoftwareSourceCode',
          '@id': url + '#software',
          name: 'FatePal Chart Lab MCP',
          version: serverVersion,
          programmingLanguage: 'JavaScript',
          runtimePlatform: 'Node.js >=20',
          codeRepository: project,
          url: docs,
          license: source + 'LICENSE',
          author,
        },
      ],
    }
    const rowLink = (r) => root + prefix + 'birth-time/#' + r
    const linkLine = links.map((x) => anchor(...x)).join('')
    const sampleLinks = table
      .map(
        ([id, name, hours, n, time, href], k) =>
          `<tr id="${id}"><th scope="row">${anchor(rowLink(id), id)}</th><td>${esc(name)}</td><td>${hours}</td><td>${n}</td><td>${anchor(rowLink(id), time, ` data-window="${k}" aria-label="${esc(z.test)} ${id} ${time}"`)}</td><td>${anchor(href, 'JSON ↗', ` aria-label="${id} JSON"`)}</td></tr>`,
      )
      .join('\n')
    const headings = z.answers
      .map(
        ([q, a], k) =>
          `<article><h3>${esc(q)}</h3><p>${esc(a)}</p><p>${anchor(k === 1 ? ranges[2].json : rowLink(lessons[k]), lessons[k] + (k === 1 ? ' · JSON' : '') + ' ↗')}</p></article>`,
      )
      .join('\n')
    const m =
      [
        '# ' + z.title,
        z.desc,
        'FatePal Chart Lab MCP ' + serverVersion + ' · ' + mdLink(url, z.select),
        edition.map(([, , title], j) => mdLink(pages[j] + 'index.md', title)).join(' · '),
        mdLink(localUrl + 'index.md', localText),
        '## ' + z.lesson,
        ...z.answers.flatMap(([q, a], k) => [
          '### ' + q,
          a,
          mdLink(k === 1 ? ranges[2].json : rowLink(lessons[k]), lessons[k]),
        ]),
        '## ' + z.one,
        z.codeNote,
        '\x60\x60\x60json\n' + call + '\n\x60\x60\x60',
        z.install,
        '\x60\x60\x60sh\nnpm ci --ignore-scripts\n' +
          preview.request.command +
          '\nnode src/cli.mjs window-chapter FPW-003 11 32 western 1 ' +
          (lang === 'en' ? 'en' : 'zh') +
          '\n\x60\x60\x60',
        '## ' + z.offlineTitle,
        z.offline,
        '## ' + z.jump,
        z.caseIntro,
        [
          line(tableHeaders),
          line(tableHeaders.map(() => '---')),
          ...table.map(([id, name, range, n, time, json]) =>
            line([
              mdLink(rowLink(id), id),
              name,
              range,
              n,
              mdLink(url + '#' + id, time),
              mdLink(json, 'JSON'),
            ]),
          ),
        ].join('\n'),
        '## ' + z.inputs,
        z.policy,
        links.map((x) => '- ' + mdLink(...x)).join('\n'),
      ].join('\n\n') + '\n'
    const html = `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; form-action 'none'; object-src 'none'; base-uri 'none'">
<title>${esc(title)}</title><meta name="description" content="${esc(z.desc)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(z.desc)}"><meta property="og:type" content="website"><meta property="og:url" content="${url}">
<link rel="icon" href="data:,"><link rel="canonical" href="${url}"><link rel="alternate" type="text/markdown" href="${url}index.md">
${[...edition.map(([key], j) => [key, pages[j]]), ['x-default', pages[0]]].map(([key, href]) => `<link rel="alternate" hreflang="${key}" href="${href}">`).join('\n')}
<script type="application/ld+json">${safe(jsonld)}</script>
<style>${css}</style></head>
<body><div class="wrap">
<header><a class="brand" href="${root}">${badge}FatePal</a>
<nav class="links">${anchor(root, z.lab)}${anchor(docs, z.sourceLink + ' ↗')}</nav><nav aria-label="Language" id="editions">${nav}</nav></header>
<main>
<div class="hero"><div><span class="eyebrow">FatePal · ${esc(z.eyebrow)} · MCP ${serverVersion}</span><h1>${
      lang === 'en'
        ? esc(z.title)
        : z.title
            .split(' MCP ')
            .map((part, j) => '<span>' + (j ? 'MCP ' : '') + esc(part) + '</span>')
            .join(' ')
    }</h1><p>${esc(z.desc)}</p></div>
<nav class="quick"><a href="#run">${esc(z.quick)} <span>↓</span></a><a href="#examples">${esc(z.jump)} <span>↓</span></a><a href="${url}index.md">Markdown <span>↗</span></a></nav></div>
<section id="try" class="passive">
<div class="choices-box">
<label for="window-id">${esc(z.select)}</label>
<select id="window-id">${ranges.map((r, k) => `<option value="${r.id}"${k === 2 ? ' selected' : ''}>${r.id.slice(-3)} · ${esc(z.names[k])}</option>`).join('')}</select>
<label for="minute">${esc(z.minute)}</label>
<div class="time"><button type="button" id="before" aria-label="${esc(z.prior)}">←</button><output id="wall" for="minute">${preview.time}</output><button type="button" id="after" aria-label="${esc(z.later)}">→</button></div>
<span id="when">${active.date} · ${active.zone}</span>
<input id="minute" type="range" min="0" max="${active.wallMinutes - 1}" value="${initial}" step="1">
<div class="limits"><span id="start">${active.from}</span><span id="end">${active.to}</span></div><p class="hint">${esc(z.hint)}</p>
</div>
<div id="result" aria-live="polite" aria-atomic="true">${preview.html}</div>
</section>
<section class="run" id="run">
<div class="console"><h2>${esc(z.one)}</h2><p class="dim">${esc(z.codeNote)}</p>
<pre><code id="rpc">${esc(call)}</code></pre><div class="actions"><button type="button" id="copy">${esc(z.copy)}</button><button type="button" class="solid" id="save">${esc(z.download)} ↓</button><span id="file">${preview.request.filename}</span></div><p role="status" id="notice"></p></div>
<div class="manual"><h2>${esc(z.two)}</h2><p class="dim">${esc(z.install)}</p>
<span class="label">${esc(z.shell)}</span><pre>npm ci --ignore-scripts
<code id="cli">${esc(preview.request.command)}</code></pre>
<span class="label">${esc(z.pipe)}</span><pre><code id="stdio">${esc(preview.request.pipe)}</code></pre>
<div class="sources">${anchor(docs, z.sourceLink + ' ↗')}${anchor(project, 'GitHub ↗')}</div>
</div>
</section>
<div class="material"><h2>${esc(z.lesson)}</h2><div class="grid">${headings}</div><h3>${esc(z.offlineTitle)}</h3><p>${esc(z.offline)}</p></div>
<section class="material" id="examples"><h2>${esc(z.jump)}</h2><p>${esc(z.caseIntro)}</p>
<div class="table-scroll" tabindex="0"><table><thead><tr>${tableHeaders.map((t) => '<th scope="col">' + esc(t) + '</th>').join('')}</tr></thead><tbody>${sampleLinks}</tbody></table></div></section>
<section class="material footnotes"><h2>${esc(z.inputs)}</h2><div class="sources">${linkLine}</div><p class="dim">${esc(z.policy)}</p><p>${anchor(localUrl, localText)}</p></section>
</main><footer><span>FatePal Chart Lab · MCP ${serverVersion}</span>${anchor(url + 'index.md', 'Markdown')}</footer>
</div>
<script type="application/json" id="cases">${safe({ z, examples: ranges })}</script>
<script>${script}</script>
</body></html>
`
    assert(!/undefined|NaN|\[object Object\]/.test(html))
    const dir = out + prefix + 'mcp/'
    mkdirSync(dir, { recursive: true })
    writeFileSync(dir + 'index.html', html)
    writeFileSync(dir + 'index.md', m)
  }
  return pages
}
