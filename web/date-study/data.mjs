// MIT. All presets are synthetic. Never read input from a URL or storage.
import { compareDateStudies, dateStudy } from '../../src/date-study.mjs'
import { languageLabels } from '../../src/date-study-text.mjs'
import { resolveCivilTime } from '../../src/index.mjs'
import { transitBodies, natalPoints, transitAngles } from '../../src/transit-aspects.mjs'

export const languages = ['en', 'zh-CN', 'zh-TW']
export const prefixes = ['', 'zh-cn/', 'zh-tw/']
export const labels = ['English', '简体中文', '繁體中文']
export const routes = ['luck-cycle', 'ziwei-timing', 'transit-aspects']
export const choices = {
  transit: transitBodies,
  natal: natalPoints,
  aspect: Object.keys(transitAngles),
}
export const esc = (x) =>
  String(x)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
export const offLabel = (n) => {
  const m = Math.abs(Math.round(60 * n))
  return (
    (n < 0 ? '-' : '+') +
    String(Math.floor(m / 60)).padStart(2, '0') +
    ':' +
    String(m % 60).padStart(2, '0')
  )
}
export function words(lang) {
  const base = languageLabels(lang)
  const { t } = base
  return {
    ...base,
    lang,
    title: t('Two birth times, one date', '同一天，两种出生时间', '同一天，兩個出生時間'),
    meta: t(
      'Compare BaZi luck cycles, Zi Wei monthly palaces and transit aspects',
      '八字起运、紫微流月与西占行运对照',
      '八字起運、紫微流月與西占行運對照',
    ),
    description: t(
      'Choose a date. Compare when a BaZi cycle starts, where the Zi Wei month begins and how a transit approaches a natal point.',
      '选一个日期，对比两张盘的大运是否开始、流月命宫落在哪里，以及行运星是否正在接近本命相位。',
      '選一個日期，比對兩張命盤是否已起運、流月命宮落在哪裡，以及行運星是否正接近本命相位。',
    ),
    own: t('Your settings', '自定条件', '自訂條件'),
    sample: t('Worked example', '合成示例', '模擬範例'),
    try: t('Load example', '载入示例', '載入範例'),
    submit: t('Compare charts', '查看对照', '查看對照'),
    run: t('Read one chart', '查看单盘', '查看單盤'),
    birth: t('Birth date', '出生日期', '出生日期'),
    sex: t('Cycle direction input', '顺逆排运依据', '順逆排運依據'),
    target: t('Target date', '查询日期', '查詢日期'),
    time: t('Target time', '查询时间', '查詢時間'),
    tools: [
      t('BaZi luck cycles', '八字大运', '八字大運'),
      t('Zi Wei layers', '紫微流月', '紫微流月'),
      t('Transit aspects', '西占行运', '西占行運'),
    ],
    issues: {
      date: t(
        'Use a valid Gregorian date from 1901 to 2098.',
        '请填写 1901 至 2098 年间的有效公历日期。',
        '請填寫 1901 至 2098 年間有效的西曆日期。',
      ),
      time: t(
        'Use a known hour and minute. Enter optional seconds only on the target clock.',
        '请填写已知的时和分。只有查询时间可选填秒。',
        '請填寫確定的時與分。只有查詢時間可選填秒數。',
      ),
      offset: t(
        'Enter the UTC offset in ±HH:mm from −12:00 to +14:00. Use +00:00 for UTC.',
        '请按 ±HH:mm 填写 UTC 偏移，范围为 −12:00 至 +14:00。零时区填 +00:00。',
        '請用 ±HH:mm 填寫 UTC 時差，範圍為 −12:00 到 +14:00。零時區填 +00:00。',
      ),
      place: t(
        'Check longitude (−180 to 180) and latitude (strictly between −90 and 90).',
        '请核对经度（−180 至 180）和纬度（大于 −90 且小于 90）。',
        '請核對經度（−180 到 180）和緯度（大於 −90 且小於 90）。',
      ),
      zone: t(
        'Check the IANA zone name. This browser must recognise it.',
        '请核对 IANA 时区名，需当前浏览器支持。',
        '請確認這個瀏覽器支援所填的 IANA 時區名稱。',
      ),
      gap: t(
        'This time did not occur in the selected zone. Check the record.',
        '这个时间在所填时区不存在，请核对记录。',
        '此時間在該時區不存在，請核對紀錄。',
      ),
      mismatch: t(
        'That UTC offset does not match this local time. Check the date, zone and any clock change.',
        'UTC 偏移与当地时间不符，请核对日期、时区和拨钟记录。',
        'UTC 時差與當地時間不符，請核對日期、時區和調整時鐘的紀錄。',
      ),
      orb: t(
        'Choose an orb between 0° and 12°.',
        '请将容许度设在 0° 至 12° 之间。',
        '請將容許度設在 0° 到 12° 之間。',
      ),
      invalid: t(
        'Could not verify these settings. Check the coordinates and clock choices.',
        '暂时无法核实这些条件，请检查经纬度和计时口径。',
        '無法核實這組條件，請檢查經緯度和計時方式。',
      ),
    },
    samples: [
      t('Two dates of onset', '同年起运，日期不同', '同年起運，日期不同'),
      t('The minute of Li Chun', '立春交节的那一分钟', '立春交節的那一分鐘'),
      t('Day 15 of a leap month', '闰六月十五', '閏六月十五'),
      t('One second at 6°', '六度边界的一秒', '六度邊界的一秒'),
      t('The repeated hour in New York', '纽约重复的一小时', '紐約重複的一小時'),
      t('When onset is unavailable', '无法核实起运时点', '無法核實起運時點'),
    ],
  }
}
const initial = {
  date: '1995-06-15',
  a: '09:37',
  b: '13:37',
  offsetA: '+08:00',
  offsetB: '+08:00',
  zone: '',
  gender: 'female',
  longitude: '120',
  latitude: '30',
  solar: false,
  midnight: false,
  dual: true,
  targetDate: '2002-12-01',
  targetTime: '13:00:00',
  offset: '+08:00',
  targetZone: '',
  transit: 'Sun',
  natal: 'Jupiter',
  aspect: 'conjunction',
  orb: '6',
}
const patches = [
  {},
  { targetDate: '2024-02-04', targetTime: '16:27' },
  { targetDate: '2025-08-08', targetTime: '12:00' },
  {
    targetDate: '2024-03-20',
    targetTime: '12:08:50',
    natal: 'Saturn',
    offset: '+00:00',
    dual: false,
  },
  {
    targetDate: '2021-11-07',
    targetTime: '01:30',
    targetZone: 'America/New_York',
    offset: '-04:00',
    transit: 'Moon',
    natal: 'Saturn',
    aspect: '',
    dual: false,
  },
  {
    date: '2021-11-07',
    a: '01:30',
    b: '01:30',
    zone: 'America/New_York',
    offsetA: '-04:00',
    offsetB: '-05:00',
    longitude: '-74.006',
    latitude: '40.7128',
    midnight: true,
    targetDate: '2022-01-01',
    targetTime: '12:00',
    offset: '-05:00',
    targetZone: 'America/New_York',
    aspect: '',
  },
]
export function preset(i = 0) {
  if (!Number.isInteger(i) || i < 0 || i >= patches.length) throw RangeError('Unknown example.')
  return { ...initial, ...patches[i] }
}
export class EntryError extends Error {
  constructor(field, key = 'invalid') {
    super(key)
    this.field = field
    this.key = key
  }
}
function check(ok, field, key) {
  if (!ok) throw new EntryError(field, key)
}
function calendar(v, key) {
  const d = v[key]
  check(
    /^(19|20)\d\d-\d\d-\d\d$/.test(d) &&
      d >= '1901-01-01' &&
      d <= '2098-12-31' &&
      new Date(d + 'T00:00:00Z').toJSON()?.slice(0, 10) === d,
    key,
    'date',
  )
  return d
}
function coordinate(v, key) {
  const x = v[key].trim(),
    n = Number(x)
  check(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(x), key, key === 'orb' ? 'orb' : 'place')
  check(
    key === 'orb' ? n >= 0 && n <= 12 : key === 'latitude' ? Math.abs(n) < 90 : Math.abs(n) <= 180,
    key,
    key === 'orb' ? 'orb' : 'place',
  )
  return n
}
function instant(v, d, t, o, z) {
  const date = calendar(v, d),
    time = v[t].trim()
  check(
    /^([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(time) &&
      (t === 'targetTime' || time.length === 5),
    t,
    'time',
  )
  const value = v[o].trim().replace('−', '-')
  check(/^[-+]\d\d:[0-5]\d$/.test(value) && value !== '-00:00', o, 'offset')
  const raw =
    (value[0] === '-' ? -1 : 1) * (Number(value.slice(1, 3)) * 60 + Number(value.slice(-2)))
  check(raw >= -720 && raw <= 840, o, 'offset')
  const timeZone = v[z].trim()
  if (timeZone) {
    check(
      timeZone.length <= 96 && /^(?:UTC|[A-Za-z_]+(?:\/[A-Za-z0-9_+-]+)+)$/.test(timeZone),
      z,
      'zone',
    )
    let result
    try {
      result = resolveCivilTime({ local: date + 'T' + time, timeZone })
    } catch {
      throw new EntryError(z, 'zone')
    }
    check(result.status !== 'gap', t, 'gap')
    check(
      result.candidates.some((x) => x.offsetSeconds === raw * 60),
      o,
      'mismatch',
    )
  }
  return { date, time, offset: raw / 60, ...(timeZone ? { timeZone } : {}) }
}
export function evaluate(v) {
  const common = {
    gender: v.gender,
    longitude: coordinate(v, 'longitude'),
    latitude: coordinate(v, 'latitude'),
    solar: v.solar,
    midnight: v.midnight,
  }
  check(['female', 'male'].includes(v.gender), 'gender')
  for (const k of ['dual', 'solar', 'midnight']) check(typeof v[k] === 'boolean', k)
  const left = { ...common, ...instant(v, 'date', 'a', 'offsetA', 'zone') }
  const right = v.dual ? { ...common, ...instant(v, 'date', 'b', 'offsetB', 'zone') } : null
  for (const [k, list] of Object.entries(choices))
    check((k === 'aspect' && v[k] === '') || list.includes(v[k]), k)
  const target = {
    ...instant(v, 'targetDate', 'targetTime', 'offset', 'targetZone'),
    transit: v.transit,
    natal: v.natal,
    orb: coordinate(v, 'orb'),
    ...(v.aspect ? { aspect: v.aspect } : {}),
  }
  const opt = { includeClocks: true }
  const data = right ? compareDateStudies(left, right, target, opt) : dateStudy(left, target, opt)
  return { left, right, target, data }
}
export function shift(v, seconds) {
  if (![-86400, -60, -1, 1, 60, 86400].includes(seconds)) throw RangeError('Unknown step.')
  const { date, time } = instant(v, 'targetDate', 'targetTime', 'offset', 'targetZone')
  const at = Date.parse(date + 'T' + time + (time.length === 5 ? ':00' : '') + 'Z')
  const wall = new Date(at + seconds * 1000).toISOString()
  return {
    ...v,
    targetDate: wall.slice(0, 10),
    targetTime: wall.slice(11, Math.abs(seconds) === 1 || time.length > 5 ? 19 : 16),
  }
}
