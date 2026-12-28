// MIT. The full API retains each of 60 samples. Use only segment endpoints over stdio.
import { baziSecond, baziMinute } from './bazi-second.mjs'

function point(s, detail) {
  return {
    second: s.second,
    pillars: s.pillars,
    status: s.status,
    reason: s.reason,
    source: s.source,
    zoneCheck: s.zone
      ? {
          status: s.zone.status,
          count: s.zone.candidates.length,
          occurrence: s.zone.occurrence,
          tzdb: s.zone.tzdb,
        }
      : null,
    firstCycle: s.onset?.firstCycle ?? null,
    startAge: s.onset?.startAge ?? null,
    startOffset: s.onset?.startOffset ?? null,
    jieName: s.timing?.jieName ?? null,
    remainder: s.timing?.sourceRemainderSeconds ?? null,
    ...(detail
      ? {
          utc: s.utc,
          clock: s.clock,
          onset: s.onset?.startDate ?? null,
          intervalSeconds: s.timing?.intervalSeconds ?? null,
          jieUtc: s.timing?.jieUtc ?? null,
        }
      : {}),
  }
}
export function precisionView(birth, detail = false) {
  const exact = birth.time.length === 8
  const r = exact ? baziSecond(birth) : baziMinute(birth)
  const {
    profile,
    unit,
    basis: { engine, solarEngine, terms, version, interval, pillarClock, dayBoundary },
  } = r
  const header = {
    profile,
    unit,
    engine,
    solarEngine,
    terms,
    version,
    interval,
    pillarClock,
    dayBoundary,
  }
  if (exact)
    return {
      ...header,
      sample: point(r.sample, detail),
      ...(detail ? { engineDaYun: r.chart?.daYun ?? null, receipt: r.sample.timing } : {}),
    }
  const runs = r.runs.map(({ fromSecond, throughSecond, changed, state }) => {
    const { jieUtc, startYear, ...safe } = state
    return {
      fromSecond,
      throughSecond,
      changed,
      state: detail ? state : safe,
      first: point(r.samples[fromSecond], detail),
      last: point(r.samples[throughSecond], detail),
    }
  })
  return { ...header, counts: r.counts, runs }
}
export function precisionText(x, t) {
  const num = (s) => String(s).padStart(2, '0')
  const one = (s) =>
    [
      s.pillars ? ['year', 'month', 'day', 'hour'].map((k) => s.pillars[k]).join(' ') : null,
      s.reason,
      s.firstCycle,
      s.startAge === null ? null : t('year difference ', '年份差 ', '年份差 ') + s.startAge,
      s.onset ?? null,
      s.remainder === null ? null : t('remainder ', '余 ', '餘 ') + s.remainder + ' s',
    ]
      .filter((v) => v != null)
      .join(' · ')
  const text = ['### ' + t('BaZi birth seconds', '八字出生秒', '八字出生秒數'), '']
  if (x.unit === 'second') {
    text.push(
      t('Recorded second ', '记录秒数 ', '紀錄秒數 ') +
        num(x.sample.second) +
        ' · ' +
        one(x.sample),
      '',
    )
  } else {
    text.push(
      t('Seconds with an onset ', '可算起运的秒数 ', '能算出起運的秒數 ') +
        x.counts.calculated +
        ' / 60 · ' +
        t('distinct onsets ', '不同起运时点 ', '不同起運時點 ') +
        x.counts.distinctOnsets,
      '',
    )
    for (const r of x.runs)
      text.push(
        '- ' +
          num(r.fromSecond) +
          '–' +
          num(r.throughSecond) +
          ' s · ' +
          one(r.first) +
          (r.first.onset && r.fromSecond !== r.throughSecond ? ' → ' + r.last.onset : ''),
      )
    text.push(
      '',
      t(
        'Each inclusive group lists its first sample. Continuous clocks and remainders can change inside the group. Never infer a missing birth second.',
        '每组含首尾，列出组内第一秒的结果。时点和余秒在组内仍会变化。请勿反推出生秒。',
        '各組含首尾，列出組內第一秒的結果。時刻和餘秒在同一組內仍會變化。請勿反推出生秒數。',
      ),
      '',
    )
  }
  text.push(
    t(
      'V2 floors the conversion at a symbolic hour per 30 elapsed seconds. A nominal onset can move backwards.',
      'V2 每满 30 个实秒折算 1 个象征小时，余秒舍去。名义起运时点可能往前移。',
      'V2 每滿 30 個實秒換算 1 個象徵小時，捨去餘秒。名義起運時點可能往前移。',
    ),
    '',
  )
  if (x.pillarClock === 'SOLAR_CORRECTION_FROM_MINUTE_00')
    text.push(
      t(
        'The pinned apparent-solar correction starts at second zero. Birth seconds still affect the civil instant used for onset.',
        '此版真太阳时修正从整分钟算起。起运使用的实际瞬时仍受出生秒影响。',
        '這個版本的真太陽時修正從整分鐘算起。起運採用的實際時刻仍會受出生秒數影響。',
      ),
      '',
    )
  return text
}
