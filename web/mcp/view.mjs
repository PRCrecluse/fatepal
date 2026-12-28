import { esc, display } from '../window/format.mjs'
export const picks = [
  '23:00',
  '23:00',
  '01:30',
  '01:30',
  '02:30',
  '02:15',
  '01:45',
  '02:15',
  '07:00',
  '16:28',
  '00:00',
  '12:00',
  '00:10',
  '12:00',
  '12:00',
  '23:00',
  '00:00',
]
export function stamp(example, index) {
  const t = Date.parse(example.date + 'T' + example.from + ':00Z') + 60000 * index
  return new Date(t).toISOString().slice(0, 16)
}
export function indexOf(example, time) {
  const minutes = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))
  const index = (minutes(time) - minutes(example.from) + 1440) % 1440
  return Number.isInteger(index) &&
    index >= 0 &&
    index < example.wallMinutes &&
    stamp(example, index).slice(-5) === time
    ? index
    : -1
}
export function request(id, time) {
  const call = {
    jsonrpc: '2.0',
    id: 2,
    method: 'tools/call',
    params: { name: 'inspect_birth_minute', arguments: { id, time } },
  }
  const events = [
    {
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: {
        protocolVersion: '2025-11-25',
        capabilities: {},
        clientInfo: { name: 'fatepal-examples', version: '1.0.0' },
      },
    },
    { jsonrpc: '2.0', method: 'notifications/initialized' },
    call,
  ]
  const filename = id + '-' + time.replace(':', '') + '.jsonl'
  return {
    call,
    filename,
    lines: events.map((e) => JSON.stringify(e)).join('\n') + '\n',
    command: 'node src/cli.mjs birth-minute ' + id + ' ' + time,
    pipe: 'node src/mcp.mjs < ' + filename,
  }
}
export const columns = [
  'number',
  'utc',
  'offset',
  'hour',
  'lifeBranch',
  'mcSign',
  'baziClock',
  'ziweiClock',
  'termDifferences',
  'daySplit',
  'hourSplit',
  'month',
  'instantMonth',
]
export function render(z, example, index) {
  const local = stamp(example, index)
  const time = local.slice(-5)
  const present = example.slots[time] || []
  const rows = present.map((row) => Object.fromEntries(columns.map((key, i) => [key, row[i]])))
  const status = rows.length === 2 ? 'fold' : rows.length ? 'unique' : 'gap'
  const title = z[status + 'Title']
  const info = rows.length
    ? rows
        .map((r) => {
          const id = r.number - 1
          return `<article class="occurrence" data-row="${id}"><div class="instant"><span>UTC ${esc(r.offset)}</span><time datetime="${esc(r.utc)}"><b>${esc(r.utc.slice(11, 16))} UTC</b><small>${esc(r.utc.slice(0, 10))}</small></time></div><dl>
  <div><dt>${esc(z.hColumn)}</dt><dd>${esc(r.hour)}</dd></div>
  <div><dt>${esc(z.lifeColumn)}</dt><dd>${esc(r.lifeBranch)}</dd></div>
  <div><dt>${esc(z.mcColumn)}</dt><dd>${esc(display(z, 'mcSign', r.mcSign))}</dd></div>
  </dl><div class="clocks"><span>${z.bazi} ${esc(r.baziClock.replace('T', ' '))}</span><span>${z.ziwei} ${esc(r.ziweiClock.replace('T', ' '))}</span></div>
  <div class="point"><b>${esc(z.rowLabel)} ${r.number}</b><code>/rows/${id}</code></div></article>`
        })
        .join('')
    : `<p class="skip">${esc(z.gapBody)} <code>/clock/gaps</code></p>`
  const alerts = [
    rows.some((r) => r.daySplit || r.hourSplit) && z.caveat,
    rows.some((r) => r.termDifferences) && z.monthNote,
  ].filter(Boolean)
  const html = `<div class="signal"><h2>${esc(title)}</h2><span>${status}</span></div>
 <div class="readings ${status}">${info}</div>
 ${alerts.map((s) => '<p class="warn">' + esc(s) + '</p>').join('')}
 <div class="sources"><a href="${esc(example.calculator)}">${esc(z.full)} ↗</a><a href="${esc(example.json)}">${esc(z.data)} ↗</a></div>`
  return { html, time, local, status, request: request(example.id, time) }
}
