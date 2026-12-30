// SPDX-License-Identifier: MIT
import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Script } from 'node:vm'
import { pairFromRepeat } from '../web/repeated-time/link.mjs'
import { study, locate, strip, record, segments, codeOf, offsetText } from '../web/repeated-time/model.mjs'
import { escapeText } from '../web/repeated-time/html.mjs'
import { pack, summary, checks, clocks, signs, digest, read, windows, root, presets, sourceURL } from '../scripts/repeated-study.mjs'
import { buildRepeatedTime, editions, overlap, page, listRows, repeatedNavigation, repeatedReferences } from '../scripts/repeated-time-site.mjs'
import { dataFiles, kitFiles } from '../scripts/repeated-time.mjs'
import { replay } from '../experiments/repeated-time/replay.mjs'

const db = { ...pack(), signs, source:sourceURL }
const jsonl = key => read(key+'.jsonl').trim().split('\n').map(JSON.parse)
const pairs = jsonl('comparisons')
const outputs = jsonl('readings')
const sha = value => createHash('sha256').update(value).digest('base64')
const local = hash => study(db,locate(db,hash,0))
const pairAt = (id,time,profile) => pairs.find(row=>row.id===id && row.time===time && row.profile===profile)
const verify = files => {
  const expected = Object.keys(files).filter(n => n!=='SHA256SUMS').sort()
    .map(n=>digest(files[n])+'  '+n).join('\n')+'\n'
  assert.equal(files.SHA256SUMS,expected)
}

test('two occurrences, two settings and one URL key for every repeated minute',()=>{
  const seen = new Set()
  const instants = new Set()
  const perZone = new Map()
  let row = 0
  for (const event of db.events) {
    assert.equal(event.minutes,event.zone==='Australia/Lord_Howe'?30:60)
    const [hour,sign] = strip(db,event,1)
    const n = perZone.get(event.zone) ?? [0,0,0,0]
    for (const [i,[time]] of event.rows.entries()) {
      n[0]++
      n[1] += Number(hour[i])
      n[2] += Number(sign[i])
      n[3] += Number(hour[i] && sign[i])
      for (const [clock,profile] of clocks.entries()) {
        const url = codeOf(event.id,time,profile)
        const logged = pairFromRepeat(url)
        assert.equal(logged.a.solar,Boolean(clock))
        assert.equal(logged.b.midnight,true)
        assert.deepEqual({...logged.a,offset:logged.b.offset},logged.b)
        assert.equal(logged.zone,event.zone)
        seen.add(url)
        const pair = pairs[row]
        assert.equal(pair.sample,time===event.sample)
        const state = locate(db,url,0)
        assert.equal(state.slot,i)
        const result = record(db,state,root+'repeated-time/'+url)
        for (const [side,c] of result.sides.entries()) {
          const raw = outputs[row*2+side]
          const {instant_based_month_pillar:ref, ...rest} = c
          assert.deepEqual({id:result.id,time,profile,date:event.date,zone:event.zone,...rest},raw)
          instants.add(c.utc)
          assert.equal(ref!==c.pillars.split(' ')[1],['FPX-049','FPX-053'].includes(event.id))
        }
        for (const [language,lang] of ['en','zh'].entries()) {
          const s = study(db,{...state,language})
          assert.deepEqual(s.count,['text','cited','evidence_only'].map(k=>pair[lang+'_'+k]))
          assert.equal(s.flags,pair[lang+'_chapters'])
          assert.equal(result.chapters.map(q=>q[lang]).join(''),s.flags)
          assert.equal(s.fragment(language),url)
          assert.deepEqual(locate(db,s.fragment(1-language),1-language),{...state,language})
        }
        row++
      }
    }
    perZone.set(event.zone,n)
  }
  assert.equal(seen.size,2640)
  assert.equal(instants.size,2040)
  assert.equal(row,summary.count.comparisons)
  assert.deepEqual([...perZone.values()],[[240,160,102,102],[240,148,122,121],[240,180,158,156],
    [240,37,0,0],[120,0,0,0],[240,99,7,0]])
})

