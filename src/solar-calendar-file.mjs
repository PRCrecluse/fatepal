// SPDX-License-Identifier: MIT
// RFC 5545. One zero-duration, transparent event per solar month.
// Only the solar year, twelve term names and a UTC generation stamp are inputs.
import { monthsOfYear } from './solar-months.mjs'

const names = '立春 惊蛰 清明 立夏 芒种 小暑 立秋 白露 寒露 立冬 大雪 小寒'.split(' ')
const text = s => s.replace(/[\\;,]/g,'\\$&')
const compact = s => s.replaceAll('-','').replaceAll(':','')
const encoder = new TextEncoder()
function fold(line) {
  let part='', size=0, out=''
  for (const c of line) {
    const n=encoder.encode(c).length
    if(size+n>75) {
      out+=part+'\r\n'
      part=' '
      size=1
    }
    part+=c
    size+=n
  }
  return out+part+'\r\n'
}

/** Pass a reviewed localization as the second argument, never arbitrary user notes.
 * File import is manual. No invitations, URLs, alarms, descriptions or accounts. */
export function solarCalendarFile(year, labels=names, stamp=new Date().toISOString().slice(0,19)+'Z') {
  if(typeof stamp!=='string'||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(stamp)
    || new Date(stamp).toJSON()!==stamp.slice(0,19)+'.000Z') throw new TypeError('INVALID_STAMP')
  if(!Array.isArray(labels)||labels.length!==12) throw new TypeError('INVALID_NAMES')
  const words=[]
  for(let k=0;k<12;k++) {
    const d=Object.getOwnPropertyDescriptor(labels,k)
    if(typeof d?.value!=='string'||!d.value.trim()||d.value.length>180||
      /[\u0000-\u001f\u007f\u2028\u2029\uD800-\uDFFF]/u.test(d.value)) throw new TypeError('INVALID_NAMES')
    words.push(d.value)
  }
  const rows=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//FatePal//Solar Months 1//EN','CALSCALE:GREGORIAN']
  for(const r of monthsOfYear({year,timeZone:'UTC'}).months) {
    rows.push('BEGIN:VEVENT','UID:jie-'+year+'-'+r.term+'@fatepal.ai',
      'DTSTAMP:'+compact(stamp),'DTSTART:'+compact(r.start.utc),'TRANSP:TRANSPARENT',
      'SUMMARY:'+text(words[r.number-1]+' · '+r.pillar+' · FatePal'),'END:VEVENT')
  }
  rows.push('END:VCALENDAR')
  return rows.map(fold).join('')
}
