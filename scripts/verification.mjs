import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs'
import { project, verificationVersion as appVersion, version } from '../src/index.mjs'
import { locales } from './reference.mjs'
import { copy } from '../web/reference/verification.mjs'

const read = (p) => readFileSync(p, 'utf8')
const path = 'verification/'
const code = project + '/blob/v' + appVersion + '/' + path
const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const badge = read('web/template.html').match(/<div class="brand">(<svg .*?<\/svg>)FatePal/)[1]
const css = read('web/reference/layout.css') + '\n' + read('web/reference/verify.css')
const js = read('web/reference/verify.js')
const rows = read(path + 'rows.jsonl')
  .trim()
  .split('\n')
  .map(JSON.parse)
const metrics = JSON.parse(read(path + 'results.json'))
const a = (url, text) => `<a href="${esc(url)}">${esc(text)}</a>`
const md = (url, text) => `[${text}](${url})`
const setup =
  'python3 -m pip install -r verification/requirements.txt\npython3 verification/check.py'
const downloads = ['rows.csv', 'rows.jsonl', 'results.json', 'SHA256SUMS']
const year = '2026-12-28'
const credit = 'FatePal contributors · Chart Lab ' + appVersion + ' · Chart Pairs ' + version
const license = 'https://creativecommons.org/licenses/by/4.0/'
const line = (cells) => '| ' + cells.join(' | ') + ' |'
const headers = (texts) => texts.map((h) => `<th scope="col">${esc(h)}</th>`).join('')
const numeric = (v) => (v > 0 ? '+' : '') + v.toFixed(3)
const formatTime = (s) => s.replace('T', ' ').replace('Z', '')
const anchor = (r) => r.id + '-' + r.side

