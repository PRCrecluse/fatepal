// MIT. Imported only by the two-switch source entry. No registration in the public or seven-tool server.
import { tools as ordinary, runTool as ordinaryCall } from './local-tools.mjs'
import { personalReport, reportMarkdown } from './personal-report.mjs'
import { wording } from './personal-report-prompts.mjs'

const name = 'local_personal_report'
const chart = ordinary.find((tool) => tool.name === 'local_chart')
const input = chart.inputSchema.properties.input
const topics = ['work', 'connection', 'rhythm']
const languages = ['en', 'zh-CN', 'zh-TW', 'zh']
const inputSchema = {
  type: 'object',
  additionalProperties: false,
  required: ['topic', 'language', 'left'],
  properties: {
    topic: {
      type: 'string',
      enum: topics,
      description: 'Choose work for a handover, connection for an agreement or rhythm for a break.',
    },
    language: { type: 'string', enum: languages, description: 'Use zh-CN or zh for simplified Chinese.' },
    left: { ...input, description: 'One complete chart with a known local minute and its UTC offset.' },
    right: { ...input, description: 'Optional second complete input for another time or convention.' },
    includeClocks: {
      type: 'boolean',
      default: false,
      description: 'Only on explicit request. Both outputs then include identifying dates, clocks, offsets and any supplied zone.',
    },
  },
}
export const tools = [
  ...ordinary,
  {
    name,
    description:
      'Explore one question across BaZi, Zi Wei and Western charts. Read the Markdown, another possible explanation and structured evidence. Use only explicitly supplied settings for one person. Keep uncertain times open. Do not infer intentions, predict outcomes or give advice. Even a report without clocks can be identifying.',
    inputSchema,
    annotations: { ...chart.annotations },
  },
]

// Match the existing local transport's distinction between a malformed zone field
// (invalid parameters) and a syntactically valid zone unavailable in this runtime.
const zone = input.properties.timeZone
const zonePattern = new RegExp(zone.pattern)
function zoneShape(side) {
  return side !== null && typeof side === 'object' && !Array.isArray(side) &&
    (!Object.hasOwn(side, 'timeZone') || (typeof side.timeZone === 'string' &&
      side.timeZone.length <= zone.maxLength && zonePattern.test(side.timeZone)))
}

function accepted(args) {
  return args !== null && typeof args === 'object' && !Array.isArray(args) &&
    Object.keys(args).every((k) => Object.hasOwn(inputSchema.properties, k)) &&
    inputSchema.required.every((k) => Object.hasOwn(args, k)) &&
    topics.includes(args.topic) && languages.includes(args.language) &&
    zoneShape(args.left) && (!Object.hasOwn(args, 'right') || zoneShape(args.right)) &&
    (!Object.hasOwn(args, 'includeClocks') || typeof args.includeClocks === 'boolean')
}

const errors = new Map([
  ['ZONE', 'Use an IANA time zone supported by this runtime.'],
  ['ZONE_GAP', 'Gap. This minute did not occur. Check the local record.'],
  ['TZDB_MISMATCH', 'Time-zone database version mismatch. Recheck with local_resolve_time.'],
  ['UNSUPPORTED_OFFSET', 'No supported offset. Never round a historical offset.'],
  ['OFFSET_MISMATCH', 'No supported occurrence has this offset. Check local_resolve_time.'],
])
const error = (text) => ({ isError: true, content: [{ type: 'text', text }] })
const failure = () => error('Unable to verify the report. Check both the input and the installed calculation sources.')

// Retain the calendar decisions without including the clock readings, location or selected offset.
function timing(c) {
  const day = c.local.slice(0, 10)
  return {
    clock: c.clock,
    midnight: c.dayStartsAt === '00:00',
    baziClockDateChanged: c.baziClock.slice(0, 10) !== day,
    ziweiClockDateChanged: c.ziweiClock.slice(0, 10) !== day,
    placementDateChanged: c.ziweiDate !== c.ziweiClock.slice(0, 10),
    clockSplit: c.clockSplit,
    chartTerms: c.termCheck.chart,
    atInstant: c.termCheck.atInstant,
    termDifferences: c.termCheck.different,
    table: c.termCheck.table.replace('UTC+08:00', 'UTC+8'),
  }
}

