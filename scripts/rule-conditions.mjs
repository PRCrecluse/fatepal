import { Converter } from 'opencc-js'
import { readFileSync } from 'node:fs'
import { chart } from '../src/index.mjs'
import { example } from '../src/cases.mjs'
import { clarifications } from '../web/patterns/clarifications.mjs'

// The reports and the rule index share the same conditions. Traditional Chinese
// comes directly from source. Converting simplified branch names back can alter them.
export function ruleConditions() {
  const { systems } = chart(example)
  const simple = Converter({ from: 'tw', to: 'cn' })
  const rules = JSON.parse(readFileSync('data/rule-index.json', 'utf8')).rules
  return Object.fromEntries(
    rules.map(({ id, system, title, test, reason }) => {
      const raw = systems[system].patterns.find((x) => x.id === id)
      const original = raw.description || raw.reading
      const name = system + '/' + id
      const checks = { en: test, zh: simple(original), zhHant: original, ...clarifications[name] }
      if (!original || raw.name !== title.zhHant || checks.en !== test)
        throw Error('Review ' + name)
      return [name, { title, checks, reason }]
    }),
  )
}
