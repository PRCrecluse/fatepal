import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { resolveZone } from '../src/index.mjs'
const examples = JSON.parse(
  execFileSync(process.execPath, ['examples/places.mjs', '--all'], { encoding: 'utf8' }),
)
const expected = {
  ja: ['midnight', 'day', '癸亥', '甲子', 'hour', '甲子'],
  ko: ['solar', 'hour', '癸丑', '壬子', 'day', '癸亥'],
  vi: ['time', 'ascendantSign', 'Scorpio', 'Sagittarius', 'hour', '甲子'],
  'pt-br': ['offset', 'ascendant', 221.9536, 238.9635, 'ascendantSign', 'Scorpio'],
  es: ['offset', 'ascendantSign', 'Leo', 'Virgo', 'day', '甲子'],
  fr: ['solar', 'day', '丙寅', '乙丑', 'ascendant', 11.5526],
  de: ['latitude', 'ascendant', 103.6352, 99.3555, 'midheaven', 340.1496],
  it: ['time', 'hour', '壬子', '癸丑', 'day', '癸亥'],
  id: ['longitude', 'midheaven', 341.1543, 345.6234, 'instant', '2024-02-29T05:09:00.000Z'],
}
const get = (key) => examples.find((o) => o.locale === key)
test('each localized guide changes one input, reproduces the documented change and retains a control', () => {
  assert.equal(examples.length, 9)
  for (const [key, [field, changed, a, b, same, value]] of Object.entries(expected)) {
    const row = get(key)
    assert.deepEqual(row.changedInputs, [field])
    assert.deepEqual([row.left[changed], row.right[changed]], [a, b])
    assert.deepEqual([row.left[same], row.right[same]], [value, value])
    assert(row.synthetic)
    const md = readFileSync('docs/places/' + key + '.md', 'utf8')
    assert(md.includes('node examples/places.mjs ' + key))
    assert(md.includes(row.zone))
    assert(md.includes('https://fatepal.ai/' + key + '/'))
  }
})
test('local clock guides preserve folds, gaps and apparent clock dates', () => {
  for (const key of ['es', 'pt-br']) {
    const { clockA, left, right } = get(key)
    assert.equal(clockA.status, 'fold')
    assert.deepEqual(
      clockA.candidates.map((c) => new Date(c.utc).toISOString()),
      [left.instant, right.instant],
    )
  }
  assert.equal(resolveZone({ date: '2024-03-31', time: '02:30' }, 'Europe/Berlin').status, 'gap')
  assert.equal(get('ja').right.ziweiDate, '2024-03-01')
  assert.equal(get('fr').right.baziClock, '2024-06-30T23:39:30')
  assert.equal(get('ko').right.baziClock, '2024-02-29T00:19:20')
})
