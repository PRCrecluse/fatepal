// MIT · FatePal contributors. No storage, telemetry, server adapter or network.
import { appVersion, attribution, chart, normalize, offsetText, resolveZone, version } from './index.mjs'
import { noteSources } from './notes.mjs'
import { readingComparison } from './reading-comparison.mjs'
import { clockSplit } from '../experiments/window/scan.mjs'
import { questions, wording } from './personal-report-prompts.mjs'
import { explore } from './personal-report-themes.mjs'

const profile = 'fatepal-personal-report/1'
const diagnostic = {
  REQUEST: ['Supply a question ID, left input, optional right input and language only.', '只需提供問題代號、左側資料、可選的右側資料與語言。'],
  TOPIC: ['Choose work, connection or rhythm.', '請選擇工作、約定或生活節奏。'],
  INPUT: ['Use the chart fields only. Omit names and personal notes.', '只填排盤欄位，請省略姓名和個人備註。'],
  DATE: ['Enter a valid Gregorian date in 1901–2098 as YYYY-MM-DD.', '請以 YYYY-MM-DD 填寫 1901 至 2098 年間有效的公曆日期。'],
  TIME_REQUIRED: ['Enter a known local time as HH:mm. Leave an unknown time unresolved.', '請用 HH:mm 填寫有依據的當地時間。時辰不詳時請保留未知。'],
  GENDER: ['Supply the engine setting female or male.', '請提供排盤引擎使用的 female 或 male 選項。'],
  COORDINATES: ['Use numeric longitude from −180 to 180 and latitude strictly between −90 and 90.', '請填數字，經度為 −180 至 180，緯度須大於 −90 且小於 90。'],
  CONVENTION: ['Use true or false for solar and midnight, or omit them to use true.', 'solar 和 midnight 只能填 true 或 false，省略時均採用 true。'],
  ZONE: ['Check the IANA zone name against this device’s time-zone database.', '請核對 IANA 時區名稱，確認這台裝置支援該時區。'],
  TZDB: ['Use requiredTzdb only with timeZone and a version such as 2025b.', '指定 requiredTzdb 時須提供 timeZone，版本格式如 2025b。'],
  TZDB_MISMATCH: ['The time-zone database version differs or is unavailable. Recheck the zone in the intended environment.', '時區資料庫版本不符或無法讀取。請回到指定的環境重新核對時區。'],
  ZONE_GAP: ['This minute was skipped in the stated zone. Check the recorded local time.', '這個時區跳過了該分鐘。請核對原始的當地時間記錄。'],
  UNSUPPORTED_OFFSET: ['No candidate has a supported whole-minute offset. Do not round a historical offset.', '這個時刻沒有引擎支援的整分鐘偏移。請勿將歷史偏移四捨五入。'],
  FOLD_OFFSET_REQUIRED: ['This minute occurred twice. Use independent evidence for the offset, or compare both supported occurrences.', '這一分鐘出現過兩次。請依獨立記錄核對偏移，或分別比較兩個可用的時刻。'],
  OFFSET_REQUIRED: ['Provide the UTC offset in hours at that local minute, including any daylight saving time.', '請以小時提供當時的 UTC 偏移，含當時適用的夏令時間。'],
  OFFSET: ['Use a numeric UTC offset from −12 to +14 hours in whole minutes.', 'UTC 偏移須為 −12 至 +14 小時的數字，並能換算成整分鐘。'],
  OFFSET_MISMATCH: ['This offset does not match a supported occurrence. Check the date, local time and zone.', '這個偏移與可用的時刻不符。請核對日期、當地時間和時區。'],
  CALCULATION: ['The chart or its source fields could not be verified. Check the input and pinned engine versions.', '無法核對排盤結果或來源欄位。請檢查輸入與指定的引擎版本。'],
  COMPARISON: ['The two readings could not be compared consistently. Check the engine versions.', '兩次排盤的依據無法一致比對。請核對引擎版本。'],
}

function fail(t, code, side = null) {
  throw Object.assign(new Error(t(...diagnostic[code])), { name: 'PersonalReportError', code, side })
}

const record = (x) => x !== null && typeof x === 'object' &&
  [Object.prototype, null].includes(Object.getPrototypeOf(x))
const closed = (x, keys) => record(x) && Reflect.ownKeys(x).every((k) => {
  const property = Object.getOwnPropertyDescriptor(x, k)
  return keys.includes(k) && property.enumerable && Object.hasOwn(property, 'value')
})
const fields = ['date', 'time', 'gender', 'longitude', 'latitude', 'offset', 'solar', 'midnight', 'timeZone', 'requiredTzdb']

