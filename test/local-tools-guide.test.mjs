// SPDX-License-Identifier: MIT
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { cases, catalog, transcript, flags, lines, opening, allRequests, tag, repo } from '../web/local-tools/catalog.mjs'
import { replay, run, examples, toolList } from '../scripts/local-examples.mjs'
import { cities, cityFiles } from '../web/local-tools/cities.mjs'
import { guides, answers, editions, guideReferences } from '../scripts/local-tools-site.mjs'

const hash = s => createHash('sha256').update(s).digest('hex')
const parse = raw => raw.trimEnd().split('\n').map(JSON.parse)
const server = 'src/local-mcp.mjs'
const set = () => cases.reduce((n, v) => n + v.checks.length, 0)

test('18 examples trace back to their exact transcript bytes and distinct calls', () => {
  assert.deepEqual(catalog.groups.map(g => g.count), [7, 1, 3, 6, 1])
  assert.equal(set(), 71)
  const files = examples(toolList())
  assert.equal(new Set(cases.map(v => v.name)).size, 18)
  assert.equal(Object.keys(files).length, 21)
  for (const c of cases) {
    assert(c.source.file.startsWith(repo + 'examples/'))
    const raw = readFileSync(c.source.file.slice(repo.length), 'utf8')
    assert.equal(hash(raw), c.source.sha256)
    assert.deepEqual(parse(raw)[c.source.line - 1], c.request)
    assert.equal(hash(files[c.replay]), c.sha256)
    assert.deepEqual(parse(transcript(c)), [...opening, c.request])
    assert(c.checks.every(p => p.pointer.startsWith('/') && ['value','count'].includes(p.operation)))
    assert(c.flags.includes(flags[0]))
    assert.deepEqual(c.flags, c.group ? [flags[0], flags[c.group]] : [flags[0]])
  }
  const combined = parse(allRequests)
  const ids = combined.filter(v => v.id).map(v => v.id)
  assert.equal(new Set(ids).size, 20)
  assert.deepEqual(combined.slice(3).map(v => v.params), cases.map(v => v.request.params))
})

test('checked claims and the 3, 3, 4 minute spans come from the real local server', () => {
  const rows = replay()
  const study = rows.at(-1).result.structuredContent
  assert.equal(study.status, 'compared')
  assert.equal(study.clocksIncluded, false)
  assert.equal(study.page.line, 'finding')
  assert.deepEqual(study.page.runs.map(r => r.instants), [3,3,4])
  const snippets = [
    ['分配有限的资源','查阅可信的指引来核对决定'],
    ['做出别人能沿用的初稿','查阅可信的指引来核对决定'],
    ['做出别人能沿用的初稿','与同伴平分一项工作'],
  ]
  study.page.runs.forEach((r,i) => snippets[i].forEach(s => assert(r.text.includes(s))))
  const luck = rows.find(r => r.result.structuredContent?.tool === 'local_luck_cycle')
  const segments = luck.result.structuredContent.study.bazi.segments
  assert.deepEqual(segments.map(s => s.annual), ['辛巳','壬午','壬午'])
  assert.deepEqual(segments.map(s => s.phase), ['BEFORE_ONSET','BEFORE_ONSET','ACTIVE'])
  assert.deepEqual(rows[3].result.structuredContent.chapters.map(c=>c.number), Array.from({length:13},(_,i)=>i+1))
})

test('each extra group can be enabled alone without exposing tools from another group', () => {
  for (let i = 0; i < flags.length; i++) {
    const options = i ? [flags[0], flags[i]] : [flags[0]]
    const locked = cases.filter(v => !v.flags.every(f => options.includes(f)))
    const calls = locked.map((c,j) => ({ ...c.request, id: j + 3 }))
    const rows = run(server, options, lines([...opening,...calls]))
    assert.deepEqual(rows[1].result.tools.map(v => v.name),
      cases.filter(v => !locked.includes(v)).map(v => v.name))
    assert.equal(rows.length, locked.length + 2)
    assert(rows.slice(2).every(r => !r.result && r.error?.code === -32602))
  }
  for (const options of [[], [flags[4]], [flags[0], flags[4], flags[4]], [flags[0], '--all']]) {
    const v = spawnSync(process.execPath, [server,...options], { encoding:'utf8', input:allRequests, timeout:60000 })
    assert.equal(v.status, 2)
    assert.equal(v.stdout, '')
    assert.match(v.stderr, /Local tools are off/)
  }
})

