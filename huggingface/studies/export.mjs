// SPDX-License-Identifier: MIT
// Recalculate only the public Chart Studies fixtures in the pinned checkout.
// Source pinning and packaging are handled by build.py.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.argv[2] ? pathToFileURL(resolve(process.argv[2]) + '/') : new URL('../../', import.meta.url)
const load = file => import(new URL(file, root))
const text = file => readFileSync(new URL(file, root), 'utf8')
const { reversePillars, ReverseError } = await load('experiments/pillar-reverse/index.mjs')
const { findBirthWindows, caseFile } = await load('src/birth-windows.mjs')
const { createZiweiPalaceReader } = await load('src/ziwei-palace.mjs')
const { samples } = await load('experiments/house-comparison/samples.mjs')
const { compareHouses, traceBody } = await load('experiments/house-comparison/index.mjs')
const eq = assert.deepEqual
const hash = s => createHash('sha256').update(s).digest('hex')
const canonical = x => JSON.stringify(x, (_, v) =>
  v && typeof v === 'object' && !Array.isArray(v)
    ? Object.fromEntries(Object.keys(v).sort().map(k => [k, v[k]])) : v)
const at = (obj, ref) => ref.slice(1).split('/').reduce((o, k) => o[k], obj)
const minute = 60_000
const tick = s => Date.parse(s + ':00Z')
const label = ms => new Date(ms).toISOString().slice(0, 16)
const utc = ms => new Date(ms).toISOString().slice(0, 19) + 'Z'
const pillar_reverse = [], ziwei_borrowing = [], house_placements = []
const requests = new Set()

function ask(id, source, request, { windowId = null, rejected = false, original } = {}) {
  const query_json = canonical(request)
  assert(!requests.has(query_json), id)
  requests.add(query_json)
  let r, error_code = null
  try {
    r = reversePillars(request)
  } catch (e) {
    if (!rejected || !(e instanceof ReverseError)) throw e
    error_code = e.code
  }
  eq(!r, rejected)
  if (original) eq(Object.fromEntries(Object.keys(original).map(k => [k, r[k]])), original)
  const c = r?.coverage
  const segments = (r?.matches ?? []).map(m => {
    eq(m.first.pillars, request.pillars)
    eq(m.last.pillars, request.pillars)
    return {
      occurrence: m.occurrence, candidates: m.candidates, offset_seconds: Math.round(m.offset * 3600),
      minutes: m.minutes, first_local: m.first.local, last_local: m.last.local,
      first_utc: m.first.utc, last_utc: m.last.utc,
      first_clock: m.first.baziClock, last_clock: m.last.baziClock,
    }
  })
  const anomalies = (r?.anomalies ?? []).map(a => ({
    first_local: a.from, last_local: a.to, status: a.status,
    offsets_seconds: a.offsets.map(o => o.seconds),
    unsupported_seconds: a.offsets.filter(o => o.chartOffset === null).map(o => o.seconds),
  }))
  const probe_candidates = (r?.probe?.candidates ?? []).map(p => ({
    occurrence: p.occurrence, offset_seconds: p.offsetSeconds, utc: p.utc, match: p.match,
    clock: p.baziClock ?? null, pillars: p.pillars ?? null, reason: p.reason ?? null,
  }))
  pillar_reverse.push({
    id, source, window_id: windowId, query_json, status: r?.status ?? 'rejected',
    error_code, cli_exit: rejected ? 2 : r.status === 'incomplete' ? 3 : 0,
    target: r?.query.pillars ?? null, solar: r?.query.solar ?? null, midnight: r?.query.midnight ?? null,
    wall_minutes: c?.wallMinutes ?? null, gap_minutes: c?.gapMinutes ?? null,
    fold_minutes: c?.foldMinutes ?? null, instants: c?.instants ?? null,
    checked: c?.checked ?? null, unsupported: c?.unsupported ?? null,
    matching_minutes: c?.matchingMinutes ?? null, matching_instants: c?.matchingInstants ?? null,
    probe_status: r?.probe?.status ?? null, probe_candidates, segments, anomalies,
  })
  return r
}

// A published search can cover a whole year while another asks about just one minute.
const observations = 'experiments/pillar-reverse/observations.json'
const recorded = JSON.parse(text(observations))
const base = JSON.parse(text('experiments/pillar-reverse/example.json'))
eq(recorded.examples.year.query, base)
for (const [id, original] of Object.entries(recorded.examples)) {
  ask(id, observations + '#/examples/' + id, original.query, { original })
}

