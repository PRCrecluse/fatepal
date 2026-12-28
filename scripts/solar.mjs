// Build the three localized, independently addressable solar-time references.
import { createHash } from 'node:crypto'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { project } from '../src/index.mjs'
import { locales } from '../web/reference/solar-copy.mjs'
import { activateStudy, drawStudy } from '../web/reference/solar-view.mjs'
const folder = 'experiments/solar/'
const section = 'solar-time/'
const read = (p) => readFileSync(p, 'utf8')
const index = JSON.parse(read(folder + 'summary.json'))
const cases = read(folder + 'comparisons.jsonl')
  .trim()
  .split('\n')
  .map(JSON.parse)
const keys = Object.keys(cases[0].civil.left)
const css = read('web/reference/layout.css') + '\n' + read('web/reference/solar.css')
const badge = read('web/template.html').match(/<div class="brand">(<svg .*?<\/svg>)FatePal/)[1]
const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const json = (o) => JSON.stringify(o).replaceAll('<', '\\u003c')
const md = (url, text) => '[' + text + '](' + url + ')'
const a = (url, text) => '<a href="' + esc(url) + '">' + esc(text) + '</a>'
const header = (s) => '<th scope="col">' + esc(s) + '</th>'
const line = (cells) => '| ' + cells.join(' | ') + ' |'
const license = 'https://creativecommons.org/licenses/by/4.0/'
const source = project + '/blob/main/' + folder + 'README.md'
const notice = project + '/blob/main/NOTICE.md'
const study = 'FatePal Solar Time Comparisons'
const contact = [
  'https://fatepal.ai/en/learn/calendar/mean-apparent-solar-time',
  'https://fatepal.ai/learn/calendar/mean-apparent-solar-time',
  'https://fatepal.ai/zh-tw/learn/calendar/mean-apparent-solar-time',
]
const command =
  'npm ci --ignore-scripts\nnode experiments/solar/run.mjs FPX-049\nnode experiments/solar/run.mjs'
const downloads = [
  ['clocks.csv', 'CSV · 576'],
  ['comparisons.jsonl', 'JSONL · 144'],
  ['summary.json', 'JSON · 6 × 18'],
  ['SHA256SUMS', 'SHA-256'],
]
const allNames = [
  'instant',
  'baziClock',
  'day',
  'hour',
  'ziweiClock',
  'ziweiDate',
  'lifeBranch',
  'ascendant',
  'ascendantSign',
]

