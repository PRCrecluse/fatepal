// Run with node --test test/report-site.test.mjs using the locked dependencies.
import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { appVersion, version, project } from '../src/index.mjs'
import {
  languages,
  titles,
  presets,
  prefixes,
  words,
  presetRequest,
  getReport,
  fmtOffset,
  topicIds,
} from '../web/personal-report/model.mjs'
import { render } from '../web/personal-report/view.mjs'
import { editor } from '../web/personal-report/input.mjs'
import { buildReportSite } from '../scripts/report-site.mjs'
const read = (f) => readFileSync(f, 'utf8')

test('the format identifier and the release being cited are independent', () => {
  for (const [f, ver] of [
    ['CITATION.cff', appVersion],
    ['data/CITATION.cff', version],
    ['data/checks/CITATION.cff', version],
  ]) {
    const cff = read(new URL('../' + f, import.meta.url))
    assert.equal(cff.match(/^cff-version: (.+)$/m)?.[1], '1.2.0')
    assert.equal(cff.match(/^version: "(.+)"$/m)?.[1], ver)
    if (f === 'CITATION.cff')
      assert.ok(cff.includes(project + '/releases/tag/v' + appVersion + '"'))
  }
})

test('three questions, three synthetic pairs and three languages render traceable findings', () => {
  const keys = new Set()
  for (const language of languages)
    for (const { id } of presets)
      for (const topic of topicIds) {
        const req = { ...presetRequest(id, language), topic }
        const r = getReport(req)
        const h = render(words(language), r, req, id)
        assert.ok(h.includes(id) && h.includes(r.sides[0].clocks.dayStartsAt))
        assert.equal(h.match(/class="reading"/g).length, 3)
        assert.equal(h.match(/class="source"/g).length, 6)
        assert.equal(h.match(/id="question"/g).length, 1)
        assert.equal(h.match(/class="chapter"/g).length, r.comparison.chapters.length)
        assert.equal(
          h.match(/<dt><code>/g).length,
          r.sides.flatMap((s) => s.sections.flatMap((sec) => sec.evidence)).length,
        )
        assert.doesNotMatch(h, /undefined|\[object Object\]|<script/i)
        keys.add(r.summary + ' ' + r.question + ' ' + language)
      }
  assert.ok(keys.size >= 3 * languages.length)
  assert.equal(fmtOffset(-3.5), 'UTC−03:30')
  assert.equal(fmtOffset(5.75), 'UTC+05:45')
  assert.throws(() => presetRequest('FPX-999', 'en'), RangeError)
})

test('single input omits the comparison and escapes external text, including in form fields', () => {
  const req = presetRequest(presets[0].id, 'en')
  delete req.right
  const r = getReport(req)
  const injection = '<img src=x onerror="bad"> & <script>bad</script>'
  r.sides[0].finding = injection
  r.sides[0].sections[0].evidence[0].value = { x: injection }
  req.left.timeZone = injection
  const h = render(words('en'), r, req, '')
  assert.ok(!h.includes('class="cross"') && !h.includes('#changes'))
  assert.equal(h.match(/class="source"/g).length, 3)
  for (const markup of [h, editor(words('en'), req, '')]) {
    assert.doesNotMatch(markup, /<img|<script/i)
    assert.ok(markup.includes('&lt;img'))
  }
})

test('each published report includes a static result, alternate links and matching script and style hashes', async () => {
  const path = mkdtempSync(join(tmpdir(), 'personal-report-'))
  try {
    const base = 'https://example.org/fatepal/'
    const urls = await buildReportSite(path, base)
    assert.deepEqual(
      urls,
      prefixes.map((p) => base + p + 'personal-report/'),
    )
    for (const [i, prefix] of prefixes.entries()) {
      const here = join(path, prefix, 'personal-report')
      const h = read(join(here, 'index.html')),
        m = read(join(here, 'index.md'))
      const contents = [...h.matchAll(/<(style|script)[^>]*>([\s\S]*?)<\/\1>/gi)]
      assert.equal(contents.length, 3)
      for (const [, , source] of contents) {
        const digest = createHash('sha256').update(source).digest('base64')
        assert.ok(h.includes("'sha256-" + digest + "'"))
      }
      assert.ok(h.includes('rel="canonical" href="' + urls[i] + '"'))
      assert.ok(h.includes('content="no-referrer"'))
      assert.ok(h.includes("connect-src 'none'") && h.includes("form-action 'none'"))
      assert.ok(h.includes('<html lang="' + languages[i] + '">'))
      assert.equal(h.match(/<h1>/g).length, 1)
      assert.ok(
        !/<script\s+src|\bon(click|submit|change)\s*=/.test(
          h.split('<body>')[1].split('<script>')[0],
        ),
      )
      for (const val of [
        ...titles,
        ...urls,
        ...presets.map((p) => p.id),
        '2016-06-20',
        '05:30Z',
        '06:30Z',
        '00:31:26',
      ]) {
        assert.ok(h.includes(val) && m.includes(val), val)
      }
    }
  } finally {
    rmSync(path, { recursive: true, force: true })
  }
})
