// MIT · static worked example plus a local editor in the same HTML file.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import { ziweiTimingMarkdown } from '../src/ziwei-timing-text.mjs'
import { cases, calculate, inspect, pick } from '../web/ziwei-timing/model.mjs'
import { esc, labels, languages, prefixes, words } from '../web/ziwei-timing/words.mjs'
import { editor } from '../web/ziwei-timing/editor.mjs'
import { results } from '../web/ziwei-timing/results.mjs'
import { icon, mark, almanac } from '../web/ziwei-timing/art.mjs'
import { questions } from '../web/ziwei-timing/examples.mjs'

const home = fileURLToPath(new URL('../', import.meta.url))
const read = (path) => readFileSync(resolve(home,path),'utf8').replace(/\r\n?/g,'\n')
const version = JSON.parse(read('package.json')).version
const project = 'https://github.com/PRCrecluse/fatepal'
const gh = project + '/blob/main/'
const site = 'https://prcrecluse.github.io/fatepal/'
const cc = 'https://creativecommons.org/licenses/by/4.0/'
const digest = (str) => "'sha256-" + createHash('sha256').update(str).digest('base64') + "'"

function notices() {
  const files = [
    'LICENSE','vendor/openfate/LICENSE','vendor/openfate/ziwei-engine/LICENSE',
    'vendor/openfate/ziwei-engine/NOTICE.md','vendor/openfate/ziwei-engine/vendor/iztro/LICENSE',
    ...['i18next','lunar-lite','lunar-typescript'].map((name)=>'node_modules/'+name+'/LICENSE'),
  ]
  return files.map((file)=>file+'\n'+read(file)).join('\n\n') +
    '\n\n@openfate/true-solar-time 4.0.2 · OpenFate Engineering · MIT\nhttps://github.com/openfate-ai/true-solar-time\n'
}