export function buildVerification(out, root) {
  const assets = root + path
  mkdirSync(out + path, { recursive: true })
  let hashes = ''
  for (const file of downloads.slice(0, 3)) {
    copyFileSync(path + file, out + path + file)
    hashes +=
      createHash('sha256')
        .update(readFileSync(path + file))
        .digest('hex') +
      '  ' +
      file +
      '\n'
  }
  writeFileSync(out + path + 'SHA256SUMS', hashes)
  return locales.map(([lang, language, prefix, route], i) => {
    const t = (...args) => args[i]
    const d = copy(t)
    const url = root + prefix + path,
      data = root + prefix + 'data/'
    const guide = 'https://fatepal.ai/' + route + 'learn/calendar/birth-time-zone-conversion'
    const demo = (id) => root + '#' + (id ? 'case=' + id + '&' : '') + 'lang=' + lang
    const dir = out + prefix + path
    mkdirSync(dir, { recursive: true })
    const links = [
      code + 'README.md',
      'https://www.hko.gov.hk/en/gts/time/24solarterms.htm',
      'https://www.hko.gov.hk/en/gts/time/stemsandbranches.htm',
      code + 'check.py',
      guide,
    ]
    const sources = d.labels
      .map((label, k) => [links[k], label])
      .concat([
        ['https://rhodesmill.org/skyfield/planets.html', 'Skyfield · DE421'],
        [project + '/blob/v' + appVersion + '/NOTICE.md', 'OpenFate'],
        [license, 'CC BY 4.0'],
      ])
    const figures = [
      ...Object.values(metrics.absoluteArcseconds),
      ...Object.values(metrics.absoluteSeconds),
    ].map((o, k) => [
      d.measures[k],
      String(o.n),
      ...[o.median, o.p95, o.max].map((v) => v.toFixed(3) + (k < 4 ? '″' : ' ' + d.seconds)),
    ])
    const event = metrics.winter225UTC.slice(11, 19)
    const events = [
      [event, d.event],
      ...rows
        .filter((r) => r.id === 'FPX-049')
        .map((r) => [
          r.utc.slice(11, 19),
          r.side + ' · ' + d.city + ' 01:30 · UTC' + (r.fold ? '−05:00' : '−04:00'),
        ]),
    ]
    const table = rows
      .map((r) => {
        const id = anchor(r)
        const groups = [
          r.differentPillars && 'month',
          r.ziweiMinusBaziSeconds && 'second',
          r.zone && 'fold',
          r.topic === 'solar' && r.side === 'B' && 'solar',
        ]
          .filter(Boolean)
          .join(' ')
        const cells = [
          formatTime(r.utc),
          r.publishedPillars,
          r.instantPillars,
          ...['sun', 'moon', 'ascendant', 'midheaven'].map((k) => numeric(r[k + 'DeltaArcsec'])),
          r.ziweiMinusBaziSeconds === '' ? '—' : String(r.ziweiMinusBaziSeconds),
        ]
        return `<tr id="${id}" data-keys="${esc(id + ' ' + r.zone + ' ' + r.topic + ' ' + r.utc)}" data-groups="${groups}"><th scope="row">${a(data + '#' + r.id, id)}</th>${cells.map((cell, j) => '<td' + ((j === 2 && r.differentPillars) || (j === 7 && r.ziweiMinusBaziSeconds) ? ' class="mark"' : '') + '>' + esc(cell) + '</td>').join('')}</tr>`
      })
      .join('\n')
    const keepTerms = (s) => esc(s).replace(/(戊戌|己亥)(月)?/g, '<span>$&</span>')
    const heading =
      lang === 'en'
        ? d.title
        : d.title
            .split('，')
            .map((s, k) => '<span>' + s + (k ? '' : '，') + '</span>')
            .join('')
    const title = d.title + ' · FatePal'
    const entity = { '@type': 'Organization', name: 'FatePal', url: 'https://fatepal.ai/' }
    const ld = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': url + '#page',
          url,
          name: title,
          inLanguage: lang,
          description: d.description,
          mainEntity: { '@id': url + '#dataset' },
        },
        {
          '@type': 'Dataset',
          '@id': url + '#dataset',
          name: d.name,
          url,
          description: d.description,
          creator: entity,
          datePublished: year,
          version: appVersion,
          license,
          inLanguage: lang,
          isAccessibleForFree: true,
          isBasedOn: data,
          measurementTechnique:
            'Skyfield 1.55, JPL DE421, Python zoneinfo and a sexagenary day anchor.',
          distribution: downloads.slice(0, 3).map((f, k) => ({
            '@type': 'DataDownload',
            contentUrl: assets + f,
            encodingFormat: ['text/csv', 'application/x-ndjson', 'application/json'][k],
          })),
        },
        {
          '@type': 'TechArticle',
          '@id': url + '#method',
          headline: d.title,
          inLanguage: lang,
          author: entity,
          datePublished: year,
          mainEntityOfPage: url,
          citation: links,
          about: { '@id': url + '#dataset' },
        },
      ],
    }
    const text = [
      '# ' + d.title,
      md(url, d.name) + ' · ' + credit + ' · ' + year,
      d.description,
      '## ' + d.headline,
      ...events.map(([utc, label]) => '2021-11-07 ' + utc + ' UTC · ' + label),
      d.figure,
      '## ' + d.months,
      d.convention,
      d.effect,
      d.crossing,
      ['FPX-049', 'FPX-053'].map((id) => md(demo(id), id)).join(' · '),
      '## ' + d.distance,
      [line(d.stats), line(d.stats.map(() => '---')), ...figures.map(line)].join('\n'),
      d.definition,
      d.scope,
      d.boundary,
      '## ' + d.records,
      d.hint,
      downloads.map((f) => md(assets + f, f)).join(' · '),
      ...[metrics.differentPillars, metrics.differentClocks].map(
        (ids, k) => d.groups[k] + ' · ' + ids.map((id) => md(url + '#' + id, id)).join(' · '),
      ),
      '## ' + d.methods,
      d.method,
      d.note,
      '\x60\x60\x60sh\n' + setup + '\n\x60\x60\x60',
      '## ' + d.cite,
      credit + '. ' + d.credit,
      sources.map(([u, label]) => md(u, label)).join(' · '),
      md(data, d.pairs) + ' · ' + md(project, 'GitHub') + '\n',
    ].join('\n\n')
    writeFileSync(dir + 'index.md', text)
    const nav = locales
      .map(
        ([k, label, p]) =>
          `<a href="${root + p + path}" lang="${k}" hreflang="${k}"${lang === k ? ' aria-current="page"' : ''}>${label}</a>`,
      )
      .join(' ')
    const page = `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(d.description)}"><link rel="canonical" href="${url}">
${locales.map(([k, , p]) => '<link rel="alternate" hreflang="' + k + '" href="' + root + p + path + '">').join('\n')}
<link rel="alternate" hreflang="x-default" href="${assets}">
<link rel="alternate" type="text/markdown" href="${url}index.md"><link rel="alternate" type="application/x-ndjson" href="${assets}rows.jsonl">
<meta property="og:title" content="${esc(title)}"><meta property="og:type" content="article"><meta property="og:url" content="${url}">
<meta property="og:description" content="${esc(d.description)}"><meta property="og:site_name" content="FatePal">
<script type="application/ld+json">${JSON.stringify(ld)}</script><style>${css}</style></head>
<body><a class="skip" href="#records">${d.records}</a>
<header><a class="brand" href="${esc(demo())}">${badge}FatePal</a>
<nav>${a(demo(), d.lab + ' ↗')} ${a(data, d.pairs)} ${a(project, 'GitHub ↗')}</nav><nav class="choices" aria-label="${language}">${nav}</nav></header>
<div class="wrap"><main>
<div class="crumb">${a(data, d.pairs)}<span>/</span>${d.nav}</div>
<div class="hero"><div>
<div class="eyebrow">${d.name} · ${appVersion}</div><h1>${heading}</h1><p class="lead">${keepTerms(d.description)}</p>
<div class="files">${a(demo('FPX-049'), d.open + ' ↗')} ${a(assets + 'rows.csv', d.download + ' ↓')}</div>
</div><figure class="timeline"><p class="eyebrow">2021-11-07 · UTC</p><h2>${d.headline}</h2>
${events.map(([s, label]) => '<article><time datetime="2021-11-07T' + s + 'Z">' + s + ' UTC</time><div>' + label + '</div></article>').join('\n')}
<figcaption>${d.figure}</figcaption></figure></div>
<nav class="quick">${a('#months', d.months)} ${a('#results', d.metric)} ${a('#records', d.records)} ${a('#method', d.methods)} ${a(url + 'index.md', 'Markdown')}</nav>
<section id="months" class="analysis"><h2>${d.months}</h2><p>${keepTerms(d.convention)}</p><p>${d.effect}</p><p>${d.crossing}</p>
<p>${a(demo('FPX-049'), 'FPX-049 · ' + d.city + ' ↗')} &nbsp; · &nbsp; ${a(demo('FPX-053'), 'FPX-053 · ' + t('Los Angeles', '洛杉矶', '洛杉磯') + ' ↗')}</p></section>
<hr class="rule"><section id="results" class="analysis"><h2>${d.distance}</h2>
<div class="grid"><table class="metrics" aria-label="${d.metric}"><thead><tr>${headers(d.stats)}</tr></thead><tbody>
${figures.map(([metric, ...vals]) => '<tr><th scope="row">' + metric + '</th>' + vals.map((v) => '<td>' + v + '</td>').join('') + '</tr>').join('\n')}
</tbody></table><div><p>${d.definition}</p><p class="scope">${d.scope}</p><p>${d.boundary}</p></div></div></section>
<hr class="rule"><section id="records"><h2>${d.records}</h2><p>${d.hint}</p>
<form id="filter" class="tools" hidden><label>${d.search}<input type="search" id="filterText" maxlength="80" placeholder="FPX-049" autocomplete="off"></label>
<label>${d.select}<select id="filterGroup"><option value="">${d.all}</option>${['month', 'second', 'fold', 'solar'].map((v, j) => '<option value="' + v + '">' + d.groups[j] + '</option>').join('')}</select></label>
<button type="reset">${d.reset}</button><output id="total" for="filterText filterGroup" aria-live="polite">336 / 336</output></form>
<p id="empty" hidden>${t('No results. Clear a filter.', '没有匹配结果，请清除筛选。', '查無結果，請清除篩選條件。')}</p>
<div class="scroll" id="scroll" role="region" tabindex="0" aria-label="${d.records}"><table class="records"><thead><tr>${headers(d.columns)}</tr></thead><tbody>${table}</tbody></table></div>
<div class="files">${downloads.map((f) => a(assets + f, f)).join(' ')}</div></section>
<section class="info method" id="method"><h2>${d.methods}</h2><p>${d.method}</p><p>${d.note}</p><pre tabindex="0"><code>${setup}</code></pre></section>
<section class="cite"><h2>${d.cite}</h2><p><strong>${credit}.</strong> ${d.credit}</p><div class="cta">${sources.map(([u, label]) => a(u, label)).join(' ')}</div></section>
</main><footer>${a(demo(), 'FatePal · ' + d.lab + ' ↗')}<small>${d.name} · ${year}</small></footer></div>
<script>${js}</script></body></html>\n`
    writeFileSync(dir + 'index.html', page)
    return url
  })
}
