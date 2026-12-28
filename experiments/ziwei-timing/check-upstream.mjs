// MIT. Accept responses to upstream.jsonl on stdin, in any order. No files or sockets opened for input.
import assert from 'node:assert/strict'
import { calculateZiweiChart, inspectZiweiPalace, explainZiweiPattern } from '../../vendor/openfate/ziwei-engine/src/index.cjs'
import { createZiweiPalaceReader } from '../../src/ziwei-palace.mjs'
import { ziweiTiming } from '../../src/ziwei-timing.mjs'

const eq = assert.deepStrictEqual

async function readReplies() {
  const chunks = []
  let total = 0
  for await (const chunk of process.stdin) {
    total += chunk.length
    assert(total <= 256 * 1024)
    chunks.push(chunk)
  }
  const replies = new Map()
  for (const line of Buffer.concat(chunks).toString('utf8').trim().split(/\r?\n/)) {
    const { jsonrpc, id, result, error } = JSON.parse(line)
    assert(jsonrpc === '2.0' && !error && result && Number.isInteger(id) && id >= 1 && id <= 6)
    assert(!replies.has(id))
    replies.set(id, result)
  }
  eq(replies.size, 6)
  return replies
}

async function verify() {
  const replies = await readReplies()
  const version = replies.get(1).serverInfo.version
  eq(version, '0.8.0')
  const tools = replies.get(2).tools
  const names = tools.filter((t) => t.name.includes('ziwei')).map((t) => t.name).sort()
  eq(names, ['calculate_ziwei_chart','detect_ziwei_patterns','inspect_ziwei_palace','read_ziwei_chapter'])
  const data = (id) => {
    const result = replies.get(id)
    assert(!result.isError)
    return result.structuredContent.data
  }
  const raw = await calculateZiweiChart({
    datetime: '1995-06-15T09:37:00+08:00', gender: 'female',
    longitude: 120, clock: 'civil', dayBoundary: 'midnight',
  })
  const reader = createZiweiPalaceReader({
    date: '1995-06-15', time: '09:37', offset: 8, longitude: 120, latitude: 30.25,
    gender: 'female', solar: false, midnight: true,
  })
  try { eq(reader.root(), raw) } finally { reader.close() }
  eq(data(3), raw)
  eq(JSON.parse(replies.get(3).content[0].text).data, raw)
  const palace = inspectZiweiPalace(raw, 11)
  for (const key of Object.keys(palace)) eq(data(4)[key], palace[key])
  eq(data(5).chart, raw)
  eq(data(5).pattern, explainZiweiPattern(raw, 'wind-cloud'))
  assert(replies.get(6).isError === true && !replies.get(6).structuredContent)

  const view = ziweiTiming(data(3), '2025-08-08')
  const indices = Object.fromEntries(Object.entries(view.layers).map(([k, v]) => [k, v.index]))
  eq(indices, { natal: 11, decadal: 1, age: 5, yearly: 3, monthly: 9 })
  return { version, names, natalMatches: true, palaceMatches: true, patternMatches: true,
    extraTargetDateRejected: true, calculatedLocally: { date: view.date, indices } }
}

try {
  console.log(JSON.stringify(await verify(), null, 2))
} catch {
  process.stderr.write('Expected the six OpenFate MCP 0.8.0 replies to the published synthetic requests.\n')
  process.exitCode = 1
}
