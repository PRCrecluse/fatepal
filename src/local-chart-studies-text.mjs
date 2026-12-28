// MIT. Display labels are translated. Raw chart names, rule IDs and pointers stay unchanged.
const code = (s) => '`' + s + '`'
const degrees = (value) => value.toFixed(6) + '°'
const range = (r) => '+' + r.fromMinute + '…+' + r.toMinute

function reverse(s, t) {
  const c = s.coverage
  const status = {
    matched: t('Matching intervals', '命中区间', '符合的區間'),
    none: t('No match within this span', '该范围内没有命中', '此範圍內沒有符合的時刻'),
    'no-instants': t('Every requested minute was skipped', '整个区间都被跳过', '整段時間都被跳過'),
    incomplete: t('Incomplete search. Some offsets are unsupported.', '核对未完成。部分偏移不受支持。', '核對未完成。部分偏移不受支援。'),
  }
  const counts = (a, b, d) => t(
    a + ' of ' + b + ' local minute labels matched across ' + d + ' matching instants.',
    b + ' 个本地分钟中有 ' + a + ' 个符合四柱，对应 ' + d + ' 个实际时刻。',
    b + ' 個當地分鐘中有 ' + a + ' 個符合四柱，對應 ' + d + ' 個實際時刻。',
  )
  const settings = [
    s.settings.solar ? t('Apparent solar time', '真太阳时', '真太陽時') : t('Civil time', '民用时间', '民用時間'),
    s.settings.midnight ? t('midnight boundary', '午夜换日', '午夜換日') : t('11 pm boundary', '子初换日', '子初換日'),
    s.settings.zone === 'named' ? 'tzdb ' + (s.tzdb ?? '?') : t('fixed offset only', '固定偏移，不检查时区变更', '固定時差，未檢查時區變更'),
  ]
  const lines = [
    '# ' + t('Four-pillar search', '四柱反查', '四柱反查'), '', '**' + status[s.status] + '**', '',
    counts(c.matchingMinutes, c.wallMinutes, c.matchingInstants), '', settings.join(' · '), '',
    t('Skipped', '跳过', '跳過') + ' ' + c.gapMinutes + ' · ' +
    t('Repeated', '重复', '重複') + ' ' + c.foldMinutes + ' · ' +
    t('Checked instants', '已查时刻', '已查時刻') + ' ' + c.checked + ' · ' +
    t('Unsupported', '不支持', '不支援') + ' ' + c.unsupported, '',
    t('Count from +0 at the first requested local minute. Include both ends. Intervals are in UTC order.',
      '从起始本地分钟 +0 数起，含两端。区间按 UTC 先后列出。',
      '從第一個當地分鐘 +0 數起，包含兩端。各區間依 UTC 先後排列。'), '',
  ]
  if (s.matches.length) {
    lines.push(t('| Local minutes | Occurrence | Minutes |', '| 本地分钟 | 出现次序 | 分钟数 |', '| 當地分鐘 | 出現次序 | 分鐘數 |'), '| --- | --- | --- |')
    for (const row of s.matches) lines.push('| ' + range(row) + ' | ' + row.occurrence + '/' + row.candidates + ' | ' + row.minutes + ' |')
    lines.push('', t('Every matching interval passed a forward check at both ends.',
      '每个命中区间的两端均已正向复算。', '每個符合區間的兩端均已正向重算。'), '')
  }
  if (s.clocksIncluded) {
    for (const m of s.matches) {
      const stamp = (v) => [v.local, v.utc, v.baziClock].map(code).join(' · ')
      lines.push('**' + range(m) + '** · ' + t('Local / UTC / BaZi', '本地 / UTC / 八字', '當地 / UTC / 八字'), '',
        '- ' + stamp(m.first))
      if (m.minutes > 1) lines.push('- ' + stamp(m.last))
      lines.push('')
    }
  }
  for (const a of s.anomalies) lines.push('- ' + range(a) + ' · ' + code(a.status) + ' · ' +
    t('possible instants per label', '每个本地分钟对应时刻数', '每個當地分鐘對應時刻數') + ' ' + a.occurrences.length)
  if (s.anomalies.length) lines.push('')
  if (s.probe) {
    const p = s.probe
    lines.push('## ' + t('Requested minute', '指定分钟', '指定分鐘') + ' +' + p.minute + ' · ' + code(p.status), '')
    for (const v of p.candidates) {
      const match = v.match === null ? t('not checked', '未查', '未查')
        : v.match ? t('match', '命中', '符合') : t('no match', '未命中', '不符合')
      lines.push('- ' + v.occurrence + '/' + p.candidates.length + ' · ' + match +
        (v.utc ? ' · UTC ' + code(v.utc) : '') +
        (v.baziClock ? ' · ' + t('BaZi', '八字', '八字') + ' ' + code(v.baziClock) : ''))
    }
    lines.push('')
  }
  lines.push(t('A match only establishes calendar compatibility. It cannot identify a person or choose an unknown minute.',
    '命中只表明历法条件相符，无法识别个人或选定未知的分钟。', '符合只表示曆法條件相符，無法辨認個人或選定未知的分鐘。'))
  return lines
}

