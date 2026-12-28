// MIT · Three static teaching pages. One self-contained client, no data endpoint.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { build } from 'esbuild'
import { bracketTransitCrossings } from '../experiments/transit-aspects/crossings.mjs'
import { morning, plutoUranus } from '../experiments/transit-aspects/cases.mjs'
import { appVersion, project } from '../src/index.mjs'
import { esc as e, evaluate, preset, prefixes, titles, languages, samples } from '../web/transit-aspects/model.mjs'
import { words } from '../web/transit-aspects/words.mjs'
import { editor, periodEditor, icon } from '../web/transit-aspects/input.mjs'
import { result } from '../web/transit-aspects/result.mjs'
import { article, lessonCards, lessons } from '../web/transit-aspects/article.mjs'
import { landscape, mark } from '../web/transit-aspects/art.mjs'

const home = fileURLToPath(new URL('../', import.meta.url))
const read = (file) => readFileSync(resolve(home, file), 'utf8').replace(/\r\n?/g, '\n')
const digest = (s) => "'sha256-" + createHash('sha256').update(s).digest('base64') + "'"
const gh = project + '/blob/main/'
const source = gh + 'src/transit-aspects.mjs'
const license = gh + 'LICENSE'
const cc = 'https://creativecommons.org/licenses/by/4.0/'
const site = 'https://prcrecluse.github.io/fatepal/'

function resources(w, root) {
  const { t } = w
  const section = new URL(prefixes[w.i], root).href
  return [
    [t('Reproduce a transit', '行运复算说明', '行運驗算說明'), gh + 'docs/transit-aspects' + (w.i ? '.' + w.lang : '') + '.md'],
    [t('Source code', '计算源码', '計算原始碼'), source],
    [t('Tests', '边界测试', '邊界測試'), gh + 'test/transit-aspects.test.mjs'],
    [t('40,320 pair checks', '40,320 组核对', '40,320 組核對'), gh + 'experiments/transit-aspects/README.md'],
    [t('Position engine', '位置引擎', '位置引擎'), 'https://github.com/openfate-ai/astrology-engine/blob/665ff8193a59697414b33fb12a11a54989b194b6/src/index.cjs#L43-L169'],
    [t('OpenFate natal tool', 'OpenFate 西占本命工具', 'OpenFate 西洋占星本命工具'), 'https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/natal-tools.ts#L289-L301'],
    [t('Check a fold', '检查回拨', '檢查回撥'), section + 'local-mcp/#fold'],
    [t('Compare houses', '比较宫制', '比較宮制'), section + 'houses/'],
    [t('Personal chart report', '个人命盘报告', '個人命盤報告'), section + 'personal-report/'],
    [t('Credits', '来源与许可', '來源與授權'), gh + 'NOTICE.md'], ['MIT', license], ['CC BY 4.0', cc],
  ]
}

