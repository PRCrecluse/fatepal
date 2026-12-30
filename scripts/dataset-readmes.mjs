// SPDX-License-Identifier: MIT
// Keep the same localized question, worked answer and verified release in each README.
import { readFileSync, writeFileSync } from 'node:fs'
import { strict as assert } from 'node:assert'
import { locales, pack, scorer, edition, repo } from '../web/datasets/model.mjs'
const apply = process.argv.includes('--write')
for (const { code, C, L, dir } of locales) {
  const file = new URL('../README' + (code === 'en' ? '' : '.' + code) + '.md', import.meta.url)
  const text = readFileSync(file, 'utf8')
  const lines = text.split('\n')
  const root = 'https://prcrecluse.github.io/fatepal/' + dir
  const answer = C.mcp_checks[2].replace(/FPH-\d{3}/g, id => `[${id}](${root}#${id})`)
  const entry = `[**${C.mcp_checks[0]}**](${root}#mcp_checks) ${answer} [${L.trace.title}](${root}#trace=FPX-025-A-2-swap-shared) · [${L.update.score}](${scorer}) · [${L.update.all}](${pack}) · [SHA256SUMS](${repo}/releases/download/${edition}/SHA256SUMS)`
  const i = lines.findIndex(l => l.includes('/datasets/#mcp_checks'))
  if (i === -1) {
    const after = lines.findIndex(l => l.includes('/case-rows/#FPX-025-B'))
    assert.ok(after > 0, file.pathname)
    lines.splice(after + 1, 0, '', entry)
  } else {
    assert.ok(lines[i].startsWith('[**') && lines[i].includes('FPH-360'), file.pathname)
    lines[i] = entry
  }
  assert.equal(lines.filter(l => l.includes(root + '#mcp_checks')).length, 1)
  const update = lines.join('\n')
  if (apply && text !== update) writeFileSync(file, update)
  else assert.equal(text === update, true, 'Run node scripts/dataset-readmes.mjs --write')
}
