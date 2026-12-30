// SPDX-License-Identifier: MIT
// These selectors work on a JSON round trip of a result. No clock or chart library needed.
export const parts = Object.freeze(['year', 'month', 'day', 'hour'])
export const lines = Object.freeze(['opening', 'finding', 'alternative', 'check1', 'check2'])
export const systems = Object.freeze(['bazi', 'ziwei', 'western'])

export function position(report, i) {
  if (!Number.isInteger(i) || i < 0 || i >= report.slots.length)
    throw new RangeError('Choose an existing minute index.')
  const slot = report.slots[i]
  return { slot, state: report.states[slot.state] }
}

export function evidenceAt(report, i, system) {
  if (!systems.includes(system)) throw new RangeError('Choose bazi, ziwei or western.')
  const { slot, state } = position(report, i)
  return state.refs[system].map(({ pointer, value, from }) =>
    ({ pointer, value: from ? slot[from] : value }))
}

export function valueAt(report, i, id) {
  const { slot, state } = position(report, i)
  if (id === 'pillars' || id === 'placement') return slot[id]
  if (parts.includes(id)) return slot.pillars.split(' ')[parts.indexOf(id)]
  if (lines.includes(id)) return state.prompts[lines.indexOf(id)]
  if (typeof id === 'string' && /^f[0-9]$/.test(id)) {
    const field = state.facets[Number(id[1])]
    if (field) return field.from ? slot[field.from] + '°' : field.value
  }
  throw new RangeError('Unknown field.')
}

export function continuous(a, b) {
  return a.offset === b.offset && a.occurrence === b.occurrence &&
    a.candidates === b.candidates && Date.parse(b.utc) - Date.parse(a.utc) === 60000
}

export function field(report, id) {
  const found = report.fields.find((x) => x.id === id) || report.prompts.find((x) => x.id === id)
  if (!found) throw new RangeError('Unknown field.')
  return found
}

// A fold, an offset transition or a missing local minute always starts another run.
// The optional second grouping also splits equal text when cited fields change.
export function track(report, id, withEvidence = false) {
  const row = field(report, id)
  const runs = []
  let lastKey
  for (const [i, slot] of report.slots.entries()) {
    const value = valueAt(report, i, id)
    const key = withEvidence && row.systems
      ? JSON.stringify(row.systems.map((s) => evidenceAt(report, i, s))) : null
    const last = runs.at(-1)
    if (last && value === last.value && key === lastKey && continuous(report.slots[i - 1], slot)) {
      last.last = i
    } else runs.push({ first: i, last: i, value })
    lastKey = key
  }
  return runs
}

// Show explicit civil offsets when labels repeat. All endpoints include the last minute.
export function stamp(report, i, full = false) {
  const { slot } = position(report, i)
  const local = slot.local
  const time = full || local.slice(0, 10) !== report.input.date ? local.replace('T', ' ') : local.slice(11)
  return time + (full || slot.candidates > 1 ? ' UTC' + slot.offset : '')
}
export function span(report, { first, last }) {
  const a = report.slots[first], b = report.slots[last]
  const label = (v) => v.local.slice(0, 10) === report.input.date
    ? v.local.slice(11) : v.local.replace('T', ' ')
  const end = a.local.slice(0, 10) === b.local.slice(0, 10) ? b.local.slice(11) : label(b)
  return label(a) + (first === last ? '' : '–' + end) +
    (a.candidates > 1 || report.clock.extra ? ' UTC' + a.offset : '')
}

// Compare raw field paths as well as values. A missing path differs from a null value.
export function delta(report, left, right, system) {
  const side = (i) => new Map(evidenceAt(report, i, system).map(({ pointer, value }) => [pointer, value]))
  const a = side(left), b = side(right)
  const list = []
  for (const pointer of new Set([...a.keys(), ...b.keys()])) {
    if (JSON.stringify(a.get(pointer)) === JSON.stringify(b.get(pointer))) continue
    list.push({ pointer, ...(a.has(pointer) && { left: a.get(pointer) }),
      ...(b.has(pointer) && { right: b.get(pointer) }) })
  }
  return list
}

export function compare(report, left, right) {
  position(report, left)
  position(report, right)
  const differences = Object.fromEntries(systems.map((s) => [s, delta(report, left, right, s)]))
  const changes = [...report.fields, ...report.prompts].map(({ id, label, systems: support }) => {
    const a = valueAt(report, left, id), b = valueAt(report, right, id)
    const sources = support?.filter((s) => differences[s].length > 0) || []
    return { id, label, left: a, right: b, sources }
  }).filter((x) => x.left !== x.right || x.sources.length)
  return { left, right, differences, changes }
}
