// MIT · FatePal contributors. A second lookup never replaces an engine result.
import lunar from 'lunar-javascript'
import { chart } from './index.mjs'
import { personalReport, reportMarkdown } from './personal-report.mjs'
import { role, wording } from './personal-report-prompts.mjs'

export const springCase = Object.freeze({
  id: 'FPJ-001', zone: 'Asia/Shanghai',
  ...Object.fromEntries(['a', 'b'].map((key, i) => [key, Object.freeze({
    date: '2024-02-04', time: i ? '16:29' : '16:25', offset: 8,
    longitude: 116.39, latitude: 39.907, gender: 'female', solar: true, midnight: false,
  })])),
})

const display = (iso) => iso.slice(0, 19).replace('T', ' ')
const pair = (x) => x.year + ' ' + x.month
const stamp8 = (epoch) => display(new Date(epoch + 28800000).toISOString())
const jieNames = {
  小寒: ['Minor Cold', '小寒'], 立春: ['Start of Spring', '立春'],
  惊蛰: ['Awakening of Insects', '驚蟄'], 清明: ['Pure Brightness', '清明'],
  立夏: ['Start of Summer', '立夏'], 芒种: ['Grain in Ear', '芒種'],
  小暑: ['Minor Heat', '小暑'], 立秋: ['Start of Autumn', '立秋'],
  白露: ['White Dew', '白露'], 寒露: ['Cold Dew', '寒露'],
  立冬: ['Start of Winter', '立冬'], 大雪: ['Major Snow', '大雪'],
}

// Read a civil timestamp in the fixed clock used in the term table.
// Neither the process time zone nor the current location enters this conversion.
function readTable(clock) {
  const args = clock.slice(0, 19).split(/[-T :]/).map(Number)
  return lunar.Solar.fromYmdHms(...args).getLunar()
}
function inspect(side, t) {
  const c = side.clocks
  const instant = Date.parse(c.instant)
  const standard = stamp8(instant)
  const cal = readTable(standard)
  const edges = [cal.getPrevJie(), cal.getNextJie()].map((jie) => {
    const local = jie.getSolar().toYmdHms()
    const epoch = Date.parse(local.replace(' ', 'T') + '+08:00')
    const label = jieNames[jie.getName()]
    const name = label ? t(...label) : jie.getName()
    return { name, local, utc: new Date(epoch).toISOString(), seconds: (instant - epoch) / 1000 }
  })
  const edge = Math.abs(edges[0].seconds) <= Math.abs(edges[1].seconds) ? edges[0] : edges[1]
  const wall = readTable(c.baziClock)
  const wallPair = { year: wall.getYearInGanZhiExact(), month: wall.getMonthInGanZhiExact() }
  return {
    side: side.side, standard, edge, chartClock: display(c.baziClock), chart: c.termCheck.chart,
    atInstant: c.termCheck.atInstant, table: c.termCheck.table, different: c.termCheck.different,
    chartClockMatchesTable: pair(wallPair) === pair(c.termCheck.chart),
  }
}

function monthRole(side, row, t) {
  const fields = side.sections.find((x) => x.system === 'bazi').evidence
  const day = fields.find((x) => x.pointer === '/pillars/day/stem')?.value
  const key = fields.find((x) => x.pointer === '/pillars/month/stemTenGod')?.value
  if (!day || !key || !row.different.includes('month')) return null
  const x = row.chart.month[0], y = row.atInstant.month[0]
  const alt = lunar.LunarUtil.SHI_SHEN[day + y]
  if (!alt || lunar.LunarUtil.SHI_SHEN[day + x] !== key || x === y) return null
  const a = role(t, key, true), b = role(t, alt, true)
  return {
    day, chartStem: x, atInstantStem: y, chartRole: a.label, atInstantRole: b.label,
    test: t(
      `Hold the day stem ${day} fixed. The month stem in the work reading is ${x} · ${a.label}. The other stem, ${y}, would give ${b.label}. In the handover, is there a record of ${a.action}, ${b.action}, both or neither?`,
      `固定日干${day}，工作解讀採用月干${x}（${a.label}）。若只拿${y}來比較，則為${b.label}。回頭查交接記錄，能找到「${a.action}」或「${b.action}」的例子嗎？兩者都有、兩者都沒有也可以。`,
    ),
  }
}

