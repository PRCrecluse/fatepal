#!/usr/bin/env node
// MIT. One bounded JSON object via stdin. Do not pass identifying data on the command line.
import { timeReport } from './index.mjs'
import { markdown, csv } from './files.mjs'

// Same duplicate-key and depth checks as src/local-mcp.mjs. Parse valid JSON first.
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

async function main() {
  const [mode = '--json'] = process.argv.slice(2)
  if (mode === '--help') {
    process.stdout.write('node experiments/time-report/cli.mjs [--json|--markdown|--csv] < input.json\n')
    return
  }
  if (process.argv.length > 3 || !['--json', '--markdown', '--csv'].includes(mode)) throw Error()
  const chunks = []
  let n = 0
  for await (const chunk of process.stdin) {
    n += chunk.length
    if (n > 4096) throw Error()
    chunks.push(chunk)
  }
  const text = new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks))
  const raw = JSON.parse(text)
  if (!unambiguous(text)) throw Error()
  const result = timeReport(raw)
  process.stdout.write(mode === '--markdown' ? markdown(result) :
    mode === '--csv' ? csv(result) : JSON.stringify(result) + '\n')
}
process.stdout.on('error', () => process.exit(1))
main().catch((e) => {
  const code = /^[A-Z_]{3,24}$/.test(e?.code) ? e.code : 'REQUEST'
  process.stderr.write('Cannot prepare this report. Check the input and conventions (' + code + ').\n')
  process.exitCode = 2
})
