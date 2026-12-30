// UTC arithmetic here advances each *already labelled* series inside a constant run.
// Converting via the visitor's local time zone would invent or remove rows.
function lookup(windowData, i) {
  if (!Number.isInteger(i) || i < 0 || i >= windowData.count) return null
  const { base, start } = windowData.ranges.find((r) => r.start <= i && i <= r.end)
  const delta = i - start
  if (!delta) return { ...base }
  const advance = (stamp) => {
    const ms = Date.parse(stamp.endsWith('Z') ? stamp : stamp + 'Z') + delta * 60000
    const time = new Date(ms).toISOString()
    return stamp.endsWith('Z') ? time.slice(0, 19) + 'Z' : time.slice(0, stamp.length)
  }
  return { ...base, row: i, source_index: base.source_index + delta,
    utc: advance(base.utc), local: advance(base.local), clock: advance(base.clock) }
}