// A second full chart keeps the solar clock result intact. In particular a
// LEGACY_SHICHEN_V1 fallback must never be labelled a calculated second-based onset.
function startRecord(input, instant, clock) {
  const result = chart(input)
  const { daYun } = result.systems.bazi.chart
  const a = result.timingAudit
  const base = { clock, pillars: result.summary.pillars, instant: a.instant }
  if (a.instant !== instant) return null
  const v = daYun.timing
  if (v?.status !== 'CALCULATED') return {
    ...base, status: 'UNAVAILABLE', reason: v?.reason || 'NO_INTERVAL',
  }
  const delta = (Date.parse(v.jieUtc) - Date.parse(instant)) / 1000
  const offset = daYun.startOffset
  if (a.different.length || !Number.isInteger(delta) || delta < 0 && daYun.isForward ||
      delta > 0 && !daYun.isForward || Math.abs(delta) !== v.intervalSeconds ||
      v.version !== 'DAYUN_SECOND_V2' || v.startDateBasis !== 'NOMINAL_BIRTHPLACE_CIVIL' ||
      v.rounding !== 'WHOLE_SYMBOLIC_HOUR_FLOOR' || v.sourceRemainderSeconds !== Math.abs(delta) % 30 ||
      offset.years * 259200 + offset.months * 21600 + offset.days * 720 +
        offset.hours * 30 + v.sourceRemainderSeconds !== v.intervalSeconds)
    return { ...base, status: 'UNAVAILABLE', reason: 'INTERVAL_CHECK' }
  return {
    ...base, status: v.status, version: v.version, forward: daYun.isForward,
    jieUtc: v.jieUtc, intervalSeconds: v.intervalSeconds, remainder: v.sourceRemainderSeconds,
    offset: { ...offset }, start: daYun.startDate, basis: v.startDateBasis,
  }
}

function cycleCheck(raw, side, row, t) {
  const c = side.clocks
  if (Math.abs(row.edge.seconds) > 600 && !row.different.length) return
  // personalReport has already checked the named zone, the entered offset and fold choice.
  // chart accepts a numeric offset. Preserve it and verify both UTC instants.
  const { timeZone, requiredTzdb, ...input } = raw
  const selected = startRecord(input, c.instant, c.clock)
  if (!selected || !selected.pillars.startsWith(pair(row.chart) + ' ')) return
  let civil = null
  if (c.clock === 'apparent-solar' && selected.status !== 'CALCULATED') {
    try {
      const second = startRecord({ ...input, solar: false }, c.instant, 'civil')
      if (second?.status === 'CALCULATED' && second.pillars.startsWith(pair(row.atInstant) + ' '))
        civil = second
    } catch {
      // An unsupported alternate chart cannot invalidate a valid original chart.
    }
  }
  const label = (r) => r.forward ? t('forward', '順行') : t('reverse', '逆行')
  const title = selected.status === 'CALCULATED'
    ? t(`First cycle · ${label(selected)} · ${selected.start}`, `本盤起運 · ${label(selected)} · ${selected.start}`)
    : t('First cycle · no verified start for this chart', '本盤的起運時間待核對')
  const active = civil || selected
  const explanation = []
  if (selected.status !== 'CALCULATED') explanation.push(
    selected.reason === 'PILLAR_TERM_BOUNDARY_MISMATCH'
      ? t('The pillars and the term instant fall on opposite sides of the boundary. The older fallback time is omitted.',
        '原盤年月與交節時刻分屬分界兩側，這裡不採用舊版估計的起運時刻。')
      : t('Check the recorded offset and calculation method before reading a cycle.',
        '請先核對出生時差及排盤方法，再查看起運時間。'))
  if (civil) explanation.push(t(
    `A separate civil-time chart for the same instant gives ${civil.pillars}, ${label(civil)}. It starts at ${civil.start}. The reading below keeps the original chart.`,
    `同一時刻另按鐘錶時間完整重排，四柱為${civil.pillars}，${label(civil)}，起運時間為 ${civil.start}。下方解讀仍沿用原盤。`))
  if (active.status === 'CALCULATED') {
    const n = active.intervalSeconds, h = active.offset.hours, left = active.remainder
    explanation.push(n < 720 ? t(
      `The interval is ${n} s. Each 30 s counts as one hour. Add ${h} h to the recorded time and leave ${left} s unused.`,
      `出生時刻與所取節氣相隔 ${n} 秒。每 30 秒折算一小時，在出生地鐘錶時間加 ${h} 小時，剩下的 ${left} 秒不進位。`)
      : t(`The selected term is ${active.jieUtc}. The engine converts ${n} s using three days per year, counting whole symbolic hours. The result is a local calendar label.`,
        `採用的交節時刻為 ${active.jieUtc}，相隔 ${n} 秒。按三天折算一年，取到整小時。起運時間按出生地日曆標示。`))
  }
  if (row.edge.seconds > -60 && row.edge.seconds < 0) explanation.push(t(
      'The boundary falls inside this minute. The example assumes second zero. A later second can change the result.',
      '這一分鐘內正好交節。此處按第 0 秒計算，換成較晚的秒數，結果可能改變。'))
  return { title, explanation, selected, civil }
}