function palaces(s, t) {
  const title = (p) => p.index + ' ' + (s.language === 'en' ? s.readings[p.index].english : p.name)
  const n = s.readings.filter((r) => r.empty).length
  const lines = [
    '# ' + t('Zi Wei palace evidence', '紫微十二宫依据', '紫微十二宮依據'), '',
    n === 0
      ? t('Every palace has at least one main star. None needs to borrow from its opposite.',
        '十二宫各有主星，无需借看对宫主星。', '十二宮各有主星，不必借看對宮主星。')
      : t('Palaces without main stars (' + n + ' of 12) use the opposite palace for this reading. Every star and transformation keeps its original index.',
        '十二宫中有 ' + n + ' 宫没有主星。读这些宫时借看对宫，星曜和四化仍留在原宫。',
        '十二宮中有 ' + n + ' 宮沒有主星。解讀這些宮位時借看對宮，星曜與四化仍留在原宮。'), '',
    t('Natal indices run from 0 to 11. A dash means the original main-star list is empty.',
      '原盘下标从 0 到 11。横线表示该宫原本没有主星。',
      '原盤索引從 0 到 11。橫線表示該宮原本沒有主星。'), '',
    t('| Palace | Main stars here | Reading source |', '| 宫位 | 本宫主星 | 读法来源 |', '| 宮位 | 本宮主星 | 解讀來源 |'), '| --- | --- | --- |',
  ]
  for (const r of s.readings) {
    const p = s.palaces[r.index]
    const stars = p.majorStars.map((star) => star.name).join('、') || '—'
    const from = r.empty ? title(s.palaces[r.sourceIndex]) + ' · ' + r.names.join('、') : t('Here', '本宫', '本宮')
    lines.push('| ' + title(p) + ' | ' + stars + ' | ' + from + ' |')
  }
  lines.push('', '## ' + t('Original transformations', '原盘四化', '原盤四化'), '')
  for (const v of s.transformations) {
    lines.push('- ' + title(s.palaces[v.palaceIndex]) + ' · ' + v.star + '化' + v.type + ' · ' + code(v.ref))
  }
  const r = s.readings.find((r) => r.empty) ?? s.readings[s.lifePalaceIndex]
  lines.push('', title(s.palaces[r.index]) + ' · ' + code(r.rule) + ' → ' + code(r.sourcePointer), '')
  if (n) lines.push(t('An empty main-star list says nothing about the other star groups. Check minor and auxiliary stars in the original palace.',
    '主星列表为空时，仍要在原宫核对辅星和杂曜。', '主星清單為空時，仍要在原宮核對輔星和雜曜。'))
  if (s.timing.placementDateChanged) lines.push('', t('Under this day boundary the placement date differs from the Zi Wei clock date.',
    '按此换日设置，安星日期与紫微排盘时钟所示日期不同。', '按此換日設定，安星日期與紫微排盤時鐘所示日期不同。'))
  const z = s.zoneChecks?.input
  if (z) lines.push('', t('Zone occurrence', '时区核对顺序', '時區核對順序') + ' ' + z.occurrence + '/' + z.count)
  return lines
}

