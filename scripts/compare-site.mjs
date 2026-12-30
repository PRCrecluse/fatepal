import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { ruleConditions } from './rule-conditions.mjs'
import { build } from 'esbuild'
import { notes, esc } from './offline-notices.mjs'
import { labels, locales, endings } from '../web/compare/words.mjs'
import { readingComparison } from '../src/reading-comparison.mjs'
import { appVersion, project } from '../src/index.mjs'

const read = (f) => readFileSync(f, 'utf8')
const sha = (s) => "'sha256-" + createHash('sha256').update(s).digest('base64') + "'"
const logo =
  '<svg aria-hidden="true" width="34" height="34" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="18" stroke="#247462"/><circle cx="20" cy="20" r="12" stroke="#247462"/><path d="M20 5L23 17L35 20L23 23L20 35L17 23L5 20Q20 20 20 5Z" fill="#b16a2b"/></svg>'
const source = project + '/blob/main/'
const docs = source + 'docs/reading-comparison.md'
const inputs = source + 'examples/reading-comparison.json'
const languages = ['English', '简体中文', '繁體中文']
const example = JSON.parse(read('examples/reading-comparison.json'))
const results = readingComparison(example.a, example.b)
const item = results.chapters.find((ch) => ch.system === 'bazi' && ch.id === 'love')
const evidence = '/pillars/hour/stemTenGod'
const value = results.fields.bazi[evidence]
const quote = [
  'The synthetic record is for 29 February 2000 at 03:02, UTC+08:00, 121.52° E and 31.18° N. Both charts start the day at midnight and use the female setting. Correcting the clock moves it back to 02:55:27. The day pillar stays 丁巳.',
  '两侧均为模拟记录，2000 年 2 月 29 日 03:02，UTC+08:00，东经 121.52°、北纬 31.18°。均用女性设置和午夜换日。校正后时间退到 02:55:27，日柱仍为丁巳。',
  '兩側均為模擬紀錄，2000 年 2 月 29 日 03:02，UTC+08:00，東經 121.52°、北緯 31.18°。皆採女性設定、午夜換日。校正後的時間回到 02:55:27，日柱仍為丁巳。',
]
const reason = [
  'On side A the monthly and hourly branches both contain 寅. The month and day link is still present on side B, at a different position in the chart. The rule that checks the day and hour separately can no longer find the same link. Always read the pillar roles before matching two references.',
  'A 盘的月支和时支都是寅。B 盘里，月支寅和日支巳的关系还在，只是换了位置。另查日支与时支，巳和寅的关系已经不在。两张盘的数组下标不能直接当成同一条依据。',
  'A 盤的月支、時支都是寅。B 盤的月支寅與日支巳依然有關聯，只是資料位置不同。另看日支與時支，巳與寅的關係已不存在。核對兩張命盤時，要先看柱位再比對索引。',
]
const interpretation = [
  'The interface counts changes in the selected language. Chinese readings and English notes can cite different fields. Each system contributes 13 chapters. A change in one or more cited values does not show which field caused the change in wording.',
  '三套体系各有 13 章。中文原文与英文导读可能引用不同字段，统计按当前所选的解读语言计算。单凭一个引用值变化，无法确认文字变化的原因。',
  '三套系統各有 13 章。中文原文與英文導讀可能引用不同欄位，統計依所選的解讀語言計算。僅憑一個引用值改變，無法確定文字改變的原因。',
]
const credits = [
  'FatePal contributors wrote the comparison and English notes. The underlying engines and Chinese readings are from OpenFate. The code is MIT licensed. Reading content and adaptations use CC BY 4.0.',
  'FatePal 贡献者编写对照功能与英文导读。排盘引擎和中文原文来自 OpenFate。代码采用 MIT 许可，解读内容及改写采用 CC BY 4.0。',
  'FatePal 貢獻者編寫比對功能與英文導讀。排盤引擎和中文原文來自 OpenFate。程式碼採 MIT 授權，解讀內容及改寫採 CC BY 4.0。',
]
export async function buildReader(out, root) {
  const bundle = await build({
    entryPoints: ['web/compare/client.mjs'],
    bundle: true,
    write: false,
    minify: true,
    format: 'iife',
    legalComments: 'inline',
    platform: 'browser',
    target: 'es2022',
    charset: 'utf8',
    define: {
      'process.versions.tz': 'null',
      __FATEPAL_CONDITIONS__: JSON.stringify(ruleConditions()),
    },
  })
  const code = bundle.outputFiles[0].text
    .replace(/<\/script/gi, '<\\/script')
    .replace(/\r\n?/g, '\n')
  const css = (read('web/compare/style.css') + '\n' + read('web/compare/rule-panel.css')).replace(
    /\r\n?/g,
    '\n',
  )
  const urls = endings.map((p) => root + p)
  const method = 'node src/cli.mjs compare-readings examples/reading-comparison.json'
  if (
    item.en.kind !== 'evidence-only' ||
    value.left !== '正官' ||
    value.right !== '偏财' ||
    !results.right.baziClock.endsWith('02:55:27')
  )
    throw Error('Recheck the worked example')
  for (const [i, language] of locales.entries()) {
    const t = labels(language)
    const url = urls[i],
      dir = out + endings[i]
    mkdirSync(dir, { recursive: true })
    const save = (file, data) => writeFileSync(dir + file, data)
    const repeatURL = root + ['', 'zh-cn/', 'zh-tw/'][i] + 'repeated-time/'
    const repeatText = [
      'Compare both occurrences of a birth minute across 24 clock rollbacks',
      '出生时间遇到夏令时回拨，按分钟对照 24 次回拨记录',
      '出生時間遇到日光節約時間結束，逐分鐘比對 24 次時鐘回撥紀錄',
    ][i]
    const langNav = urls
      .map((u, j) =>
        i === j
          ? `<strong lang="${language}">${languages[i]}</strong>`
          : `<a lang="${locales[j]}" hreflang="${locales[j]}" href="${u}">${languages[j]}</a>`,
      )
      .join(' ')
    const title =
      [
        'Compare BaZi, Zi Wei and Western chart readings',
        '八字、紫微与西洋占星双盘报告对照',
        '八字、紫微與西洋占星雙盤報告比對',
      ][i] + ' · FatePal'
    const sample = [
      [
        'A',
        results.left.baziClock,
        results.left.hour,
        value.left,
        results.relationship.left.ruleId,
      ],
      [
        'B',
        results.right.baziClock,
        results.right.hour,
        value.right,
        results.relationship.right.ruleId,
      ],
    ]
    const brief = sample.map((row) => row.join(' · ')).join('\n')
    const records = {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      '@id': url + '#calculator',
      name: title,
      url,
      description: t.intro,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Any',
      isAccessibleForFree: true,
      inLanguage: language,
      author: { '@type': 'Organization', name: 'FatePal', url: 'https://fatepal.ai/' },
      isBasedOn: docs,
      softwareVersion: appVersion,
    }
    const schema = JSON.stringify(records).replaceAll('<', '\\u003c')
    const policy = `default-src 'none'; base-uri 'none'; object-src 'none'; connect-src 'none'; form-action 'none'; style-src ${sha(css)}; script-src ${sha(code)} ${sha(schema)}`
    const desktop = 'FatePal-Comparison-' + language + '.html'
    const worked = `<section id="example"><div class="overline">${t.sample}</div><h2>${t.opening}</h2>
 <p>${quote[i]}</p><pre>${esc(brief)}</pre><p><code>${evidence}</code>　<strong>正官 → 偏财</strong></p><p>${reason[i]}</p>
 <p class="muted">${interpretation[i]}</p><pre>${method}</pre>
 <div class="nav"><a href="${inputs}">${t.sample} · JSON</a><a href="${docs}">${t.guide}</a><a href="${url}index.md">Markdown</a><a href="${source}NOTICE.md">${t.credits}</a></div>
 <p class="muted">${credits[i]}</p>
 <p><a href="${root}${['', 'zh-cn/', 'zh-tw/'][i]}patterns/">${['Check 147 patterns on public cases', '查询 147 条规则的公开样本', '查詢 147 條規則的公開範例'][i]}</a> · <a href="${source}docs/local-rule-evidence.md">${['Local rule evidence', '本地判定依据', '本機判定依據'][i]}</a></p></section>`
    const html = `<!doctype html><html lang="${language}"><head>
 <meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${policy}"><meta name="referrer" content="no-referrer">
 <meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="${esc(t.intro)}">
 <link rel="canonical" href="${url}"><link rel="alternate" type="text/markdown" href="${url}index.md">
 ${urls.map((u, j) => '<link rel="alternate" hreflang="' + locales[j] + '" href="' + u + '">').join('')}<link rel="alternate" hreflang="x-default" href="${urls[0]}">
 <meta property="og:title" content="${title}"><meta property="og:description" content="${esc(t.intro)}"><meta property="og:url" content="${url}"><meta property="og:type" content="website">
 <script type="application/ld+json">${schema}</script><style>${css}</style></head><body>
 <header><a class="brand" href="${root}#lang=${language}">${logo}FatePal</a><nav class="nav" aria-label="${t.language}">${langNav}</nav><a href="${url}index.html" download="${desktop}" id="offline">${t.offline} ↓</a></header>
 <main><div class="hero"><div><div class="overline">FatePal　/　${t.title}</div><h1>${t.question}</h1><p class="intro">${t.intro}</p></div>
 <aside class="preview"><small>${t.sample}　·　UTC+08</small>
 <div class="line"><div><b>03:02:00</b><span>丁巳　壬寅</span></div><div class="arrow" aria-hidden="true">→</div><div><b>02:55:27</b><span>丁巳　辛丑</span></div></div>
 <p>${t.answer}</p></aside></div>
 <p class="muted"><a id="repeat-guide" href="${repeatURL}">${repeatText} ↗</a></p>
 <noscript><p class="hint">${t.fallback}</p></noscript>
 <div id="app"></div>${worked}
 <details id="licenses"><summary>${t.credits} · MIT / CC BY 4.0</summary><pre>${esc(notes)}</pre></details>
 </main><footer><span>FatePal Chart Lab · ${appVersion}</span><a href="${project}">GitHub</a><a href="https://fatepal.ai/${['en/', '', 'zh-tw/'][i]}developers/examples">FatePal.ai · ${t.guide}</a></footer>
 <script>${code}</script></body></html>`
    const article =
      [
        '# ' + t.question,
        t.intro,
        t.answer,
        quote[i],
        '```text\n' + brief + '\n```',
        '`' + evidence + '`　正官 → 偏财',
        reason[i],
        interpretation[i],
        t.or,
        t.privacy,
        t.zoneHelp,
        '[' + repeatText + '](' + repeatURL + ')',
        '```sh\n' + method + '\n```',
        '[' + t.title + '](' + url + ') · [JSON](' + inputs + ') · [' + t.guide + '](' + docs + ')',
        t.limits,
        credits[i],
        '[' + t.credits + '](' + source + 'NOTICE.md)',
        '[' +
          [
            'Check 147 patterns on public cases',
            '查询 147 条规则的公开样本',
            '查詢 147 條規則的公開範例',
          ][i] +
          '](' +
          root +
          ['', 'zh-cn/', 'zh-tw/'][i] +
          'patterns/index.md)',
        urls.map((u, j) => '[' + languages[j] + '](' + u + 'index.md)').join(' · '),
      ].join('\n\n') + '\n'
    save('index.html', html)
    save('index.md', article)
  }
  return urls
}