// Each FPW target is the four forward columns in the source, never instantYear/instantMonth.
// Expand each search and compare all local, UTC and occurrence tuples in source order.
const key = r => [r.year, r.month, r.day, r.hour].join(' ')
for (const { id, wallMinutes, skipped, repeated } of findBirthWindows().windows) {
  const { input, rows } = JSON.parse(caseFile(id))
  const { date, zone: timeZone, longitude, midnight, solar } = input
  const from = date + 'T' + input.from
  const to = label(tick(from) + (wallMinutes - 1) * minute)
  eq(to.slice(-5), input.to)
  const targets = [...new Set(rows.map(key))]
  const original = recorded.windows.find(w => w.id === id)
  eq(original, { id, targets: targets.length, wallMinutes, skipped, repeated, instants: rows.length })
  for (const [i, pillars] of (targets.length ? targets : [base.pillars]).entries()) {
    const r = ask(id + '.' + (i + 1), 'experiments/pillar-reverse/verify.mjs#L30-L76',
      { from, to, timeZone, longitude, midnight, solar, pillars }, { windowId: id })
    eq(r.status, rows.length ? 'matched' : 'no-instants')
    eq([r.coverage.gapMinutes, r.coverage.foldMinutes, r.coverage.checked], [skipped, repeated, rows.length])
    const expected = rows.filter(x => key(x) === pillars)
    const actual = r.matches.flatMap(m => Array.from({ length: m.minutes }, (_, j) =>
      [label(tick(m.first.local) + j * minute), utc(Date.parse(m.first.utc) + j * minute), m.occurrence, m.candidates]))
    eq(actual, expected.map(x => [x.local, x.utc, x.occurrence, x.candidates]))
    for (const m of r.matches) for (const edge of [m.first, m.last]) {
      eq(edge.baziClock, expected.find(x => x.utc === edge.utc).baziClock)
    }
  }
}

// Literal test inputs where no machine-readable fixture exists. The single NaN
// mutation is excluded because JSON cannot represent it as a number.
const tests = 'test/pillar-reverse.test.mjs'
const single = { ...base, from: base.probe, to: base.probe }
const shortFold = { ...recorded.examples.fold.query, from: '2024-11-03T01:20', to: '2024-11-03T01:40' }
ask('single', tests + '#L67-L73', single)
ask('miss', tests + '#L67-L73', { ...single, pillars: '乙亥 壬午 丁丑 丙午' })
ask('solarRollover', tests + '#L140-L145', {
  ...single, offset: 14, longitude: -179, solar: true, pillars: '庚子 戊子 戊寅 癸亥',
  from: '1901-01-01T00:00', to: '1901-01-01T00:01', probe: '1901-01-01T00:00',
})
ask('quarterOffset', tests + '#L147-L153', { ...single, offset: 5.75 })
ask('reject.tzdb', tests + '#L147-L153', { ...shortFold, requiredTzdb: '1999zzz' }, { rejected: true })
const mutations = {
  leapDate: { from: '1995-02-29T00:00' }, hour24: { to: '1995-06-15T24:00' },
  yearLimit: { to: '2099-01-01T00:00' }, reverse: { from: '1995-06-15T09:39' },
  probe: { probe: '1995-06-15T09:39' }, longitude: { longitude: 190 }, solar: { solar: 1 },
  midnight: { midnight: null }, offsetLimit: { offset: -12.5 }, offsetSeconds: { offset: 8.001 },
  fixedTzdb: { requiredTzdb: '2026e' }, bothZones: { timeZone: 'UTC' },
  invalidPair: { pillars: '甲丑 壬午 丁丑 乙巳' }, missingPair: { pillars: '乙亥 壬午 丁丑' },
  extraField: { name: 'private-marker' }, length: { from: '1995-01-01T00:00', to: '1996-01-02T00:00' },
}
const invalid = {
  null: null, array: [], empty: {},
  ...Object.fromEntries(Object.entries(mutations).map(([id, mutation]) => [id, { ...single, ...mutation }])),
  unknownZone: { ...shortFold, timeZone: 'Test/private-marker' },
}
for (const [id, query] of Object.entries(invalid)) {
  ask('reject.' + id, tests + '#L155-L167', query, { rejected: true })
}

