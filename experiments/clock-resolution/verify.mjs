// MIT · FatePal contributors. Reads fixed synthetic fixtures. No network, execution of other programs or file writes.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import bz from '@openfate/bazi-engine'
import { reversePillars } from '../pillar-reverse/index.mjs'

const read = name => JSON.parse(readFileSync(new URL(name, import.meta.url), 'utf8'))
const cases = [
  ['before', '癸卯 乙丑 戊戌 庚申', '15:00', '16:27', 88, ['15:00', '16:00']],
  ['after', '甲辰 丙寅 戊戌 庚申', '16:28', '16:59', 32, []],
]
const { exchanges, forwardIndex, source } = read('observations.json')
const boundary = 'ZI_HOUR_23'
const date = '2024-02-04'
const digest = line => createHash('sha256').update(line).digest('hex')
const pad = x => String(x).padStart(2, '0')
const label = m => pad(Math.floor(m / 60)) + ':' + pad(m % 60)
const line = pillars => ['year', 'month', 'day', 'hour'].map(k => pillars[k].ganZhi).join(' ')
const calc = (month, day, h, m) =>
  line(bz.generatePillarsFromSolar(2024, month, day, h, m, 0, boundary).pillars)
const call = (id, name, args) => ({ jsonrpc: '2.0', method: 'tools/call', params: { name, arguments: args }, id })
const firstProbe = 16 * 60 + 27
const forward = m => call(11 + m - firstProbe, 'calculate_bazi_chart', {
  year: 2024, month: 2, day: 4, hour: Math.floor(m / 60), minute: m % 60, second: 0,
  gender: 'female', timezone: 8, dstOffset: 0, longitude: 120, enableTrueSolarTime: false,
  dayBoundaryMode: boundary, calendarType: 'solar',
})
const reverse = cases.map(([, bazi], i) => call(i + 3, 'reverse_bazi_to_solar_times',
  { bazi, startYear: 2024, endYear: 2024, dayBoundaryMode: boundary, limit: 100 }))
// The original request IDs are retained so the response hashes can be compared across runs.
const probes = Array.from({ length: 34 }, (_, i) => forward(firstProbe + i))
const frames = [
  { jsonrpc: '2.0', id: 1, method: 'initialize', params: {
    protocolVersion: '2025-11-25', capabilities: {},
    clientInfo: { name: 'clock-resolution', version: '1.0.0' },
  } },
  { jsonrpc: '2.0', method: 'notifications/initialized', params: {} },
  { jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} },
  ...reverse, ...probes,
]

function output(reply, id) {
  assert.equal(reply.id, id)
  assert.equal(reply.jsonrpc, '2.0')
  assert(!reply.error && !reply.result.isError)
  const { content, structuredContent } = reply.result
  assert.deepEqual(JSON.parse(content[0].text), structuredContent)
  assert.equal(structuredContent.attribution.brand, 'OpenFate.ai')
  return structuredContent.data
}

function verifyExchange(record, request) {
  assert.deepEqual(record.request, request)
  assert.equal(digest(JSON.stringify(record.reply) + '\n'), record.responseSHA256)
  return output(record.reply, request.id)
}

function checkForward(value, request, row) {
  const { metadata, pillars, calendar } = value.chart
  assert.equal(metadata.trueSolarTimeApplied, false)
  assert.equal(metadata.dayBoundaryMode, boundary)
  assert.equal(metadata.timezoneBasis, 8)
  assert.equal(metadata.longitude, 120)
  assert.equal(metadata.dstOffset, 0)
  for (const k of ['year', 'month', 'day', 'hour', 'minute', 'second']) {
    assert.equal(calendar.civilSolar[k], request.params.arguments[k])
    assert.equal(calendar.calculationSolar[k], request.params.arguments[k])
  }
  assert.equal(line(pillars), row.pillars)
}

function verifyFixtures() {
  assert.equal(source.commit, '610e1ede20f245992b64cdfe11660e7d6a124d74')
  assert.equal(source.version, '0.8.0')
  assert.equal(forwardIndex.length, probes.length)
  const check = verifyExchange(exchanges.forward, forward(16 * 60 + 35))
  for (const [i, row] of forwardIndex.entries()) {
    const minute = firstProbe + i
    const request = probes[i]
    assert.equal(row.id, request.id)
    assert.equal(row.time, label(minute))
    assert.match(row.responseSHA256, /^[a-f0-9]{64}$/)
    assert.equal(row.pillars, calc(2, 4, Math.floor(minute / 60), minute % 60))
    if (row.time === '16:35') {
      assert.equal(row.responseSHA256, exchanges.forward.responseSHA256)
      checkForward(check, request, row)
    }
  }
  for (const [i, [tag, pillars, , , , hours]] of cases.entries()) {
    const q = read(tag + '.json')
    assert.deepEqual(q, {
      pillars, from: '2024-01-01T00:00', to: '2024-12-31T23:59',
      longitude: 120, offset: 8, solar: false, midnight: false, probe: date + 'T16:35',
    })
    const reply = verifyExchange(exchanges[tag], reverse[i])
    assert.deepEqual(reply.matches.map(x => x.solarDateTime), hours.map(t => date + ' ' + t + ':00'))
    for (const m of reply.matches) {
      assert.equal(['year', 'month', 'day', 'hour'].map(k => m.pillars[k]).join(' '), pillars)
    }
  }
}