test('public links do not parse arbitrary times or private input',()=>{
  const base = presets[0]
  for (const value of [
    '', '#FPX-050', base+' ', base+'\n',base+'?user=1',base+'-00',base+'-40',base+'-01-01',
    base.replace('050','047'),base.replace('050','073'),base.replace('0130','01:30'),
    base.replace('0130','0230'),base.replace('0130','0160'),base.replace('0130','2530'),
    base.replace('solar','other'),base.replace('_00','_23'),'#repeat=FPX-065-0129-civil_00',
    '#repeat=FPX-069-0159-solar_00',base+'%00',base+'<script>',base+'~fr',
  ]) {
    assert.equal(pairFromRepeat(value),null,value)
    assert.equal(locate(db,value,0),null,value)
  }
  assert.equal(pairFromRepeat(base+'~zh'),null)
  for (let i=0;i<39;i++) {
    const url = codeOf('FPX-065','01:45','civil_00',i)
    assert.equal(pairFromRepeat(url).chapter,i)
    assert.equal(locate(db,url,0).chapter,i)
  }
  assert.throws(()=>replay('FPX-065','01:29'), RangeError)
  assert.throws(()=>replay('FPX-073','01:29'), RangeError)
})

test('replay preserves sample fields, solar splits, the half-hour shift and a month disagreement',()=>{
  for (const [id,time] of [['FPX-049','01:00'],['FPX-050','01:30'],['FPX-061','02:50'],
    ['FPX-065','01:45'],['FPX-072','02:53']]) {
    const result = replay(id,time)
    const sameMinute = q=>q.id===id && q.time===time
    assert.deepEqual(result.readings,outputs.filter(sameMinute))
    assert.deepEqual(result.comparisons,pairs.filter(sameMinute))
  }
  const half = local(presets[2])
  assert.deepEqual(half.charts.map(c=>c.utc),['2021-04-03T14:45:00Z','2021-04-03T15:15:00Z'])
  assert.deepEqual(half.charts.map(c=>c.ascendant),[311.1389,317.4312])
  assert.equal(offsetText(half.event.later_offset),'UTC+10:30')
  assert.equal(offsetText(-4),'UTC−04:00')
  const ny = local(presets[0])
  assert.deepEqual(ny.charts.map(c=>c.bazi),['00:50:24','01:50:24'])
  assert.deepEqual(ny.count,[36,39,3])
  assert.deepEqual(local(presets[0]+'~zh').count,[26,29,3])
  assert.equal(ny.flags[4],'E')
  assert.equal(local(presets[0]+'~zh').flags[4],'E')
  const amber = local(presets[3])
  assert.deepEqual(amber.charts.map(c=>c.ref),['己亥','己亥'])
  assert.equal(checks.totals.civil_reference_month+checks.totals.solar_reference_month,480)
  assert.equal(checks.source.winter_2021_utc,'2021-11-07T04:58:46Z')
  const proof = JSON.parse(read('devkit.json'))
  for(const name of ['windows.jsonl','readings.jsonl']) assert.equal(digest(read(name)),proof.files_sha256[name])
  assert.equal(proof.comparisons,1248)
})

test('strip labels and edge minutes describe the same calculations',()=>{
  const ranges = (id,axis) => {
    const event = db.events.find(x=>x.id===id)
    return segments(event,strip(db,event,1)[axis]).map(it=>it.text)
  }
  assert.deepEqual(ranges('FPX-050',0),['01:00–01:39'])
  assert.deepEqual(ranges('FPX-050',1),['01:00–01:22'])
  assert.deepEqual(ranges('FPX-061',0),['02:50–02:59'])
  assert.deepEqual(ranges('FPX-062',0),['02:51–02:59'])
  assert.deepEqual(local(presets[1]).charts.map(c=>c.bazi),['02:00:02','03:00:02'])
  assert.equal(pairAt('FPX-061','02:49','solar_00').pillars,false)
  assert.equal(pairAt('FPX-072','02:52','solar_00').rising,false)
  assert.equal(pairAt('FPX-072','02:53','solar_00').rising,true)
  assert.equal(pairAt('FPX-072','02:53','solar_00').pillars,false)
  assert.deepEqual(ranges('FPX-065',0),[])
  assert.deepEqual(ranges('FPX-065',1),[])
  assert.deepEqual(windows.map(row=>row.id),db.events.map(row=>row.id))
})

