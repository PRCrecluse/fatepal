// SPDX-License-Identifier: MIT
// Consistent, language-specific field names for the browser and local reports.
import { stems, branches, phases, relations } from '../experiments/pillars/rules.mjs'
export const contexts = Object.freeze(['work','talk','time'])
const f=(s,n)=>s.replace('{n}',String(n))
export const clockText = (t, edge) => edge.local.replace('T',' ')+' UTC'+edge.offset
function named(key,word){
  return key===word ? key : key+' '+word
}
export function pillarText(t,pillar) {
  const a=t.stems[stems.indexOf(pillar[0])], b=t.branches[branches.indexOf(pillar[1])]
  return named(pillar,a===pillar[0]&&b===pillar[1]?pillar:a+(t.stems[0]==='갑'?'':' ')+b)
}
export function stemText(t,r) {
  return [named(r.stem,t.stems[stems.indexOf(r.stem)]),t.polarity[r.polarity==='yang'?0:1],
    t.phase[phases.indexOf(r.element)]].join(' · ')
}
export function roleText(t,key) {
  const w=t.role[key].name
  return ['甲','갑'].includes(t.stems[0])?w:w+' ('+key+')'
}
export function proofText(t,m) {
  const r=t.reading
  return [t.direction[relations.indexOf(m.relation)],r.sign+' '+stemText(t,m.day),
    r.visible+' '+stemText(t,m.month),r.polarity+' · '+(m.samePolarity?r.equals:r.differs),
    r.role+' · '+roleText(t,m.role)]
}
export function branchText(t,m){
  return m.hidden.map(a=>a.stem+' '+roleText(t,a.label)+(a.main?' ('+t.reading.main+')':''))
}
export function selectedContext(topic) {
  if (!contexts.includes(topic))throw new TypeError('INVALID_TOPIC')
  return topic
}
export const reviewId=(n,day,topic)=>[n,day,topic].join('/')
export const boundaryName=(t,id)=>({both:t.form.both,'00':t.form.only00,'23':t.form.only23})[id]

/** Markdown designed for a private file. Birth date and exact time are omitted,
 * but the day pillar and e.g. a selected time zone can still be identifying. */
export function monthlyMarkdown(report,t,topic='work',marks={}) {
  selectedContext(topic)
  const {calendar:cal,birth,readings}=report
  const r=t.reading
  const locale=['zh-TW','zh-CN'].includes(t.locale)?t.locale.toLowerCase()+'/':''
  const links='https://prcrecluse.github.io/fatepal/'+locale+'pillars/#'
  const out=['# '+t.meta.title,'',t.how.privacy,'',t.how.credit,'',
    '## '+t.badge.range,'',cal.year+' · '+cal.yearPillar+' · '+cal.timeZone,'',t.how.interval,'']
  if (birth) {
    out.push('## '+t.badge.record,'',
      birth.basis==='supplied'?t.form.given:t.form.civil+' · '+boundaryName(t,birth.boundary),
      '',birth.days.length>1 ? r.two:r.one,'')
    for (const d of birth.days) {
      const labels=d.via.map(x=>boundaryName(t,x.boundary))
      out.push('- '+[pillarText(t,d.dayPillar),...labels].join(' · '))
    }
    if(report.contrast.length)out.push('',f(r.count,report.contrast.filter(c=>c.role).length))
    out.push('','**'+t.review[topic]+'**','')
  }
  for(const m of cal.months){
    out.push('## '+[f(t.event.title,m.number),t.terms[m.number-1],pillarText(t,m.pillar)].join(' · '),'',
      '- '+t.event.start+' · '+clockText(t,m.start),
      '- '+t.event.end+' · '+clockText(t,m.end),
      '- UTC · '+m.start.utc+' → '+m.end.utc,
      '- '+t.event.reference+' · '+(m.start.referenceUtc || t.event.noReference),'')
    for(const set of readings){
      const row=set.months[m.number-1]
      const role=t.role[row.role]
      const pair=[row.dayPillar[1],row.monthPillar[1]].join(' · ')
      out.push('### '+r.title+' · '+pillarText(t,set.dayPillar)+' · '+roleText(t,row.role),'',
        ...proofText(t,row).map(s=>'- '+s),'- '+r.hidden+' · '+branchText(t,row).join(' / '),
        '- '+r.relationships+' · '+pair+' · '+(row.interactions.map(k=>t.pairs[k].label).join(' + ')||r.none),
        '- ['+row.lookup+']('+links+row.lookup+')','',
        role.stem,'','**'+t.review[topic]+'** '+role[topic],'',r.counter+' '+role.test,'')
      const primary=row.hidden[0].label
      if(primary===row.role)out.push(t.compare.same,'')
      else out.push('**'+t.compare.hidden+' · '+roleText(t,primary)+'** '+t.role[primary][topic],'',r.counter+' '+t.role[primary].test,'')
      for(const k of row.interactions)out.push(t.pairs[k].label+' · '+t.pairs[k].question,'')
      if(row.sameStemMonth) out.push(f(r.echo,row.sameStemMonth),'')
      for(const key of contexts) {
        const id=reviewId(m.number,set.dayPillar,key)
        if(!Object.hasOwn(marks,id)||!['yes','no','open'].includes(marks[id]))continue
        out.push('- '+t.review[key]+' · '+t.role[row.role][key]+' · '+t.review[marks[id]],'')
      }
    }
  }
  return [...out,'## '+t.how.title,'',t.how.basis,'',t.how.day,'',t.how.daylight,'',t.compare.role,'',t.compare.caution,'',t.compare.names,'',t.how.check,'',t.how.accuracy,'',
    'FatePal · '+report.profile,'',
    '[FatePal](https://fatepal.ai/) · [GitHub](https://github.com/PRCrecluse/fatepal/tree/solar-months-v1.0.0/experiments/solar-months)',''].join('\n')
}