// Mirror the closed local_chart contract without importing the stdio-only adapter.
// Validate both sides before calculating either. A supplied zone checks an offset. It never supplies one.
function prepare(raw, side, t) {
  const stop = (code) => fail(t, code, side)
  if (!closed(raw, fields)) stop('INPUT')
  const v = { __proto__: null, ...raw }
  const { date, time, gender, latitude, longitude, offset, timeZone, requiredTzdb } = v
  if (typeof date !== 'string' || date.length !== 10 || !/^\d{4}-\d\d-\d\d$/.test(date)) stop('DATE')
  const [year, month, day] = date.split('-').map(Number)
  if (year < 1901 || year > 2098 ||
      new Date(Date.UTC(year, month - 1, day)).toISOString().slice(0, 10) !== date) stop('DATE')
  if (typeof time !== 'string' || time.length !== 5 || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time))
    stop('TIME_REQUIRED')
  if (!['female', 'male'].includes(gender)) stop('GENDER')
  if (!Number.isFinite(longitude) || Math.abs(longitude) > 180 ||
      !Number.isFinite(latitude) || Math.abs(latitude) >= 90) stop('COORDINATES')
  for (const flag of ['solar', 'midnight'])
    if (Object.hasOwn(v, flag) && typeof v[flag] !== 'boolean') stop('CONVENTION')
  if (Object.hasOwn(v, 'requiredTzdb') && (!timeZone || typeof requiredTzdb !== 'string' ||
      !/^\d{4}[a-z]{1,3}$/.test(requiredTzdb))) stop('TZDB')
  let zone = null
  if (Object.hasOwn(v, 'timeZone')) {
    if (typeof timeZone !== 'string' || timeZone.length > 96 ||
        !/^(?:UTC|[A-Za-z_]+(?:\/[A-Za-z0-9_+-]+)+)$/.test(timeZone)) stop('ZONE')
    try {
      zone = resolveZone({ date, time }, timeZone)
    } catch {
      stop('ZONE')
    }
    if (requiredTzdb && requiredTzdb !== zone.tzdb) stop('TZDB_MISMATCH')
    if (zone.status === 'gap') stop('ZONE_GAP')
    if (!zone.candidates.some((c) => c.chartOffset !== null)) stop('UNSUPPORTED_OFFSET')
  }
  if (offset == null || offset === '') stop(zone?.status === 'fold' ? 'FOLD_OFFSET_REQUIRED' : 'OFFSET_REQUIRED')
  if (!Number.isFinite(offset) || offset < -12 || offset > 14 ||
      Math.abs(offset * 60 - Math.round(offset * 60)) > 1e-8) stop('OFFSET')
  let zoneCheck = null
  if (zone) {
    const index = zone.candidates.findIndex((c) =>
      c.chartOffset !== null && c.offsetSeconds === Math.round(offset * 60) * 60)
    if (index < 0) stop('OFFSET_MISMATCH')
    zoneCheck = { status: zone.status, occurrence: index + 1, count: zone.candidates.length, tzdb: zone.tzdb }
  }
  delete v.timeZone
  delete v.requiredTzdb
  return { side, input: normalize(v), timeZone: timeZone ?? null, zoneCheck }
}

function read(prepared, topic, language, t) {
  const { side, input, timeZone, zoneCheck } = prepared
  try {
    const calculation = chart(input)
    const { instant, baziClock, ziweiClock, ziweiDate } = calculation.summary
    const clocks = {
      local: input.date + 'T' + input.time, offset: input.offset, timeZone, instant,
      baziClock, ziweiClock, ziweiDate, clock: input.solar ? 'apparent-solar' : 'civil',
      dayStartsAt: input.midnight ? '00:00' : '23:00',
      clockDeltaSeconds: calculation.timingAudit.clockDeltaSeconds,
      clockSplit: clockSplit(baziClock, ziweiClock, input.midnight), zoneCheck,
      termCheck: {
        chart: calculation.timingAudit.chartTerms, table: calculation.timingAudit.table,
        atInstant: calculation.timingAudit.atInstant, different: calculation.timingAudit.different,
      },
    }
    return { side, clocks, ...explore(calculation, topic, language, t) }
  } catch {
    fail(t, 'CALCULATION', side)
  }
}

