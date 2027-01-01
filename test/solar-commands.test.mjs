// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { help, locales, messages, solarCommand } from '../src/solar-commands.mjs'
import { monthlyMarkdown, reviewId } from '../src/solar-report-format.mjs'
import { dayPillars, monthReading } from '../src/solar-months.mjs'
import { publicCase, recordExample, timeExample } from '../web/solar-months/model.mjs'

const root=new URL('../',import.meta.url)
const fixture=k=>fileURLToPath(new URL('experiments/solar-months/examples/'+k+'.json',root))
const call=(args,input='',alias=false)=>spawnSync(process.execPath,
  [...(alias?['src/cli.mjs','solar']:['src/solar-cli.mjs']),...args],
  {cwd:root,input,encoding:'utf8',timeout:25000})
const success=proc=>{
  assert.equal(proc.status,0,proc.stderr)
  assert.equal(proc.stderr,'')
  return proc.stdout
}
test('Eight commands work offline, including a stdin request and the main CLI entry point',()=>{
  assert.equal(success(call(['--help'])),help+'\n')
  assert.equal(success(call(['--help'],'',true)),help+'\n')
  const one=JSON.stringify(recordExample())
  const a=JSON.parse(success(call(['report','-'],one)))
  const b=JSON.parse(success(call(['report',fixture('leap')],'',true)))
  assert.deepEqual(a,b)
  assert.equal(a.birth.date,'2000-02-29')
  assert.equal(a.readings.length,2)
  assert.equal(a.contrast.filter(x=>x.role).length,12)
  const gd=solarCommand(['calendar',fixture('year')])
  assert.equal(gd.months[0].start.local,'2027-02-04T09:46:18')
  assert(!('birth'in gd))
  const byInput=solarCommand(['report',fixture('supplied')])
  assert.equal(byInput.calendar.months[0].start.local,'2027-02-03T17:46:18')
  assert.equal(byInput.birth.basis,'supplied')
  assert.equal(byInput.readings[0].dayPillar,'丁巳')
  assert.equal(solarCommand(['minute',fixture('fold')]).instants,120)
  assert.equal(solarCommand(['minute',fixture('gap')]).gaps.length,60)
  assert.equal(solarCommand(['days',fixture('dhaka')]).labels,1380)
  assert.equal(solarCommand(['days',fixture('santiago')]).instants,1500)
  const utc=solarCommand(['utc','2017-08-07T07:40:00Z'])
  assert.equal(utc.status,'different')
  assert.deepEqual(solarCommand(['compare','己未','戊戌','己亥']).leftOnly.interactions,['DESTRUCTION'])
  const i=success(call(['ics','2027','zh-TW']))
  assert(i.endsWith('END:VCALENDAR\r\n'))
  assert.equal(i.match(/BEGIN:VEVENT\r\n/g).length,12)
  assert(i.includes('SUMMARY:驚蟄'))
  assert(success(call(['read','-','zh-CN','talk'],one)).includes(messages('zh-CN').role.伤官.talk))
})

test('All 12 editions have complete and distinct documents, questions and calendar labels',()=>{
  const roles=Array.from(new Set(dayPillars.map(p=>monthReading('丁巳',p).role)))
  assert.equal(roles.length,10)
  assert.equal(locales.length,12)
  const shape=v=>typeof v==='string'?v.match(/\{[a-z]+\}/g)?.sort()??[]:Array.isArray(v)?v.map(shape):
    Object.fromEntries(Object.entries(v).map(([k,w])=>[k,shape(w)]))
  const titles=new Set(),tested=new Set()
  const keys=['work','talk','time','test','stem']
  for(const lang of locales){
    const t=messages(lang)
    assert.equal(t.locale,lang)
    assert.deepEqual(shape(t),shape(messages()))
    assert.equal(t.terms.length,12)
    assert.equal(new Set(t.terms).size,12)
    assert.equal(t.faq.length,5)
    assert(t.wall.archive.includes('civil_00')&&t.wall.archive.includes('solar_00'))
    assert.equal(Object.keys(t.pairs).length,6)
    titles.add(t.meta.title)
    const prompts=roles.flatMap(r=>keys.map(k=>t.role[r][k]))
    assert(prompts.every(p=>p.trim().length>=5))
    assert.equal(new Set(prompts).size,50)
    for(const p of prompts)tested.add(p)
    const output=solarCommand(['ics','2027',lang])
    for (const word of t.terms)assert(output.includes('SUMMARY:'+word))
  }
  assert.equal(titles.size,12)
  assert(tested.size>=580)
})