// The client receives the displayed subset only. Both distribution files retain all fields.
function compact({ id, a, b, topic, zone, variable, civil, solar }) {
  const trim = (side) => Object.fromEntries(allNames.map((k) => [k, side[k]]))
  const pair = (x) => ({ left: trim(x.left), right: trim(x.right) })
  return { id, a, b, topic, zone, variable, civil: pair(civil), solar: pair(solar) }
}
export function buildSolar(out, root) {
  const assets = root + section
  const paths = []
  mkdirSync(out + section, { recursive: true })
  for (const line of read(folder + 'SHA256SUMS')
    .trim()
    .split('\n')) {
    const [digest, file] = line.split('  ')
    if (
      !downloads.some(([name]) => file === name) ||
      createHash('sha256')
        .update(read(folder + file))
        .digest('hex') !== digest
    )
      throw Error('Unexpected solar comparison asset ' + file)
  }
  for (const [file] of downloads) copyFileSync(folder + file, out + section + file)
  for (const [i, t] of locales.entries()) {
    const dst = t.prefix + section
    mkdirSync(out + dst, { recursive: true })
    const url = root + dst
    paths.push(url)
    const urlFor = (l) => root + l.prefix + section
    const lab = root + '#lang=' + t.lang
    const dataURL = root + t.prefix + 'data/'
    const verifyURL = root + t.prefix + 'verification/'
    const { groups } = index
    const data = { t, keys, root, groups, cases: cases.map(compact) }
    const { bars, present } = drawStudy(data)
    const start = data.cases.find((r) => r.id === 'FPX-049')
    const selector = groups
      .map(
        (g, i) =>
          `<optgroup label="${esc(t.topics[i])}">${cases
            .filter((c) => c.topic === g.topic)
            .map(
              (c) =>
                `<option value="${c.id}"${c.id === start.id ? ' selected' : ''}>${c.id} · ${esc(c.zone || t.topics[i])}</option>`,
            )
            .join('')}</optgroup>`,
      )
      .join('')
    const fields = keys
      .map(
        (key, i) =>
          `<option value="${key}"${key === 'hour' ? ' selected' : ''}>${esc(t.fields[i])}</option>`,
      )
      .join('')
    const nav = locales
      .map(
        (x) =>
          `<a href="${urlFor(x)}" lang="${x.lang}" data-locale${x === t ? ' aria-current="page"' : ''}>${x.label}</a>`,
      )
      .join('')
    const alt = [...locales.map((l) => [l.lang, urlFor(l)]), ['x-default', assets]]
      .map(([lang, u]) => `<link rel="alternate" hreflang="${lang}" href="${u}">`)
      .join('\n')
    const title = t.title + ' · FatePal'
    const author = { '@type': 'Organization', name: 'FatePal', url: 'https://fatepal.ai/' }
    const ld = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': url + '#page',
          url,
          inLanguage: t.lang,
          name: title,
          description: t.lead,
          mainEntity: { '@id': assets + '#dataset' },
        },
        {
          '@type': 'Dataset',
          '@id': assets + '#dataset',
          name: study,
          url: assets,
          version: index.study,
          description: t.lead,
          creator: author,
          license,
          isBasedOn: { '@id': root + 'data/#dataset' },
          isAccessibleForFree: true,
          variableMeasured: keys,
          distribution: downloads
            .slice(0, 3)
            .map(([f], i) => ({
              '@type': 'DataDownload',
              encodingFormat: ['text/csv', 'application/x-ndjson', 'application/json'][i],
              contentUrl: assets + f,
            })),
        },
      ],
    }
    const answers = t.answers
      .map(
        ([id, q, answer]) =>
          `<article><a href="#case=${id}" class="num">${id} ↗</a><h3>${esc(q)}</h3><p>${esc(answer)}</p></article>`,
      )
      .join('')
    const altTitles = ['Languages', '语言', '語言']
    const lead = t.lead
    const times = ['left', 'right']
      .map((side, i) => {
        const row = start.solar[side]
        return `<div class="clock"><div class="eyebrow">${'AB'[i]} · UTC−0${4 + i}:00</div><b>${row.baziClock.slice(-8)}</b><span>${row.hour}</span></div>`
      })
      .join('')
    const html = `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(lead)}">
<link rel="canonical" href="${url}">
${alt}
<link rel="alternate" type="text/markdown" href="${url}index.md">
<meta property="og:site_name" content="FatePal">
<meta property="og:type" content="article">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(lead)}">
<script type="application/ld+json">${json(ld)}</script>
<style>${css}</style>
</head>
<body>
<a class="skip" href="#main">${esc(t.title)}</a>
<header><a class="brand" href="${lab}">${badge}FatePal</a>
<nav>${a(lab, t.charts)} ${a(dataURL, t.pairs)} ${a(project, 'GitHub ↗')}</nav><nav class="choices" aria-label="${altTitles[i]}">${nav}</nav></header>
<main id="main" class="wrap">
<section class="hero">
<div><div class="eyebrow">${study}　 /　 v${index.study}</div>
<h1>${esc(t.title)}</h1>
<p class="lead">${esc(lead)}</p>
<div class="files">${a('#case=FPX-049', t.inspect)} ${a(assets + 'clocks.csv', 'CSV · 576')} ${a(url + 'index.md', 'Markdown')}</div>
</div>
<aside class="fold"><div class="eyebrow">FPX-049　/　${esc(t.city)}</div>
<h2>${esc(t.repeated)}</h2>
<div class="ruler"><span>${esc(t.timeline)}</span><b>01:00</b></div>
<div class="clocks">${times}</div><p>${esc(t.annotation)}</p></aside>
</section>
<nav class="quick">${a('#results', t.chartTitle)} ${a('#inspect', t.example)} ${a('#method', t.study)}</nav>
<section id="results"><div class="row"><h2>${esc(t.chartTitle)}</h2>
<label data-js hidden>${esc(t.variable)} <select id="axis">${fields}</select></label></div>
<p>${esc(t.caption)}</p>
<div class="measure"><table><thead><tr><th scope="col" id="measure" aria-live="polite">${esc(t.fields[keys.indexOf('hour')])}</th>${header(t.civil)}${header(t.solar)}</tr></thead><tbody id="bars">${bars('hour')}</tbody></table></div></section>
<section id="inspect">
<div class="row"><h2>${esc(t.example)}</h2><div data-js hidden class="picker">
<button type="button" id="prev" aria-label="${esc(t.before)}">←</button>
<select id="case-picker" aria-label="${esc(t.choose)}">${selector}</select>
<button type="button" id="next" aria-label="${esc(t.after)}">→</button>
</div></div>
<p>${esc(t.help)}</p>
<noscript><p>${esc(t.nojs)} ${a(url + 'index.md', t.notes)}</p></noscript>
<span id="announcement" aria-live="polite"></span>
<div id="detail">${present(start)}</div>
</section>
<section><h2>${esc(t.how)}</h2><div class="notes">${answers}</div></section>
<section id="method">
<h2>${esc(t.study)}</h2>
<p>${esc(t.methods)}</p><p>${esc(t.independent)}</p>
<div class="files">${downloads.map(([u, label]) => a(assets + u, label)).join(' ')} ${a(url + 'index.md', t.notes)}</div>
<pre><code>${command}</code></pre>
<div class="quick">${a(source, t.source)} ${a(verifyURL, t.checks)} ${a(contact[i], t.solar)} ${a(dataURL, t.pairs)}</div>
</section>
<footer><small>FatePal contributors · ${study} ${index.study} · Chart Pairs ${index.chartPairs} · Chart Lab ${index.appVersion}</small>
<small>${a(notice, 'OpenFate · ' + t.attribution)}　${a(license, t.license + ' · CC BY 4.0')}</small></footer>
</main>
<script type="application/json" id="study">${json(data)}</script>
<script>
(${activateStudy.toString()})(JSON.parse(document.getElementById('study').textContent),${drawStudy.toString()})
</script>
</body></html>
`
    writeFileSync(out + dst + 'index.html', html)
    const mdRows = [
      '# ' + t.title,
      study + ' ' + index.study + ' · ' + md(url, 'FatePal') + ' · ' + md(source, t.source),
      t.lead,
      '## ' + t.repeated + ' · ' + t.city,
      t.annotation,
      [
        line(['FPX-049', 'A', 'B']),
        line(['---', '---', '---']),
        ...[
          ['civil', t.civil],
          ['solar', t.solar],
        ].map(([mode, name]) =>
          line([
            name,
            ...['left', 'right'].map(
              (k) => start[mode][k].baziClock.slice(-8) + ' · ' + start[mode][k].hour,
            ),
          ]),
        ),
      ].join('\n'),
      t.term,
      '## ' + t.chartTitle,
      t.caption,
      [
        line([t.fields[4], t.civil, t.solar]),
        line(['---', '---', '---']),
        ...groups.map((g, j) =>
          line([t.topics[j], g.fields.hour.civil + ' / 24', g.fields.hour.solar + ' / 24']),
        ),
      ].join('\n'),
      ...t.answers.flatMap(([id, q, answer]) => [
        '## ' + q,
        answer + ' ' + md(url + '#case=' + id, id),
      ]),
      '## ' + t.study,
      t.methods,
      t.independent,
      '```sh\n' + command + '\n```',
      downloads.map(([file, label]) => md(assets + file, label)).join(' · '),
      [
        md(verifyURL, t.checks),
        md(dataURL, t.pairs),
        md(contact[i], t.solar),
        md(source, t.source),
        md(notice, 'OpenFate · ' + t.attribution),
        md(license, 'CC BY 4.0'),
      ].join(' · '),
      '## ' + t.notes,
      [
        line([
          'ID',
          t.variable,
          t.civil + ' · ' + t.fields[4] + ' A → B',
          t.solar + ' · ' + t.fields[4] + ' A → B',
          t.solar + ' · ' + t.fields[7] + ' A → B',
        ]),
        line(['---', '---', '---', '---', '---']),
        ...cases.map((c) =>
          line([
            md(url + '#case=' + c.id, c.id),
            t.topics[groups.findIndex((g) => g.topic === c.topic)],
            ...[
              ['civil', 'hour'],
              ['solar', 'hour'],
              ['solar', 'lifeBranch'],
            ].map(([mode, k]) => [c[mode].left[k], c[mode].right[k]].join(' → ')),
          ]),
        ),
      ].join('\n'),
    ]
    writeFileSync(out + dst + 'index.md', mdRows.join('\n\n') + '\n')
  }
  return paths
}
