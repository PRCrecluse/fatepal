// Build the opt-in Node program in its own directory. No client installation.
import { build } from 'esbuild'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { createHash } from 'node:crypto'
import { execFileSync, spawnSync } from 'node:child_process'
import assert from 'node:assert/strict'
import { appVersion, project } from '../src/index.mjs'

const read = (p) => readFileSync(p, 'utf8')
const flag = '--allow-local-inputs'
const release = 'local-mcp-v' + appVersion
const label = 'FatePal-Local-MCP-' + appVersion
const dir = resolve('dist', label)
const base = project + '/blob/' + release + '/'
const built = await build({
  entryPoints: ['src/local-mcp.mjs'],
  define: { FATEPAL_SEVEN_TOOL_KIT: 'true', FATEPAL_FIXED_KIT: 'true' },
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
assert(!('src/mcp.mjs' in built.metafile.inputs))
assert(!Object.keys(built.metafile.inputs).some((path) => /personal-report|opencc-js/.test(path)))
assert(!Object.keys(built.metafile.inputs).some((path) => /local-chart-studies|pillar-reverse|house-comparison|ziwei-palace/.test(path)))
const sources = [
  'vendor/openfate/LICENSE',
  'vendor/openfate/DATASET-LICENSE.md',
  'vendor/openfate/astrology-licenses.txt',
  'vendor/openfate/ziwei-engine/NOTICE.md',
  'vendor/openfate/astrology-engine/NOTICE.md',
  'vendor/openfate/ziwei-engine/vendor/iztro/LICENSE',
  'vendor/fatepal/LICENSE',
  ...[
    '@openfate/bazi-engine',
    'lunar-lite',
    'lunar-typescript',
    'lunar-javascript',
    'dayjs',
    'i18next',
  ].map((n) => 'node_modules/' + n + '/LICENSE'),
]
const licenses =
  sources.map((f) => f + '\n' + read(f)).join('\n\n') +
  '\n\n@openfate/true-solar-time 4.0.2 · MIT · OpenFate Engineering\nhttps://github.com/openfate-ai/true-solar-time\n'
const input = read('examples/local-mcp.jsonl')
const messages = input.trim().split('\n').map(JSON.parse)
const replay = (entry) =>
  execFileSync(process.execPath, [entry, flag], { input, encoding: 'utf8', timeout: 20000 })
const expected = replay('src/local-mcp.mjs')
const replies = expected.trim().split('\n').map(JSON.parse)
const tools = replies[1].result.tools
assert.equal(replies.length, 17)
assert.equal(tools.length, 7)
assert.equal(replies[0].result.serverInfo.version, appVersion)
assert.equal(new Set(tools.map((t) => t.name)).size, 7)
assert.deepEqual(
  replies.map((r) => r.id),
  messages.filter((r) => r.id).map((r) => r.id),
)
assert(replies.every((r) => !r.error && !r.result.isError))
assert.equal(
  replies.find((r) => r.id === 13).result.structuredContent.readings.en.kind,
  'evidence-only',
)
const linkDocs = (text, prefix) =>
  text.replace(/\]\((?!https?:|#)([^)]+)\)/g, (_, f) => '](' + new URL(f, base + prefix).href + ')')
const files = {
  'README.md': read('docs/local-quickstart.md').replaceAll('](/SOURCE/', '](' + base),
  'fatepal-local.mjs': built.outputFiles[0].contents,
  'tools.json': JSON.stringify({ serverInfo: replies[0].result.serverInfo, tools }, null, 2) + '\n',
  'requests.jsonl': input,
  'protocol.md': linkDocs(read('docs/local-mcp.md'), 'docs/'),
  LICENSE: read('LICENSE'),
  'NOTICE.md': linkDocs(read('NOTICE.md'), ''),
  'THIRD-PARTY.txt': licenses,
}
assert(!files['README.md'].includes('/SOURCE/'))
mkdirSync('dist', { recursive: true })
mkdirSync(dir)
const sums = []
for (const name of Object.keys(files).sort()) {
  const data = files[name]
  writeFileSync(resolve(dir, name), data)
  sums.push(createHash('sha256').update(data).digest('hex') + '  ' + name)
}
writeFileSync(resolve(dir, 'SHA256SUMS'), sums.join('\n') + '\n')
const entry = resolve(dir, 'fatepal-local.mjs')
const refused = spawnSync(process.execPath, [entry], { encoding: 'utf8', input })
assert.equal(refused.status, 2)
assert.equal(refused.stdout, '')
assert.equal(replay(entry), expected)
console.log(label, tools.length + ' tools', replies.length + ' verified responses')
