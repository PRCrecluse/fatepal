// Recompute the public city-guide settings. All records are synthetic.
import { pathToFileURL } from 'node:url'
import { chart } from '../src/index.mjs'
import { example, guideLanguages, route } from '../web/guides/cities.mjs'

const stems = '甲乙丙丁戊己庚辛壬癸'
const branches = '子丑寅卯辰巳午未申酉戌亥'
const initial = '甲丙戊庚壬甲丙戊庚壬'

// The text-only check has the printed day stem, but no date or time.
// It starts at Zi and moves once per double hour.
export function hourFromPrintedDay(dayStem, hourBranch) {
  const d = stems.indexOf(dayStem)
  const h = branches.indexOf(hourBranch)
  if (dayStem?.length !== 1 || hourBranch?.length !== 1 || d < 0 || h < 0)
    throw new RangeError('Expected a day stem and an hour branch')
  return stems[(stems.indexOf(initial[d]) + h) % 10] + hourBranch
}

export function cityPillars() {
  return guideLanguages.flatMap((language) => {
    const { name, zone, rows } = example(language)
    return rows.map((row, i) => {
      const id = language.toLowerCase() + '-' + (i + 1)
      const guide = 'https://prcrecluse.github.io/fatepal/' + route(language) + '#step-' + (i + 1)
      const base = {
        id, language, city: name, zone, guide, label: row.label,
        local: row.local, status: row.status, input: row.input,
      }
      if (row.status === 'gap' || row.status === 'unknown-hour')
        return { ...base, pillars: null, printedDayHour: null, comparison: 'skipped' }
      const { summary } = chart(row.input)
      const { instant, baziClock, pillars, day, hour } = summary
      if (day !== row.day || hour !== row.hour || baziClock !== row.baziClock)
        throw new Error('Guide output changed for ' + id)
      const printedDayHour = hourFromPrintedDay(day[0], hour[1])
      return {
        ...base, instant, baziClock, pillars, printedDayHour,
        comparison: printedDayHour === hour ? 'match' : 'review',
      }
    })
  })
}

export const asJsonLines = () => cityPillars().map((row) => JSON.stringify(row)).join('\n') + '\n'

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  process.stdout.write(asJsonLines())
