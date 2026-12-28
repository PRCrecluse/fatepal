// Build the three standalone house calculators, each with a static Markdown companion.
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import { compareHouses, traceBody } from '../experiments/house-comparison/index.mjs'
import { words, paths } from '../web/house-lab/copy.mjs'
import { inputOf, presets } from '../web/house-lab/report.mjs'
import { page } from '../web/house-lab/page.mjs'
import { markdown } from '../web/house-lab/article.mjs'

const dir = fileURLToPath(new URL('../', import.meta.url))
const read = async (name) => (await readFile(resolve(dir, name), 'utf8')).replace(/\r\n?/g, '\n')
const digest = (value) => "'sha256-" + createHash('sha256').update(value).digest('base64') + "'"

function endpoints(rows, obs) {
  const result = {}
  // The standalone page only needs UTC and coordinates from the fixed public cases.
  for (const line of rows.trim().split('\n')) {
    const row = JSON.parse(line)
    if (!/^FPX-\d{3}$/.test(row.id)) throw Error('Invalid public pair')
    for (const [side, input, summary] of [
      ['A', row.a, row.left],
      ['B', row.b, row.right],
    ]) {
      const id = row.id + '-' + side
      if (
        Object.hasOwn(result, id) ||
        !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.000Z$/.test(summary.instant) ||
        !Number.isFinite(input.latitude) ||
        !Number.isFinite(input.longitude)
      )
        throw Error('Invalid endpoint ' + id)
      result[id] = [summary.instant.slice(0, 19), input.latitude, input.longitude]
    }
  }
  if (
    Object.keys(result).length !== 336 ||
    obs.endpoints.charts !== 336 ||
    obs.endpoints.changed !== 1659 ||
    obs.distinct.charts !== 288 ||
    obs.distinct.changed !== 1375 ||
    obs.uniqueInstants !== 232 ||
    obs.reference.placements !== 1344 ||
    obs.reference.matches !== 1344
  )
    throw Error('Review the published study before rebuilding')
  return result
}

export async function buildHouseLab(out, root = 'https://prcrecluse.github.io/fatepal/') {
  root = new URL(root.endsWith('/') ? root : root + '/').href
  const urls = paths.map((path) => root + path + 'houses/')
  const obs = JSON.parse(await read('experiments/house-comparison/observations.json'))
  const cases = endpoints(await read('data/pairs.jsonl'), obs)
  const css = await read('web/house-lab/style.css')
  const licenses =
    (await read('LICENSE')).trim() +
    '\n\n' +
    (await read('vendor/openfate/astrology-licenses.txt')).trim()
  const bundle = await build({
    absWorkingDir: dir,
    entryPoints: ['web/house-lab/client.mjs'],
    write: false,
    bundle: true,
    platform: 'browser',
    format: 'iife',
    target: 'es2020',
    minify: true,
    legalComments: 'none',
    define: { __HOUSE_CASES__: JSON.stringify(cases) },
  })
  const js = bundle.outputFiles[0].text.replace(/\r\n?/g, '\n')
  if (/<\/script/i.test(js) || /<\/style/i.test(css)) throw Error('Unsafe inline asset')
  const r = compareHouses(inputOf(presets.taipei))
  const t = traceBody(r, 'Venus')
  if (t.wholeSign.house !== 3 || t.equal.house !== 2 || r.changes.changedCount !== 2)
    throw Error('Review the fixed Taipei example')
  for (const [i, url] of urls.entries()) {
    const path = resolve(out, paths[i] + 'houses')
    const context = {
      w: words(i),
      root,
      urls,
      url,
      r,
      t,
      obs,
      ids: Object.keys(cases),
      digest,
      licenses,
      css,
      js,
    }
    await mkdir(path, { recursive: true })
    await writeFile(resolve(path, 'index.html'), page(context))
    await writeFile(resolve(path, 'index.md'), markdown(context))
  }
  return urls
}
