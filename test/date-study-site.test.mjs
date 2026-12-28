// MIT. Check the static text and metadata independently of the browser bundle.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { buildDateStudySite } from '../scripts/date-study-site.mjs'
import { project } from '../src/index.mjs'

test('the timing comparison is readable and verifiable without executing the app', async (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'fatepal-dates-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const base = 'https://example.org/fatepal/'
  const paths = ['', 'zh-cn/', 'zh-tw/']
  const languages = ['en', 'zh-CN', 'zh-TW']
  const urls = await buildDateStudySite(dir, base)
  assert.deepEqual(
    urls,
    paths.map((p) => base + p + 'date-study/'),
  )
  for (const [i, p] of paths.entries()) {
    const read = (name) => readFileSync(join(dir, p, 'date-study', name), 'utf8')
    const h = read('index.html'),
      m = read('index.md')
    const parts = Array.from(h.matchAll(/<(style|script)[^>]*>([\s\S]*?)<\/\1>/gi))
    assert.equal(parts.length, 3)
    const policy = h.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)[1]
    for (const [, , body] of parts) {
      const digest = createHash('sha256').update(body).digest('base64')
      assert.ok(policy.includes("'sha256-" + digest + "'"))
    }
    for (const key of ['default-src', 'connect-src', 'base-uri', 'form-action']) {
      assert.ok(policy.includes(key + " 'none'"))
    }
    assert.doesNotMatch(policy, /unsafe-inline|unsafe-eval/)
    const ld = JSON.parse(h.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1])
    assert.equal(ld.url, urls[i])
    assert.equal(ld.inLanguage, languages[i])
    assert.equal(ld['@type'], 'WebApplication')
    assert.equal(ld.isBasedOn.codeRepository, project)
    assert.equal(ld.isBasedOn['@type'], 'SoftwareSourceCode')
    assert.ok(m.startsWith('# ' + ld.name + '\n'))
    const markup = h.replace(/<(style|script)[^>]*>[\s\S]*?<\/\1>/gi, '')
    assert.ok(markup.includes('rel="canonical" href="' + urls[i] + '"'))
    assert.doesNotMatch(
      markup,
      /<(?:input|select|textarea)\b[^>]*\sname=|<form\b[^>]*\saction=|<iframe\b/,
    )
    assert.equal(markup.match(/<h1\b/g).length, 1)
    assert.equal(markup.match(/data-case="\d"/g).length, 6)
    for (const [j, u] of urls.entries()) {
      assert.ok(markup.includes('hreflang="' + languages[j] + '" href="' + u + '"'))
      assert.ok(m.includes('](' + u + 'index.md)'))
    }
    for (const value of [markup, m]) {
      for (const path of [
        'luck-cycle',
        'ziwei-timing',
        'birth-seconds',
        'transit-aspects',
        'personal-report',
      ]) {
        assert.ok(value.includes(base + p + path + '/'), languages[i] + ' ' + path)
      }
      for (const key of [
        '2002-12-01',
        '2002-12-17',
        '2002-11-27',
        '辛亥',
        '癸未',
        '16:27:07',
        '5.99999227',
        '6.00000376',
        '05:30',
        '06:30',
      ]) {
        assert.ok(value.includes(key), languages[i] + ' ' + key)
      }
      assert.doesNotMatch(value, /NaN|\[object Object\]|undefined/)
    }
  }
})
