// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { pathToFileURL } from 'node:url'
import { prefix, esc } from '../web/datasets/model.mjs'
import { buildReader } from './compare-site.mjs'
import { editions, markdown, page } from './repeated-time-site.mjs'
import { root, stem, version, digest, location } from './repeated-study.mjs'

const manifest = (files) => Object.keys(files).sort().map(name=>digest(files[name])+'  '+name+'\n').join('')
const from = name => readFileSync(new URL('../experiments/repeated-time/'+name,import.meta.url))
const reports = editions.slice(0,3)
export function dataFiles() {
  const data = {}
  const names = ['summary.json','source.json','checks.json','comparison.csv','devkit.json','README.md']
  for (const key of ['comparisons','readings','windows','reference']) {
    names.push(key+'.csv',key+'.parquet')
    if (key !== 'reference') names.push(key+'.jsonl')
  }
  for (const f of names) data[f] = readFileSync(new URL(f,location))
  data['NOTICE.md'] = from('NOTICE.md')
  data.SHA256SUMS = manifest(data)
  assert.equal(Object.keys(data).length,19)
  return data
}
function contents() {
  const entry = t => `<a href="guide/${t.code}.html" hreflang="${t.code}" lang="${t.code}"><b>${esc(t.language)}</b>${esc(t.link)} ↗</a>`
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="referrer" content="no-referrer"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>FatePal · Repeated Birth Times · ${version}</title><link rel="canonical" href="${root}repeated-time/">
<style>body{max-width:980px;color:#12463f;background:#f4f4ec;margin:auto;padding:4vw;font:16px/1.55 system-ui}h1{font:500 clamp(2.5rem,5vw,4rem)/1.16 Georgia,serif;margin:1rem 0}
nav{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,255px),1fr));gap:14px;margin:30px 0}a{color:inherit}nav a{background:#fffefa;text-decoration:none;padding:20px;border:1px solid #c8d5cc;border-radius:14px}
nav a:hover,nav a:focus{outline:2px solid #136757}b{display:block;margin-bottom:.45em;font-size:1.1rem}</style>
</head><body><main>FatePal · ${version}<h1>Repeated birth times</h1>
<p>24 dates · 1,320 repeated minutes · 39 chapters</p>
<nav>${editions.map(entry).join('')}</nav>
<p><a href="README.md">README</a> · <a href="data/README.md">Data</a> · <a href="NOTICE.md">Credit</a> · <a href="SHA256SUMS">SHA256SUMS</a></p>
</main></body></html>
`
}
export function offlineReader(html,t) {
  const guide = 'id="repeat-guide" href="'+t.page+'"'
  assert.ok(html.includes(guide))
  let next = html.replace(guide, 'id="repeat-guide" href="../guide/'+t.code+'.html"')
  for (const l of reports.filter(x=>x.code!==t.code)) {
    const online = 'hreflang="'+l.code+'" href="'+root+prefix(l.code)+'compare/"'
    const nav = '<a lang="'+l.code+'" '+online
    assert.ok(next.includes(nav))
    next = next.replace(nav,'<a lang="'+l.code+'" hreflang="'+l.code+'" href="'+l.code+'.html"')
  }
  assert.equal(next.split('<script>').at(-1),html.split('<script>').at(-1))
  return next
}
export async function kitFiles() {
  const files = { 'index.html':contents(), LICENSE:readFileSync(new URL('../LICENSE',import.meta.url)) }
  for (const name of ['README.md','CITATION.cff','NOTICE.md','show.py','check.py','check_devkit.py']) files[name]=from(name)
  for (const [name,value] of Object.entries(dataFiles())) files['data/'+name]=value
  for (const t of editions) {
    files['guide/'+t.code+'.html']=page(t,true)
    files['guide/'+t.code+'.md']=markdown(t)
  }
  const scratch = mkdtempSync(join(tmpdir(),'fatepal-readers-'))
  try {
    await buildReader(scratch+'/',root)
    for (const t of reports) {
      const body = readFileSync(join(scratch,prefix(t.code),'compare/index.html'),'utf8')
      files['reports/'+t.code+'.html']=offlineReader(body,t)
    }
  } finally { rmSync(scratch,{recursive:true,force:true}) }
  files.SHA256SUMS = manifest(files)
  return files
}
export async function assemble(out) {
  const target = join(out,stem)
  const files = await kitFiles()
  mkdirSync(out,{recursive:true})
  mkdirSync(target)
  for (const [name,bytes] of Object.entries(files)) {
    const file = join(target,name)
    mkdirSync(dirname(file),{recursive:true})
    writeFileSync(file,bytes,{flag:'wx'})
  }
  console.log(target,'·',Object.keys(files).length,'files')
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await assemble('dist')
