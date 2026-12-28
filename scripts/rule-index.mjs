// Run from a source checkout. Generation only reads the catalog, published fixtures and engines.
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { Converter } from 'opencc-js'
import { chart, version } from '../src/index.mjs'
import { example as standard } from '../src/cases.mjs'
import { createPatternLookup } from '../src/pattern-evidence.mjs'
import { evaluate } from '../vendor/openfate/atlas/rules.mjs'
import { example, verify } from '../experiments/pattern-coverage/run.mjs'
import { ruleTitle } from '../web/reader-en.mjs'
import { clarifications } from '../web/patterns/clarifications.mjs'
import { gaps, testFocus } from './rule-prompts.mjs'
import { markdown } from './rule-table.mjs'

const file = (path) => new URL('../' + path, import.meta.url)
const read = (path) => readFileSync(file(path), 'utf8')
const dataset = 'data/rule-index.json'
const table = 'docs/rule-index.md'
const systems = ['bazi', 'ziwei', 'western']
const statusOrder = ['match', 'matched', 'outside', 'miss', 'review', 'needs-input']
const valid = (s) => typeof s === 'string' && /^[a-z0-9-]+$/.test(s)
const minutePrefix = 'node scripts/rule-index.mjs minute '

// Keep earlier reader labels searchable. Four labels clarify what the engines
// check for branch, direction, palace membership and the combined Authority group.
const labels = new Map([
  ['follow-power', ['Following Seven Killings', 'Following Authority']],
  ['sun-beam-at-mao', ['Sun and Tian Liang at Mao', 'Tai Yang and Tian Liang in Life']],
  ['seven-kill-north', ['Qi Sha facing north', 'Qi Sha in Life at Yin, Shen, Zi or Wu']],
  ['ke-power', ['Ke and Quan together', 'Ke and Quan around Life']],
])
function displayTitle(rule) {
  const label = ruleTitle(rule)
  const pair = labels.get(rule.id)
  if (!pair) return label
  assert(pair.includes(label), 'Review the reader label for ' + rule.id)
  return pair[1]
}

function capability(system, rule) {
  if (system === 'bazi') return 'pillars'
  if (system === 'ziwei') {
    if (rule.status === 'needs-input') return 'observations'
    return rule.group === '定雜局' ? 'cycles' : 'palaces'
  }
  if (rule.edges) return 'aspects'
  return rule.group === '群星' ? 'cluster' : 'distribution'
}

// A supplemental row can also witness a different BaZi review. In that case
// repeat the target check against the selected input, never relabel a result.
export function minute(row, side, target = row, study = example(row)) {
  if (study.rule !== row || !valid(row) || !valid(target)) throw Error('Invalid rule ID.')
  const clock = study.sides.find((s) => s.side === side)
  if (!clock) throw Error('Choose an existing earlier, later or third time on this CSV row.')
  const { input, utc, fields, root, derived } = clock
  const { system } = study
  let result = clock.result
  if (target !== row) {
    if (system !== 'bazi') throw Error('Only BaZi has cross-rule reviews.')
    const report = chart(input)
    const bazi = report.systems.bazi
    const pillars = bazi.chart.fourPillars
    result = bazi.patterns.find((p) => p.id === target)
    if (result?.status !== 'review') throw Error('The target must be a BaZi review on this input.')
    const entry = evaluate(pillars).entries.find((p) => p.id === target)
    assert.deepEqual(entry, { id: target, status: result.status, checks: result.checks })
    assert.deepEqual(fields, [{ pointer: '/fourPillars', value: pillars }])
    assert.equal(report.summary.instant, utc)
  }
  const replay = minutePrefix + row + ' ' + side + (target === row ? '' : ' ' + target)
  const evidence = {
    replay, root: { document: root }, basis: system === 'bazi' ? 'input' : 'references', fields,
  }
  return { version, system, example: row, side, input, utc, result, evidence, ...(derived && { derived }) }
}

// One field is a starting point. A placement, an angle or a failed alternate
// usually needs several checks. All cited values remain in the command output.
function firstFailed(node, path) {
  if (!node) return
  if (Array.isArray(node)) {
    for (const [n, child] of node.entries()) {
      const hit = firstFailed(child, path + '/' + n)
      if (hit) return hit
    }
  }
  // Do not label a failed alternative as the cause when its parent passed.
  if (node.status === 'matched') return
  const child = firstFailed(node.children, path + '/children')
  if (child) return child
  if (node.ok === false || node.status === 'miss') return { node, path }
}

