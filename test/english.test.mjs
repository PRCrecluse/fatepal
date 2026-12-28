import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { chart, evidence, appVersion, version } from '../src/index.mjs'
import { cases } from '../src/cases.mjs'
import { englishReport } from '../src/english.mjs'
import { englishNotes, chapterURL } from '../src/notes.mjs'
import { ruleTitle, englishTable } from '../web/reader-en.mjs'

test('all chapters in each group carry their own evidence and keep the original chart unchanged', () => {
  for (const i of [0, 24, 48, 72, 98, 120, 144, 167]) {
    for (const input of [cases[i].a, cases[i].b]) {
      const row = chart(input),
        report = englishReport(input)
      assert.equal(report.appVersion, appVersion)
      assert.equal(report.version, version)
      for (const key of ['summary', 'input', 'timingAudit']) assert.deepEqual(report[key], row[key])
      for (const [j, [system, view]] of Object.entries(report.systems).entries()) {
        const raw = row.systems[system]
        assert.deepEqual(view.chart, raw.chart)
        const before = JSON.stringify(raw)
        assert.deepEqual(englishNotes(system, raw), view.chapters)
        assert.equal(JSON.stringify(raw), before)
        assert.deepEqual(
          view.chapters.map((c) => c.id),
          raw.chapters.map((c) => c.id),
        )
        assert.equal(view.chapters.length, 13)
        for (const note of view.chapters) {
          const refs = evidence(view, note)
          assert(refs.length > 0 && refs.every((f) => f.value != null))
          assert.equal(note.parts.length, 3)
          assert.doesNotMatch(JSON.stringify(note), /undefined|null|NaN|object Object/)
          assert.match(note.parts[2].text, /\?/)
        }
        assert(raw.patterns.every((p) => ruleTitle(p)?.length > 0))
        assert.equal(englishTable(view.chart, j).rows.length, [5, 13, 11][j])
      }
    }
  }
})

test('the English notes distinguish a missing star list from stars in the opposite palace', () => {
  const report = englishReport(cases[0].a)
  const life = report.systems.ziwei.chapters[0]
  assert.match(life.parts[0].text, /no principal stars.*Travel.*Tian Ji.*Tai Yin/)
  assert.equal(life.evidence.length, 4)
  assert.equal(
    chapterURL('FPX-001', 'en', 'a', 'ziwei', 'life'),
    'https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=en&side=A&system=ziwei&chapter=life',
  )
  assert.match(report.systems.bazi.chapters[0].parts[0].text, /癸.*yin water.*甲.*Hurting Officer/)
  assert.match(
    report.systems.western.chapters[12].parts[0].text,
    /sextile.*Mercury and Jupiter.*59.5664.*0.4336/,
  )
  assert.throws(() => englishNotes('bogus', {}), /Unknown chart system/)
})
test('the English CLI reads local inputs and includes time warnings without altering the month pillar', () => {
  const input = cases[48].a
  const cmd = spawnSync(process.execPath, ['src/cli.mjs', 'english', '-'], {
    encoding: 'utf8',
    input: JSON.stringify(input),
  })
  assert.equal(cmd.status, 0, cmd.stderr)
  const r = JSON.parse(cmd.stdout)
  assert.deepEqual(r, JSON.parse(JSON.stringify(englishReport(input))))
  assert.equal(r.systems.bazi.chart.pillars.month.ganZhi, '戊戌')
  assert.equal(r.timingAudit.atInstant.month, '己亥')
  assert.equal(r.timingAudit.onset.status, 'UNAVAILABLE')
})
test('MCP English chapter lookup returns citations and rejects extra fields, out-of-range chapters and private data', () => {
  const args = { id: 'FPX-049', side: 'a', system: 'bazi', chapter: 1 }
  const variations = [
    args,
    { ...args, chapter: 0 },
    { ...args, chapter: 14 },
    { ...args, system: 'unlisted' },
    { ...args, date: '1994-02-18' },
    { ...args, id: 'FPX-000' },
  ]
  const input =
    variations
      .map((a, id) =>
        JSON.stringify({
          jsonrpc: '2.0',
          id: id + 2,
          method: 'tools/call',
          params: { name: 'english_chapter', arguments: a },
        }),
      )
      .join('\n') + '\n'
  const init =
    readFileSync('examples/mcp.jsonl', 'utf8').trim().split('\n').slice(0, 2).join('\n') + '\n'
  const run = spawnSync(process.execPath, ['src/mcp.mjs'], {
    input: init + input,
    encoding: 'utf8',
  })
  assert.equal(run.status, 0, run.stderr)
  const [, first, ...rest] = run.stdout.trim().split('\n').map(JSON.parse)
  const x = first.result.structuredContent
  assert.equal(x.language, 'en')
  assert.equal(x.appVersion, appVersion)
  assert.equal(x.timingAudit.atInstant.month, '己亥')
  assert.match(x.chapterURL, /side=A&system=bazi&chapter=temperament$/)
  assert.equal(x.citation.id, args.id)
  assert.equal(x.fields.length, x.reading.evidence.length)
  assert(x.timingNote && x.attribution.license.includes('creativecommons.org'))
  assert.equal(rest.length, 5)
  assert(rest.slice(0, 4).every((o) => o.error.code === -32602))
  assert.equal(rest.at(-1).result.isError, true)
  assert.equal(JSON.parse(readFileSync('extension/manifest.json', 'utf8')).tools.length, 12)
})
