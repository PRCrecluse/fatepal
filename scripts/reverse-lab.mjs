// MIT. Three self-contained readers. The only runtime calculation is the shipped reversePillars API.
import { indexLink } from '../web/pillar-index/links.mjs'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import { reversePillars, version } from '../experiments/pillar-reverse/index.mjs'
import { appVersion, project, attribution } from '../src/index.mjs'
import { body, markdown } from '../web/reverse-lab/render.mjs'
import { esc } from '../web/reverse-lab/report.mjs'
import { editions, languages, words } from '../web/reverse-lab/words.mjs'

const repo = fileURLToPath(new URL('../',import.meta.url))
const read = key => readFileSync(join(repo,key),'utf8').replaceAll('\r\n','\n')
const article = 'experiments/pillar-reverse'
const source = project + '/tree/main/' + article
const blob = project + '/blob/main/'
const upstream = 'https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L138-L184'
const sha = text => "'sha256-" + createHash('sha256').update(text).digest('base64') + "'"
const json = value => JSON.stringify(value).replaceAll('<','\\u003c')
const library = [
  'LICENSE', 'vendor/fatepal/LICENSE', 'vendor/openfate/LICENSE',
  'vendor/openfate/DATASET-LICENSE.md','vendor/openfate/astrology-licenses.txt',
  'vendor/openfate/ziwei-engine/NOTICE.md', 'vendor/openfate/astrology-engine/NOTICE.md',
  'vendor/openfate/ziwei-engine/vendor/iztro/LICENSE', 'experiments/window/NOTICE.md',
  ...['lunar-lite','lunar-typescript','dayjs','i18next','lunar-javascript','opencc-js','@openfate/bazi-engine']
    .map(name => 'node_modules/'+name+'/LICENSE'),
  'node_modules/opencc-js/THIRD_PARTY_LICENSES.md','node_modules/opencc-js/LICENSES/Apache-2.0.txt',
]
function examples() {
  const data = JSON.parse(read(article + '/observations.json'))
  assert.equal(data.version, version)
  const { year, apparent, fold, apparentFold, gap } = data.examples
  const civil = reversePillars({...apparent.query,solar:false})
  assert.deepEqual(civil.matches,year.matches)
  assert.deepEqual(civil.probe,year.probe)
  assert.deepEqual(reversePillars(apparent.query).matches,apparent.matches)
  assert.deepEqual(data.hourly, ['1995-06-15T09:00','1995-06-15T10:00'])
  assert.equal(civil.coverage.matchingMinutes,120)
  assert.deepEqual([civil,apparent].map(r=>[r.matches[0].first.local,r.matches[0].last.local]),[
    ['1995-06-15T09:00','1995-06-15T10:59'],['1995-06-15T09:01','1995-06-15T11:00'],
  ])
  assert.equal(apparent.probe.candidates[0].baziClock,'1995-06-15T09:36:44')
  assert.deepEqual([fold,apparentFold].map(r=>[r.coverage.matchingMinutes,r.coverage.matchingInstants]),
    [[120,180],[100,120]])
  assert.deepEqual(apparentFold.probe.candidates.map(c=>c.match),[false,true])
  assert.deepEqual(apparentFold.probe.candidates.map(c=>[c.utc,c.baziClock,c.pillars.split(' ').at(-1)]),[
    ['2024-11-03T05:30:00Z','2024-11-03T00:50:27','戊子'],['2024-11-03T06:30:00Z','2024-11-03T01:50:27','己丑'],
  ])
  assert.equal(gap.probe.status,'gap')
  // Reference tables quote the checked-in public observations. Live zone rules come from the reader's Intl.
  const reference = {civil,apparent,apparentFold}
  const presets = Object.fromEntries(Object.entries({...data.examples,civil}).map(([k,r])=>[k,r.query]))
  return {reference,presets}
}
// Build the local explanation and both runnable controls from the same verified inputs.
// Regional assumptions are confined to that edition. The common sample stays the same.
function localExample(region, queries) {
  if (!region) return null
  const table = [region.columns]
  const calls = []
  const label = value => region.showDates ? value.slice(5).replace('T',' ') : value.slice(11)
  for (const { key, change, expected, signature, label:rowLabel } of region.rows) {
    assert(!Object.hasOwn(queries,key) && /^[a-z][A-Za-z0-9]+$/.test(key))
    const q = { ...region.query, ...change }
    const report = reversePillars(q)
    const c = report.coverage
    if (signature) {
      // A skipped span has no matching endpoints. A fold can have two independent tracks.
      const spans = report.matches.map(m=>[m.first.local,m.last.local,m.minutes,Math.round(m.offset*3600)])
      const probes = report.probe?.candidates.map(p=>[p.offsetSeconds,p.utc,p.baziClock,p.pillars,p.match]) ?? null
      assert.deepEqual([report.status,c.matchingMinutes,c.matchingInstants,c.gapMinutes,c.foldMinutes,spans,probes],signature,key)
    } else {
      assert.equal(report.status,'matched')
      assert.equal(report.matches.length,1)
      assert.equal(report.probe.candidates.length,1)
      const { first,last,minutes } = report.matches[0], hit = report.probe.candidates[0]
      assert.deepEqual([first.local,last.local,minutes,hit.offsetSeconds,hit.baziClock,hit.pillars,hit.match],expected,key)
      assert.equal(c.matchingMinutes,minutes)
      assert.equal(c.matchingInstants,minutes)
    }
    queries[key] = q
    if (region.counts) {
      const values = region.counts.map(field=>c[field])
      assert(values.length===2 && values.every(Number.isSafeInteger))
      table.push([rowLabel,...values])
    } else {
      assert.equal(report.matches.length,1)
      const { first,last } = report.matches[0]
      table.push([rowLabel,label(first.local),label(last.local)])
    }
    calls.push("node experiments/pillar-reverse/run.mjs <<'JSON'\n"+JSON.stringify(q,null,2)+"\nJSON")
  }
  return { ...region, table, shell:calls.join('\n\n') }
}
async function bundle(entry) {
  const built = await build({
    absWorkingDir:repo,entryPoints:['web/reverse-lab/'+entry+'.mjs'],
    bundle:true,write:false,platform:'browser',format:'iife',target:'es2022',
    charset:'utf8',legalComments:'inline',minify:true,
    ...(entry==='client'?{globalName:'ReverseClient'}:{}),
    define:{'process.versions.tz':'null'},
  })
  assert.equal(built.outputFiles.length,1)
  return built.outputFiles[0].text.replaceAll('\r\n','\n')
}

