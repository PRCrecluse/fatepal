import { checkpoints,runTable,allTable } from './result.mjs'

export function lessons(w) {
  const { t } = w
  return [
    [['hour','exact'],'second',
      t('Why does a later birth give an earlier start?','为什么晚出生一秒，起运反而提前？','為什麼晚出生一秒，起運反而提早？'),
      t('Take 1995-06-15 at UTC+08, 120°E, 30°N, female, civil clock and a 23:00 day boundary. At 09:37:00 the interval to 小暑 is 1,945,440 seconds. At :01 it is 1,945,439. One fewer symbolic hour plus a second on the birth clock moves the nominal start from 2002-12-17 09:37:00 to 08:37:01. The pillars stay fixed.',
        '1995-06-15，UTC+08，东经 120°、北纬 30°，女，民用时、23 时换日。09:37:00 距小暑 1,945,440 秒，:01 距小暑 1,945,439 秒。折算少一小时，出生钟面多一秒，名义起运就从 2002-12-17 09:37:00 退到当天 08:37:01。四柱不变。',
        '1995-06-15，UTC+08，東經 120°、北緯 30°，女，民用時間、23 時換日。09:37:00 距小暑 1,945,440 秒，:01 距小暑 1,945,439 秒。換算少一小時，出生時間多一秒，名義起運就從 2002-12-17 09:37:00 提早到當天 08:37:01。四柱不變。')],
    [['spring','solar-clock'],'spring',
      t('Does Li Chun move the pillars at :07?','立春第 07 秒一定换柱吗？','立春當分鐘的第 07 秒一定換柱嗎？'),
      t('In FPW-010 the civil clock reaches 立春 at 2024-02-04 16:27:07 UTC+08. 癸卯 乙丑 changes to 甲辰 丙寅. This case turns from forward to reverse and the interval is zero. With solar correction, all 60 pillar clocks read 16:13:08. Starting at :07, 53 V2 receipts report PILLAR_TERM_BOUNDARY_MISMATCH.',
        'FPW-010 在 2024-02-04 16:27:07（UTC+08）交立春。民用时排柱从癸卯 乙丑变为甲辰 丙寅。此例从顺转逆，当秒间隔为零。改用真太阳时，60 个排柱钟面都是 16:13:08。从 :07 起，53 个 V2 回执报 PILLAR_TERM_BOUNDARY_MISMATCH。',
        'FPW-010 在 2024-02-04 16:27:07（UTC+08）交立春。依民用時間排柱，癸卯 乙丑換成甲辰 丙寅。此例由順轉逆，當秒間隔為零。改用真太陽時，60 個排柱時間都是 16:13:08。從 :07 起，53 個 V2 結果回傳 PILLAR_TERM_BOUNDARY_MISMATCH。')],
    [['fold-a','fold-b'],'fold',
      t('Can two adjacent seconds cross New Year?','出生相邻两秒，起运会跨年吗？','出生只差一秒，起運會跨年嗎？'),
      t('Move FPX-070 from 02:30 to 02:33 in Auckland on 2022-04-03. At UTC+13 the nominal start changes from 2023-01-01 00:33:14 to 2022-12-31 23:33:15. At UTC+12 both starts fall in 2022. All four clocks give 壬寅 癸卯 丙戌 己丑 and a first cycle of 甲辰. A start age label of 0 is valid.',
        '把 FPX-070 的奥克兰时间从 2022-04-03 02:30 改为 02:33。第一次 UTC+13，:14 与 :15 的名义起运分别是 2023-01-01 00:33:14、2022-12-31 23:33:15。第二次 UTC+12，两者都在 2022 年。四笔都是壬寅 癸卯 丙戌 己丑，首运甲辰，起岁 0 是有效值。',
        '將 FPX-070 的奧克蘭時間從 2022-04-03 02:30 改為 02:33。第一次 UTC+13，:14 與 :15 的名義起運分別為 2023-01-01 00:33:14、2022-12-31 23:33:15。第二次 UTC+12，兩者都在 2022 年。四筆同為壬寅 癸卯 丙戌 己丑，首運甲辰，起歲 0 是有效值。')],
    [['gap','new-york','half-hour'],'gap',
      t('Which times have no UTC instant?','没有 UTC 和不能起运差在哪？','沒有 UTC 和無法起運有何不同？'),
      t('New York skipped 02:17 on 2021-03-14. On 2021-11-07 its two 01:30 readings correspond to 05:30 and 06:30 UTC. Both are real, yet both FPX-049 charts lack V2 timing. The FPX-066 fold on Lord Howe Island is only 30 minutes. Check the specific offsets before selecting a time.',
        '纽约 2021-03-14 跳过了 02:17。2021-11-07 的两次 01:30 则各有对应的 05:30 和 06:30 UTC。两个瞬时都存在，但 FPX-049 两盘均不能给出 V2 起运。FPX-066 中豪勋爵岛只回拨半小时。选择前须逐一核对偏移。',
        '紐約在 2021-03-14 跳過 02:17。2021-11-07 的兩次 01:30 則分別對應 05:30 與 06:30 UTC。兩個瞬時都存在，但 FPX-049 兩盤都無法提供 V2 起運。FPX-066 中豪勳爵島只回撥半小時。選擇前須逐一核對時差。')],
    [['leap','late-zi'],'leap',
      t('What changes at 23:55 on leap day?','闰日 23:55 的日柱由谁决定？','閏日 23:55 的日柱如何決定？'),
      t('Set FPX-001 to 2024-02-29 23:55:07 UTC+08. Midnight gives the day 癸亥. A 23:00 boundary gives 甲子. The hour stays 甲子 and the nominal onset remains 2032-08-06 07:55:07 in both.',
        '把 FPX-001 设为 2024-02-29 23:55:07（UTC+08）。午夜换日日柱为癸亥，23 时换日则为甲子。两盘时柱都是甲子，名义起运同为 2032-08-06 07:55:07。',
        '將 FPX-001 設為 2024-02-29 23:55:07（UTC+08）。午夜換日的日柱是癸亥，23 時換日則是甲子。兩盤時柱都是甲子，名義起運同為 2032-08-06 07:55:07。')],
    [['history'],'history',
      t('Can the offset choices change within one minute?','同一分钟的可用偏移会变吗？','同一分鐘內的可用時差會變嗎？'),
      t('Use the FPW-009 coordinates with a different date and civil time. In tzdb 2026e, Kathmandu at 1919-12-31 23:48 has only +05:41:16 through :43. The chart requires whole-minute offsets. From :44 the fold also allows +05:30. Choosing that offset gives 16 usable seconds. Device histories can differ.',
        '沿用 FPW-009 坐标，另设日期并用民用时。按 tzdb 2026e，加德满都 1919-12-31 23:48 的前 44 秒只有 +05:41:16，整分钟偏移接口不能用。从 :44 开始才另有 +05:30，选它后有 16 个候选可算。本机时区资料可能不同。',
        '沿用 FPW-009 座標，另設日期並採民用時間。依 tzdb 2026e，加德滿都 1919-12-31 23:48 的前 44 秒僅有 +05:41:16，整分鐘時差介面無法採用。從 :44 起才另有 +05:30，選用後有 16 個候選可算。各裝置的時區資料可能不同。')],
  ]
}
const heading = (w) => w.t('Six ways to test a boundary','六个边界问题','六個分界問題')
const method = (w) => w.t(
  'Use a Gregorian birth date in 1901–2098. HH:mm examines every whole second. HH:mm:ss follows the recorded second. The original chart tool uses :00. The interval uses the previous jie inclusively for reverse cycles and the next jie exclusively for forward cycles. Three days convert to a year, six hours to a month, twelve minutes to a day and thirty seconds to an hour. Remainders stay on the receipt. The engine adds years, months, days and hours in that order, clamping invalid days at month ends. The start is a nominal calendar label, without a future UTC offset.',
  '使用 1901–2098 年公历日期。HH:mm 逐一查看 60 个整数秒，HH:mm:ss 按原记录秒计算。原排盘入口取 :00。逆排取出生当刻或之前最近的节，顺排取严格晚于出生时刻的下一节。三天折一年、六小时折一个月、十二分钟折一天、三十秒折一小时。余秒只记入回执。引擎依次加年、月、日、时，遇到该月不存在的日期取月底。起运是名义历法时间，不附未来时差。',
  '使用 1901–2098 年公曆日期。HH:mm 逐一查看 60 個整秒，HH:mm:ss 依紀錄的秒數計算。原排盤入口取 :00。逆排取出生當刻或之前最近的節，順排取嚴格晚於出生時刻的下一節。三天換一年、六小時換一個月、十二分鐘換一天、三十秒換一小時。餘秒只記入明細。引擎依序加年、月、日、小時，當月沒有對應日期時取月底。起運是名義曆法時間，未附加未來時差。')
