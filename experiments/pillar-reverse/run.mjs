// MIT. One UTF-8 JSON object from stdin. Never include input values in diagnostics.
import { reversePillars, ReverseError } from './index.mjs'

async function read() {
  if (process.argv.length !== 2 || process.stdin.isTTY) {
    throw new ReverseError('INPUT', 'Pipe one JSON object to stdin without command-line arguments.')
  }
  const parts = []
  let size = 0
  for await (const bytes of process.stdin) {
    size += bytes.length
    if (size > 4096) throw new ReverseError('SIZE', 'Use a single JSON request of at most 4096 bytes.')
    parts.push(bytes)
  }
  try {
    return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(parts)))
  } catch {
    throw new ReverseError('JSON', 'Expected one UTF-8 JSON object.')
  }
}

try {
  const report = reversePillars(await read())
  process.stdout.write(JSON.stringify(report, null, 2) + '\n')
  if (report.status === 'incomplete') process.exitCode = 3
} catch (error) {
  const reason = error instanceof ReverseError ? error : new ReverseError('INPUT', 'Unable to read this request.')
  process.stderr.write(JSON.stringify({ error: reason.code, message: reason.message }) + '\n')
  process.exitCode = 2
}
