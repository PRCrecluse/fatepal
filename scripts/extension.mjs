// Offline stage. Only explicitly listed files enter the extension.
import { build } from 'esbuild'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'
import { serverVersion } from '../src/library.mjs'
const read = (file) => readFileSync(file, 'utf8')
const dir = 'dist/extension'
const manifest = JSON.parse(read('extension/manifest.json'))
assert.equal(manifest.version, serverVersion)
if (existsSync(dir))
  throw Error('Use an empty output location. Move dist/extension before rebuilding.')
const hashes = []
function add(path, bytes) {
  assert(!path.includes('..') && !path.startsWith('/'))
  const dest = join(dir, path)
  mkdirSync(dirname(dest), { recursive: true })
  writeFileSync(dest, bytes)
  hashes.push(createHash('sha256').update(bytes).digest('hex') + '  ' + path)
}
const compiled = await build({
  entryPoints: ['src/mcp.mjs'],
  bundle: true,
  write: false,
  platform: 'node',
  format: 'esm',
  target: 'node20',
  charset: 'utf8',
  minify: false,
  legalComments: 'inline',
  metafile: true,
})
const built = compiled.outputFiles[0].contents
const external = Object.values(compiled.metafile.outputs).flatMap((o) =>
  o.imports.map((i) => i.path),
)
assert(
  external.every((x) => x.startsWith('node:')),
  JSON.stringify(external),
)
add('server/index.mjs', built)
for (const f of [
  'LICENSE',
  'experiments/window/summary.json',
  'experiments/window/changes.jsonl',
  'experiments/window/observations.csv',
  'experiments/window/SHA256SUMS',
  'verification/results.json',
  'verification/rows.jsonl',
  'data/pairs.jsonl',
  'data/rules.json',
  'data/schema.json',
  'data/CITATION.cff',
  'data/checks/CITATION.cff',
  'data/attribution.txt',
  'data/checks/cases.jsonl',
  'data/checks/LICENSE',
])
  add(f, readFileSync(f))
add(
  'experiments/window/NOTICE.md',
  read('experiments/window/NOTICE.md')
    .replaceAll(
      '](README.md)',
      '](https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/README.md)',
    )
    .replaceAll(
      '](reference/README.md)',
      '](https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/reference/README.md)',
    ),
)
add(
  'NOTICE.md',
  read('NOTICE.md').replace(
    /\]\((?!https?:)([^)]+)\)/g,
    '](https://github.com/PRCrecluse/fatepal/blob/mcp-v1.4.0/$1)',
  ),
)
add('manifest.json', read('extension/manifest.json'))
add(
  'README.md',
  read('extension/README.md')
    .replace('](../NOTICE.md)', '](NOTICE.md)')
    .replace('](../data/attribution.txt)', '](data/attribution.txt)')
    .replace(
      '[the third-party license list](../scripts/extension.mjs)',
      '[third-party licenses](THIRD-PARTY.txt)',
    ),
)
const licenses = [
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
add(
  'THIRD-PARTY.txt',
  licenses.map((f) => f + '\n' + read(f)).join('\n\n') +
    '\n\n@openfate/true-solar-time 4.0.2 · MIT · OpenFate Engineering\nhttps://github.com/openfate-ai/true-solar-time\n',
)
writeFileSync(join(dir, 'SHA256SUMS'), hashes.join('\n') + '\n')
const messages = read('examples/mcp.jsonl')
const invoke = (file) =>
  execFileSync(process.execPath, [file], { encoding: 'utf8', input: messages })
const zipResult = invoke(join(dir, manifest.server.entry_point))
assert.equal(zipResult, invoke('src/mcp.mjs'))
const tools = JSON.parse(zipResult.split('\n')[1]).result.tools
assert.deepEqual(
  tools.map((t) => t.name),
  manifest.tools.map((t) => t.name),
)
console.log(
  'Staged',
  hashes.length + 1,
  'files,',
  tools.length,
  'tools. Entry point',
  manifest.server.entry_point,
)
console.log('Runtime imports', Array.from(new Set(external)).join(', '))
