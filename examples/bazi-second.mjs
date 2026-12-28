// MIT · Local examples. Personal input is accepted on stdin only.
import { cases } from '../src/cases.mjs'
import { examples } from '../experiments/window/examples.mjs'
import { baziMinute,baziSecond } from '../src/bazi-second.mjs'

const [language='en',mode='all',flag] = process.argv.slice(2)
const index = ['en','zh-cn','zh-tw'].indexOf(language)
const t = (...labels) => labels[index] ?? labels[0]
const pad = (v) => String(v).padStart(2,'0')
const line = (...v) => console.log(v.join(' · '))
const header = (...v) => console.log('\n' + t(...v))
const offset = (n) => {
  if (n === undefined) return t('No offset supplied','未给偏移','未提供時差')
  const m = Math.abs(Math.round(n*60))
  return 'UTC' + (n < 0 ? '-' : '+') + pad(Math.floor(m/60)) + ':' + pad(m%60)
}
const reasons = {
  AMBIGUOUS_CIVIL_TIME:t('Two occurrences. Check the offset against a separate record.',
    '当地时间重复出现。请用独立记录确认偏移。','當地時間重複出現，請用獨立紀錄確認時差。'),
  NONEXISTENT_CIVIL_TIME:t('This local clock reading was skipped.',
    '当地时钟跳过了这个时间。','當地時鐘跳過了這個時間。'),
  PILLAR_TERM_BOUNDARY_MISMATCH:t('Year or month disagrees with the term table. V2 onset withheld.',
    '年柱或月柱与交节时刻不符，V2 不给起运时点。','年柱或月柱與交節時刻不符，V2 不提供起運時間。'),
  MISSING_TIMEZONE:t('Supply a total offset in hours.','请填写以小时计的总偏移。','請填寫以小時計的總時差。'),
  MISSING_OFFSET:t('Confirm the offset before calculating.','确认偏移后再算。','請確認時差後再算。'),
  OFFSET_MISMATCH:t('Offset not valid for that clock and zone.',
    '所填偏移与当地时刻不符。','所填時差與當地時間不符。'),
  UNSUPPORTED_ZONE_OFFSET:t('The historical offset is outside the supported range or includes seconds.',
    '历史偏移超出范围或含秒。','歷史時差超出範圍或含秒。'),
  TZDB_MISMATCH:t('Time zone database version differs.','时区库版本不符。','時區資料庫版本不符。'),
  INVALID_TIMEZONE:t('The zone or offset could not be resolved.',
    '无法解析时区或偏移。','無法解析時區或時差。'),
}

function display(report) {
  const x = report.input
  const first = report.sample ?? report.samples[0]
  const zoneName = first.source === 'zone' && !first.zone ? '—' : x.timeZone
  line(x.date,x.time,offset(x.offset),zoneName ?? t('Fixed offset','固定偏移','固定時差'),
    x.midnight ? t('Midnight boundary','午夜换日','午夜換日') : t('23:00 boundary','23:00 换日','23:00 換日'))
  if (first.zone) line('tzdb',first.zone.tzdb ?? t('Unknown version','版本未知','版本不明'))
  if (x.solar) console.log(t(
    'True solar time 4.0.2 starts its correction at :00. The V2 interval uses the civil second.',
    '真太阳时组件 4.0.2 从 :00 开始校正，V2 间隔用民用时的实际输入秒。',
    '真太陽時套件 4.0.2 從 :00 開始校正，V2 間隔用民用時間輸入的秒數。'))
  else console.log(t('Civil clock for the pillars.','按民用时排柱。','按民用時間排柱。'))
  if (report.counts) {
    const c = report.counts
    line(t('Seconds with a selected UTC instant','已选定 UTC 的候选秒','已選定 UTC 的候選秒'),c.instants + '/60',
      t('Distinct pillar sets','四柱组合','四柱組合'),c.distinctPillars,
      t('Seconds with a V2 result','V2 可算秒数','V2 可算秒數'),c.calculated + '/60',
      t('Distinct nominal starts','不同名义起运时点','不同名義起運時間'),c.distinctOnsets)
    console.log(t('Ranges include both ends. Counts give no probabilities.',
      '分段含首尾两秒，个数不代表概率。','各段包含首尾兩秒，個數不代表機率。'))
  }
  const samples = report.samples ?? [report.sample]
  const runs = report.runs ?? [{ fromSecond:0,throughSecond:0 }]
  for (const { fromSecond:a,throughSecond:b } of runs) {
    const s = samples[a], last = samples[b], o = s.onset
    const range = (f) => a === b ? f(s) : f(s) + ' → ' + f(last)
    line(a === b ? ':' + pad(s.second) : ':' + pad(a) + '–:' + pad(b),
      s.utc ? range((r) => r.utc) : t('No UTC selected','未选定 UTC','未選定 UTC'))
    if (s.zone?.status === 'fold' && s.zone.occurrence)
      line('  ' + t('Occurrence','出现次序','出現順序'),s.zone.occurrence + '/' + s.zone.candidates.length)
    if (s.pillars) line('  ' + t('Pillar clock','排柱时间','排柱時間'),
      s.clock === last.clock ? s.clock : range((r) => r.clock),Object.values(s.pillars).join(' '))
    if (!o) {
      line('  ' + s.reason,reasons[s.reason] ?? t('Unavailable','无法计算','無法計算'))
      if (s.zone?.candidates.length && !s.utc) {
        for (const [i,c] of s.zone.candidates.entries()) {
          const end = last.zone.candidates[i]
          line('  UTC' + c.offset,a === b || end?.offset !== c.offset ? c.utc : c.utc + ' → ' + end.utc)
        }
      }
      continue
    }
    line('  ' + (o.isForward ? t('Forward','顺排','順排') : t('Reverse','逆排','逆排')),
      s.timing.jieName,s.timing.jieUtc,t('Interval (s)','间隔（秒）','間隔（秒）'),
      range((r) => r.timing.intervalSeconds),t('Remainder (s)','余秒','餘秒'),
      range((r) => r.timing.sourceRemainderSeconds))
    const d = o.startOffset
    line('  ' + t('Symbolic y / mo / d / h','折算年／月／日／时','折算年／月／日／時'),
      [d.years,d.months,d.days,d.hours].join(' / '),t('First cycle','首步大运','首步大運'),o.firstCycle,
      t('Start year / age label','起始年／起岁标签','起始年／起歲標記'),o.startYear + ' / ' + o.startAge)
    line('  ' + t('Nominal local onset','名义当地起运','名義當地起運'),range((r) => r.onset.startDate))
  }
}

