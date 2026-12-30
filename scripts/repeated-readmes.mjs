// SPDX-License-Identifier: MIT
// Keep the twelve README entries in sync with the visible guide.
import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { editions } from './repeated-time-site.mjs'
import { kit } from './repeated-study.mjs'
const write = process.argv.includes('--write')
for (const t of editions) {
  const path = 'README' + (t.code === 'en'?'':'.'+t.code) + '.md'
  const body = readFileSync(path,'utf8')
  const url = t.page + '#repeat=FPX-050-0130-solar_00'
  const entry = `[**${t.link}**](${url}) ${t.readme} [${t.download[0]}](experiments/repeated-time/README.md) · [${t.download[2]}](${kit})`
  const lines = body.split('\n')
  const match = lines.findIndex(x=>x.includes('/case-rows/#FPX-025-B'))
  assert.ok(match>0,path)
  const prior = lines.findIndex(x=>x.includes('/repeated-time/#repeat=FPX-050-0130-solar_00'))
  if (prior<0) lines.splice(match+1,0,'',entry)
  else {
    assert.ok(lines[prior].startsWith('[**') && lines[prior].endsWith(']('+kit+')'),path)
    lines[prior] = entry
  }
  assert.equal(lines.filter(s=>s.includes(url)).length,1)
  const next = lines.join('\n')
  if (write && next!==body) writeFileSync(path,next)
  else assert.ok(next===body,'Run node scripts/repeated-readmes.mjs --write for ' + path)
}
