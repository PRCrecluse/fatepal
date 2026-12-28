// MIT. Read only the fixed, synthetic Chart Pairs file from this checkout.
import { readFileSync } from 'node:fs'
import { offsetText } from '../../src/index.mjs'
import { HouseError } from './index.mjs'

export function samples() {
  const file = new URL('../../data/pairs.jsonl', import.meta.url)
  return readFileSync(file, 'utf8').trim().split(/\r?\n/).map(JSON.parse).flatMap(pair =>
    ['a', 'b'].map(side => {
      const input = pair[side]
      const { date, time, offset, latitude, longitude } = input
      return {
        id: pair.id + '-' + side.toUpperCase(), topic: pair.topic, input,
        recorded: pair[side === 'a' ? 'left' : 'right'],
        request: { datetime: date + 'T' + time + ':00' + offsetText(offset), latitude, longitude },
      }
    }))
}

export function example(id) {
  const row = samples().find(s => s.id === id)
  if (!row) throw new HouseError('CASE', 'Use a Chart Pairs endpoint such as FPX-001-A.')
  return row.request
}
