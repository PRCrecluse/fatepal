// The same target for two entirely synthetic charts.
import { compareDateStudies } from '../src/date-study.mjs'
import { studyText } from '../src/date-study-text.mjs'
const shared = {
  date: '1995-06-15',
  offset: 8,
  gender: 'female',
  longitude: 120,
  latitude: 30,
  solar: false,
  midnight: false,
}
const left = { ...shared, time: '09:37' }
const right = { ...shared, time: '13:37' }
const target = {
  date: '2002-12-01',
  time: '13:00:00',
  offset: 8,
  transit: 'Sun',
  natal: 'Jupiter',
  aspect: 'conjunction',
  orb: 6,
}

const language = process.argv[2] ?? 'en'
if (!['en', 'zh-CN', 'zh-TW', '--json'].includes(language) || process.argv.length > 3) {
  console.error('Choose en, zh-CN, zh-TW or --json.')
  process.exitCode = 2
} else {
  const pair = compareDateStudies(left, right, target, { includeClocks: true })
  process.stdout.write(
    language === '--json' ? JSON.stringify(pair, null, 2) + '\n' : studyText(pair, language),
  )
}
