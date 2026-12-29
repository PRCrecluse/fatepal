// SPDX-License-Identifier: MIT
import {createHash} from 'node:crypto'
import {readFile, mkdir, writeFile} from 'node:fs/promises'
import {resolve, join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {build} from 'esbuild'
import {base, esc, fileLinks, labels, langs, prefixes, words, license} from '../web/timing-data/common.mjs'
import {dial, seal} from '../web/timing-data/art.mjs'
import {sideBar, report, catalogue, markdown} from '../web/timing-data/page.mjs'

const home=fileURLToPath(new URL('../',import.meta.url))
const digest=(s,encoding='base64')=>createHash('sha256').update(s).digest(encoding)
const hash=s=>"'sha256-"+digest(s)+"'"
const scriptJSON=o=>JSON.stringify(o).replaceAll('<','\\u003c')
const source=name=>readFile(join(home,'web/timing-data',name),'utf8')

function document(w,site,urls,data,css,js,json) {
  const {index,t}=w, url=urls[index], links=fileLinks(data)
  const title=w.title+' · FatePal'
  const schema=scriptJSON({
    '@context':'https://schema.org','@type':'WebApplication',
    name:w.title,url,inLanguage:w.language,description:w.description,
    applicationCategory:'EducationalApplication',operatingSystem:'Any',isAccessibleForFree:true,
    about:{'@type':'Dataset',name:'FatePal Timing',version:data.version,url:links.release,
      description:w.pageTitle,license,creator:{'@type':'Organization',name:'FatePal contributors'},
      distribution:{'@type':'DataDownload',contentUrl:links.zip,encodingFormat:'application/zip',
        contentSize:data.archiveBytes+' bytes'}},
  })
  const policy=[
    "default-src 'none'","base-uri 'none'","connect-src 'none'","form-action 'none'","object-src 'none'","img-src data:",
    'style-src '+hash(css),'script-src '+[js,json,schema].map(hash).join(' '),
  ].join('; ')
  const href=x=>esc(x)
  return `<!doctype html>
<html lang="${w.language}">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${policy}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="no-referrer">
<link rel="icon" href="data:,">
<meta name="theme-color" content="#f8f6ed">
<title>${title}</title>
<meta name="description" content="${esc(w.pageTitle+' · '+w.description)}">
<link rel="canonical" href="${href(url)}">
${urls.map((v,i)=>`<link rel="alternate" hreflang="${langs[i]}" href="${href(v)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${href(urls[0])}">
<link rel="alternate" type="text/markdown" href="${href(url)}index.md">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${esc(w.pageTitle)}">
<meta property="og:url" content="${href(url)}">
<script type="application/ld+json">${schema}</script>
<style>${css}</style>
</head>
<body>
<a class="skip" href="#card">${t('Skip to results','跳到结果','跳至結果')}</a>
<header><div class="wrap bar">
  <a class="brand" href="${href(site)}">${seal}FatePal</a>
  <nav aria-label="${t('Language','语言','語言')}">${urls.map((v,i)=>`<a data-lang="${href(v)}" href="${href(v)}" hreflang="${langs[i]}" lang="${langs[i]}"${i===index?' aria-current="page"':''}>${labels[i]}</a>`).join('')}</nav>
</div></header>
<main class="wrap">
  <div class="hero">
    <div><p class="kicker">${w.badge} · ${t('336 charts','336 个端点','336 個端點')} · v${data.version}</p>
      <h1>${w.title}</h1>
      <p>${w.description}</p></div>
    <div class="target">${dial}<div><span>${w.date}</span><strong>2025-08-09</strong>
      <p>12:00 UTC+08:00</p><p>${t('Leap month 6 · day 16','农历闰六月十六','農曆閏六月十六')}</p>
    </div></div>
  </div>
  <noscript><p class="fixed">${t('The four tables below show FPX-103-A. All worked examples and ten cycle differences are available below. Enable JavaScript to browse other rows.',
    '下方四表固定展示 FPX-103-A。页面下方可读六个示例和十项差异。开启 JavaScript 可查询其他记录。',
    '下方四表固定顯示 FPX-103-A。頁面下方列出六個範例與十項差異。啟用 JavaScript 可查詢其他資料列。')}</p></noscript>
  <div class="workspace">${sideBar(w,data)}${report(w,data)}</div>
  <p class="local">${t('Use public sample IDs only. All four tables work offline. This page sends no queries and stores no selections. Copied links include the public ID and row settings.',
    '仅查公开合成编号。四表均可离线使用，不发送查询，不保存选择。复制的链接含公开编号与选项。',
    '僅供查詢公開合成編號。四表皆可離線使用，不傳送查詢，也不儲存選項。複製的連結含公開編號及選項。')} <a href="#sources">${w.source}</a></p>
  ${catalogue(w,data,site,url)}
</main>
<script type="application/json" id="timing-index">${json}</script>
<script>${js}</script>
</body></html>
`
}

export async function buildTimingDataSite(out,root=base) {
  const site=root.endsWith('/')?root:root+'/'
  const urls=prefixes.map(prefix=>site+prefix+'timing-data/')
  const [index,css,bundle]=await Promise.all([
    source('compact.json'),source('style.css'),build({
      absWorkingDir:home,entryPoints:['web/timing-data/client.mjs'],write:false,bundle:true,
      minify:true,format:'iife',platform:'browser',target:'es2022',charset:'utf8',legalComments:'inline',
    }),
  ])
  if (digest(index,'hex')!=='fbab1c19b5976462440309896bb1e4155597e8ab70f7b33b7cf504cd9ecad295')
    throw Error('Unexpected timing index. Check scripts/timing-data-index.mjs against the pinned release.')
  const data=JSON.parse(index), json=scriptJSON(data)
  const js=bundle.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')
  for (const [i,lang] of langs.entries()) {
    const w=words(lang), folder=resolve(out,prefixes[i]+'timing-data')
    const html=document(w,site,urls,data,css,js,json)
    if (Buffer.byteLength(html)>1_500_000) throw Error('Timing explorer exceeds its offline page budget.')
    await mkdir(folder,{recursive:true})
    await writeFile(join(folder,'index.html'),html)
    await writeFile(join(folder,'index.md'),markdown(w,data,site,urls[i],urls,labels))
  }
  return urls
}

