// SPDX-License-Identifier: MIT
// Assemble a browser and CLI edition. All calculation inputs are local.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { pathToFileURL } from 'node:url'
import { tmpdir } from 'node:os'
import { buildSolarMonths } from './solar-months-site.mjs'
import { messages, locales } from '../src/solar-commands.mjs'
import { locales as editions } from '../web/datasets/model.mjs'
import { escapeText as h } from '../web/solar-months/model.mjs'

export const kitName='FatePal-Solar-Months-1.0.0'
const study='experiments/solar-months/'
const examples='leap year supplied dhaka santiago fold gap liqiu qingming'.split(' ')
const modules='calendar-file cli commands month-edges months report-format'.split(' ')
const css=`
*{box-sizing:border-box;min-width:0}
:root{background:#faf8f0;color:#123934;font:100%/1.55 system-ui,sans-serif;-webkit-text-size-adjust:100%}
body{max-width:1088px;margin:auto;padding:0 clamp(16px,5vw,48px) 42px;overflow-wrap:anywhere}
header,footer,nav{display:flex;align-items:center;flex-wrap:wrap;gap:10px 24px}
header,footer{justify-content:space-between;padding-block:22px}
header{border-bottom:1px solid #9fbab3}
header b{font-size:1.28rem;letter-spacing:-.045em}
header span,footer small,.caption{color:#46625b}
h1{font:normal clamp(2.65rem,7vw,4.6rem)/1.04 Georgia,serif;color:#123e37;margin:.26em 0 .35em;letter-spacing:-.04em}
p{max-width:66ch;margin:0}
a{color:#075e53;text-underline-offset:.17em}
.caption{font-size:.92rem}
.kicker{font-size:.85rem;letter-spacing:.09em;text-transform:uppercase;font-weight:700;color:#a03d1e;margin-top:36px}
ol{list-style:none;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:32px 0 24px}
li{display:grid;grid-template-rows:1fr auto;background:#fffefa;border:1px solid #c1d2c8;border-radius:15px}
li>a{padding:18px;text-decoration:none;display:block}
li>a:hover{background:#e9f2eb;border-radius:14px 14px 0 0}
li span{float:right;font-size:1.24rem;color:#a03d1e}
li b{font-size:1.12rem}
li p{color:#173934;font-size:.97rem;margin-top:9px}
li nav{padding:0 18px 6px;gap:8px 15px;font-size:.875rem}
nav a{display:inline-block;padding-block:11px}
a:focus-visible{outline:3px solid #ab4e24;outline-offset:2px}
footer{border-top:1px solid #9fbab3}
@media(max-width:850px){ol{grid-template-columns:1fr 1fr}}
@media(max-width:570px){ol{grid-template-columns:1fr}}
`.trim()
const sha=(s,kind='hex')=>createHash('sha256').update(s).digest(kind)
export function home(){
  const entries=editions.map(({code,L})=>{
    const t=messages(code)
    return `<li lang="${code}"><a href="${code}.html"><span aria-hidden="true">↗</span><b>${h(L.language)}</b>
      <p>${h(t.meta.title)}</p></a>
      <nav aria-label="${h(L.language)}"><a href="${code}.html#ny">${h(t.meta.minuteNav)}</a>
      <a href="${code}.md" aria-label="${h(t.links.mirror)}">Markdown</a></nav></li>`
  }).join('\n')
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; base-uri 'none'; form-action 'none'; style-src 'sha256-${sha(css,'base64')}'">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="no-referrer">
<title>FatePal Solar Months · Offline calendar and reading</title>
<style>${css}</style>
</head>
<body>
<header><b>FatePal</b><span>BaZi · <span lang="zh">八字</span> · 1.0.0</span></header>
<main><p class="kicker">1901 – 2098 · 12 editions</p><h1>Solar months</h1>
<p>Build a calendar, compare two readings or check the second when a month changes. Choose a language to begin.</p>
<p class="caption">The calculator works offline. External references require a connection. Review files for personal details before sharing.</p>
<ol>${entries}</ol></main>
<footer><nav aria-label="Files"><a href="README.md">Method &amp; CLI</a>
<a href="data/boundaries.csv">2,377 boundaries</a><a href="data/recheck.csv">5,280 replays</a>
<a href="NOTICE.md">Credits</a><a href="LICENSE">MIT</a><a href="CITATION.cff">Cite</a>
<a href="SHA256SUMS">SHA-256</a></nav><small>FatePal contributors · Data &amp; prompts CC BY 4.0</small></footer>
</body>
</html>
`
}

function files(root,prefix=''){
  return readdirSync(join(root,prefix),{withFileTypes:true}).flatMap(entry=>{
    const path=prefix+entry.name
    assert(!entry.isSymbolicLink())
    return entry.isDirectory()?files(root,path+'/'):[path]
  })
}
export async function buildKit(out){
  const temp=mkdtempSync(join(tmpdir(),'fatepal-months-'))
  const dest=join(out,kitName)
  mkdirSync(out,{recursive:true})
  mkdirSync(dest)
  const save=(name,bytes)=>{
    const path=join(dest,name)
    mkdirSync(dirname(path),{recursive:true})
    writeFileSync(path,bytes,{flag:'wx'})
  }
  const copy=(source,name=source)=>save(name,readFileSync(new URL('../'+source,import.meta.url)))
  try{await buildSolarMonths(temp,dest)}
  finally{rmSync(temp,{force:true,recursive:true})}
  save('index.html',home())
  for(const n of modules)copy('src/solar-'+n+'.mjs')
  for(const n of locales)copy('web/solar-months/i18n/'+n+'.json')
  for(const k of examples)copy(study+'examples/'+k+'.json')
  for(const path of ['LICENSE','experiments/pillars/rules.mjs','vendor/fatepal/civil-time.mjs'])copy(path)
  for(const n of ['README.md','NOTICE.md','CITATION.cff'])copy(study+n,n)
  const paths=files(dest).sort()
  assert.equal(paths.length,67)
  save('SHA256SUMS',paths.map(p=>sha(readFileSync(join(dest,p)))+'  '+p+'\n').join(''))
  return dest
}
if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href)
  console.log(await buildKit('dist'))
