// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { build } from 'esbuild'
import { locales, prefix } from '../web/datasets/model.mjs'
import { monthsOfYear, checkSolarMinute, birthDays } from '../src/solar-months.mjs'
import { pillarText, roleText, branchText, proofText } from '../src/solar-report-format.mjs'
import { messages } from '../src/solar-commands.mjs'
import { firstView, publicDates, publicTimes, escapeText as h, pageRoot, pad,
  recordExample, timeExample, f, pillarBase } from '../web/solar-months/model.mjs'
import { minuteView, minuteForm, recordForm, reportView, roleUrl } from '../web/solar-months/view.mjs'

const here=new URL('../web/solar-months/',import.meta.url)
const study=new URL('../experiments/solar-months/',import.meta.url)
const outDir='solar-months/'
const pageCode=k=>prefix(k)+outDir
const base=pageRoot+outDir
const version='1.0.0'
const edition='solar-months-v'+version
const repo='https://github.com/PRCrecluse/fatepal'
const tagged=repo+'/tree/'+edition
const work=tagged+'/experiments/solar-months'
const download=repo+'/releases/download/'+edition+'/FatePal-Solar-Months-'
const offlineZip=download+version+'.zip'
const dataZip=download+'Data-'+version+'.zip'
const cc='https://creativecommons.org/licenses/by/4.0/'
const home='https://fatepal.ai/'
const sky='https://rhodesmill.org/skyfield/time.html'
const hko='https://www.hko.gov.hk/en/gts/'
const official=key=>home+(key==='zh-CN'?'':key.toLowerCase()+'/')
const file=name=>readFileSync(new URL(name,study))
const names=['boundaries.csv','skyfield.csv','minute-changes.csv','summary.json','audit.json','observatory.json','recheck.csv','recheck.json']
const hex=x=>createHash('sha256').update(x).digest('hex')
const hash=x=>"'sha256-"+createHash('sha256').update(x,'utf8').digest('base64')+"'"
const safe=x=>JSON.stringify(x).replaceAll('<','\\u003c')
const title=t=>t.meta.title+' · FatePal'
const all=locales.map(({code,L})=>({code,name:L.language,path:pageCode(code),url:pageRoot+pageCode(code),t:messages(code)}))
const example=firstView()
const hashlist=names.map(n=>hex(file(n))+'  '+n+'\n').join('')
const calendars=['Asia/Hong_Kong','America/Los_Angeles'].map(timeZone=>monthsOfYear({year:2027,timeZone}))
const [hk,la]=calendars.map(c=>c.months[0])
assert.equal(hk.start.utc,la.start.utc)
assert.equal(hk.start.local,'2027-02-04T09:46:18')
assert.equal(la.start.local,'2027-02-03T17:46:18')
const checked=JSON.parse(file('summary.json'))
assert.deepEqual([checked.table,checked.reference,checked.changedMinute,checked.roundedMinute],[2377,961,18,19])
const zoneLink='https://www.iana.org/time-zones'
const links=({code,t,url},isKit=false)=>{
  const files=isKit?'data/':base
  const l=t.links,v=official(code)
  const path=pageRoot+prefix(code)
  const legacy=['en','zh-CN','zh-TW'].includes(code)
  return {
    related:[
      [l.official,v+'learn/calendar/jie-and-zhongqi'],
      [l.daylight,v+'learn/calendar/zi-hour-rollover'],
      [l.zone,v+'learn/calendar/birth-time-zone-conversion'],
      [l.shift,path+'repeated-time/'],
      [l.report+(legacy?'':' (English)'),(legacy?path:pageRoot)+'personal-report/'],
      [l.data,path+'datasets/'],
    ],
    dataset:[
      [t.badge.download+' · Parquet · ZIP',dataZip],
      ['Hugging Face Datasets · 70,177',work+'/data'],
      [l.table,files+'boundaries.csv'],
      [l.seconds,files+'minute-changes.csv'],
      ['Skyfield · 961',files+'skyfield.csv'],
      ['UTC · JSON',files+'summary.json'],
      [l.studies+' · JSON',files+'audit.json'],
      [l.examples+' · JSON',files+'observatory.json'],
      [t.wall.rows,files+'recheck.csv'],
      ['FPX-049 · FPX-053 · JSON',files+'recheck.json'],
      ['SHA-256',files+'SHA256SUMS'],
    ],
    sources:[
      [l.examples+' · 24',hko+'time/24solarterms.htm'],
      [l.examples+' · 2017-08',hko+'astron2017/files/2017cal08.pdf'],
      [l.examples+' · 2027-04',hko+'astron2027/files/2027cal04.pdf'],
      [l.examples+' · 2027-02',hko+'astron2027/files/2027cal02.pdf'],
      ['Skyfield',sky],
      ['IANA · '+l.switches,zoneLink],
      ['iCalendar · RFC 5545','https://www.rfc-editor.org/info/rfc5545/'],
      ['lunar-javascript · 1.7.7','https://github.com/6tail/lunar-javascript/tree/eecd5d12c8221b82ce574dc2bad2d7aefcb46e56'],
      ['OpenFate · BaZi 2.2.0','https://github.com/openfate-ai/bazi-engine/tree/185d5177e1c4403110de3fc3e3b1d46e50220309'],
    ],
    code:[
      [t.badge.download+' · '+t.badge.calendar+' · ZIP',offlineZip],
      [l.source,tagged+'/src'],
      [l.code,work],
      [l.offsets,repo+'/blob/'+edition+'/experiments/solar-months/zonecheck.py'],
      [l.rights,repo+'/blob/'+edition+'/experiments/solar-months/NOTICE.md'],
      ['MIT',repo+'/blob/'+edition+'/LICENSE'],
      ['CC BY 4.0',cc],
      [l.mirror,isKit?code+'.md':url+'index.md'],
    ],
  }
}
const cmd=lang=>[
  'node src/solar-cli.mjs minute experiments/solar-months/examples/liqiu.json',
  'node src/solar-cli.mjs read experiments/solar-months/examples/leap.json '+lang+' work',
  'node src/solar-cli.mjs compare 丁巳 壬寅 壬子',
  'node src/solar-cli.mjs ics 2027 '+lang+' > 2027.ics',
].join('\n')
const archived=code=>pageRoot+prefix(code)+'repeated-time/#repeat=FPX-049-0130-civil_00'
const crossline='#rows-121'
const slices=file('recheck.csv').toString('utf8').split('\n').slice(121,125).map((line,i)=>{
  const [id,local,side,profile,utc,used,original,wall,instant,reference,,,before,after,row]=line.split(',')
  assert.deepEqual([id,local,+row,original,wall,instant,reference],
    ['FPX-049','01:30',121+i,'戊戌','戊戌','己亥','己亥'])
  return {row,side,profile,utc:utc.slice(11,19),clock:used.slice(11,19),wall,instant,before,after}
})
const rowValues=x=>[x.row+' · '+x.side,x.profile,x.utc,x.clock,x.wall,x.instant]
const rowHeads=t=>['CSV','FPX-049','UTC',t.wall.clock,t.wall.direct,t.wall.instant]
const fourRows=t=>`<div id="rows-121"><h4>recheck.csv · 121–124</h4>
  <div class="clock-rows">${list(slices,x=>`<div>
    <b>${x.row} · ${x.side}</b><code>${x.profile}</code>
    <span>UTC <time>${x.utc}</time></span>
    <span>${t.wall.clock} <time>${x.clock}</time></span>
    <span>${x.wall} → ${x.instant}</span>
  </div>`)}</div>
  <p>${t.wall.archive}</p></div>`
