// Static worked example, Markdown and an entirely local calculator in the same distribution.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import { notes } from './offline-notices.mjs'
import { appVersion, project } from '../src/index.mjs'
import { words, names, languages, paths } from '../web/palace-lab/copy.mjs'
import { sample, close, inspect, defaultPalace, firstCase, labels, groups, quartet, roles } from '../web/palace-lab/model.mjs'
import { controls, recipe, render, lead, esc, facts, explain, pairRows } from '../web/palace-lab/view.mjs'

const dir = fileURLToPath(new URL('../', import.meta.url))
const read = (file) => readFileSync(resolve(dir, file), 'utf8').replace(/\r\n?/g, '\n')
const hash = (s) => "'sha256-" + createHash('sha256').update(s).digest('base64') + "'"
const link = project + '/blob/main/'
const source = link + 'src/ziwei-palace.mjs'
const cc = 'https://creativecommons.org/licenses/by/4.0/'
const command = [
  'node examples/ziwei-palace.mjs Career FPX-018 a',
  'node examples/ziwei-palace.mjs --full Career FPX-018 b',
].join('\n')
const mark = `<svg aria-hidden="true" viewBox="0 0 36 36" width="34" height="34" fill="none">
  <circle cx="18" cy="18" r="16" stroke="#c3ded2"/><circle cx="18" cy="18" r="12" stroke="#74a999"/>
  <path d="M18 2 21 15 34 18 21 21 18 34 15 21 2 18 15 15Z" fill="#ffda99"/>
  <circle cx="18" cy="18" r="2.5" fill="#194d41"/></svg>`
const down = '<svg aria-hidden="true" viewBox="0 0 20 20" width="17" height="17"><path d="M10 1v12M4 8l6 6 6-6M2 17h16" stroke="currentColor" stroke-width="1.7" fill="none"/></svg>'

