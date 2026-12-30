// SPDX-License-Identifier: MIT
// Build the complete synthetic comparison into each page. The browser needs no fetch.
import assert from 'node:assert/strict'
import { build } from 'esbuild'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { createHash } from 'node:crypto'
import { project } from '../src/index.mjs'
import { notes } from './offline-notices.mjs'
import { timeReport, reportAt, version } from '../experiments/time-report/index.mjs'
import { markdown } from '../experiments/time-report/files.mjs'
import { languages, folders, labels, esc, example, words, icon } from '../web/time-report/model.mjs'
import { guide } from '../web/time-report/study.mjs'
import { samples, editor } from '../web/time-report/form.mjs'
import { render } from '../web/time-report/compose.mjs'

const read = (p) => readFileSync(p, 'utf-8').replace(/\r\n?/g, '\n')
const origin = 'https://prcrecluse.github.io/fatepal/'
const source = project + '/blob/main/experiments/time-report/'
const encode = (v) => JSON.stringify(v).replaceAll('<', '\\u003c')
const pin = (v) => "'sha256-" + createHash('sha256').update(v).digest('base64') + "'"
const a = (href, name) => '<a href="' + esc(href) + '">' + esc(name) + '</a>'
const link = (url, name) => '[' + name + '](' + url + ')'
const bundles = async (entry) => {
  const built = await build({
    entryPoints: ['web/time-report/' + entry + '.mjs'], format: 'iife', bundle: true,
    platform: 'browser', write: false, minify: true, target: 'es2022', charset: 'utf8',
    legalComments: 'inline', metafile: true, define: { 'process.versions.tz': 'null' },
  })
  const [out] = Object.values(built.metafile.outputs)
  assert.equal(built.outputFiles.length, 1)
  assert.deepEqual(out.imports, [])
  return built.outputFiles[0].text.replace(/\r\n?/g, '\n').replace(/<\/script/gi, '<\\/script')
}

function resources(w, site, i) {
  const { t } = w
  const start = site + folders[i]
  const hub = 'https://fatepal.ai/' + ['en/', '', 'zh-tw/'][i]
  return [
    [start + 'personal-report/', t('I know the exact time', '已知时分，做完整报告', '已知時分，產生完整報告')],
    [start + 'birth-time/', t('Check 39 chapters and 147 rules', '核对 39 章和 147 条规则', '核對 39 章與 147 條規則')],
    [start + 'pillar-index/', t('Look up the Four Pillars', '用四柱反查时间', '用四柱反查時間')],
    [hub + 'tools/birth-hour', t('Birth hour tool on FatePal', 'FatePal 官网时辰工具', 'FatePal 官網時辰工具')],
    [hub + 'developers/examples#check-FPW-017-1', t('Recheck the midnight example', '官网午夜复算案例', '官網午夜重算範例')],
    [source + ['README.md', 'README.zh-CN.md', 'README.zh-TW.md'][i], t('Method, CLI and local MCP', '方法、命令行和本地 MCP', '方法、命令列與本機 MCP')],
    [source + 'decisions.csv', t('225 comparisons · CSV', '225 项核对 · CSV', '225 項比對 · CSV')],
    [source + 'hub.py', t('Check Hugging Face tables', '复核 Hugging Face 数据表', '複核 Hugging Face 資料表')],
    [source + 'pair.json', t('4,320 checks · JSON', '4,320 组对照 · JSON', '4,320 組比對 · JSON')],
    [source + 'replay.mjs', t('Replay every minute', '逐分复算脚本', '逐分重算程式')],
  ]
}

function structured(canonical, w, other, site) {
  const author = { '@type': 'Organization', name: 'FatePal', url: 'https://fatepal.ai/' }
  const app = {
    '@type': 'WebApplication', '@id': canonical + '#application',
    name: 'FatePal · ' + w.titleTag, alternateName: 'FatePal Birth Time Report',
    url: canonical, description: w.description, inLanguage: w.lang, applicationCategory: 'EducationalApplication',
    operatingSystem: 'Any', browserRequirements: 'JavaScript, Intl and Web Workers',
    softwareVersion: version, isAccessibleForFree: true, author,
    license: project + '/blob/main/LICENSE',
    featureList: [w.pillars, w.prompts, w.chart, w.pair],
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    citation: [source + 'README.md', source + 'pair.json', source + 'replay.mjs'],
    subjectOf: { '@type': 'SoftwareSourceCode', url: source + 'index.mjs',
      codeRepository: project, programmingLanguage: 'JavaScript', author },
  }
  return encode({ '@context': 'https://schema.org', '@graph': [app, {
    '@type': 'WebPage', '@id': canonical, url: canonical, name: w.titleTag,
    inLanguage: w.lang, description: w.description, author,
    mainEntity: { '@id': app['@id'] }, isPartOf: { '@type': 'WebSite', name: 'FatePal Chart Lab', url: site },
    relatedLink: other,
  }] })
}