// Retain all three local star lists. Only a chapter's names may come from the opposite palace.
function palaceRows(input) {
  const reader = createZiweiPalaceReader(input)
  try {
    const root = reader.root()
    return reader.list().map(({ index }) => {
      const { base: p, reading: r, transformations, evidence } = reader.read(index)
      const local = transformations.filter(t => t.palaceIndex === index)
      eq(at(root, r.sourcePointer).map(s => s.name), r.names)
      for (const t of local) {
        eq(at(root, t.ref), t.type)
        eq(evidence.fields.find(f => f.pointer === t.ref).value, t.type)
      }
      return {
        palace_index: index, palace: p.english, native_name: p.name, stem: p.stem, branch: p.branch,
        is_life: p.isLife, is_body: p.isBody, empty: p.empty, trines: p.trines, opposite: p.opposite,
        major_stars: p.majorStars, minor_stars: p.minorStars, auxiliary_stars: p.auxiliaryStars,
        local_change_refs: local.map(t => t.ref), chapter: r.chapter, chapter_id: r.id, rule: r.rule,
        mode: r.mode, source_index: r.sourceIndex, source_pointer: r.sourcePointer, source_names: r.names,
      }
    })
  } finally {
    reader.close()
  }
}

const refs = new Map(text('verification/rows.jsonl').trim().split(/\r?\n/).map(s => {
  const r = JSON.parse(s)
  return [r.id + '-' + r.side, r]
}))
const [header, ...lines] = text('experiments/house-comparison/placements.csv').trim().split(/\r?\n/)
const fields = header.split(',')
const placements = new Map(lines.map(line => {
  const values = line.split(',')
  eq(values.length, fields.length)
  const row = Object.fromEntries(fields.map((k, i) => [k, values[i]]))
  return [row.endpoint, row]
}))
const zw = new Map(), west = new Map()
for (const { id, input, request, recorded } of samples()) {
  const rows = palaceRows(input)
  const fingerprint = hash(canonical(rows))
  if (!zw.has(fingerprint)) zw.set(fingerprint, { ids: [], rows })
  const z = zw.get(fingerprint)
  eq(z.rows, rows)
  z.ids.push(id)

  const report = compareHouses(request)
  const { latitude, longitude } = request
  const instant = utc(Date.parse(recorded.instant))
  eq(instant, utc(Date.parse(request.datetime)))
  const key = canonical([instant, latitude, longitude])
  const ref = refs.get(id), csv = placements.get(id)
  eq(ref.utc, instant)
  eq(report.changes.changedCount, Number(csv.changedCount))
  const bodies = report.comparison.positions.map(({ body }, i) => {
    const t = traceBody(report, body)
    const w = t.wholeSign, e = t.equal
    eq([w.house, e.house], [Number(csv[body + 'Whole']), Number(csv[body + 'Equal'])])
    eq([w.disagreement, e.disagreement, w.nearCusp, e.nearCusp], [false, false, false, false])
    eq([at(report, t.longitudeRef), at(report, t.ascendantRef)], [t.longitude, t.ascendant])
    eq([at(report, w.houseRef), at(report, e.houseRef)], [w.house, e.house])
    return {
      utc: instant, latitude, longitude, body, body_index: i, changed: t.changed,
      asc_deg: t.ascendant, body_deg: t.longitude, whole_house: w.house, equal_house: e.house,
      whole_margin_deg: w.nearestCuspDegrees, equal_margin_deg: e.nearestCuspDegrees,
      reference_asc_deg: ref.ascendantRefDeg, reference_body_deg: ref[body.toLowerCase() + 'RefDeg'] ?? null,
    }
  })
  if (!west.has(key)) west.set(key, { ids: [], bodies })
  const h = west.get(key)
  h.ids.push(id)
  eq(csv.firstEquivalent, h.ids[0])
  eq(h.bodies, bodies)
}
for (const [chart_sha256, { ids, rows }] of zw) {
  for (const row of rows) ziwei_borrowing.push({ chart_id: ids[0], aliases: ids, chart_sha256, ...row })
}
for (const { ids, bodies } of west.values()) {
  for (const row of bodies) house_placements.push({ chart_id: ids[0], aliases: ids, ...row })
}
process.stdout.write(JSON.stringify({ pillar_reverse, ziwei_borrowing, house_placements }) + '\n')