function limitedScope(report, t) {
  // The API may mention the exact placement date in prose outside the clocks object.
  return report.scope.map((line, index) => {
    if (index === report.scope.length - 1) {
      return t(
        'Clock readings are hidden. Chart details can still identify a record. Your client may keep the request and the result.',
        '本次已隱藏具體時刻。盤面細節仍可能讓人辨認出這份記錄，使用的客戶端也可能保留請求和結果。',
      )
    }
    for (const { side, clocks } of report.sides) {
      if (line.startsWith(side + ' · ') && line.includes(clocks.ziweiDate)) {
        return t(
          side + ' · The Zi Wei placement date differs from its clock date under this day boundary.',
          side + ' · 按此換日設定，紫微安星日期與排盤時鐘所示日期不同。',
        )
      }
    }
    return line.replaceAll('UTC+08:00', 'UTC+8').replace(
      t(' Keep both timestamps.', '，請保留兩個時間。'),
      t(' Check each clock separately.', '，請分別核對。'),
    )
  })
}

function project(report, includeClocks, t) {
  const zoneChecks = {}
  const sides = report.sides.map(({ side, clocks, finding, alternative, sections }) => {
    if (clocks.zoneCheck) zoneChecks[side === 'A' ? 'left' : 'right'] = clocks.zoneCheck
    return {
      side, finding, alternative, sections, timing: timing(clocks),
      ...(includeClocks && { clocks }),
    }
  })
  return {
    profile: 'fatepal-local-personal-report/1',
    sourceProfile: report.profile,
    version: report.version,
    appVersion: report.appVersion,
    language: report.language,
    topic: report.topic,
    clocksIncluded: includeClocks,
    question: report.question,
    summary: report.summary,
    sides,
    comparison: report.comparison,
    checks: report.checks,
    scope: includeClocks ? report.scope : limitedScope(report, t),
    attribution: report.attribution,
    ...(Object.keys(zoneChecks).length && { zoneChecks }),
  }
}

const code = (value) => '`' + String(value).replaceAll('`', 'ˋ').replaceAll(/[\n\r]/g, ' ') + '`'

function sampleFields(section) {
  const { evidence, palace } = section
  if (palace) {
    return evidence.filter(({ pointer, value }) =>
      (pointer.endsWith('/stars') && (pointer === '/palaces/' + palace.index + '/stars' ||
        pointer === '/palaces/' + palace.sourceIndex + '/stars')) ||
      (pointer.endsWith('/changes') && value.length > 0))
  }
  if (section.system === 'bazi') {
    const roles = evidence.filter((f) => /tenGod$/i.test(f.pointer))
    return roles.length ? roles : evidence.filter((f) => f.pointer.endsWith('/branch'))
  }
  const mc = evidence.find((f) => f.pointer === '/midheaven/longitude')
  return mc ? [mc] : evidence.filter((f) => f.pointer.endsWith('/house'))
}

