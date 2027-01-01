import assert from 'node:assert/strict'
import test from 'node:test'
import { solarCalendarFile } from '../src/solar-calendar-file.mjs'
import { monthsOfYear } from '../src/solar-months.mjs'
const stamp='2026-12-30T22:30:11Z'
test('Every calendar entry keeps the UTC term instant, including January of the following year',()=>{
  const unique=new Set()
  for(let year=1901;year<=2098;year++){
    const ics=solarCalendarFile(year,undefined,stamp)
    const lines=ics.split('\r\n')
    const starts=lines.filter(x=>x.startsWith('DTSTART:'))
    assert.equal(starts.length,12)
    assert.deepEqual(starts,monthsOfYear({year,timeZone:'UTC'}).months.map(m=>'DTSTART:'+m.start.utc.replace(/[-:]/g,'')))
    assert.equal(lines.filter(x=>x==='DTSTAMP:20261230T223011Z').length,12)
    assert.equal(lines.filter(x=>x==='TRANSP:TRANSPARENT').length,12)
    for(const line of lines.filter(x=>x.startsWith('UID:')))unique.add(line)
    assert(ics.endsWith('END:VCALENDAR\r\n'))
    assert(!/(ATTENDEE|DESCRIPTION|ALARM|URL|METHOD|ORGANIZER|DTEND|LOCATION)[:;]/.test(ics))
  }
  assert.equal(unique.size,2376)
})
test('iCalendar folds on UTF-8 boundaries and protects text fields',()=>{
  const title='💡 立秋 · É, \\; 목요일 '.repeat(5)
  const file=solarCalendarFile(2027,Array(12).fill(title),stamp)
  for(const l of file.split('\r\n'))assert(Buffer.byteLength(l)<=75)
  const unfolded=file.replaceAll('\r\n ','')
  assert(unfolded.includes('SUMMARY:'+title.replaceAll('\\','\\\\').replaceAll(',','\\,').replaceAll(';','\\;')+' · 壬寅'))
  assert(!unfolded.includes('�'))
  for(const bad of ['x\nBEGIN:VALARM','x\r\nURL:example','x\u0000','\uD801','  ']) {
    assert.throws(()=>solarCalendarFile(2027,Array(12).fill(bad),stamp),/INVALID_NAMES/)
  }
  assert.throws(()=>solarCalendarFile(2027,Array(12)),/INVALID_NAMES/)
  assert.throws(()=>solarCalendarFile(2027,undefined,'2027-02-29T14:14:14Z'),/INVALID_STAMP/)
})
