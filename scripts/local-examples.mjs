// SPDX-License-Identifier: MIT
import { spawnSync } from 'node:child_process'
import { strict as assert } from 'node:assert'
import { allRequests, cases, catalog, flags, protocol, tag, transcript, opening, lines } from '../web/local-tools/catalog.mjs'

export function run(program, argv = flags, input = allRequests) {
  const child = spawnSync(process.execPath, [program, ...argv], {
    input, timeout: 120000, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024,
  })
  assert.ifError(child.error)
  assert.equal(child.status, 0, child.stderr)
  assert.equal(child.stderr, '')
  return child.stdout.trimEnd().split('\n').map(JSON.parse)
}

export function replay(program = 'src/local-mcp.mjs') {
  const rows = run(program)
  assert.equal(rows.length, cases.length + 2)
  assert.equal(new Set(cases.map(v => v.name)).size, 18)
  for (const [i, r] of rows.entries()) {
    assert.equal(r.id, i + 1)
    assert.equal(r.jsonrpc, '2.0')
    assert(!r.error && r.result && !r.result.isError)
  }
  assert.equal(rows[0].result.protocolVersion, protocol)
  const { tools } = rows[1].result
  assert.deepEqual(tools.map(t => t.name), cases.map(t => t.name))
  for (const [i, row] of cases.entries()) {
    assert.equal(row.request.params.name, row.name)
    const data = rows[i + 2].result.structuredContent
    for (const { pointer, operation, equals } of row.checks) {
      const value = pointer.slice(1).split('/').reduce((v, part) => {
        const name = part.replaceAll('~1', '/').replaceAll('~0', '~')
        assert(Object.hasOwn(v, name), row.name + ' ' + pointer)
        return v[name]
      }, data)
      if (operation === 'count') assert(Array.isArray(value))
      assert.deepEqual(operation === 'count' ? value.length : value, equals, row.name + ' ' + pointer)
    }
  }
  return rows
}

export function toolList() {
  const init = run('src/local-mcp.mjs', flags, lines(opening))
  const { serverInfo, protocolVersion } = init[0].result
  const { tools } = init[1].result
  assert.equal(protocolVersion, protocol)
  assert.deepEqual(tools.map(t => t.name), cases.map(t => t.name))
  return { distribution: tag, serverInfo, protocolVersion, tools }
}

export function examples(list) {
  const json = obj => JSON.stringify(obj, null, 2) + '\n'
  return {
    'tools.json': json(list),
    'catalog.json': json(catalog),
    'requests.jsonl': allRequests,
    ...Object.fromEntries(cases.map(t => [t.replay, transcript(t)])),
  }
}