test('HTML and Markdown expose the same questions, data, locations and canonical addresses', t=>{
  const dest = mkdtempSync(join(tmpdir(),'fatepal-repeat-check-'))
  t.after(()=>rmSync(dest,{recursive:true,force:true}))
  assert.equal(editions.length,12)
  assert.deepEqual(buildRepeatedTime(dest),editions.map(r=>r.page))
  assert.equal(new Set(editions.map(a=>a.title)).size,12)
  for (const locale of editions) {
    const html = readFileSync(join(dest,locale.dir,'index.html'),'utf8')
    const md = readFileSync(join(dest,locale.dir,'index.md'),'utf8')
    assert.equal(html,page(locale))
    assert.ok(html.includes('rel="canonical" href="'+locale.page+'"'))
    assert.ok(html.includes('type="text/markdown" href="'+locale.page+'index.md"'))
    assert.ok(html.includes('hreflang="x-default" href="'+root+'repeated-time/"'))
    assert.equal((html.match(/<h1>/g)||[]).length,1)
    assert.equal((html.match(/data-chapter="\d+"/g)||[]).length,39)
    assert.ok(repeatedNavigation().includes(locale.dir) && repeatedReferences().includes(locale.page+'index.md'))
    for (const other of editions) {
      assert.ok(html.includes('hreflang="'+other.code+'" href="'+other.page+'"'))
      assert.ok(md.includes(other.page+'index.md'))
    }
    for (const row of [...listRows(locale),...overlap(locale)]) {
      assert.ok(html.includes('href="'+row.hash+'"'))
      assert.ok(md.includes(locale.page+row.hash))
      assert.ok(pairFromRepeat(row.hash))
    }
    const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])
    const [,questions,dataset] = ld['@graph']
    assert.equal(questions.itemListElement.length,5)
    assert.equal(dataset.distribution.length,5)
    for (const distribution of dataset.distribution) {
      const name = distribution.contentUrl.split('/').at(-1)
      assert.equal(digest(readFileSync(join(dest,'repeated-time',name))),distribution.sha256)
    }
    for (const key of ['title','lead','readme','method','scope','caution','rule','explain','q1','a1','q2','a2','q3','a3','q4','a4','q5','a5']) {
      assert.ok(md.includes(locale[key]) && html.includes(escapeText(locale[key])),locale.code+' '+key)
    }
    const policy = html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)[1]
    assert.ok(policy.includes("connect-src 'none'") && !policy.includes("'unsafe-inline'"))
    for (const [,code] of html.matchAll(/<(?:script|style)[^>]*>([\s\S]*?)<\/(?:script|style)>/g)) {
      assert.ok(policy.includes("'sha256-"+sha(code)+"'"))
    }
    const js = html.match(/<script>([\s\S]*?)<\/script>/)[1]
    new Script(js)
    assert.doesNotMatch(js,/localStorage|sessionStorage|document\.cookie|sendBeacon|\bfetch\s*\(/)
  }
})

test('offline kit is checksummed, opens local reports and retains the license notices',async ()=>{
  const files = await kitFiles()
  assert.equal(Object.keys(files).length,55)
  verify(files)
  const data = dataFiles()
  verify(data)
  for (const [name,body] of Object.entries(data)) assert.deepEqual(files['data/'+name],body)
  for (const locale of editions) {
    const reader = files['guide/'+locale.code+'.html']
    assert.ok(reader.includes('../reports/en.html'))
    assert.ok(reader.includes('../reports/'+(locale.code==='zh-TW'?'zh-TW':'zh-CN')+'.html'))
    if (locale.reports.some(q=>q.code===locale.code)) {
      const html = files['reports/'+locale.code+'.html']
      assert.ok(html.includes('id="repeat-guide" href="../guide/'+locale.code+'.html"'))
      assert.ok(html.includes('id="licenses"'))
    }
  }
})