function houses(s, t) {
  const located = s.mode === 'located'
  const title = located ? t('Whole-sign and equal houses', '整宫与等宫', '整宮與等宮')
    : t('Geocentric longitudes', '地心黄经', '地心黃經')
  const lines = ['# ' + title, '']
  if (located) {
    const { changedCount: count, bodies, firstCuspShiftDegrees: shift } = s.changes
    lines.push(t(count + ' of ' + bodies + ' bodies change house. The equal first cusp starts at the Ascendant, ' + degrees(shift) + ' past the beginning of its sign.',
      bodies + ' 颗星体中有 ' + count + ' 颗改变落宫。等宫的第一宫从上升点开始，比上升星座起点晚 ' + degrees(shift) + '。',
      bodies + ' 顆星體中有 ' + count + ' 顆改變落宮。等宮的第一宮從上升點開始，距上升星座起點 ' + degrees(shift) + '。'), '',
      t('| Body | Longitude | Whole sign | Equal |', '| 星体 | 黄经 | 整宫 | 等宫 |', '| 星體 | 黃經 | 整宮 | 等宮 |'), '| --- | --- | --- | --- |')
  } else {
    lines.push(t('No location was supplied. There are no angles, cusps or house assignments.',
      '未提供地点，无法确定四轴、宫头或星体落宫。', '未提供地點，無法確定四軸、宮頭或星體落宮。'), '',
      t('| Body | Longitude |', '| 星体 | 黄经 |', '| 星體 | 黃經 |'), '| --- | --- |')
  }
  const names = { Sun: '太陽', Moon: '月亮', Mercury: '水星', Venus: '金星', Mars: '火星',
    Jupiter: '木星', Saturn: '土星', Uranus: '天王星', Neptune: '海王星', Pluto: '冥王星' }
  for (const [i, p] of s.chart.positions.entries()) {
    const row = s.comparison?.positions[i]
    const label = t(p.body, p.body === 'Sun' ? '太阳' : names[p.body], names[p.body])
    const cells = row ? ' ' + row.wholeSignHouse + ' | ' + row.equalHouse + ' |' : ''
    lines.push('| ' + (row && row.wholeSignHouse !== row.equalHouse ? '**' + label + '**' : label) + ' | ' + degrees(p.longitude) + ' |' + cells)
  }
  if (s.trace) {
    lines.push('', '## ' + s.trace.body, '', code(s.trace.longitudeRef) + ' = ' + code(s.trace.longitude))
    if (located) for (const key of ['wholeSign', 'equal']) {
      const { interval: i, house, intervalHouse, nearestCuspDegrees } = s.trace[key]
      lines.push('', code(key) + ' · ' + house + ' · ' + code('[' + i.startInclusive + ', ' + i.endExclusive + ')') +
        ' · ' + t('nearest cusp', '最近宫头距离', '最近宮頭距離') + ' ' + degrees(nearestCuspDegrees))
      if (house !== intervalHouse) lines.push('', t('Direct interval check', '按宫头区间直接核对', '依宮頭區間直接核對') + ' · ' + intervalHouse)
    }
  }
  if (located) {
    lines.push('', t('Use unrounded values. Each cusp belongs to the house that starts there. An interval can cross 0°.',
      '复核时请使用未舍入的数值。宫头归入从该点开始的宫位，区间可跨过 0°。',
      '核對時請用未經四捨五入的數值。宮頭歸入從該點開始的宮位，區間可跨過 0°。'))
    if (s.changes.precisionNotes.length) lines.push('', t('A placement is near a cusp or the interval check differs. See',
      '存在接近宫头或区间复核不一致的情况。请查', '有星體接近宮頭，或區間核對結果不同。請查看') + ' ' + code('changes.precisionNotes'))
  }
  return lines
}

export function studyMarkdown(s) {
  const t = (en, cn, tw) => s.language === 'en' ? en : s.language === 'zh-TW' ? tw : cn
  const lines = s.coverage ? reverse(s, t) : s.palaces ? palaces(s, t) : houses(s, t)
  const { engine, link, dependencies } = s.attribution.calculation
  const privacy = s.clocksIncluded
    ? t('Exact clock details are included by request.', '本次按要求显示具体时刻。', '本次依要求顯示具體時刻。')
    : t('Exact clock labels are omitted.', '本次省略具体时刻。', '本次省略具體時刻。')
  lines.push('', '> ' + privacy + ' ' + t('Inputs and results may identify a record. The client may keep both. For cultural study only.',
    '输入和结果仍可能让人辨认出记录，客户端可能保留两者。仅供文化研究。',
    '輸入和結果仍可能讓人辨認出記錄，用戶端可能保留兩者。僅供文化研究。'), '',
    code(s.source) + ' · ' + s.version + ' · FatePal ' + s.appVersion + ' · MIT', '',
    '[' + engine + '](' + link + ') · ' + dependencies, '',
    s.attribution.credit + ' · [OpenFate ' + t('corpus', '语料', '語料') + '](' +
    s.attribution.corpus + ') · [CC BY 4.0](' + s.attribution.license + ')', '')
  return lines.join('\n')
}
