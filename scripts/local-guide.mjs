// SPDX-License-Identifier: MIT
// The two earlier offline servers keep their original commands and tool sets.
import { build } from 'esbuild'
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { resolve, dirname } from 'node:path'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { cityFiles, cities } from '../web/local-tools/cities.mjs'
import { guides, answers } from './local-tools-site.mjs'
import { notes } from './offline-notices.mjs'
import { cases, kit, repo, flags } from '../web/local-tools/catalog.mjs'
import { examples, replay, toolList } from './local-examples.mjs'

const read = path => readFileSync(path, 'utf8')
const link = path => read(path).replace(/\]\((?!https?:|#)([^)]+)\)/g, (_, f) =>
  '](' + new URL(f, repo + path).href + ')')
const result = await build({
  entryPoints: ['src/local-mcp.mjs'], bundle: true, write: false, metafile: true,
  platform: 'node', format: 'esm', target: 'node20', charset: 'utf8', legalComments: 'inline',
})
const parts = Object.keys(result.metafile.inputs)
assert.equal(result.outputFiles.length, 1)
assert.deepEqual(Object.values(result.metafile.outputs)[0].imports.map(e => e.path), ['node:events'])
assert(!parts.includes('src/mcp.mjs'))
for (const path of [
  'src/local-personal-report.mjs', 'src/local-chart-studies.mjs', 'src/local-date-study.mjs',
  'src/local-tools.mjs', 'experiments/time-report/local.mjs',
]) assert(parts.includes(path), path)
const output = resolve('dist', kit)
const program = resolve(output, 'fatepal.mjs')
const tools = toolList()
const files = {
  'README.md': read('web/local-tools/START.md').replace('`guide/index.html`', '[guide/index.html](guide/index.html)'),
  'CITATION.cff': read('web/local-tools/CITATION.cff'),
  'fatepal.mjs': result.outputFiles[0].contents,
  'check.mjs': read('web/local-tools/check.mjs'),
  ...examples(tools),
  ...guides(true),
  ...cityFiles(),
  'answers.json': answers(),
  LICENSE: read('LICENSE'),
  'NOTICE.md': link('web/local-tools/NOTICE.md'),
  'credits/SOURCES.md': link('NOTICE.md'),
  'credits/WINDOWS.md': link('experiments/window/NOTICE.md'),
  'credits/TIME-REPORT.md': link('experiments/time-report/NOTICE.md'),
  'credits/PILLAR-INDEX.txt': read('huggingface/pillar-index/attribution.txt'),
  'THIRD-PARTY.txt': [
    notes,
    ...['vendor/fatepal/LICENSE', 'node_modules/@openfate/bazi-engine/LICENSE'].map(
      f => f + '\n' + read(f),
    ),
  ].join('\n\n'),
}
mkdirSync('dist', { recursive: true })
mkdirSync(output)
const sums = []
for (const [path, bytes] of Object.entries(files)) {
  mkdirSync(dirname(resolve(output, path)), { recursive: true })
  writeFileSync(resolve(output, path), bytes)
  sums.push(createHash('sha256').update(bytes).digest('hex') + '  ' + path)
}
writeFileSync(resolve(output, 'SHA256SUMS'), sums.sort().join('\n') + '\n')
const expected = replay()
assert.deepEqual(expected[1].result.tools, tools.tools)
assert.deepEqual(replay(program), expected)
const run = (p, args) => spawnSync(process.execPath, [p, ...args], {
  timeout: 180000, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024, input: '',
})
for (const args of [[], flags.slice(1), [flags[0], '--all'], [flags[0], flags[1], flags[1]]]) {
  const { stdout, stderr, status } = run(program, args)
  assert.equal(status, 2)
  assert.match(stderr, /Local tools are off/)
  assert.equal(stdout, '')
}
const checked = run(resolve(output, 'check.mjs'), [])
assert.equal(checked.status, 0, checked.stderr)
assert.deepEqual(checked.stdout.trim().split('\n').map(JSON.parse).map(r => r.structuredContent),
  expected.slice(2).map(r => r.result.structuredContent))
const cityRequests = cities().stations.flatMap(s => s.rows)
const localInput = [ ...files['requests.jsonl'].split('\n').slice(0, 3),
  ...cityRequests.map((row,i) => JSON.stringify({ ...row.request, id:i+3 })),
].join('\n') + '\n'
const local = runner => spawnSync(process.execPath, [runner,flags[0]], {
  input:localInput,timeout:180000,maxBuffer:8*1024*1024,encoding:'utf8',
})
const sourceCities = local('src/local-mcp.mjs')
const bundleCities = local(program)
assert.equal(sourceCities.status,0)
assert.equal(bundleCities.status,0)
assert.equal(bundleCities.stdout,sourceCities.stdout)
const regional = bundleCities.stdout.trim().split('\n').map(JSON.parse).slice(2)
assert.equal(regional.length,37)
for (const [i,row] of cityRequests.entries()) {
  const body=regional[i].result.structuredContent
  for(const c of row.checks){
    const val=c.pointer.slice(1).split('/').reduce((r,key)=>r[key],body)
    assert.deepEqual(c.operation==='count'?val.length:val,c.equals)
  }
}
console.log('Verified 37 city requests and 249 fields across 12 locations')
console.log(kit, '·', sums.length, 'hashes ·', cases.length, 'tools ·', checked.stderr.trim())
