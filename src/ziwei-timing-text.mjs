// MIT. Display only. Keep the original palace names, transformation labels and pointers in the data.
import { palaceName, starName } from './notes.mjs'
import simplified from '../vendor/openfate/ziwei-engine/vendor/iztro/lib/i18n/locales/zh-CN/star.js'

const code = (v) => '`' + v + '`'
const table = (cells) => '| ' + cells.join(' | ') + ' |'
const simpleNames = { 命宮: '命宫', 財帛: '财帛', 遷移: '迁移', 僕役: '仆役', 官祿: '官禄' }
const typeNames = { 祿: ['Lu','禄'], 權: ['Quan','权'], 科: ['Ke','科'], 忌: ['Ji','忌'] }
const pair = (v) => v.index === null ? '—' : v.stem + v.branch
function labels(language) {
  const k = ['en','zh-CN','zh-TW'].indexOf(language)
  if (k < 0) throw new RangeError('Choose en, zh-CN or zh-TW.')
  const t = (...values) => values[k]
  const layer = {
    natal: t('Natal','本命','本命'), decadal: t('Decade','大限','大限'),
    age: t('Small limit','小限','小限'), yearly: t('Year','流年','流年'), monthly: t('Month','流月','流月'),
  }
  const palace = (name) => t(palaceName(name), simpleNames[name] ?? name, name)
  const star = (r) => t(starName(r.star), simplified.default[r.starKey], r.star)
  const type = (v) => v ? t(...typeNames[v], v) : '—'
  const lunar = (v) => t('Lunar ', '农历', '農曆') + v.year +
    t(' / ', '年', '年') + (v.isLeap ? t('leap ', '闰', '閏') : '') +
    v.month + t(' / ', '月', '月') + v.day + t('', '日', '日')
  return { t, layer, palace, star, type, lunar }
}

