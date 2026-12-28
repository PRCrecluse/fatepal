// Run from the repository root with node --test test/luck-site.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { appVersion } from '../src/index.mjs'
import { buildLuckSite } from '../scripts/luck-site.mjs'
import { atPoint, evaluate, FieldError, languages, move, offsetText, parseBirth, parseOffset,
  parseQuery, prefixes, preset, samples, stamp, unitOf, zoneSlots } from '../web/luck-cycle/model.mjs'
import { editor } from '../web/luck-cycle/input.mjs'
import { lessons } from '../web/luck-cycle/article.mjs'
import { result, pointSummary } from '../web/luck-cycle/result.mjs'
import { headline, errorText, words } from '../web/luck-cycle/words.mjs'

const eq = assert.deepEqual
const field = (key, code, count = 0) => (e) =>
  e instanceof FieldError && e.key === key && e.code === code && e.slots.length === count
const form = (record) => Object.fromEntries(Object.entries(record).map(([k,v]) => [k, String(v)]))
const read = (f) => readFileSync(f, 'utf8')
const example = (id) => evaluate(preset(id))

test('zero, a missing value and a non-minute UTC offset are distinct', () => {
  for (const [s,n] of [['0',0],['+00:00',0],['+05:45',5.75],['−03:30',-3.5],['-12',-12],['UTC+14:00',14]]) {
    eq(parseOffset(s), n)
    eq(parseOffset(offsetText(n)), n)
  }
  for (const s of ['', 'UTC', '12:60', '-12:01', '+14:01', '0x8', '5.333', 'Infinity'])
    eq(parseOffset(s), null)
  const record = form(preset('onset').a)
  eq(parseBirth({ ...record, offset:'0', longitude:'0', latitude:'0' }, 'a'),
    { ...preset('onset').a, offset:0, longitude:0, latitude:0 })
  for (const [key, value, code] of [
    ['date','2023-02-29','birthDate'], ['date','2099-01-01','birthDate'],
    ['time','','birthTime'], ['time','09:37:00','birthTime'], ['gender','','gender'],
    ['longitude','','longitude'], ['latitude','90','latitude'], ['offset','','offset'],
    ['solar','1','setting'], ['timeZone','<script>','zone'],
  ]) assert.throws(() => parseBirth({ ...record, [key]:value },'b'), field('b-' + key,code))
})

test('the browser input model never picks a repeated minute or fills a gap', () => {
  const { a, b } = preset('FPX-070')
  const draft = form(a)
  eq(zoneSlots(draft,'a').map((v) => v.offset), ['+13:00','+12:00'])
  for (const v of [a,b]) eq(parseBirth(form(v),'a'),v)
  for (const [offset, code] of [['','fold'], ['11','mismatch']])
    assert.throws(() => parseBirth({ ...draft,offset },'a'), field('a-offset',code,2))
  assert.throws(() => parseBirth({ ...draft,date:'2021-03-14',timeZone:'America/New_York' }, 'a'),
    field('a-time','gap'))
  const d = example('FPX-070')
  eq(d.sides.map((s) => s.r.daYun.startAge), [1,0])
  eq(d.sides.map((s) => s.r.ages.completedAnniversaries), [0,0])
})

test('the query controls respect leap years, rollover and both outer limits', () => {
  eq(unitOf({ year:'' }), 'year')
  eq(move({ year:2002,termOffset:0 },1),{ year:2003,termOffset:0 })
  eq(move({ date:'2012-02-28',termOffset:8 },1),{ date:'2012-02-29',termOffset:8 })
  eq(move({ date:'2100-02-28',termOffset:-5 },1),{ date:'2100-03-01',termOffset:-5 })
  eq(move({ date:'2002-12-31',time:'23:59',termOffset:5.75 },1),
    { date:'2003-01-01',time:'00:00',termOffset:5.75 })
  eq(move(atPoint('2003-01-01 00:00:00',0),-1), atPoint('2002-12-31 23:59:59',0))
  assert.throws(() => move({ year:1901,termOffset:8 },-1),field('q-year','year'))
  assert.throws(() => move(atPoint('2199-12-31 23:59:59',8),1),field('q-date','queryDate'))
  for (const [query, key, code] of [
    [{ unit:'year',year:'' }, 'year','year'], [{ unit:'day',date:'2100-02-29' }, 'date','queryDate'],
    [{ unit:'minute',time:'16:27:07' }, 'time','minute'], [{ unit:'second',time:'23:59:60' }, 'time','second'],
    [{ unit:'year',year:'2002',termOffset:'' },'termOffset','termOffset'],
  ]) assert.throws(() => parseQuery({ termOffset:'8',date:'2024-02-04',...query }),field('q-' + key,code))
})

