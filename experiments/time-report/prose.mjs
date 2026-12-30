// SPDX-License-Identifier: MIT
import { parts, field, stamp, valueAt } from './view.mjs'

export const choose = (language) => (en, cn, tw) =>
  language === 'en' ? en : language === 'zh-TW' ? (tw ?? cn) : cn
export function names(language) {
  const t = choose(language)
  return {
    stable: t('Unchanged', '保持不变', '維持不變'),
    sources: t('Same words, different evidence', '文字相同，依据有变', '文字相同，依據有變'),
    conditional: t('Depends on time', '随时间变化', '隨時間改變'),
    partial: t('Incomplete', '未能全部计算', '未能全部計算'),
    one: t('One instant only', '只有一个时刻', '只有一個時刻'),
    gap: t('No such minute', '这段时间不存在', '這段時間不存在'),
    bazi: t('BaZi', '八字'), ziwei: t('Zi Wei Dou Shu', '紫微斗数', '紫微斗數'),
    western: t('Western', '西洋占星'),
    value: t('Value', '内容', '內容'), times: t('Local minutes', '当地时间', '當地時間'),
    count: t('Values', '取值数', '取值數'),
    title: t('Birth time unknown', '出生时辰不详', '出生時辰不詳'),
    practice: t('One more question from fewer fields', '只用部分依据，还能问什么？', '只用部分依據，還能問什麼？'),
    exercise: t('Separate exercise', '另做一个练习', '另一個練習'),
    separate: t('This exercise is separate from the five original prompts.',
      '这道练习单独列出，不计入原来的五条提示。', '這個練習單獨列出，不計入原來的五則提示。'),
    prompts: t('Five questions to revisit', '回看五条提示', '回看五則提示'),
    chart: t('Chart fields', '排盘依据', '排盤依據'),
    pillars: t('When the Four Pillars change', '四柱在哪一分钟变化', '四柱在哪一分鐘改變'),
    status: t('Result', '结果', '結果'),
    guides: t('Reading the comparison', '如何理解结果', '如何看結果'),
    method: t('Method and credit', '方法与来源', '方法與來源'),
    runs: t('Intervals', '时段数', '時段數'),
    unit: t('Computed instants', '可计算的时刻', '可計算的時刻'),
    missing: t('Skipped labels', '跳过的分钟', '跳過的分鐘'),
    extra: t('Extra occurrences', '回拨多出的时刻', '回撥多出的時刻'),
    unsupported: t('Unsupported instants', '未支持的时刻', '無法計算的時刻'),
    wall: t('Wall minutes entered', '钟面分钟数', '鐘面分鐘數'),
    scope: t('These are cultural prompts for reflection. A time range cannot identify a birth time or predict events. A longer interval does not make a reading more likely.',
      '这些问题只供文化体验和自我回顾。时段长短不能说明哪一条更可能，也不能用来推定出生时辰或预测事件。',
      '這些問題只供文化體驗和自我回顧。時段長短無法說明哪一種讀法更可能，也不能用來推定出生時辰或預測事件。'),
    standard: t('Each sample starts at second zero. The first and last local minutes are included. A question counts as unchanged only when its wording and every cited field in each contributing section match.',
      '包括首尾两个整分，均取第 0 秒。只有提示文字和相关段落引用的每个字段都相同，才归为保持不变。',
      '包含頭尾兩個整分，都取第 0 秒。只有提示文字和相關段落引用的每個欄位都相同，才列為維持不變。'),
  }
}
export function settings(r) {
  const t = choose(r.language), v = r.input
  return [
    v.date, v.from + '–' + v.to + (v.to < v.from ? t(' next day', ' 次日', ' 隔日') : ''),
    v.zone ?? 'UTC' + r.slots[0]?.offset, v.longitude + '°, ' + v.latitude + '°',
    v.gender === 'female' ? t('Female', '女') : t('Male', '男'),
    v.solar ? t('Apparent solar time', '真太阳时', '真太陽時') : t('Civil time', '民用时', '民用時'),
    t('Day starts at ', '换日时间 ', '換日時間 ') + (v.midnight ? '00:00' : '23:00'),
    ...(r.clock.tzdb ? ['tzdb ' + r.clock.tzdb] : []),
  ].join(' · ')
}

export function findings(r) {
  const t = choose(r.language), n = r.slots.length, c = r.clock
  if (r.status === 'gap') return [
    t('No instant matches these local minutes. Check the date, time zone and original record before changing the interval.',
      '这段钟面时间在当地没有出现。先核对日期、时区和原始记录，再调整范围。',
      '當地沒有出現這段鐘面時間。請先核對日期、時區和原始紀錄，再調整範圍。'),
  ]
  if (r.status === 'partial') return [
    t(c.unsupported.length + ' instants use offsets outside the chart engine’s range. No result below can stand for the entire interval. Do not round historical offsets.',
      '有 ' + c.unsupported.length + ' 个时刻的时区偏移超出排盘支持范围。完整时段无法判断。请保留历史偏移，不要四舍五入。',
      '有 ' + c.unsupported.length + ' 個時刻的時區偏移超出排盤支援範圍。完整時段無法判斷。請保留歷史偏移，不要四捨五入。')]
  if (r.status === 'one') return [t('Only one instant fits. Read that example on its own. No comparison is possible.',
    '只找到一个时刻。可以单独看这份示例，无法判断一段时间内是否不变。',
    '只找到一個時刻。可以單獨看這份範例，無法判斷一段時間內是否維持不變。')]
  const fixed = parts.filter((key) => field(r, key).status === 'stable')
    .map((key) => field(r, key).label + ' ' + valueAt(r, 0, key))
  const count = (v) => r.prompts.filter((x) => x.status === v).length
  const a = count('stable'), b = count('sources'), d = count('conditional')
  const first = fixed.length ? t(
    fixed.join(', ').replace(/, ([^,]+)$/, ' and $1') + (fixed.length === 1 ? ' stays' : ' stay') +
      ' the same across all ' + n + ' instants.',
    n + ' 个时刻中，' + fixed.join('、') + ' 始终相同。',
    n + ' 個時刻中，' + fixed.join('、') + ' 始終相同。') :
    t('Each pillar changes at least once in this interval.', '四柱在这段时间里都至少变过一次。', '四柱在這段時間裡都至少變過一次。')
  const states = [
    a && t(a + ' with the same wording and evidence', a + ' 条文字和依据都相同', a + ' 則文字和依據都相同'),
    b && t(b + ' with the same wording but different evidence', b + ' 条文字相同但依据有变', b + ' 則文字相同但依據有變'),
    d && t(d + ' with different wording', d + ' 条文字随时刻而变', d + ' 則文字隨時刻而變'),
  ].filter(Boolean)
  return [first, t('Five prompts · ' + states.join(' · ') + '.', '五条提示中，' + states.join('，') + '。', '五則提示中，' + states.join('，') + '。')]
}

