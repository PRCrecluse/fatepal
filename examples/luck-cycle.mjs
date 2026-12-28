// MIT · Synthetic examples only. See docs/luck-cycle.md and NOTICE.md for data credits.
import { cases } from '../src/cases.mjs'
import { examples } from '../experiments/window/examples.mjs'
import { luckCycle, compareLuckCycles } from '../src/luck-cycle.mjs'

const [, , language = 'en', example = 'all'] = process.argv
const ix = ['en', 'zh-cn', 'zh-tw'].indexOf(language)
const t = (...texts) => texts[ix]
const line = (...parts) => console.log(parts.join(' · '))
const morning = {
  date: '1995-06-15', time: '09:37', gender: 'female', offset: 8,
  longitude: 120, latitude: 30, solar: false, midnight: false,
}
function pair(id, query) {
  const row = cases.find((p) => p.id === id)
  const named = (v) => row.zone ? { ...v, timeZone: row.zone } : v
  return compareLuckCycles(named(row.a), named(row.b), query)
}

const demos = {
  onset() {
    const q = { date: '2002-12-01', termOffset: 8 }
    const r = compareLuckCycles(morning, { ...morning, time: '13:37' }, q)
    line('1995-06-15', t('Did the first cycle start by 1 December 2002?',
      '2002 年 12 月 1 日，两个时刻都起运了吗？', '2002 年 12 月 1 日，兩個時刻都起運了嗎？'))
    for (const [i, side] of [r.left, r.right].entries()) {
      const s = side.segments[0]
      line(i === 0 ? '09:37' : '13:37', side.daYun.startDate, side.daYun.cycles[0].ganZhi,
        s.phase === 'BEFORE_ONSET' ? t('before onset', '尚未起运', '尚未起運') : t('in cycle 1', '已入首运', '已入首運'))
    }
    line(t('Engine sequence', '引擎运序', '引擎運序'), r.left.daYun.cycles.map((x) => x.ganZhi).join(' '))
    line(t('Both first rows start in 2002. The month and day decide this comparison.',
      '年表都从 2002 年开始。查到月日，答案才分开。', '年表都從 2002 年開始。查到月日，答案才分開。'))
  },
  year() {
    const r = luckCycle(morning, { year: 2012, termOffset: 8 })
    const label = r.daYun.cycles[r.yearCycleIndex - 1]
    line('2012', t('Which label changes at Li Chun and which at the tenth anniversary?',
      '立春和起运十周年分别改变哪一栏？', '立春和起運十週年分別改變哪一欄？'))
    line(t('Engine year row', '引擎年份栏', '引擎年份欄'), label.startYear + '–' + label.endYear, label.ganZhi)
    line(t('From · Li Chun year at UTC+08 · cycle by nominal anniversary · raw rows',
      '起点 · UTC+08 立春年柱 · 名义周年法大运 · 原始关系数',
      '起點 · UTC+08 立春年柱 · 名義週年法大運 · 原始關係數'))
    for (const s of r.segments) line(s.from, s.annual, r.daYun.cycles[s.cycleIndex - 1].ganZhi, s.interactions.length)
    line(t('The December cut projects ten years from onset. The engine supplies only the first onset time.',
      '12 月的切点从首次起运加十年推得。引擎只给首运的具体时点。', '12 月的分界由首次起運加十年推得。引擎只提供首運的具體時點。'))
  },
  roles() {
    const r = luckCycle(morning, { date: '2003-06-01', termOffset: 8 })
    const s = r.segments[0]
    line('2003-06-01', t('Where do the two occurrences of 未 come from?',
      '两个「未」分别从哪里来？', '兩個「未」分別來自哪裡？'))
    line(t('Annual', '流年', '流年'), s.annual, t('Cycle', '大运', '大運'), r.daYun.cycles[s.cycleIndex - 1].ganZhi)
    for (const x of s.interactions.filter((x) => x.type === 'CLASH' && x.pillars.includes('day'))) line(x.id)
    line(t('For detect_bazi_interactions', '可传给 detect_bazi_interactions', '可傳給 detect_bazi_interactions'),
      JSON.stringify(s.interactionInput))
    line(t('Each occurrence keeps its own role. The count carries no weight or score.',
      '两条都保留各自的来源。关系条数不能当作分数。', '兩條各自標明來源。關係筆數不能當作分數。'))
  },
  fold() {
    const r = pair('FPX-070', { date: '2022-12-30', termOffset: 13 })
    line('FPX-070', 'Pacific/Auckland', '2022-04-03 02:30',
      t('How can 1 and 0 both mean less than a year?', '起运年龄为何一个写 1，一个写 0？', '起運年齡為何一個寫 1，一個寫 0？'))
    line(t('Birth offset · onset · year difference · completed anniversaries',
      '出生偏移 · 起运时点 · 公历年份差 · 已过生日数', '出生偏移 · 起運時點 · 西曆年份差 · 已過生日數'))
    for (const s of [r.left, r.right])
      line('UTC+' + s.clock.offset, s.daYun.startDate, s.ages.engineYearDifference, s.ages.completedAnniversaries)
    line(t('One onset falls in January. Check the recorded offset independently before choosing a side.',
      '其中一次起运跨到了次年 1 月。选择回拨哪一侧需另查记录。', '其中一次起運跨到了隔年 1 月。請另查紀錄，確認回撥前後的偏移。'))
  },
  spring() {
    const { date, zone, longitude, latitude, gender, solar, midnight } =
      examples.find((x) => x.id === 'FPW-010').input
    const input = { date, timeZone: zone, longitude, latitude, gender, solar, midnight, offset: 8 }
    const r = compareLuckCycles({ ...input, time: '16:27' }, { ...input, time: '16:28' },
      { date, time: '16:27', termOffset: 8 })
    line('FPW-010', date, t('What happens inside one minute?', '一分钟里发生了什么？', '一分鐘內發生了什麼？'))
    for (const x of r.left.segments) line(x.from, x.annual)
    line(t('Birth minute · seconds to or from Li Chun · unused seconds · nominal onset',
      '出生分钟 · 与立春相距秒数 · 余秒 · 名义起运时点', '出生分鐘 · 與立春相距秒數 · 餘秒 · 名義起運時點'))
    for (const s of [r.left, r.right])
      line(s.clock.baziClock.slice(11, 16), s.receipt.intervalSeconds, s.receipt.sourceRemainderSeconds, s.daYun.startDate)
    line(t('The input minute starts at second 00. An unrecorded birth second could change the side.',
      '输入按第 00 秒计算。原记录若只精确到分钟，真实时刻可能落在交节的另一侧。',
      '輸入按第 00 秒計算。原紀錄若只精確到分鐘，實際時刻可能在交節的另一側。'))
  },
  clock() {
    line(t('Can a different hour pillar keep the same onset? What about identical pillars?',
      '时柱变了还会同时起运吗？四柱相同呢？', '時柱改變還會同時起運嗎？四柱相同呢？'))
    for (const id of ['FPX-025', 'FPX-097']) {
      const r = pair(id, { year: 2032 })
      for (const side of [r.left, r.right])
        line(id, side.clock.solar ? t('solar', '真太阳时', '真太陽時') : t('civil', '民用时', '民用時間'),
          side.clock.baziClock.slice(11), side.pillars, side.daYun.startDate)
    }
    line(t('Check birthUtc and intervalSeconds. The pillars alone do not fix either value.',
      '核查 birthUtc 和 intervalSeconds。只看四柱无法还原这两个值。',
      '請核對 birthUtc 和 intervalSeconds。單憑四柱無法還原這兩個值。'))
  },
  pillars() {
    const r = pair('FPX-001', { year: 2032 })
    line('FPX-001', t('Which fields change with the day boundary?',
      '改换日口径，哪些栏位会变？', '更改換日方式，哪些欄位會變？'))
    line(t('Boundary · day pillar · onset · first cycle · stem and branch Ten Gods, raw labels',
      '换日 · 日柱 · 起运 · 首运 · 干支十神原值', '換日 · 日柱 · 起運 · 首運 · 干支十神原值'))
    for (const x of [r.left, r.right]) {
      const d = x.daYun.cycles[0]
      line(x.clock.midnight ? '00:00' : '23:00', x.pillars.split(' ')[2], x.daYun.startDate,
        d.ganZhi, d.stemTenGod, d.branchTenGod)
    }
  },
  blocked() {
    const r = pair('FPX-049', { year: 2023 })
    line('FPX-049', 'America/New_York', '2021-11-07 01:30', r.left.reason)
    for (const x of [r.left, r.right]) line('UTC' + x.clock.offset, x.clock.chartTerms.month, x.clock.atInstant.month)
    line(t('Both offsets resolve. Chart-clock and instant month pillars disagree on each side, so no onset is shown.',
      '两侧的 UTC 时刻都能找到。排盘钟与实际瞬时查到的月柱不符，两侧均不显示起运时点。',
      '兩側的 UTC 時刻都能找到。排盤時鐘與實際瞬時查到的月柱不符，兩側均不顯示起運時點。'))
  },
}
if (ix < 0 || process.argv.length > 4 || (example !== 'all' && !Object.hasOwn(demos, example)))
  throw TypeError('Use en, zh-cn or zh-tw and optionally onset, year, roles, fold, spring, clock, pillars, blocked or all.')
for (const [name, run] of Object.entries(demos)) {
  if (example === 'all' || name === example) { run(); console.log() }
}
line(t('Synthetic calendar examples only. No forecasts.', '合成历法示例，仅供复核。', '合成曆法範例，僅供複核。'),
  'FatePal contributors · OpenFate Engineering · OpenFate · MIT code · CC BY 4.0 data')
