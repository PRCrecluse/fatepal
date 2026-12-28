import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'
import { buildSync } from 'esbuild'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import {
  stems,
  branches,
  cycle,
  tenGod,
  branchReading,
  inspect,
  cycleInfo,
  fourPillars,
} from '../experiments/pillars/rules.mjs'
import { languages, paths, words } from '../web/reference/pillar-copy.mjs'
import {
  draw,
  chartHTML,
  sound as naName,
  stage,
  glyph,
  god,
  esc,
  phaseIndex,
} from '../web/reference/pillar-view.mjs'

const read = (p) => readFileSync(p, 'utf8')
const download = [
  ['lookups.jsonl', 'JSONL · 600', 'application/x-ndjson'],
  ['ten-gods.csv', 'CSV · 100', 'text/csv'],
  ['hours.csv', 'CSV · 168', 'text/csv'],
  ['summary.json', 'JSON', 'application/json'],
  ['SHA256SUMS', 'SHA-256', 'text/plain'],
]
const folder = 'experiments/pillars/'
const repo = 'https://github.com/PRCrecluse/fatepal'
const method = repo + '/blob/main/' + folder + 'README.md'
const license = 'https://creativecommons.org/licenses/by/4.0/'
const tags = ['en', 'zh-Hans', 'zh-Hant']
const src = 'https://fatepal.ai'
const noteLink = (u, label) => '[' + label + '](' + u + ')'
const a = (u, label, attrs = '') => '<a href="' + esc(u) + '"' + attrs + '>' + esc(label) + '</a>'
const look = (url, id, text) => a(url + '#' + id, text, ' data-lookup="' + id + '"')
const tableLine = (arr) => '| ' + arr.join(' | ') + ' |'
const mdTable = (rows) =>
  [tableLine(rows[0]), tableLine(rows[0].map(() => '---')), ...rows.slice(1).map(tableLine)].join('\n')
const header = (c) => '<th scope="col">' + esc(c) + '</th>'
const mount = (heading, rows, map) =>
  `<div class="scroll" role="region" aria-label="${esc(heading)}" tabindex="0"><table><thead><tr>${rows[0].map(header).join('')}</tr></thead><tbody>${rows
    .slice(1)
    .map(
      (row, i) =>
        '<tr><th scope="row">' +
        esc(row[0]) +
        '</th>' +
        row
          .slice(1)
          .map((c, j) => map(c, i, j))
          .join('') +
        '</tr>',
    )
    .join('')}</tbody></table></div>`