function compare(a, b, prepared, language, t) {
  const result = readingComparison(prepared[0].input, prepared[1].input)
  const lang = language === 'en' ? 'en' : 'zh'
  const chapters = a.sections.flatMap((s) => s.chapters.map(({ system, id, number }) => {
    const found = result.chapters.find((c) => c.system === system && c.id === id && c.number === number)
    const { kind, changed, added, removed, modified } = found[lang]
    return { system, id, number, kind, changed, added, removed, modified }
  }))
  const changed = [], stable = []
  if (a.facets.length !== b.facets.length) throw Error()
  a.facets.forEach(({ label, value }, i) => {
    const other = b.facets[i]
    if (label !== other.label) throw Error()
    if (value === other.value) stable.push(`${label} · ${value}`)
    else changed.push(`${label} · ${value} → ${other.value}`)
  })
  const textCount = chapters.filter((c) => c.changed.reading).length
  const evidenceOnly = chapters.filter((c) => c.kind === 'evidence-only').length
  const reading = t(
    `Of ${chapters.length} selected English notes, ${textCount} changed in wording and ${evidenceOnly} changed in evidence alone. This compares the two inputs only.`,
    `選讀的 ${chapters.length} 章中文原文中，${textCount} 章文字有變，${evidenceOnly} 章只有引用依據改變。這次只比較兩組輸入。`,
  )
  return { changedInputs: result.changedInputs, stable, changed, reading, chapters }
}

function overview(a, b, comparison, t) {
  const { changedInputs, changed } = comparison
  const sameInstant = a.clocks.instant === b.clocks.instant
  const sameClock = a.clocks.local === b.clocks.local
  const timing = sameInstant
    ? t('Both inputs describe the same instant. ', '兩組輸入對應同一個 UTC 時刻。')
    : sameClock
      ? t('The local clock readings match, but the UTC instants differ. ', '相同的當地鐘點，對應兩個不同的 UTC 時刻。')
      : t('The two inputs describe different instants. ', '兩組輸入對應不同時刻。')
  const [x, y] = [a.focus, b.focus]
  let contrast = changed[0]
    ? t(`Compare this detail in the two readings. ${changed[0]}.`, `可先核對「${changed[0]}」。`)
    : t('The selected markers agree. Check the chapter evidence separately.', '選讀項目相同，原章的引用依據仍需分開核對。')
  if (x.borrowed !== y.borrowed || x.stars !== y.stars) {
    const placement = (p) => p.borrowed
      ? t(`borrows ${p.stars} from the opposite palace`, `借對宮的${p.stars}`)
      : t(`uses ${p.stars} in place`, `由${p.stars}坐守`)
    contrast = t(`For ${x.place}, A ${placement(x)}. B ${placement(y)}.`,
      `A 的${x.place}${placement(x)}，B 的${y.place}${placement(y)}。`)
    if (x.ownChanges && x.ownChanges === y.ownChanges)
      contrast += t(` Both retain ${x.ownChanges} in ${x.place}.`, `兩邊的${x.place}都保留${x.ownChanges}。`)
  } else if (x.mc && x.mc !== y.mc && x.longitude === y.longitude) {
    contrast = t(`The Midheaven stays at ${x.longitude}°. Its whole-sign placement changes from ${x.mc} to ${y.mc}.`,
      `天頂黃經仍為 ${x.longitude}°，整宮制下的位置由「${x.mc}」變為「${y.mc}」。`)
  }
  const mixed = changedInputs.length > 1 ? t(
    ' Several inputs changed together, so this comparison cannot isolate one cause.',
    '多個輸入欄位同時改變，無法單獨判定是哪一項造成差異。',
  ) : ''
  return timing + contrast + mixed
}