const publicFAQ=['liqiu','qingming','compare','dhaka','leap']
const info=({t,url,code})=>{
  const author={'@type':'Organization',name:'FatePal',url:home}
  const dataID=base+'#data'
  const common={name:title(t),inLanguage:code,url,description:t.meta.description,isAccessibleForFree:true}
  const questions=t.faq.map(({q,a},i)=>({
    '@type':'Question','@id':url+'#q'+(i+1),name:q,acceptedAnswer:{'@type':'Answer',text:a},
  }))
  questions.push({'@type':'Question','@id':url+'#FPX-049',name:t.wall.question,
    acceptedAnswer:{'@type':'Answer',text:[t.wall.example,t.wall.effect,t.wall.count].join(' ')}})
  return {'@context':'https://schema.org','@graph':[
    {'@type':'WebPage','@id':url+'#page',...common,mainEntity:{'@id':url+'#app'},
      publisher:author,about:{'@id':dataID},hasPart:questions},
    {'@type':'WebApplication','@id':url+'#app',...common,author,softwareVersion:version,
      applicationCategory:'EducationalApplication',operatingSystem:'Any',license:repo+'/blob/'+edition+'/LICENSE',
      featureList:[t.event.export,t.minute.title,t.compare.title,t.form.calendar,t.form.given]},
    {'@type':'SoftwareSourceCode','@id':url+'#implementation',name:'FatePal Solar Months',
      codeRepository:repo,programmingLanguage:'JavaScript',version,author,targetProduct:{'@id':url+'#app'},
      license:repo+'/blob/'+edition+'/LICENSE',url:work},
    {'@type':'Dataset','@id':dataID,name:'FatePal BaZi Solar Month Boundaries',
      description:all[0].t.how.basis+' '+all[0].t.how.check+' '+all[0].t.how.accuracy,
      inLanguage:['en','zh-Hans'],url:dataID,version,creator:author,license:cc,isAccessibleForFree:true,
      temporalCoverage:'1901-02-04/2099-02-03',
      distribution:names.map(n=>({'@type':'DataDownload',contentUrl:base+n,
        name:n,encodingFormat:n.endsWith('.csv')?'text/csv':'application/json'})).concat([
          {'@type':'DataDownload',contentUrl:dataZip,name:'FatePal Solar Months · Parquet',encodingFormat:'application/zip'},
        ]),
      citation:[work,sky,hko+'time/24solarterms.htm'],
    },
  ]}
}
const list=(a,fn)=>a.map(fn).join('')
const jump=(url,label)=>`<a href="${h(url)}">${h(label)}</a>`
const linksList=rows=>`<ul class="resources">${list(rows,([word,path])=>`<li>${jump(path,word)}</li>`)}</ul>`
const md=(name,url)=>'['+name+']('+url+')'
const mdResources=a=>a.map(pair=>'- '+md(...pair)).join('\n')
const section=(n,label)=>`<span class="kicker"><b>${pad(n)}</b> · ${h(label)}</span>`
const circle=`<svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">
  <circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" stroke-width="2"/>
  <path fill="#bd502c" d="M20 3a17 17 0 0 0 0 34q-13-7 0-17T20 3"/>
  <circle cx="25.5" cy="25" r="3" fill="currentColor"/>
</svg>`
function dates(t){
  return `<figure class="clock-card">
    <figcaption>${t.intro.title}</figcaption>
    <div class="orbit">
      <svg viewBox="0 0 270 180" fill="none" stroke="currentColor" aria-hidden="true">
        <circle cx="135" cy="90" r="77" stroke-opacity=".45"/>
        <circle cx="135" cy="90" r="64" stroke-width=".65" stroke-dasharray="1 3"/>
        ${Array.from({length:72},(_,i)=>`<path transform="rotate(${i*5} 135 90)" d="M135 13v${i%6?4:9}" stroke-width="${i%6?0.7:1.3}"/>`).join('')}
        <path d="M5 92c37-45 96-29 130-2s96 38 130 0M5 92c40 41 97 28 130-2s90-39 130 0" stroke-opacity=".35"/>
        <path d="M9 90h36m180 0h36" stroke-dasharray="5 4"/>
        <g fill="#f7bb79" stroke="none"><circle cx="135" cy="13" r="5"/><circle cx="58" cy="90" r="3"/><circle cx="212" cy="90" r="3"/></g>
      </svg>
      <span><b lang="zh">壬寅</b>315°</span>
    </div>
    <div class="clock-times">${list([hk,la],(m,i)=>`<div>
      <small>${t.cities[i]} · UTC${m.start.offset}</small>
      <time datetime="${m.start.local}${m.start.offset}"><span>${m.start.local.slice(0,10)}</span> ${m.start.local.slice(11)}</time>
    </div>`)}</div>
    <p>${t.intro.why}</p>
  </figure>`
}

