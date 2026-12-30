// MIT. Optional offline Node kit. No client selection or automatic installation.
import { build } from 'esbuild'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import assert from 'node:assert/strict'
import { notes } from './offline-notices.mjs'
import { appVersion, project } from '../src/index.mjs'

const pack = 'FatePal-Timing-MCP-1.0.0'
const dir = resolve('dist', pack)
const label = 'timing-v1.0.0'
const root = project + '/blob/' + label + '/'
const read = (f) => readFileSync(f, 'utf8')
const built = await build({
  entryPoints: ['src/local-mcp.mjs'],
  // This versioned download has exactly three opt-in groups. Keep source-only studies out.
  define: { FATEPAL_FIXED_KIT: 'true' },
  dropLabels: ['sourceOnly'],
  bundle: true,
  write: false,
  metafile: true,
  platform: 'node',
  format: 'esm',
  target: 'node20',
  charset: 'utf8',
  legalComments: 'inline',
  minify: false,
})
assert.equal(built.outputFiles.length, 1)
assert.deepEqual(
  Object.values(built.metafile.outputs)[0].imports.map((e) => e.path),
  ['node:events'],
)
assert(!Object.hasOwn(built.metafile.inputs, 'src/mcp.mjs'))
for (const name of [
  'local-tools',
  'local-chart-studies',
  'local-personal-report',
  'local-date-study',
  'bazi-second',
  'branch-interactions',
  'luck-cycle',
  'ziwei-timing',
  'transit-aspects',
])
  assert(Object.hasOwn(built.metafile.inputs, 'src/' + name + '.mjs'))
assert(!Object.keys(built.metafile.inputs).some((path) => path.startsWith('experiments/time-report/')))
const license = [
  notes,
  ...['vendor/fatepal/LICENSE', 'node_modules/@openfate/bazi-engine/LICENSE'].map(
    (f) => f + '\n' + read(f),
  ),
].join('\n\n')
const request = read('examples/local-timing.jsonl')
const flags = [
  '--allow-local-inputs',
  '--allow-timing',
  '--allow-personal-reports',
  '--allow-chart-studies',
]
function run(program, argv, exit = 0, input = request) {
  const { status, stdout, stderr } = spawnSync(process.execPath, [program, ...argv], {
    input,
    encoding: 'utf8',
    maxBuffer: 4 * 1024 * 1024,
    timeout: 30000,
  })
  assert.equal(status, exit)
  if (exit) {
    assert.match(stderr, /Local tools are off/)
    assert.equal(stdout, '')
  } else assert.equal(stderr, '')
  return stdout
}
const source = run('src/local-mcp.mjs', flags)
const results = source.trim().split('\n').map(JSON.parse)
assert.equal(results.length, 14)
assert(results.every((x) => !x.error && !x.result.isError))
const { tools } = results[1].result
const { serverInfo } = results[0].result
assert.equal(serverInfo.version, appVersion)
assert.equal(tools.length, 17)
assert.equal(new Set(tools.map((t) => t.name)).size, 17)
assert.equal(results.at(-1).result.structuredContent.study.precision.counts.seconds, 60)
const link = (path, prefix) =>
  read(path).replace(
    /\]\((?!https?:|#)([^)]+)\)/g,
    (_, f) => '](' + new URL(f, root + prefix).href + ')',
  )
const files = {
  'README.md': link('docs/local-timing.md', 'docs/'),
  'fatepal-timing.mjs': built.outputFiles[0].contents,
  'tools.json': JSON.stringify({ distribution: label, serverInfo, tools }, null, 2) + '\n',
  'requests.jsonl': request,
  'example-local.jsonl': read('examples/local-mcp.jsonl'),
  'example-report.jsonl': read('examples/local-personal-report.jsonl'),
  'example-studies.jsonl': read('examples/local-chart-studies.jsonl'),
  LICENSE: read('LICENSE'),
  'NOTICE.md': link('NOTICE.md', ''),
  'THIRD-PARTY.txt': license,
}
mkdirSync('dist', { recursive: true })
mkdirSync(dir)
const sums = []
for (const [name, bytes] of Object.entries(files)) {
  writeFileSync(resolve(dir, name), bytes)
  sums.push(createHash('sha256').update(bytes).digest('hex') + '  ' + name)
}
writeFileSync(resolve(dir, 'SHA256SUMS'), sums.join('\n') + '\n')
const entry = resolve(dir, 'fatepal-timing.mjs')
assert.equal(run(entry, flags), source)
run(entry, [...flags, '--allow-birth-time-report'], 2)
run(entry, [flags[0], '--allow-birth-time-report'], 2)
for (const [n, key] of [
  [0, 'example-local'],
  [2, 'example-report'],
  [3, 'example-studies'],
]) {
  const args = n ? [flags[0], flags[n]] : [flags[0]]
  const input = files[key + '.jsonl']
  assert.equal(run(entry, args, 0, input), run('src/local-mcp.mjs', args, 0, input))
}
for (const args of [[], [flags[1]], flags.slice(1), [...flags, flags[1]]]) run(entry, args, 2)
console.log(pack, tools.length + ' optional local tools', results.length + ' responses checked')
