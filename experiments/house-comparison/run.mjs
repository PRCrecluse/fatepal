// MIT. One JSON input over stdin or a fixed public sample. No user-supplied file paths.
import { compareHouses, HouseError, traceBody } from './index.mjs'

async function read() {
  if (process.stdin.isTTY) throw new HouseError('INPUT', 'Pipe one JSON object to stdin or use --case FPX-001-A.')
  const parts = []
  let count = 0
  for await (const bytes of process.stdin) {
    count += bytes.length
    if (count > 4096) throw new HouseError('SIZE', 'Supply one JSON object of at most 4096 bytes.')
    parts.push(bytes)
  }
  try {
    return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(parts)))
  } catch {
    throw new HouseError('JSON', 'Expected a single UTF-8 JSON object.')
  }
}

try {
  const args = process.argv.slice(2)
  const sample = args[0] === '--case' ? args.splice(0, 2) : null
  const trace = args[0] === '--trace' ? args.splice(0, 2) : null
  if (args.length || (sample && !sample[1]) || (trace && !trace[1])) {
    throw new HouseError('USAGE', 'Optional arguments are --case FPX-001-A and --trace Venus, in that order.')
  }
  const input = sample ? (await import('./samples.mjs')).example(sample[1]) : await read()
  const report = compareHouses(input)
  if (sample) report.sample = sample[1]
  if (trace) report.trace = traceBody(report, trace[1])
  process.stdout.write(JSON.stringify(report, null, 2) + '\n')
} catch (error) {
  const e = error instanceof HouseError ? error : new HouseError('INPUT', 'Unable to read this request.')
  process.stderr.write(JSON.stringify({ error: e.code, message: e.message }) + '\n')
  process.exitCode = 2
}
