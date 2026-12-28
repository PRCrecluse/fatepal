// MIT · FatePal contributors. Preserve the native chart separately from the reading's use of it.
import { appVersion, attribution, directions, evidence, version } from './index.mjs'
import { createLocalRuleReader } from './local-rule-evidence.mjs'
import { palaceName } from './notes.mjs'
import { readZiweiChart } from '../vendor/openfate/ziwei-engine/src/readings.cjs'

const groups = ['majorStars', 'minorStars', 'auxiliaryStars']
const profile = 'fatepal-ziwei-palace/1'
const label = (name) => name.endsWith('宮') ? name : name + '宮'

function check(ok) {
  if (!ok) throw Error('Zi Wei natal chart and palace reading disagree.')
}

// Always use the same validation, clock switches and full natal document as local rule evidence.
function natalRoot(input) {
  const local = createLocalRuleReader(input)
  try {
    return local.root('ziwei')
  } finally {
    local.close()
  }
}

// Preserve empty arrays and nulls. Names and labels are values, never pointer components.
function leafPaths(node, path, refs) {
  if (node === null || typeof node !== 'object' || Object.keys(node).length === 0) {
    refs.push(path)
    return
  }
  for (const [key, value] of Object.entries(node)) {
    leafPaths(value, path + '/' + key.replaceAll('~', '~0').replaceAll('/', '~1'), refs)
  }
}

function checkPositions(raw, p, i) {
  check(p.index === i && p.opposite === (i + 6) % 12 && raw.palaces[p.opposite].opposite === i)
  check(p.trines.length === 2 && p.trines[0] === (i + 4) % 12 && p.trines[1] === (i + 8) % 12)
  check(p.isLife === (i === raw.lifePalaceIndex) && p.isBody === (i === raw.bodyPalaceIndex))
  // directions() follows palace names. The natal array runs in the other direction.
  const named = directions(p.name)
  check(named.opposite === label(raw.palaces[p.opposite].name))
  check(p.trines.every((j) => named.trines.includes(label(raw.palaces[j].name))))
}

// A transformation row points back to the exact star occurrence, including minor stars.
function checkTransformations(raw) {
  const seen = new Map()
  for (const p of raw.palaces) {
    for (const group of groups) {
      p[group].forEach((star, j) => {
        if (star.transformation === null) return
        const ref = '/palaces/' + p.index + '/' + group + '/' + j + '/transformation'
        seen.set(ref, { index: p.index, star })
      })
    }
  }
  for (const t of raw.transformations) {
    const hit = seen.get(t.ref)
    check(hit && hit.index === t.palaceIndex && hit.star.name === t.star &&
      hit.star.transformation === t.type)
    seen.delete(t.ref)
  }
  check(seen.size === 0)
}

function prepare(raw) {
  check(raw.profile === 'openfate-ziwei-natal/1' && raw.palaces.length === 12)
  check(new Set(raw.palaces.map((p) => p.name)).size === 12)
  checkTransformations(raw)
  const { chapters, edition } = readZiweiChart(raw)
  return raw.palaces.map((p, i) => {
    checkPositions(raw, p, i)
    const pointer = '/palaces/' + i
    const empty = p.majorStars.length === 0
    const source = empty ? raw.palaces[p.opposite] : p
    const n = chapters.findIndex((ch) => ch.refs[0] === pointer + '/name')
    check(n >= 0 && n < 12 && source.majorStars.length > 0)
    const { id, rule } = chapters[n]
    const mode = empty ? 'borrow' : 'seat'
    const names = source.majorStars.map((star) => star.name)
    const changed = raw.transformations.some((t) => t.palaceIndex === i)
    check(rule === ['zw', id, mode, names.join('+')].join('.') + (changed ? '.change' : ''))
    const summary = {
      index: i, name: p.name, english: palaceName(p.name), branch: p.branch,
      isLife: p.isLife, isBody: p.isBody, empty, pointer,
    }
    const refs = []
    leafPaths(p, pointer, refs)
    return {
      summary,
      palace: { ...p, ...summary },
      reading: {
        edition, chapter: n + 1, id, rule, mode, sourceIndex: source.index,
        sourcePointer: '/palaces/' + source.index + '/majorStars', names,
      },
      fields: evidence({ chart: raw }, { refs }),
    }
  })
}

function select(rows, target) {
  if (Number.isInteger(target) && target >= 0 && target < 12) return rows[target]
  if (typeof target === 'string') {
    const key = target.trim().toLowerCase()
    const english = rows.find((r) => r.summary.english.toLowerCase() === key)
    if (english) return english
    const name = directions(target).base
    const found = rows.find((r) => label(r.summary.name) === name)
    if (found) return found
  }
  throw RangeError('Use a listed palace name or a zero-based natal index from 0 through 11.')
}

function session(raw) {
  let rows = prepare(raw)
  function requireOpen() {
    if (!raw) throw Error('This Zi Wei palace reader is closed.')
  }
  function read(target) {
    requireOpen()
    const chosen = select(rows, target)
    const { palace: base, reading } = chosen
    const opposite = rows[base.opposite]
    const trines = base.trines.map((i) => rows[i])
    const four = [chosen, opposite, ...trines]
    const transformations = []
    const fields = four.flatMap((r) => r.fields)
    raw.transformations.forEach((change, k) => {
      if (!four.some((r) => r.palace.index === change.palaceIndex)) return
      const pointer = '/transformations/' + k
      transformations.push({ ...change, pointer })
      const refs = []
      leafPaths(change, pointer, refs)
      fields.push(...evidence({ chart: raw }, { refs }))
    })
    const { clock, dayBoundary, leapMonth } = raw.timing
    return structuredClone({
      profile, appVersion, version, system: 'ziwei',
      timing: { clock, dayBoundary, leapMonth },
      base, opposite: opposite.palace, trines: trines.map((r) => r.palace),
      reading, transformations,
      evidence: { root: { document: raw.profile }, fields },
      attribution,
    })
  }
  return Object.freeze({
    list() {
      requireOpen()
      return structuredClone(rows.map((r) => r.summary))
    },
    read,
    // The full root includes the supplied date, minute, offset and longitude.
    root() {
      requireOpen()
      return structuredClone(raw)
    },
    close() {
      rows = raw = undefined
    },
  })
}

/** Build once from a complete chart(input) input. Select by name or native index. */
export function createZiweiPalaceReader(input) {
  return session(natalRoot(input))
}

/** Inspect the chosen palace and its three related placements in one detached response. */
export function ziweiPalaceEvidence(input, target) {
  const reader = createZiweiPalaceReader(input)
  try {
    return reader.read(target)
  } finally {
    reader.close()
  }
}