export function nextStep(r) {
  if (r.status !== 'compared') return ''
  const t = choose(r.language)
  const { left, right, reason } = r.focus
  const a = stamp(r, left), b = stamp(r, right)
  if (reason === 'repeat') return t(
    'The clock showed the same time twice. An offset or a note from before or after the clock change could distinguish ' + a + ' from ' + b + '.',
    '钟面时间出现过两次。可查原记录上的 UTC 偏移或回拨前后的标记，区分 ' + a + ' 和 ' + b + '。',
    '鐘面時間出現過兩次。可查原始紀錄上的 UTC 偏移或回撥前後的註記，區分 ' + a + ' 和 ' + b + '。')
  if (parts.includes(reason) || reason === 'placement') {
    const tag = field(r, reason).label
    const before = valueAt(r, left, reason), after = valueAt(r, right, reason)
    return t('Does the birth record put the time before ' + b + '? The ' +
        tag.toLowerCase() + ' changes from ' + before + ' at ' + a + ' to ' + after + ' at ' + b + '.',
      '可以先查出生记录，看时间是否早于 ' + b + '。' + tag + '在 ' + a + ' 是' + before + '，到 ' + b + ' 变为' + after + '。',
      '可以先查出生紀錄，確認時間是否早於 ' + b + '。' + tag + '在 ' + a + ' 是' + before + '，到 ' + b + ' 變為' + after + '。')
  }
  const sources = r.prompts.some((x) => x.status === 'sources')
  if (r.prompts.some((x) => x.status === 'conditional')) return t(
    'Compare ' + a + ' with ' + b + '. Check which part of the question changes before narrowing the time from a record.',
    '对照 ' + a + ' 和 ' + b + '，看哪一句变了。有原始记录再缩小范围。',
    '對照 ' + a + ' 和 ' + b + '，看哪一句改變了。有原始紀錄再縮小範圍。')
  if (sources) return t('You can keep all five questions as written. Check the cited fields before attaching a particular chart to the wording.',
    '五条提示都可以按原文回顾。若要引用具体排盘结果，还需逐项核对依据。',
    '五則提示都可以按原文回顧。若要引用具體排盤結果，還需逐項核對依據。')
  return t('These prompts need no finer time within this interval. Check again if the date, range or conventions change.',
    '在这段范围内，不必进一步确定时分就能回顾这五条提示。日期、范围或口径有变时请重新计算。',
    '在這段範圍內，不必進一步確定時分就能回顧這五則提示。日期、範圍或規則改變時請重新計算。')
}

export function cautions(r) {
  const t = choose(r.language), w = r.warnings, c = r.clock
  return [
    c.skipped && t('Skipped minutes have no UTC match. They contribute no charts.',
      '跳过的分钟没有对应的 UTC 时刻，不参与排盘。', '跳過的分鐘沒有對應的 UTC 時刻，不參與排盤。'),
    c.extra && t('A repeated minute may have two offsets. Both occurrences are kept in UTC order.',
      '回拨时同一分钟可有两个偏移。按 UTC 先后保留两次出现。', '回撥時同一分鐘可有兩個偏移。依 UTC 順序保留兩次出現。'),
    w.terms && t(w.terms + ' instants disagree with the separate solar-term table on a year or month. This report follows the BaZi engine. Check both readings.',
      w.terms + ' 个时刻的年柱或月柱与另一份节气表不同。这里沿用八字引擎的结果，请同时核对两种读法。',
      w.terms + ' 個時刻的年柱或月柱與另一份節氣表不同。這裡沿用八字引擎的結果，請同時核對兩種讀法。'),
    w.clocks && t('BaZi and Zi Wei fall on different sides of a day or hour boundary at ' + w.clocks + ' sampled instants. Keep both clocks.',
      '有 ' + w.clocks + ' 个时刻，八字和紫微用时分处换日或时辰边界两侧。请分别看两个时间。',
      '有 ' + w.clocks + ' 個時刻，八字和紫微用時分處換日或時辰交界兩側。請分別看兩個時間。'),
  ].filter(Boolean)
}

export function limits(r) {
  const w = names(r.language)
  return [[w.wall, r.clock.wallMinutes], [w.unit, r.slots.length], [w.missing, r.clock.skipped],
    [w.extra, r.clock.extra], [w.unsupported, r.clock.unsupported.length]]
}
