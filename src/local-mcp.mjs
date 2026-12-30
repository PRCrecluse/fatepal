#!/usr/bin/env node
// MIT. Standalone stdio entry only. The public MCP server has a separate tool list.
import { once } from 'node:events'

const versions = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05']
const maxBytes = 16 * 1024
const problem = (id, code, message) => ({ jsonrpc: '2.0', id, error: { code, message } })
const invalid = () => problem(null, -32600, 'Invalid request.')
const object = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)
const keys = (o, names) => Object.keys(o).every((k) => names.includes(k))

// JSON.parse silently takes the last value of a repeated key. Distinct spellings
// of a birth time or offset must never override each other. Scan valid JSON only.
function unambiguous(text) {
  const stack = []
  for (const [token, colon] of text.matchAll(/"(?:\\.|[^"\\])*"\s*(:)?|[{}[\]]/g)) {
    if (colon) {
      const name = JSON.parse(token.slice(0, -1))
      const seen = stack.at(-1)
      if (!seen || seen.has(name)) return false
      seen.add(name)
    } else if (token === '{' || token === '[') {
      if (stack.length >= 24) return false
      stack.push(token === '{' ? new Set() : null)
    } else if (token === '}' || token === ']') stack.pop()
  }
  return stack.length === 0
}
function session(appVersion, tools, runTool) {
  let phase = 'new'
  const decoder = new TextDecoder('utf-8', { fatal: true })
  return (bytes) => {
    let request
    try {
      const line = decoder.decode(bytes)
      if (!line.trim()) return
      request = JSON.parse(line)
      if (!unambiguous(line)) return invalid()
    } catch {
      return problem(null, -32700, 'Parse error.')
    }
    if (
      !object(request) ||
      request.jsonrpc !== '2.0' ||
      typeof request.method !== 'string' ||
      !keys(request, ['jsonrpc', 'id', 'method', 'params'])
    )
      return invalid()
    const { method, id, params = {} } = request
    if (id === undefined) {
      if (phase === 'starting' && method === 'notifications/initialized' && object(params))
        phase = 'ready'
      return
    }
    if (!(
      Number.isSafeInteger(id) ||
      (typeof id === 'string' && id.length <= 128 && !/[\x00-\x1f]/.test(id))
    ))
      return invalid()
    const result = (value) => ({ jsonrpc: '2.0', id, result: value })
    const badParams = () =>
      problem(id, -32602, 'Invalid parameters. Use only the documented fields and formats.')
    if (!object(params) || (Object.hasOwn(params, '_meta') && !object(params._meta)))
      return badParams()
    if (method === 'ping') return result({})
    if (method === 'initialize') {
      if (phase !== 'new') return problem(id, -32600, 'Already initialized.')
      if (
        !object(params.capabilities) ||
        !object(params.clientInfo) ||
        typeof params.clientInfo.name !== 'string' ||
        typeof params.clientInfo.version !== 'string' ||
        typeof params.protocolVersion !== 'string'
      )
        return badParams()
      phase = 'starting'
      return result({
        protocolVersion: versions.includes(params.protocolVersion)
          ? params.protocolVersion
          : versions[0],
        serverInfo: { name: 'fatepal-local', version: appVersion },
        capabilities: { tools: {} },
        instructions:
          (typeof FATEPAL_FIXED_KIT === 'undefined' &&
          tools.some((v) => v.name === 'local_birth_time_report') &&
          'Use only explicitly supplied inputs with a trusted client. It may retain requests and results. Omit names, free text and paths. For local_birth_time_report use either input.zone alone or a fixed offset. Keep both occurrences of repeated times and exclude skipped labels. For exact-time charts check timeZone alongside offset. Never infer a birth time or personal history. Cultural study only.') ||
          'Use only explicitly supplied inputs with a trusted client. Keep names, free text, paths and unrelated details out. The client may retain requests and results. Do not infer a birth time, fold candidate or personal history. For a known IANA zone supply timeZone alongside offset. Stop at a gap. Traditional readings are for cultural study.',
      })
    }
    if (phase !== 'ready') return problem(id, -32600, 'Complete initialization first.')
    if (method === 'tools/list') return keys(params, ['_meta']) ? result({ tools }) : badParams()
    if (method !== 'tools/call') return problem(id, -32601, 'Method not found.')
    if (!keys(params, ['name', 'arguments', '_meta']) || typeof params.name !== 'string')
      return badParams()
    const output = runTool(params.name, params.arguments)
    return output ? result(output) : badParams()
  }
}

