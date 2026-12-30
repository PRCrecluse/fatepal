import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { personalReport, reportMarkdown } from '../src/personal-report.mjs'
import { reportWithTerms, markdownWithTerms, springCase } from '../src/report-terms.mjs'
import { getReport, presetRequest, words } from '../web/personal-report/model.mjs'
import { render } from '../web/personal-report/view.mjs'

const eq = assert.deepEqual
const ex = (file) => fileURLToPath(new URL('../examples/' + file, import.meta.url))
const run = (f, ...args) => execFileSync(process.execPath, [ex(f), ...args], { encoding: 'utf8' })
const md = (r) => markdownWithTerms(r)
const spring = (lang = 'en') => presetRequest(springCase.id, lang)
const preserved = (req, r) => {
  const old = personalReport(req)
  const { termReview, ...actual } = r
  eq(old, actual)
  const base = reportMarkdown(old)
  const cut = base.indexOf('\n\n') + 2
  assert.ok(md(r).startsWith(base.slice(0, cut)) && md(r).endsWith(base.slice(cut)))
}

test('two synthetic times on opposite sides of the same solar term', () => {
  for (const language of ['en', 'zh-CN', 'zh-TW']) {
    const req = spring(language)
    const report = getReport(req)
    preserved(req, report)
    const [a, b] = report.termReview.rows
    eq([a.edge.seconds, b.edge.seconds], [-127, 113])
    eq([a.chartClock, b.chartClock], ['2024-02-04 15:56:42', '2024-02-04 16:00:42'])
    eq([a.standard, b.standard], ['2024-02-04 16:25:00', '2024-02-04 16:29:00'])
    eq(a.edge.utc, '2024-02-04T08:27:07.000Z')
    eq(a.edge.utc, b.edge.utc)
    eq(a.chart, b.chart)
    eq(a.atInstant, a.chart)
    eq(b.atInstant, { year: '甲辰', month: '丙寅' })
    eq(a.different, [])
    eq(b.different, ['year', 'month'])
    assert.ok(a.chartClockMatchesTable && b.chartClockMatchesTable && !a.monthRole)
    eq(b.monthRole.day, '戊')
    assert.match(b.monthRole.chartRole, /正官/)
    assert.match(b.monthRole.atInstantRole, /偏印/)
    const h = render(words(language), report, req, springCase.id)
    assert.ok(h.indexOf('review-title') < h.indexOf('class="summary"'))
    assert.ok(md(report).indexOf('16:27:07') < md(report).indexOf(report.summary))
    for (const part of [b.monthRole.test, '甲辰 丙寅', '癸卯 乙丑', '16:27:07'])
      assert.ok(md(report).includes(part) && h.includes(part))
    const output = run('personal-report.mjs', 'work', language, springCase.id, 'both')
    assert.ok(output.endsWith(md(report)))
  }
})

test('civil clock and solar clock retain the instant and change the report independently', () => {
  const req = spring('zh-CN')
  req.left = { ...req.right }
  req.right.solar = false
  const r = reportWithTerms(req)
  const [x, y] = r.termReview.rows
  eq(x.standard, y.standard)
  eq(x.edge, y.edge)
  eq(x.atInstant, y.atInstant)
  assert.notDeepEqual(x.chart, y.chart)
  eq(x.monthRole.chartStem, '乙')
  eq(x.monthRole.atInstantStem, '丙')
  eq(y.chart, y.atInstant)
  assert.ok(!y.monthRole)
  eq(r.comparison.changedInputs, ['solar'])
})

test('month-only differences in a repeated hour stay visible away from the ten-minute display window', () => {
  const req = presetRequest('FPX-049', 'en')
  const r = reportWithTerms(req)
  preserved(req, r)
  const [a, b] = r.termReview.rows
  eq([a.different, b.different], [['month'], ['month']])
  eq([a.edge.seconds, b.edge.seconds], [1873, 5473])
  assert.ok(!a.monthRole && !b.monthRole)
  // The fixture uses the release host's tzdb. Each run must cite its own database.
  const checkedIn = readFileSync(ex('personal-report.connection.en.md'), 'utf8')
  const db = process.versions.tz ? ' · tzdb ' + process.versions.tz : ''
  eq(checkedIn.match(/ · tzdb 2026e/g)?.length, 2)
  eq(run('personal-report.mjs', 'connection', 'en', 'FPX-049', 'both'),
    checkedIn.replaceAll(' · tzdb 2026e', db))
})

test('single reports avoid unrelated changes, the ten-minute display cutoff has no effect on the chart', () => {
  for (const [time, show] of [['16:17', false], ['16:18', true], ['16:27', true], ['16:28', true], ['16:37', true], ['16:38', false]]) {
    const a = spring().left
    const req = { language: 'en', topic: 'rhythm', left: { ...a, solar: false, time } }
    const r = reportWithTerms(req)
    eq(!!r.termReview, show)
    if (show) {
      eq(r.termReview.rows.length, 1)
      assert.ok(!r.termReview.rows[0].monthRole)
    } else eq(md(r), reportMarkdown(r))
    preserved(req, r)
  }
})

