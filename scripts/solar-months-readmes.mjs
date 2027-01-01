// SPDX-License-Identifier: MIT
// Localized answers are shared with the interactive report and its Markdown mirror.
import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { messages, locales } from '../src/solar-commands.mjs'
import { pageRoot, langDir } from '../web/solar-months/model.mjs'
const kit='https://github.com/PRCrecluse/fatepal/releases/download/solar-months-v1.0.0/FatePal-Solar-Months-1.0.0.zip'
const write=process.argv.includes('--write')
const link=(name,href)=>'['+name+']('+href+')'
for (const code of locales) {
  const t=messages(code)
  const path=new URL('../README'+(code==='en'?'':'.'+code)+'.md',import.meta.url)
  const old=readFileSync(path,'utf8')
  const url=pageRoot+langDir(code)
  const base=url+'solar-months/'
  const faq=t.faq[0]
  const open='[**'+t.meta.title+'**]('+base+')'
  const block=[
    open+' · '+link(t.compare.reading,base+'#compare')+' · '+link(t.form.both,base+'#leap')+' · '+link(t.badge.download+' ZIP',kit),
    '',
    link(faq.q,base+'#liqiu')+' '+faq.a+' '+link(t.links.code,'experiments/solar-months/README.md'),
    '',
  ]
  const lines=old.split('\n')
  const index=lines.findIndex(s=>s.includes(']('+base+')'))
  const next=lines.findIndex(s=>s.includes(']('+url+'local-tools/)'))
  assert(next>0,path.pathname)
  if(index>=0) {
    assert.equal(next,index+4,'Unexpected edits, review the block')
    assert(lines[index+2].includes(base+'#liqiu') && !lines[index+1] && !lines[index+3])
    lines.splice(index,4,...block)
  } else lines.splice(next,0,...block)
  assert.equal(lines.filter(s=>s.includes(base+'#liqiu')).length,1)
  const updated=lines.join('\n')
  if(write&&old!==updated)writeFileSync(path,updated)
  else assert.equal(old===updated,true,'Run node scripts/solar-months-readmes.mjs --write')
}