// Show a short check for every disagreement and every input within ten minutes of a jie.
// The ten-minute window controls visibility only. It has no effect on the pillars.
export function reportWithTerms(request) {
  const original = personalReport(request)
  const t = wording(original.language)
  const rows = original.sides.map((s) => inspect(s, t))
  const differences = rows.filter((r) => r.different.length)
  if (!differences.length && rows.every((r) => Math.abs(r.edge.seconds) > 600)) return original
  for (const [i, r] of rows.entries()) {
    const cycle = cycleCheck(i ? request.right : request.left, original.sides[i], r, t)
    if (cycle) r.cycle = cycle
    const gap = r.edge.seconds
    r.position = gap === 0 ? t('At the boundary', '正好交節')
      : gap < 0 ? t(`${-gap} s before`, `交節前 ${-gap} 秒`)
      : t(`${gap} s after`, `交節後 ${gap} 秒`)
    if (original.topic === 'work') r.monthRole = monthRole(original.sides[i], r, t)
  }
  const affected = differences.map((r) => r.side).join(' / ')
  const monthOnly = differences.length > 0 && differences.every((r) =>
    r.different.length === 1 && r.different[0] === 'month')
  const title = monthOnly
    ? t(`${affected} · Check the month pillar before reading`, `${affected} · 先核對月柱，再看解讀`)
    : affected
      ? t(`${affected} · Check the year and month before reading`, `${affected} · 先核對年柱和月柱，再看解讀`)
      : t('How close is the nearest monthly boundary?', '出生時間離交節有多近？')
  const scope = affected
    ? t(
      'The reading keeps the chart values. The second lookup uses the original instant in UTC+08. Compare the two pairs before interpreting the month. A different pair would require a new reading.',
      '下文沿用原盤。另一種查法先把出生瞬間換成 UTC+08，再核對交節時間。若要採用另一組年月，需從頭重排，不能把新月柱直接代入這份解讀。',
    )
    : t(
      'The two lookups agree. If the recorded time was rounded, compare times on either side of the boundary.',
      '兩種查法的年月一致。若出生時間只記了概數，可以再比較交節前後的時刻。',
    )
  const note = t(
    'Seconds are model values. A rounded clock entry cannot establish the exact birth second.',
    '秒數來自曆表計算。只記到分鐘的出生資料無法確定實際秒數。',
  )
  return { ...original, termReview: { title, scope, note, rows } }
}

export function markdownWithTerms(report) {
  const md = reportMarkdown(report)
  const extra = report.termReview
  if (!extra) return md
  const t = wording(report.language)
  const lines = ['## ' + extra.title, '', extra.scope, '']
  for (const r of extra.rows) {
    lines.push(
      '### ' + r.side + ' · ' + r.edge.name + ' · ' + r.position, '',
      '- ' + t('Chart clock', '排盤時間') + ' · ' + r.chartClock + ' · ' + pair(r.chart),
      '- ' + t('Birth instant', '出生瞬間') + ' · ' + r.standard + ' UTC+08 · ' + pair(r.atInstant),
      '- ' + r.edge.name + ' · ' + r.edge.local + ' UTC+08 · ' + r.table, '',
    )
    if (r.monthRole) lines.push(r.monthRole.test, '')
    if (r.cycle) lines.push('**' + r.cycle.title + '**', '', ...r.cycle.explanation, '')
  }
  lines.push(extra.note, '')
  const pos = md.indexOf('\n\n') + 2
  return md.slice(0, pos) + lines.join('\n') + '\n' + md.slice(pos)
}
