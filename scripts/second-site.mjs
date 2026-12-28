// MIT · Three static teaching pages. One self-contained client, no data endpoint.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { build } from 'esbuild'
import { appVersion, project } from '../src/index.mjs'
import { esc as e, evaluate, preset, prefixes, titles, languages, samples } from '../web/birth-seconds/model.mjs'
import { words } from '../web/birth-seconds/words.mjs'
import { editor, icon } from '../web/birth-seconds/input.mjs'
import { result } from '../web/birth-seconds/result.mjs'
import { article, lessonCards, lessons, details } from '../web/birth-seconds/article.mjs'
import { landscape, mark } from '../web/birth-seconds/art.mjs'

const home = fileURLToPath(new URL('../', import.meta.url))
const read = (file) => readFileSync(resolve(home, file), 'utf8').replace(/\r\n?/g, '\n')
const digest = (s) => "'sha256-" + createHash('sha256').update(s).digest('base64') + "'"
const gh = project + '/blob/main/'
const source = gh + 'src/bazi-second.mjs'
const license = gh + 'LICENSE'
const cc = 'https://creativecommons.org/licenses/by/4.0/'
const site = 'https://prcrecluse.github.io/fatepal/'

function resources(w, root) {
  const { t } = w
  const section = new URL(prefixes[w.i], root).href
  return [
    [t('Reproduce a minute', '逐秒复算', '逐秒驗算'), gh + 'docs/bazi-second' + (w.i ? '.' + w.lang : '') + '.md'],
    [t('Source code', '计算源码', '計算原始碼'), source],
    [t('Tests', '边界测试', '邊界測試'), gh + 'test/bazi-second.test.mjs'],
    [t('CLI examples', '命令行示例', '命令列範例'), gh + 'examples/bazi-second.mjs'],
    [t('Synthetic pairs', '合成对照', '模擬對照'), gh + 'src/cases.mjs'],
    [t('Birth windows', '出生时段', '出生時段'), gh + 'experiments/window/examples.mjs'],
    [t('20,160 candidate checks', '20,160 个候选复核', '20,160 個候選驗算'), gh + 'experiments/bazi-second/audit.mjs'],
    ['OpenFate BaZi 2.2.0','https://github.com/openfate-ai/bazi-engine/blob/e95f4ecd84ea440992464949c83ec0da7543a430/src/index.ts#L101-L258'],
    ['DAYUN_SECOND_V2','https://github.com/openfate-ai/bazi-engine/blob/e95f4ecd84ea440992464949c83ec0da7543a430/src/core/dayun-timing.ts#L185-L354'],
    ['true-solar-time 4.0.2','https://github.com/openfate-ai/true-solar-time/blob/fd6c209cef5457d2a25b569aa8b52657814bb01b/src/core/engine.ts#L31-L43'],
    [t('Check a fold', '检查回拨', '檢查回撥'), section + 'local-mcp/#fold'],
    [t('Personal chart report', '个人命盘报告', '個人命盤報告'), section + 'personal-report/'],
    [t('Credits', '来源与许可', '來源與授權'), gh + 'NOTICE.md'], ['MIT', license], ['CC BY 4.0', cc],
  ]
}