// All optional groups are excluded from the seven-tool release.
// The two fixed downloads also omit the statements labelled sourceOnly.
function extrasRequested() {
  const options = process.argv.slice(3)
  sourceOnly: if (options.includes('--allow-birth-time-report')) {
    const flags = ['--allow-birth-time-report', '--allow-personal-reports', '--allow-chart-studies', '--allow-timing']
    return process.argv[2] === '--allow-local-inputs' && new Set(options).size === options.length &&
      options.length <= flags.length && options.every((v) => flags.includes(v))
  }
  return (
    process.argv[2] === '--allow-local-inputs' &&
    options.length > 0 && options.length <= 3 &&
    new Set(options).size === options.length &&
    options.every((v) => v === '--allow-personal-reports' || v === '--allow-chart-studies' || v === '--allow-timing')
  )
}
const optionalTools = typeof FATEPAL_SEVEN_TOOL_KIT === 'undefined' && (async () => {
  const options = process.argv.slice(3)
  let base = options.includes('--allow-personal-reports')
    ? await import('./local-personal-report.mjs')
    : await import('./local-tools.mjs')
  if (options.includes('--allow-chart-studies')) {
    const { withChartStudies } = await import('./local-chart-studies.mjs')
    base = withChartStudies(base)
  }
  if (options.includes('--allow-timing')) {
    const { withTiming } = await import('./local-date-study.mjs')
    base = withTiming(base)
  }
  sourceOnly: if (options.includes('--allow-birth-time-report')) {
    const { withTimeReport } = await import('../experiments/time-report/local.mjs')
    base = withTimeReport(base)
  }
  return base
})
async function main() {
  if (
    (typeof FATEPAL_SEVEN_TOOL_KIT !== 'undefined' || !extrasRequested()) &&
    (process.argv.length !== 3 || process.argv[2] !== '--allow-local-inputs')
  ) {
    process.stderr.write(
      'Local tools are off. Enable only with a trusted client using --allow-local-inputs.\n',
    )
    process.exitCode = 2
    return
  }
  const { tools, runTool } =
    (typeof FATEPAL_SEVEN_TOOL_KIT === 'undefined' &&
      extrasRequested() &&
      (await optionalTools())) ||
    (await import('./local-tools.mjs'))
  const { appVersion } = await import('./index.mjs')
  const handle = session(appVersion, tools, runTool)
  const buffer = Buffer.alloc(maxBytes)
  let size = 0,
    tooLong = false
  async function flush() {
    let result
    try {
      result = tooLong
        ? problem(null, -32600, 'Request exceeds 16 KiB.')
        : handle(buffer.subarray(0, size))
    } catch {
      result = problem(null, -32603, 'Request failed.')
    }
    buffer.fill(0, 0, size)
    size = 0
    tooLong = false
    if (result && !process.stdout.write(JSON.stringify(result) + '\n'))
      await once(process.stdout, 'drain')
  }
  // Discard an oversized frame through its LF. Do not parse a suffix as a second request.
  for await (const chunk of process.stdin) {
    let start = 0
    while (start < chunk.length) {
      const lf = chunk.indexOf(10, start)
      const end = lf < 0 ? chunk.length : lf
      if (size + end - start > maxBytes) tooLong = true
      if (!tooLong) size += chunk.copy(buffer, size, start, end)
      if (lf < 0) break
      await flush()
      start = end + 1
    }
  }
  if (size || tooLong) await flush()
}

process.stdout.on('error', () => process.exit(1))
main().catch(() => {
  process.exitCode = 1
})