function fixtures(t) {
  const a=Object.entries(publicDates).map(([id,[key,date,time,zone]])=>{
    try{
      const data=birthDays(recordExample(id).birth)
      return [id,t.case[key],date+(time?' '+time:'')+' · '+zone,
        [data.days.map(d=>pillarText(t,d.dayPillar)).join(' / '),
          t.reading.hours+' '+data.labels,t.reading.checks+' '+data.instants].join(' · ')]
    } catch(e){
      if(id!=='apia'||e.code!=='MISSING_DATE')throw e
      return [id,t.case[key],date+' · '+zone,t.error.MISSING_DATE]
    }
  })
  const b=Object.entries(publicTimes).map(([id,[key,date,time,zone]])=>{
    const r=checkSolarMinute(timeExample(id))
    const different=r.occurrences.flatMap(o=>o.runs.filter(q=>q.status==='different'))
    const outcome=!r.instants?t.minute.gap:r.repeats?t.minute.duplicate:
      different.map(item=>pad(item.from)+' · '+t.event.calendar+' '+item.table.pillar+' / '+t.event.reference+' '+item.reference.pillar).join(', ')
    return [id,t.case[key],date+' '+time+' · '+zone,t.minute.count+' '+r.instants+' · '+outcome]
  })
  return [...a,...b]
}
const displayExamples=t=>`<div class="fixtures">${list(fixtures(t),([id,label,input,output])=>
  `<article id="${id}">
    <h3><a href="#${id}" data-load="${id}">${h(label)} <span aria-hidden="true">↗</span></a></h3>
    <p class="mono">${h(input)}</p><p>${h(output)}</p>
   </article>`)}</div>`
