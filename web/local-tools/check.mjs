// SPDX-License-Identifier: MIT
// An offline stdio client for the synthetic fixtures shipped in this directory.
// It does not take birth data, a server command, a shell string or a configuration file.
import { fileURLToPath } from 'node:url'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { createInterface } from 'node:readline'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'

const path = f => fileURLToPath(new URL(f, import.meta.url))
const read = f => readFileSync(path(f), 'utf8')
const { cases, groups, protocol, appVersion } = JSON.parse(read('catalog.json'))
const { tools } = JSON.parse(read('tools.json'))
const args = process.argv.slice(2)
const stations = JSON.parse(read('cities.json')).stations
const city = args.length === 2 && args[0] === '--city' && stations.find(s => s.key === args[1])
const selected = city ? city.rows.map(r => ({...r,flags:city.flags,group:0}))
  : args.length === 0 ? cases : cases.filter(v => args[0] === v.name)
if ((!city && args.length > 1) || !selected.length) {
  console.error('Usage: node check.mjs [tool]\n' + cases.map(v => v.name).join('\n'))
  console.error('Usage: node check.mjs --city <key>\n' + stations.map(s => s.key).join(' '))
  process.exit(2)
}
const enabled = groups.filter((g, i) => i === 0 || selected.some(v => v.group === i)).map(g => g.flag)
const names = cases.filter(v => v.flags.every(f => enabled.includes(f))).map(v => v.name)
const expected = tools.filter(t => names.includes(t.name))
assert.deepEqual(expected.map(t => t.name), names)
function cityFrames() {
  const text = read('cities/' + city.key + '.jsonl')
  assert.equal(createHash('sha256').update(text).digest('hex'), city.sha256)
  const frames = text.trimEnd().split('\n').map(JSON.parse)
  assert.deepEqual(frames.slice(3), selected.map(v => v.request))
  return selected.map((v,i) => {
    assert.equal(frames[3+i].params.name, v.name)
    return [...frames.slice(0,3),frames[3+i]]
  })
}
const samples = city ? cityFrames() : selected.map(row => {
  const text = read('examples/' + row.name + '.jsonl')
  assert.equal(createHash('sha256').update(text).digest('hex'), row.sha256)
  const frames = text.trimEnd().split('\n').map(JSON.parse)
  assert.equal(frames.length, 4)
  assert.deepEqual(frames[3], row.request)
  assert.equal(frames[3].params.name, row.name)
  return frames
})
const child = spawn(process.execPath, [path('fatepal.mjs'), ...enabled], {
  stdio: ['pipe', 'pipe', 'inherit'], shell: false,
})
const watchdog = setTimeout(() => child.kill(), 120000)
const closed = once(child, 'close')
const output = createInterface({ input: child.stdout, crlfDelay: Infinity })[Symbol.asyncIterator]()
const send = message => child.stdin.write(JSON.stringify(message) + '\n')
const response = async message => {
  send(message)
  const line = await output.next()
  assert.equal(line.done, false, 'Unexpected end of MCP stream')
  const envelope = JSON.parse(line.value)
  assert.equal(envelope.id, message.id)
  assert.equal(envelope.jsonrpc, '2.0')
  assert(!envelope.error && envelope.result && !envelope.result.isError)
  return envelope.result
}
let tested = 0
try {
  const [start, ready, list] = samples[0]
  const init = await response(start)
  assert.equal(init.protocolVersion, protocol)
  assert.equal(init.serverInfo.version, appVersion)
  assert.equal(init.serverInfo.name, 'fatepal-local')
  send(ready)
  assert.deepEqual((await response(list)).tools, expected)
  for (const [index, row] of selected.entries()) {
    const request = { ...samples[index][3], id: index + 3 }
    const { structuredContent: data } = await response(request)
    for (const { pointer, operation, equals } of row.checks) {
      let found = data
      for (const segment of pointer.slice(1).split('/')) {
        const key = segment.replaceAll('~1', '/').replaceAll('~0', '~')
        assert(Object.hasOwn(found, key), row.name + ' ' + pointer)
        found = found[key]
      }
      if (operation === 'count') {
        assert(Array.isArray(found))
        found = found.length
      } else assert.equal(operation, 'value')
      assert.deepEqual(found, equals, row.name + ' ' + pointer)
      tested++
    }
    const info = city ? { city:city.key, label:row.label } : {}
    console.log(JSON.stringify({ ...info, tool: row.name, checks: row.checks, structuredContent: data }))
  }
  child.stdin.end()
  assert((await output.next()).done)
  assert.deepEqual(await closed, [0, null])
  console.error('OK · ' + selected.length + ' synthetic requests · ' + tested + ' checks')
} finally {
  clearTimeout(watchdog)
  if (child.exitCode === null) child.kill()
}
