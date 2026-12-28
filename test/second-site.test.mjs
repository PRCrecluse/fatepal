import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdtempSync,readFileSync,rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { buildSecondSite } from '../scripts/second-site.mjs'
import { appVersion } from '../src/index.mjs'
import { baziSecond,baziMinute } from '../src/bazi-second.mjs'
import {
  parseInput,parseOffset,preset,evaluate,offsetText,exportData,differences,zoneSlots,
  selected,reference,samples,languages,prefixes,fields,
} from '../web/birth-seconds/model.mjs'
import { words } from '../web/birth-seconds/words.mjs'
import { result,comparison,checkpoints,runTable,allTable,rawData } from '../web/birth-seconds/result.mjs'
import { choices } from '../web/birth-seconds/input.mjs'

const eq = assert.deepStrictEqual
const strings = (x) => Object.fromEntries(fields.map((k) =>
  [k,k === 'offset' ? offsetText(x.offset) : String(x[k] ?? '')]))

test('a recorded second survives expanding the minute and looking at a different candidate', () => {
  const req = preset('exact')
  const single = evaluate(req), d = evaluate(req,true)
  eq(single.report,baziSecond(req.input))
  eq(selected(d),single.report.sample)
  eq(d.report.input.time,'09:37')
  eq(d.request.input.time,'09:37:01')
  d.pin = 31
  d.compare = 0
  const out = exportData(d)
  eq([out.recordedInput.time,out.selectedSecond,out.comparisonSecond],['09:37:01',31,0])
  eq(out.result.samples[31].onset.startDate,'2002-12-17 07:37:31')
  eq(differences(reference(d),selected(d)),{ seconds:31,nominal:-7169,pillars:[] })
  d.compare = 31
  eq(reference(d),null)
  eq(selected(evaluate(req)),single.report.sample)
})

test('input format sets the precision. UTC zero, fold choices and missing values are distinct', () => {
  const v = strings(preset('hour').input)
  for (const x of ['0','+00:00','UTC+00:00']) eq(parseOffset(x),0)
  for (const x of ['-00:00','','0.01','+05:41:16','14.5','-12:01','Z','1e1','+08:60']) eq(parseOffset(x),null)
  for (const x of ['+05:45','UTC+05:45','5.75']) eq(parseOffset(x),5.75)
  for (const [key,value] of [['date','2023-02-29'],['time','24:00'],['time','01:30:60'],['time','01:30:00Z'],
    ['time',''],['longitude','181'],['latitude','-90'],['solar',''],['midnight',''],['gender',''],['offset','']]) {
    assert.throws(() => parseInput({ ...v,[key]:value }),{ key })
  }
  const x = strings(preset('fold-a').input)
  assert.throws(() => parseInput({ ...x,offset:'' }),(err) =>
    err.key === 'offset' && err.code === 'choose' && err.slots[0].candidates.length === 2)
  assert.throws(() => evaluate({input:parseInput({ ...x,offset:'11' })}),{ code:'mismatch' })
  assert.throws(() => zoneSlots({ ...x,timeZone:'<script>' }),{ code:'zone' })
  assert.throws(() => preset('__proto__'))
})

test('whole-minute time zone checks support half-hour folds and sub-minute changes', () => {
  const zones = (id) => zoneSlots(preset(id).input)
  eq(zones('gap')[0].candidates,[])
  assert.throws(() => parseInput({ ...strings(preset('gap').input),offset:'' }),{ code:'gap',key:'time' })
  assert.throws(() => parseInput({ ...strings(preset('history').input),time:'23:48:43',offset:'' }),
    { code:'unsupported',key:'timeZone' })
  eq(zones('half-hour')[0].candidates.map((x) => x.offset),['+11:00','+10:30'])
  eq(zones('fold-a')[0].candidates.map((x) => [x.utc,x.end]),[
    ['2022-04-02T13:33:00Z','2022-04-02T13:33:59Z'],
    ['2022-04-02T14:33:00Z','2022-04-02T14:33:59Z'],
  ])
  const historical = zones('history')
  eq(historical.map((x) => [x.from,x.through,x.candidates.map((c) => c.supported)]),
    [[0,43,[false]],[44,59,[false,true]]])
  const html = choices(words('en'),historical)
  assert.match(html,/\+05:41:16/)
  assert.doesNotMatch(html,/data-use="\+05:41:16"/)
  assert.match(html,/data-use="\+05:30"/)
})

