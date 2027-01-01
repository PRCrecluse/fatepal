#!/usr/bin/env node
import { readFileSync } from 'node:fs'
import { version, chart, compare, resolveCivilTime, project, source } from './index.mjs'
import { readingComparison } from './reading-comparison.mjs'
import { relationshipReading } from './relationship.mjs'
import { englishReport } from './english.mjs'
import { appVersion } from './timing.mjs'
import { createPatternLookup } from './pattern-evidence.mjs'
import { citation, verifyCase } from './library.mjs'
import {
  findBirthWindows,
  compareBirthWindow,
  inspectBirthMinute,
  compareWindowChapter,
} from './birth-windows.mjs'
import { cases, example } from './cases.mjs'

const help =
  `FatePal ` +
  appVersion +
  ` · offline commands
  node src/cli.mjs solar --help                Solar months, local minute audit, private Markdown and iCalendar
  node src/cli.mjs case FPX-001                 Recompute one synthetic pair
  node src/cli.mjs verify FPX-049               Read both independent reference rows
  node src/cli.mjs timing [input.json|-]        Compare chart clock and solar terms
  node src/cli.mjs list [topic]                 List case IDs and their question groups
  node src/cli.mjs chart [input.json|-]         Full report, default is a synthetic example
  node src/cli.mjs english [input.json|-]       English notes for 39 chapters and their chart fields
  node src/cli.mjs relationship [input.json|-]  Trace the day and hour, or supply just date and gender
  node src/cli.mjs compare-readings [pair.json|-]  Compare 39 chapters and their evidence for {a,b}
  node src/cli.mjs compare a.json b.json        Diff the summary fields
  node src/cli.mjs time LOCAL IANA_ZONE         Detect a gap, fold or unique time
  node src/cli.mjs rules                        List rule IDs by system
  node src/cli.mjs case-rule ID SIDE SYSTEM RULE [--root]
      Explain a rule for one public side. Use --root for the exact JSON document its pointers address.
  node src/cli.mjs rule SYSTEM ID [input.json]  Explain one rule for an input
  node src/cli.mjs birth-windows [TOPIC]        List published examples, including clock gaps
  node src/cli.mjs birth-window ID              Check fields across a whole public window
  node src/cli.mjs birth-minute ID HH:MM        Keep all occurrences of a published minute
  node src/cli.mjs window-chapter ID FIRST SECOND SYSTEM CHAPTER LANG
      Compare two one-based observation numbers. Use en or zh and a chapter from 1 to 13.
Systems: bazi, ziwei, western. Use - to read JSON from stdin. See docs/api.md.`

function load(name) {
  if (!name) return example
  const raw = readFileSync(name === '-' ? 0 : name, 'utf8')
  try {
    return JSON.parse(raw)
  } catch {
    throw Error('Expected a single JSON object.')
  }
}

function run([cmd, ...args]) {
  if (!cmd || cmd === '--help' || cmd === '-h') return help
  const limits = {
    'birth-windows': [0, 1],
    'birth-window': [1, 1],
    'birth-minute': [2, 2],
    'window-chapter': [6, 6],
    list: [0, 1],
    verify: [1, 1],
    timing: [0, 1],
    case: [1, 1],
    chart: [0, 1],
    english: [0, 1],
    relationship: [0, 1],
    'compare-readings': [0, 1],
    compare: [2, 2],
    time: [2, 2],
    rules: [0, 0],
    rule: [2, 3],
    'case-rule': [4, 5],
  }
  if (!Object.hasOwn(limits, cmd) || args.length < limits[cmd][0] || args.length > limits[cmd][1])
    throw Error(help)
  switch (cmd) {
    case 'birth-windows':
      return findBirthWindows(...args)
    case 'birth-window':
      return compareBirthWindow(...args)
    case 'birth-minute':
      return inspectBirthMinute(...args)
    case 'window-chapter': {
      const [id, first, second, system, chapter, lang] = args
      if (![first, second, chapter].every((x) => /^[1-9]\d{0,3}$/.test(x)))
        throw Error('Use positive decimal observation and chapter numbers.')
      return compareWindowChapter(id, Number(first), Number(second), system, Number(chapter), lang)
    }
    case 'case': {
      const pair = cases.find((c) => c.id === args[0])
      if (!pair) throw Error('Unknown case. Try node src/cli.mjs list')
      return { ...pair, ...compare(pair.a, pair.b) }
    }
    case 'verify':
      return verifyCase(args[0])
    case 'relationship':
      return relationshipReading(load(args[0]))
    case 'timing':
      return chart(load(args[0])).timingAudit
    case 'list': {
      const rows = cases.filter((c) => !args.length || c.topic === args[0])
      if (!rows.length) throw Error('Unknown topic.')
      return rows
        .map(({ id, topic, zone }) => [id, topic, zone].filter(Boolean).join('\t'))
        .join('\n')
    }
    case 'time':
      return resolveCivilTime({ local: args[0], timeZone: args[1] })
    case 'english':
      return englishReport(load(args[0]))
    case 'chart':
      return chart(load(args[0]))
    case 'compare-readings': {
      const pair = load(args[0] ?? new URL('../examples/reading-comparison.json', import.meta.url))
      if (
        !pair ||
        !Object.hasOwn(pair, 'a') ||
        !Object.hasOwn(pair, 'b') ||
        Object.keys(pair).length !== 2
      )
        throw Error('Expected one object with two keys, a and b.')
      return readingComparison(pair.a, pair.b)
    }
    case 'compare':
      if (args[0] === '-' && args[1] === '-') throw Error('Only one input can use stdin.')
      return compare(load(args[0]), load(args[1]))
    case 'rules':
      return {
        version,
        project,
        source,
        systems: Object.fromEntries(
          Object.entries(chart(example).systems).map(([k, v]) => [
            k,
            v.patterns.map((p) => ({ id: p.id, name: p.name, group: p.group || p.family })),
          ]),
        ),
      }
    case 'case-rule': {
      const [id, side, system, rule, option] = args
      const answer = createPatternLookup()(id, side, system, rule, option)
      if (option === '--root') return answer
      return { version, id, side, system, citation: citation(id), ...answer }
    }
    case 'rule': {
      const [system, id, file] = args
      const { systems, attribution, input } = chart(load(file))
      const rule =
        Object.hasOwn(systems, system) && systems[system].patterns.find((p) => p.id === id)
      if (!rule) throw Error('Use a system and ID printed by node src/cli.mjs rules')
      return { version, system, input, rule, attribution }
    }
  }
}

try {
  if (process.argv[2] === 'solar') {
    const { printSolar } = await import('./solar-commands.mjs')
    printSolar(process.argv.slice(3))
  } else {
    const result = run(process.argv.slice(2))
    process.stdout.write(
      (typeof result === 'string' ? result : JSON.stringify(result, null, 2)) + '\n',
    )
  }
} catch (err) {
  console.error(err.code === 'ENOENT' ? 'File not found.' : err.message)
  process.exitCode = 1
}