function html({ w, root, doc, urls, links, css, script, notices, commands }) {
  const { t } = w, canonical = urls[w.i], title = w.title + ' · FatePal'
  const ld = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'WebApplication', name:title, url:canonical,
    description:w.description, inLanguage:w.lang, applicationCategory:'EducationalApplication',
    operatingSystem:'Any', browserRequirements:'JavaScript for custom inputs', softwareVersion:appVersion,
    author:{ '@type':'Organization', name:'FatePal', url:'https://fatepal.ai/' },
    isAccessibleForFree:true, license, isBasedOn:{ '@type':'SoftwareSourceCode',
      name:'FatePal BaZi birth seconds', url:source, codeRepository:project,
      programmingLanguage:'JavaScript', license },
    featureList:[w.minute, w.proof, w.breaks, w.onset],
  }).replaceAll('<', '\\u003c')
  const csp = `default-src 'none'; script-src ${digest(script)} ${digest(ld)}; style-src ${digest(css)}; connect-src 'none'; img-src data:; form-action 'none'; object-src 'none'; base-uri 'none'`
  const nav = urls.map((href, i) =>
    `<a href="${e(href)}" hreflang="${languages[i]}" lang="${languages[i]}"${i === w.i ? ' aria-current="page"' : ''}>${titles[i]}</a>`).join('')
  const lab = t('Chart Lab', '开源工具', '開源工具')
  return `<!doctype html>
<html lang="${w.lang}" data-version="${e(appVersion)}">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="referrer" content="no-referrer">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title>
<meta name="description" content="${e(w.description)}">
<link rel="canonical" href="${e(canonical)}">
${urls.map((url, i) => `<link rel="alternate" hreflang="${languages[i]}" href="${e(url)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${e(urls[0])}">
<link rel="alternate" type="text/markdown" href="${e(canonical)}index.md">
<meta property="og:title" content="${e(title)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${e(canonical)}">
<meta property="og:description" content="${e(w.description)}">
<meta name="theme-color" content="#153e34">
<link rel="icon" href="data:,">
<script type="application/ld+json">${ld}</script>
<style>${css}</style></head>
<body><a class="skip" href="#workspace">${t('Skip to calculator', '跳到计算区', '跳至計算區')}</a>
<div class="shell">
<header class="mast"><a class="brand" href="${e(root)}">${mark}FatePal</a>
<nav aria-label="${t('Language', '语言', '語言')}">${nav}</nav><a class="lab" href="${e(root)}">${lab}${icon('arrow')}</a></header>
<main>
<div class="hero"><div><span class="badge">${icon('lock')}${t('Local calculation', '仅本机计算', '僅在裝置上計算')}</span>
<h1>${e(w.title)}</h1><p>${e(w.intro)}</p></div>${landscape()}</div>
<form id="calculator" novalidate autocomplete="off">
${editor(w, doc.request)}
<section id="workspace" tabindex="-1" aria-label="${w.title}">
<p class="panel" id="static-note">${t('The full synthetic example is below. Enable JavaScript to try your own inputs in this page.',
'下方保留完整合成示例。启用 JavaScript 后可在本页填写资料试算。','下方提供完整模擬範例。啟用 JavaScript 後即可在本頁填入資料試算。')}</p>
<p id="pending" role="status" hidden></p>
<div id="result">${result(w, doc)}</div></section></form>
${lessonCards(w)}
<section class="methods" id="methods">
<h2>${w.methods}</h2>
<p>${w.source}</p>${details(w).map((x) => `<p>${e(x)}</p>`).join('')}
<p>${w.limit} ${t('Changing the language loads a fresh example.', '切换语言将重新载入示例。','切換語言會重新載入範例。')}</p>
<p>${t('Run from the repository root with Node.js 20 or later and the locked dependencies.',
'在仓库根目录用 Node.js 20 或更高版本和锁定依赖复算。','請在專案根目錄以 Node.js 20 或更新版本及鎖定套件驗算。')}</p>
<pre tabindex="0">${e(commands)}</pre>
<nav aria-label="${w.methods}">${links.map(([label, href]) => `<a href="${e(href)}">${e(label)}</a>`).join('')}<a href="${e(canonical)}index.md">Markdown</a></nav>
<p>FatePal contributors · OpenFate Engineering · OpenFate · MIT · CC BY 4.0</p>
<details><summary>${t('Third-party notices', '第三方声明', '第三方聲明')}</summary><pre tabindex="0">${e(notices)}</pre></details></section>
</main><footer><b>FatePal · Chart Lab ${appVersion}</b><a href="${project}">GitHub ↗</a></footer></div>
<script>${script}</script></body></html>
`
}

export async function buildSecondSite(out, root = site) {
  const bundle = await build({
    absWorkingDir:home, entryPoints:['web/birth-seconds/client.mjs'], write:false, bundle:true,
    minify:true, metafile:true, format:'iife', platform:'browser', target:'es2022',
    legalComments:'inline', charset:'utf8', define:{ 'process.versions.tz':'null' },
  })
  assert.equal(bundle.outputFiles.length, 1)
  assert.deepEqual(Object.values(bundle.metafile.outputs)[0].imports, [])
  const script = bundle.outputFiles[0].text.replace(/\r\n?/g, '\n').replace(/<\/script/gi, '<\\/script')
  const css = read('web/birth-seconds/style.css')
  const notices = ['LICENSE','vendor/fatepal/LICENSE','vendor/openfate/LICENSE',
    'vendor/openfate/DATASET-LICENSE.md','node_modules/@openfate/bazi-engine/LICENSE',
    'node_modules/lunar-javascript/LICENSE'].map((f) => f + '\n' + read(f)).join('\n\n') +
    '\n\n@openfate/true-solar-time 4.0.2 (MIT, OpenFate Engineering)\nhttps://github.com/openfate-ai/true-solar-time'
  const urls = prefixes.map((p) => new URL(p + 'birth-seconds/', root).href)
  const doc = evaluate(preset('hour'))
  assert.deepEqual(doc.report.runs.map((r) => r.fromSecond),[0,1,31])
  assert.deepEqual([doc.report.counts.distinctOnsets,doc.report.samples[1].onset.startDate],[60,'2002-12-17 08:37:01'])
  for (const [i, lang] of languages.entries()) {
    const w = words(lang)
    assert.deepEqual(lessons(w).flatMap((x) => x[0]).sort(),[...samples].sort())
    const commands = 'node examples/bazi-second.mjs ' + lang.toLowerCase() + '\nnode --test test/bazi-second.test.mjs'
    const context = { w, root, urls, doc, links:resources(w, root), css, script, notices, commands }
    const dir = resolve(out, prefixes[i], 'birth-seconds')
    mkdirSync(dir, { recursive:true })
    for (const [name, text] of [['index.html', html(context)], ['index.md', article(context)]]) {
      assert.doesNotMatch(text.replace(script, '').replace(e(notices), ''), /undefined|\[object Object\]|NaN/)
      writeFileSync(resolve(dir, name), text)
    }
  }
  return urls
}
