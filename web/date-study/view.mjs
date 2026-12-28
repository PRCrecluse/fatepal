// MIT. Each observation comes from the active result, including unavailable states.
import { esc as e, offLabel, prefixes, languages, routes } from './data.mjs'
import { icon } from './form.mjs'
import { studyText, traceNotes } from '../../src/date-study-text.mjs'

const degree = (x) => x.toFixed(8) + '°'
const join = (xs) => xs.filter((x) => x !== null && x !== undefined && x !== '').join(' · ')
const line = (major, minor = '') =>
  `<strong>${e(major)}</strong>${minor ? '<small>' + e(minor) + '</small>' : ''}`
const note = (x) => `<p class="context">${e(x)}</p>`
const tip = (x) => `<p class="take">${e(x)}</p>`
const title = (letter, x) => `<h4><b>${letter}</b> ${e(x)}</h4>`
const list = (rows) =>
  '<dl>' + rows.map(([k, v]) => `<div><dt>${e(k)}</dt><dd>${e(v)}</dd></div>`).join('') + '</dl>'
const badge = (v, letter) =>
  `<div><b>${letter}</b> ${v.time} <small>UTC${offLabel(v.offset)}</small></div>`
const pair = (x) => x.stem + x.branch

function summary(w, id, v) {
  const { t } = w
  const { bazi: b, ziwei: z, western: x } = v
  const m = z.layers?.monthly
  const row = x.rows[0]
  if (id === 0) {
    if (!b.first)
      return line(
        t('Withheld', '暂不判断', '暫不判定'),
        t('See reason below', '下方有原因', '原因見下方'),
      )
    const r = b.segments[0]
    return line(
      b.segments.length > 1
        ? t('Split interval', '时段内有变化', '區間內有變化')
        : join([w.step(r.phase), r.ganZhi]),
      t('First ', '首运 ', '首運 ') +
        b.first.ganZhi +
        ' · ' +
        b.onset.slice(0, 10).replaceAll('-', '‑'),
    )
  }
  if (id === 1)
    return m
      ? line(w.palace(m.seat.name), join([pair(m), '#' + m.index]))
      : line('—', t('Before placement', '安星日期之前', '安星日之前'))
  return line(w.stage(row.phase), join([w.aspect(row.type), degree(row.deviationDeg)]))
}
const indexKeys = ['cycles', 'palaces', 'transits']
const marks = ['calendar', 'moon', 'orbit']
export function overview(w, q, sample) {
  const { t } = w,
    { left, right, target, data } = q
  const studies = right ? [data.left, data.right] : [data]
  const zone = studies[0].western.targetZone
  const labels = right ? [left, right] : [left]
  const h = join([target.date, target.time])
  return `<div class="caption"><span>${sample === null ? w.own : w.sample + ' · ' + w.samples[sample]}</span>
 <span>${t('Born', '出生', '出生')} ${left.date}</span></div>
 <section class="board ${right ? '' : 'single'}" aria-labelledby="when"><div class="target">
 <div><small>${w.target} · UTC${offLabel(target.offset)}${zone?.status === 'fold' ? ' · ' + t('occurrence ', '第 ', '第 ') + zone.occurrence + ' / ' + zone.count : ''}</small>
 <h2 id="when">${e(h)}</h2></div><span class="utc">${e(studies[0].western.targetUtc.slice(0, 19).replace('T', ' '))} UTC</span>
 </div>
 <div class="compare heads"><span>${t('Chart clock', '出生时刻', '出生時刻')}</span>${labels.map((v, i) => badge(v, 'AB'[i])).join('')}</div>
 ${w.tools
   .map(
     (k, i) => `<div class="compare row">
 <a href="#${indexKeys[i]}">${icon(marks[i])}<span>${k}</span></a>
 ${studies.map((v, j) => `<div><b class="mobile">${'AB'[j]}</b>${summary(w, i, v)}</div>`).join('')}
 </div>`,
   )
   .join('')}
 <p class="key">${t('Transit', '行运', '行運')} ${w.body(target.transit)} → ${t('natal', '本命', '本命')} ${w.body(target.natal)} · ${t('orb', '容许度', '容許度')} ${target.orb}°</p></section>
 ${warning(w, q, studies)}
 ${insight(w, q, studies, sample)}`
}
function warning(w, q, studies) {
  const { t } = w
  const notices = []
  if (studies.some((s) => s.clocks.sameOffset === false))
    notices.push(
      t(
        'UTC offsets differ. The onset stays on the birth calendar. Only the Li Chun boundary uses the target offset.',
        '出生和查询的 UTC 偏移不同。起运保留出生地的名义钟面，八字流年交界按查询偏移换算。',
        '出生與查詢的 UTC 時差不同。起運沿用出生地的名義鐘面，八字流年交界依查詢時差換算。',
      ),
    )
  if (
    studies.some(
      (s) =>
        s.western.targetRelation === 'before' ||
        s.bazi.segments.some((x) => x.phase === 'BEFORE_BIRTH'),
    )
  )
    notices.push(
      t(
        'At least one clock places the query before birth. Only compare calendar fields.',
        '至少一种计时口径下查询早于出生。仅作历法比较。',
        '至少一種計時方式下查詢早於出生。僅供曆法比較。',
      ),
    )
  if (studies.some((s) => s.bazi.birthMinuteContainsTerm))
    notices.push(
      t(
        'A solar term falls inside a birth minute. Second zero is assumed. The actual side may be unknown.',
        '出生分钟内有交节。按零秒计算，真实发生在节前还是节后尚待核实。',
        '出生當分鐘恰逢交節。計算採零秒，實際落在交節前後尚待查證。',
      ),
    )
  return notices.map((x) => '<p class="warn">' + e(x) + '</p>').join('')
}
function insight(w, q, studies, sample) {
  const { t } = w
  const a = studies[0],
    b = studies[1]
  const rows = studies.map((s) => s.western.rows[0])
  const hints = [
    t(
      'Check the year row against the exact onset. Both first cycles are 癸未, but only B has begun on this date.',
      '两张年表首运都是癸未。核对起运时点后，查询当日只有 B 已入运。',
      '兩張年表的首運都是癸未。核對起運時點後，查詢當天只有 B 已入運。',
    ),
    t(
      'Li Chun splits the minute after seven seconds in this calendar. The transit still uses the first second.',
      '按本历表，立春落在这一分钟的第 07 秒。八字分成两段，行运仍取该分钟起点。',
      '依此曆表，立春落在這一分鐘的第 07 秒。八字分為兩段，行運仍取該分鐘的起點。',
    ),
    t(
      'Move forward one day. This rule counts the second half of the leap month as the next month.',
      '往后一天是闰六月十六。此排盘规则将闰月后半月按下一个月计算。',
      '往後一天是閏六月十六。這套排盤規則將閏月下半月按下一個月計算。',
    ),
    t(
      'Move forward one second. Both deviations round to 6.0000°, but the second exceeds the limit.',
      '前进一秒。两个偏差保留四位小数都显示 6.0000°，后一秒却已越界。',
      '往後一秒。兩個偏差取到小數第四位都顯示 6.0000°，下一秒卻已超出範圍。',
    ),
    t(
      'Switch occurrence. Both instants read 01:30 at the same place. The Moon crosses the chosen orb between them.',
      '切换重复时刻。两个瞬时在当地都写作 01:30，月亮与本命土星的刑相从容许度外进入范围内。',
      '切換重複時刻。當地兩次都顯示 01:30，月亮與本命土星的四分相從容許度外進入範圍內。',
    ),
    t(
      'Both offsets exist. The BaZi chart clock and instant disagree on the month pillar. Neither onset is shown.',
      '两个 UTC 偏移都有效。排盘钟与实际瞬时给出的月柱不同，两侧都不显示起运日期。',
      '兩個 UTC 時差都有效。排盤時鐘與實際時刻算出的月柱不同，兩盤都不顯示起運日。',
    ),
  ]
  if (sample !== null) return tip(hints[sample])
  if (studies.some((s) => s.bazi.segments.length > 1))
    return tip(
      t(
        'This interval crosses a boundary. Compare each segment below.',
        '时段跨越边界，请逐段查看下方结果。',
        '區間跨越分界，請逐段查看下方結果。',
      ),
    )
  if (b && q.data.equal.monthlyCarriers && q.data.equal.monthlyIndex === false)
    return tip(
      t(
        'The four monthly stars agree. Their Life palaces start at different indices. Follow the star paths below.',
        '流月四化星相同，流月命宫却在不同位置。下方可逐颗回查。',
        '流月四化星相同，流月命宮卻在不同位置。可在下方逐顆回查。',
      ),
    )
  if (b && q.data.equal.inOrb === false)
    return tip(
      t(
        'Only one contact falls inside the orb. Check the raw deviations before rounding.',
        '只有一个相位落在容许度内。请核对舍入前的偏差。',
        '只有一個相位落在容許度內，請比對四捨五入前的偏差。',
      ),
    )
  if (rows.some((x) => x.inOrb && Math.abs(x.marginDeg) < 0.001))
    return tip(
      t(
        'The contact sits near the selected limit. A rounded label can hide which side it is on.',
        '结果接近容许度边界，舍入后的读数可能掩盖差异。',
        '結果接近容許度邊界，四捨五入後的讀數可能掩蓋差異。',
      ),
    )
  return tip(
    t(
      'The three rows use an interval, a calendar date and one instant. Follow each to its source below.',
      '三行分别使用时间段、日历日期和单一瞬时。下方可逐项回查。',
      '三列分別使用時間區間、日曆日期和單一時刻。下方可逐項回查。',
    ),
  )
}
function cycles(w, v, l) {
  const { t } = w,
    x = v.bazi
  if (!x.first)
    return (
      title(l, t('Onset withheld', '暂不显示起运', '暫不顯示起運')) +
      note(
        x.reason === 'PILLAR_TERM_BOUNDARY_MISMATCH'
          ? t(
              'The instant and chart clock disagree at a solar-term boundary. Check both readings before using a cycle.',
              '排盘钟与实际瞬时的节令判断不一致，请先核对两种时间。',
              '排盤時鐘與實際時刻判斷的節令不一致，請先核對兩種時間。',
            )
          : t(
              'No verified onset is available under these settings.',
              '当前条件下没有可核实的起运结果。',
              '目前條件下沒有可核實的起運結果。',
            ),
      ) +
      '<code>' +
      e(x.reason) +
      '</code>'
    )
  const issue = x.segments.some((r) => r.yearLabelMatches === false)
  return (
    title(l, x.first.ganZhi) +
    list([
      [t('Four pillars', '四柱', '四柱'), x.pillars],
      [t('First onset', '首次起运', '首次起運'), x.onset],
      [t('Year-table row', '年表序号', '年表序號'), x.yearCycleIndex ?? '—'],
      [t('Li Chun', '立春', '立春'), x.liChun],
    ]) +
    x.segments
      .map(
        (
          r,
        ) => `<div class="cut"><span>${e(r.from.slice(11))} → ${e(r.until.slice(11))}${r.from.slice(0, 10) === r.until.slice(0, 10) ? '' : ' (+1)'}</span><strong>${e(join([w.step(r.phase), r.ganZhi, t('annual ', '流年 ', '流年 ') + r.annual]))}</strong>
 ${r.source === 'DERIVED_ANNIVERSARY' ? '<small>' + t('Derived from the first onset', '按首运周年推算', '依首運週年推算') + '</small>' : ''}</div>`,
      )
      .join('') +
    (issue
      ? note(
          t(
            'The year row and the interval disagree. Use the within-year cut.',
            '此处年表与分段不同，请查年内交界。',
            '此處年表與分段不同，請核對年內分界。',
          ),
        )
      : '')
  )
}
function palaces(w, v, l) {
  const { t } = w,
    x = v.ziwei
  if (!x.layers)
    return (
      title(l, '—') +
      note(t('This date precedes placement.', '日期早于安星日。', '日期早於安星日。'))
    )
  const m = x.layers.monthly,
    p = m.proof,
    y = x.layers.yearly
  const s = x.lunar
  const lunar =
    (s.isLeap ? t('leap ', '闰', '閏') : '') +
    s.month +
    t(' / ', '月', '月') +
    s.day +
    t('', '日', '日')
  const expression = `(${p.yearlyIndex} − ${p.birthMonth} + ${p.birthHourIndex} + ${p.targetMonth}) mod 12 = ${m.index}`
  const name = t('Natal → month', '本命 → 流月', '本命 → 流月')
  return (
    title(l, pair(m) + ' · ' + w.palace(m.seat.name) + ' #' + m.index) +
    list([
      [t('Lunar date', '农历', '農曆'), lunar],
      [t('Nominal age', '虚岁', '虛歲'), x.nominalAge],
      [t('Year seat', '流年命宫', '流年命宮'), w.palace(y.seat.name) + ' #' + y.index],
      [t('Month used', '计入月份', '計入月份'), p.targetMonth],
    ]) +
    `<div class="calc">${expression}</div><p class="hint">${name}</p>` +
    list(
      m.changes.map((r, i) => [
        w.star(r) + ' ' + t(['Lu', 'Quan', 'Ke', 'Ji'][i], ['禄', '权', '科', '忌'][i], r.type),
        w.palace(r.natalPalace) + ' → ' + w.palace(r.layerPalace),
      ]),
    ) +
    `<details><summary>${t('Four star references', '查看四化出处', '查看四化出處')}</summary>${m.changes.map((c) => `<p>${e(w.star(c))}<code>${e(c.starRef)}</code><code>${e(c.ruleRef)}</code></p>`).join('')}</details>`
  )
}
function transits(w, v, l) {
  const { t } = w,
    x = v.western,
    r = x.rows[0]
  return (
    title(l, w.aspect(r.type) + ' ' + r.angleDeg + '° · ' + w.stage(r.phase)) +
    list([
      [t('Transit ', '行运 ', '行運 ') + w.body(r.transit), degree(r.transitDegrees)],
      [t('Natal ', '本命 ', '本命 ') + w.body(r.natal), degree(r.natalDegrees)],
      [t('Separation', '夹角', '夾角'), degree(r.separationDeg)],
      [t('Deviation', '偏差', '偏差'), degree(r.deviationDeg)],
      [t('Orb', '容许度', '容許度'), x.selection.orb + '°'],
      [
        t('Transit speed', '行运速度', '行運速度'),
        degree(r.speedDegPerDay) + t('/day', '/日', '/日'),
      ],
    ]) +
    `<div class="calc">${Number(r.deviationDeg.toFixed(8)) === r.deviationDeg ? degree(r.deviationDeg) : r.deviationDeg + '°'} ${r.inOrb ? '≤' : '&gt;'} ${x.selection.orb}°</div>` +
    note(
      !r.inOrb
        ? t(
            'Outside the orb. There is no applying or separating label.',
            '超出容许度，不标入相或出相。',
            '超出容許度，不標示入相或出相。',
          )
        : r.phase === 'applying'
          ? t(
              'At this instant the deviation is shrinking.',
              '此刻偏差在缩小。',
              '此刻偏差正在縮小。',
            )
          : r.phase === 'separating'
            ? t(
                'At this instant the deviation is growing.',
                '此刻偏差在增大。',
                '此刻偏差正在增大。',
              )
            : r.phase === 'stationary'
              ? t('The engine marks a station.', '引擎标记为留。', '引擎判定為留。')
              : t(
                  'The raw calculation gives zero deviation.',
                  '原始计算偏差为零。',
                  '原始計算偏差為零。',
                ),
    )
  )
}