test('Every topic cites its day, visible and hidden evidence while omitting the entered birth fields',()=>{
  const data=solarCommand(['report',fixture('leap')])
  for(const code of locales)for(const k of ['work','talk','time']){
    const lang=messages(code)
    const result=solarCommand(['read',fixture('leap'),code,k])
    assert.equal(result,monthlyMarkdown(data,lang,k))
    assert(!/2000-02-29|Asia\/Shanghai|undefined|\{n\}/.test(result))
    assert(result.includes(lang.role['伤官'][k]))
    assert(result.includes(lang.role['比肩'][k]))
    assert(result.includes(lang.role['伤官'].test))
    assert(result.includes(lang.pairs.DESTRUCTION.question))
    assert.equal(result.match(/pillars\/#FPB-/g).length,24)
    assert.equal(result.includes('/zh-tw/pillars/'),code==='zh-TW')
    assert.equal(result.includes('/zh-cn/pillars/'),code==='zh-CN')
    for(const m of data.calendar.months)assert(result.includes(m.start.utc))
  }
})

test('Review marks are isolated by topic, month and day, and unrecognized values stay out of the Markdown',()=>{
  const t=messages('en')
  const data=solarCommand(['report',fixture('leap')])
  const marks={
    [reviewId(7,'丁巳','talk')]:'no',
    [reviewId(7,'戊午','work')]:'open',
    [reviewId(1,'丁巳','time')]:'yes',
    [reviewId(2,'戊午','talk')]:'private text',
    [reviewId(13,'丁巳','talk')]:'no',
  }
  const output=monthlyMarkdown(data,t,'work',marks)
  assert(!output.includes('private text'))
  const lines=output.split('\n').filter(l=>[t.review.yes,t.review.no,t.review.open].some(v=>l.endsWith(' · '+v)))
  assert.equal(lines.length,3)
  assert(lines[1].includes(t.role['伤官'].talk))
  assert(lines[2].includes(t.role['比肩'].work))
  assert.equal(Object.keys(marks).length,5)
})

test('Only public sample identifiers resolve, no query or arbitrary hash is loaded',()=>{
  for(const key of ['leap','dhaka','santiago','apia'])assert.equal(publicCase('#'+key).kind,'record')
  for(const key of ['liqiu','qingming','ny','gap'])assert.equal(publicCase('#'+key).kind,'minute')
  for(const key of ['#constructor','#__proto__','#ny=01:00','#leap?date=1901-01-01','#LEAP','#date'])assert.equal(publicCase(key),undefined)
  const sample=JSON.stringify({...timeExample('liqiu'),time:'15:40:01'})
  const exact=JSON.parse(success(call(['minute','-'],sample)))
  assert.equal(exact.instants,1)
  assert.equal(exact.occurrences[0].runs[0].table.pillar,'戊申')
})

test('Invalid input returns a short code without echoing private data or filenames',()=>{
  for(const [args,input,code] of [
    [['read','-','../secret-path'],'{}','INVALID_LANGUAGE'],
    [['read','-','en','sensitive'],'{}','INVALID_TOPIC'],
    [['report','-'],'{"date":"private"','INVALID_JSON'],
    [['report','-'],'{"name":"private"}','INVALID_FIELDS'],
    [['days','-'],'{"date":"2011-12-30","timeZone":"Pacific/Apia"}','MISSING_DATE'],
    [['days','-'],JSON.stringify(timeExample('gap')),'MISSING_TIME'],
    [['minute','missing-private-input.json'],'','ENOENT'],
    [['constructor','private'],'','INVALID_ARGUMENTS'],
    [['compare','甲子','己巳','乙寅'],'','INVALID_PILLAR'],
    [['ics','20','ja'],'','INVALID_YEAR'],
  ]){
    const p=call(args,input)
    assert.equal(p.status,1)
    assert.equal(p.stdout,'')
    assert.equal(p.stderr,code+'\n')
  }
})
