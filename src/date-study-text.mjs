import { precisionText } from './local-bazi-seconds.mjs'
// MIT. Translate the comparison, retain the original values and field references.
import { interactionText } from './branch-interactions.mjs'
import { palaceName, starName } from './notes.mjs'
import simplified from '../vendor/openfate/ziwei-engine/vendor/iztro/lib/i18n/locales/zh-CN/star.js'

const cn = { 命宮: '命宫', 財帛: '财帛', 遷移: '迁移', 僕役: '仆役', 官祿: '官禄' }
const bodies = {
  Sun: ['太阳', '太陽'],
  Moon: ['月亮', '月亮'],
  Mercury: ['水星', '水星'],
  Venus: ['金星', '金星'],
  Mars: ['火星', '火星'],
  Jupiter: ['木星', '木星'],
  Saturn: ['土星', '土星'],
  Uranus: ['天王星', '天王星'],
  Neptune: ['海王星', '海王星'],
  Pluto: ['冥王星', '冥王星'],
  Ascendant: ['上升点', '上升點'],
  Midheaven: ['天顶', '天頂'],
}
const aspects = {
  conjunction: ['合相', '合相'],
  sextile: ['六合', '六分相'],
  square: ['刑相', '四分相'],
  trine: ['拱相', '三分相'],
  opposition: ['对分相', '對分相'],
}
const phases = {
  applying: ['入相', '入相'],
  separating: ['出相', '出相'],
  stationary: ['留', '留'],
  exact: ['精确成相', '精確成相'],
}
export function languageLabels(language = 'en') {
  const i = ['en', 'zh-CN', 'zh-TW'].indexOf(language === 'zh' ? 'zh-CN' : language)
  if (i < 0) throw RangeError('Choose en, zh-CN or zh-TW.')
  const t = (...v) => v[i]
  const palace = (x) => t(palaceName(x), cn[x] ?? x, x)
  const star = (x) => t(starName(x.star), simplified.default[x.starKey] ?? x.star, x.star)
  const body = (x) => t(x, ...bodies[x])
  const aspect = (x) => t(x, ...aspects[x])
  const stage = (x) => (x ? t(x, ...phases[x]) : t('outside orb', '超出容许度', '超出容許度'))
  const step = (k) =>
    ({
      BEFORE_BIRTH: t('before birth', '出生前', '出生前'),
      BEFORE_ONSET: t('before onset', '尚未起运', '尚未起運'),
      BEYOND_NINE: t('past the nine rows', '超出九步大运', '超過九步大運'),
      ACTIVE: t('active', '已入运', '已入運'),
    })[k]
  return { t, palace, star, body, aspect, stage, step }
}
const deg = (x) => String(Number(x.toFixed(8))) + '°'
function luck(x, { t, step }) {
  const title =
    '### ' +
    t(
      'BaZi · when does the row take effect?',
      '八字 · 年表中的大运何时开始？',
      '八字 · 年表中的大運何時開始？',
    )
  if (!x.first)
    return [
      title,
      '',
      x.reason +
        ' · ' +
        t(
          'Onset withheld. Do not fill it from the year table.',
          '起运时点无法核实，请勿用年表补齐。',
          '無法核實起運時點，請勿拿年表補值。',
        ),
    ]
  const lines = [
    title,
    '',
    [
      t('First cycle', '首运', '首運') + ' ' + x.first.ganZhi,
      x.onset,
      t('Year-table row', '年表序号', '年表序號') + ' ' + (x.yearCycleIndex ?? '—'),
    ]
      .filter(Boolean)
      .join(' · '),
    '',
  ]
  for (const s of x.segments) {
    const when = s.from
      ? '[' + s.from + ', ' + s.until + ')'
      : '[' + s.firstSecond + ', ' + s.endExclusive + ') s'
    lines.push(
      '- ' +
        [
          when,
          step(s.phase),
          s.ganZhi,
          t('annual ', '流年 ', '流年 ') + s.annual,
          s.source === 'DERIVED_ANNIVERSARY'
            ? t('derived anniversary', '按首运推算', '依首運推算')
            : null,
        ]
          .filter(Boolean)
          .join(' · '),
    )
  }
  if (x.table) {
    lines.push(
      '',
      x.table.isForward ? t('Forward order', '顺排', '順排') : t('Reverse order', '逆排', '逆排'),
      '',
    )
    for (const r of x.table.rows)
      lines.push(
        '- ' +
          [
            r.index,
            r.ganZhi,
            r.startYear ? r.startYear + '–' + r.endYear : null,
            t('age labels ', '年龄标签 ', '年齡標示 ') + r.startAge + '–' + r.endAge,
            r.stemTenGod,
            r.branchTenGod,
          ]
            .filter(Boolean)
            .join(' · '),
      )
    if (x.engineDaYun) {
      const d = x.engineDaYun.timing
      lines.push(
        '',
        [
          d.jieName,
          d.jieUtc,
          d.intervalSeconds + ' s',
          t('unused ', '余 ', '餘 ') + d.sourceRemainderSeconds + ' s',
        ].join(' · '),
      )
    }
  }
  if (x.segments.some((s) => s.yearLabelMatches === false))
    lines.push(
      '',
      t(
        'The inclusive year row gives a different answer here. Use the boundary inside the year.',
        '整年标签在此处与分段结果不同。请核对年内的交运时点。',
        '此處的年度標示與分段結果不同，請核對年內的交運時點。',
      ),
    )
  if (x.birthMinuteContainsTerm)
    lines.push(
      '',
      t(
        'A solar term falls within the birth minute. Second zero is a convention. The side is uncertain.',
        '出生分钟内有交节，按第零秒排盘。若实际秒数不明，节前节后仍需核实。',
        '出生當分鐘恰逢交節，按第零秒排盤。若實際秒數不明，仍須查證落在交節前或後。',
      ),
    )
  return lines
}
function layers(x, { t, palace, star }) {
  const title =
    '### ' +
    t(
      'Zi Wei · where does each layer start?',
      '紫微 · 每层命宫落在哪里？',
      '紫微 · 各層命宮落在哪裡？',
    )
  if (!x.layers)
    return [
      title,
      '',
      t('Date before the natal placement date.', '日期早于安星日期。', '日期早於安星日期。'),
    ]
  const names = [
    t('Natal', '本命', '本命'),
    t('Decade', '大限', '大限'),
    t('Small limit', '小限', '小限'),
    t('Year', '流年', '流年'),
    t('Month', '流月', '流月'),
  ]
  const lines = [
    title,
    '',
    [
      x.date,
      t('Nominal age ', '虚岁 ', '虛歲 ') + x.nominalAge,
      t('Lu, Quan, Ke, Ji in order', '四化依次为禄、权、科、忌', '四化依序為祿、權、科、忌'),
    ]
      .filter(Boolean)
      .join(' · '),
    '',
  ]
  ;['natal', 'decadal', 'age', 'yearly', 'monthly']
    .map((k) => x.layers[k])
    .forEach((r, i) => {
      const name = r.state === 'childhood' ? t('Childhood', '童限', '童限') : names[i]
      lines.push(
        '- ' +
          name +
          ' · ' +
          (r.index === null
            ? t('outside table', '超出表格范围', '超過表格範圍')
            : r.stem +
              r.branch +
              ' · #' +
              r.index +
              ' ' +
              palace(r.seat.name) +
              ' · ' +
              r.changes.map(star).join(' / ')),
      )
    })
  const m = x.layers.monthly,
    y = x.layers.yearly
  lines.push(
    '',
    m.index === y.index
      ? t(
          'Year and month start in the same natal palace. Check each stem before comparing the four stars.',
          '流年与流月命宫重叠。对照四化时还要分别查两层的天干。',
          '流年與流月命宮重疊。比對四化時，還要分別查兩層的天干。',
        )
      : t(
          'Year and month start at different natal indices. Follow the monthly row to locate its transformations.',
          '流年与流月命宫分居两处。追踪流月四化时，请沿流月一行回查。',
          '流年與流月命宮分居兩處。追查流月四化時，請沿流月那一列回查。',
        ),
  )
  return lines
}
function aspectsText(x, { t, body, aspect, stage }) {
  const lines = [
    '### ' +
      t(
        'Transit · does the contact qualify?',
        '行运 · 相位在容许度内吗？',
        '行運 · 相位在容許度內嗎？',
      ),
    '',
    [
      x.targetUtc,
      t('In orb ', '容许度内 ', '容許度內 ') + x.counts.inOrb + ' / ' + x.counts.pairs,
      '≤ ' + x.selection.orb + '°',
    ]
      .filter(Boolean)
      .join(' · '),
    '',
  ]
  for (const r of x.rows)
    lines.push(
      '- ' +
        body(r.transit) +
        ' → ' +
        body(r.natal) +
        ' · ' +
        aspect(r.type) +
        ' ' +
        r.angleDeg +
        '° · ' +
        t('deviation ', '偏差 ', '偏差 ') +
        deg(r.deviationDeg) +
        ' · ' +
        stage(r.phase),
    )
  if (x.next !== null)
    lines.push(
      '',
      t('Continue with start = ', '下一页请用 start = ', '下一頁請用 start = ') + x.next,
    )
  lines.push(
    '',
    t(
      'Use the unrounded deviation for the test. Direction uses the transit speed at this instant against a fixed natal point.',
      '用未舍入的偏差检验。入相和出相按行运星此刻的速度与固定本命点判断。',
      '用尚未四捨五入的偏差檢驗。入相與出相依行運星此刻的速度和固定本命點判斷。',
    ),
  )
  return lines
}
function side(x, labels) {
  const { t } = labels,
    lines = []
  if (x.clocks) {
    lines.push(
      t(
        'BaZi follows a nominal civil interval. Zi Wei uses the supplied date. The transit uses the first instant of the interval.',
        '八字查名义民用时间段，紫微直接用所填日期，西占取该时段的起点。',
        '八字查名義民用時間區間，紫微使用填入的日期，西占取該區間的起點。',
      ),
      '',
    )
    if (!x.clocks.sameOffset)
      lines.push(
        t(
          'The UTC offsets differ. Do not interpret the nominal onset as an instant in the target zone.',
          '出生与查询的 UTC 偏移不同。不可把名义起运时点当作目标时区的实际瞬时。',
          '出生與查詢的 UTC 時差不同。請勿把名義起運時點當成查詢時區的實際時刻。',
        ),
        '',
      )
    if (
      x.western.targetRelation === 'before' ||
      x.bazi.segments.some((s) => s.phase === 'BEFORE_BIRTH')
    )
      lines.push(
        t(
          'The query precedes birth on at least one clock. Use this only as a calendar comparison.',
          '至少一种计时口径显示查询时间早于出生，仅用于历法比较。',
          '至少一種計時方式顯示查詢時間早於出生，僅供曆法比較。',
        ),
        '',
      )
  }
  if (x.precision) lines.push(...precisionText(x.precision, t))
  if (x.branchStudy) lines.push(...interactionText(x.branchStudy, t))
  if (x.bazi) lines.push(...luck(x.bazi, labels), '')
  if (x.ziwei) lines.push(...layers(x.ziwei, labels), '')
  if (x.western) lines.push(...aspectsText(x.western, labels), '')
  return lines
}
// Reading notes are derived only from fields in this pair. Use the common month
// carrier as an example of the difference between raw and relabelled palaces.
export function traceNotes(view, language = 'en') {
  const { t, star, palace, body } = languageLabels(language)
  const { left: a, right: b, equal } = view
  if (!a || !b) return []
  const notes = [null, null, null]
  const cut = (s) => s.bazi.segments[0]
  if (!a.bazi.first || !b.bazi.first) {
    notes[0] = t(
      'An onset is missing. Compare the reasons first. A missing boundary cannot establish that the cycle has yet to start.',
      '至少一盘缺少可核实的起运时点。先查原因，不能把缺值当成尚未起运。',
      '至少一盤缺少可核實的起運時點。請先查原因，不能把缺值解讀為尚未起運。',
    )
  } else if (
    equal.firstCycle &&
    equal.singlePhase === false &&
    [cut(a).phase, cut(b).phase].sort().join('/') === 'ACTIVE/BEFORE_ONSET'
  ) {
    const on = cut(a).phase === 'ACTIVE' ? 'A' : 'B'
    notes[0] = t(
      `The same first pair, ${a.bazi.first.ganZhi}, tells you the order. Only ${on} has reached its first boundary. Moving the target past both onsets would remove this particular difference.`,
      `首运同为${a.bazi.first.ganZhi}，只能据此确认序列的起点。此刻只有 ${on} 已经起运。把查询时间移到两盘都起运之后，再查这项差异。`,
      `首運同為${a.bazi.first.ganZhi}，只能據此確認排列的起點。目前只有 ${on} 已經起運。把查詢時間移到兩盤都起運後，再比對這項差異。`,
    )
  } else if (equal.pillars && a.bazi.onset && b.bazi.onset && a.bazi.onset !== b.bazi.onset) {
    notes[0] = t(
      'The four pillars agree, yet onset differs. The elapsed time to the chosen solar term uses a birth instant finer than the hour branch.',
      '四柱相同，起运时点却不同。距所选节令的时间要用出生瞬时计算，时支无法保留这样的精度。',
      '四柱相同，起運時點卻不同。計算與節令的時間差要用出生時刻，單靠時支無法保留這樣的精度。',
    )
  }
  if (equal.monthlyCarriers === true) {
    const m = a.ziwei.layers.monthly,
      n = b.ziwei.layers.monthly
    const pair = m.changes
      .map((x, i) => [x, n.changes[i]])
      .find(([x, y]) => x.natalPalace !== y.natalPalace && x.layerPalace === y.layerPalace)
    if (pair) {
      const [x, y] = pair,
        name = star(x),
        home = palace(x.natalPalace),
        other = palace(y.natalPalace),
        layer = palace(x.layerPalace)
      notes[1] = t(
        `Trace ${name}. Its natal palace changes from ${home} in A to ${other} in B. Read through the month layer, both positions are called ${layer}. Keep the natal and monthly labels together.`,
        `以${name}为例，原盘位置从 A 的${home}换到 B 的${other}。改用流月宫名，两边却都叫${layer}。回查时需同时保留原盘位置和流月宫名。`,
        `以${name}為例，本命位置從 A 的${home}換到 B 的${other}。改看流月宮名，兩邊卻都叫${layer}。回查時請同時保留本命位置和流月宮名。`,
      )
    } else if (!equal.monthlyIndex) {
      notes[1] = t(
        'The same four monthly stars do not fix the monthly Life index. Read the hour index separately in each formula.',
        '四化星相同仍可能换宫。把两条算式中的出生时辰索引分开核对。',
        '四化星相同仍可能換宮。請分別核對兩條算式中的出生時辰索引。',
      )
    }
  }
  const x = a.western.rows[0],
    y = b.western.rows[0]
  if (equal.aspect && [x.phase, y.phase].sort().join('/') === 'applying/separating') {
    const close = x.phase === 'applying' ? 'A' : 'B',
      open = close === 'A' ? 'B' : 'A'
    const moving = body(x.transit),
      fixed = body(x.natal)
    notes[2] = t(
      `The transiting ${moving} occupies the same longitude in A and B. Moving the natal ${fixed} changes which side of exactness the transit is on. The deviation is closing for ${close} and widening for ${open}.`,
      `两盘行运${moving}的黄经相同。本命${fixed}的位置不同，让两盘分居精确相位两侧。${close} 的偏差在缩小，${open} 的偏差在增大。`,
      `兩盤行運${moving}的黃經相同。本命${fixed}的位置不同，讓兩盤分居精確相位兩側。${close} 的偏差正在縮小，${open} 的偏差正在增大。`,
    )
  } else if (!equal.aspect) {
    notes[2] = t(
      'The nearest aspect is different. Select one angle explicitly to compare deviations from the same reference.',
      '最接近的相位不同。可指定同一个相位，再比较两边的偏差。',
      '最接近的相位不同。可指定同一個相位，再比對兩邊的偏差。',
    )
  }
  return notes
}