function representative(allFields, result) {
  let failure
  if (['outside', 'review', 'miss'].includes(result.status)) {
    failure = firstFailed(result.checks, '/result/checks')
      ?? firstFailed(result.closest?.checks, '/result/closest/checks')
    assert(failure, result.id)
  }
  const cited = failure?.node.refs
  const fields = cited?.length ? allFields.filter((f) => cited.includes(f.pointer)) : allFields
  const selected = fields.find((x) => x.pointer.endsWith('/decadeAges'))
    ?? fields.find((x) => Array.isArray(x.value) && !x.value.length)
    ?? fields.find((x) => /\/(brightness|transformation)$/.test(x.pointer))
    ?? fields.find((x) => /Stars\/[0-9]+\/name$/.test(x.pointer))
    ?? fields.find((x) => x.pointer.endsWith('/branch'))
    ?? fields[0]
  if (!selected) return { pointer: null }
  const { pointer, value } = selected
  return { pointer, value, ...(failure && { failedCheck: failure.path }) }
}

function witness(ref, { result, evidence, input: clock }) {
  const source = ref.id ? 'fpx' : 'minute'
  const label = source === 'fpx' ? { id: ref.id } : {
    example: ref.example, local: clock.date + 'T' + clock.time,
  }
  const { replay: command, fields, basis } = evidence
  assert.equal(basis === 'none', fields.length === 0)
  return {
    source, ...label, side: ref.side, command, basis, fieldCount: fields.length, ...representative(fields, result),
  }
}

export function build() {
  const simplify = Converter({ from: 'tw', to: 'cn' })
  const { systems: seed } = chart(standard)
  const catalog = JSON.parse(read('data/rules.json'))
  const generated = systems.flatMap((system) => seed[system].patterns.map((p) => ({
    system, id: p.id, name: p.name, group: p.group || p.family,
    aliases: [p.english, ...(p.aliases || [])].filter(Boolean),
  })))
  assert.deepEqual(catalog, generated)
  const study = verify(true, true)
  const lookup = createPatternLookup()
  const roots = {}, tasks = [], rules = []
  const translate = (en, zhHant) => ({ en, zh: simplify(zhHant), zhHant })
  for (const { system, id, name, aliases, group } of catalog) {
    const p = seed[system].patterns.find((r) => r.id === id)
    assert(valid(id))
    const title = translate(displayTitle(p), name)
    const search = labels.has(id) ? [...aliases, labels.get(id)[0]] : aliases
    assert(title.en && title.zh && title.zhHant)
    const states = study.index[system][id]
    const positive = states.match || states.matched
    const coverage = positive?.id ? 'fpx' : positive ? 'minute' : states['needs-input'] ? 'needs-input' : 'miss-only'
    assert.equal(Object.hasOwn(gaps, id), !positive)
    const row = {
      system, id, title, group,
      aliases: [...new Set(search.flatMap((x) => [x, simplify(x)]))].filter((x) => !Object.values(title).includes(x)),
      capability: capability(system, p), test: clarifications[system + '/' + id]?.en ?? testFocus(p), coverage,
      ...(!positive && { reason: translate(...gaps[id]) }),
      ...(coverage === 'minute' && { contrast: 'node experiments/pattern-coverage/run.mjs ' + id }),
      states: {},
    }
    for (const status of statusOrder) {
      const ref = states[status]
      if (!ref) continue
      row.states[status] = null
      tasks.push({ row, status, ref })
    }
    assert.equal(Object.keys(row.states).length, Object.keys(states).length)
    rules.push(row)
  }

  // Group calls by input. The published resolver caches only its last side.
  const key = ({ ref }) => ref.id ? ref.id + '/' + ref.side : 'minute/' + ref.example
  tasks.sort((a, b) => key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0)
  let current
  for (const { row, status, ref } of tasks) {
    const { system, id } = row
    if (ref.example && current?.rule !== ref.example) current = example(ref.example)
    const answer = ref.id ? lookup(ref.id, ref.side, system, id)
      : minute(ref.example, ref.side, id, current)
    const { result, evidence } = answer
    assert.equal(result.id, id)
    assert.equal(result.status, status)
    assert.equal(result.name, row.title.zhHant)
    assert.equal(displayTitle(result), row.title.en)
    roots[system] ??= evidence.root.document
    assert.equal(evidence.root.document, roots[system])
    row.states[status] = witness(ref, answer)
  }
  const coverage = Object.fromEntries(['fpx', 'minute', 'miss-only', 'needs-input'].map(
    (c) => [c, rules.filter((r) => r.coverage === c).length],
  ))
  assert.deepEqual(coverage, { fpx: 106, minute: 33, 'miss-only': 6, 'needs-input': 2 })
  assert.equal(tasks.length, study.outcomes.combined)
  return {
    format: 'fatepal-rule-index/1', version,
    credit: 'FatePal contributors. Calculations and adapted rule names from OpenFate Engineering and OpenFate. See NOTICE.md.',
    license: 'https://creativecommons.org/licenses/by/4.0/',
    roots, coverage, states: tasks.length, rules,
  }
}

