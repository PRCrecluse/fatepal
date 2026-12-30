// SPDX-License-Identifier: MIT
// One UTF-8 JSON object on stdin. No external dependencies or disk writes.
import { at, find, numberOf, signature } from './index.mjs'
const usage = 'Provide {"at":"2024-04-04T15:05"} or {"pillars":"甲辰 丁卯 戊戌 庚申","policy":"solar_23"}.'
try {
  const chunks = []
  let total = 0
  for await (const part of process.stdin) {
    total += part.length
    if (total > 4096) throw new Error()
    chunks.push(part)
  }
  const request = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks)))
  if (!request || typeof request !== 'object' || Array.isArray(request)) throw new Error()
  const keys = Object.keys(request).sort().join(',')
  const result = { dataset: 'FatePal Pillar Index 1.0.0', longitudeEast: 120, offsetMinutes: 480,
    daylightSavingMinutes: 0, second: 0, stopExclusive: true }
  if (keys === 'at' && Object.hasOwn(request, 'at')) {
    result.at = request.at
    result.row = at(request.at)
  } else if (keys === 'pillars,policy' && Object.hasOwn(request, 'pillars') && Object.hasOwn(request, 'policy')) {
    result.pillars = signature(numberOf(request.pillars))
    result.policy = request.policy
    result.windows = find(result.pillars, request.policy)
  } else throw new Error()
  console.log(JSON.stringify(result, null, 2))
} catch {
  console.error(usage)
  process.exitCode = 2
}