function boundaries(sides, topic, t) {
  const out = [t(
    'These traditions offer questions for reflection. They cannot verify what happened, predict outcomes or choose a birth time.',
    '這些傳統讀法用來提出可回想的問題，無法證明經歷、預測結果或反推出生時刻。',
  )]
  if (topic === 'connection') out.push(t(
    'Each side is one chart. The compact English note looks at day and month. The separate rule checks day and hour and can also cite the month. It cannot tell you what someone else intended.',
    '每側只讀一張盤。英文短註比較日柱和月柱，獨立規則另查日支和時支，必要時也引用月支。不能據此判定另一個人的心意。',
  ))
  if (sides.some((x) => !x.clocks.zoneCheck)) out.push(t(
    'An offset alone does not check for a skipped or repeated local minute. For those checks, supply the historical time zone as well.',
    '只填 UTC 偏移無法查出跳時或回撥。需要核對時，請一併提供當地適用的歷史時區。',
  ))
  if (sides.some((x) => x.clocks.zoneCheck?.status === 'fold')) out.push(t(
    'This clock reading occurred more than once. A valid offset identifies a possible instant. Only an independent record can establish which occurrence was intended.',
    '這個鐘點重複出現過。有效偏移只能標出一個可能的時刻，還需要獨立記錄來確認是哪一次。',
  ))
  for (const { side, clocks: c } of sides) {
    if (c.termCheck.different.length) {
      const { chart, atInstant, table } = c.termCheck
      out.push(t(
        `${side} · Year and month pillars on the chart clock are ${chart.year} ${chart.month}. At the same UTC instant the term table gives ${atInstant.year} ${atInstant.month} (${table}). This report keeps the chart pillars.`,
        `${side} · 排盤時鐘算出的年柱、月柱為 ${chart.year} ${chart.month}。按同一 UTC 時刻查節氣表為 ${atInstant.year} ${atInstant.month}（${table}）。本報告保留原盤的柱值。`,
      ))
    }
    if (c.clockSplit.day || c.clockSplit.hour) {
      const labels = [c.clockSplit.day && t('day', '日界'), c.clockSplit.hour && t('two-hour period', '時辰')]
        .filter(Boolean).join(t(' and ', '和'))
      out.push(t(`${side} · The BaZi and Zi Wei clocks fall on different sides of a ${labels} boundary. Keep both timestamps.`,
        `${side} · 八字與紫微的排盤時間分處${labels}分界兩側，請保留兩個時間。`))
    }
    if (c.ziweiDate !== c.ziweiClock.slice(0, 10)) out.push(t(
      `${side} · The Zi Wei placement date is ${c.ziweiDate} under the ${c.dayStartsAt} day boundary. Keep it separate from the clock date.`,
      `${side} · 按 ${c.dayStartsAt} 換日，紫微安星日期為 ${c.ziweiDate}，需和鐘面日期分開看。`,
    ))
  }
  out.push(t(
    'Timestamps and chart details can identify a record. Check them before sharing any export.',
    '時間與盤面細節可能讓別人辨認出這份記錄，分享前請先核對匯出內容。',
  ))
  return out
}

export function reportTopics(language = 'zh') {
  const t = wording(language)
  return Object.entries(questions).map(([id, pair]) => ({ id, question: t(...pair) }))
}

/** A complete single input, or two independently validated alternatives. No time inference. */
export function personalReport(request) {
  const language = record(request) && Object.getOwnPropertyDescriptor(request, 'language')?.value
  const lang = language === undefined || !record(request) ? 'zh' : language
  const t = wording(lang)
  if (!closed(request, ['topic', 'left', 'right', 'language'])) fail(t, 'REQUEST')
  const { topic, left, right } = request
  if (typeof topic !== 'string' || !Object.hasOwn(questions, topic)) fail(t, 'TOPIC')
  const prepared = [prepare(left, 'A', t)]
  if (right !== undefined) prepared.push(prepare(right, 'B', t))
  const results = prepared.map((v) => read(v, topic, lang, t))
  const sides = results.map(({ side, clocks, finding, alternative, sections }) =>
    ({ side, clocks, finding, alternative, sections }))
  const [a, b] = results
  let comparison = null
  if (b) {
    try {
      comparison = compare(a, b, prepared, lang, t)
    } catch {
      fail(t, 'COMPARISON')
    }
  }
  const checks = [...new Set(results.flatMap((x) => x.checks))]
  if (b) checks.push(t(
    'What can you verify in both accounts from the same record? Leave any remaining difference open.',
    '用同一份記錄核對兩種讀法，哪一點兩邊都有依據？其餘差異先留白。',
  ))
  const summary = comparison ? overview(a, b, comparison, t) : a.summary
  return {
    profile, version, appVersion, language: lang, topic, question: t(...questions[topic]),
    summary, sides, comparison, checks, scope: boundaries(sides, topic, t),
    attribution: {
      ...attribution, sources: [...attribution.sources], notes: noteSources,
      ...(a.relationshipCredit && { relationship: a.relationshipCredit }),
    },
  }
}


const code = (x) => '`' + String(x).replaceAll('`', 'ˋ').replaceAll(/[\n\r]+/g, ' ') + '`'
const joinCode = (array) => array.map(code).join(' ')