export function evidence(w, q, root) {
  const { t } = w
  const intros = [
    t(
      'The first onset comes from the engine. Later cuts add ten years from that onset. A segment includes its start and excludes its end.',
      '首运来自引擎。后续交界按首次起运每十年推算。每段包含起点，不含终点。',
      '首運由引擎算出。後續分界從首次起運起每十年推算一次。每段包含起點，不含終點。',
    ),
    t(
      'Use the date as entered. The month index adds the birth hour and target month to the year index minus the birth month. Count from Tiger at zero.',
      '直接用所填日期。由流年索引减出生月份，加出生时辰索引和查询月份。以寅为零，除以十二取余数。',
      '直接使用填入的日期。流年索引減去出生月份，再加出生時辰索引和查詢月份。以寅為零，除以十二取餘數。',
    ),
    t(
      'The query uses the first instant shown above. Compare the unrounded deviation with the inclusive orb. Extra digits explain this model’s decision. They do not establish observational precision.',
      '取所填时间段的起点。用舍入前偏差与容许度比较，相等时也在范围内。小数位用于复核模型判断，无法代表观测精度。',
      '取填入區間的起點。以四捨五入前的偏差和容許度比較，等於上限也在範圍內。小數位用來核對模型的判斷，無法代表觀測精度。',
    ),
  ]
  const prefix = prefixes[languages.indexOf(w.lang)]
  const comments = traceNotes(q.data, w.lang)
  const study = q.right ? [q.data.left, q.data.right] : [q.data]
  return (
    [cycles, palaces, transits]
      .map(
        (
          fn,
          i,
        ) => `<section id="${indexKeys[i]}" class="proof"><div class="section-heading"><h3><span>0${i + 1}</span> ${w.tools[i]}</h3>
 <a href="${root}${prefix}${routes[i]}/">${t('Open full tool', '打开完整工具', '開啟完整工具')} ${icon('arrow')}</a></div>
 <p>${intros[i]}</p><div class="sides">${study.map((v, j) => '<div>' + fn(w, v, 'AB'[j]) + '</div>').join('')}</div>${comments[i] ? tip(comments[i]) : ''}</section>`,
      )
      .join('') +
    `<details class="proof raw"><summary>${t('Read the complete calculation notes', '查看完整计算记录', '檢視完整計算紀錄')}</summary>
 <pre tabindex="0">${e(studyText(q.data, w.lang))}</pre></details>`
  )
}
