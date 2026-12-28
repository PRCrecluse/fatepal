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
const paths = [
  'LICENSE',
  'vendor/openfate/LICENSE',
  'vendor/openfate/DATASET-LICENSE.md',
  'vendor/openfate/astrology-licenses.txt',
  'vendor/openfate/ziwei-engine/NOTICE.md',
  'vendor/openfate/astrology-engine/NOTICE.md',
  'vendor/openfate/ziwei-engine/vendor/iztro/LICENSE',
  ...['lunar-lite', 'lunar-typescript', 'dayjs', 'i18next'].map(
    (lib) => 'node_modules/' + lib + '/LICENSE',
  ),
  'node_modules/lunar-javascript/LICENSE',
  'node_modules/opencc-js/LICENSE',
  'node_modules/opencc-js/THIRD_PARTY_LICENSES.md',
  'node_modules/opencc-js/LICENSES/Apache-2.0.txt',
]
const esc = (x) => x.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const notes =
  paths.map((f) => f + '\n' + load(f)).join('\n\n') +
  '\n\n@openfate/true-solar-time 4.0.2 (MIT, OpenFate Engineering)\nhttps://github.com/openfate-ai/true-solar-time'
const html = load('web/template.html')
  .replace('__LAB__', () => load('web/lab.html'))
  .replace('__LAB_CSS__', () => load('web/lab.css'))
  .replace('__NOTICE__', () => esc(notes))
  .replace('__APP__', () => built.outputFiles[0].text.replace(/<\/script/gi, '<\\/script'))
fs.mkdirSync('dist', { recursive: true })
fs.writeFileSync('dist/index.html', html)
console.log('Built dist/index.html ·', fs.statSync('dist/index.html').size, 'bytes')
