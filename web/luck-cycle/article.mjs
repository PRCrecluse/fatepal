import { esc as e, offsetText, titles } from './model.mjs'
import { icon } from './input.mjs'
import { headline } from './words.mjs'
import { pointSummary, timingFields, timelineName, yearName, starName } from './result.mjs'

export function lessons(w) {
  const { t } = w
  return [
    ['onset', 'onset', t('Can one date separate two onsets?', '选哪一天能看出起运差别？', '哪一天能看出起運差異？'),
      t('Try 1 December 2002. For the two births on 15 June 1995, the first cycle is 癸未 in both. By that date the 13:37 case has started and the 09:37 case is still waiting. The year row alone cannot resolve this.',
        '试查 2002 年 12 月 1 日。两例都出生于 1995 年 6 月 15 日，首运都是癸未。13:37 一侧已起运，09:37 一侧还没开始。只看年份栏看不出差别。',
        '試查 2002 年 12 月 1 日。兩例同在 1995 年 6 月 15 日出生，首運都是癸未。13:37 那一筆已起運，09:37 那一筆還沒開始。只看年表無法分辨。')],
    ['year', 'year', t('Why does the timeline split twice in 2012?', '2012 年为何有两处分界？', '為何 2012 年有兩個分界？'),
      t('For 09:37 the annual pillar changes to 壬辰 at Li Chun on 4 February at 18:22:24 UTC+08. The ten-year anniversary falls on 17 December at 09:37:00. This projected date marks the change from 癸未 to 甲申.',
        '09:37 的例子在 2 月 4 日 18:22:24（UTC+08）立春，流年转壬辰。按首运加十年的假设，12 月 17 日 09:37:00 才从癸未转到甲申。',
        '09:37 的範例於 2 月 4 日 18:22:24（UTC+08）交立春，流年轉壬辰。若以首運加十年推算，12 月 17 日 09:37:00 才從癸未轉至甲申。')],
    ['roles', 'roles', t('How many roles can 未 play?', '两个未分别来自哪里？', '兩個未分別來自哪裡？'),
      t('On 1 June 2003 both the cycle and the annual pillar are 癸未. The day branch 丑 appears in separate clashes with each 未. Expand the interval for the two role IDs and the exact upstream arguments.',
        '2003 年 6 月 1 日，流年与大运都是癸未。日支丑与运支未、流年支未各有一条冲。展开时间段，可查看两条原始 ID 和上游输入。',
        '2003 年 6 月 1 日，流年與大運都是癸未。日支丑與運支未、流年支未各有一筆相沖紀錄。展開區間，可查兩筆原始 ID 與上游輸入。')],
    ['FPX-097', 'clock', t('Can identical pillars give different dates?', '四柱相同，起运日期会变吗？', '四柱相同，起運日期會變嗎？'),
      t('00:22 and 00:37 give the same pillars. The cycle runs in reverse, so the interval from the preceding solar term is 900 seconds longer. That adds 30 symbolic hours. With the extra 15 minutes on the birth clock, the onset moves 30 hours and 15 minutes.',
        '00:22 和 00:37 的四柱相同。此例逆行，后者与前一节相距多出 900 秒，折算多 30 小时。加上出生钟晚了 15 分钟，起运相差 30 小时 15 分钟。',
        '00:22 和 00:37 的四柱相同。此例逆行，後者距前一個節多了 900 秒，折算多 30 小時。加上出生時間晚了 15 分鐘，起運相差 30 小時 15 分鐘。')],
    ['FPX-025', 'clock', t('Can a clock change leave onset alone?', '换时钟一定会改变起运吗？', '換時鐘一定會改變起運嗎？'),
      t('At longitude 115° east the two BaZi clocks show 01:04:00 and 00:31:26. The hour pillar changes from 癸丑 to 壬子 while the birth instant and the nominal onset of 2032-04-11 02:04:00 stay fixed.',
        '东经 115° 的例子从民用时 01:04:00 换成真太阳时 00:31:26，时柱由癸丑变壬子。出生瞬时相同，名义起运时点同为 2032-04-11 02:04:00。',
        '東經 115° 的範例從民用時間 01:04:00 改為真太陽時 00:31:26，時柱由癸丑改為壬子。出生瞬時相同，名義起運時間同為 2032-04-11 02:04:00。')],
    ['FPX-070', 'fold', t('Can a start age of zero be valid?', '起运年龄 0 是缺值吗？', '起運年齡 0 是缺值嗎？'),
      t('Auckland repeated 02:30 on 3 April 2022. UTC+13 gives 2023-01-01 06:30:00 and UTC+12 gives 2022-12-27 06:30:00. The year differences are 1 and 0. Neither case reached its first birthday. Use independent records to choose an offset.',
        '奥克兰在 2022 年 4 月 3 日出现两次 02:30。UTC+13 得 2023-01-01 06:30:00，UTC+12 得 2022-12-27 06:30:00。年份差是 1 和 0，均未过第一个生日。回拨取舍需另查记录。',
        '奧克蘭在 2022 年 4 月 3 日出現兩次 02:30。UTC+13 得 2023-01-01 06:30:00，UTC+12 得 2022-12-27 06:30:00。年份差為 1 和 0，兩者都未滿一歲。選擇回撥前後需另查紀錄。')],
    ['FPW-010', 'spring', t('What can change in seven seconds?', '7 秒能改变哪一栏？', '7 秒會改變哪一欄？'),
      t('At UTC+08, 2024-02-04 16:27:07 marks Li Chun. The first seven seconds of 16:27 are still 癸卯, the remaining 53 are 甲辰. A birth minute alone cannot place a real birth on one side of that boundary.',
        '2024-02-04 16:27:07（UTC+08）交立春。16:27 这一分钟，前 7 秒仍为癸卯，后 53 秒为甲辰。记录若只有分钟，无法知道实际出生在交节前还是交节后。',
        '2024-02-04 16:27:07（UTC+08）交立春。16:27 的前 7 秒仍為癸卯，後 53 秒為甲辰。若紀錄只精確到分鐘，無法得知實際出生在交節前或交節後。')],
    ['FPX-001', 'pillars', t('Does the day boundary affect the Ten Gods?', '换日怎样影响十神？', '換日如何影響十神？'),
      t('Starting the day at 23:00 instead of midnight changes the day pillar from 癸亥 to 甲子. Both first cycles are 乙丑. Its stem role changes from Eating God to Rob Wealth, and the branch’s main qi shifts from Seven Killings to Direct Wealth.',
        '从零点换日改为 23 点换日，日柱由癸亥变甲子。首运仍为乙丑，天干十神由食神变劫财，地支本气十神由七杀变正财。',
        '由午夜換日改為 23 點換日，日柱從癸亥變成甲子。首運仍為乙丑，天干十神由食神改為劫財，地支本氣十神由七殺改為正財。')],
    ['FPX-049', 'blocked', t('Why is there no date for either offset?', '两个偏移都合法，为何没有起运时点？', '兩個偏移都有效，為何沒有起運時間？'),
      t('Both occurrences of 01:30 in New York on 7 November 2021 exist. Each gives 戊戌 on the chart clock and 己亥 at the instant in the term table. PILLAR_TERM_BOUNDARY_MISMATCH suppresses both dates.',
        '2021 年 11 月 7 日纽约的两个 01:30 都存在。排盘钟月柱为戊戌，实际瞬时查表月柱为己亥。PILLAR_TERM_BOUNDARY_MISMATCH 使两侧均无可用的起运日期。',
        '2021 年 11 月 7 日紐約的兩個 01:30 都存在。排盤時鐘的月柱為戊戌，出生瞬時查表所得月柱為己亥。PILLAR_TERM_BOUNDARY_MISMATCH 使兩側都沒有可用的起運日期。')],
    ['leap', '', t('What happens to a leap-day onset?', '闰日起运，十周年怎么算？', '閏日起運，十週年怎麼算？'),
      t('The first onset is 1992-02-29 19:00:00. The projected 10-year anniversary falls on 2002-02-28. Counting 20 years directly from the original date restores 2012-02-29.',
        '首运时间为 1992-02-29 19:00:00。推算十周年取 2002-02-28，从原始时点加二十年又回到 2012-02-29。',
        '首運時間為 1992-02-29 19:00:00。推算十週年取 2002-02-28，由原始時間加二十年又回到 2012-02-29。')],
  ]
}

