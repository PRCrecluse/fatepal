// SPDX-License-Identifier: MIT
import { readFileSync } from 'node:fs'
import {
  monthsOfYear, solarMonthReport, compareSolarMonths, checkSolarMinute, monthAtInstant, birthDays,
} from './solar-months.mjs'
import { monthlyMarkdown, selectedContext } from './solar-report-format.mjs'
import { solarCalendarFile } from './solar-calendar-file.mjs'

export const locales=Object.freeze('en zh-CN zh-TW ja ko vi id de pt-BR es fr it'.split(' '))
export const help=`FatePal · solar months 1.0.0 · Node 20+ · local, no network
  node src/solar-cli.mjs report INPUT                   All 12 months and the supplied birth data (JSON)
  node src/solar-cli.mjs read INPUT [LANG] [TOPIC]      Private Markdown without the birth date or clock
  node src/solar-cli.mjs calendar INPUT                 Solar year and time zone only (JSON)
  node src/solar-cli.mjs minute INPUT                   One civil minute or second, all UTC offsets
  node src/solar-cli.mjs days INPUT                     Possible day pillars, from the civil clock
  node src/solar-cli.mjs utc 2017-08-07T07:40:00Z       Which month at this UTC instant?
  node src/solar-cli.mjs compare 丁巳 壬寅 壬子          One day pillar and two months (in that order)
  node src/solar-cli.mjs ics 2027 [LANG]                12 public events in UTC (iCalendar)
Use a JSON filename or - for INPUT. A file can contain personal data.
LANG: ${locales.join(' ')}. TOPIC: work (default), talk, time.
See experiments/solar-months/README.md for conventions and examples.`

export function messages(code='en') {
  if(!locales.includes(code))throw new TypeError('INVALID_LANGUAGE')
  const url=new URL('../web/solar-months/i18n/'+code+'.json',import.meta.url)
  return JSON.parse(readFileSync(url,'utf8'))
}
function read(name) {
  if(!name || typeof name!=='string')throw new TypeError('MISSING_INPUT')
  const raw=readFileSync(name==='-'?0:name,'utf8')
  try {return JSON.parse(raw)} catch {throw new TypeError('INVALID_JSON')}
}
export function solarCommand([cmd,...a]){
  if(!cmd||['-h','--help','help'].includes(cmd))return help
  const arities={report:[1],calendar:[1],days:[1],compare:[3],utc:[1],minute:[1],read:[1,2,3],ics:[1,2]}
  if(!Object.hasOwn(arities,cmd)||!arities[cmd].includes(a.length))throw new TypeError('INVALID_ARGUMENTS')
  switch (cmd) {
    case 'ics':{
      if(!/^\d{4}$/.test(a[0]))throw new TypeError('INVALID_YEAR')
      return solarCalendarFile(Number(a[0]),messages(a[1]).terms)
    }
    case 'utc':return monthAtInstant(a[0])
    case 'compare':return compareSolarMonths(...a)
    case 'report':return solarMonthReport(read(a[0]))
    case 'calendar':return monthsOfYear(read(a[0]))
    case 'days':return birthDays(read(a[0]))
    case 'minute':return checkSolarMinute(read(a[0]))
    case 'read':{
      const t=messages(a[1])
      const topic=selectedContext(a[2]??'work')
      return monthlyMarkdown(solarMonthReport(read(a[0])),t,topic)
    }
  }
}
// This wrapper does not echo dates, paths, invalid JSON or raw exception text.
export function printSolar(args) {
  try {
    const answer=solarCommand(args)
    const out=typeof answer==='string'?answer:JSON.stringify(answer,null,2)
    process.stdout.write(out.endsWith('\n')?out:out+'\n')
  } catch(error) {
    const label=error.code || error.message
    console.error(/^[A-Z_]+$/.test(label)?label:'INVALID_INPUT')
    process.exitCode=1
  }
}
