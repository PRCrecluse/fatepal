// SPDX-License-Identifier: MIT
// Also embedded in the static guide. The code maps published IDs only.
export function traceIndex(model) {
  const routes = new Map()
  const first = new Map()
  for (const [id, chart] of Object.entries(model.cases)) {
    let i = 0
    for (const source of ['own', 'swap']) {
      for (const clues of ['2', '3']) {
        for (const basis of ['unknown', 'separate', 'shared']) {
          const row = chart.rows.mcp_checks[i++]
          const request = 'FPH-' + String(row).padStart(3, '0')
          const call = [id, clues, source, basis].join('-')
          const hash = 'trace=' + call
          const kept = model.retained[row]
          const prior = clues === '2' ? chart.candidates : [chart.placement]
          const pillar = source === 'own' ? chart.pillars.split(' ')[3] : chart.proposed
          const state = { hash, id, call, source, clues, basis, row, request, kept, prior, pillar }
          routes.set(hash, state)
          if (!first.has(request)) first.set(request, state)
        }
      }
    }
  }
  return { get: key => routes.get(key) || first.get(key), size: routes.size, distinct: first.size }
}

export function selectedRows(chart, state) {
  return Object.entries(chart.rows).map(([name, offsets]) => [
    name,
    name === 'mcp_checks' ? state.row : offsets[Number(name === 'hours' && state.source === 'swap')],
  ])
}