export function studyText(view, language = 'en') {
  const labels = languageLabels(language),
    { t } = labels
  const lines = ['# FatePal · ' + t('Date study', '日期对照', '日期對照'), '']
  if (view.left) {
    const names = [
      t('Four pillars', '四柱', '四柱'),
      t('First cycle', '首运干支', '首運干支'),
      t('Single interval stage', '单段起运状态', '單段起運狀態'),
      t('Month index', '流月命宫索引', '流月命宮索引'),
      t('Four monthly stars', '流月四化星', '流月四化星'),
      t('Aspect type', '相位类型', '相位類型'),
      t('Orb test', '容许度判断', '容許度判斷'),
      t('In-orb phase', '容许度内的方向', '容許度內的方向'),
    ]
    ;[
      'pillars',
      'firstCycle',
      'singlePhase',
      'monthlyIndex',
      'monthlyCarriers',
      'aspect',
      'inOrb',
      'inOrbPhase',
    ]
      .map((k) => view.equal[k])
      .forEach((v, i) =>
        lines.push(
          '- ' +
            names[i] +
            ' · ' +
            (v === null
              ? t('no comparison', '不比较', '不比較')
              : v
                ? t('same', '相同', '相同')
                : t('different', '不同', '不同')),
        ),
      )
    for (const text of traceNotes(view, language)) if (text) lines.push('', text)
    lines.push('', '## A', '', ...side(view.left, labels), '## B', '', ...side(view.right, labels))
  } else lines.push(...side(view, labels))
  lines.push(
    t(
      'Cultural study only. Different time bases cannot be combined into a forecast. Chart fields may identify someone.',
      '仅供文化研究。各系统计时口径不同，不能合并预测。盘面字段仍可能识别个人。',
      '僅供文化研究。各系統的計時方式不同，無法合併預測。命盤欄位仍可能辨識個人。',
    ),
    '',
    'FatePal contributors · OpenFate Engineering · OpenFate · MIT code · CC BY 4.0 data',
  )
  return lines.join('\n') + '\n'
}
