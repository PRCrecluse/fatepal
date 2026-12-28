import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { groups } from './stories.mjs'

const eq = assert.deepEqual
const pick = (o, keys) => Object.fromEntries(keys.map((k) => [k, o[k]]))
const angles = (checks) => checks.map((v) => v.separation.toFixed(2) + '°')
function extract(id, v, args) {
  const { result, evidence, timing } = v
  switch (id) {
    case 3: {
      eq(v.chapters[0], { number: 1, id: 'life' })
      eq([v.chapters.length, v.rules.length], [13, 83])
      return [
        ['ziwei', '13', '83'],
        {
          system: v.system,
          chapters: v.chapters,
          rules: v.rules.filter((q) => ['lights-together', 'water-stars'].includes(q.id)),
        },
      ]
    }
    case 4:
    case 5: {
      const fold = id === 4
      eq(v.status, fold ? 'fold' : 'gap')
      eq(
        v.candidates.map((q) => [q.utc, q.chartOffset]),
        fold
          ? [
              ['2021-11-07T05:30:00Z', -4],
              ['2021-11-07T06:30:00Z', -5],
            ]
          : [],
      )
      return [
        fold ? ['01:30', '05:30Z', '06:30Z'] : ['01:59', '02:30', '03:00'],
        pick(v, ['status', 'candidates']),
      ]
    }
    case 6: {
      const { summary: s, cycle: c } = v
      eq(
        [s.pillars, s.lifeBranch, s.lifeStars, s.ascendantSign, s.ascendant],
        ['辛丑 戊戌 己未 乙丑', '戌', '武曲', 'Virgo', 152.4349],
      )
      eq(
        [timing.chartTerms.month, timing.atInstant.month, c.status, c.reason, c.startDate],
        ['戊戌', '己亥', 'UNAVAILABLE', 'PILLAR_TERM_BOUNDARY_MISMATCH', null],
      )
      eq([v.zoneChecks.input.status, v.zoneChecks.input.occurrence], ['fold', 1])
      return [
        [s.pillars, '戌 · 武曲', s.ascendant + '°'],
        {
          summary: pick(s, ['pillars', 'lifeBranch', 'lifeStars', 'ascendantSign', 'ascendant']),
          timing: pick(timing, ['chartTerms', 'atInstant']),
          cycle: c,
        },
      ]
    }
    case 7: {
      const f = v.fields
      eq(
        [
          v.id,
          v.rule,
          f['/palaces/11/branch'],
          f['/palaces/11/stars'],
          f['/palaces/11/opposite'],
          f['/palaces/5/stars'],
        ],
        ['life', 'zw.life.seat.太陽+太陰.change', '丑', ['太陽', '太陰'], 5, []],
      )
      assert(v.readings.en.parts[0].text.includes('未'))
      return [
        ['丑', '太陽 · 太陰', '未 · []'],
        pick(v, ['id', 'chapter', 'rule', 'readings', 'fields']),
      ]
    }
    case 8:
    case 15: {
      const hit = id === 15
      const box = hit ? result.instances[0] : result.closest
      eq(result.status, hit ? 'matched' : 'miss')
      eq(box.bodies, hit ? ['Mercury', 'Mars', 'Jupiter'] : ['Moon', 'Venus', 'Mars'])
      eq(
        angles(box.checks),
        hit ? ['89.88°', '178.83°', '88.94°'] : ['134.79°', '130.67°', '94.54°'],
      )
      assert(box.checks.every((q) => q.orb === 6 && q.deviation <= 6 === hit))
      if (hit) eq(result.instances.length, 2)
      return [
        angles(box.checks),
        {
          result: pick(result, ['id', 'status', hit ? 'instances' : 'closest']),
          evidence: pick(evidence, ['basis', 'fields']),
        },
      ]
    }
    case 9: {
      eq([result.status, evidence.basis, evidence.fields.length], ['needs-input', 'none', 0])
      return [
        ['water-stars', result.status, '0'],
        {
          result: pick(result, ['id', 'status', 'checks']),
          evidence: pick(evidence, ['basis', 'fields']),
        },
      ]
    }
    case 10:
    case 11:
    case 12: {
      eq(v.rule.ruleId, ['day-hour-no-link', 'day-hour-clash', 'hour-unknown'][id - 10])
      eq(v.status, id === 12 ? 'unknown-hour' : 'available')
      if (id === 11) eq(v.selected[0].id, 'CLASH:day:丑|hour:未')
      else eq(v.selected, [])
      if (id === 12) eq(Object.keys(args.input), ['date', 'gender'])
      return [
        [args.input.time ?? '—', v.rule.ruleId, String(v.selected.length)],
        pick(v, ['status', 'rule', 'selected', 'root']),
      ]
    }
    case 13: {
      const r = v.readings.en
      eq(v.changedInputs, ['time'])
      eq(
        [r.kind, r.changed.reading, r.modified, r.added, r.removed],
        [
          'evidence-only',
          false,
          ['/pillars/hour/stemTenGod'],
          ['/interactions/2'],
          ['/interactions/1'],
        ],
      )
      const f = pick(v.fields, r.modified)
      eq(Object.values(f)[0], { left: '偏印', right: '比肩' })
      return [
        ['09:37 · 偏印', '13:37 · 比肩', r.kind],
        {
          changedInputs: v.changedInputs,
          readings: { en: pick(r, ['kind', 'changed', 'added', 'removed', 'modified']) },
          fields: f,
        },
      ]
    }
    case 14: {
      const c = v.cycle
      eq(
        [c.status, c.direction, c.firstCycle, c.startDate],
        ['CALCULATED', 'forward', '癸未', '2002-12-17 09:37:00'],
      )
      return [[c.direction, c.firstCycle, c.startDate], { cycle: c }]
    }
    case 16: {
      eq(
        [result.status, evidence.basis, result.checks.map((q) => q.ok), evidence.fields[0].value],
        ['match', 'input', [true, true], '乙亥 壬午 丁丑 乙巳'],
      )
      assert(result.checks[1].label.includes('正官'))
      return [
        ['建祿格', '正官', result.status],
        {
          result: pick(result, ['id', 'status', 'checks']),
          evidence: pick(evidence, ['basis', 'fields']),
        },
      ]
    }
    case 17: {
      eq(
        [result.status, evidence.fields.map((q) => q.value)],
        ['matched', ['命宮', '太陽', '太陰']],
      )
      return [
        ['太陽', '太陰', result.status],
        {
          result: pick(result, ['id', 'status', 'checks']),
          evidence: pick(evidence, ['basis', 'fields']),
        },
      ]
    }
    default:
      throw new Error('Missing example')
  }
}