function runLocal() {
  // UTC accessors enumerate civil labels without consulting the computer's local zone.
  const hours = new Map(cases.map(([, p]) => [p, []]))
  let checkedHours = 0
  for (let t = Date.UTC(2024, 0, 1); t < Date.UTC(2025, 0, 1); t += 3600000) {
    const d = new Date(t)
    const p = calc(d.getUTCMonth() + 1, d.getUTCDate(), d.getUTCHours(), 0)
    hours.get(p)?.push(d.toISOString().slice(0, 16))
    checkedHours++
  }
  assert.equal(checkedHours, 8784)
  // Direct forward checks include the minutes just outside the two-hour Shen branch.
  const around = []
  for (let m = 14 * 60 + 59; m <= 17 * 60; m++) {
    around.push({ time: label(m), pillars: calc(2, 4, Math.floor(m / 60), m % 60) })
  }
  assert.equal(around.length, 122)
  assert.equal(around[0].pillars, '癸卯 乙丑 戊戌 己未')
  assert.equal(around.at(-1).pillars, '甲辰 丙寅 戊戌 辛酉')
  const results = {}
  for (const [tag, pillars, first, last, minutes, expectedHours] of cases) {
    assert.deepEqual(hours.get(pillars), expectedHours.map(h => date + 'T' + h))
    const matching = around.filter(a => a.pillars === pillars).map(a => a.time)
    assert.equal(matching.length, minutes)
    assert.equal(matching[0], first)
    assert.equal(matching.at(-1), last)
    const report = reversePillars(read(tag + '.json'))
    assert.equal(report.status, 'matched')
    assert.deepEqual(report.coverage, {
      wallMinutes: 527040, gapMinutes: 0, foldMinutes: 0, instants: 527040, unsupported: 0,
      checked: 527040, matchingMinutes: minutes, matchingInstants: minutes,
    })
    assert.equal(report.matches.length, 1)
    const span = report.matches[0]
    assert.equal(span.minutes, minutes)
    assert.equal(span.first.local, date + 'T' + first)
    assert.equal(span.last.local, date + 'T' + last)
    for (const edge of [span.first, span.last]) assert.equal(edge.pillars, pillars)
    assert.equal(report.probe.candidates.length, 1)
    const probe = report.probe.candidates[0]
    assert.equal(probe.match, tag === 'after')
    assert.equal(probe.pillars, cases[1][1])
    results[tag] = { pillars, hourlyMatches: hours.get(pillars), first, last, minutes, matchAt1635: probe.match }
  }
  assert.equal(results.before.minutes + results.after.minutes, 120)
  return { date, checkedHours, checkedMinutesPerQuery: 527040, directForwardChecks: around.length, results }
}

async function checkReplies() {
  const chunks = []
  let bytes = 0
  for await (const chunk of process.stdin) {
    bytes += chunk.length
    assert(bytes <= 2097152, 'Unexpected input size')
    chunks.push(chunk)
  }
  const responses = new Map()
  for (const raw of Buffer.concat(chunks).toString('utf8').split('\n').filter(Boolean)) {
    const reply = JSON.parse(raw)
    assert(!responses.has(reply.id), 'Duplicate response')
    responses.set(reply.id, { reply, hash: digest(raw + '\n') })
  }
  assert.equal(responses.size, 38)
  assert.deepEqual(responses.get(1).reply.result.serverInfo, { name: 'openfate-bazi-mcp', version: '0.8.0' })
  const names = responses.get(2).reply.result.tools.map(t => t.name)
  for (const req of [...reverse, ...probes]) assert(names.includes(req.params.name))
  let identical = 0
  for (const record of [exchanges.before, exchanges.after, exchanges.forward]) {
    const { reply } = responses.get(record.request.id)
    assert.deepEqual(output(reply, record.request.id), output(record.reply, record.request.id))
  }
  for (const record of [exchanges.before, exchanges.after]) {
    if (responses.get(record.request.id).hash === record.responseSHA256) identical++
  }
  for (const [i, row] of forwardIndex.entries()) {
    const { reply, hash } = responses.get(row.id)
    checkForward(output(reply, row.id), probes[i], row)
    if (hash === row.responseSHA256) identical++
  }
  return { toolCalls: 36, reverseQueries: 2, forwardChecks: 34, byteIdenticalReplies: identical }
}

const args = process.argv.slice(2)
assert(args.length <= 1 && [undefined, '--emit-requests', '--check-replies'].includes(args[0]),
  'Use no arguments, --emit-requests, or --check-replies with the fixed study messages.')
verifyFixtures()
if (args[0] === '--emit-requests') {
  for (const message of frames) console.log(JSON.stringify(message))
} else {
  const result = args[0] === '--check-replies' ? await checkReplies() : runLocal()
  console.log(JSON.stringify(result, null, 2))
}
