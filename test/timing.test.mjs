import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { chart, timingAudit, appVersion, verificationVersion, version } from '../src/index.mjs'
import { example } from '../src/cases.mjs'
import { notice } from '../web/timing.mjs'
import { resource, verifyCase } from '../src/library.mjs'
const read = (s) => readFileSync(s, 'utf8')
const pairs = read('data/pairs.jsonl').trim().split('\n').map(JSON.parse)
const summary = JSON.parse(read('verification/results.json'))
const en = (x) => x

test('each stored cross-check belongs to the original side and agrees with the term lookup', () => {
  assert.equal(appVersion, JSON.parse(read('package.json')).version)
  assert.equal(version, '1.0.0')
  assert.deepEqual(resource('fatepal://library/verification').results, summary)
  const different = [],
    clocks = []
  let zoneSides = 0
  for (const p of pairs) {
    const info = verifyCase(p.id)
    assert.equal(info.datasetVersion, p.version)
    assert.equal(verificationVersion, '1.1.0')
    assert.equal(info.software, verificationVersion)
    for (const [i, key] of ['left', 'right'].entries()) {
      const row = info.rows[i],
        src = p[key],
        a = timingAudit(src)
      assert.equal(row.side, i ? 'B' : 'A')
      assert.equal(row.id, p.id)
      assert.equal(row.topic, p.topic)
      assert.equal(row.publishedPillars, src.pillars)
      assert.equal(Date.parse(row.utc), Date.parse(src.instant))
      assert.equal(row.placementDate, src.ziweiDate)
      assert.equal(row.ascendantSign, src.ascendantSign)
      assert.equal(row.zone, p.zone || '')
      if (row.zone) {
        zoneSides++
        assert.equal(row.fold, i)
      }
      assert.equal(row.differentPillars, a.different.join(','))
      assert.equal(row.instantPillars.split(' ')[0], a.atInstant.year)
      assert.equal(row.instantPillars.split(' ')[1], a.atInstant.month)
      assert.equal(Number(row.ziweiMinusBaziSeconds), a.clockDeltaSeconds)
      for (const k of ['sun', 'moon', 'ascendant', 'midheaven']) {
        const diff = (((src[k] - row[k + 'RefDeg'] + 540) % 360) - 180) * 3600
        assert.ok(Math.abs(diff - row[k + 'DeltaArcsec']) < 0.0002)
      }
      const id = p.id + '-' + row.side
      if (a.different.length) {
        different.push(id)
        assert.equal(a.nearestJie.name, '立冬')
        assert.equal(a.nearestJie.utc, '2021-11-07T04:58:47Z')
        assert.equal(info.winter225UTC, '2021-11-07T04:58:46Z')
        assert.match(info.warning, /己亥/)
        assert.match(notice(a, en), /戊戌.*己亥/)
      } else assert.equal(info.warning, undefined)
      if (a.clockDeltaSeconds) {
        clocks.push(id)
        assert.match(notice(a, en), /BaZi clock.*Zi Wei clock/)
      } else if (!a.different.length) assert.equal(notice(a, en), '')
    }
  }
  assert.deepEqual(different, summary.differentPillars)
  assert.deepEqual(clocks, summary.differentClocks)
  assert.equal(zoneSides, 48)
  for (const key of ['FP-031', 'FPX-000', 'FPX-169', '..', 'fpx-049', null])
    assert.throws(() => verifyCase(key))
})

test('the winter mismatch is disclosed without substituting pillars in the report', () => {
  for (const p of pairs.filter((pair) => pair.topic === 'fold')) {
    for (const [side, name] of [
      ['a', 'left'],
      ['b', 'right'],
    ]) {
      const result = chart(p[side]),
        a = result.timingAudit
      assert.deepEqual(result.summary, p[name])
      assert.equal(a.onset.status === 'UNAVAILABLE', a.different.length > 0)
      if (a.different.length) {
        assert.equal(a.onset.reason, 'PILLAR_TERM_BOUNDARY_MISMATCH')
        assert.equal(a.onset.fallback, 'LEGACY_SHICHEN_V1')
        assert.equal(result.systems.bazi.chart.pillars.month.ganZhi, '戊戌')
        assert.equal(a.atInstant.month, '己亥')
        assert.match(notice(a, en), /earlier luck-cycle estimate/)
      }
    }
  }
})

test('switching the year at Spring Commences flags both pillars, with control and date limits', () => {
  const local = { ...example, date: '2024-02-04', longitude: 0, offset: 0, solar: false }
  const before = chart({ ...local, time: '08:20' }).timingAudit
  const after = chart({ ...local, time: '09:10' }).timingAudit
  assert.deepEqual(before.different, [])
  assert.deepEqual(after.different, ['year', 'month'])
  assert.deepEqual(after.chartTerms, { year: '癸卯', month: '乙丑' })
  assert.deepEqual(after.atInstant, { year: '甲辰', month: '丙寅' })
  assert.equal(after.nearestJie.name, '立春')
  for (const x of [
    { date: '1901-01-01', time: '00:01', offset: 14 },
    { date: '2098-12-31', time: '23:59', offset: -12 },
  ])
    assert.deepEqual(chart({ ...example, ...x }).timingAudit.different, [])
})

test('CLI and MCP report stored reference rows and reject unrelated inputs', () => {
  function run(file, args, input) {
    return spawnSync(process.execPath, [file, ...args], { input, encoding: 'utf8' })
  }
  assert.deepEqual(
    JSON.parse(run('src/cli.mjs', ['verify', 'FPX-049']).stdout),
    verifyCase('FPX-049'),
  )
  assert.equal(run('src/cli.mjs', ['verify', 'FP-049']).status, 1)
  const found = JSON.parse(run('src/cli.mjs', ['timing', 'examples/fold.json']).stdout)
  assert.equal(found.atInstant.month, '己亥')
  const req = (id, name, args) =>
    JSON.stringify({ jsonrpc: '2.0', method: 'tools/call', id, params: { name, arguments: args } })
  const lines = read('examples/mcp.jsonl').trim().split('\n').slice(0, 2)
  lines.push(
    req(10, 'verify_case', { id: 'FPX-049' }),
    req(11, 'compare_case', { id: 'FPX-053' }),
    req(12, 'verify_case', { id: 'FPX-049', path: 'unknown' }),
  )
  const reply = run('src/mcp.mjs', [], lines.join('\n') + '\n')
    .stdout.trim()
    .split('\n')
    .map(JSON.parse)
  const result = (id) => reply.find((x) => x.id === id)
  assert.deepEqual(result(10).result.structuredContent, verifyCase('FPX-049'))
  assert.match(result(11).result.structuredContent.timingNote, /己亥/)
  assert.ok(result(12).error || result(12).result?.isError)
})
