// Replay the synthetic 09:37 example or one side of a public Chart Pair.
import { cases } from '../src/cases.mjs'
import { ziweiPalaceEvidence } from '../src/ziwei-palace.mjs'

const args = process.argv.slice(2)
const full = args[0] === '--full'
if (full) args.shift()
if (![0, 1, 3].includes(args.length)) {
  throw TypeError('Use [--full] [palace [FPX-001 a|b]].')
}
const [target = 'Travel', id, side] = args
const pair = cases.find((p) => p.id === id)
if (id !== undefined && (!pair || !['a', 'b'].includes(side))) {
  throw RangeError('Choose a published case and side a or b.')
}
const input = pair ? pair[side] : {
  date: '1995-06-15', time: '09:37', offset: 8, gender: 'female',
  latitude: 30, longitude: 120, solar: false, midnight: false,
}
const selector = /^(?:[0-9]|1[01])$/.test(target) ? Number(target) : target
const result = ziweiPalaceEvidence(input, selector)
const { base, opposite, trines, reading, transformations } = result
const place = ({ index, name, branch, empty }) => ({ index, name, branch, empty })
const summary = {
  base, opposite: place(opposite), trines: trines.map(place), reading, transformations,
}
console.log(JSON.stringify(full ? result : summary, null, 2))