function serialize({ rules, ...meta }) {
  const head = JSON.stringify(meta, null, 2).slice(0, -2)
  return head + ',\n  "rules": [\n    ' + rules.map((row) => JSON.stringify(row)).join(',\n    ') + '\n  ]\n}\n'
}

export function output(index, write = false) {
  const files = [[dataset, serialize(index)], [table, markdown(index)]]
  for (const [path, value] of files) {
    if (write) writeFileSync(file(path), value)
    else if (read(path) !== value) throw Error('Regenerate ' + path + ' with --write.')
  }
  return files.map(([path, value]) => ({ path, bytes: Buffer.byteLength(value) }))
}

const filters = ['system', 'id', 'capability', 'coverage', 'status', 'source', 'case', 'side', 'basis']
export function find(index, args = []) {
  const terms = args.map((x) => {
    const token = x.toLowerCase().trim()
    const split = token.indexOf('=')
    if (split < 0) return { token }
    const key = token.slice(0, split), value = token.slice(split + 1)
    if (!filters.includes(key) || !value) throw Error('Use ' + filters.join(', ') + ' with a value.')
    return { key, value }
  })
  const rows = []
  for (const rule of index.rules) {
    const { system, id, title, group, capability, coverage, aliases, test } = rule
    for (const [status, v] of Object.entries(rule.states)) {
      const data = {
        system, id, ...title, group, capability, coverage, status, source: v.source,
        case: v.id ?? v.example, side: v.side, local: v.local ?? '', basis: v.basis,
        root: index.roots[system], pointer: v.pointer ?? '', fieldCount: v.fieldCount,
        value: v.pointer == null ? '' : JSON.stringify(v.value),
        failedCheck: v.failedCheck ?? '',
        command: v.command, contrast: rule.contrast ?? '', test, reason: rule.reason?.en ?? '',
      }
      const text = [system, id, ...Object.values(title), group, ...aliases, test, status,
        v.source, data.case, data.local, data.pointer, ...Object.values(rule.reason ?? {})].join(' ').toLowerCase()
      if (terms.every(({ token, key, value }) => key ? data[key].toLowerCase() === value : text.includes(token)))
        rows.push(data)
    }
  }
  return rows
}

export function csv(rows) {
  if (!rows.length) return ''
  const cell = (x) => {
    const text = String(x)
    if (/^[\s]*[=+@-]/.test(text)) throw Error('Unexpected spreadsheet formula prefix.')
    return '"' + text.replaceAll('"', '""') + '"'
  }
  const line = (items) => items.map(cell).join(',')
  return [line(Object.keys(rows[0])), ...rows.map((row) => line(Object.values(row)))].join('\r\n') + '\r\n'
}

const help = [
  'node scripts/rule-index.mjs --check',
  'node scripts/rule-index.mjs --write',
  'node scripts/rule-index.mjs find [terms or filters]',
  'node scripts/rule-index.mjs --csv [terms or filters]',
  'node scripts/rule-index.mjs minute ROW SIDE [BAZI_REVIEW_ID]',
  'Filters use key=value with ' + filters.join(', ') + '.',
].join('\n')

export function run([op = '--check', ...args]) {
  if (op === '--help') return help
  if (op === 'find' || op === '--csv') {
    const rows = find(JSON.parse(read(dataset)), args)
    return op === 'find' ? rows : csv(rows)
  }
  if (op === 'minute' && [2, 3].includes(args.length)) return minute(...args)
  if (args.length || !['--write', '--check'].includes(op)) throw Error(help)
  const index = build()
  return { coverage: index.coverage, states: index.states, files: output(index, op === '--write') }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const result = run(process.argv.slice(2))
    process.stdout.write(typeof result === 'string' ? result : JSON.stringify(result, null, 2) + '\n')
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
