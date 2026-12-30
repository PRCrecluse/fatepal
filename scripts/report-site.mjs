// MIT · reproducible example and a browser-only editor. No dynamic service is required.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { build } from 'esbuild'
import { notes } from './offline-notices.mjs'
import { appVersion, project } from '../src/index.mjs'
import { reportMarkdown } from '../src/personal-report.mjs'
import {
  languages,
  prefixes,
  titles,
  presets,
  words,
  esc as e,
  getReport,
  presetRequest,
} from '../web/personal-report/model.mjs'
import { editor, themes, icon } from '../web/personal-report/input.mjs'
import { render, actions } from '../web/personal-report/view.mjs'
import { sky, mark } from '../web/personal-report/sky.mjs'

const home = fileURLToPath(new URL('../', import.meta.url))
const read = (f) => readFileSync(resolve(home, f), 'utf8').replace(/\r\n?/g, '\n')
const sha = (s) => "'sha256-" + createHash('sha256').update(s).digest('base64') + "'"
const gh = project + '/blob/main/'
const url = 'https://prcrecluse.github.io/fatepal/'

function examples(w) {
  const { t } = w
  return [
    [
      t('What changes if a day begins at 23:00?', '23 点换日会改变什么？', '23 點換日會改變什麼？'),
      t(
        'On 19 June 2016 at 23:36, UTC+08:00, both charts describe one instant. Starting the day at 23:00 moves the Zi Wei placement date to 20 June. The Career palace keeps Wen Chang with Hua Ke even as the principal stars change.',
        '2016 年 6 月 19 日 23:36，时差为 UTC+08:00。若在 23 点换日，紫微安星日期推到 6 月 20 日。官禄宫的主星读法改变，文昌化科仍在本宫。两盘对应同一个 UTC 时刻。',
        '2016 年 6 月 19 日 23:36，時差為 UTC+08:00。若於 23 點換日，紫微安星日期會移至 6 月 20 日。官祿宮的主星讀法改變，文昌化科仍在本宮。兩盤對應同一個 UTC 時刻。',
      ),
    ],
    [
      t(
        'Can 01:30 refer to two instants?',
        '凌晨 01:30 也会出现两次吗？',
        '凌晨 01:30 也會出現兩次嗎？',
      ),
      t(
        'In New York on 7 November 2021, 01:30 occurred at both 05:30Z and 06:30Z. The UTC offsets were −04:00 and −05:00. The selected chart labels agree. Check the reading and its citations separately. Only a record can identify the right occurrence.',
        '纽约在 2021 年 11 月 7 日回拨时钟。当地 01:30 分别对应 05:30Z 和 06:30Z，时差为 −04:00 和 −05:00。本题选取的盘面标签一致，仍要分开检查文字和依据。判断是哪一次要靠独立记录。',
        '紐約在 2021 年 11 月 7 日將時鐘往回撥。當地 01:30 分別對應 05:30Z 和 06:30Z，時差為 −04:00 和 −05:00。這題選取的命盤標記相同，仍須分開檢查文字與依據。只有獨立紀錄能確認是哪一次。',
      ),
    ],
    [
      t('Can solar time cross an hour boundary?', '真太阳时会跨时辰吗？', '真太陽時會跨時辰嗎？'),
      t(
        'At 115° E on 29 February 2024, 01:04 civil time at UTC+08:00 becomes 00:31:26 on the BaZi solar clock in this example. It crosses the 01:00 boundary. Both Western charts use the same UTC instant.',
        '东经 115°、UTC+08:00，2024 年 2 月 29 日 01:04 在这组算法下换成八字真太阳时为 00:31:26，跨过 01:00 的子丑交界。两张西洋占星盘使用同一个 UTC 时刻。',
        '東經 115°、UTC+08:00，2024 年 2 月 29 日 01:04 依這套算法換算為八字真太陽時是 00:31:26，跨過 01:00 的子丑交界。兩張西洋占星盤採用同一個 UTC 時刻。',
      ),
    ],
    [
      t('Do four minutes change the year and month?', '立春前后四分钟，哪两柱会变？', '立春前後四分鐘，哪兩柱會變？'),
      t(
        'On 4 February 2024 in Beijing, 16:25 and 16:29 straddle the 16:27 Start of Spring. At the two instants, the table moves from 癸卯 乙丑 to 甲辰 丙寅. Both apparent solar clocks still read before 16:27. Check which pair the work reading uses. Recalculating B on the civil clock gives a first cycle start at 19:29.',
        '北京，2024 年 2 月 4 日。16:25 和 16:29 分别在 16:27 立春的前后。按实际瞬间查表，年柱和月柱从癸卯、乙丑变为甲辰、丙寅。两次校正的真太阳时都早于 16:27。打开报告，核对工作解读引用的年月。第二组改用钟表时重排，起运时间为 19:29。',
        '北京，2024 年 2 月 4 日。16:25 和 16:29 分別落在 16:27 立春的前後。依實際時刻查表，年柱和月柱從癸卯、乙丑變為甲辰、丙寅。兩次校正的真太陽時都早於 16:27。開啟報告，確認工作解讀引用哪組年月。第二組改用鐘錶時間重排，起運時間為 19:29。',
      ),
    ],
  ]
}
function resources(w, root, folder) {
  const { t } = w
  return [
    [t('Run the examples', '复算说明', '重算說明'), gh + 'docs/personal-report.md'],
    [t('Source code', '报告源码', '報告原始碼'), gh + 'src/personal-report.mjs'],
    [t('Start of Spring worked example', '立春复算步骤', '立春重算步驟'), gh + 'docs/start-of-spring.md'],
    [t('February 2024 calendar · Hong Kong Observatory', '香港天文台 2024 年 2 月历', '香港天文台 2024 年 2 月曆'), 'https://www.hko.gov.hk/en/gts/astron2024/files/2024cal02.pdf'],
    [t('Tests', '验证用例', '測試案例'), gh + 'test/personal-report.test.mjs'],
    [t('All 39 chapters', '对照 39 章', '對照 39 章'), root + folder + 'compare/'],
    [t('Zi Wei palaces', '紫微十二宫', '紫微十二宮'), root + folder + 'palaces/'],
    [t('Check time zones', '时区检查', '時區檢查'), root + folder + 'local-mcp/#fold'],
    [
      t('Minute-by-minute search', '按分钟反查四柱', '逐分鐘反查四柱'),
      root + folder + 'reverse-bazi/',
    ],
    [t('House systems', '宫制对照', '宮制對照'), root + folder + 'houses/'],
    [t('Credits', '来源与许可', '來源與授權'), gh + 'NOTICE.md'],
  ]
}
function html({ root, w, urls, idx, req, report, body, css, script, license, topics, links }) {
  const { t } = w,
    canonical = urls[idx],
    lang = languages[idx],
    title = w.title + ' · FatePal'
  const lab = t('Chart Lab', '开源工具', '開源工具')
  const schema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: title,
    url: canonical,
    description: w.description,
    inLanguage: lang,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Any',
    browserRequirements: 'JavaScript for custom inputs',
    softwareVersion: report.version,
    author: { '@type': 'Organization', name: 'FatePal', url: 'https://fatepal.ai/' },
    isAccessibleForFree: true,
    license: project + '/blob/main/LICENSE',
    isBasedOn: {
      '@type': 'SoftwareSourceCode',
      name: 'FatePal personal report',
      url: gh + 'src/personal-report.mjs',
      programmingLanguage: 'JavaScript',
      codeRepository: project,
      version: report.version,
      license: project + '/blob/main/LICENSE',
    },
    featureList: [...w.topics, w.inputs, w.download],
  }).replaceAll('<', '\\u003c')
  const csp = `default-src 'none'; script-src ${sha(script)} ${sha(schema)}; style-src ${sha(css)}; img-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'`
  const versions = urls
    .map((href, i) => `<link rel="alternate" hreflang="${languages[i]}" href="${href}">`)
    .join('\n')
  const langLinks = urls
    .map(
      (href, i) =>
        `<a lang="${languages[i]}" hreflang="${languages[i]}" href="${href}"${idx === i ? ' aria-current="page"' : ''}>${titles[i]}</a>`,
    )
    .join(' ')
  const steps = topics
    .map(
      (
        [q, a],
        i,
      ) => `<article id="${presets[i].anchor}"><small>${w.sample} · ${presets[i].id}</small>
 <h3>${e(q)}</h3><p>${e(a)}</p><button hidden type="button" data-preset="${presets[i].id}">${t('Open example', '载入示例', '載入範例')} ${icon('arrow')}</button></article>`,
    )
    .join('')
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="referrer" content="no-referrer">
<title>${e(title)}</title>
<meta name="description" content="${e(w.description)}">
<link rel="canonical" href="${canonical}">
${versions}
<link rel="alternate" hreflang="x-default" href="${urls[0]}">
<link rel="alternate" type="text/markdown" href="${canonical}index.md">
<meta property="og:title" content="${e(title)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${canonical}">
<meta property="og:description" content="${e(w.description)}">
<meta name="theme-color" content="#153e34">
<link rel="icon" href="data:,">
<script type="application/ld+json">${schema}</script>
<style>${css}</style>
</head>
<body><a href="#report" class="skip">${t('Skip to report', '跳到报告', '跳至報告')}</a>
<div class="shell">
<header class="top"><a class="brand" href="${root}">${mark}FatePal</a>
<div class="navright"><nav class="languages" aria-label="${t('Language', '语言', '語言')}">${langLinks}</nav><a class="lab" href="${root}">${lab} ${icon('arrow')}</a></div></header>
<main>
<div class="hero"><div class="intro"><span class="banner">${icon('lock')}${w.here}</span><h1>${w.title}</h1><p>${w.intro}</p></div>${sky()}</div>
<p><a href="${root + prefixes[idx]}birth-time-report/">${t('Unsure of the time? Compare a whole date or a shorter range.', '时辰不详？按一整天或大概时段对照个人报告。', '時辰不詳？用整天或大致時段比對個人報告。')} ↗</a></p>
<div class="main">
${editor(w, req, presets[0].id)}
<section id="report" tabindex="-1" aria-label="${w.title}">
<p id="static-note">${t('Read the complete synthetic example below. Enable JavaScript to change settings locally.', '下方是完整的合成案例。启用 JavaScript 即可在本机修改条件并重新排盘。', '下方是完整的模擬案例。啟用 JavaScript 即可在裝置上變更條件並重新排盤。')}</p>
${themes(w, report.topic)}
<p id="pending" role="status" hidden></p>
<div id="result">${body}</div>
${actions(w)}
</section>
</div>
<section class="trials"><h2>${t('Four time checks you can repeat', '四个可以复算的时间问题', '四個可以重算的時間問題')}</h2><div class="articles">${steps}</div></section>
<section class="sources"><h2>${t('Methods and source files', '方法与来源', '方法與來源')}</h2>
<p>${w.limit} ${t('The examples are synthetic. Changing languages opens a fresh example.', '示例使用合成资料，切换语言时会重新载入示例。', '範例使用模擬資料，切換語言時會重新載入範例。')}</p>
<nav aria-label="${lab}">${links.map(([label, href]) => `<a href="${href}">${label}</a>`).join(' ')}<a href="${canonical}index.md">Markdown</a></nav>
<p>FatePal · MIT · ${t('Adapted readings from', '解读改编自', '解讀改編自')} OpenFate Engineering · <a href="${report.attribution.license}">CC BY 4.0</a></p>
<details><summary>${t('Third-party notices', '第三方声明', '第三方聲明')}</summary><pre tabindex="0">${e(license)}</pre></details>
</section></main>
<footer class="footer"><b>FatePal · ${w.title} ${report.version} · Chart Lab ${appVersion}</b><a href="${project}">GitHub ↗</a></footer>
</div>
<script>${script}</script></body></html>
`
}
function markdown({ w, urls, idx, report, topics, links }) {
  const { t } = w
  return (
    [
      '# ' + w.title + ' · FatePal',
      w.intro,
      urls.map((href, i) => '[' + titles[i] + '](' + href + ')').join(' · '),
      '[' + t('Report without a birth hour','时辰不详的个人报告','時辰不詳的個人報告') + '](' + new URL('../birth-time-report/', urls[idx]).href + ')',
      w.locked + ' ' + w.limit,
      '## ' + t('Four reproducible checks', '四个可以复算的时间问题', '四個可以重算的時間問題'),
      ...topics.map(
        ([q, a], i) =>
          '### ' +
          q +
          '\n\n' +
          a +
          '\n\n[' +
          w.sample +
          ' ' +
          presets[i].id +
          '](' +
          urls[idx] +
          '#' +
          presets[i].anchor +
          ')\n\n```sh\nnode examples/personal-report.mjs ' +
          presets[i].topic +
          ' ' +
          w.language +
          ' ' +
          presets[i].id +
          ' both\n```',
      ),
      '## ' + w.sample + ' · ' + presets[0].id,
      reportMarkdown(report)
        .trim()
        .replace(/^(#+) /gm, '##$1 '),
      '## ' + t('Methods and source files', '方法与来源', '方法與來源'),
      links.map(([label, href]) => '- [' + label + '](' + href + ')').join('\n'),
    ].join('\n\n') + '\n'
  )
}
export async function buildReportSite(out, root = url) {
  const bundle = await build({
    absWorkingDir: home,
    entryPoints: ['web/personal-report/client.mjs'],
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
  const script = bundle.outputFiles[0].text
    .replace(/\r\n?/g, '\n')
    .replace(/<\/script/gi, '<\\/script')
  const css = read('web/personal-report/style.css')
  const license = [
    notes,
    ...['vendor/fatepal/LICENSE', 'node_modules/@openfate/bazi-engine/LICENSE'].map(
      (f) => f + '\n' + read(f),
    ),
  ].join('\n\n')
  const urls = prefixes.map((p) => new URL(p + 'personal-report/', root).href)
  for (const [idx, lang] of languages.entries()) {
    const w = words(lang)
    const req = presetRequest('FPX-018', lang)
    const report = getReport(req)
    const fold = getReport(presetRequest('FPX-049', lang)),
      solar = getReport(presetRequest('FPX-025', lang))
    assert.deepEqual(
      report.sides.map((s) => s.clocks.ziweiDate),
      ['2016-06-19', '2016-06-20'],
    )
    assert.deepEqual(
      fold.sides.map((s) => s.clocks.instant.slice(11, 16)),
      ['05:30', '06:30'],
    )
    assert.equal(solar.sides[1].clocks.baziClock.slice(11), '00:31:26')
    const spring = getReport(presetRequest('FPJ-001', lang)).termReview
    assert.deepEqual(spring.rows.map((x) => x.edge.seconds), [-127, 113])
    assert.deepEqual(spring.rows[1].different, ['year', 'month'])
    const target = resolve(out, prefixes[idx], 'personal-report')
    const data = {
      root,
      w,
      urls,
      idx,
      req,
      report,
      body: render(w, report, req, presets[0].id),
      css,
      script,
      license,
      topics: examples(w),
      links: resources(w, root, prefixes[idx]),
    }
    mkdirSync(target, { recursive: true })
    for (const [key, text] of [
      ['html', html(data)],
      ['md', markdown(data)],
    ]) {
      const displayed = key === 'html' ? text.replace(script, '').replace(e(license), '') : text
      assert(
        !displayed.includes('undefined') && !displayed.includes('[object Object]'),
        lang + ' ' + key,
      )
      writeFileSync(resolve(target, 'index.' + key), text)
    }
  }
  return urls
}
