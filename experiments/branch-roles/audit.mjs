// MIT. Exhaust the three mandatory and three independently optional roles.
// No birth inputs. Count distinct field assignments, including empty optional fields.
import {
  earthlyBranches as branches,
  traceBranchInteractions,
} from '../../src/branch-interactions.mjs'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const optional = [undefined, ...branches]
const result = {
  assignments: 0,
  bySize: {},
  roleRemovals: 0,
  typedRelations: {},
  maxRelations: 0,
  noMatches: 0,
  largest: null,
  byScope: { natal: 0, dayun: 0, annual: 0, joint: 0 },
}
function count(input) {
  const { indices, interactions, without } = traceBranchInteractions(input)
  ++result.assignments
  const n = Object.keys(input).length
  result.bySize[n] = (result.bySize[n] ?? 0) + 1
  if (interactions.length > result.maxRelations) {
    result.maxRelations = interactions.length
    result.largest = { ...input }
  }
  if (!interactions.length) result.noMatches++
  for (const x of interactions) {
    assert.equal(x.pillars.length, x.branches.length)
    for (const [i, k] of x.pillars.entries()) assert.equal(x.branches[i], input[k + 'Branch'])
    assert.equal(x.id, x.type + ':' + x.pillars.map((k) => k + ':' + input[k + 'Branch']).join('|'))
    result.typedRelations[x.type] = (result.typedRelations[x.type] ?? 0) + 1
  }
  let sum = 0
  for (const k of Object.keys(indices)) {
    result.byScope[k] += indices[k].length
    sum += indices[k].length
  }
  assert.equal(sum, interactions.length)
  for (const k of ['dayun', 'annual']) {
    if (!without[k]) continue
    result.roleRemovals++
    assert.equal(without[k].removed, indices[k].length + indices.joint.length)
    assert.equal(without[k].retained + without[k].removed, interactions.length)
  }
}
for (const yearBranch of branches)
  for (const monthBranch of branches)
    for (const dayBranch of branches) {
      const root = { yearBranch, monthBranch, dayBranch }
      for (const hourBranch of optional) {
        const natal = hourBranch ? { ...root, hourBranch } : root
        for (const dayunBranch of optional) {
          const cycle = dayunBranch ? { ...natal, dayunBranch } : natal
          for (const annualBranch of optional)
            count(annualBranch ? { ...cycle, annualBranch } : cycle)
        }
      }
    }
assert.equal(result.assignments, 12 ** 3 * 13 ** 3)
assert.equal(result.roleRemovals, 2 * 12 ** 4 * 13 ** 2)
if (process.argv[2] === '--check') {
  assert.deepEqual(
    result,
    JSON.parse(readFileSync(new URL('observations.json', import.meta.url), 'utf8')),
  )
  console.log('All role assignments and context removals matched.')
} else console.log(JSON.stringify(result, null, 2))
