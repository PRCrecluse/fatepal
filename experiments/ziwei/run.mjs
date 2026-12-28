// MIT. The default command verifies local files without changing them.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { calculate, inputs, summary } from './study.mjs'

const require = createRequire(import.meta.url)
const json = (obj) => JSON.stringify(obj, null, 2) + '\n'
const files = (result) => {
  const out = {
    'cases.jsonl': result.cases.map((c) => JSON.stringify(c) + '\n').join(''),
    'summary.json': json(summary(result)),
  }
  out.SHA256SUMS = Object.entries(out)
    .map(([name, body]) => createHash('sha256').update(body).digest('hex') + '  ' + name + '\n')
    .join('')
  return out
}

function compare(vendor, result, directory) {
  const site = require(resolve(directory))
  assert.equal(site.version, '2.7.1')
  const other = calculate(site)
  const { glossary } = summary(result)
  const differences = []
  for (const [i, c] of result.cases.entries())
    assert.deepEqual(c, other.cases[i], 'Different case ' + c.id)
  assert.deepEqual(result.contrasts, other.contrasts)
  assert.deepEqual(result.minorStarTrace, other.minorStarTrace)
  let checked = 0
  for (const key of Object.keys(inputs)) {
    for (const [star, before] of Object.entries(result.brightness[key])) {
      const after = other.brightness[key][star]
      checked++
      if (before !== after) {
        const name = glossary.major[star]
        const { branch, palace } = result.cases.find((c) => c.star === name).trace[key]
        differences.push({ input: key, star, name, branch, palace, before, after })
      }
    }
  }
  // The three charts visit only a subset of the default brightness table.
  const table = { checked: 0, differences: [] }
  for (const [star, name] of Object.entries(glossary.major)) {
    const key = name.toLowerCase().replaceAll(' ', '') + 'Maj'
    for (const branch of Object.keys(glossary.branches)) {
      const index = vendor.util.earthlyBranchIndexToPalaceIndex(branch)
      assert.equal(index, site.util.earthlyBranchIndexToPalaceIndex(branch))
      const before = vendor.data.STARS_INFO[key].brightness[index]
      const after = site.data.STARS_INFO[key].brightness[index]
      assert(before && after)
      table.checked++
      if (before !== after)
        table.differences.push({
          star,
          name,
          branch,
          index,
          before,
          after,
          beforeLabel: vendor.util.getBrightness(star, index),
          afterLabel: site.util.getBrightness(star, index),
        })
    }
  }
  return {
    scope:
      'Local June 1995 cases, two observation dates and the default major-star brightness table',
    before: '2.5.8',
    after: site.version,
    matchingCases: result.cases.length,
    majorStarBrightness: { checked, differences },
    defaultMajorStarBrightnessTable: table,
  }
}

function main(args) {
  const [mode, dir] = args
  const usage = 'node experiments/ziwei/run.mjs [case-id | --write | --compare PATH_TO_IZTRO_2.7.1]'
  if (mode === '--help') return console.log(usage)
  if (mode === '--compare' ? args.length !== 2 : args.length > 1) throw Error(usage)

  // Importing Chart Lab's adapter here would select its Zhongzhou school.
  const iztro = require('../../vendor/openfate/ziwei-engine/vendor/iztro/lib/index.js')
  const result = calculate(iztro)
  if (mode === '--compare') return process.stdout.write(json(compare(iztro, result, dir)))
  if (mode && mode !== '--write') {
    const c = result.cases.find((x) => x.id === mode)
    if (!c) throw Error(usage)
    return process.stdout.write(json(c))
  }
  for (const [name, body] of Object.entries(files(result))) {
    const url = new URL(name, import.meta.url)
    if (mode === '--write') writeFileSync(url, body)
    else if (readFileSync(url, 'utf8') !== body) throw Error('Output mismatch in ' + name)
  }
  console.log(
    mode ? 'Wrote' : 'Verified',
    result.cases.length,
    'Zi Wei cases and two controlled comparisons',
  )
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url)
  main(process.argv.slice(2))
