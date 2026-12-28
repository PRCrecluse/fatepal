// Generator-only text. The five brackets come from the checked calculation.
import { esc as e, titles, utc } from './model.mjs'
import { icon } from './input.mjs'
import { titleOf, incident, counts, evidence, rowText, breakdown } from './result.mjs'

export function lessons(w) {
  const { t } = w
  return [
    [['same'],'same',t('Why is the Sun approaching one Jupiter and leaving the other?', '同样的太阳，怎么一侧入相、一侧出相？','同一顆太陽，為何一邊入相、一邊出相？'),
      t('At 13:00 UTC+08 on 1 December 2002 the Sun is at 248.816279101°. A’s natal Jupiter is at 248.821090642° and B’s at 248.801180694°. The model crossing for B falls between 12:38:33 and 12:38:34. For A it falls between 13:06:50 and 13:06:51. Only the birth time differs.',
      '2002-12-01 13:00（UTC+08），太阳在 248.816279101°。A 的本命木星在 248.821090642°，B 的在 248.801180694°。模型算得太阳在 12:38:33–34 经过 B 的位置，到 13:06:50–51 才经过 A 的位置。两盘只改了出生时间。',
      '2002-12-01 13:00（UTC+08），太陽在 248.816279101°。A 的本命木星在 248.821090642°，B 的在 248.801180694°。模型算出太陽於 12:38:33–34 通過 B 的位置，到 13:06:50–51 才通過 A 的位置。兩張盤只有出生時間不同。')],
    [['edge','outside'],'edge',t('Can two displayed 6.0000° readings disagree?', '同样显示 6.0000°，为何只有一条命中？','兩筆都顯示 6.0000°，為何只有一筆符合？'),
      t('At 12:08:50 UTC on 20 March 2024 the Sun–Saturn short arc across 0° is 5.999992267°. One second later it is 6.000003763°. Using the two longitudes truncated to 0.3742° and 354.3742° would hide the change. Try stepping by one second.',
      '2024-03-20 12:08:50 UTC，太阳与本命土星跨过 0° 的短弧为 5.999992267°，下一秒为 6.000003763°。若拿摘要截取的 0.3742°、354.3742° 重算，就会漏掉差别。可用箭头前后移动一秒。',
      '2024-03-20 12:08:50 UTC，太陽與本命土星跨越 0° 的短弧為 5.999992267°，下一秒為 6.000003763°。若用摘要截取的 0.3742° 和 354.3742° 重算，就會漏掉差異。請用箭頭前後移動一秒。')],
    [['new-york-a','new-york-b'],'fold',t('Which New York 01:30 falls inside the orb?', '纽约的两个 01:30，哪一个在容许度内？','紐約的兩次 01:30，哪一次在容許度內？'),
      t('Use the FPX-049 clocks as targets. On 7 November 2021 the first 01:30 is 05:30 UTC. The Moon–Saturn square misses by 0.464826005° beyond the 6° limit. At 06:30 UTC the deviation is 5.842934432°, inside. A local time alone cannot choose between them.',
      '借用 FPX-049 的两次时刻作查询。2021-11-07 第一次 01:30 是 UTC 05:30，月亮刑本命土星超出 6° 容许度 0.464826005°。第二次是 UTC 06:30，偏差 5.842934432°，已在范围内。只看钟表时间无法取舍。',
      '借用 FPX-049 的兩次時間來查詢。2021-11-07 第一次 01:30 是 UTC 05:30，月亮刑本命土星超出 6° 容許度 0.464826005°。第二次是 UTC 06:30，偏差 5.842934432°，已在範圍內。單看鐘錶時間無法取捨。')],
    [['auckland-a','auckland-b'],'fold',t('Can a fold change phase without changing the contact?', '回拨后仍是刑相，方向会变吗？','回撥後仍是刑相，方向會改變嗎？'),
      t('In Auckland, FPX-071 repeats 02:30 on 2 April 2023. The two target instants are 13:30 and 14:30 UTC on 1 April. The Moon’s square to the natal Midheaven is applying by 0.277031336° in the first and separating by 0.219932975° in the second.',
      '奥克兰 FPX-071 的 2023-04-02 02:30 出现两次，分别是前一日 UTC 13:30 和 14:30。月亮刑本命天顶均在容许度内，前者入相，偏差 0.277031336°。后者出相，偏差 0.219932975°。',
      '奧克蘭 FPX-071 的 2023-04-02 02:30 出現兩次，分別是前一天 UTC 13:30 和 14:30。月亮刑本命天頂都在容許度內，前者入相，偏差 0.277031336°。後者出相，偏差 0.219932975°。')],
    [['station'],'station',t('Why is a positive speed marked stationary?', '速度为正，为什么显示留？','速度為正，為什麼顯示留？'),
      t('On 8 December 2024 at 00:00 UTC, Neptune’s speed is about +0.00000454064° per day. Its trine to natal Pluto is in orb. Since the absolute speed is below the engine threshold, the phase is stationary.',
      '2024-12-08 00:00 UTC，海王星速度约 +0.00000454064°/日。海王星拱本命冥王星在容许度内，速度绝对值低于引擎阈值，标为留，暂不判入相或出相。',
      '2024-12-08 00:00 UTC，海王星速度約 +0.00000454064°/日。海王星拱本命冥王星在容許度內，速度絕對值低於引擎門檻，標示為留，暫不判入相或出相。')],
    [['axes'],'axes',t('Where do the Ascendant and Midheaven come from?', '上升和天顶用哪个地点？','上升與天頂用哪個地點？'),
      t('Use the birth coordinates. At 2024-02-04 16:27:07 UTC+08, Uranus is 0.458779789° from conjunction with A’s Midheaven and 3.856715789° from square to A’s Ascendant. The geocentric transit itself needs only the target instant.',
      '用出生地经纬度。2024-02-04 16:27:07（UTC+08），天王星合 A 的本命天顶，偏差 0.458779789°。与 A 的上升成刑相，偏差 3.856715789°。行运天体用地心位置，查询只需确定瞬时。',
      '使用出生地經緯度。2024-02-04 16:27:07（UTC+08），天王星合 A 的本命天頂，偏差 0.458779789°。與 A 的上升成刑相，偏差 3.856715789°。行運天體採用地心位置，查詢時只需確定瞬時。')],
  ]
}