test('the first onset comes from the engine while later cuts are dated assumptions', () => {
  const d = example('onset')
  eq(d.sides.map(({ r }) => [r.yearCycleIndex, r.daYun.startDate]), [
    [1,'2002-12-17 09:37:00'], [1,'2002-11-27 13:37:00'],
  ])
  eq(d.rows.map((v) => v.entries.map((s) => s.cycleIndex)), [[null,null],[null,null],[null,1],[1,1]])
  const year = example('year')
  eq(year.rows.map((r) => [r.from,r.annual,r.entries[0].cycleIndex,r.entries[0].source]), [
    ['2012-01-01 00:00:00','辛卯',1,'ENGINE_FIRST_ONSET'],
    ['2012-02-04 18:22:24','壬辰',1,'ENGINE_FIRST_ONSET'],
    ['2012-12-17 09:37:00','壬辰',2,'DERIVED_ANNIVERSARY'],
  ])
  eq(year.rows.map((r) => r.entries[0].yearLabelMatches),[false,false,true])
  eq(example('leap').sides[0].r.boundaries.slice(1,4).map((b) => b.at),
    ['1992-02-29 19:00:00','2002-02-28 19:00:00','2012-02-29 19:00:00'])
  const base = preset('year')
  for (const [year,phase] of [[1901,'BEFORE_BIRTH'],[2199,'BEYOND_NINE']]) {
    const x = evaluate({ ...base, query:{ year,termOffset:8 } })
    assert.ok(x.rows.every((r) => r.entries[0].phase === phase && r.entries[0].counts === null))
  }
})

test('Li Chun splits a minute at the table second and moves only with the reference offset', () => {
  const p = preset('FPW-010'), d = evaluate(p)
  eq(d.rows.map((r) => [r.annual,(stamp(r.until) - stamp(r.from)) / 1000]),[['癸卯',7],['甲辰',53]])
  eq(d.sides[0].r.clock.birthMinute.insideJie.intervalSeconds,7)
  const zero = evaluate({ ...p,query:{ ...p.query,termOffset:0 } })
  eq(zero.spring.at,'2024-02-04 08:27:07')
  eq(zero.sides.map((s) => s.r.boundaries), d.sides.map((s) => s.r.boundaries))
  const exact = atPoint(d.spring.at,8)
  eq([move(exact,-1),exact].map((query) => evaluate({ ...p,query }).rows[0].annual),['癸卯','甲辰'])
})

test('matching pillars do not establish the time interval to the term', () => {
  const clock = example('FPX-097')
  eq(clock.sides.map((s) => s.r.pillars), ['甲辰 丙寅 癸亥 壬子','甲辰 丙寅 癸亥 壬子'])
  eq(clock.sides[1].r.receipt.intervalSeconds - clock.sides[0].r.receipt.intervalSeconds,900)
  eq(stamp(clock.sides[1].r.daYun.startDate) - stamp(clock.sides[0].r.daYun.startDate),108900000)
  const p = preset('onset')
  const labels = evaluate({ ...p, b:{ ...p.a, time:'09:52',offset:8.25 },query:{ year:2020,termOffset:8 } })
  eq(labels.comparison.sameOnset,false)
  eq(labels.sides[0].r.clock.instant,labels.sides[1].r.clock.instant)
  eq(labels.sides[0].r.receipt.intervalSeconds,labels.sides[1].r.receipt.intervalSeconds)
  assert.match(pointSummary(words('en'), labels),/term intervals agree/)
  const solar = example('FPX-025')
  eq(solar.sides.map((s) => s.r.clock.baziClock.slice(11)),['01:04:00','00:31:26'])
  eq(solar.comparison.sameOnset,true)
})

test('day boundaries and duplicate branch roles remain separate', () => {
  const midnight = example('FPX-001')
  eq(midnight.comparison.sameSequence,true)
  eq(midnight.comparison.sameTenGods,false)
  eq(midnight.sides.map(({ r }) => r.daYun.cycles[0].branchTenGod),['七杀','正财'])
  const entry = example('roles').rows[0].entries[0]
  eq(entry.interactions.filter((x) => x.id.startsWith('CLASH:day:')).map((x) => x.id),
    ['CLASH:day:丑|dayun:未','CLASH:day:丑|annual:未'])
})

test('missing results never generate a spurious alignment, date or zero count', () => {
  const p = preset('FPX-049')
  for (const k of [null, 'a','b']) {
    const req = structuredClone(p)
    if (k) req[k].date = k === 'a' ? '2021-11-06' : '2021-11-08'
    const d = evaluate(req)
    eq(d.comparison,null)
    eq(d.rows.length > 0, !!k)
    if (k) assert.ok(d.rows.every((r) => r.entries[k === 'a' ? 1 : 0] === null))
    for (const lang of languages) {
      const h = result(words(lang),d)
      eq(h.includes('id="timeline"'), !!k)
      eq(h.includes('id="cycles"'), !!k)
      assert.doesNotMatch(h,/class="verdicts"|class="split">[AB] · undefined/)
      assert.match(h,/PILLAR_TERM_BOUNDARY_MISMATCH/)
    }
  }
})

