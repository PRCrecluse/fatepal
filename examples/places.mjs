// Nine synthetic walkthroughs. Coordinates are explicit test inputs, not a city geocoder.
import { compare, resolveZone } from '../src/index.mjs'

const examples = [
  ['ja', 'Asia/Tokyo', '2024-02-29', '23:55', 9, 139.6917, 35.6895, { midnight: false }],
  ['ko', 'Asia/Seoul', '2024-02-29', '01:04', 9, 126.978, 37.5665, { solar: true }],
  ['vi', 'Asia/Ho_Chi_Minh', '2024-02-29', '23:22', 7, 106.6297, 10.8231, { time: '23:37' }],
  ['pt-br', 'America/Sao_Paulo', '2019-02-16', '23:30', -2, -46.6333, -23.5505, { offset: -3 }],
  ['es', 'Europe/Madrid', '2024-10-27', '02:30', 2, -3.7038, 40.4168, { offset: 1 }],
  ['fr', 'Europe/Paris', '2024-07-01', '01:34', 2, 2.3522, 48.8566, { solar: true }],
  ['de', 'Europe/Berlin', '2024-02-29', '12:18', 1, 13.405, 52.52, { latitude: 48.2 }],
  ['it', 'Europe/Rome', '2024-02-29', '00:59', 1, 12.4964, 41.9028, { time: '01:00' }],
  ['id', 'Asia/Jakarta', '2024-02-29', '12:09', 7, 106.8456, -6.2088, { longitude: 111 }],
]
function compute([locale, zone, date, time, offset, longitude, latitude, change]) {
  const a = {
    date,
    time,
    offset,
    longitude,
    latitude,
    gender: 'female',
    solar: false,
    midnight: true,
  }
  const b = { ...a, ...change }
  const { status, candidates } = resolveZone(a, zone)
  for (const item of [a, b]) {
    if (!resolveZone(item, zone).candidates.some((c) => c.chartOffset === item.offset))
      throw Error('Check the time-zone database for ' + locale)
  }
  return {
    locale,
    zone,
    synthetic: true,
    guide: 'https://github.com/PRCrecluse/fatepal/blob/main/docs/places/' + locale + '.md',
    attribution: 'https://prcrecluse.github.io/fatepal/attribution.txt',
    clockA: { status, candidates },
    a,
    b,
    ...compare(a, b),
  }
}
const [arg, extra] = process.argv.slice(2)
const key = arg?.toLowerCase()
if ((!key || key === '--list') && !extra) {
  for (const [locale, zone] of examples) console.log(locale + '\t' + zone)
} else if (key === '--all' && !extra) {
  console.log(JSON.stringify(examples.map(compute), null, 2))
} else {
  const row = examples.find((o) => o[0] === key)
  if (!row || extra) {
    console.error('Choose a guide with node examples/places.mjs --list')
    process.exitCode = 1
  } else console.log(JSON.stringify(compute(row), null, 2))
}
