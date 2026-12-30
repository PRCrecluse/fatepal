// Build a self-contained, client-only comparison for each language. No external runtime assets.
import { readFileSync, writeFileSync, copyFileSync, mkdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { buildSync } from 'esbuild'
import { examples } from '../experiments/window/examples.mjs'
import { words } from '../web/window/words.mjs'
import { guide } from '../web/window/guide.mjs'
import { form, table } from '../web/window/view.mjs'
import { esc } from '../web/window/format.mjs'
import { attribution, project } from '../src/index.mjs'

const read = (p) => readFileSync(p, 'utf8')
export const edition = [
  ['en', '', 'English'],
  ['zh-CN', 'zh-cn/', '简体'],
  ['zh-TW', 'zh-tw/', '繁體'],
]
const base = 'experiments/window/'
const code = project + '/blob/main/' + base + 'README.md'
const checks = project + '/blob/main/' + base + 'reference/README.md'
const names = ['summary.json', 'observations.csv', 'changes.jsonl', 'SHA256SUMS']
const parquet = ['observations.parquet', 'windows.parquet']
const types = ['application/json', 'text/csv', 'application/x-ndjson', 'text/plain']
const title = ['JSON', 'CSV', 'JSONL', 'SHA-256']
const link = (u, label, extra = '') => `<a href="${esc(u)}"${extra}>${esc(label)}</a>`
const md = (u, label) => '[' + label + '](' + u + ')'
const line = (arr) => '| ' + arr.join(' | ') + ' |'
const json = (v) => JSON.stringify(v).replaceAll('<', '\\u003c')
const bundle = (entry) =>
  buildSync({
    entryPoints: ['web/window/' + entry + '.mjs'],
    bundle: true,
    platform: 'browser',
    format: 'iife',
    legalComments: 'inline',
    minify: true,
    write: false,
    target: 'es2022',
    charset: 'utf8',
    define: { 'process.versions.tz': 'null' },
  }).outputFiles[0].text.replace(/<\/script/gi, '<\\/script')
const licenses = [
  'LICENSE',
  'vendor/openfate/LICENSE',
  'vendor/openfate/DATASET-LICENSE.md',
  'vendor/openfate/astrology-licenses.txt',
  'vendor/openfate/ziwei-engine/NOTICE.md',
  'vendor/openfate/astrology-engine/NOTICE.md',
  'vendor/openfate/ziwei-engine/vendor/iztro/LICENSE',
  ...[
    'lunar-lite',
    'lunar-typescript',
    'dayjs',
    'i18next',
    'lunar-javascript',
    'opencc-js',
    '@openfate/bazi-engine',
  ].map((s) => 'node_modules/' + s + '/LICENSE'),
  'node_modules/opencc-js/THIRD_PARTY_LICENSES.md',
  'node_modules/opencc-js/LICENSES/Apache-2.0.txt',
]
const sources = [
  ['https://www.iana.org/time-zones', 'IANA · Time Zone Database'],
  ['https://docs.python.org/3/library/zoneinfo.html', 'Python · zoneinfo'],
  ['https://peps.python.org/pep-0495/', 'PEP 495 · Local time disambiguation'],
  [
    'https://data.iana.org/time-zones/tzdb/australasia',
    'IANA · Pacific/Apia & Australia/Lord_Howe',
  ],
  ['https://data.iana.org/time-zones/tzdb/asia', 'IANA · Asia/Kathmandu'],
  ...attribution.sources.map((u, i) => [
    u,
    'OpenFate · ' + ['BaZi', 'Zi Wei Dou Shu', 'Western astrology'][i],
  ]),
  [attribution.license, 'CC BY 4.0'],
  [project + '/blob/main/NOTICE.md', 'FatePal · NOTICE'],
]
export const badge = `<svg aria-hidden="true" class="mark" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="19" fill="#113f37"/><circle cx="20" cy="20" r="13" stroke="#cddbd1"/><path d="M20 3v34M3 20h34M20 9l4 7 7 4-7 4-4 7-4-7-7-4 7-4Z" stroke="#ffedc9" stroke-width="1.2"/><circle cx="20" cy="20" r="3.7" fill="#ffedc9"/></svg>`

export function buildWindow(out, root) {
  const dataset = root + 'birth-time/'
  const urls = edition.map(([, prefix]) => root + prefix + 'birth-time/')
  const summary = JSON.parse(read(base + 'summary.json'))
  assert.deepEqual(
    summary.examples.map((x) => [x.id, x.input]),
    examples.map((x) => [x.id, x.input]),
  )
  assert.deepEqual(summary.total, {
    examples: 17,
    labels: 3320,
    skipped: 1551,
    repeated: 72,
    observations: 1841,
    unsupported: 0,
    segments: 71,
    clockWarnings: 73,
    boundaryWarnings: 5,
    termWarnings: 84,
  })
  assert.equal(
    read(base + 'SHA256SUMS'),
    names
      .slice(0, 3)
      .map(
        (n) =>
          createHash('sha256')
            .update(read(base + n))
            .digest('hex') +
          '  ' +
          n +
          '\n',
      )
      .join(''),
  )
  assert.equal(
    read(base + 'parquet/SHA256SUMS'),
    parquet
      .map(
        (n) =>
          createHash('sha256')
            .update(readFileSync(base + 'parquet/' + n))
            .digest('hex') +
          '  ' +
          n +
          '\n',
      )
      .join(''),
  )
  const css = read('web/window/style.css'),
    logic = bundle('worker'),
    client = bundle('client')
  const notice =
    licenses.map((p) => p + '\n' + read(p)).join('\n\n') +
    '\n\n@openfate/true-solar-time 4.0.2 · MIT, OpenFate Engineering\nhttps://github.com/openfate-ai/true-solar-time'
  const author = { '@type': 'Organization', name: 'FatePal', url: 'https://fatepal.ai/' }
  for (const [i, [lang, prefix]] of edition.entries()) {
    const url = urls[i],
      dir = out + prefix + 'birth-time/'
    const z = words(lang),
      doc = guide(lang)
    assert.equal(z.names.length, examples.length)
    mkdirSync(dir, { recursive: true })
    if (!i) for (const n of names) copyFileSync(base + n, dir + n)
    if (!i) {
      mkdirSync(dir + 'parquet/', { recursive: true })
      for (const n of [...parquet, 'SHA256SUMS'])
        copyFileSync(base + 'parquet/' + n, dir + 'parquet/' + n)
    }
    const links = edition.map(([l, , label], k) => [
      urls[k],
      label,
      ` hreflang="${l}" lang="${l}"${k === i ? ' aria-current="page"' : ''}`,
    ])
    const alt = [...edition.map(([l], k) => [l, urls[k]]), ['x-default', urls[0]]]
      .map(([l, u]) => `<link rel="alternate" hreflang="${l}" href="${u}">`)
      .join('\n')
    const files = names.map((n, j) => [dataset + n, title[j] + ' · ' + n, ' download'])
    const timeReport = [root + prefix + 'birth-time-report/', ['Compare five personal prompts across a whole date or range', '逐分查看五条个人报告提示和依据', '逐分查看五則個人報告提示與依據'][i]]
    const anchors = [
      ...files,
      ...parquet.map((n) => [dataset + 'parquet/' + n, 'Parquet · ' + n, ' download']),
      [dataset + 'parquet/SHA256SUMS', 'Parquet · SHA-256'],
      [
        project + '/blob/main/huggingface/windows/README.md',
        'Hugging Face Datasets · ' + z.sourceCode,
      ],
      [url + 'index.md', 'Markdown'],
      [code, z.sourceCode],
      [checks, 'Skyfield · DE421'],
    ]
    const lessons =
      'https://fatepal.ai/' +
      { en: 'en/', 'zh-CN': '', 'zh-TW': 'zh-tw/' }[lang] +
      'learn/calendar/'
    const dataLinks = [
      [root + prefix + 'mcp/', 'MCP · inspect_birth_minute'],
      [dataset + 'cases/index.json', 'JSON · FPW-001–017 · SHA-256'],
      [lessons + 'zi-hour-rollover', z.dayLesson],
      [lessons + 'mean-apparent-solar-time', z.solarLesson],
      [project + '/blob/main/' + base + 'scan.mjs', z.source + ' · scan.mjs'],
      ...sources,
      [root + prefix + 'solar-time/', z.solar],
      [root + prefix + 'pillars/', z.bazi + ' · ' + z.hour],
      [root, z.lab],
      [project, 'GitHub · FatePal'],
    ]
    const heading = [z.sample, z.choose, z.clock, z.record, z.observations, z.fixedCount]
    const rows = summary.examples.map((item, k) => [
      item.id,
      z.names[k],
      item.input.date + ' · ' + item.input.from + '–' + item.input.to,
      item.wallMinutes,
      item.observations,
      item.stableFields === null ? '—' : item.stableFields + ' / 12',
    ])
    const speed = `<a href="#examples">${z.sampleIndex}<span>↓</span></a><a href="#method">${z.note}<span>↓</span></a><a href="${url}index.html" download="fatepal-birth-time-${lang}.html">${z.offline}<span>↘</span></a>`
    const pageTitle = z.title + ' · FatePal'
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': url + '#page',
          url,
          name: pageTitle,
          inLanguage: lang,
          description: z.description,
          author,
          mainEntity: { '@id': url + '#app' },
          about: { '@id': url + '#dataset' },
        },
        {
          '@type': 'WebApplication',
          '@id': url + '#app',
          url,
          name: pageTitle,
          description: z.description,
          inLanguage: lang,
          applicationCategory: 'EducationalApplication',
          operatingSystem: 'Any',
          browserRequirements: 'JavaScript, Intl and Web Workers',
          author,
          isAccessibleForFree: true,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          license: project + '/blob/main/LICENSE',
          softwareVersion: summary.version,
        },
        {
          '@type': 'Dataset',
          '@id': url + '#dataset',
          name: 'FatePal · ' + z.sampleIndex,
          description: doc.method.at(-1),
          creator: author,
          license: attribution.license,
          url: url + '#examples',
          version: summary.version,
          identifier: 'FatePal FPW-001–017',
          isAccessibleForFree: true,
          isBasedOn: attribution.sources,
          distribution: [...names.slice(0, 3), ...parquet.map((n) => 'parquet/' + n)].map(
            (name, j) => ({
              '@type': 'DataDownload',
              name,
              contentUrl: dataset + name,
              encodingFormat: j < 3 ? types[j] : 'application/vnd.apache.parquet',
            }),
          ),
        },
      ],
    }
    const controls = `<section id="interactive" hidden aria-label="${esc(z.title)}">
  ${form(z, examples)}
  <div id="outcome" hidden><section id="summary" hidden></section><div id="report" hidden></div><section id="downloads" hidden></section></div>
  </section>`
    const html = `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; worker-src blob:; base-uri 'none'; form-action 'none'">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="referrer" content="no-referrer"><meta name="theme-color" content="#123f37">
<title>${esc(pageTitle)}</title><meta name="description" content="${esc(z.description)}">
<link rel="canonical" href="${url}"><link rel="alternate" type="text/markdown" href="${url}index.md">
${alt}
<meta property="og:type" content="website"><meta property="og:url" content="${url}"><meta property="og:title" content="${esc(pageTitle)}"><meta property="og:description" content="${esc(z.description)}"><meta property="og:site_name" content="FatePal">
<script type="application/ld+json">${json(schema)}</script>
<style>${css}</style>
</head><body><div class="wrap">
<header><a class="brand" href="${root}">${badge}FatePal</a>
<nav class="links">${link(root, z.lab)}${link(code, z.source + ' ↗')}</nav>
<nav id="editions" aria-label="Language">${links.map((x) => link(...x)).join('')}</nav></header>
<main><div class="hero"><div><span class="eyebrow">FatePal · ${z.clock}</span>
<h1>${z.title}</h1><p>${z.description}</p></div><nav class="quick">${speed}</nav></div>
<p>${link(...timeReport)}</p>
<noscript><p>${z.nojs}</p></noscript>
${controls}
<section class="essay" id="examples">
<h2>${doc.subtitle}</h2><p>${doc.response}</p><p class="hint">${doc.overview}</p>
<div class="argument">${doc.answer.map(([n, q, a]) => `<article><a data-case href="#FPW-${n}">FPW-${n} ↗</a><h3>${q}</h3><p>${a}</p></article>`).join('')}</div>
<h3>${z.sampleIndex}</h3><p>${doc.rows}</p>
${table(
  heading,
  rows.map(([id, ...a]) => [`<a id="${id}" data-case href="#${id}">${id}</a>`, ...a]),
  'sample',
)}
<h3>${z.dataLink}</h3><ul>${anchors.map((x) => `<li>${link(...x)}</li>`).join('')}</ul>
</section>
<section class="essay" id="method"><h2>${z.note}</h2>
<ol>${doc.method.map((p) => `<li>${p}</li>`).join('')}</ol>
<p>${z.evidenceNote}</p><p>${z.limit}</p>
<h3>${z.notes}</h3><p>${doc.credit}</p><ul>${dataLinks.map((x) => `<li>${link(...x)}</li>`).join('')}</ul>
<details><summary>${z.notes} · MIT / CC BY 4.0</summary><pre>${esc(notice)}</pre></details></section>
</main><footer><span>FatePal · ${z.edition} ${summary.version}</span>${link(project, 'GitHub ↗')}</footer>
</div>
<script type="text/plain" id="logic">${logic}</script><script>${client}</script>
</body></html>\n`
    const linksMD = (list) => list.map(([u, label]) => '- ' + md(u, label)).join('\n')
    const text =
      [
        '# ' + pageTitle,
        z.description,
        md(url, z.start),
        md(...timeReport),
        links.map(([u, label]) => md(u + 'index.md', label)).join(' · '),
        '## ' + doc.subtitle,
        doc.response,
        doc.overview,
        ...doc.answer.flatMap(([n, q, a]) => ['### ' + q, a, md(url + '#FPW-' + n, 'FPW-' + n)]),
        '## ' + z.sampleIndex,
        doc.rows,
        [
          line(heading),
          line(heading.map(() => '---')),
          ...rows.map(([id, ...v]) => line([md(url + '#' + id, id), ...v])),
        ].join('\n'),
        '## ' + z.note,
        ...doc.method,
        z.evidenceNote,
        z.limit,
        '## ' + z.dataLink,
        linksMD(anchors.filter((x) => !x[0].endsWith('index.md'))),
        '## ' + z.notes,
        doc.credit,
        linksMD(dataLinks),
        'FatePal · ' + z.edition + ' ' + summary.version,
      ].join('\n\n') + '\n'
    writeFileSync(dir + 'index.html', html)
    writeFileSync(dir + 'index.md', text)
  }
  return urls
}
