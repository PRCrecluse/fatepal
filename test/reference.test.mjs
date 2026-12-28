import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createHash } from 'node:crypto'
import { buildReferences } from '../scripts/reference.mjs'

test('every public dataset page and text mirror refers to the same version and IDs', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'fatepal-guides-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const base = 'https://example.org/fatepal/'
  const urls = buildReferences(dir + '/', base)
  const load = (file) => readFileSync(join(dir, file), 'utf8')
  assert.equal(new Set(urls).size, 6)
  for (const url of urls) {
    const path = url.slice(base.length)
    const text = load(path + 'index.md')
    const html = load(path + 'index.html')
    const m = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])[
      '@graph'
    ]
    const data = m.find((o) => o['@type'] === 'Dataset')
    const checks = path.endsWith('four-pillars/')
    const file = checks ? 'checks/cases.jsonl' : 'pairs.jsonl'
    const rows = load(file).trim().split('\n').map(JSON.parse)
    const fragments = [...html.matchAll(/ id="([^"]+)"/g)].map((x) => x[1])
    assert.equal(fragments.length, new Set(fragments).size)
    for (const [_, id] of html.matchAll(/href="#([^"]+)"/g)) assert(fragments.includes(id))
    assert(html.includes('rel="canonical" href="' + url + '"'))
    assert.equal((html.match(/rel="alternate" hreflang=/g) || []).length, 4)
    assert.equal((html.match(/<h1>/g) || []).length, 1)
    assert.equal(data.url, url)
    assert.equal(data.version, '1.0.0')
    assert.equal(data.distribution[0].contentUrl, base + file)
    assert.equal(data.distribution[1].contentUrl, base + file.replace('.jsonl', '.parquet'))
    assert.equal(rows.length, checks ? 48 : 168)
    assert.deepEqual(
      [...html.matchAll(/<tr id="(FPX?-\d+)"/g)].map((x) => x[1]),
      rows.map((o) => o.id),
    )
    assert(text.includes('[' + data.name + '](' + url + ')'))
    for (const [_, id] of text.matchAll(/\[(FPX?-\d+)\]/g)) assert(fragments.includes(id))
    for (const item of data.distribution) assert(text.includes(item.contentUrl))
    assert.match(text, checks ? /FP-044/ : /FPX-099/)
  }
  for (const entry of load('SHA256SUMS').trim().split('\n')) {
    const [sha, file] = entry.split('  ')
    const hash = createHash('sha256')
      .update(readFileSync(join(dir, file)))
      .digest('hex')
    assert.equal(hash, sha)
  }
})

test('transcription fixtures distinguish syntax, invalid columns and checks that must be skipped', () => {
  const rows = readFileSync('data/checks/cases.jsonl', 'utf8').trim().split('\n').map(JSON.parse)
  assert(rows.every((o) => o.synthetic && o.ok === (o.failed.length === 0)))
  assert.deepEqual(rows[15].failed, ['format'])
  assert.equal(rows[15].input, '   ')
  assert.equal(rows[30].expected_month, '丙寅')
  assert.deepEqual(rows[43].pillars, ['甲辰', '', '甲午', '庚子'])
  assert.deepEqual(rows[43].failed, ['month', 'day_hour'])
  assert.deepEqual(rows[43].skipped, ['year_month'])
  assert.deepEqual(rows[47].pillars, ['', '', '', ''])
  assert.deepEqual(rows[47].skipped, ['year_month', 'day_hour'])
})