function lessons(w) {
  if (w.lessons) return w.lessons
  return [
    [
      w.t('Can an empty palace have a transformation?', '空宫为什么也有四化？', '空宮為什麼也有四化？'),
      w.t(
        'Yes. Empty means no principal stars. In FPX-018 B, Wen Chang carries Hua Ke in Career. The chapter borrows Tian Ji and Tian Liang from Partnership. Tian Ji carries Hua Quan there. The two changes belong to different palaces.',
        '这里的空宫只指没有主星。FPX-018 B 的官禄宫仍有文昌化科。解读时借夫妻宫的天机、天梁。天机化权留在夫妻宫，两处四化各有出处。',
        '這裡的空宮只指沒有主星。FPX-018 B 的官祿宮仍有文昌化科。解讀時借夫妻宮的天機、天梁。天機化權仍在夫妻宮，兩處四化各有出處。',
      ),
    ],
    [
      w.t('What changes between A and B?', '切换 A、B 改了什么？', '切換 A、B 改了什麼？'),
      w.t(
        'FPX-018 uses 19 June 2016 at 23:36, UTC+08:00. Chart A starts the day at midnight and places Po Jun in Career. B starts at 23:00, uses 20 June to place the stars and leaves Career without principal stars. Wen Chang stays in Career in both.',
        'FPX-018 两盘的民用时间都是 2016 年 6 月 19 日 23:36，UTC+08:00。A 盘午夜换日，破军坐官禄宫。B 盘 23 时换日，按 6 月 20 日安星，官禄宫无主星。文昌两盘都在官禄宫。',
        'FPX-018 兩盤的民用時間都是 2016 年 6 月 19 日 23:36，UTC+08:00。A 盤午夜換日，破軍坐官祿宮。B 盤 23 時換日，按 6 月 20 日安星，官祿宮無主星。文昌在兩盤都留在官祿宮。',
      ),
    ],
    [
      w.t('How do the four positions connect?', '三方四正怎样定位？', '三方四正怎麼定位？'),
      w.t(
        'The chart counts from 寅 at 0 to 丑 at 11. From the selected palace, move 6 places to its opposite and 4 or 8 to the trines, wrapping at 12. From 戌 at 8, the other three indices are 2, 0 and 4. Body marks one of the twelve palaces.',
        '原盘从寅位 0 排到丑位 11。本宫索引加 6 得对宫，加 4、8 得两个三合宫，满 12 从头数。戌位为 8，对宫为 2，两个三合宫为 0、4。身宫标记落在十二宫之一。',
        '原盤從寅位 0 排到丑位 11。本宮索引加 6 得對宮，加 4、8 得兩個三合宮，滿 12 從頭數。戌位為 8，對宮為 2，兩個三合宮為 0、4。身宮標記落在十二宮之一。',
      ),
    ],
    [
      w.t('Which clock should I enter?', '应当输入哪一个时刻？', '應該輸入哪個時間？'),
      w.t(
        'Enter the original local minute, including the correct UTC offset or an IANA zone. The browser checks named zones using its own historical rules. A skipped minute needs clarification. Keep both possibilities for a repeated minute until independent evidence distinguishes them. Apply solar correction only once.',
        '输入原始当地时分和当时的 UTC 时差，或改用 IANA 时区名。浏览器按自带时区资料核对。跳时要回查记录，回拨要保留两种可能，有独立依据再取舍。真太阳时只校正一次。',
        '輸入原始當地時分及當時的 UTC 時差，或改用 IANA 時區名稱。瀏覽器依內建時區資料核對。遇到跳時要查核記錄，遇到時鐘撥慢請保留兩種可能，取得獨立依據再選擇。真太陽時只校正一次。',
      ),
    ],
  ]
}
function references(w, root) {
  const home = root + (w.guidePath || '')
  return [
    [w.engine, source], [w.guide, link + 'docs/ziwei-palace' + (w.guidePath ? '.zh-CN' : '') + '.md'],
    [w.ruleGuide, home + 'ziwei-rules/'], [w.mcp, home + 'local-mcp/'],
    ['MIT', link + 'LICENSE'], ['CC BY 4.0', cc], ['NOTICE', link + 'NOTICE.md'],
  ]
}
function conventions(w) {
  if (w.conventions) return w.conventions
  return w.t(
    'This profile uses Zhongzhou placement and splits leap months in halves. Other schools may use different rules. To check the example, run these commands at the root of the project with Node.js 20 or later and its locked dependencies installed.',
    '本例采用中州派安星，闰月分上下半月处理。其他流派的口径可能不同。复算时使用 Node.js 20 或更高版本，装好锁定依赖后在项目根目录执行。',
    '本例採用中州派安星，閏月分上、下半月處理。其他流派的做法可能不同。重算時請使用 Node.js 20 或更新版本，安裝指定版本的相依套件後，在專案根目錄執行。',
  )
}