const ruleIntro=t=>[t.compare.role,t.detail.precision,t.compare.caution,t.compare.names]
const rules=edition=>{
  const {t,code}=edition
  return `<details id="glossary"><summary>${t.detail.meaning}</summary>
    <p>${t.compare.role}</p><p>${t.detail.precision} ${t.compare.caution}</p>
    <dl class="meaning">${list(Object.entries(t.role),([k,r])=>
       pair(jump(roleUrl(code,k),roleText(t,k)),h(r.stem)+' '+h(r.test)))}</dl>
    <p>${t.compare.names}</p>
    <dl class="meaning">${list(Object.values(t.pairs),r=>pair(h(r.label),h(r.question)))}</dl>
  </details>`
}
const pair=(a,b)=>`<div><dt>${a}</dt><dd>${b}</dd></div>`
const keyFacts=(t)=>[
  [t.event.calendar,t.how.basis,t.how.interval,t.how.shift,t.how.leap],
  [t.badge.record,t.how.day,t.detail.startminute,t.how.daylight,t.form.manualhelp],
  [t.event.reference,t.how.check,t.how.accuracy,t.how.horizon,t.how.compare],
]
const contact=(t)=>[t.how.privacy,t.how.credit,'FatePal contributors · 6tail · Skyfield · OpenFate Engineering · MIT / CC BY 4.0']
const alt=(a,isKit)=>list(all,({code,name,url})=>`<a href="${isKit?code+'.html':url}" lang="${code}" hreflang="${code}"${a.code===code?' aria-current="page"':''}>${h(name)}</a>`)
const page=(a,css,js,isKit)=>{
  const {t,code,url,name}=a
  const routes=links(a,isKit)
  const meta=info(a)
  const data=safe(t)
  const semantic=safe(meta)
  const csp=`default-src 'none'; style-src ${hash(css)}; script-src ${hash(js)} ${hash(data)} ${hash(semantic)}; img-src data:; form-action 'none'; base-uri 'none'; object-src 'none'; connect-src 'none'`
  const go=official(code)+'events'
  return `<!doctype html>
<html lang="${code}">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="no-referrer">
<meta name="color-scheme" content="light">
<meta name="theme-color" content="#143f38">
<meta name="robots" content="index,follow,max-snippet:-1">
<title>${h(title(t))}</title>
<meta name="description" content="${h(t.meta.description)}">
<link rel="canonical" href="${url}">
${list(all,row=>`<link rel="alternate" hreflang="${row.code}" href="${row.url}">\n`)}
<link rel="alternate" hreflang="x-default" href="${base}">
<link rel="alternate" type="text/markdown" href="${url}index.md" title="${h(t.links.mirror)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${h(title(t))}">
<meta property="og:site_name" content="FatePal">
<meta property="og:description" content="${h(t.meta.description)}">
<meta property="og:url" content="${url}">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(circle.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '))}">
<style>${css}</style>
<script type="application/ld+json">${semantic}</script>
</head>
<body>
<a class="skip" href="#report">${t.meta.reportNav}</a>
<header class="bar wrap">
  <a class="brand" href="${go}">${circle}FatePal</a>
  <nav aria-label="${h(t.meta.navigation)}">
    ${jump('#report',t.meta.reportNav)}${jump('#minute',t.meta.minuteNav)}${jump('#method',t.meta.methodNav)}
  </nav>
  <details class="languages"><summary>${h(name)} <span aria-hidden="true">⌄</span>${t.meta.language===name?'':'<span class="sr-only">'+h(t.meta.language)+'</span>'}</summary>
    <nav aria-label="${h(t.meta.language)}">${alt(a,isKit)}</nav>
  </details>
</header>
<main class="wrap">
  <div class="hero">
    <div>
      <p class="eyebrow">${t.meta.eyebrow}</p>
      <h1>${h(t.meta.headline).replace("，","，<br>")}</h1>
      <p class="lead">${t.meta.lead}</p>
      <div class="actions"><a class="button primary" href="#report">${t.meta.reportNav} ↓</a>
      <a class="text-link" href="#minute">${t.meta.minuteNav} ↓</a></div>
      <p class="privacy">${t.meta.privacy}</p>
    </div>
    ${dates(t)}
  </div>
  <div class="intro">
    <p>${t.intro.what}</p><p>${t.intro.terms} ${t.intro.clock}</p>
  </div>
  <div id="narrate" class="sr-only" role="status"></div>
  <datalist id="zones"></datalist>
  <section id="report">
    ${section(1,t.meta.reportNav)}
    ${recordForm(t,example)}
    <article id="result">${reportView(t,code,example)}</article>
  </section>
  <section id="minute">
    ${section(2,t.meta.minuteNav)}
    <h2>${t.minute.title}</h2>
    <p class="lead">${t.minute.lead}</p>
    ${minuteForm(t,example)}
    <div id="minute-result">${minuteView(t,example)}</div>
  </section>
  <section id="examples">
    ${section(3,t.badge.example)}
    <h2>${t.case.title}</h2><p>${t.intro.zones}</p>
    ${displayExamples(t)}
    <article id="FPX-049" class="archived">
      <span class="kicker">FPX-049 · 2021-11-07 · America/New_York</span>
      <h3>${t.wall.question}</h3><p>${t.wall.example}</p><p>${t.wall.effect}</p>
      <dl class="layers">
        ${pair(t.wall.direct,'戊戌 · '+roleText(t,'劫财')+' · '+t.pairs.DESTRUCTION.label)}
        ${pair(t.wall.instant,'己亥 · '+roleText(t,'比肩')+' · '+t.reading.none)}
      </dl>
      <p>${t.wall.count}</p>
      <div class="actions">
        <a href="#ny" data-load="ny" class="text-link interactive">${t.case.ny} ↑</a>
        ${jump(archived(code),t.wall.source)}
        ${jump(crossline,'CSV · 121–124')}
        ${jump((isKit?'data/':base)+'recheck.csv',t.wall.rows)}
      </div>
      ${fourRows(t)}
      <div id="replay-049" class="interactive"><strong>${t.wall.open}</strong><br>
        <a class="button primary" href="#replay-049" data-load="replay-049">${t.wall.choose} ↑</a>
      </div>
    </article>
    <div class="questions">
      ${list(t.faq,({q,a},i)=>`<article id="q${i+1}"><h3>${h(q)}</h3><p>${h(a)}</p>
      <a class="interactive" href="#${publicFAQ[i]}" data-load="${publicFAQ[i]}">${i===2?t.compare.reading+' · '+t.wall.choose:i===4?t.wall.choose:t.case.action} ↗</a></article>`)}
    </div>
  </section>
  <section id="method">
    ${section(4,t.meta.methodNav)}
    <h2>${t.how.title}</h2>
    <div class="notes">
      ${list(keyFacts(t),([title,...paras])=>`<article><h3>${title}</h3>${list(paras,p=>`<p>${p}</p>`)}</article>`)}
    </div>
    ${rules(a)}
    <h3>${t.links.code}</h3>
    <pre><code>${h(cmd(code))}</code></pre>
    <div id="data"><h3>${t.links.data}</h3>${linksList(routes.dataset)}</div>
    <h3>${t.links.title}</h3>
    ${linksList(routes.sources)}
    ${linksList(routes.code)}
    <h3>${t.links.related}</h3>
    ${linksList(routes.related)}
  </section>
</main>
<footer class="wrap">${list(contact(t),p=>`<p>${h(p)}</p>`)}
  <nav>${jump(go,t.links.home)}${jump(repo,'GitHub')}${jump(isKit?code+'.md':url+'index.md',t.links.mirror)}</nav>
</footer>
<script type="application/json" id="messages">${data}</script>
<script>${js}</script>
</body>
</html>
`
}