test('three languages preserve every interval, role ID and source date in all ten examples', () => {
  eq(samples.length,10)
  assert.throws(() => preset('FPX-999'),RangeError)
  assert.throws(() => words('unknown'),RangeError)
  for (const lang of languages) {
    const w = words(lang)
    eq(lessons(w).map(([id]) => id),samples)
    for (const code of ['fold','gap','mismatch','birthTime','PILLAR_TERM_BOUNDARY_MISMATCH'])
      assert.notEqual(errorText(w,code),w.fallback)
    for (const id of samples) {
      const d = example(id), h = result(w,d)
      assert.doesNotMatch(h,/undefined|\[object Object\]|NaN|<script/i)
      assert.ok(h.includes(headline(w,d)) && h.includes(w.sampleName(id)))
      eq((h.match(/class="span-time"/g) ?? []).length,d.rows.length)
      for (const r of d.rows) {
        assert.ok(h.includes('datetime="' + r.from.replace(' ','T') + '"'))
        for (const s of r.entries)
          for (const item of s?.interactions ?? []) assert.ok(h.includes('<code>' + item.id + '</code>'))
      }
    }
    const x = example('FPX-070')
    x.sides[0].input.timeZone = '<img src=x onerror="bad"> & <script>bad</script>'
    for (const html of [result(w,x), editor(w,x.req)]) {
      assert.doesNotMatch(html,/<img|<script/i)
      assert.match(html,/&lt;img/)
    }
  }
})

test('each build produces the same static example, metadata, language links and CSP hashes', async () => {
  const dir = mkdtempSync(join(tmpdir(),'luck-cycle-site-'))
  try {
    const base = 'https://example.org/fatepal/'
    const urls = await buildLuckSite(join(dir,'one'),base)
    eq(await buildLuckSite(join(dir,'two'),base),urls)
    eq(urls,prefixes.map((p) => base + p + 'luck-cycle/'))
    for (const [i,p] of prefixes.entries()) {
      const get = (file) => {
        const load = (run) => read(join(dir,run,p,'luck-cycle',file))
        const first = load('one')
        eq(first,load('two'))
        return first
      }
      const h = get('index.html'), m = get('index.md')
      const elements = [...h.matchAll(/<(style|script)[^>]*>([\s\S]*?)<\/\1>/gi)]
      eq(elements.length,3)
      const policy = h.match(/Content-Security-Policy" content="([^"]+)"/)[1]
      for (const [,tag,source] of elements) {
        const sha = createHash('sha256').update(source).digest('base64')
        const directive = policy.split(';').find((d) => d.trim().startsWith(tag + '-src'))
        assert.ok(directive.includes("'sha256-" + sha + "'"))
      }
      for (const name of ['default','connect','object']) assert.ok(policy.includes(name + "-src 'none'"))
      assert.ok(policy.includes("form-action 'none'"))
      assert.doesNotMatch(policy,/unsafe-|https:/)
      const body = h.split('<body>')[1].split('<script>')[0]
      assert.doesNotMatch(body,/<script\s+src|<(?:iframe|object|img)\b|\bon(click|submit|change)\s*=/i)
      assert.match(body,/<form id="calculator" novalidate autocomplete="off">/)
      eq(body.match(/<h1>/g).length,1)
      assert.ok(h.includes('rel="canonical" href="' + urls[i] + '"'))
      assert.ok(h.includes('type="text/markdown" href="' + urls[i] + 'index.md"'))
      assert.ok(h.includes('content="no-referrer"'))
      assert.ok(h.includes('<html lang="' + languages[i] + '">'))
      const data = JSON.parse(elements[0][2])
      eq([data.softwareVersion,data.url,data.inLanguage],[appVersion,urls[i],languages[i]])
      for (const s of samples) {
        const id = s.toLowerCase()
        assert.ok(body.includes('id="' + id + '"') && m.includes(urls[i] + '#' + id))
      }
      for (const v of [...urls,'2002-12-17','2002-11-27','16:27:07','00:31:26','DAYUN_SECOND_V2',
        'OpenFate Engineering','CC BY 4.0','1992-02-29','PILLAR_TERM_BOUNDARY_MISMATCH'])
        assert.ok(body.includes(v) && m.includes(v),v)
    }
  } finally {
    rmSync(dir,{ recursive:true,force:true })
  }
})
