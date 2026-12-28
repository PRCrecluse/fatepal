// MIT. Trusted local copies only. No inherited application variables, credentials, network or write grant.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { createInterface } from 'node:readline'

export const options = ['--allow-local-inputs','--allow-personal-reports','--allow-chart-studies','--allow-timing']

export async function connect(cwd, upstream) {
  assert(process.allowedNodeEnvironmentFlags.has('--allow-net'), 'Use Node with support for restricting network access.')
  const args = ['--permission', '--allow-fs-read=' + cwd,
    ...(upstream ? ['--allow-worker','dist/stdio.js'] : ['src/local-mcp.mjs',...options])]
  const child = spawn(process.execPath, args, {
    cwd, windowsHide:true, env:{TZ:'UTC',LANG:'C',LC_ALL:'C'}, stdio:['pipe','pipe','pipe'],
  })
  const closed = once(child,'close')
  child.stderr.resume()
  child.stdin.on('error', () => child.kill())
  const lines = createInterface({input:child.stdout,crlfDelay:Infinity})[Symbol.asyncIterator]()
  const send = (packet) => child.stdin.write(JSON.stringify({jsonrpc:'2.0', ...packet})+'\n')
  const asked = new Set()
  let id = 0
  async function request(method,params,invalid=false) {
    if (method==='tools/call') asked.add(params.name)
    send({method,params,id:++id})
    const timer = setTimeout(()=>child.kill(),30000)
    try {
      const line = await lines.next()
      assert(!line.done)
      const reply = JSON.parse(line.value)
      assert(reply.jsonrpc==='2.0' && reply.id===id)
      if (invalid) {
        assert(!reply.result && reply.error?.code === -32602)
        return reply.error.code
      }
      assert(!reply.error && reply.result)
      return reply.result
    } finally {
      clearTimeout(timer)
    }
  }
  async function close() {
    child.stdin.end()
    const timer = setTimeout(()=>child.kill(),5000)
    try {
      const [code] = await closed
      assert.equal(code,0)
    } finally {
      clearTimeout(timer)
    }
  }
  try {
    const initialized = await request('initialize',{
      protocolVersion:'2025-11-25', capabilities:{},
      clientInfo:{name:'synthetic-timing-comparison',version:'1.0.0'},
    })
    const info = initialized.serverInfo
    assert.equal(info.name,upstream?'openfate-bazi-mcp':'fatepal-local')
    send({method:'notifications/initialized'})
    const {tools,nextCursor} = await request('tools/list',{})
    assert(!nextCursor && tools.length === new Set(tools.map(t=>t.name)).size)
    return {
      info, tools, asked, close,
      async invalid(name,args) {
        assert(!upstream && tools.some((t)=>t.name===name))
        return request('tools/call',{name,arguments:args},true)
      },
      async call(name,args,refusal=false) {
        assert(tools.some((t)=>t.name===name))
        const reply = await request('tools/call',{name,arguments:args})
        if (refusal) {
          assert(reply.isError===true && !reply.structuredContent)
          return {rejected:true}
        }
        assert(!reply.isError && reply.structuredContent)
        const text = reply.content[0].text
        assert(typeof text==='string' && text.length)
        if (upstream) assert.deepEqual(JSON.parse(text),reply.structuredContent)
        return {data:upstream?reply.structuredContent.data:reply.structuredContent,text}
      },
    }
  } catch (error) {
    await close()
    throw error
  }
}