// A readable answer for clients that show text only. Every field and chapter reference
// remains available in structuredContent. Sample citations refer to this side's chart.
function compactMarkdown(view, t) {
  const { comparison, sides, checks, scope, attribution } = view
  const lines = ['# ' + view.question, '', view.summary, '', '> ' + scope[0], '']
  if (comparison) {
    lines.push('## ' + t('A and B', '兩組輸入的差異'), '', comparison.reading, '')
    lines.push(t('Changed settings', '改動的設定') + ' · ' +
      (comparison.changedInputs.map(code).join(' ') || t('none', '無')), '')
    for (const value of comparison.changed) lines.push('- ' + value)
    if (comparison.changed.length) lines.push('')
    const labels = {
      'reading-only': t('wording changed', '僅文字改變'),
      'evidence-only': t('evidence changed', '僅依據改變'),
      both: t('wording and evidence changed', '文字和依據均改變'),
    }
    for (const c of comparison.chapters) {
      if (c.kind !== 'unchanged') lines.push(`- ${c.system} ${c.number} · ${code(c.id)} · ${labels[c.kind]}`)
    }
    lines.push('')
  }
  for (const s of sides) {
    const z = view.zoneChecks?.[s.side === 'A' ? 'left' : 'right']
    const basis = [
      s.timing.clock === 'civil' ? t('Civil time', '民用時間') : t('Apparent solar time', '真太陽時'),
      s.timing.midnight ? t('day begins at midnight', '午夜換日') : t('day begins at 11 pm', '子初換日'),
    ]
    if (z) basis.push(t('zone occurrence', '時區核對順序') + ' ' + z.occurrence + '/' + z.count)
    lines.push('## ' + s.side, '', s.finding, '',
      '**' + t('Another explanation', '另一種解釋') + '** · ' + s.alternative, '',
      basis.join(' · '), '')
    for (const section of s.sections) {
      const citations = section.chapters.map((c) => `${c.number} · ${c.title}`)
      lines.push('### ' + section.title, '', section.text, '',
        t('Chapters', '章節') + ' · ' + citations.join(' / '), '')
      const fields = sampleFields(section)
      lines.push(code(section.evidence[0].root), '',
        ...fields.map((f) => '- ' + code(f.pointer) + ' = ' + code(JSON.stringify(f.value))), '')
    }
  }
  lines.push('## ' + t('Check against an example', '回到實際經歷核對'), '',
    ...checks.map((x, i) => `${i + 1}. ${x}`), '',
    '## ' + t('Limits', '讀法限制'), '', ...scope.slice(1).map((x) => '- ' + x), '',
    '## ' + t('Sources', '來源'), '',
    '- FatePal ' + view.appVersion + ' · ' + code(view.sourceProfile),
    '- ' + attribution.software, '- ' + attribution.readings, '- ' + attribution.notes,
    ...attribution.sources.map((x) => '- <' + x + '>'))
  if (attribution.relationship) {
    lines.push('- ' + attribution.relationship.rule + ' · <' + attribution.relationship.source + '>')
  }
  lines.push('- [CC BY 4.0](' + attribution.license + ')', '')
  return lines.join('\n')
}

// Guard the complete wire result, including evidence and future prose changes.
// Dates and wall-clock labels are never needed in this view. The fixed UTC+8
// reference table and the chosen day boundary are expressed without minute labels.
function containsClock(result, args) {
  const text = JSON.stringify(result)
  if (/\d{4}[-/年]\d{1,2}[-/月]\d{1,2}|\d{1,2}:\d{2}/u.test(text)) return true
  if (/"(?:input|date|local|time|offset|timeZone|requiredTzdb|latitude|longitude|gender|instant|baziClock|ziweiClock|ziweiDate|clocks)":/.test(text)) return true
  return [args.left, args.right].some((v) => v?.timeZone?.includes('/') && text.includes(v.timeZone))
}

export function runTool(tool, args) {
  if (tool !== name) return ordinaryCall(tool, args)
  if (!accepted(args)) return null
  const { includeClocks = false, ...request } = args
  try {
    // personalReport validates both complete inputs, including zone checks, before
    // calculating either side. Passing through ordinaryCall would strip the zones.
    const report = personalReport(request)
    const t = wording(report.language)
    const structuredContent = project(report, includeClocks, t)
    const text = includeClocks ? reportMarkdown(report) : compactMarkdown(structuredContent, t)
    const result = { content: [{ type: 'text', text }], structuredContent }
    if (!includeClocks && containsClock(result, request)) return failure()
    return result
  } catch (e) {
    if (e?.name !== 'PersonalReportError') return failure()
    const message = errors.get(e.code)
    if (message) return error((e.side === 'B' ? 'right' : 'left') + ' — ' + message)
    if (e.code === 'CALCULATION' || e.code === 'COMPARISON') return failure()
    return null
  }
}