function markdown(a){
  const {t,url,code}=a
  const {report:r}=example
  const q=t.reading,c=r.calendar
  const routes=links(a)
  const row=values=>'| '+values.join(' | ')+' |'
  const headers=[t.event.term,t.detail.column,t.event.start,t.event.end,...r.readings.map(x=>x.dayPillar+' · '+q.role)]
  const lines=[
    '# '+title(t),'',t.meta.description,'',md(t.links.tool,url),'',t.meta.privacy,'',
    '## '+t.meta.headline,'',t.meta.lead,'',t.intro.what,'',t.intro.why,'',t.intro.clock,'',t.intro.terms,'',
    '## '+t.form.heading,'',t.form.sub,'',t.form.zonehelp,'',t.form.manualhelp,'',
    [t.badge.example,'2000-02-29 23:30','Asia/Shanghai',t.form.both].join(' · '),'',
    q.two,'',f(q.count,r.contrast.filter(v=>v.role).length),'',
    '## '+c.year+' · '+t.event.list+' · '+c.timeZone,'',t.event.until,'',
    row(headers),row(headers.map(()=>'---')),
  ]
  for(const m of c.months){
    const i=m.number-1
    lines.push(row([pad(i+1)+' '+t.terms[i],pillarText(t,m.pillar),
      ...[m.start,m.end].map(e=>e.local.replace('T',' ')+' UTC'+e.offset),
      ...r.readings.map(s=>roleText(t,s.months[i].role))]))
  }
  lines.push('','## '+t.terms[6]+' · '+q.heading,'',t.compare.role,'')
  for(const [i,reader]of r.readings.entries()){
    const m=reader.months[6],role=t.role[m.role],main=m.hidden[0]
    lines.push('### '+(i?t.form.only23:t.form.only00)+' · '+pillarText(t,reader.dayPillar),'',
      ...proofText(t,m).map(x=>'- '+x),'- '+q.hidden+' · '+branchText(t,m).join(' / '),
      '- '+q.relationships+' · '+(m.interactions.map(k=>t.pairs[k].label).join(' + ')||q.none),
      '- '+md(q.proof+' · '+m.lookup,pillarBase(code)+'#'+m.lookup),'',
      role.stem,'','**'+t.review.work+'** '+role.work,'',q.counter+' '+role.test,'',
      '**'+t.compare.hidden+' · '+roleText(t,main.label)+'** '+t.role[main.label].work,'')
    for(const k of m.interactions)lines.push(t.pairs[k].label+' · '+t.pairs[k].question,'')
  }
  lines.push('## '+t.minute.title,'',t.minute.lead,'',t.minute.whole,'',
    '## '+t.case.title,'',t.intro.zones,'')
  for(const [key,label,request,answer]of fixtures(t))lines.push('- '+md(label,url+'#'+key)+' · '+request+' · '+answer)
  for(const [i,item]of t.faq.entries()){
    lines.push('','## '+item.q,'',item.a,'',md(i===2?t.compare.reading:t.case.action,url+'#'+publicFAQ[i]))
  }
  lines.push('','## '+t.wall.title,'',t.wall.note,'','## '+t.wall.question,'',t.wall.example,'',t.wall.effect,'',t.wall.count,'',
    md(t.wall.open,url+'#replay-049')+' · '+md(t.wall.source,archived(code))+' · '+md('CSV · 121–124',url+crossline),'',
    t.wall.archive,'',row(rowHeads(t)),row(rowHeads(t).map(()=>'---')),...slices.map(x=>row(rowValues(x))))
  lines.push('','## '+t.how.title)
  for(const [section,...p]of keyFacts(t))lines.push('','### '+section,'',p.join('\n\n'))
  lines.push('','### '+t.detail.meaning,'',ruleIntro(t).join('\n\n'),'')
  for(const [k,v]of Object.entries(t.role))lines.push('- '+md(roleText(t,k),roleUrl(code,k))+' · '+v.stem+' '+v.test)
  lines.push('')
  for(const p of Object.values(t.pairs))lines.push('- '+p.label+' · '+p.question)
  lines.push('','## '+t.links.code,'','```sh',cmd(code),'```','',
    '## '+t.links.output,'',t.detail.summary,'',t.detail.export,'',t.event.notice,'',
    '## '+t.links.data,'',mdResources(routes.dataset),'','## '+t.links.title,'',mdResources(routes.sources),'',
    mdResources(routes.code.slice(0,-1)),'','## '+t.links.related,'',mdResources(routes.related),'',
    ...contact(t),'',all.map(v=>md(v.name,v.url+'index.md')).join(' · '),'')
  return lines.join('\n')
}

