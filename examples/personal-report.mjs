// MIT · FatePal contributors. Synthetic fixtures only. Never put birth data in shell arguments.
import { cases } from '../src/cases.mjs'
import { reportTopics } from '../src/personal-report.mjs'
import { springCase, reportWithTerms, markdownWithTerms } from '../src/report-terms.mjs'

const [topic = 'work', language = 'en', id = 'FPX-018', side = 'both', ...extra] = process.argv.slice(2)
const entry = id === springCase.id ? springCase : cases.find((x) => x.id === id)
if (extra.length || !entry || !['a', 'b', 'both'].includes(side) ||
    !['en', 'zh', 'zh-CN', 'zh-TW'].includes(language) ||
    !reportTopics(language).some((x) => x.id === topic)) {
  console.error('node examples/personal-report.mjs [work|connection|rhythm] [en|zh|zh-CN|zh-TW] [FPX-001…FPX-168|FPJ-001] [a|b|both]')
  process.exitCode = 1
} else {
  const input = (key) => ({ ...entry[key], ...(entry.zone && { timeZone: entry.zone }) })
  const left = input(side === 'b' ? 'b' : 'a')
  const right = side === 'both' ? input('b') : undefined
  const report = reportWithTerms({ topic, language, left, right })
  const label = language === 'en' ? 'Synthetic example' : '合成示例'
  const command = ['node examples/personal-report.mjs', topic, language, id, side].join(' ')
  process.stdout.write('> ' + label + ' · `' + command + '`\n\n' + markdownWithTerms(report))
}