function resources(w,root,prefix) {
  const { t } = w
  return [
    [t('Worked example','示例与公式','範例與公式'),gh+'docs/ziwei-timing.md'],
    [t('Calculation','计算源码','計算原始碼'),gh+'src/ziwei-timing.mjs'],
    [t('Stem table','天干四化表','天干四化表'),gh+'vendor/openfate/ziwei-engine/vendor/iztro/lib/data/heavenlyStems.js'],
    [t('Reproduction checks','复算验证','重算驗證'),gh+'experiments/ziwei-timing/README.md'],
    [t('Zi Wei palaces','紫微十二宫','紫微十二宮'),root+prefix+'palaces/'],
    [t('Personal report','个人报告','個人報告'),root+prefix+'personal-report/'],
    [t('Credits','来源与许可','來源與授權'),gh+'NOTICE.md'],
  ]
}
function method(w) {
  return w.t('The chart uses the OpenFate Zhongzhou profile and iztro’s default transformation table. Lunar New Year sets the year and nominal age. In a leap month, day 16 onward counts toward the following month. This tool compares four moving layers and omits daily and hourly layers.',
    '本命盘采用 OpenFate 中州派配置和 iztro 默认四化表。流年与虚岁按农历新年切换，闰月十六起按下月计算。这里只对照大限、小限、流年与流月，未推流日或流时。',
    '本命盤採用 OpenFate 中州派設定與 iztro 預設四化表。流年與虛歲以農曆新年為界，閏月十六日起按下個月計算。這裡只對照大限、小限、流年與流月，未推算流日或流時。')
}
function replay(w) {
  return w.t('The CLI example opens August 8 and checks the 32-day interval from July 24 to August 24. On this page choose “Two month starts” to repeat that interval.',
    '命令行示例列出 8 月 8 日的盘面，并逐日核对 7 月 24 日至 8 月 24 日这 32 天。网页选择“两次初一”即可复算该区间。',
    '命令列範例列出 8 月 8 日的命盤，並逐日核對 7 月 24 日至 8 月 24 日這 32 天。在網頁上選擇「兩次初一」即可重算這段期間。')
}
function html({ w,idx,urls,root,css,script,license,view,body,topics,links }) {
  const { t } = w
  const lang = w.language, canonical = urls[idx]
  const title = w.pageTitle + ' · FatePal'
  const schema = JSON.stringify({
    '@context':'https://schema.org', '@type':'WebApplication', url:canonical, name:w.title,
    description:w.intro, inLanguage:lang, applicationCategory:'EducationalApplication',
    operatingSystem:'Any', browserRequirements:'JavaScript for custom calculations',
    isAccessibleForFree:true, softwareVersion:version, license:gh+'LICENSE',
    author:{'@type':'Organization', name:'FatePal', url:'https://fatepal.ai/'},
    isBasedOn:{'@type':'SoftwareSourceCode', name:'Zi Wei timing', codeRepository:project,
      url:gh+'src/ziwei-timing.mjs',programmingLanguage:'JavaScript',license:gh+'LICENSE'},
    featureList:[w.chart,w.dates,...Object.values(w.layer)],
  }).replaceAll('<','\\u003c')
  const csp = `default-src 'none'; script-src ${digest(script)} ${digest(schema)}; style-src ${digest(css)}; img-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'`
  const alt = urls.map((href,i)=>`<link rel="alternate" hreflang="${languages[i]}" href="${esc(href)}">`).join('\n')
  const langs = urls.map((href,i)=>`<a lang="${languages[i]}" hreflang="${languages[i]}" href="${esc(href)}"${i===idx?' aria-current="page"':''}>${labels[i]}</a>`).join('')
  const lab = t('Chart Lab','开源工具','開源工具')
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="referrer" content="no-referrer">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#153e34">
<title>${esc(title)}</title>
<meta name="description" content="${esc(w.intro)}">
<link rel="canonical" href="${esc(canonical)}">
${alt}
<link rel="alternate" hreflang="x-default" href="${esc(urls[0])}">
<link rel="alternate" type="text/markdown" href="${esc(canonical)}index.md">
<link rel="icon" href="data:,">
<meta property="og:title" content="${esc(title)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:description" content="${esc(w.intro)}">
<script type="application/ld+json">${schema}</script>
<style>${css}</style>
</head>
<body>
<a class="skip" href="#now">${t('Skip to chart','跳到盘面','跳至命盤')}</a>
<div class="shell">
<header><a class="brand" href="${esc(root)}">${mark}FatePal</a>
<nav class="languages" aria-label="${t('Language','语言','語言')}">${langs}</nav>
<a class="lab" href="${esc(root)}">${lab} ${icon('arrow')}</a></header>
<main>
<section class="intro"><div>
<span class="eyebrow">${icon('lock')}${w.private}</span>
<h1>${w.title}</h1><p>${w.intro}</p></div>${almanac()}</section>
<section id="chart" class="desk" tabindex="-1" aria-label="${w.title}">
${editor(w)}
<p id="static-note">${t('This worked example is available offline. Enable JavaScript for your own chart and date controls.',
  '可离线阅读以下完整示例。启用 JavaScript 后，可在本机输入自己的资料并逐日对照。',
  '您可以離線閱讀以下完整範例。啟用 JavaScript 後，即可在裝置上輸入資料並逐日比較。')}</p>
<div id="pending" class="paper" role="status" hidden><p>${w.pending}</p><button type="button" id="edit-pending">${t('Back to settings','回到设置','回到設定')}</button></div>
<div class="visually-hidden" id="announce" aria-live="polite" aria-atomic="true"></div>
<div id="result">${body}</div></section>
<section class="trials"><h2>${w.articles}</h2>
<div class="topics">${topics.map(({id,q,a,input,dates},i)=>`<article id="case-${id}">
  <span class="index">0${i+1} · ${w.example[id]}</span>
  <h3>${q}</h3><p>${a}</p><small>${input}<br>${dates}</small>
  <button type="button" class="live" data-example="${id}" aria-label="${w.run} · ${w.example[id]}">${w.run} ${icon('arrow')}</button></article>`).join('')}</div></section>
<section class="sources"><h2>${t('Method and sources','方法与来源','方法與來源')}</h2>
<p>${method(w)} ${w.scope}</p>
<p>${replay(w)}</p>
<p class="versions">${view.sources.profile} · ${view.sources.calendar}</p>
<nav aria-label="${lab}">${links.map(([s,href])=>`<a href="${esc(href)}">${s}</a>`).join('')}<a href="${esc(canonical)}index.md">Markdown</a></nav>
<p>FatePal contributors · OpenFate Engineering · SylarLong · 6tail · <a href="${gh}LICENSE">MIT</a> · <a href="${cc}">CC BY 4.0</a></p>
<details><summary>${t('Third-party notices','第三方声明','第三方聲明')}</summary><pre tabindex="0">${esc(license)}</pre></details></section>
</main><footer><b>FatePal · Chart Lab ${version}</b><a href="${project}">GitHub ↗</a></footer>
</div><script>${script}</script></body></html>
`
}

function markdown({w,urls,idx,view,model,topics,links}) {
  const body = (item) => ziweiTimingMarkdown(item,w.language).split('\n\n> ')[0].trim().replace(/^(#+) /gm,'##$1 ')
  return [
    '# '+w.title+' · FatePal',
    w.intro,
    urls.map((href,i)=>'['+labels[i]+']('+href+')').join(' · '),
    w.privacy+' '+w.scope,
    '## '+w.sample+' · '+w.example.leap,
    topics[0].input+' · '+topics[0].dates,
    body(view),
    body(model.span),
    '## '+w.articles,
    ...topics.map(({id,q,a,input,dates})=>'### ['+q+']('+urls[idx]+'#case-'+id+')\n\n'+a+'\n\n'+input+' · '+dates),
    '## '+w.method,
    method(w),
    replay(w),
    '```sh\nnode examples/ziwei-timing.mjs '+w.language+'\nnode experiments/ziwei-timing/verify.mjs\n```',
    links.map(([label,href])=>'- ['+label+']('+href+')').join('\n'),
    view.sources.profile + ' · ' + view.sources.calendar,
    view.sources.code + ' · [CC BY 4.0](' + cc + ')',
  ].join('\n\n')+'\n'
}

function examples() {
  const models = cases.map(({data}) => calculate(data))
  const [model, month, year, child, limit] = models
  const view = inspect(model, model.span.first.date)
  const chosen = pick(view)
  assert.deepEqual([chosen.key,chosen.mark.star,chosen.mark.layerPalace,chosen.otherMark.layerPalace],['age','太陰','遷移','福德'])
  assert.deepEqual(model.span.endpointChanges.changed,['monthly'])
  assert.deepEqual(month.span.events.map((e)=>[e.date,e.changed]),[
    ['2025-07-25',[]],['2025-08-09',['monthly']],['2025-08-23',[]],
  ])
  assert.deepEqual(year.span.endpointChanges.changed,['age','yearly','monthly'])
  assert.deepEqual(child.span.endpointChanges.status,['decadal'])
  assert(!child.span.endpointChanges.seats.includes('decadal'))
  assert.equal(limit.span.last.layers.age.state,'outside-table')
  assert.equal(limit.span.last.layers.decadal.index,9)
  return { model, view, chosen }
}

export async function buildZiweiTimingSite(out, root = site) {
  root = new URL(String(root).replace(/\/?$/, '/')).href
  const bundle = await build({
    absWorkingDir:home, entryPoints:['web/ziwei-timing/client.mjs'], bundle:true,
    write:false, minify:true, metafile:true, format:'iife', platform:'browser', target:'es2022',
    legalComments:'inline', charset:'utf8',
  })
  assert.equal(bundle.outputFiles.length,1)
  assert.deepEqual(Object.values(bundle.metafile.outputs)[0].imports,[])
  const script = bundle.outputFiles[0].text.replace(/\r\n?/g,'\n').replace(/<\/script/gi,'<\\/script')
  const css = read('web/ziwei-timing/style.css'), license = notices()
  const urls = prefixes.map((p)=>new URL(p+'ziwei-timing/',root).href)
  const { model, view, chosen } = examples()
  for (const [idx,language] of languages.entries()) {
    const w = words(language)
    const page = { root,w,urls,idx,css,script,license,model,view,topics:questions(w),
      body:results(w,model,view,chosen,cases[0].id), links:resources(w,root,prefixes[idx]) }
    const folder = resolve(out,prefixes[idx],'ziwei-timing')
    mkdirSync(folder,{recursive:true})
    for (const [ext,text] of [['html',html(page)],['md',markdown(page)]]) {
      assert(!/undefined|\[object Object\]|NaN/.test(text.replace(script,'').replace(esc(license),'')))
      writeFileSync(resolve(folder,'index.'+ext),text)
    }
  }
  return urls
}