function passes(w) {
  return [
    w.t('Five passages of Pluto over natal Uranus', '冥王星五次经过本命天王星','冥王星五次通過本命天王星'),
    w.t('Hold natal Uranus at 299.831096396°. From the start of 2023 to the start of 2025 UTC, daily and six-hour samples give the same five sign changes. Each row brackets a model crossing between two adjacent seconds. A grid can miss a touch or a reversal. The second and fourth passages are retrograde.',
      '固定本命天王星黄经 299.831096396°，从 2023 年初到 2025 年初按 UTC 采样。按日与每 6 小时采样都找到这五次变号。表中每行用相邻两秒夹住一个模型过点，网格仍可能漏掉相切或短时间折返。第 2、4 次为逆行。',
      '固定本命天王星黃經 299.831096396°，從 2023 年初到 2025 年初依 UTC 取樣。每日及每 6 小時取樣都找到這五次正負號改變。每列以相鄰兩秒夾住一次模型通過的時間，取樣仍可能漏掉相切或短時間折返。第 2、4 次為逆行。'),
  ]
}
export function lessonCards(w,brackets) {
  const { t } = w
  const [title,summary] = passes(w)
  const button = (s,state) => `<button type="button" data-demo="passes" data-utc="${s}">${s.slice(11)} · ${w.views[state]}</button>`
  const cards = lessons(w).map(([ids,,q,a]) => `<article class="panel" id="${ids[0]}"><h3>${e(q)}</h3><p>${e(a)}</p>
<div class="demos">${ids.map((id,i) => `<span${i ? ' id="' + id + '"' : ''}><button class="link live" type="button" data-demo="${id}">${e(w.sampleName(id))}${icon('arrow')}</button></span>`).join('')}</div></article>`).join('')
  return `<section class="trials" id="examples">
<h2>${t('Try another question','换一个问题试算','換個問題試算')}</h2><div class="lesson-grid">${cards}</div>
<section id="passes" class="panel"><h3>${title}</h3><p>${summary}</p>
<p class="quiet live">${t('Select either second to load the synthetic case. Your current inputs will be replaced.',
  '点选任一秒会改用合成示例，替换当前资料。','選取任一秒會改用模擬範例，取代目前的資料。')}</p>
<ol>${brackets.map(([a,b,motion,l,r],j) => `<li>
<span>${j+1} · ${a.slice(0,10)} UTC · ${w.motions[motion]}</span>
<span class="live">${button(a,l)}${button(b,r)}</span>
<span class="static">${a.slice(11)} · ${w.views[l]} → ${b.slice(11)} · ${w.views[r]}</span>
</li>`).join('')}</ol></section></section>`
}

const table = (head,rows) => [head,head.map(() => '---'),...rows].map((r) =>
  '| ' + r.map((s) => String(s).replaceAll('|','\\|')).join(' | ') + ' |').join('\n')
export function article({ w,doc:d,urls,links,commands,brackets }) {
  const { t } = w
  const x = d.rows.find((r) => r.key === d.pin)
  const [title,summary] = passes(w)
  const link = (id) => '[' + w.sampleName(id) + '](' + urls[w.i] + '#' + id + ')'
  const command = (k) => '`node examples/transit-aspects.mjs ' + w.lang.toLowerCase() + ' ' + k + '`'
  return [
    '# ' + w.title + ' · FatePal',w.intro,urls.map((v,i) => '[' + titles[i] + '](' + v + ')').join(' · '),
    w.limit + ' ' + w.privacy,'## ' + w.sample + ' · ' + titleOf(w,x),
    d.docs[0].transit.input.datetime + ' · ' + utc(d.docs[0].transit.instant) + ' · ' + w.orb + ' 6°',
    incident(w,d,x),table([w.focus,w.count],counts(w,d)),breakdown(w,d),w.precision,w.convention,w.directions,
    ...x.entries.flatMap((r,i) => [
      '### ' + (i ? 'B' : 'A') + ' · ' + d.docs[i].natal.input.datetime,
      table([t('Field','字段','欄位'),t('Value','数值','數值')],evidence(w,d,i,r)),r.id,
    ]),
    '## ' + t('Pairs in orb on either side','至少一侧命中的组合','至少一側符合的組合'),
    table([w.moving,w.natal,'A','B'],d.rows.filter((r) => r.any).map((r) =>
      [w.planets[r.transit],w.planets[r.natal],...r.entries.map((v) => rowText(w,v))])),
    ...lessons(w).flatMap(([ids,cmd,q,a]) => ['## ' + q,a,ids.map(link).join(' · '),command(cmd)]),
    '## ' + title,summary,table(['UTC',w.motion,'UTC',w.phase],brackets.map(([a,b,motion,l,r]) =>
      [a,w.motions[motion],b,w.views[l] + ' → ' + w.views[r]])),link('passes'),command('passes'),
    '## ' + w.methods,w.source,'```sh\n' + commands + '\n```',
    links.map(([label,href]) => '- [' + label + '](' + href + ')').join('\n'),
    'FatePal contributors · OpenFate · Donald Cross · MIT · CC BY 4.0',
  ].join('\n\n') + '\n'
}