export function lessonCards(w) {
  const { t } = w
  return `<section class="trials" id="examples"><h2>${t('Try another question', '换一个问题试算', '換個問題試算')}</h2>
<div class="lesson-grid">${lessons(w).map(([id, , q, a]) =>
    `<article class="panel" id="${id.toLowerCase()}"><small>${w.sample} · ${e(id.startsWith('FP') ? id : w.sampleName(id))}</small>
<h3>${e(q)}</h3><p>${e(a)}</p><button type="button" class="link live" data-demo="${id}">${t('Open example', '载入示例', '載入範例')}${icon('arrow')}</button></article>`).join('')}</div></section>`
}

const table = (head, rows) => [head, head.map(() => '---'), ...rows].map((r) =>
  '| ' + r.map((s) => String(s).replaceAll('|','\\|')).join(' | ') + ' |').join('\n')
export function article({ w, doc, urls, links, commands }) {
  const { t } = w
  const s = doc.spring
  const tenGod = (v) => starName(w, v) === v ? v : starName(w, v) + ' (' + v + ')'
  return [
    '# ' + w.title + ' · FatePal', w.intro,
    urls.map((u, i) => '[' + titles[i] + '](' + u + ')').join(' · '),
    w.limit + ' ' + w.privacy,
    '## ' + w.sample + ' · ' + w.sampleName(doc.req.id), headline(w, doc), pointSummary(w, doc),
    table([w.input, w.birth, w.first, w.direction, w.firstTime, w.age, w.completed], doc.sides.map(({ id, r, input }) =>
      [id, input.date + ' ' + input.time + ' UTC' + offsetText(input.offset), r.daYun.cycles[0].ganZhi, r.daYun.isForward ? w.forward : w.reverse,
        r.daYun.startDate, r.daYun.startAge, r.ages.completedAnniversaries])),
    w.ages, '## ' + w.timeline + ' · ' + doc.q.year, w.dates, w.calendar,
    w.years + ' · ' + doc.sides.map((x) => x.id + ' ' + yearName(w, x.r)).join(' · '),
    t('Start included, end excluded. Each cycle column shows the status at the beginning of the interval.',
      '区间含起点，不含终点。右侧两列是各段起点的大运状态。', '區間含起點，不含終點。右側兩欄列出每段起點的大運狀態。'),
    table([t('From','起点','起點'), t('Until','终点','終點'), w.annual, 'A · ' + w.luck, 'B · ' + w.luck],
      doc.rows.map((r) => [r.from, r.until, r.annual, ...r.entries.map((x, i) => timelineName(w, doc.sides[i].r, x))])),
    [w.terms, s.before + ' → ' + s.after, s.utc, s.at + ' UTC' + offsetText(doc.q.termOffset)].join(' · '),
    w.timeBasis, w.conversion + ' ' + w.note,
    ...doc.sides.flatMap((side) => [
      '### ' + side.id + ' · ' + w.proof,
      table([t('Field','字段','欄位'), t('Value','取值','數值')], timingFields(w, side)),
      '### ' + side.id + ' · ' + w.sequence,
      table(['#', w.luck, w.years, w.age, t('Ten Gods for stem · main branch qi', '天干 · 地支本气十神','天干 · 地支本氣十神'),
        t('Onset or derived anniversary', '首运或推算的周年', '首運或推算的週年')],
        side.r.daYun.cycles.map((c) => [c.index, c.ganZhi, c.startYear + '–' + c.endYear,
          c.startAge + '–' + c.endAge, tenGod(c.stemTenGod) + ' · ' + tenGod(c.branchTenGod), side.r.boundaries[c.index].at])),
    ]),
    '## ' + t('Questions to reproduce', '可复算的问题', '可重算的問題'),
    ...lessons(w).map(([id, cmd, q, a]) => '### ' + q + '\n\n' + a + '\n\n[' + w.sample + ' · ' +
      (id.startsWith('FP') ? id : w.sampleName(id)) + '](' + urls[w.i] + '#' + id.toLowerCase() + ')' +
      (cmd ? '\n\n`node examples/luck-cycle.mjs ' + w.lang.toLowerCase() + ' ' + cmd + '`' : '')),
    '## ' + w.methods, w.source, '```sh\n' + commands + '\n```',
    links.map(([label, href]) => '- [' + label + '](' + href + ')').join('\n'),
    'FatePal contributors · OpenFate Engineering · OpenFate · MIT · CC BY 4.0',
  ].join('\n\n') + '\n'
}