const morning = { date:'1995-06-15',time:'09:37',longitude:120,latitude:30,offset:8,
  gender:'female',solar:false,midnight:false }
function fromWindow(id,time,offset) {
  const { zone,from,to,...v } = examples.find((w) => w.id === id).input
  return { ...v,time,timeZone:zone,offset }
}
function fromPair(id,side) {
  const pair = cases.find((p) => p.id === id)
  return { ...pair[side],...(pair.zone && { timeZone:pair.zone }) }
}
const demos = {
  second() {
    header('How can a one-second difference move the onset by almost an hour?',
      '为什么晚出生一秒，名义起运反而早了近一小时？',
      '為什麼晚出生一秒，名義起運反而早了將近一小時？')
    display(baziMinute(morning))
    console.log(t(
      'At :00 the interval is 1,945,440 seconds. At :01 it is 1,945,439. V2 converts each complete 30 seconds into one symbolic hour. The 29-second remainder is set aside. The nominal start moves back by 59 minutes and 59 seconds.',
      ':00 距小暑 1,945,440 秒，:01 距小暑 1,945,439 秒。V2 以 30 秒折算一小时，余下 29 秒不计，名义起运便提前了 59 分 59 秒。',
      ':00 距小暑 1,945,440 秒，:01 距小暑 1,945,439 秒。V2 將 30 秒換算為一小時，剩餘的 29 秒不計，名義起運就提前了 59 分 59 秒。'))
  },
  spring() {
    header('FPW-010 · Which second changes the year and month?',
      'FPW-010 · 立春在哪一秒改变年柱和月柱？','FPW-010 · 立春在哪一秒改變年柱和月柱？')
    display(baziMinute(fromWindow('FPW-010','16:27',8)))
    console.log(t('At :07 the reverse interval is zero. At :37 it reaches 30 seconds, one symbolic hour.',
      ':07 逆排间隔为零。到 :37，30 秒恰好折成一小时。',
      ':07 逆排間隔為零。到 :37，30 秒恰好折成一小時。'))
  },
  solar() {
    header('FPW-010 with solar correction · Which clock carries seconds?',
      'FPW-010 改用真太阳时 · 哪只钟保留输入秒？','FPW-010 改用真太陽時 · 哪個時鐘保留輸入的秒數？')
    display(baziMinute({ ...fromWindow('FPW-010','16:27',8),solar:true }))
    console.log(t('The correction displays 16:13:08 for all 60 candidates. Do not add the birth second again.',
      '60 个候选的校正时间都为 16:13:08。请勿自行再加出生秒。',
      '60 個候選的校正時間都是 16:13:08。請勿自行再加出生秒數。'))
  },
  fold() {
    header('FPX-070 variant · Move the repeated 02:30 to 02:33 in Auckland.',
      'FPX-070 衍生例 · 把奥克兰回拨时的 02:30 改为 02:33。',
      'FPX-070 延伸範例 · 把奧克蘭回撥時的 02:30 改為 02:33。')
    for (const side of ['a','b']) display(baziMinute({ ...fromPair('FPX-070',side),time:'02:33' }))
    console.log(t('At +13 the year label changes between :14 and :15. At +12 both starts fall in 2022. Use separate evidence to identify an occurrence.',
      '+13 时，:14 和 :15 的起始年不同。+12 时，两者都在 2022 年。须靠独立记录判定是哪一次。',
      '+13 時，:14 和 :15 的起始年不同。+12 時，兩者都在 2022 年。須靠獨立紀錄判定是哪一次。'))
  },
  gap() {
    header('New York · What is different about a skipped minute and a repeated one?',
      '纽约 · 跳过的一分钟和重复出现的一分钟有何不同？',
      '紐約 · 跳過的一分鐘和重複出現的一分鐘有何不同？')
    display(baziSecond(fromWindow('FPW-006','02:17:07',-5)))
    const { offset,...v } = fromPair('FPX-049','a')
    display(baziSecond({ ...v,time:'01:30:07' }))
    for (const side of ['a','b']) display(baziSecond({ ...fromPair('FPX-049',side),time:'01:30:07' }))
    console.log(t('The March time has no instant. Both November instants exist, yet neither has a V2 onset.',
      '3 月的时刻不存在。11 月的两个瞬时都真实存在，但 V2 都无法给出起运。',
      '3 月的時間不存在。11 月兩個瞬時都確實存在，但 V2 都無法提供起運時間。'))
  },
  history() {
    header('Kathmandu · Can the available UTC offsets change partway through a minute?',
      '加德满都 · 同一分钟里，可用的 UTC 偏移会变吗？',
      '加德滿都 · 同一分鐘內，可用的 UTC 時差會改變嗎？')
    const x = fromWindow('FPW-009','23:48',5.5)
    display(baziMinute({ ...x,date:'1919-12-31',solar:false }))
    console.log(t('This synthetic check uses the runtime’s zone history. The chart accepts whole-minute offsets only. A candidate with offset seconds remains visible but cannot be selected.',
      '这个合成例使用本机时区库的历史数据。排盘只接受整分钟偏移。含秒的候选仍会列出，但不会用来排盘。',
      '此模擬範例採用本機時區資料庫的歷史資料。排盤只接受整分鐘時差。含秒的候選仍會列出，但不會用來排盤。'))
  },
  leap() {
    header('FPX-001 at :07 · On leap day, which field follows the day boundary?',
      'FPX-001 取第 07 秒 · 闰日哪一项随换日设置改变？',
      'FPX-001 取第 07 秒 · 閏日哪一項隨換日設定改變？')
    for (const side of ['a','b']) display(baziSecond({ ...fromPair('FPX-001',side),time:'23:55:07' }))
    console.log(t('The day pillar changes. UTC and the V2 onset agree.',
      '日柱改变，UTC 与 V2 起运时点相同。','日柱改變，UTC 與 V2 起運時間相同。'))
  },
}

