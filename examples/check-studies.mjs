// Check the three short answers against fresh CLI output. No personal input.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const cwd = fileURLToPath(new URL('../', import.meta.url))
function input(name) {
  return JSON.parse(
    readFileSync(new URL('../experiments/' + name + '/example.json', import.meta.url)),
  )
}
function run(args, query = {}) {
  return JSON.parse(
    execFileSync(process.execPath, args, {
      input: JSON.stringify(query),
      encoding: 'utf8',
      maxBuffer: 4 * 1024 * 1024,
      cwd,
    }),
  )
}

const ranges = []
for (const solar of [false, true]) {
  const { coverage, matches } = run(['experiments/pillar-reverse/run.mjs'], {
    ...input('pillar-reverse'),
    solar,
  })
  assert.equal(coverage.matchingMinutes, 120)
  assert.equal(coverage.checked, 525600)
  assert.equal(matches.length, 1)
  const [{ first, last }] = matches
  const bounds = solar ? ['09:01', '11:00'] : ['09:00', '10:59']
  assert.deepEqual(
    [first.local, last.local],
    bounds.map((t) => '1995-06-15T' + t),
  )
  assert.equal(first.pillars, last.pillars)
  ranges.push({ solar, first: first.local, last: last.local, minutes: coverage.matchingMinutes })
}

const { base, opposite } = run(['examples/ziwei-palace.mjs', '--full', 'Career', 'FPX-018', 'b'])
assert.deepEqual(base.majorStars, [])
const star = base.minorStars.find((s) => s.name === '文昌')
assert.equal(star.transformation, '科')
assert.deepEqual(
  opposite.majorStars.map((s) => s.name),
  ['天機', '天梁'],
)
assert.equal(opposite.majorStars[0].transformation, '權')

const { trace } = run(
  ['experiments/house-comparison/run.mjs', '--trace', 'Venus'],
  input('house-comparison'),
)
assert.equal(trace.longitude.toFixed(8), '4.42743609')
for (const [system, expected] of [
  ['wholeSign', 3],
  ['equal', 2],
]) {
  const angle = (trace.longitude - trace[system].firstCusp + 360) % 360
  assert.equal(Math.floor(angle / 30) + 1, expected)
  assert.equal(trace[system].house, expected)
}

console.log(
  JSON.stringify(
    {
      ranges,
      career: { principal: base.majorStars.length, star, opposite: opposite.name },
      venus: { wholeSign: trace.wholeSign.house, equal: trace.equal.house },
    },
    null,
    2,
  ),
)
