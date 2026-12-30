// SPDX-License-Identifier: MIT
// Half-open ranges in civil time at fixed UTC+08. Intersect clock results
// using the endpoints of the inverse searches, without reading a Parquet file.
import { label, minuteOf, numberOf, signature } from './search.mjs'

export const views = ['civil', 'solar', 'both', 'either', 'only']
export function includes(row, key) {
  switch (key) {
    case 'civil': return row.civil
    case 'solar': return row.solar
    case 'both': return row.civil && row.solar
    case 'either': return row.civil || row.solar
    case 'only': return row.civil !== row.solar
    default: throw new RangeError('view')
  }
}

export function compareClocks(find, input, boundary) {
  if (boundary !== '00' && boundary !== '23') throw new RangeError('boundary')
  const pillars = signature(numberOf(input))
  const cuts = new Map()
  for (const [mode, mask] of [['civil', 1], ['solar', 2]]) {
    for (const { start, minutes } of find(pillars, mode + '_' + boundary)) {
      const from = minuteOf(start)
      for (const t of [from, from + minutes]) cuts.set(t, (cuts.get(t) || 0) ^ mask)
    }
  }
  const segments = []
  const totals = { civil: 0, solar: 0, both: 0, either: 0, only: 0 }
  let previous = 0, state = 0
  for (const [time, change] of [...cuts].sort((a, b) => a[0] - b[0])) {
    if (!change) continue
    if (state && time > previous) {
      const row = {
        start: label(previous), stop: label(time), minutes: time - previous,
        civil: Boolean(state & 1), solar: Boolean(state & 2),
      }
      segments.push(row)
      for (const k of views) if (includes(row, k)) totals[k] += row.minutes
    }
    state ^= change
    previous = time
  }
  if (state) throw new Error('Unclosed civil or solar interval')
  return { pillars, boundary, totals, segments }
}

// Return contiguous civil windows for one view. Preserve the atomic segments
// in the original result so the two kinds of exclusive match stay identifiable.
export function ranges(result, key) {
  if (!views.includes(key)) throw new RangeError('view')
  const list = []
  for (const part of result.segments) {
    if (!includes(part, key)) continue
    const last = list.at(-1)
    if (last && last.stop === part.start) {
      last.stop = part.stop
      last.minutes += part.minutes
    } else {
      list.push({ start: part.start, stop: part.stop, minutes: part.minutes })
    }
  }
  return list
}
