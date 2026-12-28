// Hand-specified controls. No user records, external profiles or sample lookup.
export const topics = [
  ['rollover', '23:00 or midnight', '子初或午夜换日', 'calendar/zi-hour-rollover'],
  ['solar', 'Apparent solar time', '真太阳时校正', 'calendar/mean-apparent-solar-time'],
  ['fold', 'Repeated local time', '回拨时的两个时刻', 'calendar/birth-time-zone-conversion'],
  ['hour', 'Hour branch boundary', '跨过时辰边界', 'bazi-basics/hour-pillar'],
  ['minutes', 'Fifteen minutes later', '相差十五分钟', 'ascendant-birth-time'],
  ['latitude', 'Change in latitude', '改变纬度', 'ascendant-birth-time'],
  ['longitude', 'Change in longitude', '改变经度', 'midheaven-longitude'],
]
const pad = (n) => String(n).padStart(2, '0')
const hhmm = (h, m) => pad(h) + ':' + pad(m)
export const example = {
  date: '2024-02-29',
  time: '23:55',
  gender: 'female',
  longitude: 120,
  latitude: 30.25,
  offset: 8,
  solar: false,
  midnight: true,
}
const leap = ['2024-02-29', '2000-02-29', '2004-02-29', '2020-02-29']
const locations = [
  ['America/New_York', -74.006, 40.7128, -4, -5, '01:30'],
  ['America/Los_Angeles', -118.2437, 34.0522, -7, -8, '01:30'],
  ['Europe/London', -0.1276, 51.5072, 1, 0, '01:30'],
  ['Europe/Berlin', 13.405, 52.52, 2, 1, '02:30'],
  ['Australia/Lord_Howe', 159.08, -31.55, 11, 10.5, '01:45'],
  ['Pacific/Auckland', 174.7633, -36.8485, 13, 12, '02:30'],
]
const dates = [
  ['2021-11-07', '2022-11-06', '2023-11-05', '2024-11-03'],
  ['2021-10-31', '2022-10-30', '2023-10-29', '2024-10-27'],
  ['2021-04-04', '2022-04-03', '2023-04-02', '2024-04-07'],
]
function pair(topic, n) {
  const base = {
    ...example,
    date: leap[n] || 1999 + n + '-' + pad((n % 12) + 1) + '-' + pad((n % 19) + 2),
    gender: n % 2 ? 'male' : 'female',
  }
  let a,
    b,
    zone = null
  switch (topic) {
    case 'rollover':
      a = { ...base, time: hhmm(23, (55 + n * 13) % 60) }
      b = { ...a, midnight: false }
      break
    case 'solar':
      a = {
        ...base,
        longitude: [115, 121.47, 87.62, 104.06, 126.64, 110][n % 6],
        time: hhmm(1 + (n % 12) * 2, n < 12 ? 4 : 32),
      }
      b = { ...a, solar: true }
      break
    case 'fold': {
      const place = Math.floor(n / 4)
      const [tz, longitude, latitude, earlier, later, time] = locations[place]
      zone = tz
      a = {
        ...base,
        date: dates[Math.floor(place / 2)][n % 4],
        time,
        offset: earlier,
        longitude,
        latitude,
      }
      b = { ...a, offset: later }
      break
    }
    case 'hour':
      a = { ...base, time: hhmm(2 * (n % 12), 59) }
      b = { ...a, time: hhmm(2 * (n % 12) + 1, 0) }
      break
    case 'minutes':
      a = { ...base, time: hhmm(n, 22) }
      b = { ...a, time: hhmm(n, 37) }
      break
    case 'latitude':
      a = { ...base, time: hhmm(n, 18), latitude: 10 }
      b = { ...a, latitude: 45 }
      break
    case 'longitude':
      a = { ...base, time: hhmm(n, 9), longitude: 111 }
      b = { ...a, longitude: 126 }
      break
  }
  return { a, b, zone }
}
export const cases = topics.flatMap(([topic, , , path], i) =>
  Array.from({ length: 24 }, (_, n) => ({
    id: 'FPX-' + String(i * 24 + n + 1).padStart(3, '0'),
    topic,
    ...pair(topic, n),
    guide: 'https://fatepal.ai/en/learn/' + path,
  })),
)
