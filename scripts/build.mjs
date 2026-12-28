import { esc, notes } from './offline-notices.mjs'
import fs from 'node:fs'
import { build } from 'esbuild'
const load = (p) => fs.readFileSync(p, 'utf8')
const built = await build({
  entryPoints: ['web/lab.mjs'],
  bundle: true,
  platform: 'browser',
  format: 'iife',
  legalComments: 'inline',
  minify: true,
  write: false,
  target: 'es2022',
  charset: 'utf8',
  define: { 'process.versions.tz': 'null' },
})
const html = load('web/template.html')
  .replace('__LAB__', () => load('web/lab.html'))
  .replace('__LAB_CSS__', () => load('web/lab.css'))
  .replace('__NOTICE__', () => esc(notes))
  .replace('__APP__', () => built.outputFiles[0].text.replace(/<\/script/gi, '<\\/script'))
fs.mkdirSync('dist', { recursive: true })
fs.writeFileSync('dist/index.html', html)
console.log('Built dist/index.html ·', fs.statSync('dist/index.html').size, 'bytes')