function snapshot(s, { t, layer, palace, star, type, lunar }) {
  const label = (key) => s.layers[key].state === 'childhood' ? t('Childhood','童限','童限') : layer[key]
  const lines = [
    '# ' + t('Zi Wei on ', '紫微时间层 · ', '紫微時間層 · ') + s.date, '',
    lunar(s.lunar) + ' · ' + t('nominal age ', '虚岁 ', '虛歲 ') + s.nominalAge, '',
    t('Each row starts its own Life palace at a natal index. The pair in the second column supplies the stem for that row’s transformations.',
      '每一层都在原盘的某个宫位起命宫。第二列干支中的天干决定这一层的四化。',
      '每一層都在原盤的某個宮位起命宮。第二欄干支中的天干決定這一層的四化。'), '',
    t('| Layer | Pair | Index | Natal palace | Branch at index |',
      '| 层次 | 干支 | 下标 | 对应本命宫位 | 该宫地支 |',
      '| 層次 | 干支 | 索引 | 對應本命宮位 | 該宮地支 |'),
    '| --- | --- | --- | --- | --- |',
  ]
  for (const [key, v] of Object.entries(s.layers)) {
    lines.push(table([label(key), pair(v), v.index ?? '—', v.seat ? palace(v.seat.name) : '—', v.seat?.branch ?? '—']))
  }
  lines.push('')
  for (const key of ['decadal','age']) {
    const v = s.layers[key]
    if (v.state === 'outside-table') {
      lines.push(t('The ' + layer[key].toLowerCase() + ' table ends at nominal age ' + v.limit + '. No transformations are assigned beyond that row.',
        layer[key] + '表只列到虚岁 ' + v.limit + '，超过范围的这一层不列四化。',
        layer[key] + '表只列到虛歲 ' + v.limit + '，超出範圍的這一層不列四化。'), '')
    } else if (v.state === 'childhood') {
      const a = v.proof.firstDecadeAge
      lines.push(t('The first decade begins at nominal age ' + a + '. The childhood row uses a separate palace sequence.',
        '第一步大限从虚岁 ' + a + ' 开始，在此之前按童限顺序取宫。',
        '第一個大限從虛歲 ' + a + ' 開始，在此之前依童限順序取宮。'), '')
    } else if (v.proof.range) {
      lines.push(t('Nominal ages ', '大限虚岁 ', '大限虛歲 ') + v.proof.range.join('–') + ' · ' + code(v.proof.rangeRef), '')
    }
  }

  const a = s.layers.age
  if (a.proof) {
    const { birthBranch, firstIndex, step, nominalAge } = a.proof
    lines.push(t('Small limit for birth branch ' + birthBranch + ', counting from age one',
      '生年地支为' + birthBranch + '，小限从虚岁一岁起算',
      '生年地支為' + birthBranch + '，小限從虛歲一歲起算') + ' · ' +
      code('(' + firstIndex + (step > 0 ? ' + ' : ' − ') + (nominalAge - 1) + ') mod 12 = ' + a.index), '')
  }

  const m = s.layers.monthly, p = m.proof
  lines.push(t('Month index, wrapping every 12 positions', '流月命宫下标，每 12 宫循环', '流月命宮索引，每 12 宮循環') + ' · ' +
    code('(' + p.yearlyIndex + ' − ' + p.birthMonth + ' + ' + p.birthHourIndex + ' + ' + p.targetMonth + ') mod 12 = ' + m.index), '',
    t('In order, use the year index, effective birth month, birth hour index and effective target month. A leap month counts as the following month from day 16.',
      '依次代入流年命宫下标、折算后的生月、出生时辰序号与折算后的目标月。闰月从十六起按下一个月计。',
      '依序代入流年命宮索引、換算後的生月、出生時辰序號與換算後的目標月。閏月從十六日起按下一個月計算。'), '',
    '## ' + t('Four transformations', '四化落点', '四化落點'), '',
    t('Read each cell as star, natal index and palace name in this layer.',
      '每格依次列出星名、原盘下标和这一层的宫名。',
      '每格依序列出星名、原盤索引和這一層的宮名。'), '',
    table([t('Layer','层次','層次'), ...['祿','權','科','忌'].map(type)]), '| --- | --- | --- | --- | --- |')
  for (const [key, v] of Object.entries(s.layers)) {
    if (!v.transformations) continue
    lines.push(table([label(key), ...v.transformations.map((r) => star(r) + ' [' + r.palaceIndex + '] ' + palace(r.layerPalace))]))
  }
  const same = s.overlaps.find((o) => o.samePair && !o.sameSeat) ?? s.overlaps.find((o) => o.sameStem && !o.sameSeat)
  const first = s.layers[same?.left ?? 'monthly']
  const mark = first.transformations.find((r) => r.natalType && r.natalType !== r.type) ??
    first.transformations.find((r) => r.natalType) ?? first.transformations[0]
  lines.push('', '## ' + t('Check one star', '复核一颗星', '核對一顆星'), '')
  if (same) {
    const second = s.layers[same.right]
    const location = (key) => {
      const v = s.layers[key]
      return label(key) + ' ' + pair(v) + ' [' + v.index + '] → ' + palace(v.palaceNames[mark.palaceIndex])
    }
    lines.push(t('The two layers share a stem. They assign ' + type(mark.type) + ' to ' + star(mark) +
      ' at natal index ' + mark.palaceIndex + '. Their Life palaces start at different indices, so that star receives two different palace labels.',
      '两层天干相同，原盘下标 ' + mark.palaceIndex + ' 的' + star(mark) + '在两层都化' + type(mark.type) +
      '。两层命宫起点不同，因此这颗星对应的宫名也不同。',
      '兩層天干相同，原盤索引 ' + mark.palaceIndex + ' 的' + star(mark) + '在兩層都化' + type(mark.type) +
      '。兩層命宮起點不同，因此這顆星對應的宮名也不同。'), '',
      '- ' + location(same.left), '- ' + location(same.right), '')
  } else {
    lines.push(label('monthly') + ' ' + pair(m) + ' · ' + star(mark) + ' [' + mark.palaceIndex + '] · ' + type(mark.type), '')
  }
  lines.push('- ' + t('Natal star','本命星曜','本命星曜') + ' · ' + code(mark.starRef) + ' = ' + code(mark.star),
    '- ' + t('Original value','原盘四化','原盤四化') + ' · ' + code(mark.natalTypeRef) + ' = ' + code(mark.natalType),
    '- ' + t('Stem table','天干四化表','天干四化表') + ' · ' + code(mark.ruleRef) + ' = ' + code(mark.starKey), '')
  return lines
}

