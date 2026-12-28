// MIT. Uses only the published synthetic inputs. Optional local OpenFate stdio check.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { readFileSync, realpathSync } from 'node:fs'
import { join } from 'node:path'
import { createInterface } from 'node:readline'
import { once } from 'node:events'
import { compareLuckCycles } from '../../src/luck-cycle.mjs'

const eq = assert.deepStrictEqual
const cases = readFileSync(new URL('../../data/pairs.jsonl', import.meta.url), 'utf8')
  .trim().split('\n').map(JSON.parse)
const args = process.argv.slice(2)
assert(!args.length || args.length === 2 && args[0] === '--mcp',
  'Use no arguments, or --mcp followed by the trusted local OpenFate MCP build directory.')
const counters = {
  pairs: cases.length, sides: 0, calculated: 0, unavailable: [], forward: 0, reverse: 0,
  cycles: 0, ageVsSymbolicYears: 0, ageVsAnniversaries: 0, comparablePairs: 0,
  differentOnset: 0, differentAge: [], differentDirection: 0, differentSequence: 0,
  differentTenGods: 0, differentFirstStemTenGod: 0, segmentChecks: 0, rawInteractions: 0,
  differentPillarsSameOnset: 0, samePillarsDifferentOnset: 0, bothDifferent: 0, bothSame: 0,
  byTopic: {}, mcp: null,
}

// This branch is opt-in. It executes a local build you trust with read access
// to that build only. It neither installs packages nor forwards the host environment.
function connect(directory) {
  assert(+process.versions.node.split('.')[0] >= 26, 'Use Node 26 for the optional stdio check.')
  const cwd = realpathSync(directory)
  const pkg = (file) => JSON.parse(readFileSync(join(cwd, file), 'utf8'))
  const { name, version } = pkg('package.json')
  eq([name, version], ['@openfate/bazi-mcp', '0.8.0'])
  eq(pkg('node_modules/@openfate/bazi-engine/package.json').version, '2.2.0')
  const child = spawn(process.execPath, ['--permission', '--allow-fs-read=' + cwd, 'dist/stdio.js'],
    { cwd, env: { TZ: 'UTC', LANG: 'en_US.UTF-8' }, stdio: ['pipe', 'pipe', 'inherit'] })
  const done = once(child, 'close')
  const lines = createInterface({ input: child.stdout })[Symbol.asyncIterator]()
  let id = 0
  async function request(method, params, notify = false) {
    const message = { jsonrpc: '2.0', method, params }
    if (!notify) message.id = ++id
    child.stdin.write(JSON.stringify(message) + '\n')
    if (notify) return
    const timer = setTimeout(() => child.kill(), 30000)
    try {
      const line = await lines.next()
      assert(!line.done, 'MCP stopped before a response.')
      const response = JSON.parse(line.value)
      eq(response.id, id)
      eq(response.jsonrpc, '2.0')
      assert(!response.error && !response.result.isError)
      return response.result
    } finally {
      clearTimeout(timer)
    }
  }
  const counts = { package: name, version, charts: 0, interactions: 0 }
  return {
    async init() {
      const hello = await request('initialize', { protocolVersion: '2025-11-25', capabilities: {},
        clientInfo: { name: 'synthetic-cycle-check', version: '1.0.0' } })
      eq(hello.serverInfo.version, version)
      await request('notifications/initialized', {}, true)
      counters.mcp = counts
    },
    async call(name, args) {
      const r = await request('tools/call', { name, arguments: args })
      eq(JSON.parse(r.content[0].text), r.structuredContent)
      counts[name === 'calculate_bazi_chart' ? 'charts' : 'interactions']++
      return r.structuredContent.data
    },
    async close() {
      child.stdin.end()
      const timer = setTimeout(() => child.kill(), 5000)
      try { eq(await done, [0, null]) } finally { clearTimeout(timer) }
    },
  }
}

function upstreamInput(v) {
  const [year, month, day] = v.date.split('-').map(Number)
  const [hour, minute] = v.time.split(':').map(Number)
  return { year, month, day, hour, minute, gender: v.gender, longitude: v.longitude,
    timezone: v.offset, dstOffset: 0, enableTrueSolarTime: v.solar,
    dayBoundaryMode: v.midnight ? 'MIDNIGHT_00' : 'ZI_HOUR_23' }
}