async function readLocal() {
  if (process.stdin.isTTY) throw TypeError()
  const bytes = []
  let size = 0
  for await (const chunk of process.stdin) {
    size += chunk.length
    if (size > 4096) throw RangeError()
    bytes.push(chunk)
  }
  const value = JSON.parse(Buffer.concat(bytes).toString('utf8'))
  return value?.time?.length === 5 ? baziMinute(value) : baziSecond(value)
}

if (index < 0 || process.argv.length > 5 || (flag !== undefined && (flag !== '--json' || mode !== '--stdin')) ||
  (mode !== '--stdin' && mode !== 'all' && !Object.hasOwn(demos,mode))) {
  console.error('node examples/bazi-second.mjs [en|zh-cn|zh-tw] [all|second|spring|solar|fold|gap|history|leap|--stdin [--json]]')
  process.exitCode = 2
} else if (mode === '--stdin') {
  try {
    const result = await readLocal()
    if (flag === '--json') console.log(JSON.stringify(result))
    else display(result)
  } catch (error) {
    const code = /^(?:INVALID_[A-Z_]+|EXPECTED_HH_MM(?:_SS)?)$/.test(error?.code) ? error.code : 'INPUT_OR_ENGINE_ERROR'
    console.error(code,t('Check one local JSON object, Gregorian date, HH:mm or HH:mm:ss and UTC offset.',
      '请核对单条 JSON、公历日期、HH:mm 或 HH:mm:ss 及 UTC 偏移。',
      '請核對單筆 JSON、公曆日期、HH:mm 或 HH:mm:ss 及 UTC 時差。'))
    process.exitCode = 1
  }
} else {
  line(t('Synthetic examples','合成示例','模擬範例'),'@openfate/bazi-engine 2.2.0','DAYUN_SECOND_V2')
  for (const [id,run] of Object.entries(demos)) if (mode === 'all' || mode === id) run()
  header('Chart conventions only. These results cannot identify a birth second or predict events.',
    '结果仅供核对排盘口径，不能据此反推出生秒或预测事件。',
    '結果僅供核對排盤方式，無法據此反推出生秒數或預測事件。')
  line('FatePal contributors','OpenFate Engineering','MIT','CC BY 4.0')
}