function windowTable(s, { t, layer, lunar }) {
  const kinds = {
    'new-year': t('Lunar New Year','农历新年','農曆新年'),
    'leap-start': t('Leap month begins','闰月初一','閏月初一'),
    'leap-second-half': t('Leap month, day 16','闰月十六','閏月十六'),
    'month-start': t('Month begins','初一','初一'),
    other: t('Other change','其他变化','其他變化'),
  }
  const group = (keys) => keys.map((k) => layer[k]).join(' · ') || t('none','无','無')
  const lines = [
    '# ' + t('Calendar changes', '逐日核对', '逐日核對') + ' · ' + s.first.date + ' → ' + s.last.date, '',
    t('The check covers ' + s.days + ' calendar dates. The first row is the starting point. Later rows include lunar month starts even when all four layers stay the same.',
      '共核对 ' + s.days + ' 个日期。首行是起点，此后每逢农历初一都列出，即使四层都没有改变。',
      '共核對 ' + s.days + ' 個日期。首列為起點，之後每逢農曆初一都列出，即使四層都沒有改變。'), '',
    t('| Date | Calendar | Boundary | Life index changed | Four transformations changed | Month pair and index |',
      '| 日期 | 农历 | 分界 | 命宫下标变化 | 四化星曜变化 | 流月干支与下标 |',
      '| 日期 | 農曆 | 分界 | 命宮索引改變 | 四化星曜改變 | 流月干支與索引 |'), '| --- | --- | --- | --- | --- | --- |',
  ]
  for (const row of [s.first, ...s.events]) {
    const m = row.layers.monthly
    lines.push(table([row.date, lunar(row.lunar), row.kind ? kinds[row.kind] : t('Start','起点','起點'),
      row.kind ? group(row.seats) : '—', row.kind ? group(row.transformations) : '—', pair(m) + ' [' + m.index + ']']))
  }
  for (const row of s.events) {
    for (const key of row.status) {
      const reason = row.layers[key].state === 'outside-table'
        ? t('beyond the last table row','超出表格范围','超出表格範圍')
        : t('childhood ends and the first decade begins', '童限结束，进入第一步大限', '童限結束，進入第一個大限')
      lines.push('', row.date + ' · ' + layer[key] + ' · ' + reason)
    }
  }
  lines.push('', t('Layers that differ at the two endpoints', '仅比较首尾日期时有差异的层次', '只比較起訖日期時有差異的層次') +
    ' · ' + group(s.endpointChanges.changed), '',
    t('The endpoint comparison includes a change of status even when the index stays the same. Each date was calculated separately.',
      '即使宫位未动，首尾比较也会计入童限结束、超出表格范围等状态变化。每个日期都单独计算。',
      '即使宮位未動，起訖比較也會計入童限結束、超出表格範圍等狀態變化。每個日期都分別計算。'), '')
  return lines
}

export function ziweiTimingMarkdown(view, language = 'en') {
  const names = labels(language)
  const { t } = names
  if (!['fatepal-ziwei-timing/1','fatepal-ziwei-timing-window/1'].includes(view?.profile))
    throw new TypeError('Use a Zi Wei timing result.')
  const lines = view.layers ? snapshot(view, names) : windowTable(view, names)
  lines.push('> ' + t('This checks a calendar convention. It cannot predict events. Chart dates and positions may identify a record.',
    '这里核对的是历法和排盘规则，无法据此预测事件。日期与盘面仍可能让人辨认出记录。',
    '這裡核對的是曆法與排盤規則，無法據此預測事件。日期與命盤仍可能讓人辨認出紀錄。'), '',
    view.sources.profile + ' · ' + view.sources.calendar, '',
    view.sources.code + ' · [CC BY 4.0](' + view.sources.examples + ')', '')
  return lines.join('\n')
}
