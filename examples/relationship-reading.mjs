// Run from the repository root with node examples/relationship-reading.mjs.
import { relationshipReading } from '../src/relationship.mjs'

const input = {
  date: '1995-06-04',
  time: '21:37',
  gender: 'female',
  offset: 8,
  longitude: 120,
  latitude: 30,
  solar: false,
  midnight: false,
}
const cases = [
  ['Repeated branch in year and hour', input],
  ['Same day, morning', { ...input, date: '1995-06-15', time: '09:37' }],
  ['Same day, afternoon', { ...input, date: '1995-06-15', time: '13:37' }],
  ['Hour unknown', { date: input.date, gender: input.gender }],
]

const examples = cases.map(([label, options]) => {
  const result = relationshipReading(options)
  return {
    label,
    status: result.status,
    fourPillars: result.fourPillars ?? null,
    rule: result.rule.ruleId,
    selected: result.selected,
    additional: result.other,
    question: result.english.question,
  }
})
console.log(JSON.stringify(examples, null, 2))