export async function buildTimeReport(out, site = origin) {
  const css = read('web/time-report/style.css')
  const client = await bundles('client'), engine = await bundles('worker')
  const notice = [notes, ...['vendor/fatepal/LICENSE', 'node_modules/@openfate/bazi-engine/LICENSE',
    'vendor/openfate/astrology-engine/LICENSE', 'vendor/openfate/ziwei-engine/LICENSE']
    .map((f) => f + '\n' + read(f))].join('\n\n')
  const urls = folders.map((prefix) => site + prefix + 'birth-time-report/')
  const outcomes = read('experiments/time-report/decisions.csv').trim().split('\n').slice(1)
  assert.deepEqual(['stable', 'sources', 'conditional'].map((k) =>
    outcomes.filter((row) => row.split(',')[9] === k).length), [84,26,115])
  const pair = JSON.parse(read('experiments/time-report/pair.json'))
  assert.equal(pair.records.reduce((n, r) => n + r.exact.agreement, 0), 4320)
  assert.deepEqual(pair.records[0].intervals.month, [['00:00–15:02','丁卯'],['15:03–23:59','戊辰']])
  assert.deepEqual(pair.records[0].intervals.day, [['00:00–22:59','戊戌'],['23:00–23:59','己亥']])
  for (const [i, lang] of languages.entries()) {
    const w = words(lang), { t } = w
    const r = timeReport(example('qingming', lang))
    const small = timeReport(example('three', lang))
    const fold = timeReport(example('fold', lang))
    for (const [id, status] of [['FPW-003', 'stable'], ['FPW-004', 'conditional']]) {
      const r = timeReport(example(id, lang))
      assert.equal(r.slots.length, 42)
      assert.ok(r.prompts.every((v) => v.status === status))
      assert.equal(r.exercise.status, 'stable')
      assert.equal(r.exercise.name, 'Mercury')
      assert.equal(r.exercise.variants[0].evidence[1].value, 'Scorpio')
    }
    assert.equal(r.focus.right, 6)
    assert.equal(r.warnings.terms, 3)
    assert.deepEqual(small.prompts.map((p) => p.status), ['stable', 'stable', 'stable', 'stable', 'sources'])
    assert.deepEqual(small.slots.map((x) => x.mcLongitude), [60.9813, 61.2214, 61.4613])
    assert.deepEqual(fold.slots.map((v) => v.pillars.slice(-2)), ['戊子', '己丑'])
    // Build the static page from a fixed UTC offset, independent of the host tz database.
    const result = render(w, r, w.preset[0], reportAt(r, r.focus.left)).replace(/^ +$/gm, '')
    const canonical = urls[i], title = w.titleTag + ' · FatePal'
    const links = resources(w, site, i)
    const study = guide(w), data = encode(r)
    const schema = structured(canonical, w, urls.filter((v) => v !== canonical), site)
    const policy = "default-src 'none'; connect-src 'none'; img-src data:; worker-src blob:; form-action 'none'; base-uri 'none'; object-src 'none'; style-src " +
      pin(css) + '; script-src ' + [client, engine, data, schema].map(pin).join(' ')
    const credit = t('FatePal uses OpenFate engines. The comparison code is MIT. Adapted readings and observations are CC BY 4.0.',
      'FatePal 使用 OpenFate 引擎。对照代码按 MIT 许可发布，改编的解读和观测数据采用 CC BY 4.0。',
      'FatePal 使用 OpenFate 引擎。比對程式採 MIT 授權，改編的解讀和觀測資料採 CC BY 4.0。')
    const trials = ['FPW-003','FPW-004']
    const compareTimes = '<nav class="actions">' + trials.map((id, ix) =>
      '<a data-example="' + id + '" href="#' + id + '">' + w.preset[6 + ix] + '</a>').join('') + '</nav>'
    const references = [[source + 'NOTICE.md', t('Sources', '来源说明', '來源說明')],
      ['https://creativecommons.org/licenses/by/4.0/', 'CC BY 4.0'],
      [project, 'GitHub'], [canonical + 'index.md', 'Markdown']]
    const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${policy}">
<meta name="referrer" content="no-referrer">
<title>${esc(title)}</title>
<meta name="description" content="${esc(w.description)}">
<meta name="robots" content="index,follow">
<link rel="canonical" href="${canonical}">
${urls.map((u, j) => '<link rel="alternate" hreflang="' + languages[j] + '" href="' + u + '">').join('\n')}
<link rel="alternate" hreflang="x-default" href="${urls[0]}">
<link rel="alternate" type="text/markdown" href="${canonical}index.md">
<meta property="og:site_name" content="FatePal">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(w.description)}">
<meta property="og:url" content="${canonical}">
<meta name="theme-color" content="#102e3d">
<style>${css}</style>
<script type="application/ld+json">${schema}</script>
</head>
<body>
<a class="skip" href="#results">${t('Skip to report', '跳到报告', '跳至報告')}</a>
<header><a class="brand" href="${site}">${icon('brand')}FatePal</a>
<nav class="editions" aria-label="${t('Language', '语言', '語言')}">${urls.map((u, j) =>
    '<a href="' + u + '" lang="' + languages[j] + '" hreflang="' + languages[j] + '"' +
    (i === j ? ' aria-current="page"' : '') + '>' + labels[j] + '</a>').join('')}</nav>
<a class="repo" href="${project}">GitHub ↗</a></header>
<main>
<section class="hero">
<span class="local">${icon('lock')} ${w.local}</span>
<h1>${w.headline.replace('，', '，<span class="break"></span>')}</h1><p>${w.intro}</p>
</section>
${samples(w)}
<noscript><p>${t('Read the synthetic example below. Enable JavaScript to compare your own date on this device.',
 '可直接阅读下方模拟案例。启用 JavaScript 后就能在本机填入日期试算。', '可直接閱讀下方模擬範例。啟用 JavaScript 後就能在裝置上填入日期試算。')}</p></noscript>
<div class="sr" id="spoken" aria-live="polite"></div>
<div id="app">
${editor(w)}
<div id="results" tabindex="-1">${result}</div>
</div>
<section class="method" id="method">
<div class="next"><h2>${w.guides}</h2><nav>${links.map((v) => a(...v)).join('')}</nav></div>
<div>${study.map(([question, ...answers], ix) => '<article><h3>' + esc(question) + '</h3>' +
    answers.map((v) => '<p>' + esc(v) + '</p>').join('') + (ix === 3 ? compareTimes : '') + '</article>').join('\n')}</div></section>
</main>
<footer><p>FatePal · ${version} · ${credit}</p>
<nav>${references.map((v) => a(...v)).join('')}</nav>
<details><summary>${t('Third-party notices', '第三方声明', '第三方聲明')} ${icon('down')}</summary><pre tabindex="0">${esc(notice)}</pre></details>
</footer>
<script type="application/json" id="preset">${data}</script>
<script type="text/plain" id="engine">${engine}</script>
<script>${client}</script>
</body>
</html>
`
    const md = ['# ' + title, '', w.intro, '', link(canonical, w.headline), '',
      urls.map((u, j) => link(u + 'index.md', labels[j])).join(' · '), '',
      ...study.flatMap(([q, ...answers]) => ['## ' + q, '', ...answers.map((v) => v + '\n')]),
      trials.map((v,k) => link(canonical + '#' + v, w.preset[6 + k])).join(' · '), '',
      '## ' + w.example + ' · ' + w.preset[0], '',
      markdown(r).split('\n').slice(2).map((v) => v.startsWith('##') ? '#' + v : v).join('\n'),
      '## ' + w.guides, '', ...links.map((v) => '- ' + link(...v)), '', credit, '',
      ...references.slice(0, -1).map((v) => '- ' + link(...v)), ''].join('\n')
    const dir = join(out, folders[i], 'birth-time-report')
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, 'index.html'), html)
    writeFileSync(join(dir, 'index.md'), md)
  }
  return urls
}
