import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createHash } from 'node:crypto'
import { buildVerification } from '../scripts/verification.mjs'
import { verificationVersion } from '../src/index.mjs'

test('the three clock studies publish the same readings, units, citations and signed differences', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'fatepal-crosscheck-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const root = 'https://example.org/fatepal/'
  const urls = buildVerification(dir + '/', root)
  const read = (file) => readFileSync(join(dir, file), 'utf8')
  const rows = read('verification/rows.jsonl').trim().split('\n').map(JSON.parse)
  assert.equal(rows.length, 336)
  const [keys, ...values] = read('verification/rows.csv').trim().split('\n')
  assert.equal(keys, Object.keys(rows[0]).join(','))
  assert.equal(values.length, 336)
  for (const [i, row] of rows.entries()) assert.equal(values[i], Object.values(row).join(','))
  assert.deepEqual(
    urls.map((u) => u.slice(root.length)),
    ['verification/', 'zh-cn/verification/', 'zh-tw/verification/'],
  )
  for (const entry of read('verification/SHA256SUMS').trim().split('\n')) {
    const [sha, file] = entry.split('  ')
    assert.equal(
      sha,
      createHash('sha256')
        .update(read('verification/' + file))
        .digest('hex'),
    )
    assert.equal(read('verification/' + file), readFileSync('verification/' + file, 'utf8'))
  }
  for (const url of urls) {
    const local = url.slice(root.length)
    const html = read(local + 'index.html')
    const md = read(local + 'index.md')
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])[
      '@graph'
    ]
    const dataset = graph.find((o) => o['@type'] === 'Dataset')
    assert.equal(dataset.version, verificationVersion)
    assert.equal(dataset.version, '1.1.0')
    assert.equal(dataset.url, url)
    assert.equal(dataset.distribution.length, 3)
    assert.equal((html.match(/hreflang=/g) || []).length, 7)
    assert(html.includes('rel="canonical" href="' + url + '"'))
    const anchors = [...html.matchAll(/ id="([^"]+)"/g)].map((x) => x[1])
    assert.equal(new Set(anchors).size, anchors.length)
    assert.deepEqual(
      anchors.filter((o) => o.startsWith('FPX-')),
      rows.map((r) => r.id + '-' + r.side),
    )
    for (const s of [
      '04:58:46',
      '04:58:47',
      'FPX-053',
      '戊戌',
      '己亥',
      '13.022″',
      'DE421',
      'rows.jsonl',
      'check.py',
      'CC BY 4.0',
    ]) {
      assert(html.includes(s), s)
      assert(md.includes(s), s)
    }
    for (const id of JSON.parse(read('verification/results.json')).differentPillars)
      assert(md.includes(url + '#' + id))
    for (const d of dataset.distribution) assert(md.includes(d.contentUrl))
  }
})