export function verifyExamples() {
  const input = readFileSync('examples/local-mcp.jsonl', 'utf8')
  const lines = input.trimEnd().split('\n')
  const calls = lines.map(JSON.parse)
  const raw = execFileSync(process.execPath, ['src/local-mcp.mjs', '--allow-local-inputs'], {
    input,
    encoding: 'utf8',
    timeout: 40000,
  })
  const answers = raw.trim().split('\n').map(JSON.parse)
  eq(answers.length, 17)
  assert(answers.every((q) => q.result && !q.result.isError))
  const all = groups.flatMap(([, cases]) => cases)
  eq(
    all.map((q) => q[1]).sort((a, b) => a - b),
    calls.slice(3).map((q) => q.id),
  )
  eq(new Set(all.map((q) => q[0])).size, 15)
  const items = all.map(([key, id, related, labels, titles, explains]) => {
    assert(all.some((q) => q[0] === related))
    const a = answers[id - 1],
      req = calls[id]
    eq([req.id, a.id], [id, id])
    const { name, arguments: args } = req.params
    const [facts, detail] = extract(id, a.result.structuredContent, args)
    const run = [lines[0], lines[1], lines[id]].join('\n') + '\n'
    return {
      key,
      id,
      related,
      labels,
      titles,
      explains,
      facts,
      name,
      run,
      detail: JSON.stringify(detail, null, 2),
    }
  })
  const tools = answers[1].result.tools
  eq(new Set(items.map((q) => q.name)), new Set(tools.map((t) => t.name)))
  return {
    items,
    input,
    schema: JSON.stringify({ serverInfo: answers[0].result.serverInfo, tools }, null, 2) + '\n',
  }
}
