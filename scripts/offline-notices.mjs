import fs from 'node:fs'
const load = (p) => fs.readFileSync(p, 'utf8')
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
export const esc = (x) => x.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
export const notes =
  paths.map((f) => f + '\n' + load(f)).join('\n\n') +
  '\n\n@openfate/true-solar-time 4.0.2 (MIT, OpenFate Engineering)\nhttps://github.com/openfate-ai/true-solar-time'
