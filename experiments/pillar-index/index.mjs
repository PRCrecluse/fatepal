// SPDX-License-Identifier: MIT
import { readFileSync } from 'node:fs'
import { makeIndex } from './search.mjs'
export { end, policies, label, minuteOf, numberOf, parsePillars, signature } from './search.mjs'
const data = JSON.parse(readFileSync(new URL('./boundaries.json', import.meta.url)))
export const { at, find, rowAt, rows } = makeIndex(data)