export async function buildReverseLab(out,root='https://prcrecluse.github.io/fatepal/') {
  const base = root.endsWith('/') ? root : root+'/'
  const urls = editions.map(([,folder])=>base+folder+'reverse-bazi/')
  assert.equal(new Set(urls).size,editions.length)
  assert.equal(new Set(languages.map(x=>x.lang)).size,editions.length)
  const {reference,presets} = examples()
  const css=read('web/reverse-lab/style.css')
  const worker=await bundle('worker')
  const client=await bundle('client')
  const notices=library.map(name=>name+'\n'+read(name)).join('\n\n')+
    '\n\n@openfate/true-solar-time 4.0.2 · MIT, OpenFate Engineering\nhttps://github.com/openfate-ai/true-solar-time'
  const contributors='FatePal Chart Lab ' + appVersion +
    ' · OpenFate Engineering / OpenFate · BaZi Engine 2.2.0 · True Solar Time 4.0.2 · 6tail / lunar-javascript 1.7.7'
  const documents = editions.map(([lang,folder],i)=>{
    const edition=languages[i], home=base+(edition.home ?? ''), t=words(i), url=urls[i]
    // The main chart app selects a language by fragment. Only window pages have locale directories.
    const chartHome=base+'#lang='+ (edition.chartLanguage ?? 'en')
    const queries={...presets}
    const local=localExample(edition.region,queries)
    const links=[
      [source,t.source+' · reversePillars'],[blob+article+'/observations.json',t.publicExamples],
      ...(local ? [[blob+'README.'+lang+'.md',local.guide]] : []),
      [upstream,'OpenFate MCP 0.8.0'],[blob+'NOTICE.md','FatePal · NOTICE'],
      [blob+'LICENSE','MIT'],[attribution.license,'CC BY 4.0'],
    ]
    const ld=json({
      '@context':'https://schema.org','@type':'WebApplication',
      name:t.heading,description:t.description,url,inLanguage:lang,
      applicationCategory:'EducationalApplication',operatingSystem:'Any',
      author:{'@type':'Organization',name:'FatePal',url:'https://fatepal.ai/'},
      isPartOf:{'@type':'WebSite',name:'FatePal Chart Lab',url:base},
      isAccessibleForFree:true,softwareVersion:appVersion,license:blob+'LICENSE',
      citation:[upstream,blob+article+'/observations.json',...(local?[blob+'README.'+lang+'.md']:[])],
    })
    const script=`(()=>{${client}\nReverseClient.start(${json(t)},${json(queries)},${json(worker)})})()`
    assert(!/<\/script/i.test(script))
    const policy = `default-src 'none'; base-uri 'none'; form-action 'none'; object-src 'none'; connect-src 'none'; worker-src blob:; script-src ${sha(ld)} ${sha(script)}; style-src ${sha(css)}`
    const ctx={indexLink:indexLink(base,lang),i,t,urls,home,chartHome,homeLabel:edition.homeLabel,source,reference,links,contributors,notices,local}
    const html=`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${policy}">
<meta name="referrer" content="no-referrer"><meta name="theme-color" content="#103d35">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${esc(url)}">
${urls.map((u,k)=>`<link rel="alternate" hreflang="${editions[k][0]}" href="${esc(u)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${esc(urls[0])}">
<link rel="alternate" type="text/markdown" href="${esc(url)}index.md">
<meta property="og:type" content="website"><meta property="og:site_name" content="FatePal Chart Lab">
<meta property="og:locale" content="${edition.og}"><meta property="og:url" content="${esc(url)}">
<meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}">
<style>${css}</style><script type="application/ld+json">${ld}</script>
</head><body>${body(ctx)}
<script>${script}</script></body></html>
`
    return {dir:resolve(out,folder,'reverse-bazi'),html,md:markdown(ctx)}
  })
  for (const {dir,html,md} of documents) {
    mkdirSync(dir,{recursive:true})
    writeFileSync(join(dir,'index.html'),html)
    writeFileSync(join(dir,'index.md'),md)
  }
  return urls
}
