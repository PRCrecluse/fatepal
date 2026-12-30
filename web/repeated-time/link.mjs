// SPDX-License-Identifier: MIT
// A URL may select one minute of a public rollback. Never look up a private record.
import { cases } from '../../src/cases.mjs'
import { resolveCivilTime } from '../../vendor/fatepal/civil-time.mjs'

export function pairFromRepeat(fragment) {
  const match = /^#repeat=(FPX-\d{3})-([0-2]\d)([0-5]\d)-(solar|civil)_00(?:-(0[1-9]|[12]\d|3\d))?$/.exec(fragment)
  if (!match || match[0] !== fragment) return null
  const [, id, hour, min, clock, chapter] = match
  const sample = cases.find(c => c.id === id && c.topic === 'fold')
  if (!sample || Number(hour) > 23) return null
  const time = hour + ':' + min
  const { zone, a, b } = sample
  try {
    const { status, candidates } = resolveCivilTime({local:a.date + 'T' + time,timeZone:zone})
    if (status !== 'fold' || candidates.length !== 2 ||
        candidates[0].offsetSeconds !== a.offset*3600 ||
        candidates[1].offsetSeconds !== b.offset*3600) return null
  } catch { return null }
  const set = v => ({ ...v, time, solar:clock==='solar', midnight:true })
  return { id, time, clock, zone, chapter: chapter ? Number(chapter)-1 : null, a:set(a), b:set(b) }
}
