// Compile the nine regional walkthroughs. Each topic has a different question.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { Marked } from 'marked'
import { appVersion, project } from '../src/index.mjs'
import { guideLanguages, example, file, languages, route } from '../web/guides/cities.mjs'
import { words } from '../web/guides/words.mjs'

const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const json = (v) => JSON.stringify(v).replaceAll('<', '\\u003c')
const read = (path) => readFileSync(path, 'utf8')
const src = project + '/blob/main/'
const credit = 'https://creativecommons.org/licenses/by/4.0/'
const website = 'https://fatepal.ai/'
const view = 'https://fatepal.ai/en/developers/examples'
const logo =
  '<svg aria-hidden="true" width="34" height="34" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="18" stroke="#247462"/><circle cx="20" cy="20" r="12" stroke="#247462"/><path d="M20 5L23 17L35 20L23 23L20 35L17 23L5 20L17 17Z" fill="#b16a2b"/></svg>'
const names = guideLanguages.map((k) => ({ k, name: languages[k], city: example(k).name }))
const clock = (when, status) => {
  const digits = when ? when.slice(11, 16) : '—'
  const [hh = 0, mm = 0] = when ? digits.split(':').map(Number) : []
  const angle = (hh + mm / 60) * 15
  const marks = Array.from(
    { length: 96 },
    (_, i) =>
      `<path d="M120 17V${i % 4 === 0 ? 27 : 21}" transform="rotate(${i * 3.75} 120 120)" stroke="${i % 4 === 0 ? '#f3dda4' : '#72988b'}" />`,
  ).join('')
  const arc = when
    ? `<g transform="rotate(${angle} 120 120)"><circle cx="120" cy="22" r="7" fill="#f3c47b"/><path d="M120 31V55" stroke="#f3c47b" stroke-width="2"/><path d="M116 48L120 55L124 48" fill="#f3c47b"/></g>`
    : ''
  return `<svg aria-hidden="true" class="dial" viewBox="0 0 240 240" fill="none"><circle cx="120" cy="120" r="113" stroke="#87a99e" opacity=".5"/><circle cx="120" cy="120" r="80" stroke="#87a99e" opacity=".25"/>${marks}${arc}<g text-anchor="middle" fill="#dfede6"><text x="120" y="82" letter-spacing="2.5" font-size="13">${when ? 'BAZI' : esc(status)}</text><text x="120" y="131" class="dialText" font-family="Georgia,serif" font-size="41" fill="#ffe5b3">${digits}</text><text x="120" y="159" font-size="14">${when ? when.slice(0, 10) : '—'}</text></g></svg>`
}
function render(row, t) {
  const vals = [[t.recorded, row.local.replace('T', ' ') + (row.offset ? ' ' + row.offset : '')]]
  if (row.baziClock)
    vals.push(
      ['UTC', row.instant.slice(0, 19).replace('T', ' ')],
      [t.day, row.day, true],
      [t.hour, row.hour, true],
      [t.clock, row.baziClock.replace('T', ' ')],
      [t.life, row.lifeBranch],
      [t.asc, row.ascendant.toFixed(4) + '°'],
      [t.mc, row.midheaven.toFixed(4) + '°'],
      [t.rule, row.rule, false, true],
    )
  else vals.push(['status', row.status], [t.hour, '—'], [t.rule, row.rule || '—'])
  const items = vals
    .map(
      ([k, v, b, rule]) =>
        `<div${rule ? ' class="rule"' : ''}><dt>${esc(k)}</dt><dd>${b ? '<strong>' + esc(v) + '</strong>' : esc(v)}</dd></div>`,
    )
    .join('')
  return `<div><noscript><p>${esc(row.label)}</p></noscript><div class="caseGrid">${clock(row.baziClock, row.status)}<dl>${items}</dl></div></div>`
}
function markdown(raw) {
  const parser = new Marked({
    gfm: true,
    renderer: {
      html() {
        throw Error('Only Markdown is supported in the regional guides')
      },
      table(token) {
        const parse = (t) => this.parser.parseInline(t.tokens)
        const head = token.header.map((c) => '<th scope="col">' + parse(c) + '</th>').join('')
        const body = token.rows
          .map(
            (row) =>
              '<tr>' +
              row
                .map((c, i) => {
                  const label = token.header[i].text.replaceAll('`', '')
                  return '<td data-label="' + esc(label) + '"><span>' + parse(c) + '</span></td>'
                })
                .join('') +
              '</tr>',
          )
          .join('')
        return (
          '<div class="scroll" tabindex="0"><table><thead><tr>' +
          head +
          '</tr></thead><tbody>' +
          body +
          '</tbody></table></div>'
        )
      },
    },
  })
  const html = parser.parse(raw)
  if (/href="(?!https:\/\/)/.test(html)) throw Error('Expected absolute HTTPS links')
  return html.replaceAll('<pre>', '<pre tabindex="0">')
}
const docUrl = (s, root) => {
  const local = guideLanguages.find((k) => file(k) === s)
  if (local) return root + route(local)
  if (s.startsWith('https://')) return s
  if (!/^[a-zA-Z0-9_.#/+-]+$/.test(s) || s.includes('..')) throw Error('Invalid article target')
  return src + s
}
export const guideLinks = (root, mode) =>
  names
    .map(({ k, name, city }) => {
      const url = root + route(k)
      return mode === 'md'
        ? '- [' + name + ' · ' + city + '](' + url + 'index.md)'
        : '<a lang="' + k + '" href="' + url + '">' + name + ' · ' + city + '</a>'
    })
    .join(mode === 'md' ? '\n' : ' · ')
export function buildGuides(out, root) {
  const style = read('web/guides/style.css')
  const app = read('web/guides/client.mjs')
  const urls = []
  for (const lang of guideLanguages) {
    const dir = route(lang)
    mkdirSync(out + dir, { recursive: true })
    const write = (f, s) => writeFileSync(out + dir + f, s)
    const url = root + dir
    const data = example(lang),
      t = words[lang]
    const raw = read(file(lang)).trim()
    const source = src + file(lang)
    const question = raw.match(/^## (.+)$/m)[1]
    const body = raw
      .split('\n')
      .slice(3)
      .join('\n')
      .replace('## ' + question + '\n', '')
      .trim()
      .replace(/\]\(([^)\s]+)\)/g, (m, to) => '](' + docUrl(to, root) + ')')
    const title = t.title + ' · FatePal Chart Lab'
    const desc = t.answer
    const nav = names
      .filter((n) => n.k !== lang)
      .map(
        (n) =>
          `<a lang="${n.k}" href="${root + route(n.k)}">${esc(n.name)} <span>${esc(n.city)}</span></a>`,
      )
      .join('')
    const work = data.rows.map((r) => render(r, t)).join('')
    const buttons = data.rows
      .map(
        (row, i) =>
          `<label><input type="radio" name="option" value="${i + 1}"${!i ? ' checked' : ''}>${esc(row.label)}</label>`,
      )
      .join('')
    const canonicalData = {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      '@id': url + '#article',
      url,
      headline: question,
      description: desc,
      inLanguage: lang,
      author: { '@type': 'Organization', name: 'FatePal', url: website },
      isBasedOn: source,
      mainEntityOfPage: url,
      about: {
        '@type': 'SoftwareSourceCode',
        name: 'FatePal Chart Lab',
        codeRepository: project,
        version: appVersion,
        programmingLanguage: 'JavaScript',
      },
      hasPart: {
        '@type': 'DigitalDocument',
        encodingFormat: 'application/json',
        url: url + 'example.json',
      },
    }
    const article = markdown(body)
    const meta = {
      url,
      version: appVersion,
      source,
      license: credit,
      attribution: project + '/blob/main/NOTICE.md',
      ...data,
    }
    const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}"><link rel="alternate" type="text/markdown" href="${url}index.md">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="article"><meta property="og:url" content="${url}">
<script type="application/ld+json">${json(canonicalData)}</script><style>${style}</style></head>
<body><header><a href="${root}" class="brand">${logo} FatePal</a><nav class="tools"><a href="${root}#lang=en">${esc(t.lab)}</a><a href="${source}">GitHub</a><a href="${url}index.md">Markdown</a></nav></header>
<main><div class="intro"><div class="eyebrow">${esc(data.name)}　/　${data.date}　/　${esc(data.zone)}</div><h1>${esc(question)}</h1><p>${esc(desc)}</p></div>
<section class="workbench" aria-label="${esc(t.settings)}"><fieldset hidden id="choices"><legend>${esc(t.settings)}</legend><div class="controls">${buttons}</div></fieldset>
<div id="panels" aria-live="polite">${work}</div>
<div class="ledger"><span>FatePal Chart Lab · ${appVersion}</span><a href="${url}example.json" download="FatePal-${lang}-${data.date}.json">${esc(t.download)} ↓ JSON</a></div></section>
<div class="body" data-copy="${esc(t.copy)}" data-done="${esc(t.done)}" data-failed="${esc(t.failed)}"><article>${article}</article><aside><h2>${esc(t.other)}</h2><nav>${nav}</nav></aside></div></main>
<footer><div><a href="${source}">${esc(t.source)}</a>　·　<a href="${src}NOTICE.md">MIT / CC BY 4.0</a></div><a href="${view}" lang="en">FatePal.ai · Developer examples ↗</a></footer>
<script id="records" type="application/json">${json(meta)}</script><script type="module">${app}</script></body></html>`
    const md =
      [
        '# ' + question,
        'FatePal Chart Lab ' + appVersion + ' · ' + data.name + ' · ' + data.zone,
        desc,
        '[' + t.download + ' · JSON](' + url + 'example.json) · [' + t.source + '](' + source + ')',
        body,
        '[FatePal.ai · Developer examples](' + view + ')',
        '## ' + t.other,
        names
          .filter((n) => n.k !== lang)
          .map((n) => '- [' + n.name + ' · ' + n.city + '](' + root + route(n.k) + 'index.md)')
          .join('\n'),
      ].join('\n\n') + '\n'
    write('index.html', html)
    write('index.md', md)
    write('example.json', JSON.stringify(meta, null, 2) + '\n')
    urls.push(url)
  }
  return urls
}