const denominator = (w) => w.t(
  'Replaying 336 synthetic birth minutes gives 20,160 candidates. V2 returns 19,920 onsets and withholds 240 across FPX-049 and FPX-053. The same engine checks the adapter. Additional boundary examples are counted separately.',
  '336 个合成出生分钟共重放 20,160 个候选。V2 可算 19,920 个，另 240 个来自 FPX-049 和 FPX-053。使用同一引擎核对输入与回执，额外边界例另计。',
  '336 個模擬出生分鐘逐秒驗算共 20,160 個候選。V2 可算 19,920 個，另 240 個來自 FPX-049 和 FPX-053。採同一引擎核對輸入與明細，延伸範例另計。')
export function lessonCards(w) {
  return `<section id="lessons" class="trials"><h2>${heading(w)}</h2>
<div class="lesson-grid">${lessons(w).map(([ids,command,title,body],i) => `<article class="panel">
<small>0${i+1} · ${ids.map((id) => `<span id="${id}">${w.sampleName(id)}</span>`).join(' / ')}</small>
<h3>${title}</h3><p>${body}</p>
<div class="live demos">${ids.map((id) => `<button type="button" data-demo="${id}">${w.sampleName(id)}</button>`).join('')}</div>
<code>node examples/bazi-second.mjs ${w.lang.toLowerCase()} ${command}</code>
</article>`).join('')}</div></section>`
}
export const details = (w) => [method(w),denominator(w)]
const md = ({ heads,rows }) => [heads,heads.map(() => '---'),...rows].map((r) => '| '+r.join(' | ')+' |').join('\n')
const link = ([label,url]) => '[' + label + '](' + url + ')'
export function article({w,doc,urls,links,commands}) {
  const { t } = w
  return [
    '# ' + w.title + ' · FatePal',w.intro,
    urls.map((url,i) => link([['English','简体中文','繁體中文'][i],url])).join(' · '),
    w.limit + ' ' + w.privacy,
    '## ' + t('Synthetic minute','合成示例','模擬範例') + ' · 1995-06-15 09:37 UTC+08',
    t('60 seconds · 1 pillar set · 3 runs · 60 nominal starts. The right column is selected.',
      '60 秒，1 种四柱，3 个秒段，60 个名义起运时点。最右列为所选秒。',
      '60 秒，1 種四柱，3 段，60 個名義起運時間。最右欄為選取的秒數。'),
    md(checkpoints(w,doc)),'## ' + w.breaks,md(runTable(w,doc)),method(w),w.solarNote,
    '## ' + heading(w),...lessons(w).flatMap(([ids,cmd,title,body]) => [
      '### ' + title,body,ids.map((id) => link([w.sampleName(id),urls[w.i]+'#'+id])).join(' · '),
      '`node examples/bazi-second.mjs ' + w.lang.toLowerCase() + ' ' + cmd + '`',
    ]),
    '## ' + t('All 60 candidate seconds','全部 60 个候选秒','全部 60 個候選秒數'),md(allTable(w,doc)),
    '## ' + w.methods,w.source,denominator(w),'```sh\n' + commands + '\n```',
    links.map((l) => '- '+link(l)).join('\n'),
    'FatePal contributors · OpenFate Engineering · OpenFate · MIT · CC BY 4.0',
  ].join('\n\n') + '\n'
}
