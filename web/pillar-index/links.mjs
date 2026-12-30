// SPDX-License-Identifier: MIT
import { readFileSync } from 'node:fs'
export const edition = lang => JSON.parse(readFileSync(new URL(lang + '.json', import.meta.url), 'utf8'))
export function indexLink(base, lang) {
  const t = edition(lang)
  const folder = lang === 'en' ? '' : lang.toLowerCase() + '/'
  return [base + folder + 'pillar-index/', t.meta[0] + ' · ' + t.form[6]]
}
