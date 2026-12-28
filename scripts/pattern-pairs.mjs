import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { topics } from '../src/cases.mjs'
import { loadOutcomes, key } from './rule-outcomes.mjs'
import { csv } from './rule-index.mjs'

export function exportOutcomes(dest, rules) {
  const { data, records } = loadOutcomes()
  assert.deepEqual(
    data.rules,
    rules.map((r) => key(r.system, r.id)),
  )
  const different = records.filter((x) => x.changed)
  writeFileSync(dest + 'outcomes.json', readFileSync('data/rule-outcomes.json'))
  writeFileSync(dest + 'changes.csv', csv(different))
  const init = readFileSync('examples/pattern-evidence.jsonl', 'utf8')
    .trim()
    .split('\n')
    .slice(0, 2)
    .map(JSON.parse)
  const args = rules.flatMap((r) =>
    r.items
      .filter((v) => v.s.id)
      .map(({ s }) => ({ id: s.id, side: s.side, system: r.system, rule: r.id })),
  )
  assert.equal(args.length, 273)
  const calls = args.map((input, n) => ({
    jsonrpc: '2.0',
    id: n + 2,
    method: 'tools/call',
    params: { name: 'explain_pattern', arguments: input },
  }))
  writeFileSync(
    dest + 'requests.jsonl',
    [...init, ...calls].map((x) => JSON.stringify(x)).join('\n') + '\n',
  )
  return data.rows.map((row) => ({ ...row, diff: different.filter((x) => x.id === row.id) }))
}
const names = [
  ['Day boundary', '换日规则', '換日規則'],
  ['Solar time', '真太阳时', '真太陽時'],
  ['Repeated hour', '回拨时刻', '回撥時刻'],
  ['Hour branch', '时辰', '時辰'],
  ['15 minutes', '15 分钟', '15 分鐘'],
  ['Latitude', '纬度', '緯度'],
  ['Longitude', '经度', '經度'],
]
export function pairSection(pairs, t, i, compare) {
  const select = topics
    .map(
      ([slug], n) =>
        '<optgroup label="' +
        names[n][i] +
        '">' +
        pairs
          .filter((p) => p.topic === slug)
          .map(
            ({ id, a, b, diff }) =>
              '<option value="' +
              id +
              '" data-a="' +
              a +
              '" data-b="' +
              b +
              '" data-n="' +
              diff.length +
              '">' +
              id +
              ' · ' +
              diff.length +
              '</option>',
          )
          .join('') +
        '</optgroup>',
    )
    .join('')
  const labels = ['match', 'matched', 'outside', 'miss', 'review', 'needs-input']
    .map(
      (v, n) =>
        ' data-' +
        ['a', 'b', 'x', 'n', 'r', 'u'][n] +
        '="' +
        t[v === 'matched' ? 'match' : v] +
        '"',
    )
    .join('')
  return `<div id="pair-tools"${labels} data-compare="${compare}" data-copy="${t.copy}" data-representative="${t.representative}">
 <label>${t.pair}<select id="pair"><option value="">${t.noneSelected}</option>${select}</select></label>
 <label class="checkbox"><input type="checkbox" id="changed" disabled>${t.only}</label>
 <span id="pair-stats" hidden><b id="total"></b> / 147 ${t.changed}</span>
 <a id="pair-url" href="#FPX-001">${t.tryPair}</a>
 <a id="pair-report" href="${compare}" hidden>${t.browse} →</a>
 </div>`
}
export function pairMD(pairs, i, t, url) {
  return pairs
    .map(({ id, topic, diff }) => {
      const name = names[topics.findIndex(([slug]) => slug === topic)][i]
      return (
        '- [' +
        id +
        '](' +
        url +
        '#' +
        id +
        ') · ' +
        name +
        ' · ' +
        diff.length +
        ' / 147 ' +
        t.changed +
        (diff.length
          ? '\n' +
            diff
              .map(
                (r) =>
                  '  - [' +
                  r.system +
                  '/' +
                  r.rule +
                  '](' +
                  url +
                  '#' +
                  r.system +
                  '-' +
                  r.rule +
                  ') · ' +
                  r.a +
                  ' → ' +
                  r.b,
              )
              .join('\n')
          : '')
      )
    })
    .join('\n')
}