test('each edition offers a complete static answer, exact request and cited fields online and offline', () => {
  const faq = JSON.parse(answers())
  assert.equal(faq.release,tag)
  assert.equal(faq.editions.length,12)
  assert.equal(new Set(faq.editions.map(e => e.title)).size,12)
  assert.equal(new Set(faq.editions.flatMap(e => e.examples.map(q => q.answer))).size,216)
  for (const offline of [true,false]) {
    const files = guides(offline)
    assert.equal(Object.keys(files).length,24)
    for (const [n, e] of editions.entries()) {
      const prefix = offline ? 'guide/' + e.prefix : e.dir
      const html = files[prefix + 'index.html']
      const md = files[prefix + 'index.md']
      const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])['@graph']
      const qas = graph.find(v => v['@type'] === 'ItemList')
      assert.equal(qas.itemListElement.length,18)
      assert.equal((html.match(/<article id=/g)||[]).length,18)
      assert.equal((html.match(/<link rel="alternate" hreflang=/g)||[]).length,13)
      assert(html.includes('lang="' + e.code + '"'))
      assert(html.includes('rel="canonical" href="' + e.url + '"'))
      assert(!html.includes('<script src='))
      assert(guideReferences().includes(e.url+'index.md'))
      assert(md.includes(e.t.safety))
      assert.equal(faq.editions[n].language,e.code)
      for (const [i, c] of cases.entries()) {
        const item = qas.itemListElement[i].item
        const [question, answer] = e.t.items[i]
        const ref = c.source.file + '#L' + c.source.line
        assert.equal(item.identifier,c.name)
        assert.equal(item.url, e.url + '#' + c.name)
        assert.equal(item.name,question)
        assert.equal(item.acceptedAnswer.text,answer)
        assert.equal(item.acceptedAnswer.citation,ref)
        const record = faq.editions[n].examples[i]
        assert.equal(record.example,'/cases/'+i)
        assert.equal(record.url,item.url)
        assert.deepEqual(record.checks,c.checks.map(c => c.pointer))
        assert(html.includes('<article id="' + c.name + '"'))
        assert(md.includes(question) && md.includes(answer) && md.includes(ref))
        assert(md.includes(JSON.stringify(c.request,null,2)))
        assert(md.includes('node fatepal.mjs ' + c.flags.join(' ')))
      }
    }
  }
})

test('the twelve city examples distinguish missing times, gaps and repeated minutes', () => {
  const group = cities()
  const copies = cityFiles()
  const records = group.stations.flatMap(c=>c.rows)
  assert.equal(group.stations.length,12)
  assert.equal(records.length,37)
  assert.equal(records.flatMap(r=>r.checks).length,249)
  assert.equal(group.stations.filter(s=>s.walkthrough).length,9)
  const gap = group.stations.find(c=>c.key==='las-palmas').rows[1]
  const unknown = group.stations.find(c=>c.key==='naples').rows[0]
  assert.equal(gap.name,'local_resolve_time')
  assert.equal(unknown.name,'local_relationship')
  assert.deepEqual(Object.keys(unknown.request.params.arguments.input).sort(),['date','gender'])
  assert.equal(group.stations.find(c=>c.key==='berlin').rows.length,4)
  const requests=records.map(({request},i)=>({...request,id:i+3}))
  const replies=run(server,[flags[0]],lines([...opening,...requests])).slice(2)
  assert.equal(replies.length,requests.length)
  for (const [i,r] of replies.entries()) {
    assert.equal(r.id,i+3)
    assert(!r.error && !r.result.isError)
    const answer=r.result.structuredContent
    for (const {pointer,operation,equals} of records[i].checks) {
      const val=pointer.slice(1).split('/').reduce((p,k)=>p[k],answer)
      assert.deepEqual(operation==='count'?val.length:val,equals)
    }
  }
  const published = guides()
  for (const city of group.stations) {
    const e=editions.find(r=>r.code===city.language)
    const page=published[e.dir+'index.html'], md=published[e.dir+'index.md']
    assert.equal(hash(copies[city.replay]),city.sha256)
    assert.deepEqual(parse(copies[city.replay]).slice(3),city.rows.map(r=>r.request))
    assert(page.includes('id="region"') && md.includes(e.t.city.q) && md.includes(e.t.city.a))
    for (const s of [page,md]) {
      assert(s.includes('node check.mjs --city '+city.key))
      assert(s.includes(city.replay))
      assert(s.includes(city.source))
      if (city.walkthrough) assert(s.includes(city.walkthrough))
    }
  }
})
