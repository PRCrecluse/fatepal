// Build the six HTML/Markdown artefacts from actual FatePal charts and their check trees.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { isAbsolute, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { guide } from '../web/ziwei-constraints/rules.mjs'
import { locales, paths, titleKeys, words } from '../web/ziwei-constraints/words.mjs'
import { html, markdown } from '../web/ziwei-constraints/render.mjs'

const repo = fileURLToPath(new URL('../', import.meta.url))
const read = path => readFileSync(join(repo, path), 'utf8')
const source = 'https://github.com/PRCrecluse/fatepal/blob/v1.5.0/'
const engine = source + 'vendor/openfate/ziwei-engine/'
const root = 'https://prcrecluse.github.io/fatepal/'
const project = 'https://github.com/PRCrecluse/fatepal'
const sources = [
  engine + 'src/pattern-rules.cjs', engine + 'src/patterns.cjs',
  engine + 'vendor/iztro/lib/star/majorStar.js', engine + 'vendor/iztro/lib/star/location.js',
  engine + 'vendor/iztro/lib/astro/palace.js',
  'https://github.com/openfate-ai/ziwei-engine/blob/94618605bd2cd21cc8cee7aaba0dfdf28e14fa42/atlas/manifest.json',
  source + 'experiments/pattern-coverage/README.md', source + 'NOTICE.md',
]
const sha = s => createHash('sha256').update(s).digest('hex')
function run(mode) {
  // The experiment reads its checkout from argv. Keep that scope out of the site builder.
  const script = join(repo, 'experiments/ziwei-six/run.mjs')
  const stdout = execFileSync(process.execPath, [script, repo, mode], {
    cwd: repo, env: { LANG: 'C', LC_ALL: 'C', TZ: 'UTC' },
    maxBuffer: 2 * 1024 * 1024, encoding: 'utf8', timeout: 120000, windowsHide: true,
  })
  return JSON.parse(stdout)
}
function checkLeap(example) {
  // The alternate is a direct natal() comparison. The FatePal wrapper keeps split-halves.
  const require = createRequire(import.meta.url)
  const { natal } = require('../vendor/openfate/ziwei-engine/src/chart.cjs')
  const { explainZiweiPattern } = require('../vendor/openfate/ziwei-engine/src/patterns.cjs')
  const pairs = example.sides.map(side => {
    const { date, time, gender, longitude } = side.input
    const input = { datetime: date + 'T' + time + ':00+08:00', gender, longitude,
      clock: 'civil', dayBoundary: 'midnight' }
    const ordinary = natal(input)
    assert.equal(ordinary.timing.leapMonth, 'split-halves')
    assert.equal(sha(JSON.stringify(ordinary, null, 2) + '\n'), side.root_sha256)
    assert.deepEqual(ordinary.lunar, { year: 2020, month: 4, day: 24, isLeap: true })
    const alt = natal({ ...input, leapMonth: 'same-month' })
    assert.equal(alt.timing.instant, side.utc)
    assert.equal(explainZiweiPattern(alt, example.id).status, 'miss')
    return [alt.palaces[alt.bodyPalaceIndex].branch, alt.palaces.find(p => p.name === '田宅').branch]
  })
  assert.deepEqual(pairs, [['午', '未'], ['未', '午']])
}

function prepare() {
  const pkg = JSON.parse(read('package.json'))
  assert.equal(pkg.name, 'fatepal')
  const all = run('--all'), proof = run('--proof')
  const summary = JSON.parse(read('experiments/pattern-coverage/summary.json'))
  const index = JSON.parse(read('data/rule-index.json'))
  assert.equal(all.profile, 'openfate-ziwei-patterns/1')
  assert.equal(proof.profile, all.profile)
  assert.equal(proof.necessary_condition_tuples, 103680)
  assert.equal(all.verified_native_pointers, 84)
  assert.equal(all.inputs, 14)
  assert.equal(all.constrained_rules, 6)
  assert.deepEqual(all.positive_controls, ['blade-at-noon'])
  assert.deepEqual(all.examples.map(e => e.id), Object.keys(guide))
  assert.deepEqual(summary.bySystem.ziwei, [62, 13, 75])
  assert.equal(summary.newInputs, 81)
  assert.equal(index.rules.length, 147)
  assert.equal(index.rules.filter(r => r.system === 'ziwei').length, 83)
  const examples = all.examples.map((ex, n) => {
    const row = index.rules.find(r => r.id === ex.id && r.system === 'ziwei')
    assert.equal(row.title.zhHant, ex.name)
    const spec = guide[ex.id]
    if (ex.id !== 'blade-at-noon') assert.equal(proof.rules[ex.id].satisfiable_tuples, 0)
    const publicKeys = spec.checks.map(([key]) => key)
    for (const side of ex.sides) {
      assert.equal(side.rule.name, ex.name)
      assert.equal(side.rule.status, ex.statuses[ex.sides.indexOf(side)])
      const keys = []
      function walk(check, key) {
        keys.push(key)
        if (check.children) check.children.forEach((c, j) => walk(c, key + '.' + j))
      }
      side.rule.checks.children.forEach((c, j) => walk(c, String(j)))
      assert.deepEqual(keys, publicKeys)
      assert.equal(side.input.date, ex.date)
      assert(spec.items.every(k => proof.order.includes(side.positions[k])))
    }
    return { ...ex, spec, titles: row.title, number: String(n + 1).padStart(2, '0') }
  })
  checkLeap(examples.find(e => e.id === 'shade-seal-body'))
  return { version: pkg.version, profile: all.profile, examples, order: proof.order, dimensions: proof.dimensions }
}

const fallback = [
  "node --input-type=module - <<'JS'",
  "import { chart } from './src/index.mjs'",
  "import { ziweiRuleEvidence } from './src/ziwei-evidence.mjs'",
  "for (const time of ['18:59', '19:00']) {",
  "  const report = chart({ date: '2004-06-15', time, gender: 'female',",
  '    offset: 8, longitude: 120, latitude: 30, solar: false, midnight: true })',
  "  const { rule } = ziweiRuleEvidence(report, 'lights-emperor')",
  '  console.log(time, rule.status, rule.checks.children.map(c => c.status))',
  '}',
  'JS',
].join('\n')

export async function buildZiweiConstraints(site) {
  assert(isAbsolute(site), 'An absolute site destination is required')
  const data = prepare()
  const assets = { css: read('web/ziwei-constraints/style.css').replaceAll('\r\n', '\n'),
    client: read('web/ziwei-constraints/client.js').replaceAll('\r\n', '\n') }
  const urls = paths.map(folder => root + folder + 'ziwei-rules/')
  const pages = urls.map((url, i) => {
    const cx = { ...data, ...assets, i, url, urls, root, project, sources, fallback, lang: locales[i],
      key: titleKeys[i], t: words(i), finder: root + paths[i] + 'patterns/' }
    return { path: join(site, paths[i], 'ziwei-rules'), html: html(cx), md: markdown(cx) }
  })
  for (const page of pages) {
    mkdirSync(page.path, { recursive: true })
    writeFileSync(join(page.path, 'index.html'), page.html)
    writeFileSync(join(page.path, 'index.md'), page.md)
  }
  return urls
}
