// MIT. Send only the fixed synthetic fixtures from run.mjs to two local stdio processes.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { join } from 'node:path'
import { createInterface } from 'node:readline'

const digest = (text) => createHash('sha256').update(text).digest('hex')
const json = (root, file) => JSON.parse(readFileSync(join(root, file), 'utf8'))

// The digest identifies one checkout and its tsc output. It does not establish trust.
export function verify(root, other) {
  const files = ['package.json', 'package-lock.json', 'src/mcp.ts', 'src/natal-tools.ts',
    'src/stdio.ts', 'dist/mcp.js', 'dist/natal-tools.js', 'dist/stdio.js']
  function include(dir) {
    for (const entry of readdirSync(join(other, dir), { withFileTypes: true })) {
      const name = dir + '/' + entry.name
      if (entry.isDirectory()) include(name)
      else if (entry.isFile() && !entry.name.startsWith('.')) files.push(name)
    }
  }
  include('engines')
  const tree = files.sort().map((file) => {
    const data = readFileSync(join(other, file), 'utf8').replaceAll('\r\n', '\n')
    return file + '\t' + digest(data) + '\n'
  })
  assert.equal(digest(tree.join('')), 'b18e246afd8e6ae5bd8588ebb48bf42f0757d082b0f0bc75bccfc352d3d8c38b',
    'Use the documented OpenFate source, dependencies and compiled entry')
  const versions = {}
  for (const [name, folder] of [['fatepal', root], ['openfate', other]]) {
    const pkg = json(folder, 'package.json')
    const lock = json(folder, 'package-lock.json')
    const deps = {}
    for (const key of Object.keys(pkg.dependencies)) {
      const path = 'node_modules/' + key
      deps[key] = json(folder, path + '/package.json').version
      assert.equal(deps[key], lock.packages[path].version, key + ' dependency differs from lockfile')
    }
    versions[name] = { version: pkg.version, deps }
  }
  return versions
}

export async function connect(cwd, upstream) {
  const args = upstream ? ['dist/stdio.js'] : ['src/local-mcp.mjs', '--allow-local-inputs']
  // Newer Node versions can restrict network access as well as filesystem writes.
  if (process.allowedNodeEnvironmentFlags.has('--allow-net')) {
    if (upstream) args.unshift('--allow-worker')
    args.unshift('--permission', '--allow-fs-read=' + cwd)
  }
  const child = spawn(process.execPath, args, {
    cwd, windowsHide: true, env: { TZ: 'UTC', LANG: 'C', LC_ALL: 'C' }, stdio: ['pipe', 'pipe', 'pipe'],
  })
  const closed = once(child, 'close')
  const replies = createInterface({ input: child.stdout, crlfDelay: Infinity })[Symbol.asyncIterator]()
  let warned = false
  createInterface({ input: child.stderr, crlfDelay: Infinity }).on('line', line => {
    if (line.includes('[PERM0006]') && line.includes('--allow-worker')) {
      if (warned) return
      warned = true
    }
    if (!line.includes('node --trace-warnings')) process.stderr.write(line + '\n')
  })
  let id = 0
  async function request(method, params) {
    const packet = { jsonrpc: '2.0', id: ++id, method, params }
    child.stdin.write(JSON.stringify(packet) + '\n')
    const timer = setTimeout(() => child.kill(), 60000)
    try {
      const line = await replies.next()
      assert(!line.done, 'Server stopped before replying to ' + method)
      const answer = JSON.parse(line.value)
      assert.equal(answer.id, id)
      assert.equal(answer.jsonrpc, '2.0')
      assert(!answer.error, method + ' failed with a protocol error')
      return answer.result
    } finally {
      clearTimeout(timer)
    }
  }
  async function close() {
    child.stdin.end()
    const timer = setTimeout(() => child.kill(), 5000)
    try {
      const [code] = await closed
      assert.equal(code, 0)
    } finally {
      clearTimeout(timer)
    }
  }
  try {
    const info = await request('initialize', {
      capabilities: {}, protocolVersion: '2025-11-25',
      clientInfo: { name: 'synthetic-chart-tests', version: '1.0.0' },
    })
    assert.equal(info.serverInfo.name, upstream ? 'openfate-bazi-mcp' : 'fatepal-local')
    child.stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n')
    const tools = (await request('tools/list', {})).tools
    return {
      info: info.serverInfo, close,
      async call(name, args, expectRefusal = false) {
        assert(tools.some((t) => t.name === name))
        const r = await request('tools/call', { name, arguments: args })
        if (expectRefusal) {
          assert(r.isError && !r.structuredContent, 'Expected a documented refusal for ' + name)
          return r.content[0].text
        }
        assert(!r.isError, name + ' refused a supported example')
        const text = JSON.parse(r.content[0].text)
        assert.deepEqual(text, r.structuredContent)
        return upstream ? text.data : text
      },
    }
  } catch (error) {
    await close()
    throw error
  }
}
