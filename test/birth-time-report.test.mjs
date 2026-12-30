// SPDX-License-Identifier: MIT
import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { readFileSync, rmSync, mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createHash } from 'node:crypto'
import { timeReport, valueAt, evidenceAt, reportAt, compare, track, span, field, stamp, position }
  from '../experiments/time-report/index.mjs'
import { markdown, csv } from '../experiments/time-report/files.mjs'
import { cases } from '../experiments/time-report/cases.mjs'
import { example, languages } from '../web/time-report/model.mjs'
import { places } from '../web/time-report/places.mjs'
import { buildTimeReport } from '../scripts/time-report-site.mjs'
import { at } from '../experiments/pillar-index/index.mjs'
import { personalReport } from '../src/personal-report.mjs'
import { withTimeReport } from '../experiments/time-report/local.mjs'
import * as ordinary from '../src/local-tools.mjs'
const text = (p) => readFileSync(p, 'utf8')
const input = (id) => cases.find((x) => x.id === id).input
const q = example('qingming', 'zh-CN')
const full = (name, topic = 'work', language = 'en') => timeReport({ input: input(name), topic, language })
const snapshot = (v) => JSON.parse(JSON.stringify(v))
const fail = (args, code) => assert.throws(() => timeReport(args), { code })

test('A minute before and after the month change, all languages and all three topics', () => {
  for (const language of languages) for (const topic of ['work', 'connection', 'rhythm']) {
    const r = snapshot(full('qingming', topic, language))
    assert.equal(r.status, 'compared')
    assert.equal(r.question.length > 10, true)
    assert.deepEqual(r.focus, { left: 5, right: 6, reason: 'month' })
    assert.equal(r.fields.filter((x) => ['month', 'hour'].includes(x.id)).every((x) => x.distinct === 2), true)
    assert.equal(r.warnings.terms, 3)
    assert.equal(r.warnings.clocks, 0)
    assert.equal(track(r, 'pillars').map((x) => span(r, x)).join(','), '15:00–15:02,15:03–15:05,15:06–15:09')
    for (const i of [2, 3, 5, 6]) {
      const { slot, state } = position(r, i)
      const { from, to, ...values } = q.input
      const direct = personalReport({ left: { ...values, time: slot.local.slice(11) }, topic, language })
      const side = direct.sides[0]
      assert.equal(slot.pillars, at(slot.local).solar_23)
      assert.deepEqual(state.prompts, [direct.summary, side.finding, side.alternative, ...direct.checks])
      for (const s of side.sections) assert.deepEqual(evidenceAt(r, i, s.system),
        s.evidence.map(({ pointer, value }) => ({ pointer, value })))
    }
    assert.deepEqual(reportAt(r, 6).sides[0].clocks.termCheck.different, [])
    assert.equal(compare(r, 2, 2).changes.length, 0)
    assert.ok(markdown(r).includes(r.question))
  }
})
test('An extra exercise uses a smaller, fully disclosed set of citations', () => {
  const work = full('qingming','work')
  assert.deepEqual(work.exercise.spans, [{ first:0,last:5,variant:0 },{ first:6,last:9,variant:1 }])
  assert.equal(work.exercise.status,'conditional')
  assert.equal(work.prompts.length,5)
  assert.equal(work.exercise.variants[0].evidence.length,3)
  const r = full('fold','connection')
  assert.equal(r.exercise.status,'stable')
  assert.equal(r.exercise.spans.length,2)
  assert.equal(r.exercise.variants.length,1)
  assert.ok(r.prompts.every((p) => p.status === 'conditional'))
  for (const v of [r,work,full('FPW-017','rhythm')]) {
    for (const segment of v.exercise.spans) {
      const q = v.exercise.variants[segment.variant]
      for(let i=segment.first; i<=segment.last; i++) {
        const sources = evidenceAt(v,i,v.exercise.system)
        for(const f of q.evidence) assert.deepEqual(f,sources.find((row)=>row.pointer===f.pointer))
      }
      assert.ok(markdown(v).includes(q.text))
    }
  }
  assert.equal(full('FPW-006').exercise,null)
})
test('Identical wording with a moving Midheaven must retain separate source values', () => {
  const r = full('three')
  assert.deepEqual(r.prompts.map((p) => p.status), ['stable', 'stable', 'stable', 'stable', 'sources'])
  assert.deepEqual(r.slots.map((s) => s.mcLongitude), [60.9813, 61.2214, 61.4613])
  assert.equal(track(r, 'check2').length, 1)
  assert.equal(track(r, 'check2', true).length, 3)
  assert.equal(field(r, 'check2').bases, 3)
  assert.equal(field(r, 'f8').distinct, 3)
  const d = compare(r, 0, 2)
  assert.deepEqual(d.changes.map((v) => v.id), ['f8', 'check2'])
  assert.deepEqual(d.differences.western, [{ pointer: '/midheaven/longitude', left: 60.9813, right: 61.4613 }])
  assert.equal(csv(r).trimEnd().split('\r\n').length, 4)
  assert.match(markdown(r), /60\.9813/)
  const copy = snapshot(r)
  copy.slots[1].mcLongitude = 60
  assert.throws(() => reportAt(copy, 1), { code: 'SOURCE' })
  assert.throws(() => valueAt(r, 3, 'year'), RangeError)
  assert.throws(() => evidenceAt(r, 0, '__proto__'), RangeError)
  assert.throws(() => track(r, 'miss'), RangeError)
})
test('The two local 01:30 observations stay separate, even for matching labels', () => {
  const r = full('fold', 'connection')
  assert.deepEqual(r.slots.map((s) => s.occurrence), [1, 2])
  assert.deepEqual(r.slots.map((s) => s.utc), ['2024-11-03T05:30:00Z', '2024-11-03T06:30:00Z'])
  assert.deepEqual(r.slots.map((_, i) => valueAt(r,i,'hour')), ['戊子', '己丑'])
  assert.equal(r.focus.reason, 'repeat')
  assert.equal(r.clock.wallMinutes, 1)
  assert.equal(r.clock.extra, 1)
  assert.equal(field(r, 'year').distinct, 1)
  assert.equal(field(r, 'year').runs, 2)
  assert.equal(stamp(r, 1), '01:30 UTC-05:00')
  assert.equal(reportAt(r, 1).sides[0].clocks.zoneCheck.occurrence, 2)
  assert.ok(r.prompts.every((v) => v.status === 'conditional'))
  assert.match(markdown(r), /01:30 UTC-04:00/)
})
test('A skipped day, a gap, a half-hour change and a single minute', () => {
  for (const id of ['FPW-006','FPW-012']) {
    const r = full(id)
    assert.equal(r.status, 'gap')
    assert.equal(r.clock.skipped, id === 'FPW-006' ? 6 : 1440)
    assert.equal(r.slots.length + r.states.length + r.fields.length + r.prompts.length, 0)
    assert.equal(r.focus, null)
    assert.throws(() => reportAt(r, 0), RangeError)
  }
  const h = full('FPW-008')
  assert.equal(h.clock.skipped, 30)
  assert.equal(h.slots.length, 31)
  assert.equal(track(h, 'year').length, 2)
  const one = timeReport({ ...q, input: { ...q.input, to: '15:00' } })
  assert.equal(one.status, 'one')
  assert.equal(one.focus, null)
  assert.ok(one.fields.concat(one.prompts).every((x) => x.status === 'one'))
})
test('Historical offsets are never rounded or treated as skipped clock labels', () => {
  const r = full('paris')
  // Runtime tzdb editions can differ in pre-1970 history.
  if (r.clock.unsupported.length) {
    assert.equal(r.status, 'partial')
    assert.equal(r.clock.skipped, 0)
    assert.ok(r.clock.unsupported.every((s) => s.offset.endsWith(':21')))
    assert.ok([...r.fields,...r.prompts].every((x) => x.status === 'partial'))
    assert.match(markdown(r), /\+00:09:21/)
  }
  const u = full('seconds')
  if (u.clock.unsupported.length) {
    assert.equal(u.status, 'partial')
    assert.equal(u.slots.length, 0)
    assert.deepEqual(u.prompts, [])
  }
})
test('Midnight crossing and one-second disagreements retain both clock labels', () => {
  const r = full('FPW-017', 'rhythm', 'zh-TW')
  assert.deepEqual(r.slots.map((s) => s.local.slice(11)), ['23:59','00:00','00:01'])
  assert.equal(stamp(r, 1), '2024-03-01 00:00')
  assert.equal(r.warnings.clocks, 1)
  assert.ok(r.slots.some((x) => x.split.day))
  assert.ok(markdown(r).includes('分處換日或時辰交界兩側'))
  assert.ok(markdown(r).includes('2024-02-29T23:59:59 | 2024-03-01T00:00:00'))
})
test('Both endpoints omitted selects all 1,440 minutes. Credits and input survive a JSON round trip.', () => {
  const r = snapshot(full('april', 'connection'))
  assert.equal(r.wholeDate, true)
  assert.equal(r.slots.length, 1440)
  assert.equal(r.slots[0].local, '2024-04-04T00:00')
  assert.equal(r.slots.at(-1).local, '2024-04-04T23:59')
  assert.match(r.attribution.sources[0], /openfate-ai/)
  assert.ok(r.attribution.license.endsWith('by/4.0/'))
  assert.ok(r.slots.every((v) => v.pillars === at(v.local).solar_23))
  assert.equal(track(r, 'month').length, 2)
  for (const row of [...r.fields, ...r.prompts]) {
    const entries = track(r, row.id)
    assert.equal(row.runs, entries.length)
    assert.equal(new Set(entries.map((v) => v.value)).size, row.distinct)
    assert.deepEqual(entries.flatMap(({first, last}) => Array(last-first+1).fill(1)).length,1440)
  }
})
test('Invalid inputs stop before any calculation and cannot supply notes or names', () => {
  const bad = (changes, code) => fail({ ...q, input: { ...q.input, ...changes } }, code)
  bad({date:'2023-02-29'},'DATE')
  bad({date:'2098-12-31',from:'23:59',to:'00:00'},'DATE')
  bad({to:'24:00'},'TIME')
  bad({name:'private'},'FIELDS')
  bad({latitude:90},'COORD')
  bad({solar:1},'CONVENTION')
  bad({zone:'UTC'},'ZONE')
  bad({offset:5.405},'OFFSET')
  bad({gender:'other'},'CONVENTION')
  const { from, ...oneEndpoint } = q.input
  fail({ ...q, input: oneEndpoint }, 'TIME')
  fail({ ...q, topic:'constructor' },'TOPIC')
  fail({ ...q, language:'de' },'LANGUAGE')
  fail({ ...q, format:'raw' },'REQUEST')
  fail(Object.create(q),'REQUEST')
  let called = false
  const trap = { ...q.input, get from() { called = true; return '15:00' } }
  fail({ ...q, input: trap }, 'FIELDS')
  assert.equal(called, false)
})
test('Offline city shortcuts supply named zones, with no fixed offset carried over', () => {
  assert.equal(places.length, 28)
  for (const [, , ,latitude,longitude,zone] of places) {
    const r = timeReport({topic:'rhythm',language:'en',input:{date:'2024-04-04',from:'12:00',
      to:'12:00',latitude,longitude,zone,solar:true,midnight:true,gender:'male'}})
    assert.equal(r.status, 'one')
    assert.equal(reportAt(r,0).sides[0].clocks.timeZone,zone)
  }
})
test('Source-only MCP output hides clocks by default and keeps its request contract', () => {
  const { runTool, tools } = withTimeReport(ordinary)
  const call = (args) => runTool('local_birth_time_report',args)
  assert.equal(tools.length, ordinary.tools.length + 1)
  for (const language of languages) {
    const a = example('fold', language)
    const result = call({ ...a, line: 'opening' })
    assert.deepEqual(JSON.parse(result.content[0].text),result.structuredContent)
    assert.equal(result.structuredContent.page.total,2)
    assert.doesNotMatch(JSON.stringify(result), /2024-11-03|America\/New_York|01:30|40\.7128|-74\.006/)
    const full = call({ ...a, includeClocks:true, line:'finding' })
    assert.equal(full.structuredContent.examples[1].offset,'-05:00')
    assert.equal(full.structuredContent.page.runs[0].firstUTC,'2024-11-03T05:30:00Z')
  }
  for (const args of [{ ...q, start:0 },{ ...q, line:'not-valid' },{ ...q, line:'opening',start:9 },
    { ...q, includeClocks:'true' },{ ...q, extra:1 },{...q,input:{...q.input,notes:'no'}}]) assert.equal(call(args), null)
})
test('Local transcript requires explicit flags, and the CLI rejects duplicate keys or oversized input', () => {
  const samples = text('examples/local-birth-time-report.jsonl')
  const run = (args, input) => spawnSync(process.execPath, args, { input, encoding:'utf8', timeout:30000 })
  const root = ['src/local-mcp.mjs','--allow-local-inputs']
  const flag = '--allow-birth-time-report'
  const okay = run([...root,flag], samples)
  assert.equal(okay.status,0)
  const [init,list,one,two,three] = okay.stdout.trim().split('\n').map(JSON.parse)
  assert.match(init.result.instructions,/local_birth_time_report/)
  assert.equal(list.result.tools.length,8)
  assert.equal(one.result.structuredContent.status,'compared')
  assert.equal(two.result.structuredContent.coverage.extra,1)
  assert.equal(three.result.structuredContent.status,'gap')
  for (const a of [[root[0],flag],[...root,flag,flag],[...root,flag,'--bad']]) assert.equal(run(a,samples).status,2)
  assert.equal(run(root,samples).stdout.trim().split('\n').map(JSON.parse)[2].error.code,-32602)
  const cli = ['experiments/time-report/cli.mjs']
  const data = text('examples/birth-time-report.json')
  assert.equal(JSON.parse(run(cli,data).stdout).slots.length,10)
  assert.match(run([...cli,'--markdown'],data).stdout,/15:05/)
  assert.match(run([...cli,'--csv'],data).stdout,/"mc_longitude"/)
  for (const v of [' '.repeat(4100) + data, data.replace('{','{"top\\u0069c":"private",'), data + data]) {
    const reply = run(cli,v)
    assert.equal(reply.status,2)
    assert.equal(reply.stdout,'')
    assert.doesNotMatch(reply.stderr,/private|2024|15:00/)
  }
})
test('Three static and standalone reports keep separate URLs, CSP pins and useful text without scripts', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'fatepal-time-report-'))
  try {
    const urls = await buildTimeReport(dir)
    assert.equal(urls.length, 3)
    for (const [i,folder] of ['','zh-cn/','zh-tw/'].entries()) {
      const file = join(dir,folder,'birth-time-report')
      const page = text(join(file,'index.html')), md = text(join(file,'index.md'))
      assert.ok(page.includes('rel="canonical" href="'+urls[i]+'"'))
      assert.equal((page.match(/<link rel="alternate" hreflang=/g) || []).length,4)
      assert.equal((page.match(/<h1>/g)||[]).length,1)
      assert.ok(page.includes("connect-src 'none'"))
      assert.ok(page.includes("worker-src blob:"))
      assert.doesNotMatch(page,/<script [^>]*src=|<iframe\b|<img\b/)
      const blocks = [...page.matchAll(/<(style|script)[^>]*>([\s\S]*?)<\/\1>/g)]
      assert.equal(blocks.length,5)
      for (const [, ,body] of blocks) {
        const hash=createHash('sha256').update(body).digest('base64')
        assert.ok(page.includes("'sha256-"+hash+"'"))
      }
      for (const word of ['60.9813°','61.4613°','15:06','4,320','戊辰','unknown-hour']) {
        assert.ok(page.split('<body>')[1].split('</main>')[0].includes(word))
        assert.ok(md.includes(word))
      }
    }
  } finally { rmSync(dir,{recursive:true,force:true}) }
})