function page({ ctx, root, urls, w, css, code, licenses }) {
  const i = w.i, url = urls[i], lang = languages[i]
  const title = w.title + ' · FatePal'
  const ld = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': url + '#app',
    url, name: w.h1, inLanguage: lang, description: w.description,
    applicationCategory: 'EducationalApplication', operatingSystem: 'Any',
    isAccessibleForFree: true, softwareVersion: appVersion,
    creator: { '@type': 'Organization', name: 'FatePal contributors', url: project },
    isBasedOn: source,
  }).replaceAll('<', '\\u003c')
  const csp = `default-src 'none'; script-src ${hash(code)} ${hash(ld)}; style-src ${hash(css)}; img-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'`
  const languagesNav = names.map((name, k) => `<a lang="${languages[k]}" hreflang="${languages[k]}" href="${urls[k]}"${k === i ? ' aria-current="page"' : ''}>${name}</a>`).join('')
  const refs = references(w, root).map(([text, href]) => `<a href="${href}">${text}</a>`).join('')
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="referrer" content="no-referrer"><meta name="theme-color" content="#103b34">
<title>${esc(title)}</title><meta name="description" content="${esc(w.description)}">
<link rel="canonical" href="${url}">
${urls.map((u, j) => `<link rel="alternate" hreflang="${languages[j]}" href="${u}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${urls[0]}">
<link rel="alternate" type="text/markdown" href="${url}index.md">
<meta property="og:type" content="website"><meta property="og:url" content="${url}"><meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(w.description)}"><meta property="og:site_name" content="FatePal">
<style>${css}</style><script type="application/ld+json">${ld}</script></head>
<body><a href="#lab" class="skip">${w.skip}</a>
<header><div class="wrap top"><a class="brand" href="${root}">${mark}FatePal</a>
<details id="languages"><summary><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><circle cx="10" cy="10" r="8.5"/><ellipse cx="10" cy="10" rx="4" ry="8.5"/><path d="M1 10h18"/></svg><span class="sr">${w.language} </span>${names[i]}</summary>
<nav aria-label="${w.language}">${languagesNav}</nav></details><a class="repo" href="${project}">GitHub ↗</a></div>
<div class="wrap intro"><div><h1>${w.h1}</h1><p id="headline">${lead(ctx.view, w)}</p></div>
<div class="hero-actions interactive"><button type="button" id="open" class="gold" aria-haspopup="dialog">${w.enter}</button>
<button type="button" id="save" title="${w.offlineNote}">${down}${w.offline}</button></div></div></header>
<main class="wrap" id="lab" tabindex="-1">
<p class="static no-js">${w.noJS}</p>
<div class="toolbar"><div id="tools">${controls(ctx, w)}</div><div id="clock">${recipe(ctx, w)}</div></div>
${w.region ? `<aside id="regional"><details id="regional-note"><summary>${w.region.question}</summary>
<p>${w.region.answer}</p></details>
<button type="button" class="interactive text-link" id="try-region">${w.region.start}</button></aside>` : ''}
<div class="sr" role="status" aria-live="polite" id="live"></div>
<div id="output">${render(ctx, w)}</div>
<section class="lesson" id="guide"><h2>${w.methods}</h2>
<div class="questions">${lessons(w).map(([q, a]) => `<article><h3>${q}</h3><p>${a}</p></article>`).join('')}</div></section>
<section class="replay" id="replay"><h2>${w.reproducible}</h2><p>${conventions(w)}</p>
<pre tabindex="0"><code>${command}</code></pre>
<p class="note">${w.private} ${w.offlineNote}</p></section>
</main>
<footer><div class="wrap"><div class="footbar"><strong>FatePal · v${appVersion}</strong>
<a href="${url}index.md">Markdown ↗</a></div><p>${w.credits} ${w.scope}</p>
<div class="links">${refs}</div><details><summary>${w.notices}</summary><pre>${esc(licenses)}</pre></details></div></footer>
<dialog id="entry" aria-labelledby="form-title"></dialog>
<script>${code}</script></body></html>
`
}
function table(rows) {
  const line = (row) => '| ' + row.map((x) => String(x).replaceAll('|', '\\|')).join(' | ') + ' |'
  return [line(rows[0]), line(rows[0].map(() => '---')), ...rows.slice(1).map(line)].join('\n')
}
function markdown({ ctx, w, root, urls }) {
  const v = ctx.view, l = labels(w.i)
  const details = quartet(v).map((p, j) => {
    const rows = [[w.group.join(' / '), w.star, w.light, w.change, w.field]]
    groups.forEach((g, k) => {
      const ref = p.pointer + '/' + g
      if (!p[g].length) rows.push([w.group[k], '[]', '—', '—', ref])
      p[g].forEach((s, n) => rows.push([w.group[k], l.star(s.name),
        (w.notation ? l.script(s.brightness) : s.brightness) || '—',
        (w.notation && s.transformation ? l.type(s.transformation) : s.transformation) || '—', ref + '/' + n]))
    })
    return ['### ' + w[roles[j]] + ' · ' + l.full(p) + ' · ' + p.stem + p.branch,
      w.age + ' · ' + p.decadeAges.join('–'), table(rows)].join('\n\n')
  })
  return [
    '# ' + w.h1,
    names.map((s, i) => '[' + s + '](' + urls[i] + ')').join(' · '),
    w.description, w.examples + ' · FPX-018 B · ' + l.full(v.base),
    explain(v, w), table([[w.data, w.value], ...facts(ctx, w)]),
    '## ' + w.chart,
    table([['#', w.place, w.principal, w.body], ...ctx.active.palaces.map((p) =>
      [p.index, l.full(p) + ' · ' + p.stem + p.branch, l.main(p, w.empty), p.isBody ? w.body : '—'])]),
    '## ' + w.four, w.nativeNote, ...details,
    w.source + ' · ' + v.reading.sourcePointer, w.rule + ' · ' + v.reading.rule,
    '## ' + w.compare, table([[w.side, 'A', 'B'], ...pairRows(ctx, w)]),
    ...(w.region ? ['## ' + w.region.question, w.region.answer] : []),
    '## ' + w.methods, ...lessons(w).map(([q, a]) => '### ' + q + '\n\n' + a),
    '## ' + w.reproducible, conventions(w), '~~~sh\n' + command + '\n~~~',
    '## ' + w.fields, w.rawNote, table([[w.field, w.value], ...v.evidence.fields.map((f) => [f.pointer, JSON.stringify(f.value)])]),
    w.private + ' ' + w.offlineNote, w.credits + ' ' + w.scope,
    references(w, root).map(([label, url]) => '[' + label + '](' + url + ')').join(' · '),
    'FatePal · v' + appVersion,
  ].join('\n\n') + '\n'
}

export async function buildPalaceLab(out, root = 'https://prcrecluse.github.io/fatepal/') {
  const base = new URL(root.endsWith('/') ? root : root + '/').href
  const urls = paths.map((path) => base + path + 'palaces/')
  assert.equal(new Set(urls).size, languages.length)
  const baseline = words(0)
  for (const i of languages.keys()) {
    const w = words(i)
    for (const key of Object.keys(baseline)) {
      if (typeof baseline[key] === 'string' && key !== 'guidePath')
        assert.ok(typeof w[key] === 'string' && w[key].trim(), languages[i] + '.' + key)
    }
    for (const key of Object.keys(baseline.topic)) assert.ok(w.topic[key]?.trim(), languages[i] + '.' + key)
    assert.equal(w.group.length, groups.length)
    if (w.notation) {
      assert.ok(w.lead && w.explain && w.conventions && w.lessons?.length)
      for (const [q, a] of w.lessons) assert.ok(q && a)
    }
  }
  const bundle = await build({
    absWorkingDir: dir, entryPoints: ['web/palace-lab/client.mjs'],
    bundle: true, format: 'iife', platform: 'browser', write: false, metafile: true,
    target: 'es2022', minify: true, charset: 'utf8', legalComments: 'inline',
    define: { 'process.versions.tz': 'null' },
  })
  assert.equal(bundle.outputFiles.length, 1)
  assert.deepEqual(Object.values(bundle.metafile.outputs)[0].imports, [])
  const code = bundle.outputFiles[0].text.replace(/\r\n?/g, '\n').replace(/<\/script/gi, '<\\/script')
  const css = read('web/palace-lab/style.css')
  const licenses = [notes, ...['vendor/fatepal/LICENSE', 'node_modules/@openfate/bazi-engine/LICENSE']
    .map((f) => f + '\n' + read(f))].join('\n\n')
  const state = sample(firstCase)
  try {
    const ctx = inspect(state, 'b', defaultPalace(firstCase))
    assert.deepEqual(ctx.pair.map((v) => v.reading.rule),
      ['zw.work.seat.破軍.change', 'zw.work.borrow.天機+天梁.change'])
    assert.deepEqual(ctx.view.transformations.map((v) => v.ref),
      ['/palaces/2/majorStars/0/transformation', '/palaces/8/minorStars/0/transformation'])
    for (const [i, path] of paths.entries()) {
      const file = resolve(out, path, 'palaces')
      const content = { root: base, ctx, urls, w: words(i), css, code, licenses }
      mkdirSync(file, { recursive: true })
      writeFileSync(resolve(file, 'index.html'), page(content))
      writeFileSync(resolve(file, 'index.md'), markdown(content))
    }
    return urls
  } finally {
    close(state)
  }
}