test('receipt comparisons do not assign an onset to withheld or unresolved clocks', () => {
  for (const id of ['gap','new-york','solar-clock']) {
    const d = evaluate(preset(id))
    eq(selected(d).onset,null)
    eq(differences(reference(d),selected(d)).nominal,null)
    for (const lang of languages) {
      const w = words(lang)
      const html = result(w,d,true)
      assert.ok(html.includes(selected(d).reason))
      assert.doesNotMatch(html,/id="nominal"|id="remainder"/)
      eq(JSON.parse(rawData(d)).reason,selected(d).reason)
    }
  }
  const s = evaluate(preset('spring'))
  eq(differences(reference(s),selected(s)),{ seconds:1,nominal:1,pillars:['year','month'] })
  eq(checkpoints(words('en'),s).rows[7].at(-1),0)
  const d = evaluate(preset('fold-a'))
  eq([reference(d).onset.startAge,selected(d).onset.startAge],[1,0])
  eq(differences(reference(d),selected(d)).nominal,-3599)
  assert.match(result(words('en'),d,true),/2023 \/ 1 → 2022 \/ 0/)
  assert.match(result(words('en'),evaluate(preset('hour')),true),/64848 → 64847/)
})

test('all twelve controls send the published input values unchanged to the correct core', () => {
  eq(samples.length,12)
  for (const id of samples) {
    const req = preset(id), d = evaluate(req)
    eq(parseInput(strings(req.input)),req.input)
    eq(d.report,req.input.time.length === 5 ? baziMinute(req.input) : baziSecond(req.input))
    for (const lang of languages) {
      const w = words(lang), page = result(w,d,true)
      assert.doesNotMatch(page,/undefined|NaN|\[object Object\]/)
      assert.ok(page.includes(comparison(w,d)))
      eq((page.match(/data-second="/g) ?? []).length,d.report.runs ? 60 : 0)
      if (d.report.runs) {
        eq(allTable(w,d).rows.length,60)
        eq(runTable(w,d).rows.length,d.report.runs.length)
        eq((page.match(/aria-checked="true"/g) ?? []).length,1)
        eq((page.match(/role="radio"/g) ?? []).length,60)
      }
    }
  }
})

test('deterministic trilingual pages include CSP hashes, full static records and real anchors', async () => {
  const dir = mkdtempSync(join(tmpdir(),'seconds-site-'))
  try {
    const base = 'https://example.org/charts/'
    const urls = await buildSecondSite(join(dir,'a'),base)
    eq(await buildSecondSite(join(dir,'b'),base),urls)
    eq(urls,prefixes.map((p) => base+p+'birth-seconds/'))
    for (const [i,prefix] of prefixes.entries()) {
      const pair = (f) => {
        const load = (k) => readFileSync(join(dir,k,prefix,'birth-seconds',f),'utf8')
        const a = load('a')
        eq(a,load('b'))
        return a
      }
      const html = pair('index.html'), md = pair('index.md')
      const tags = [...html.matchAll(/<(style|script)[^>]*>([\s\S]*?)<\/\1>/gi)]
      const csp = html.match(/Content-Security-Policy" content="([^"]+)"/)[1]
      eq(tags.length,3)
      for (const [,tag,text] of tags) {
        const sha = createHash('sha256').update(text).digest('base64')
        const rule = csp.split(';').find((s) => s.trim().startsWith(tag + '-src'))
        assert.ok(rule.includes("'sha256-" + sha + "'"))
      }
      assert.ok(csp.includes("connect-src 'none'") && csp.includes("form-action 'none'"))
      assert.doesNotMatch(csp,/unsafe-|https:/)
      const data = JSON.parse(tags[0][2])
      eq([data.url,data.inLanguage,data.softwareVersion],[urls[i],languages[i],appVersion])
      const body = html.split('<body>')[1].split('<script>')[0]
      const ids = [...body.matchAll(/ id="([^"]+)"/g)].map((m) => m[1])
      eq(new Set(ids).size,ids.length)
      eq(body.match(/<h1>/g).length,1)
      eq(body.match(/class="tick /g).length,60)
      const rows = body.split('class="records"')[1].split('</table>')[0]
      eq(rows.match(/scope="row"/g).length,60)
      assert.doesNotMatch(body,/<(?:script|img|iframe|object)\b|\bon(?:click|input|submit)=/i)
      for (const id of samples) {
        assert.ok(ids.includes(id),id)
        assert.ok(md.includes(urls[i]+'#'+id))
      }
      for (const v of [...urls,'1,945,439','2002-12-17','2023-01-01 00:33:14','2022-12-31 23:33:15',
        '16:13:08','PILLAR_TERM_BOUNDARY_MISMATCH','20,160','19,920','OpenFate Engineering','CC BY 4.0']) {
        assert.ok(body.includes(v) && md.includes(v),v)
      }
    }
  } finally {
    rmSync(dir,{ recursive:true,force:true })
  }
})