const kv = (title, url) => '<link rel="alternate" hreflang="' + title + '" href="' + url + '">'
const plain = (text) => JSON.stringify(text).replaceAll('<', '\\u003c')
const badge = `<svg aria-hidden="true" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18.5" fill="none" stroke="#996b33" stroke-width="1.4"/><path d="M20 1Q20 20 39 20Q20 20 20 39Q20 20 1 20Q20 20 20 1" fill="#1b5246"/><circle cx="30" cy="10" r="3.2" fill="#ab773b"/></svg>`
const label = ['English', '简体', '繁體']
export function buildPillars(out, root) {
  const urls = paths.map((pre) => root + pre + 'pillars/')
  const examples = Object.fromEntries(
    read(folder + 'lookups.jsonl')
      .trim()
      .split('\n')
      .map((line) => {
        const r = JSON.parse(line)
        return [r.id, r.yearExample]
      }),
  )
  assert.equal(Object.keys(examples).length, 600)
  const summary = JSON.parse(read(folder + 'summary.json'))
  assert.equal(summary.groups.rollover.fixedHourNewRole, 24)
  assert.equal(summary.groups.solar.newRole, 14)
  const files = read(folder + 'SHA256SUMS')
    .trim()
    .split('\n')
  assert.equal(files.length, 4)
  for (const line of files) {
    const [hash, file] = line.split('  ')
    assert.equal(
      createHash('sha256')
        .update(read(folder + file))
        .digest('hex'),
      hash,
      file,
    )
  }
  const row = JSON.parse(read('data/pairs.jsonl').split('\n')[0])
  const input = row.left.pillars
  assert.equal(row.id, 'FPX-001')
  const before = fourPillars(input),
    after = fourPillars(row.right.pillars)
  const init = inspect('甲', '己巳')
  const js = buildSync({
    entryPoints: ['web/reference/pillar-client.mjs'],
    bundle: true,
    write: false,
    minify: true,
    charset: 'utf8',
    format: 'iife',
    target: 'es2020',
    legalComments: 'none',
  }).outputFiles[0].text
  assert.ok(!js.toLowerCase().includes('</script'))
  const css = read('web/reference/pillars.css')
  const data = urls[0]
  mkdirSync(out + 'pillars/', { recursive: true })
  for (const [file] of download) copyFileSync(folder + file, out + 'pillars/' + file)
  for (const [i, url] of urls.entries()) {
    const t = words(i)
    const main = paths[i] + 'pillars/'
    const dir = out + main
    mkdirSync(dir, { recursive: true })
    const labs = root + '#case=FPX-001&lang=' + languages[i]
    const signup = src + ['/en', '', '/zh-tw'][i] + '/learn/'
    const sources = [
      [signup + 'bazi-basics/heavenly-stems/jia', t.jia],
      [signup + 'bazi-basics/hidden-stems', t.hiddenGuide],
      [signup + 'calendar/zi-hour-rollover', t.calendar],
      ['https://www.hko.gov.hk/' + ['en', 'sc', 'tc'][i] + '/gts/time/stemsandbranches.htm', t.hko],
      [method, t.cite],
      ['https://github.com/openfate-ai/bazi-engine', 'OpenFate BaZi 2.2.0'],
      ['https://github.com/6tail/lunar-javascript', 'lunar-javascript 1.7.7'],
    ]
    const h1 = t.title,
      title = h1 + ' · FatePal'
    const short = i === 0 ? 'FatePal · Ten Gods' : i === 1 ? 'FatePal · 十神与藏干' : 'FatePal · 十神與藏干'
    const ld = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': url + '#page',
          url,
          name: title,
          description: t.description,
          inLanguage: tags[i],
          mainEntity: { '@id': url + '#tool' },
          about: { '@id': url + '#dataset' },
        },
        {
          '@type': 'Dataset',
          '@id': url + '#dataset',
          name: short,
          url,
          description: t.description,
          license,
          version: summary.version,
          inLanguage: ['zh-Hans', 'en'],
          isBasedOn: [repo + '/tree/v1.0.0/data', method],
          creator: { '@type': 'Organization', name: 'FatePal', url: src + '/' },
          measurementTechnique: t.proof,
          citation: method,
          distribution: download
            .slice(0, -1)
            .map(([file, , format]) => ({
              '@type': 'DataDownload',
              name: file,
              contentUrl: data + file,
              encodingFormat: format,
            })),
        },
        {
          '@type': 'WebApplication',
          '@id': url + '#tool',
          url,
          name: title,
          inLanguage: tags[i],
          applicationCategory: 'EducationalApplication',
          operatingSystem: 'Any',
          description: t.lead,
          author: { '@type': 'Organization', name: 'FatePal', url: src + '/' },
          isAccessibleForFree: true,
        },
      ],
    }
    const alt = urls.map((u, j) => kv(languages[j], u)).join('\n') + '\n' + kv('x-default', urls[0])
    const switcher = urls
      .map((u, j) =>
        a(
          u,
          label[j],
          ' data-alt="' +
            u +
            '" lang="' +
            languages[j] +
            '" hreflang="' +
            languages[j] +
            '"' +
            (i === j ? ' aria-current="page"' : ''),
        ),
      )
      .join(' ')
    const gods = [
      [t.day + ' ↓', ...[...stems].map((v) => glyph(t, v))],
      ...[...stems].map((day) => [glyph(t, day), ...[...stems].map((s) => god(t, tenGod(day, s).label))]),
    ]
    const growth = [
      [t.day + ' ↓', ...[...branches].map((v) => glyph(t, v))],
      ...[...stems].map((day) => [
        glyph(t, day),
        ...[...branches].map((b) => stage(t, branchReading(day, b).stage)),
      ]),
    ]
    const sound = [
      [t.number, t.compare, t.compare, t.na, t.xun, t.void],
      ...Array.from({ length: 30 }, (_, k) => {
        const n = 2 * k,
          r = cycleInfo(cycle[n])
        return [n + 1 + '–' + (n + 2), cycle[n], cycle[n + 1], naName(t, r), r.xun, r.voidBranches]
      }),
    ]
    const time = [
      [t.rule, t.day, t.slots[3], t.role + ' · ' + t.ten, t.hidden + ' · ' + t.ten],
      [t.A, t.B].map((name, k) => {
        const { day, pillar, visible, hidden } = (k ? after : before)[3]
        return [
          name,
          glyph(t, day),
          pillar,
          god(t, visible),
          hidden[0].stem + ' · ' + god(t, hidden[0].label),
        ]
      }),
    ].flatMap((v, k) => (k === 0 ? [v] : v))
    const extra =
      i === 0 ? 'In Chart Lab reading chapters, “Peer” and the table label “Friend” both translate 比肩.' : ''
    const tables = [
      [t.lookup, t.axis + (extra ? ' ' + extra : ''), gods],
      [t.growth, t.growthText, growth],
      [t.nayin, t.sound, sound],
    ]
    const maps = [
      (c, r, j) => '<td data-role="' + stems[r] + stems[j] + '">' + esc(c) + '</td>',
      (c, r, j) => '<td data-stage="' + stems[r] + branches[j] + '">' + esc(c) + '</td>',
      (c, r, j) => '<td' + (j < 2 ? ' data-pair="' + c + '"' : '') + '>' + esc(c) + '</td>',
    ]
    const html = `<!doctype html>
<html lang="${t.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${url}"><link rel="alternate" type="text/markdown" href="${url}index.md">
${alt}
<meta property="og:url" content="${url}"><meta property="og:type" content="website"><meta property="og:site_name" content="FatePal">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(t.description)}">
<script type="application/ld+json">${plain(ld)}</script>
<style>${css}</style>
</head>
<body>
<header><a class="brand" href="${root}">${badge}FatePal</a><nav class="lablinks">${a(labs, t.lab)}${a(repo, 'GitHub ↗')}</nav><nav class="languages" aria-label="Language">${switcher}</nav></header>
<main>
<section class="intro"><div><div class="eyebrow">${esc(short)}　/　01 – 60</div>
<h1>${esc(h1)}</h1><p class="lead">${esc(t.description)}</p></div>
<nav class="jump"><a href="#four">${esc(t.form)} ↓</a><a href="#tables">${esc(t.data)} ↓</a></nav></section>
<section id="calculator" class="paper" tabindex="-1" aria-label="${esc(t.title)}">
<div class="strip"><p>${esc(t.lead)}</p><a id="share" href="${url}#${init.id}" title="${esc(t.share)}"><span id="record">${init.id}</span> ↗</a></div>
<div class="controls on">
<div><div class="label" id="day-title">${t.day}</div><div id="masters" role="group" aria-labelledby="day-title">${[...stems].map((c) => `<button type="button" data-master="${c}" aria-label="${glyph(t, c)}" aria-pressed="${c === init.day}"><span lang="zh">${c}</span>${i === 0 ? '<small>' + glyph(t, c).split(' ')[0] + '</small>' : ''}</button>`).join('')}</div></div>
<div><label for="column" class="label">${t.compare}</label><div class="wheel-controls"><button type="button" data-turn="-1" aria-label="${t.back}">‹</button>
<select id="column">${cycle.map((p, k) => '<option value="' + p + '"' + (p === init.pillar ? ' selected' : '') + '>' + String(k + 1).padStart(2, '0') + '　' + glyph(t, p) + '</option>').join('')}</select>
<button type="button" data-turn="1" aria-label="${t.next}">›</button></div></div></div>
<div id="reading" aria-live="polite">${draw(t, init, examples[init.id])}</div></section>
<p class="footnote">${esc(t.notice)}</p>
<section id="four" class="paper block" tabindex="-1"><div class="label">02　/　${t.chart}</div><h2>${t.heading}</h2>
<p class="on">${esc(t.ask)}</p>
<form id="entry" class="on" autocomplete="off">
<fieldset id="fields" disabled>
<div class="entry-line"><input id="pillars" aria-label="${t.chart}" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="128" value="${input}" aria-describedby="privacy error">
<button type="submit" class="primary">${t.apply}</button><button type="button" id="reset" class="quiet">${t.reset}</button></div>
</fieldset></form><div id="error" role="status"></div>
<p class="detail" id="privacy">${esc(t.privacy)}</p>
<div id="chart-results" aria-live="polite">${chartHTML(t, before)}</div>
<p>${esc(t.self)}</p>
<div class="save on"><button id="download" type="button" class="quiet">${t.save} ↓</button><code id="hour-summary"></code></div></section>
<section id="hour" class="paper block"><div class="label">03　/　FPX-001</div><h2>${t.clock}</h2><p>${t.answer}</p>
${mount(t.clock, time, (c, r, j) => '<td>' + (j === 1 ? look(url, (r === 0 ? before : after)[3].id, c + ' ↗') : esc(c)) + '</td>')}
<p>${esc(t.outcome)}</p><p>${a(labs, t.go + ' ↗')}　${a(data + 'hours.csv', 'CSV · 168 ↓')}</p></section>
<section id="tables" class="paper block"><div class="label">04　/　${t.data}</div>
<h2>${t.meaning}</h2><p>${t.explain}</p>
${tables.map(([title, why, arr], k) => '<details' + (k === 0 ? ' open' : '') + '><summary>' + esc(title) + '</summary><p>' + esc(why) + '</p><small class="swipe">' + t.swipe + '</small>' + mount(title, arr, maps[k]) + '</details>').join('')}
<h3>${t.sequence}</h3><p>${esc(t.variation)}</p>
<p>${look(url, init.id, t.trySi + ' ↑')}</p></section>
<section class="block paper" id="files"><div class="label">05　/　DATA</div><h2>${t.reproducible}</h2>
<p>${esc(t.proof)}</p>
<div class="links">${download.map(([f, title]) => a(data + f, title + ' ↓', ' download')).join(' ')}${a(url + 'index.md', 'Markdown')}</div>
<pre tabindex="0"><code>npm ci --ignore-scripts
node experiments/pillars/run.mjs
node experiments/pillars/run.mjs 甲 己巳</code></pre>
<h3>${t.source}</h3><ul class="sources">${sources.map(([u, l]) => '<li>' + a(u, l) + '</li>').join('')}</ul></section>
</main>
<footer><div><b>FatePal</b> · ${esc(t.licence)}</div><div>${a(repo + '/blob/main/NOTICE.md', 'Credits')} · ${a(license, 'CC BY 4.0')} · ${a(repo + '/blob/main/LICENSE', 'MIT')}</div></footer>
<script type="application/json" id="source-data">${plain({ t, examples, root: url, input })}</script>
<script>${js}</script></body></html>`
    writeFileSync(dir + 'index.html', html)
    const example = examples[init.id]
    const md =
      [
        '# ' + title,
        t.description,
        noteLink(url, t.title),
        '## ' + t.clock,
        t.answer,
        mdTable(time),
        t.outcome,
        noteLink(labs, t.go),
        '## ' + t.trySi + ' · ' + init.id,
        t.day + ' · ' + glyph(t, init.day) + '  /  ' + t.compare + ' · ' + glyph(t, init.pillar),
        t.role +
          ' · ' +
          god(t, init.visible) +
          '  /  ' +
          t.stage +
          ' · ' +
          stage(t, init.stage) +
          '  /  ' +
          t.na +
          ' · ' +
          naName(t, init),
        t.hidden + ' · ' + init.hidden.map((x) => x.stem + ' ' + god(t, x.label)).join(' / '),
        example.date + '  /  ' + example.pillars + '  /  ' + noteLink(url + '#' + init.id, init.id),
        t.noon,
        t.self,
        t.notice,
        '## ' + t.sequence,
        t.variation,
        '## ' + t.meaning,
        t.explain,
        ...tables.flatMap(([name, p, rows]) => ['### ' + name, p, mdTable(rows)]),
        '## ' + t.reproducible,
        t.proof,
        ...download.map(([f, title]) => '- ' + noteLink(data + f, title + ' · ' + f)),
        '```sh\nnpm ci --ignore-scripts\nnode experiments/pillars/run.mjs\nnode experiments/pillars/run.mjs 甲 己巳\n```',
        '## ' + t.source,
        ...sources.map(([u, label]) => '- ' + noteLink(u, label)),
        t.licence,
        'FatePal contributors · ' +
          noteLink(repo + '/blob/main/NOTICE.md', 'Credits') +
          ' · ' +
          noteLink(license, 'CC BY 4.0') +
          ' · ' +
          noteLink(repo + '/blob/main/LICENSE', 'MIT'),
      ].join('\n\n') + '\n'
    writeFileSync(dir + 'index.md', md)
  }
  return urls
}