function timeRows(c, t) {
  const z = c.zoneCheck
  const zone = z ? ` · ${c.timeZone} · ${z.status} ${z.occurrence}/${z.count}` +
    (z.tzdb ? ' · tzdb ' + z.tzdb : '') : ''
  const clock = c.clock === 'civil' ? t('civil time', '民用時間') : t('apparent solar time', '真太陽時')
  return [
    `- ${t('Local', '當地')} · ${code(c.local + offsetText(c.offset))}${zone}`,
    `- UTC · ${code(c.instant)}`,
    `- ${clock} · ${t('day starts at', '換日')} ${c.dayStartsAt}`,
    `- ${t('BaZi clock', '八字時鐘')} · ${code(c.baziClock)}`,
    `- ${t('Zi Wei clock', '紫微時鐘')} · ${code(c.ziweiClock)} · ${t('placement date', '安星日期')} ${c.ziweiDate}`,
  ]
}

function citations(s, t) {
  const lines = [`**${t('Chapter references', '原章引用')}**`, '']
  for (const c of s.chapters) {
    const rule = c.rule ? ' · ' + code(c.rule) : ''
    lines.push(`- ${c.system} ${c.number} · ${c.title} · ${code(c.id)}${rule} · ${joinCode(c.pointers)}`)
  }
  if (s.relationship) {
    const r = s.relationship
    lines.push(`- ${t('Separate relationship rule', '獨立日時關係規則')} · ${code(r.ruleId)} v${r.rulesVersion} · ${joinCode(r.selected)}`)
    if (r.additional.length) lines.push(`- ${t('Also listed', '同時列出')} · ${joinCode(r.additional)}`)
  }
  lines.push('', `**${t('Fields used here', '此處採用的欄位')}** · ${code(s.evidence[0].root)}`, '')
  for (const f of s.evidence) lines.push('- ' + code(f.pointer) + ' = ' + code(JSON.stringify(f.value)))
  return lines
}

/** Render the result of personalReport locally. The export contains identifying times. */
export function reportMarkdown(report) {
  if (report?.profile !== profile) throw new TypeError('Expected a personalReport result.')
  const t = wording(report.language)
  const { question, summary, comparison, sides, scope, checks, attribution: credit } = report
  const lines = [
    '# ' + question, '', summary, '',
    '> ' + scope[0], '',
  ]
  if (comparison) {
    const c = comparison
    lines.push('## ' + t('A and B', '兩組輸入的差異'), '', c.reading, '')
    lines.push(t('Changed chart inputs', '改動的排盤輸入') + ' · ' +
      (joinCode(c.changedInputs) || t('none', '無')), '')
    for (const [label, items] of [[t('Changed', '有變化'), c.changed], [t('Stable', '相同'), c.stable]]) {
      if (items.length) lines.push('### ' + label, '', ...items.map((item) => '- ' + item), '')
    }
    lines.push('### ' + t('Chapter comparison', '原章比對'), '')
    const kinds = {
      unchanged: t('same wording and evidence', '文字和依據相同'),
      'reading-only': t('wording changed', '僅文字改變'),
      'evidence-only': t('evidence changed', '僅依據改變'),
      both: t('wording and evidence changed', '文字和依據均改變'),
    }
    for (const x of c.chapters)
      lines.push(`- ${x.system} ${x.number} · ${code(x.id)} · ${kinds[x.kind]}`)
    lines.push('')
  }
  for (const side of sides) {
    lines.push('## ' + side.side, '', side.finding, '',
      '**' + t('Another explanation', '另一種解釋') + '** · ' + side.alternative, '',
      ...timeRows(side.clocks, t), '')
    for (const s of side.sections) lines.push('### ' + s.title, '', s.text, '')
  }
  lines.push('## ' + t('Check against a real example', '回到實際經歷核對'), '',
    ...checks.map((x, i) => `${i + 1}. ${x}`), '',
    '## ' + t('Limits', '讀法限制'), '', ...scope.slice(1).map((x) => '- ' + x), '',
    '## ' + t('Source fields', '來源欄位'), '',
    t('Original chapter pointers can differ from the fields selected for these questions. Each pointer starts at the named chart root on its own side.',
      '原章指標與這些問題選取的欄位可能不同。各指標均從該側標明的盤面根節點讀取。'), '')
  for (const side of sides) {
    for (const s of side.sections) lines.push(`### ${side.side} · ${s.title}`, '', ...citations(s, t), '')
  }
  lines.push('## ' + t('Sources and licenses', '來源與授權'), '',
    '- FatePal ' + report.appVersion + ' · ' + code(report.profile) + ' · ' + code(report.version),
    '- ' + credit.software, '- ' + credit.readings, '- ' + credit.notes,
    ...credit.sources.map((x) => '- <' + x + '>'))
  if (credit.relationship) lines.push('- ' + credit.relationship.rule + ' · <' + credit.relationship.source + '>')
  lines.push('- [CC BY 4.0](' + credit.license + ')', '')
  return lines.join('\n')
}