// Rebuild the nominal onset from the receipt alone. This checks arithmetic
// against the shared term table and does not independently date the solar terms.
function checkOnset(input, d) {
  const t = d.timing
  const a = Date.parse(input.date + 'T' + input.time + ':00Z') - Math.round(input.offset * 60) * 60000
  eq(a, Date.parse(t.birthUtc))
  const seconds = (Date.parse(t.jieUtc) - a) / 1000 * (d.isForward ? 1 : -1)
  eq(seconds, t.intervalSeconds)
  eq(seconds % 30, t.sourceRemainderSeconds)
  const years = Math.floor(seconds / 259200), months = Math.floor(seconds / 21600) % 12
  const days = Math.floor(seconds / 720) % 30, hours = Math.floor(seconds / 30) % 24
  eq({ years, months, days, hours }, d.startOffset)
  const [y, m, date] = input.date.split('-').map(Number)
  const [hh, mm] = input.time.split(':').map(Number)
  const last = (month) => new Date(Date.UTC(y + years, month, 0)).getUTCDate()
  const clamped = Math.min(date, last(m), last(m + months))
  const onset = Date.UTC(y + years, m - 1 + months, clamped + days, hh + hours, mm)
  eq(new Date(onset).toISOString().slice(0, 19).replace('T', ' '), d.startDate)
  eq(d.startAge, new Date(onset).getUTCFullYear() - y)
}
function checkOrder(input, side) {
  const d = side.daYun
  const stems = '甲乙丙丁戊己庚辛壬癸', branches = '子丑寅卯辰巳午未申酉戌亥'
  const [year, month] = side.pillars.split(' ')
  eq(d.isForward, (stems.indexOf(year[0]) % 2 === 0) === (input.gender === 'male'))
  eq(d.cycles.length, 9)
  for (const [i, cycle] of d.cycles.entries()) {
    const step = (i + 1) * (d.isForward ? 1 : -1)
    const stem = stems[(stems.indexOf(month[0]) + step + 10) % 10]
    const branch = branches[(branches.indexOf(month[1]) + step + 12) % 12]
    eq([cycle.index, cycle.stem, cycle.branch, cycle.ganZhi], [i + 1, stem, branch, stem + branch])
    eq([cycle.startYear, cycle.endYear], [d.startYear + 10 * i, d.startYear + 10 * i + 9])
    counters.cycles++
  }
}
async function checkSide(input, result, original, label, remote) {
  counters.sides++
  eq(result.pillars, original.pillars)
  eq(result.clock.instant, original.instant)
  eq(result.clock.baziClock, original.baziClock)
  if (remote) {
    const { chart } = await remote.call('calculate_bazi_chart', upstreamInput(input))
    eq(chart.daYun.timing, result.receipt)
    eq(['year', 'month', 'day', 'hour'].map((k) => chart.pillars[k].ganZhi).join(' '), result.pillars)
    if (result.daYun) eq(chart.daYun, result.daYun)
  }
  if (!result.daYun) {
    eq(result.status, 'UNAVAILABLE')
    eq(result.reason, 'PILLAR_TERM_BOUNDARY_MISMATCH')
    eq(result.segments, [])
    counters.unavailable.push(label)
    return
  }
  counters.calculated++
  const d = result.daYun
  counters[d.isForward ? 'forward' : 'reverse']++
  counters.ageVsSymbolicYears += Number(d.startAge !== d.startOffset.years)
  counters.ageVsAnniversaries += Number(d.startAge !== result.ages.completedAnniversaries)
  checkOnset(input, d)
  checkOrder(input, result)
  for (const s of result.segments) {
    eq(s.phase, 'ACTIVE')
    eq(s.interactionInput.dayunBranch, d.cycles[s.cycleIndex - 1].branch)
    eq(s.interactionInput.annualBranch, s.annual[1])
    eq(s.interactions.length, Object.values(s.counts).reduce((a, b) => a + b, 0))
    eq(new Set(s.interactions.map((x) => x.id)).size, s.interactions.length)
    for (const x of s.interactions) {
      eq(x.pillars.map((k) => s.interactionInput[k + 'Branch']), x.branches)
    }
    if (remote) {
      const data = await remote.call('detect_bazi_interactions', s.interactionInput)
      eq(data.interactions, s.interactions)
    }
    counters.segmentChecks++
    counters.rawInteractions += s.interactions.length
  }
}

const remote = args.length ? connect(args[1]) : null
try {
  if (remote) await remote.init()
  for (const row of cases) {
    const named = (v) => row.zone ? { ...v, timeZone: row.zone } : v
    const r = compareLuckCycles(named(row.a), named(row.b), { year: +row.a.date.slice(0, 4) + 20 })
    await checkSide(row.a, r.left, row.left, row.id + ' A', remote)
    await checkSide(row.b, r.right, row.right, row.id + ' B', remote)
    const c = r.comparison
    const byTopic = counters.byTopic[row.topic] ??= {
      pairs: 0, both: 0, onsetChanges: 0, pillarsOnly: 0, onsetOnly: 0,
    }
    byTopic.pairs++
    if (!c) continue
    byTopic.both++
    if (!c.sameOnset) byTopic.onsetChanges++
    if (r.left.pillars !== r.right.pillars && !c.sameOnset) counters.bothDifferent++
    if (r.left.pillars === r.right.pillars && c.sameOnset) counters.bothSame++
    if (r.left.pillars !== r.right.pillars && c.sameOnset) {
      counters.differentPillarsSameOnset++
      byTopic.pillarsOnly++
    }
    if (r.left.pillars === r.right.pillars && !c.sameOnset) {
      counters.samePillarsDifferentOnset++
      byTopic.onsetOnly++
    }
    counters.comparablePairs++
    if (!c.sameOnset) counters.differentOnset++
    if (!c.sameYearAge) counters.differentAge.push(row.id)
    if (!c.sameSequence) counters.differentSequence++
    if (!c.sameDirection) counters.differentDirection++
    if (!c.sameTenGods) counters.differentTenGods++
    if (r.left.daYun.cycles[0].stemTenGod !== r.right.daYun.cycles[0].stemTenGod)
      counters.differentFirstStemTenGod++
  }
} finally {
  if (remote) await remote.close()
}
eq(counters.sides, 336)
eq(counters.calculated, 332)
eq(counters.cycles, 2988)
eq(counters.comparablePairs, 166)
eq(counters.unavailable, ['FPX-049 A', 'FPX-049 B', 'FPX-053 A', 'FPX-053 B'])
eq(counters.differentAge, ['FPX-070'])
eq(counters.differentOnset, 70)
eq(counters.ageVsSymbolicYears, 177)
eq(counters.differentFirstStemTenGod, 24)
eq([counters.differentPillarsSameOnset, counters.samePillarsDifferentOnset,
  counters.bothDifferent, counters.bothSame], [38, 46, 24, 58])
eq([counters.differentDirection, counters.differentSequence], [0, 0])
console.log(JSON.stringify(counters, null, 2))