test('the report adapter respects the input domain and escapes result markup', () => {
  for (const v of [
    { date: '1901-01-01', time: '00:01', offset: 14 },
    { date: '2098-12-31', time: '23:59', offset: -12 },
  ]) {
    const req = { language: 'en', topic: 'work', left: { ...springCase.a, ...v } }
    preserved(req, reportWithTerms(req))
  }
  const req = spring('zh-TW')
  const r = reportWithTerms(req)
  const bad = '<img src=x onerror="bad">'
  r.termReview.title = bad
  r.termReview.rows[1].monthRole.test = bad
  const body = render(words(req.language), r, req, '')
  assert.ok(!body.includes('<img') && body.includes('&lt;img'))
  assert.throws(() => reportWithTerms({ ...req, right: { ...req.right, time: '' } }),
    { code: 'TIME_REQUIRED', side: 'B' })
})

test('the machine-readable file is reproducible and keeps the precision limit', () => {
  const text = run('term-check.mjs')
  eq(text, readFileSync(ex('term-check.json'), 'utf8'))
  const { samples: [a, b] } = JSON.parse(text)
  eq(a.pillars, '癸卯 乙丑 戊戌 庚申')
  eq(b.pillars, a.pillars)
  eq(a.onset.status, 'CALCULATED')
  eq(b.onset.reason, 'PILLAR_TERM_BOUNDARY_MISMATCH')
  eq(b.onset.status, 'UNAVAILABLE')
})

test('the cycle start comes from a complete chart at the same UTC instant', () => {
  for (const language of ['en', 'zh-CN', 'zh-TW']) {
    const req = spring(language)
    const report = reportWithTerms(req)
    const [a, b] = report.termReview.rows.map((x) => x.cycle)
    eq(a.selected.start, '2024-02-04 20:25:00')
    eq([a.selected.intervalSeconds, a.selected.remainder, a.selected.forward], [127, 7, true])
    eq(a.civil, null)
    eq(b.selected.status, 'UNAVAILABLE')
    eq(b.selected.reason, 'PILLAR_TERM_BOUNDARY_MISMATCH')
    assert.ok(!Object.hasOwn(b.selected, 'start'))
    eq(b.civil.instant, b.selected.instant)
    eq(b.civil.pillars, '甲辰 丙寅 戊戌 庚申')
    eq(b.civil.start, '2024-02-04 19:29:00')
    eq([b.civil.intervalSeconds, b.civil.remainder, b.civil.forward], [113, 23, false])
    eq(b.civil.offset, { years: 0, months: 0, days: 0, hours: 3 })
    const alt = reportWithTerms({ ...req, right: { ...req.right, solar: false } })
    const y = alt.termReview.rows[1].cycle
    eq(y.selected, b.civil)
    eq(y.civil, null)
    const html = render(words(language), report, req, springCase.id)
    assert.ok(html.includes('<details class="term-cycle" open>'))
    for (const s of [a.selected.start, b.civil.start, b.civil.pillars]) {
      assert.ok(html.includes(s))
      assert.ok(md(report).includes(s))
    }
    preserved(req, report)
  }
})

test('an unresolved fold-month mismatch never borrows the older start estimate', () => {
  for (const solar of [false, true]) {
    const req = presetRequest('FPX-049', 'en')
    req.left.solar = req.right.solar = solar
    for (const r of reportWithTerms(req).termReview.rows) {
      eq(r.cycle.civil, null)
      eq(r.cycle.selected.status, 'UNAVAILABLE')
      assert.ok(!Object.hasOwn(r.cycle.selected, 'start'))
    }
  }
})

test('a term inside the recorded minute carries a second-zero caveat', () => {
  const req = spring()
  const x = reportWithTerms({ language: 'en', topic: 'work', left: { ...req.left, time: '16:27' } })
  const row = x.termReview.rows[0]
  eq(row.edge.seconds, -7)
  eq(row.cycle.selected.offset.hours, 0)
  eq(row.cycle.selected.remainder, 7)
  assert.match(md(x), /boundary falls inside this minute/)
  assert.doesNotMatch(md(reportWithTerms(req)), /boundary falls inside this minute/)
})

test('carry the date, direction and whole-day remainder for the term selected by the engine', () => {
  const req = spring()
  const left = { ...req.left, gender: 'male', solar: false }
  const report = reportWithTerms({ ...req, left })
  const { selected } = report.termReview.rows[0].cycle
  eq(selected.forward, false)
  assert.ok(selected.intervalSeconds > 259200)
  assert.notEqual(selected.jieUtc, report.termReview.rows[0].edge.utc.replace('.000Z', 'Z'))
  const { years, months, days, hours } = selected.offset
  eq(years * 259200 + months * 21600 + days * 720 + hours * 30 + selected.remainder, selected.intervalSeconds)
  assert.ok(md(report).includes(selected.jieUtc))
})
