// node --test test/transit-aspects.test.mjs test/transit-site.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { join } from 'node:path'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { appVersion } from '../src/index.mjs'
import { buildTransitSite } from '../scripts/transit-site.mjs'
import { advance, evaluate, FieldError, initialFilters, languages, matchingRows, natalPoints, offsetText,
  parseBirth, parseOffset, parseQuery, prefixes, preset, samples, transitAngles, transitBodies,
  viewIds, zoneSlots } from '../web/transit-aspects/model.mjs'
import { deg, result, listView, proof, feature } from '../web/transit-aspects/result.mjs'
import { editor, periodEditor } from '../web/transit-aspects/input.mjs'
import { words } from '../web/transit-aspects/words.mjs'
const eq = assert.deepEqual
const read = (p) => readFileSync(p,'utf8')
const form = (x) => Object.fromEntries(Object.entries(x).map(([k,v]) => [k,String(v)]))
const field = (key,code,n = 0) => (e) =>
  e instanceof FieldError && e.key === key && e.code === code && e.slots.length === n
const sample = (id) => evaluate(preset(id))

test('recorded birth minutes, target seconds, named zones and zero stay explicit', () => {
  for (const [s,n] of [['0',0], ['+00:00',0], ['UTC+5:45',5.75], ['−03:30',-3.5], ['-12',-12], ['+14:00',14]]) {
    eq(parseOffset(s),n)
    eq(parseOffset(offsetText(n)),n)
  }
  for (const s of ['','UTC','-00:00','0x8','-12:01','+14:01','5.333','5:60']) eq(parseOffset(s),null)
  for (const id of samples) {
    const p = preset(id)
    eq(parseBirth(form(p.a),'a'),p.a)
    eq(parseQuery(form(p.query)),p.query)
  }
  const p = preset('same')
  eq(parseQuery({ ...form(p.query),offset:'0',orb:'0' }),{ ...p.query,offset:0,orb:0 })
  const birth = form(p.a)
  for (const [key,value,code] of [
    ['date','1900-12-31','birthDate'], ['time','','birthTime'], ['time','09:37:01','birthTime'],
    ['offset','','offset'], ['longitude','','longitude'], ['latitude','90','latitude'],
  ]) assert.throws(() => parseBirth({ ...birth,[key]:value },'b'),field('b-' + key,code))
  for (const [key,value,code] of [
    ['date','1900-02-29','targetDate'], ['date','2100-01-01','targetDate'], ['time','24:00','targetTime'],
    ['time','23:59:60','targetTime'], ['time','','targetTime'], ['orb','','orb'], ['orb','12.1','orb'],
    ['orb','-0.01','orb'], ['orb','1e3','orb'], ['timeZone','invalid','zone'],
  ]) assert.throws(() => parseQuery({ ...form(p.query),[key]:value }),field('q-' + key,code))
})

test('a step on a wall clock preserves the offset and rechecks the new label', () => {
  const q = preset('new-york-a').query
  eq(zoneSlots(form(q),'q').map((v) => v.offset),['-04:00','-05:00'])
  assert.throws(() => parseQuery({ ...form(q),offset:'' }),field('q-offset','fold',2))
  const next = advance(q,3600)
  eq([next.time,next.offset],['02:30',-4])
  assert.throws(() => parseQuery(form(next)),field('q-offset','mismatch',1))
  assert.throws(() => parseQuery({ ...form(next),date:'2021-03-14' }),field('q-time','gap'))
  const a = { date:'2000-02-28',time:'23:59',offset:0,orb:6 }
  eq(advance(a,60),{ ...a,date:'2000-02-29',time:'00:00' })
  eq(advance(a,1).time,'23:59:01')
  eq(advance(preset('edge').query,1),preset('outside').query)
  assert.throws(() => advance({ ...a,date:'2099-12-31' },86400),field('q-date','edge'))
})

test('shared IDs, changed angles, exclusive pairs and changed phases use distinct denominators', () => {
  const d = sample('same')
  const filter = (view,extra) => matchingRows(d,{ ...initialFilters(),view,...extra })
  eq(d.docs.map((doc) => doc.counts.inOrb),[28,23])
  eq(['all','either','outside','shared','switched','only','changed'].map((v) => filter(v).length),
    [120,28,92,20,3,5,1])
  eq(filter('changed').map((r) => r.key),['Sun:Jupiter'])
  eq(filter('switched').map((r) => r.natal),['Ascendant','Ascendant','Ascendant'])
  eq(filter('switched',{ transit:'Mercury',type:'sextile' }).map((r) => r.key),['Mercury:Ascendant'])
  eq(filter('changed',{ type:'trine' }),[])
  for (const b of transitBodies) eq(filter('all',{ transit:b }).length,12)
  for (const n of natalPoints) eq(filter('all',{ natal:n }).length,10)
  for (const type of Object.keys(transitAngles))
    assert.ok(filter('either',{type}).every((r) => r.entries.some((x) => x.inOrb && x.type === type)))
  const single = sample('edge')
  assert.throws(() => matchingRows(single,{view:'shared'}),RangeError)
  eq(single.rows.length,120)
  eq(single.docs.length,1)
})

