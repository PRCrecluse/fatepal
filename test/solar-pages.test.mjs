// SPDX-License-Identifier: MIT
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, existsSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { createHash } from 'node:crypto'
import { buildSolarMonths, monthNavigation, monthReferences } from '../scripts/solar-months-site.mjs'
import { home } from '../scripts/solar-months-kit.mjs'
import { locales, messages } from '../src/solar-commands.mjs'
import { pageRoot, langDir, escapeText, publicDates, publicTimes } from '../web/solar-months/model.mjs'

const h=(s,mode='hex')=>createHash('sha256').update(s).digest(mode)
const dir=x=>langDir(x)+'solar-months/'
const url=k=>pageRoot+dir(k)
function privatePage(document){
  const policy=document.match(/Content-Security-Policy" content="([^"]+)"/)[1]
  for(const kind of ['default-src','connect-src','object-src','form-action','base-uri'])
    assert(policy.includes(kind+" 'none'"))
  assert.equal((document.match(/<form\b/g)||[]).length,2)
  for(const block of document.matchAll(/<form\b[^>]*>[\s\S]*?<\/form>/g))
    assert(!/\s(?:name|action|formaction)=/i.test(block[0]))
  const elements=[...document.matchAll(/<(style|script)(?: [^>]*)?>([\s\S]*?)<\/\1>/g)]
  assert.equal(elements.length,4)
  for(const [,tag,body] of elements) {
    const directive=policy.split('; ').find(s=>s.startsWith(tag+'-src '))
    assert(directive.includes("'sha256-"+h(body,'base64')+"'"))
  }
  assert(!/unsafe-inline|<script src=|<iframe|<img src="https?:|<link rel="preconnect"/i.test(document))
}

test('Localized questions and citations are present in static HTML, Markdown and source metadata',async t=>{
  const root=mkdtempSync(join(tmpdir(),'fatepal-solar-test-'))
  t.after(()=>rmSync(root,{recursive:true,force:true}))
  const target=join(root,'site'),kit=join(root,'kit')
  const built=await buildSolarMonths(target,kit)
  assert.deepEqual(new Set(built),new Set(locales.map(url)))
  assert.equal(built.length,12)
  const documented=new Set()
  for (const code of locales){
    const lang=messages(code)
    assert(home().includes('href="'+code+'.html"'))
    assert(monthNavigation().includes('href="'+dir(code)+'"'))
    assert(monthReferences().includes(']('+url(code)+'index.md)'))
    const html=readFileSync(join(target,dir(code),'index.html'),'utf8')
    const md=readFileSync(join(target,dir(code),'index.md'),'utf8')
    const portable=readFileSync(join(kit,code+'.html'),'utf8')
    const archived=readFileSync(join(kit,code+'.md'),'utf8')
    assert.equal(md,archived)
    for(const s of [html,portable]){
      privatePage(s)
      assert(s.includes('<html lang="'+code+'">'))
      assert(s.includes('<link rel="canonical" href="'+url(code)+'">'))
      const ids=[...s.split('<body>')[1].split('<script')[0].matchAll(/ id="([^"]+)"/g)].map(a=>a[1])
      assert.equal(ids.length,new Set(ids).size)
      for(const [,k] of s.split('<body>')[1].split('<script')[0].matchAll(/href="#([^"]+)"/g))assert(ids.includes(k),k)
      for(const k of [...Object.keys(publicDates),...Object.keys(publicTimes),'rows-121','compare','replay-049','FPX-049'])
        assert(ids.includes(k),k)
      assert.equal((s.match(/<link rel="alternate" hreflang=/g)||[]).length,13)
      for(const k of locales)assert(s.includes('hreflang="'+k+'" href="'+url(k)+'"'))
      const ld=JSON.parse(s.match(/<script type="application\/ld\+json">(.+)<\/script>/)[1])
      const [page,app,source,data]=ld['@graph']
      assert.equal(page.name,lang.meta.title+' · FatePal')
      assert.equal(page.description,lang.meta.description)
      assert.equal(app.url,url(code))
      assert.equal(source.version,'1.0.0')
      assert.equal(data.distribution.length,9)
      assert.equal(data['@id'],pageRoot+'solar-months/#data')
      assert.equal(page.hasPart.length,6)
      const visible=s.split('<body>')[1].split('<script')[0]
      for(const q of page.hasPart){
        assert(visible.includes(escapeText(q.name))||visible.includes(q.name))
        assert(md.includes(q.name))
      }
      for(const faq of lang.faq){
        assert(visible.includes(escapeText(faq.a)))
        assert(md.includes(faq.a))
      }
      assert(visible.includes(lang.wall.archive))
      assert(md.includes(lang.wall.archive))
      assert(visible.includes('FPX-049-0130-civil_00'))
      assert(!visible.includes('undefined'))
      documented.add(page.name)
    }
    for(const [,ref] of portable.split('<body>')[1].split('<script')[0].matchAll(/href="(?!https:|data:|#)([^"]+)"/g))
      assert(existsSync(join(kit,ref)),ref)
    for(const route of ['FatePal-Solar-Months-Data-1.0.0.zip','FatePal-Solar-Months-1.0.0.zip']) {
      assert(html.includes(route)&&md.includes(route))
    }
  }
  assert.equal(documented.size,12)
  for(const path of [join(target,dir('en')),join(kit,'data')]){
    const hashes=readFileSync(join(path,'SHA256SUMS'),'utf8').trimEnd().split('\n')
    assert.equal(hashes.length,8)
    for (const line of hashes){
      const [hash,name]=line.split('  ')
      const src=new URL('../experiments/solar-months/'+name,import.meta.url)
      assert.equal(h(readFileSync(src)),hash)
      assert.equal(h(readFileSync(join(path,name))),hash)
    }
  }
})