export function monthNavigation(){
  return list(all,({code,name,path,t})=>`<a href="${path}" lang="${code}" hreflang="${code}">${name} · ${h(t.meta.title)}</a>`)
}
export const monthReferences=()=>all.map(({name,t,url})=>'- '+md(name+' · '+t.meta.title,url)+' · '+md(t.links.mirror,url+'index.md')).join('\n')
export async function buildSolarMonths(out,kit=null){
  const {outputFiles}=await build({entryPoints:[fileURLToPath(new URL('client.mjs',here))],
    bundle:true,minify:true,charset:'utf8',format:'iife',target:'es2022',platform:'browser',write:false,
    define:{'process.versions.tz':'null'},
  })
  const js=outputFiles[0].text.trim().replace(/<\/script/gi,'<\\/script')
  const css=readFileSync(new URL('style.css',here),'utf8').trim()
  const dest=join(out,outDir)
  mkdirSync(dest,{recursive:true})
  for(const n of names)writeFileSync(join(dest,n),file(n))
  writeFileSync(join(dest,'SHA256SUMS'),hashlist)
  if(kit){
    mkdirSync(join(kit,'data'),{recursive:true})
    for(const n of names)writeFileSync(join(kit,'data',n),file(n))
    writeFileSync(join(kit,'data','SHA256SUMS'),hashlist)
  }
  return all.map(a=>{
    const dir=join(out,a.path)
    mkdirSync(dir,{recursive:true})
    const html=page(a,css,js,false)
    const md=markdown(a)
    writeFileSync(join(dir,'index.html'),html)
    writeFileSync(join(dir,'index.md'),md)
    if(kit) {
      writeFileSync(join(kit,a.code+'.html'),page(a,css,js,true))
      writeFileSync(join(kit,a.code+'.md'),md)
    }
    return a.url
  })
}