test('a pinned pair remains inspectable after leaving the orb', () => {
  const a = sample('edge'), b = sample('outside')
  eq(a.pin,b.pin)
  const selected = (d) => d.rows.find((r) => r.key === d.pin).entries[0]
  eq(deg(selected(a).deviationDeg),'5.999992267°')
  eq(deg(selected(b).deviationDeg),'6.000003763°')
  eq([selected(a).phase,selected(b).phase],['separating',null])
  eq(matchingRows(b,{ ...initialFilters(),transit:'Sun',natal:'Saturn' }),[])
  assert.match(deg(1e-12),/e-12/)
  assert.notEqual(deg(1e-12),deg(0))
  for (const locale of languages) {
    const w = words(locale)
    assert.ok(feature(w,b,b.pin).includes(w.outside))
    assert.ok(proof(w,b,b.pin).includes('Sun:conjunction:Saturn'))
  }
})

test('all three languages render ten synthetic entries, every filter and raw evidence safely', () => {
  eq(samples.length,10)
  assert.throws(() => preset('nonsense'),RangeError)
  for (const id of samples) {
    const d = sample(id)
    for (const locale of languages) {
      const w = words(locale), html = result(w,d,true)
      assert.ok(html.includes('data-pinned="' + d.pin + '"'))
      assert.ok(html.includes(w.precision))
      assert.doesNotMatch(html,/NaN|\[object Object\]|undefined|<script/i)
      for (const view of viewIds(d.docs.length === 2)) {
        const filters = { ...initialFilters(),view }
        const n = matchingRows(d,filters).length
        const list = listView(w,d,filters,d.pin,0)
        assert.ok(list.includes(n + ' / 120 '))
        eq((list.match(/data-pin="/g) ?? []).length,Math.min(10,n))
      }
    }
  }
  const p = preset('same'), w = words('en')
  p.a.timeZone = p.query.timeZone = '<img src=x onerror="bad"><script>bad</script>'
  for (const html of [editor(w,p),periodEditor(w,p.query)]) {
    assert.doesNotMatch(html,/<script|<img/)
    assert.ok(html.includes('&lt;img'))
  }
})

test('a browser-only adapter ignores chart switches that cannot affect Western geometry', () => {
  const p = preset('same')
  assert.ok(!Object.hasOwn(p.a,'gender'))
  const d = evaluate(p)
  for (const doc of d.docs) {
    eq(Object.keys(doc.natal.input).sort(),['datetime','houseSystem','latitude','longitude','orb'])
    eq(Object.keys(doc.transit.input).sort(),['datetime','orb'])
  }
  assert.ok(!JSON.stringify(d.output).includes('"gender"'))
})

test('deterministic self-contained pages retain alternate links, full static examples and CSP integrity', async () => {
  const dir = mkdtempSync(join(tmpdir(),'transit-site-'))
  try {
    const base = 'https://example.org/charts/'
    const urls = await buildTransitSite(join(dir,'a'),base)
    eq(await buildTransitSite(join(dir,'b'),base),urls)
    eq(urls,prefixes.map((p) => base + p + 'transit-aspects/'))
    for (const [i,prefix] of prefixes.entries()) {
      const pair = (f) => {
        const load = (run) => read(join(dir,run,prefix,'transit-aspects',f))
        const source = load('a')
        eq(source,load('b'))
        return source
      }
      const html = pair('index.html'), markdown = pair('index.md')
      const tags = [...html.matchAll(/<(style|script)[^>]*>([\s\S]*?)<\/\1>/gi)]
      const policy = html.match(/Content-Security-Policy" content="([^"]+)"/)[1]
      eq(tags.length,3)
      for (const [,tag,text] of tags) {
        const sha = createHash('sha256').update(text).digest('base64')
        const clause = policy.split(';').find((s) => s.trim().startsWith(tag + '-src'))
        assert.ok(clause.includes("'sha256-" + sha + "'"))
      }
      const body = html.split('<body>')[1].split('<script>')[0]
      const schema = JSON.parse(tags[0][2])
      eq([schema.url,schema.inLanguage,schema.softwareVersion],[urls[i],languages[i],appVersion])
      eq(body.match(/<h1>/g).length,1)
      eq(body.match(/class="pair-row"/g).length,28)
      eq(body.match(/data-utc="/g).length,10)
      assert.doesNotMatch(body,/<(?:script|img|iframe|object)\b|\bon(?:click|submit|input)=/i)
      assert.ok(html.includes('name="referrer" content="no-referrer"'))
      assert.ok(policy.includes("form-action 'none'") && policy.includes("connect-src 'none'"))
      assert.doesNotMatch(policy,/unsafe-|https:/)
      assert.ok(html.includes('rel="canonical" href="' + urls[i] + '"'))
      assert.ok(html.includes('type="text/markdown" href="' + urls[i] + 'index.md"'))
      for (const id of samples) {
        assert.ok(body.includes('id="' + id + '"'),id)
        assert.ok(markdown.includes(urls[i] + '#' + id))
      }
      for (const v of [...urls,...(i ? ['2021-11-07','2024-03-20'] : ['7 November 2021','20 March 2024']),'248.816279101','5.999992267','6.000003763',
        'FPX-071','Sun:conjunction:Jupiter','Astronomy Engine 2.1.19','CC BY 4.0','Donald Cross'])
        assert.ok(body.includes(v) && markdown.includes(v),v)
    }
  } finally {
    rmSync(dir,{ recursive:true,force:true })
  }
})
