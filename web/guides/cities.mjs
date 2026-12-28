// Every row describes one of the synthetic calculations in README.<language>.md.
// The date and time are the recorded local values, before correction.
import { chart, resolveZone, offsetText } from '../../src/index.mjs'
import { relationshipReading } from '../../src/relationship.mjs'

export const languages = {
  en: 'English',
  'zh-CN': '简体中文',
  'zh-TW': '繁體中文',
  ja: '日本語',
  ko: '한국어',
  vi: 'Tiếng Việt',
  id: 'Bahasa Indonesia',
  de: 'Deutsch',
  'pt-BR': 'Português (Brasil)',
  es: 'Español',
  fr: 'Français',
  it: 'Italiano',
}

const city = (name, zone, date, latitude, longitude, choices) => ({
  name,
  zone,
  date,
  latitude,
  longitude,
  choices,
})
const data = {
  ja: city('札幌', 'Asia/Tokyo', '2024-11-03', 43.06, 141.35, [
    ['22:35 · 標準時', '22:35', 9],
    ['22:35 · 真太陽時', '22:35', 9, true],
    ['23:35 · 標準時', '23:35', 9],
    ['23:35 · 真太陽時', '23:35', 9, true],
  ]),
  ko: city('부산', 'Asia/Seoul', '2024-03-01', 35.18, 129.08, [
    ['한국 표준시', '00:12', 9],
    ['진태양시', '00:12', 9, true],
  ]),
  vi: city(
    'TP.HCM',
    'Asia/Ho_Chi_Minh',
    '2024-02-29',
    10.8231,
    106.6297,
    ['23:24', '23:25', '23:26'].map((time) => [time, time, 7]),
  ),
  id: city('Jakarta', 'Asia/Jakarta', '2024-02-29', -6.2088, 106.8456, [
    ['A · WIB', '12:50', 7],
    ['A · Matahari', '12:50', 7, true],
    ['B · WIB', '12:50', 7, false, true, 111],
    ['B · Matahari', '12:50', 7, true, true, 111],
  ]),
  de: city('Berlin', 'Europe/Berlin', '2025-10-26', 52.52, 13.405, [
    ['UTC+02 · Ortszeit', '02:55', 2],
    ['UTC+01 · Ortszeit', '02:55', 1],
    ['UTC+02 · Sonnenzeit', '02:55', 2, true],
    ['UTC+01 · Sonnenzeit', '02:55', 1, true],
  ]),
  'pt-BR': city('Cuiabá', 'America/Cuiaba', '2019-02-16', -15.6, -56.1, [
    ['Primeira · UTC−03', '23:30', -3],
    ['Segunda · UTC−04', '23:30', -4],
  ]),
  es: city('Las Palmas', 'Atlantic/Canary', '2024-03-31', 28.12, -15.43, [
    ['00:59', '00:59', 0],
    ['01:30 · Sin candidato', '01:30', null],
    ['02:00', '02:00', 1],
  ]),
  fr: city('Brest', 'Europe/Paris', '2024-07-01', 48.39, -4.49, [
    ['Civile · 0 h', '02:05', 2],
    ['Solaire · 0 h', '02:05', 2, true],
    ['Solaire · 23 h', '02:05', 2, true, false],
  ]),
  it: city('Napoli', 'Europe/Rome', '2024-03-02', 40.85, 14.27, [
    ['Ora ignota', null, null],
    ['00:00 · 0 h', '00:00', 1],
    ['23:50 · 0 h', '23:50', 1],
    ['23:50 · 23 h', '23:50', 1, false, false],
  ]),
}
export const guideLanguages = Object.keys(data)
export const file = (lang) => (lang === 'en' ? 'README.md' : 'README.' + lang + '.md')
export const route = (lang) => lang.toLowerCase() + '/guides/'

export function example(lang) {
  const { name, zone, date, latitude, longitude, choices } = data[lang]
  const rows = choices.map(
    ([label, time, offset, solar = false, midnight = true, east = longitude]) => {
      const base = { date, gender: 'female' }
      if (time === null) {
        const item = relationshipReading(base)
        if (item.status !== 'unknown-hour') throw Error('Expected a missing hour')
        return { label, local: date, status: item.status, rule: item.rule.ruleId, input: base }
      }
      const local = date + 'T' + time
      const result = resolveZone({ date, time }, zone)
      if (offset === null) {
        if (result.status !== 'gap' || result.candidates.length)
          throw Error('Expected a skipped minute')
        return { label, local, status: result.status, input: { date, time, zone } }
      }
      const resolved = result.candidates.find((c) => c.chartOffset === offset)
      if (!resolved) throw Error('Check the zone offset at ' + name + ' ' + local)
      const input = { ...base, time, offset, longitude: east, latitude, solar, midnight }
      const { summary } = chart(input)
      const {
        instant,
        baziClock,
        ziweiClock,
        day,
        hour,
        ziweiDate,
        lifeBranch,
        ascendant,
        midheaven,
        ascendantSign,
      } = summary
      if (Date.parse(instant) !== Date.parse(resolved.utc)) throw Error('Instant disagreement')
      const rule = relationshipReading(input).rule.ruleId
      return {
        label,
        local,
        status: result.status,
        offset: offsetText(offset),
        instant,
        baziClock,
        ziweiClock,
        day,
        hour,
        ziweiDate,
        lifeBranch,
        ascendant,
        ascendantSign,
        midheaven,
        rule,
        input,
      }
    },
  )
  return { language: lang, name, zone, date, rows }
}