function html({ w, root, doc, urls, links, css, script, notices, commands, brackets }) {
  const { t } = w, canonical = urls[w.i], title = w.title + ' · FatePal'
  const ld = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'WebApplication', name:title, url:canonical,
    description:w.description, inLanguage:w.lang, applicationCategory:'EducationalApplication',
    operatingSystem:'Any', browserRequirements:'JavaScript for custom inputs', softwareVersion:appVersion,
    author:{ '@type':'Organization', name:'FatePal', url:'https://fatepal.ai/' },
    isAccessibleForFree:true, license, isBasedOn:{ '@type':'SoftwareSourceCode',
      name:'FatePal transit and natal aspect comparison', url:source, codeRepository:project,
      programmingLanguage:'JavaScript', license },
    featureList:[w.explore, w.proof, w.precision, w.compare],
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
${periodEditor(w, doc.request.query)}
<p class="panel" id="static-note">${t('The full synthetic example is below. Enable JavaScript to try your own inputs in this page.',
'下方保留完整合成示例。启用 JavaScript 后可在本页填写资料试算。','下方提供完整模擬範例。啟用 JavaScript 後即可在本頁填入資料試算。')}</p>
<p id="pending" role="status" hidden></p>
<div id="result">${result(w, doc)}</div></section></form>
${lessonCards(w,brackets)}
<section class="methods" id="methods">
<h2>${w.methods}</h2>
<p>${w.source}</p>
<p>${w.limit} ${t('Changing the language loads a fresh example.', '切换语言将重新载入示例。','切換語言會重新載入範例。')}</p>
<p>${t('Run from the repository root with Node.js 20 or later and the locked dependencies.',
'在仓库根目录用 Node.js 20 或更高版本和锁定依赖复算。','請在專案根目錄以 Node.js 20 或更新版本及鎖定套件驗算。')}</p>
<pre tabindex="0">${e(commands)}</pre>
<nav aria-label="${w.methods}">${links.map(([label, href]) => `<a href="${e(href)}">${e(label)}</a>`).join('')}<a href="${e(canonical)}index.md">Markdown</a></nav>
<p>FatePal contributors · OpenFate · Donald Cross · MIT · CC BY 4.0</p>
<details><summary>${t('Third-party notices', '第三方声明', '第三方聲明')}</summary><pre tabindex="0">${e(notices)}</pre></details></section>
</main><footer><b>FatePal · Chart Lab ${appVersion}</b><a href="${project}">GitHub ↗</a></footer></div>
<script>${script}</script></body></html>
`
}

export async function buildTransitSite(out, root = site) {
  const bundle = await build({
    absWorkingDir:home, entryPoints:['web/transit-aspects/client.mjs'], write:false, bundle:true,
    minify:true, metafile:true, format:'iife', platform:'browser', target:'es2022',
    legalComments:'inline', charset:'utf8', define:{ 'process.versions.tz':'null' },
  })
  assert.equal(bundle.outputFiles.length, 1)
  assert.deepEqual(Object.values(bundle.metafile.outputs)[0].imports, [])
  const script = bundle.outputFiles[0].text.replace(/\r\n?/g, '\n').replace(/<\/script/gi, '<\\/script')
  const css = read('web/transit-aspects/style.css')
  const notices = ['LICENSE','vendor/fatepal/LICENSE','vendor/openfate/LICENSE',
    'vendor/openfate/DATASET-LICENSE.md','vendor/openfate/astrology-engine/LICENSE',
    'vendor/openfate/astrology-engine/NOTICE.md','vendor/openfate/astrology-licenses.txt']
    .map((f) => f + '\n' + read(f)).join('\n\n')
  const urls = prefixes.map((p) => new URL(p + 'transit-aspects/', root).href)
  const doc = evaluate(preset('same'))
  assert.deepEqual(doc.docs.map((s) => s.counts.inOrb),[28,23])
  assert.equal(doc.output.comparison.phaseChanges[0].id,'Sun:conjunction:Jupiter')
  const brackets = bracketTransitCrossings(morning,plutoUranus).brackets
    .map(({left:l,right:r}) => [l.utc,r.utc,l.motion,l.phase,r.phase])
  assert.deepEqual(brackets,JSON.parse(read('experiments/transit-aspects/audit.json')).utcBrackets.plutoUranus)
  for (const [i, lang] of languages.entries()) {
    const w = words(lang)
    assert.deepEqual([...lessons(w).flatMap((x) => x[0]),'passes'].sort(),[...samples].sort())
    const commands = 'node examples/transit-aspects.mjs ' + lang.toLowerCase() + '\nnode --test test/transit-aspects.test.mjs'
    const context = { w, root, urls, doc, links:resources(w, root), css, script, notices, commands, brackets }
    const dir = resolve(out, prefixes[i], 'transit-aspects')
    mkdirSync(dir, { recursive:true })
    for (const [name, text] of [['index.html', html(context)], ['index.md', article(context)]]) {
      assert.doesNotMatch(text.replace(script, '').replace(e(notices), ''), /undefined|\[object Object\]|NaN/)
      writeFileSync(resolve(dir, name), text)
    }
  }
  return urls
}
