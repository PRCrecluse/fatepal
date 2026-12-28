// MIT · build three independently usable, self-contained reports plus Markdown.
import assert from 'node:assert/strict'
import { build } from 'esbuild'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { notes } from './offline-notices.mjs'
import { project } from '../src/index.mjs'
import { studyText } from '../src/date-study-text.mjs'
import { mark, sky } from '../web/personal-report/sky.mjs'
import {
  languages,
  labels,
  prefixes,
  preset,
  words,
  evaluate,
  routes,
  esc as e,
} from '../web/date-study/data.mjs'
import { form, actions, icon, saveControls } from '../web/date-study/form.mjs'
import { overview, evidence } from '../web/date-study/view.mjs'

const base = fileURLToPath(new URL('../', import.meta.url))
const load = (path) => readFileSync(resolve(base, path), 'utf8').replace(/\r\n?/g, '\n')
const sha = (s) => "'sha256-" + createHash('sha256').update(s).digest('base64') + "'"
const suffixes = ['', '.zh-CN', '.zh-TW']
const release = 'timing-v1.0.0'
const codeRoot = project + '/blob/' + release + '/'
const year = '2002-12-01'
function examples(w) {
  const { t } = w
  return [
    [
      t('Why is only one cycle active?', '为什么只有一张盘已起运？', '為什麼只有一張命盤已起運？'),
      t(
        'Both year tables begin with 癸未 in 2002. At 13:00 on 1 December, B has passed 27 November. A still has to reach 17 December.',
        '两张年表都从 2002 年癸未运起算。12 月 1 日 13 时，B 已过 11 月 27 日的起运时点，A 要等到 12 月 17 日。',
        '兩張年表都從 2002 年癸未運起算。12 月 1 日 13 時，B 已過 11 月 27 日的起運時點，A 要等到 12 月 17 日。',
      ),
    ],
    [
      t(
        'Can one minute have two annual pillars?',
        '一分钟内会有两个流年干支吗？',
        '一分鐘內會有兩組流年干支嗎？',
      ),
      t(
        'At UTC+08:00 on 4 February 2024, the calendar changes from 癸卯 to 甲辰 at 16:27:07. The first seven seconds remain on the earlier side.',
        '按 UTC+08:00 和本历表，2024 年 2 月 4 日 16:27:07 由癸卯转为甲辰。这一分钟的前 7 秒仍属癸卯。',
        '以 UTC+08:00 和此曆表計算，2024 年 2 月 4 日 16:27:07 從癸卯轉為甲辰。這一分鐘的前 7 秒仍屬癸卯。',
      ),
    ],
    [
      t('What changes on leap day sixteen?', '闰月十六换了什么？', '閏月十六換了什麼？'),
      t(
        'In chart A, the Zi Wei month starts at index 9 on 8 August 2025. One day later it starts at 10. The first day of regular month seven keeps index 10.',
        'A 盘 2025 年 8 月 8 日的流月命宫索引为 9，次日按闰月后半月规则变成 10。到七月初一仍为 10。',
        'A 盤在 2025 年 8 月 8 日的流月命宮索引為 9，隔天依閏月下半月規則改為 10。到七月初一仍為 10。',
      ),
    ],
    [
      t(
        'Why can 6.0000° give two answers?',
        '同为 6.0000°，为何结果不同？',
        '同為 6.0000°，為何結果不同？',
      ),
      t(
        'At 12:08:50 UTC on 20 March 2024 the Sun’s deviation from A’s natal Saturn is 5.99999227°. A second later it is 6.00000376°. A 6° inclusive limit admits only the first.',
        '2024 年 3 月 20 日 12:08:50 UTC，行运太阳与 A 盘本命土星的合相偏差为 5.99999227°，一秒后为 6.00000376°。容许度设为 6° 时仅前一秒在范围内。',
        '2024 年 3 月 20 日 12:08:50 UTC，行運太陽與 A 盤本命土星的合相偏差為 5.99999227°，一秒後為 6.00000376°。容許度設為 6° 時，只有前一秒在範圍內。',
      ),
    ],
    [
      t('Which 01:30 in New York?', '纽约的哪一个 01:30？', '紐約的哪一個 01:30？'),
      t(
        'On 7 November 2021 the two readings resolve to 05:30 and 06:30 UTC. For A, the Moon–Saturn square is 6.464826° from exact at the first and 5.842934° at the second.',
        '2021 年 11 月 7 日的两个 01:30 分别对应 05:30 和 06:30 UTC。A 盘月土刑相的偏差从 6.464826° 变为 5.842934°。',
        '2021 年 11 月 7 日的兩個 01:30 分別對應 05:30 和 06:30 UTC。A 盤月土四分相的偏差從 6.464826° 變為 5.842934°。',
      ),
    ],
    [
      t(
        'Why withhold both onsets?',
        '为何两个时间都无法显示起运？',
        '為什麼兩個時刻都查不到起運日？',
      ),
      t(
        'Use that repeated hour as the birth record instead. Both offsets resolve, yet the chart clock and the instant return different month pillars on each side. The onset check stops there.',
        '把纽约的重复时间改作出生记录。两种 UTC 偏移都能核实，但每一侧按排盘钟与实际瞬时算出的月柱均不一致，因此保留空值。',
        '改用紐約的重複時間當出生紀錄。兩種 UTC 時差都能核實，但兩盤各自依排盤時鐘和實際時刻得出的月柱都不一致，因此保留空值。',
      ),
    ],
  ]
}
function context(w, root, idx) {
  const { t } = w
  const links = w.tools.map((s, i) => [s, root + prefixes[idx] + routes[i] + '/'])
  return {
    links: [
      ...links,
      [
        t('Check all 60 birth seconds', '核查一分钟内的 60 个出生秒', '核對一分鐘內的 60 個出生秒數'),
        root + prefixes[idx] + 'birth-seconds/',
      ],
      [
        t('Personal report', '个人命盘报告', '個人命盤報告'),
        root + prefixes[idx] + 'personal-report/',
      ],
      [
        t('Code and worked example', '源码与案例', '原始碼與範例'),
        codeRoot + 'docs/date-study' + suffixes[idx] + '.md',
      ],
      [t('Local MCP tools', '本机 MCP 工具', '本機 MCP 工具'), codeRoot + 'docs/local-timing.md'],
      [
        t('Independent checks', '独立复核', '獨立複核'),
        codeRoot + 'experiments/timing-comparison/README.md',
      ],
      [t('Offline edition', '离线版', '離線版'), project + '/releases/tag/' + release],
    ],
    basis: t(
      'Both records use 15 June 1995 at 120°E, 30°N, UTC+08:00 and the female convention. A uses 09:37 and B uses 13:37, civil time. The day starts at 23:00. Birth minutes use second zero.',
      '初始两盘均取 1995 年 6 月 15 日，东经 120°、北纬 30°、UTC+08:00，采用女命排法。A 为 09:37，B 为 13:37，均用民用时，23 点换日。出生分钟按第零秒计算。',
      '預設兩盤都採 1995 年 6 月 15 日，東經 120°、北緯 30°、UTC+08:00，採女命排法。A 為 09:37，B 為 13:37。兩盤皆用民用時間，23 點換日。出生分鐘按第零秒計算。',
    ),
    main: t(
      'At 13:00 UTC+08:00 on 1 December 2002, B’s first cycle has begun and A’s has not. Both have the same four monthly stars. Their monthly Life palaces fall in Property and Health respectively for A and B. The transiting Sun is approaching A’s natal Jupiter and separating from B’s.',
      '查 2002 年 12 月 1 日 13:00（UTC+08:00），B 已起运，A 尚未起运。两张盘的流月四化星相同，流月命宫却分别落在 A 的田宅宫与 B 的疾厄宫。行运太阳与两盘本命木星合相，A 在入相，B 在出相。',
      '查詢 2002 年 12 月 1 日 13:00（UTC+08:00），B 已起運，A 尚未起運。兩張命盤的流月四化星相同，流月命宮分別落在 A 的田宅宮與 B 的疾厄宮。行運太陽與兩盤本命木星合相，A 在入相，B 在出相。',
    ),
    note: t(
      'Use the target as a nominal interval for Da Yun, a Gregorian date for Zi Wei and one instant for the transit. A supplied zone checks the offset using this device’s clock rules. A fixed offset alone cannot detect a clock change.',
      '查大运用名义民用时段，紫微使用所填公历日期，西占使用时段起点。填写时区名后会按本设备的时区规则核对偏移。只填固定偏移无法识别拨钟。',
      '查大運採名義民用時間區間，紫微採填入的西曆日期，西占取區間起點。填入時區名稱後會依裝置的時區規則核對時差。單靠固定時差無法辨識調整時鐘的情形。',
    ),
    limit: t(
      'For cultural study. A chart cannot establish what will happen. Never select a birth time by which result feels right.',
      '仅供文化研究。盘面无法证明未来会发生什么。请勿根据结果是否合意反推出生时刻。',
      '僅供文化研究。命盤無法證明未來會發生什麼。請勿依結果是否符合期待來反推出生時刻。',
    ),
  }
}
function checks() {
  const all = Array.from({ length: 6 }, (_, i) => evaluate(preset(i)))
  const q = all[0],
    a = q.data.left,
    b = q.data.right
  assert.equal(q.target.date, year)
  assert.deepEqual([a.bazi.onset, b.bazi.onset], ['2002-12-17 09:37:00', '2002-11-27 13:37:00'])
  assert.deepEqual(
    [a.ziwei.layers.monthly.seat.name, b.ziwei.layers.monthly.seat.name],
    ['田宅', '疾厄'],
  )
  assert(q.data.equal.monthlyCarriers)
  assert.deepEqual([a.western.rows[0].phase, b.western.rows[0].phase], ['applying', 'separating'])
  assert.deepEqual(
    all[1].data.left.bazi.segments.map((s) => s.firstSecond),
    [0, 7],
  )
  for (const [targetDate, i] of [
    ['2025-08-08', 9],
    ['2025-08-09', 10],
    ['2025-08-23', 10],
  ])
    assert.equal(evaluate({ ...preset(2), targetDate }).data.left.ziwei.layers.monthly.index, i)
  assert.deepEqual(
    ['12:08:50', '12:08:51'].map((targetTime) =>
      evaluate({ ...preset(3), targetTime }).data.western.rows[0].deviationDeg.toFixed(8),
    ),
    ['5.99999227', '6.00000376'],
  )
  assert.deepEqual(
    ['-04:00', '-05:00'].map((offset) =>
      evaluate({ ...preset(4), offset }).data.western.rows[0].deviationDeg.toFixed(6),
    ),
    ['6.464826', '5.842934'],
  )
  for (const k of ['left', 'right'])
    assert.equal(all[5].data[k].bazi.reason, 'PILLAR_TERM_BOUNDARY_MISMATCH')
  return q
}
export async function buildDateStudySite(out, root = 'https://prcrecluse.github.io/fatepal/') {
  const bundle = await build({
    absWorkingDir: base,
    entryPoints: ['web/date-study/client.mjs'],
    bundle: true,
    write: false,
    minify: true,
    metafile: true,
    format: 'iife',
    platform: 'browser',
    target: 'es2022',
    legalComments: 'inline',
    charset: 'utf8',
    define: { 'process.versions.tz': 'null' },
  })
  assert.equal(bundle.outputFiles.length, 1)
  assert.deepEqual(Object.values(bundle.metafile.outputs)[0].imports, [])
  const app = bundle.outputFiles[0].text
    .replace(/\r\n?/g, '\n')
    .replace(/<\/script/gi, '<\\/script')
  const css = load('web/date-study/style.css')
  const license = [
    notes,
    ...['vendor/fatepal/LICENSE', 'node_modules/@openfate/bazi-engine/LICENSE'].map(
      (f) => f + '\n' + load(f),
    ),
  ].join('\n\n')
  const urls = prefixes.map((p) => root + p + 'date-study/')
  const q = checks()
  for (const [idx, lang] of languages.entries()) {
    const w = words(lang),
      { t } = w
    const { links, basis, main, note, limit } = context(w, root, idx)
    const demos = examples(w)
    const canonical = urls[idx],
      title = w.meta + ' · FatePal'
    const schema = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: title,
      url: canonical,
      description: w.description,
      inLanguage: lang,
      author: { '@type': 'Organization', name: 'FatePal', url: 'https://fatepal.ai/' },
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Any',
      license: codeRoot + 'LICENSE',
      featureList: w.tools,
      softwareVersion: '1.0.0',
      isAccessibleForFree: true,
      isBasedOn: {
        '@type': 'SoftwareSourceCode',
        name: 'FatePal Date Study',
        codeRepository: project,
        programmingLanguage: 'JavaScript',
        url: codeRoot + 'src/date-study.mjs',
        license: codeRoot + 'LICENSE',
      },
    }).replaceAll('<', '\\u003c')
    const csp = `default-src 'none'; script-src ${sha(app)} ${sha(schema)}; style-src ${sha(css)}; img-src data:; base-uri 'none'; form-action 'none'; object-src 'none'; connect-src 'none'`
    const langLinks = urls
      .map(
        (url, i) =>
          `<a lang="${languages[i]}" hreflang="${languages[i]}" href="${url}"${i === idx ? ' aria-current="page"' : ''}>${labels[i]}</a>`,
      )
      .join(' ')
    const homepage = t('Chart Lab', '开源工具', '開源工具')
    const launch = t('Six worked examples', '六个可复算示例', '六個可重算範例')
    const guide = t('About the sample', '示例条件与限制', '範例條件與限制')
    const more = t('Explore the calculations', '逐项查证', '逐項查證')
    const html = `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="referrer" content="no-referrer">
<title>${e(title)}</title>
<meta name="description" content="${e(w.description)}">
<link rel="canonical" href="${canonical}">
${urls.map((url, i) => `<link rel="alternate" hreflang="${languages[i]}" href="${url}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${urls[0]}">
<link rel="alternate" type="text/markdown" href="${canonical}index.md">
<meta property="og:title" content="${e(title)}"><meta property="og:url" content="${canonical}">
<meta property="og:type" content="website"><meta property="og:description" content="${e(w.description)}">
<meta name="theme-color" content="#133d33"><link rel="icon" href="data:,">
<script type="application/ld+json">${schema}</script>
<style>${css}</style></head>
<body>
<a href="#summary" class="skip">${t('Skip to comparison', '跳到对照结果', '跳到比對結果')}</a>
<div class="shell">
<header><a href="${root}" class="brand" id="brand">${mark}FatePal</a><div class="toolbar">
<nav aria-label="${t('Language', '语言', '語言')}">${langLinks}</nav>
<a class="home" href="${root}">${homepage} ${icon('arrow')}</a></div></header>
<main>
<div class="hero"><div><span class="eyebrow">${icon('privacy')} ${t('Calculated on this device', '在本机计算', '在這部裝置計算')}</span>
<h1>${w.title}</h1><p>${w.description}</p></div>${sky()}</div>
<noscript><p>${t('The full example is below. Enable JavaScript to change settings.', '下方是完整示例。启用 JavaScript 可自行重算。', '下方是完整範例。啟用 JavaScript 即可變更條件並重算。')}</p></noscript>
<div class="layout">
${form(w)}
<div class="results"><div id="status" role="status" aria-live="polite"></div>
<div id="summary" tabindex="-1">${overview(w, q, 0)}</div>
${actions(w)}
<div id="evidence">${evidence(w, q, root)}</div>
${saveControls(w)}</div>
</div>
<section class="cases" id="examples"><h2>${launch}</h2><div class="examples">
${demos.map(([k, v], i) => `<article id="example-${i + 1}"><h3>${e(k)}</h3><p>${e(v)}</p><button hidden type="button" data-case="${i}">${w.try} ${i + 1} ${icon('arrow')}</button></article>`).join('\n')}
</div></section>
<section class="about"><div><h2>${guide}</h2><p>${e(basis)}</p><p>${e(main)}</p><p>${e(note)}</p><p>${e(limit)}</p></div>
<div><h2>${more}</h2><ul>${links.map(([k, url]) => `<li><a href="${url}">${e(k)}</a></li>`).join('')}
<li><a href="${canonical}index.md">Markdown</a></li></ul></div></section>
</main>
<footer><div class="footline"><a href="${root}">FatePal · ${homepage}</a>
<span>FatePal contributors · OpenFate Engineering · OpenFate · MIT · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></span></div>
<details><summary>${t('Sources and notices', '来源与许可', '出處與授權')}</summary><pre tabindex="0">${e(license)}</pre></details></footer></div>
<script>${app}</script></body></html>
`
    const md = [
      '# ' + title,
      '',
      main,
      '',
      basis,
      '',
      note,
      '',
      limit,
      '',
      studyText(q.data, lang)
        .replace(/^# .*\n\n/, '')
        .replace(/^## ([AB])$/gm, '## ' + t('Chart ', '命盘 ', '命盤 ') + '$1'),
      '## ' + launch,
      '',
      ...demos.flatMap(([k, v]) => ['### ' + k, '', v, '']),
      '## ' + more,
      '',
      '- [' + w.title + '](' + canonical + ')',
      ...links.map(([k, url]) => '- [' + k + '](' + url + ')'),
      ...urls.map((u, i) => '- [' + labels[i] + '](' + u + 'index.md)'),
      '',
      'OpenFate BaZi 2.2.0 · Zi Wei 0.3.0 · Western 0.3.0 · [MIT](' +
        codeRoot +
        'LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)',
      '',
    ].join('\n')
    assert(!/undefined|\[object Object\]|NaN/.test(md))
    const folder = resolve(out, prefixes[idx] + 'date-study')
    mkdirSync(folder, { recursive: true })
    writeFileSync(resolve(folder, 'index.html'), html)
    writeFileSync(resolve(folder, 'index.md'), md)
  }
  return urls
}
