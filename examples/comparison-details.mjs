// All examples are synthetic. Run with node examples/comparison-details.mjs.
import { compare } from '../src/index.mjs'
import { comparisonDetails } from '../src/comparison-details.mjs'

const A = {
  date: '1995-06-15',
  time: '09:30',
  gender: 'female',
  offset: 8,
  longitude: 120,
  latitude: 30,
  solar: false,
  midnight: false,
}
const D = { ...A, gender: 'male' }
const H0 = { ...A, date: '1991-10-18', time: '06:30', solar: true }
const H1 = { ...H0, time: '08:30' }
const H2 = { ...H1, gender: 'male' }
const G0 = { ...A, date: '1997-08-15', time: '08:30', solar: true }
const G1 = { ...G0, time: '12:30' }

function compact(side) {
  const { daYun, relationship } = side.bazi
  return {
    pillars: [side.bazi.day, side.bazi.hour],
    body: side.ziwei.body,
    cycles: [daYun.status, daYun.direction, daYun.startDate, daYun.firstCycle],
    ruleId: relationship.rule.ruleId,
    ...relationship.english,
  }
}

const rows = [
  ['A-D', A, D],
  ['H0-H1', H0, H1],
  ['H1-H2', H1, H2],
  ['G0-G1', G0, G1],
].map(([pair, a, b]) => {
  const details = comparisonDetails(a, b)
  return {
    pair,
    summaryChanged: compare(a, b).changed,
    detailsChanged: details.changed,
    changedText: details.changedText,
    left: compact(details.left),
    right: compact(details.right),
    scope: details.scope,
  }
})
console.log(JSON.stringify(rows, null, 2))
