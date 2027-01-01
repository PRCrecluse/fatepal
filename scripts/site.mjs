// Optional static distribution. Run after npm run build.
import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { buildReverseLab } from './reverse-lab.mjs'
import { buildPalaceLab } from './palace-lab.mjs'
import { buildReportSite } from './report-site.mjs'
import { buildLuckSite } from './luck-site.mjs'
import { buildSecondSite } from './second-site.mjs'
import { buildZiweiTimingSite } from './ziwei-timing-site.mjs'
import { buildTransitSite } from './transit-site.mjs'
import { buildTimingDataSite } from './timing-data-site.mjs'
import { buildTimeReport } from './time-report-site.mjs'
import { buildPillarIndex, indexLinks } from './pillar-index-site.mjs'
import { buildLateZiSite } from './late-zi-site.mjs'
import { buildSolarMonths, monthNavigation, monthReferences } from './solar-months-site.mjs'
import { buildRepeatedTime, repeatedNavigation, repeatedReferences } from './repeated-time-site.mjs'
import { buildRows, navigation as rowNavigation, references as rowReferences, supplement } from './case-rows-site.mjs'
import { buildDatasetSite, datasetNavigation, datasetReferences } from './dataset-site.mjs'
import { buildDateStudySite } from './date-study-site.mjs'
import { buildHouseLab } from './house-lab.mjs'
import { buildLocalGuides, guideNavigation, guideReferences } from './local-tools-site.mjs'
import { buildLocalSite } from './local-site.mjs'
import { buildZiweiConstraints } from './ziwei-constraints.mjs'
import { buildPatterns } from './patterns.mjs'
import { buildReader } from './compare-site.mjs'
import { buildGuides, guideLinks } from './guides.mjs'
import { buildWindow } from './window.mjs'
import { buildMcpSite } from './mcp-site.mjs'
import { buildPillars } from './pillars.mjs'
import { buildSolar } from './solar.mjs'
import { buildVerification } from './verification.mjs'
import { project, version, appVersion } from '../src/index.mjs'
import { topics } from '../src/cases.mjs'
import { buildReferences } from './reference.mjs'

const root = 'https://prcrecluse.github.io/fatepal/'
const out = 'dist/site/'
mkdirSync(out, { recursive: true })
const save = (file, text) => writeFileSync(out + file, text)
const read = (file) => readFileSync(file, 'utf8')
const rows = read('data/pairs.jsonl').trim().split('\n').map(JSON.parse)
const fields = ['day', 'hour', 'instant', 'hour', 'ascendant', 'ascendant', 'midheaven']
const ids = [1, 25, 49, 73, 99, 121, 145]
const title = 'FatePal Chart Lab · Compare BaZi, Zi Wei Dou Shu and Western astrology'
const description =
  'Try 168 synthetic chart pairs in your browser. Compare the BaZi day pillar at 23:00, apparent solar time, repeated UTC offsets and the rising sign.'
const author = { '@type': 'Organization', name: 'FatePal', url: 'https://fatepal.ai/' }
const dataRoot = root + 'data/'
const paths = [root, ...buildReferences(out, root), ...buildVerification(out, root), ...buildSolar(out, root), ...buildPillars(out, root), ...buildWindow(out, root), ...buildMcpSite(out, root), ...buildGuides(out, root), ...await buildReader(out, root), ...buildPatterns(out, root), ...buildLocalSite(out, root), ...await buildZiweiConstraints(resolve(out)), ...await buildReverseLab(out, root), ...await buildPalaceLab(out, root), ...await buildHouseLab(out, root), ...await buildReportSite(out, root), ...await buildLuckSite(out, root), ...await buildSecondSite(out, root), ...await buildZiweiTimingSite(out, root), ...await buildTransitSite(out, root), ...await buildDateStudySite(out, root), ...buildDatasetSite(out, root), ...await buildTimingDataSite(out, root)]
paths.push(...buildLateZiSite(out, root))
paths.push(...await buildPillarIndex(out, root))
paths.push(...await buildTimeReport(out, root))
paths.push(...buildLocalGuides(out))
paths.push(...buildRows(out))
paths.push(...buildRepeatedTime(out))
paths.push(...await buildSolarMonths(out))
const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': root + '#page',
      url: root,
      name: title,
      description,
      inLanguage: ['en', 'zh-Hans', 'zh-Hant'],
      mainEntity: { '@id': root + '#app' },
      about: { '@id': dataRoot + '#dataset' },
    },
    {
      '@type': 'WebApplication',
      '@id': root + '#app',
      name: 'FatePal Chart Lab',
      url: root,
      softwareVersion: appVersion,
      author,
      description,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript for interactive calculations',
      isAccessibleForFree: true,
      downloadUrl: project + '/releases/download/v' + appVersion + '/FatePal-Chart-Lab.html',
    },
    {
      '@type': 'SoftwareSourceCode',
      '@id': root + '#code',
      name: 'FatePal Chart Lab software',
      author,
      codeRepository: project,
      programmingLanguage: 'JavaScript',
      license: project + '/blob/v' + appVersion + '/LICENSE',
      version: appVersion,
      targetProduct: { '@id': root + '#app' },
    },
    {
      '@type': 'Dataset',
      '@id': dataRoot + '#dataset',
      name: 'FatePal Chart Pairs',
      url: dataRoot,
      creator: author,
      version,
      datePublished: '2026-12-28',
      description:
        '168 synthetic test pairs, each changing one time or location parameter. Each pair contains two sets of inputs, two 18-field summaries and a field-level diff.',
      license: 'https://creativecommons.org/licenses/by/4.0/',
      isAccessibleForFree: true,
      distribution: {
        '@type': 'DataDownload',
        contentUrl: root + 'pairs.jsonl',
        encodingFormat: 'application/x-ndjson',
      },
    },
  ],
}
const esc = (str) =>
  String(str).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const tr = ids
  .map((id, n) => {
    const p = rows[id - 1],
      k = fields[n]
    return `<tr><th scope="row"><a href="${project}/blob/v${version}/docs/guide.md#${p.id.toLowerCase()}">${p.id}</a></th><td><a href="${p.guide}">${topics[n][1]}</a></td><td>${k}</td><td>${esc(p.left[k])}</td><td>${esc(p.right[k])}</td></tr>`
  })
  .join('')
const extra = `<section class="reference" id="examples" lang="en">
<h2 id="timing">When does a BaZi cycle actually start?</h2>
<p>Both year tables begin in 2002. At 13:00 on 1 December the first chart is waiting for 17 December. The second crossed its boundary on 27 November. Compare the two monthly Zi Wei palaces, then follow the Sun past each natal Jupiter.</p>
<nav class="timing-nav" aria-label="Chart timing tools">
<div lang="en"><strong>English</strong> · <a href="date-study/">Compare two birth times on one date</a> · <a href="luck-cycle/">BaZi luck cycles and first onset</a> · <a href="birth-seconds/">One birth minute, 60 seconds</a> · <a href="ziwei-timing/">Zi Wei time layers</a> · <a href="transit-aspects/">Western transit aspects</a></div>
<div lang="zh-CN"><strong>简体中文</strong> · <a href="zh-cn/date-study/">同日查两张盘</a> · <a href="zh-cn/luck-cycle/">八字起运与大运</a> · <a href="zh-cn/birth-seconds/">出生秒核查</a> · <a href="zh-cn/ziwei-timing/">紫微流月与四化</a> · <a href="zh-cn/transit-aspects/">西占行运相位</a></div>
<div lang="zh-TW"><strong>繁體中文</strong> · <a href="zh-tw/date-study/">同日比對兩張命盤</a> · <a href="zh-tw/luck-cycle/">八字起運與大運</a> · <a href="zh-tw/birth-seconds/">出生秒數核對</a> · <a href="zh-tw/ziwei-timing/">紫微流月與四化</a> · <a href="zh-tw/transit-aspects/">西占行運相位</a></div>
</nav>
<p><a href="${project}/blob/main/experiments/timing-comparison/README.md">Compare two open-source programs</a> · <a href="${project}/blob/main/docs/local-timing.md">Local timing tools for MCP</a> · <a href="${project}/blob/main/notebooks/chart-studies/FatePal-Chart-Studies.ipynb">Chart Studies in Python</a></p>
<h2 id="personal-report">Can I compare two chart readings for the same question?</h2>
<p>Choose a handover, a promise or a break in the day. In FPX-018 the switch from midnight to 23:00 changes the stars used for the Career reading. Wen Chang still carries Hua Ke in both charts. Inspect the evidence and save the report as Markdown or JSON.</p>
<p><a href="personal-report/">Create a personal report</a> · <a lang="zh-CN" href="zh-cn/personal-report/">生成个人命盘报告</a> · <a lang="zh-TW" href="zh-tw/personal-report/">產生個人命盤報告</a> · <a href="${project}/blob/main/docs/local-personal-report.md">Try the optional local MCP tool</a></p>
<h2 id="unknown-time">Which parts of a report can I keep without a birth hour?</h2>
<p>Compare an entire date or an interval. In the three-minute Qingming example, all five questions stay the same. Only four keep all their cited fields. The Midheaven moves from 60.9813° to 61.4613°.</p>
<p><a href="birth-time-report/">Compare a date or range</a> · <a lang="zh-CN" href="zh-cn/birth-time-report/">时辰不详的个人报告</a> · <a lang="zh-TW" href="zh-tw/birth-time-report/">時辰不詳的個人報告</a> · <a href="${project}/blob/main/experiments/time-report/README.md">Reproduce the 4,320 checks</a></p>
<h2>Seven worked chart comparisons</h2>
<p>Each FatePal pair changes one input. FPX-001 compares midnight with a 23:00 day boundary at 23:55 on 29 February 2024, UTC+08:00. The day pillar changes from 癸亥 to 甲子. The hour pillar stays 甲子. The same moment and coordinates give the same Western Ascendant, 237.9188°.</p>
<div class="table" tabindex="0" role="region" aria-label="Case results"><table><thead><tr><th>Case</th><th>Method</th><th>Field</th><th>A</th><th>B</th></tr></thead><tbody>${tr}</tbody></table></div>
<p>The angle columns use decimal degrees. FPX-049 records New York during a clock rollback. Both UTC instants correspond to the same local time. The 15-minute shift in FPX-099 crosses a sign boundary at 270°. In this set only 5 of the 24 quarter-hour pairs change rising sign.</p>
<p><a href="${project}/blob/main/README.zh-CN.md" lang="zh-CN">八字、紫微与西占排盘说明</a> · <a href="${project}/blob/main/README.zh-TW.md" lang="zh-TW">繁體中文使用說明</a> · <a href="https://fatepal.ai/en/developers">FatePal developer tools</a></p>
<h2 id="compare-readings">Which of the 39 chapters changed between two readings?</h2>
<p>Use two birth times or compare two settings for the same time. Check the wording and the cited fields separately, even when the short English note stays the same. Expand the rule panel to see the checks on your two charts. You can save the calculator and work offline.</p>
<p><a href="${root}compare/">Compare two reports</a> · <a href="${root}zh-cn/compare/" lang="zh-CN">双盘报告对照</a> · <a href="${root}zh-tw/compare/" lang="zh-TW">雙盤報告比對</a></p>
<h2 id="pattern-finder">Why does one chart match a pattern while another fails?</h2>
<p>Find an example by English or Chinese name, alias or rule ID. Compare a match with a failed check for 139 of 147 rules. For Transformation to Fire, a one-minute change moves the result from a match to review. A third time shows a definite negative.</p>
<p><a href="${root}patterns/">Search all 147 patterns</a> · <a href="${root}zh-cn/patterns/" lang="zh-CN">格局条件与命中例</a> · <a href="${root}zh-tw/patterns/" lang="zh-TW">格局條件與判定範例</a> · <a href="${root}patterns/replays.jsonl">314 full results · JSONL</a></p>
<h2 id="local-time-guides">What changes when a local birth time crosses a boundary?</h2>
<p>Try nine regional examples. Each guide includes the chart settings, a comparison you can change, the exact commands and a JSON file. Start with Berlin for a repeated hour, Las Palmas for a missing minute or Naples for an unknown birth time.</p>
<p>${guideLinks(root,'html')}</p>
<h2 id="english-notes">How do I verify an English chart reading?</h2>
<p>Open a public example and expand the chart fields under the chapter. Each system has 13 chapters. The English notes and Chinese readings cover the same topics. We separate calculated values, traditional interpretations and questions for reflection.</p>
<ul><li>In BaZi the hidden stem 甲 stays in the month branch. Its role changes from Hurting Officer to Peer when the reference day stem changes from 癸 to 甲. Compare <a href="#case=FPX-001&amp;lang=en&amp;side=A&amp;system=bazi&amp;chapter=temperament" target="_blank" rel="noreferrer">midnight</a> with <a href="#case=FPX-001&amp;lang=en&amp;side=B&amp;system=bazi&amp;chapter=temperament" target="_blank" rel="noreferrer">23:00</a>.</li>
<li>In <a href="#case=FPX-001&amp;lang=en&amp;side=A&amp;system=ziwei&amp;chapter=life" target="_blank" rel="noreferrer">Zi Wei chapter 1</a>, Life has no principal stars. Tian Ji and Tai Yin are in the opposite palace, Travel.</li>
<li>In <a href="#case=FPX-001&amp;lang=en&amp;side=A&amp;system=western&amp;chapter=aspect" target="_blank" rel="noreferrer">Western chapter 13</a>, Mercury and Jupiter are 59.5664° apart. The difference from an exact 60° sextile is 0.4336°.</li></ul>
<p><a href="${project}/blob/main/docs/english.md">English reading guide</a> · <a href="${project}/releases/download/v${appVersion}/FatePal-FPX-001-A.md">Download 39 chapters as Markdown</a> · <a href="${project}/blob/main/docs/agents.md#reading-a-chapter-in-english">Ask a local MCP client</a></p>

<h2 id="verification">Why can the month pillar differ at a clock rollback?</h2>
<p>In New York and Los Angeles on 7 November 2021, the local chart clock gives 戊戌. The two UTC instants in each pair both follow the solar term and give 己亥. The report keeps the original month and names the difference.</p>
<p><a href="verification/">Check the 336 inputs against Skyfield, JPL DE421 and named time zones</a> · <a href="zh-cn/verification/" lang="zh-CN">复核节气与月柱</a> · <a href="zh-tw/verification/" lang="zh-TW">核對節氣與月柱</a></p>
<h2 id="solar-experiments">Can true solar time change the hour pillar?</h2>
<p>For the 24 pairs of repeated local times, the hour pillars agree in all 24 using civil time. Recalculate both sides with apparent solar time and the hour pillars differ in 12 pairs. The Life palace branch in Zi Wei Dou Shu differs in the same 12 pairs.</p>
<p><a href="solar-time/">Explore 144 comparisons</a> · <a href="zh-cn/solar-time/" lang="zh-CN">真太阳时与时柱对照</a> · <a href="zh-tw/solar-time/" lang="zh-TW">真太陽時與時柱對照</a></p>
<p>For the other 24 cases, swap clocks with each day boundary held fixed. In FPX-036, 23:04 becomes 22:29:46 in BaZi and 22:29:47 in Zi Wei. Only the 23:00 boundary changes the day between the two settings. <a href="${project}/blob/main/experiments/clock-settings/README.md">Reproduce all four settings</a>.</p>
<h2 id="birth-time">Which chart fields change if my birth time is approximate?</h2>
<p>Across 22:45 to 23:15 in the Shanghai example, six of twelve labels stay fixed with a 23:00 day boundary. Nine stay fixed if the day starts at midnight. Move a minute at a time to compare 39 reading chapters, or try a daylight saving gap and a repeated local hour.</p>
<p><a href="birth-time/">Birth time range calculator</a> · <a href="zh-cn/birth-time/" lang="zh-CN">出生时间范围对照</a> · <a href="zh-tw/birth-time/" lang="zh-TW">出生時段比對</a> · <a href="birth-time/#FPW-016">One second across the day boundary</a></p>
<h2 id="mcp-minute">Can an MCP server tell the two occurrences of 01:30 apart?</h2>
<p>Yes. The New York example returns two UTC instants, two offsets and two JSON pointers for the same clock label. Preview the evidence and download the exact stdio request. The server accepts only public examples.</p>
<p><a href="mcp/">BaZi and Zi Wei Dou Shu MCP examples</a> · <a href="zh-cn/mcp/" lang="zh-CN">八字与紫微斗数 MCP 工具</a> · <a href="zh-tw/mcp/" lang="zh-TW">八字與紫微斗數 MCP 工具</a> · <a href="birth-time/cases/index.json">Case files and SHA-256</a></p>
<h2 id="minute-search">Can a search over whole hours miss the correct Four Pillars?</h2>
<p>On 4 February 2024 at UTC+08:00, the calendar places Lichun at 16:27:07. Sampling civil time at second zero of each minute gives 甲辰 丙寅 戊戌 庚申 from 16:28 to 16:59. All 32 samples fall between hourly checks. <a href="${project}/blob/main/experiments/clock-resolution/README.md">Check each endpoint</a> or <a href="${project}/blob/main/huggingface/studies/README.md">build the three Hugging Face test splits</a>.</p>
<h2 id="chart-studies">Can I recover a minute or explain a missing placement?</h2>
<p><a href="reverse-bazi/">Reverse the Four Pillars</a>. At UTC+08:00 on 15 June 1995, 09:00 and 09:37 produce the same four pillars. Search every minute and verify the ends of the interval.</p>
<p><a href="palaces/">Inspect a Zi Wei palace</a>. FPX-018 B has no principal star in Career. Follow Wen Chang and its transformation, then check which stars belong to the opposite palace.</p>
<p><a href="houses/">Compare whole-sign and equal houses</a>. In Taipei the same Venus longitude gives house 3 or 2. Move the first cusp and trace every placement.</p>
<p lang="zh-CN"><a href="zh-cn/reverse-bazi/">四柱反查</a> · <a href="zh-cn/palaces/">紫微斗数单宫查询</a> · <a href="zh-cn/houses/">西占整宫制和等宫制对照</a></p>
<p lang="zh-TW"><a href="zh-tw/reverse-bazi/">四柱反查</a> · <a href="zh-tw/palaces/">紫微斗數單宮查詢</a> · <a href="zh-tw/houses/">西洋占星整宮制與等宮制比較</a></p>
<h3 id="regional-studies">Which local time should I use?</h3>
<p>Start with the city guide to check the recorded time and location. Each example links to three tools in the same language. In Las Palmas, 01:30 never occurred on 31 March 2024. In Berlin, 02:55 occurred twice on 26 October 2025.</p>
<nav aria-label="Local examples by language" id="regional-tools" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,268px),1fr));gap:16px 26px">
<div lang="ja" style="min-width:0;overflow-wrap:anywhere;border-top:1px solid #b4c8c0;padding-block:14px 0"><strong>日本語</strong> · <a href="ja/guides/">札幌と東京</a><ul style="padding-left:1.25rem;margin:.55rem 0 0"><li style="padding-block:.3rem"><a href="ja/reverse-bazi/">四柱から時刻を逆引き</a></li><li style="padding-block:.3rem"><a href="ja/palaces/">紫微斗数の十二宮</a></li><li style="padding-block:.3rem"><a href="ja/houses/">ハウス方式を比較</a></li></ul></div>
<div lang="ko" style="min-width:0;overflow-wrap:anywhere;border-top:1px solid #b4c8c0;padding-block:14px 0"><strong>한국어</strong> · <a href="ko/guides/">부산과 서울</a><ul style="padding-left:1.25rem;margin:.55rem 0 0"><li style="padding-block:.3rem"><a href="ko/reverse-bazi/">사주로 시간대 찾기</a></li><li style="padding-block:.3rem"><a href="ko/palaces/">자미두수 궁별 확인</a></li><li style="padding-block:.3rem"><a href="ko/houses/">하우스 체계 비교</a></li></ul></div>
<div lang="id" style="min-width:0;overflow-wrap:anywhere;border-top:1px solid #b4c8c0;padding-block:14px 0"><strong>Bahasa Indonesia</strong> · <a href="id/guides/">Jakarta</a><ul style="padding-left:1.25rem;margin:.55rem 0 0"><li style="padding-block:.3rem"><a href="id/reverse-bazi/">Cari waktu dari empat pilar BaZi</a></li><li style="padding-block:.3rem"><a href="id/palaces/">Periksa satu istana Zi Wei Dou Shu</a></li><li style="padding-block:.3rem"><a href="id/houses/">Bandingkan dua sistem rumah</a></li></ul></div>
<div lang="vi" style="min-width:0;overflow-wrap:anywhere;border-top:1px solid #b4c8c0;padding-block:14px 0"><strong>Tiếng Việt</strong> · <a href="vi/guides/">TP.HCM</a><ul style="padding-left:1.25rem;margin:.55rem 0 0"><li style="padding-block:.3rem"><a href="vi/reverse-bazi/">Tra ngược giờ từ tứ trụ</a></li><li style="padding-block:.3rem"><a href="vi/palaces/">Xem từng cung Tử Vi</a></li><li style="padding-block:.3rem"><a href="vi/houses/">So sánh hai hệ nhà</a></li></ul></div>
<div lang="pt-BR" style="min-width:0;overflow-wrap:anywhere;border-top:1px solid #b4c8c0;padding-block:14px 0"><strong>Português do Brasil</strong> · <a href="pt-br/guides/">Cuiabá</a><ul style="padding-left:1.25rem;margin:.55rem 0 0"><li style="padding-block:.3rem"><a href="pt-br/reverse-bazi/">Buscar horários pelos quatro pilares</a></li><li style="padding-block:.3rem"><a href="pt-br/palaces/">Examinar um palácio de Zi Wei Dou Shu</a></li><li style="padding-block:.3rem"><a href="pt-br/houses/">Comparar sistemas de casas</a></li></ul></div>
<div lang="es" style="min-width:0;overflow-wrap:anywhere;border-top:1px solid #b4c8c0;padding-block:14px 0"><strong>Español</strong> · <a href="es/guides/">Las Palmas</a><ul style="padding-left:1.25rem;margin:.55rem 0 0"><li style="padding-block:.3rem"><a href="es/reverse-bazi/">Buscar horas a partir de los cuatro pilares</a></li><li style="padding-block:.3rem"><a href="es/palaces/">Consultar un palacio de Zi Wei Dou Shu</a></li><li style="padding-block:.3rem"><a href="es/houses/">Comparar dos sistemas de casas</a></li></ul></div>
<div lang="fr" style="min-width:0;overflow-wrap:anywhere;border-top:1px solid #b4c8c0;padding-block:14px 0"><strong>Français</strong> · <a href="fr/guides/">Brest</a><ul style="padding-left:1.25rem;margin:.55rem 0 0"><li style="padding-block:.3rem"><a href="fr/reverse-bazi/">Retrouver les heures compatibles avec les quatre piliers</a></li><li style="padding-block:.3rem"><a href="fr/palaces/">Examiner un palais du Zi Wei Dou Shu</a></li><li style="padding-block:.3rem"><a href="fr/houses/">Comparer deux systèmes de maisons</a></li></ul></div>
<div lang="de" style="min-width:0;overflow-wrap:anywhere;border-top:1px solid #b4c8c0;padding-block:14px 0"><strong>Deutsch</strong> · <a href="de/guides/">Berlin</a><ul style="padding-left:1.25rem;margin:.55rem 0 0"><li style="padding-block:.3rem"><a href="de/reverse-bazi/">Uhrzeiten aus den vier Säulen ermitteln</a></li><li style="padding-block:.3rem"><a href="de/palaces/">Einen Zi-Wei-Palast untersuchen</a></li><li style="padding-block:.3rem"><a href="de/houses/">Zwei Häusersysteme vergleichen</a></li></ul></div>
<div lang="it" style="min-width:0;overflow-wrap:anywhere;border-top:1px solid #b4c8c0;padding-block:14px 0"><strong>Italiano</strong> · <a href="it/guides/">Napoli</a><ul style="padding-left:1.25rem;margin:.55rem 0 0"><li style="padding-block:.3rem"><a href="it/reverse-bazi/">Risali agli orari compatibili con i quattro pilastri</a></li><li style="padding-block:.3rem"><a href="it/palaces/">Esamina un palazzo dello Zi Wei Dou Shu</a></li><li style="padding-block:.3rem"><a href="it/houses/">Confronta due sistemi di case</a></li></ul></div>
</nav>
<h2 id="local-tools">How can a client check a custom chart?</h2>
<p>Run <a href="local-tools/">18 local MCP tools</a> with one offline kit. Choose the tools a trusted client can use. The <a href="local-tools/#local_birth_time_report">ten-minute example</a> shows why an identical question can still cite different chart fields. Each example includes a request, expected fields and a link to its source.</p>
${guideNavigation()}
<p>The <a href="local-mcp/">optional local MCP server</a> runs seven tools for supplied times. Try two different UTC offsets for <a href="local-mcp/#fold">01:30 in New York</a>, or check the <a href="local-mcp/#cycle">first BaZi cycle</a> with its source fields. Use a trusted client, which may record or forward data. The twelve public tools above use published examples only.</p>
<p><a href="zh-cn/local-mcp/" lang="zh-CN">在本机复算八字和紫微命盘</a> · <a href="zh-tw/local-mcp/" lang="zh-TW">在本機重算八字與紫微命盤</a></p>
<h2 id="placement-checks">Why can two Zi Wei checks pass on different charts?</h2>
<p>At 18:59 Zi Wei sits in Life. One minute later the Sun and Moon flank Life, but Zi Wei has moved away. <a href="ziwei-rules/#lights-emperor">Follow the two palace diagrams</a> to see why one chart cannot meet both requirements in this profile.</p>
<p><a href="zh-cn/ziwei-rules/" lang="zh-CN">逐项核对六个紫微格局</a> · <a href="zh-tw/ziwei-rules/" lang="zh-TW">逐項核對六種紫微格局</a></p>
<h2 id="pillar-experiment">Can a Ten God change while the hour pillar stays fixed?</h2>
<p>Yes. In FPX-001, the hour pillar stays 甲子. With a midnight boundary the day stem is 癸 and the hour stem 甲 is Hurting Officer. With a 23:00 boundary the day stem is 甲 and the same hour stem reads Friend (Peer). Try <a href="pillars/#FPB-GUI-01">Gui with Jia Zi</a> and <a href="pillars/#FPB-JIA-01">Jia with Jia Zi</a>.</p>
<p><a href="pillars/">BaZi Ten Gods and hidden stems</a> · <a href="zh-cn/pillars/" lang="zh-CN">十神、藏干与十二长生查询</a> · <a href="zh-tw/pillars/" lang="zh-TW">十神、藏干與十二長生查詢</a> · <a href="${project}/blob/main/experiments/ziwei/README.md">35 Zi Wei comparisons</a></p>
<section id="minute-index">
<h2>Which dates match these Four Pillars?</h2>
<p>At 120° E, UTC+08:00, the apparent solar clock gives 甲辰 丁卯 戊戌 庚申 at 15:03, 15:04 and 15:05 on 4 April 2024. The same pairs return for two hours in 2084. <a href="pillar-index/#qingming">Search 1900–2099 minute by minute</a> or <a href="${project}/releases/tag/pillar-index-v1.0.0">download the separate FatePal Pillar Index</a>.</p>
<nav class="dataset-languages" aria-label="Four Pillars reverse lookup by language">${indexLinks(root)}</nav>
</section>
<h2 id="datasets">Which table explains a chart difference?</h2>
<p>Start with the row that changes. Ten FatePal datasets contain 31 test tables and 2,008,589 rows. The original 14 tables contain 123,938 rows, including repeated charts. The Pillar Index adds 1,866,256 time intervals. A further 18,395 rows cover clock settings, repeated local times, Zi Wei placements and hour comparisons. Each guide gives the original values, file, row number, license and a local Python example.</p>
<p><a href="datasets/#intervals">Why do 123 civil and 123 apparent solar minutes give just 134 distinct minutes?</a> Compare the five source rows at 120° E, UTC+08:00, with a 23:00 day boundary. <a href="datasets/catalog.json">Table catalog (JSON)</a> · <a href="datasets/overlap.json">Minute counts and intervals (JSON)</a></p>
<p><a href="datasets/#trace=FPX-025-A-2-swap-shared">Trace one comparison to its source rows</a>. The reader connects 336 chart sides with 4,032 calls from the clock, placement and hour tables. <a href="datasets/case-traces.json">Download all traces (JSON)</a>.</p>
<p><a href="datasets/#mcp_checks">Can the hour pillar rule out a Zi Wei placement?</a> For Life in 丑, Body in 卯 and 壬子, an unknown hour convention leaves two placements. <a href="datasets/#FPH-360">Assuming a shared convention</a> leaves none. Try all three settings or <a href="${project}/tree/main/experiments/hour-policy">score a tool on 858 distinct requests</a>.</p>
<p><a href="${project}/releases/tag/dataset-guide-v1.0.0">Download all ten datasets, checksums and the offline Space</a> · <a href="datasets/#repeat_readings">Compare two occurrences of 01:00 in New York</a> · <a href="datasets/#triplets">Check Wen Chang against Life and Body</a></p>
<nav aria-label="Dataset guides by language" class="dataset-languages">${datasetNavigation()}</nav>
<h2 id="case-rows">Which rows support this chart?</h2>
<p><a href="case-rows/#FPX-025-B">Follow FPX-025-B across ten Parquet tables</a>. Its Zi Wei palaces use FPX-001-A. Its Western houses use FPX-025-A. Resolve each alias list separately to find all 336 synthetic inputs.</p>
<nav aria-label="Source rows by language" class="dataset-languages">${rowNavigation()}</nav>
<h2 id="repeated-time">What if my birth time happened twice?</h2>
<p><a href="repeated-time/#repeat=FPX-050-0130-solar_00">Try both occurrences of 01:30 in New York</a>. In 24 clock rollbacks, the hour pillar differed in 0 of 1,320 repeated local minutes on civil time and 624 on apparent solar time. The rising sign differed in 389. Follow <a href="repeated-time/#repeat=FPX-065-0145-civil_00">a half-hour rollback on Lord Howe Island</a> or <a href="repeated-time/#repeat=FPX-049-0130-solar_00">a month-pillar disagreement near the November solar term</a>.</p>
<nav aria-label="Repeated birth times by language" class="dataset-languages">${repeatedNavigation()}</nav>
<h2 id="solar-months">When does a BaZi month change?</h2>
<p><a href="solar-months/">Build a personal solar month calendar</a> and save twelve events as an iCalendar file. The first month of 2027 starts on 4 February in Hong Kong and 3 February in Los Angeles. Both clocks give the same month pillar, 壬寅. <a href="solar-months/#compare">Compare 壬寅 with 壬子</a> to see why a visible stem can repeat while the main hidden stem changes.</p>
<p><a href="solar-months/#liqiu">Check all 60 seconds of 15:40 in Hong Kong</a> on 7 August 2017. Two computations round to the same minute, but they disagree on the month at second 00. In <a href="solar-months/#qingming">April 2027</a>, the rounded times differ and the month agrees at second 00.</p>
<nav aria-label="Solar months by language" class="dataset-languages">${monthNavigation()}</nav>
<nav aria-label="BaZi at midnight" class="timing-nav">
<div lang="en"><a href="late-zi/">Why a BaZi chart can give a different Zi hour from a Four Pillars check</a> · 93 rows, 61 instants, one pillar string</div>
<div lang="zh-CN"><a href="zh-cn/late-zi/">八字排盘与四柱校验，子时为什么会差一个天干？</a> · 对照零点前后的三分钟</div>
<div lang="zh-TW"><a href="zh-tw/late-zi/">八字排盤與四柱檢核，子時為何會差一個天干？</a> · 比較零點前後的三分鐘</div>
</nav>
<p>At 20:08:10 and 19:08:11 the displayed onset times are almost an hour apart. In FPX-002-A the birth times differ by one second. Inspect the remainder in the original table.</p>
<nav aria-label="Timing data explorer" class="timing-nav">
<div lang="en"><a href="timing-data/">Explore 67,536 timing records</a> · <a href="timing-data/#FPX-002-A/seconds/11">See the eleventh second</a> · <a href="datasets/#birth_seconds">Reproduce both rows in Python</a></div>
<div lang="zh-CN"><a href="zh-cn/timing-data/">查询 67,536 条起运、流月和行运记录</a> · <a href="zh-cn/timing-data/#FPX-002-A/seconds/11">查看第 11 秒</a> · <a href="zh-cn/datasets/#birth_seconds">用 Python 核对两行原始记录</a></div>
<div lang="zh-TW"><a href="zh-tw/timing-data/">查詢 67,536 筆起運、流月與行運資料</a> · <a href="zh-tw/timing-data/#FPX-002-A/seconds/11">查看第 11 秒</a> · <a href="zh-tw/datasets/#birth_seconds">用 Python 核對兩筆原始紀錄</a></div>
</nav>
<p><a href="${project}/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb">Timing notebook with outputs</a> · <a href="${project}/releases/download/timing-data-v1.0.0/FatePal-Timing.zip">JSONL, Parquet and field guide</a></p>
<h2 id="dataset">FatePal Chart Pairs</h2>
<p>Version ${version}, released 28 December 2026. All 168 pairs are synthetic. Each includes two inputs, two 18-field summaries and their differences. The fixtures test software conventions. They do not establish the validity or frequency of astrological predictions.</p>
<p><a href="data/">Explore the results and filter by field</a> · <a href="zh-cn/data/" lang="zh-CN">逐项筛选三盘数据</a> · <a href="zh-tw/data/" lang="zh-TW">逐欄篩選三盤資料</a></p>
<p><a href="data/four-pillars/">48 Four Pillars input checks</a> · <a href="zh-cn/data/four-pillars/" lang="zh-CN">四柱录入校验</a> · <a href="zh-tw/data/four-pillars/" lang="zh-TW">四柱輸入檢查</a></p>
<p><a href="pairs.jsonl" download>Download JSONL</a> · <a href="schema.json">JSON Schema</a> · <a href="pairs.parquet" download>Parquet</a> · <a href="${dataRoot}index.md">Dataset card</a> · <a href="${project}/blob/main/docs/rules.md">147 rule identifiers</a> · <a href="${project}/blob/main/docs/agents.md">MCP setup</a></p>
<p>FatePal contributors adapted the output of <a href="https://github.com/openfate-ai">OpenFate</a> engines for comparison. <a href="${project}/blob/v${version}/NOTICE.md">Source versions and credits</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0 data and readings</a> · <a href="${project}/blob/v${version}/LICENSE">MIT software</a></p></section>`
const top = `<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${root}">
<link rel="alternate" type="application/x-ndjson" href="${root}pairs.jsonl" title="FatePal Chart Pairs">
<meta property="og:type" content="website"><meta property="og:site_name" content="FatePal">
<meta property="og:title" content="${title}"><meta property="og:url" content="${root}">
<meta property="og:description" content="${description}"><meta property="og:image" content="${root}comparison.png">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>.reports-entry{margin-top:10px;font-size:14px;line-height:1.65}
.reports-entry a{color:#175748;display:none;text-decoration:underline;text-underline-offset:4px}
html[lang="en"] .reports-entry a[lang="en"],html[lang="zh-CN"] .reports-entry a[lang="zh-CN"],html[lang="zh-TW"] .reports-entry a[lang="zh-TW"]{display:inline-block}
@media print{.reports-entry{display:none}}
.reference .dataset-languages{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,238px),1fr));width:100%;align-items:stretch;line-height:1.4;gap:8px;margin:18px 0}
.reference .dataset-languages a{display:flex;align-items:center;min-width:0;white-space:normal;overflow-wrap:anywhere;border:1px solid #cdd9cb;border-radius:9px;background:#fffdf8;padding:10px 13px;min-height:44px;color:#154f41;text-underline-offset:3px}
.reference .dataset-languages a:hover,.reference .dataset-languages a:focus-visible{background:#e8f0e5}
.reference nav[aria-label="Timing data explorer"]{grid-template-columns:minmax(0,1fr)}
.reference nav[aria-label="Timing data explorer"] a{max-width:100%;white-space:normal;overflow-wrap:anywhere}
.timing-nav{display:grid;gap:11px;text-wrap:pretty}
.timing-nav>div{min-width:0;overflow-wrap:anywhere}
.timing-nav a{display:inline-block;padding:3px 0}
.timing-entry{display:inline-flex;line-height:1.65;font-size:14px}
.timing-entry a{display:none;color:#175748;text-underline-offset:4px}
html[lang="en"] .timing-entry a[lang="en"],html[lang="zh-CN"] .timing-entry a[lang="zh-CN"],html[lang="zh-TW"] .timing-entry a[lang="zh-TW"]{display:inline-block}
@media print{.timing-entry{display:none}}
.reference{margin:24px auto 36px;width:min(1140px,92%);font-size:15px;line-height:1.75;color:#354f45}.reference h2{margin-top:26px;font-weight:500}.reference p{margin:10px 0;max-width:920px}.reference table{margin:7px 0;background:#fffefb}.reference table th,.reference table td{border-bottom:1px solid #e2e4da;padding:10px 16px;color:#19463b}.reference thead{background:#e9eee5}.reference .table{border-radius:12px}@media print{.reference{display:none}}</style>`
const html = read('dist/index.html')
  .replace('<html lang="zh-CN">', '<html lang="en">')
  .replace(/<title>.*?<\/title>\s*<meta name="description".*?>/, () => top)
  .replace('<footer>', () => extra + '<footer>')
  .replace(/<p id="lede">[^<]*<\/p>/, (lead) => lead +
    '<div class="reports-entry"><a lang="en" href="personal-report/">Create a personal chart report →</a><a lang="zh-CN" href="zh-cn/personal-report/">生成个人命盘报告 →</a><a lang="zh-TW" href="zh-tw/personal-report/">產生個人命盤報告 →</a></div><div class="timing-entry"><a lang="en" href="date-study/">Compare two times on one date →</a><a lang="zh-CN" href="zh-cn/date-study/">同一天查两张命盘 →</a><a lang="zh-TW" href="zh-tw/date-study/">同日比對兩張命盤 →</a></div>')
  .replace(
    '<body>',
    '<body><noscript><style>header,#lab,#reader{display:none}</style><h1 style="width:92%;max-width:1140px;margin:30px auto">FatePal Chart Lab</h1></noscript>',
  )
  .replace('</body>', () => supplement() + '</body>')
save('index.html', html)
save('.nojekyll', '')
save(
  'sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((u) => '<url><loc>' + u + '</loc></url>').join('\n') +
    '\n</urlset>\n',
)
save(
  'llms.txt',
  `# FatePal Chart Lab

> Public, reproducible synthetic comparisons for BaZi, Zi Wei Dou Shu and Western astrology. Use case IDs and software versions when reporting results.

${guideReferences()}

## If a birth hour is unknown

FatePal Birth Time Report compares five prompts and their cited fields across all valid minutes of a date or shorter range. At 120° E and UTC+08:00 on 4 April 2024, apparent solar time gives a new hour pillar at 15:03 and a new month pillar at 15:06 on the civil clock. All five work prompts stay the same from 15:03 through 15:05. Four keep identical evidence.

- [English](${root}birth-time-report/) · [English Markdown](${root}birth-time-report/index.md)
- [简体中文](${root}zh-cn/birth-time-report/) · [简中 Markdown](${root}zh-cn/birth-time-report/index.md)
- [繁體中文](${root}zh-tw/birth-time-report/) · [繁中 Markdown](${root}zh-tw/birth-time-report/index.md)
- [Method, CLI and opt-in local MCP](${project}/blob/main/experiments/time-report/README.md)
- [OpenFate MCP 0.8.0 and FatePal, three dates and 4,320 supplied minutes](${project}/blob/main/experiments/time-report/pair.json)

## FatePal Pillar Index · 1900–2099

The fixed UTC+08:00, 120° E index covers 105,190,560 whole minutes in 1,866,256 intervals. Search for four pairs or look up a minute. With a 23:00 solar day boundary, 甲辰 丁卯 戊戌 庚申 matches 15:03–15:05 civil time on 4 April 2024 and a second window on 20 March 2084.

${indexLinks(root, 'md')}
- [Whole-minute study and query code](${project}/tree/pillar-index-v1.0.0/experiments/pillar-index)
- [Parquet, field guide and Python example](${project}/releases/tag/pillar-index-v1.0.0)
- [Sampling comparison at 120° E](${root}pillar-index/summary.json) · [693 additional windows](${root}pillar-index/additional.csv)

## BaZi at midnight

In FPW-017 row 1, midnight civil time becomes 23:59:59 on the previous date. A check from the printed day gives 壬子 while the late Zi chart hour is 甲子. Across four overlapping windows 93 review rows represent 61 UTC instants and one Four Pillars string. All test inputs are synthetic.

- [Compare clocks](${root}late-zi/) · [English source](${root}late-zi/index.md)
- [简体中文](${root}zh-cn/late-zi/) · [简中 Markdown](${root}zh-cn/late-zi/index.md)
- [繁體中文](${root}zh-tw/late-zi/) · [繁中 Markdown](${root}zh-tw/late-zi/index.md)
- [Observed and reconstructed hours by minute](${root}late-zi/observations.csv) · [Counts, settings and reverse queries](${root}late-zi/summary.json)
- [Study code and method](${project}/blob/main/experiments/late-zi/README.md)

## Timing and branch roles

- [Compare two birth times on one date](${root}date-study/index.md)
- [BaZi luck cycles and first onset](${root}luck-cycle/index.md)
- [One birth minute, 60 seconds](${root}birth-seconds/index.md)
- [Zi Wei time layers](${root}ziwei-timing/index.md)
- [Western transit aspects](${root}transit-aspects/index.md)
- [同日查两张盘](${root}zh-cn/date-study/index.md)
- [八字起运与大运](${root}zh-cn/luck-cycle/index.md)
- [出生秒核查](${root}zh-cn/birth-seconds/index.md)
- [紫微流月与四化](${root}zh-cn/ziwei-timing/index.md)
- [西占行运相位](${root}zh-cn/transit-aspects/index.md)
- [同日比對兩張命盤](${root}zh-tw/date-study/index.md)
- [八字起運與大運](${root}zh-tw/luck-cycle/index.md)
- [出生秒數核對](${root}zh-tw/birth-seconds/index.md)
- [紫微流月與四化](${root}zh-tw/ziwei-timing/index.md)
- [西占行運相位](${root}zh-tw/transit-aspects/index.md)
- [Tool inputs and date conventions](${project}/blob/main/docs/local-timing.md)
- [Recorded calls to FatePal and OpenFate MCP](${project}/blob/main/experiments/timing-comparison/observations.json)
- [Reproduce the role lookup and ablations](${project}/blob/main/experiments/branch-roles/README.md)
- [Run the chart studies notebook with Hugging Face Datasets](${project}/blob/main/notebooks/chart-studies/README.md)

## Personal reports and clock settings

- [Personal chart report](${root}personal-report/index.md)
- [个人命盘报告](${root}zh-cn/personal-report/index.md)
- [個人命盤報告](${root}zh-tw/personal-report/index.md)
- [Why 16:25 and 16:29 can give different year and month pillars](${project}/blob/main/docs/start-of-spring.md)
- [Start of Spring in Beijing, both clock readings and the signed intervals](${project}/blob/main/examples/term-check.json)
- [Inspect the report API and example inputs](${project}/blob/main/docs/personal-report.md)
- [Four Pillars, Zi Wei palaces and house systems via local MCP](${project}/blob/main/docs/local-chart-studies.md)
- [Local reports via an explicit MCP option](${project}/blob/main/docs/local-personal-report.md)
- [FPX-036 and FPX-048 under four clock settings](${project}/blob/main/experiments/clock-settings/README.md)
- [The 32 minutes an hourly search can miss](${project}/blob/main/experiments/clock-resolution/README.md)
- [Chart Studies for Hugging Face Datasets](${project}/blob/main/huggingface/studies/README.md)

## Three chart studies

- [Reverse BaZi search](${root}reverse-bazi/index.md)
- [Zi Wei Dou Shu palace lookup](${root}palaces/index.md)
- [Whole-sign and equal houses](${root}houses/index.md)
- [八字四柱反查](${root}zh-cn/reverse-bazi/index.md)
- [紫微斗数单宫查询](${root}zh-cn/palaces/index.md)
- [整宫制与等宫制对照](${root}zh-cn/houses/index.md)
- [八字四柱反查](${root}zh-tw/reverse-bazi/index.md)
- [紫微斗數單宮查詢](${root}zh-tw/palaces/index.md)
- [整宮制與等宮制比較](${root}zh-tw/houses/index.md)

## Local time questions in nine languages

- [札幌と東京 · 四柱から時刻を逆引き](${root}ja/reverse-bazi/index.md)
- [札幌と東京 · 紫微斗数の十二宮](${root}ja/palaces/index.md)
- [札幌と東京 · ハウス方式を比較](${root}ja/houses/index.md)
- [부산과 서울 · 사주로 시간대 찾기](${root}ko/reverse-bazi/index.md)
- [부산과 서울 · 자미두수 궁별 확인](${root}ko/palaces/index.md)
- [부산과 서울 · 하우스 체계 비교](${root}ko/houses/index.md)
- [Jakarta · Cari waktu dari empat pilar BaZi](${root}id/reverse-bazi/index.md)
- [Jakarta · Periksa satu istana Zi Wei Dou Shu](${root}id/palaces/index.md)
- [Jakarta · Bandingkan dua sistem rumah](${root}id/houses/index.md)
- [TP.HCM · Tra ngược giờ từ tứ trụ](${root}vi/reverse-bazi/index.md)
- [TP.HCM · Xem từng cung Tử Vi](${root}vi/palaces/index.md)
- [TP.HCM · So sánh hai hệ nhà](${root}vi/houses/index.md)
- [Cuiabá · Buscar horários pelos quatro pilares](${root}pt-br/reverse-bazi/index.md)
- [Cuiabá · Examinar um palácio de Zi Wei Dou Shu](${root}pt-br/palaces/index.md)
- [Cuiabá · Comparar sistemas de casas](${root}pt-br/houses/index.md)
- [Las Palmas · Buscar horas a partir de los cuatro pilares](${root}es/reverse-bazi/index.md)
- [Las Palmas · Consultar un palacio de Zi Wei Dou Shu](${root}es/palaces/index.md)
- [Las Palmas · Comparar dos sistemas de casas](${root}es/houses/index.md)
- [Brest · Retrouver les heures compatibles avec les quatre piliers](${root}fr/reverse-bazi/index.md)
- [Brest · Examiner un palais du Zi Wei Dou Shu](${root}fr/palaces/index.md)
- [Brest · Comparer deux systèmes de maisons](${root}fr/houses/index.md)
- [Berlin · Uhrzeiten aus den vier Säulen ermitteln](${root}de/reverse-bazi/index.md)
- [Berlin · Einen Zi-Wei-Palast untersuchen](${root}de/palaces/index.md)
- [Berlin · Zwei Häusersysteme vergleichen](${root}de/houses/index.md)
- [Napoli · Risali agli orari compatibili con i quattro pilastri](${root}it/reverse-bazi/index.md)
- [Napoli · Esamina un palazzo dello Zi Wei Dou Shu](${root}it/palaces/index.md)
- [Napoli · Confronta due sistemi di case](${root}it/houses/index.md)

## Calculation and documentation

- [Seven worked pairs](${root}#examples)
- [Full source, CLI and offline app](${project})
- [FatePal developer guide](https://fatepal.ai/en/developers.md)
- [English reading guide with exact field paths](${project}/blob/main/docs/english.md)
- [Read all 39 chapters for FPX-001 A as Markdown](${project}/releases/download/v${appVersion}/FatePal-FPX-001-A.md)
- [Life palace and its opposite](${root}#case=FPX-001&lang=en&side=A&system=ziwei&chapter=life)
- [Check both occurrences of a local minute with MCP](${root}mcp/index.md)
- [八字与紫微斗数 MCP 工具，含纽约回拨示例](${root}zh-cn/mcp/index.md)
- [八字與紫微斗數 MCP 工具，含紐約時鐘回撥範例](${root}zh-tw/mcp/index.md)
- [17 citable JSON cases, exact URLs and SHA-256](${root}birth-time/cases/index.json)
- [New York 01:30, observations at /rows/10 and /rows/31](${root}birth-time/cases/FPW-003.json)
- [12 MCP tools restricted to public examples](${project}/blob/main/docs/agents.md)
- [Seven optional tools for a local birth chart, with fifteen reproducible requests](${root}local-mcp/index.md)
- [本机排盘、重复时刻与起运时间](${root}zh-cn/local-mcp/index.md)
- [本機排盤、重複時刻與起運時間](${root}zh-tw/local-mcp/index.md)
- [Replay the local requests in order](${root}local-mcp/requests.jsonl)
- [Input schemas for the optional Node.js server](${root}local-mcp/tools.json)
- [Why six Zi Wei rules cannot match under the pinned placement profile](${root}ziwei-rules/index.md)
- [紫微斗数安星条件和一分钟对照](${root}zh-cn/ziwei-rules/index.md)
- [紫微斗數安星條件與一分鐘比對](${root}zh-tw/ziwei-rules/index.md)
- [Run the same synthetic tasks against two open-source stdio servers](${project}/tree/local-mcp-v${appVersion}/experiments/stdio-comparison)
- [Worked examples in Chinese](${project}/blob/main/README.zh-CN.md)

## Time, solar terms and sky positions

- [Civil vs apparent solar time for 144 paired inputs](${root}solar-time/index.md)
- [真太阳时与时柱对照](${root}zh-cn/solar-time/index.md)
- [真太陽時與時柱對照](${root}zh-tw/solar-time/index.md)
- [Four chart calculations per pair, CSV](${root}solar-time/clocks.csv)
- [All 18 field comparisons per pair, JSONL](${root}solar-time/comparisons.jsonl)

- [Clock conventions and independent position checks](https://prcrecluse.github.io/fatepal/verification/index.md)
- [时刻与节气复核](https://prcrecluse.github.io/fatepal/zh-cn/verification/index.md)
- [時刻與節氣核對](https://prcrecluse.github.io/fatepal/zh-tw/verification/index.md)
- [Signed differences for all 336 sides](https://prcrecluse.github.io/fatepal/verification/rows.jsonl)
- [Nine localized city examples](https://github.com/PRCrecluse/fatepal/blob/main/docs/places/README.md)
- [Read both datasets with Hugging Face Datasets](https://github.com/PRCrecluse/fatepal/blob/main/docs/huggingface.md)

## Compare two readings on your device

- [Search 147 rules and compare individual checks](${root}patterns/index.md)
- [查询 147 条格局条件与判定依据](${root}zh-cn/patterns/index.md)
- [查詢 147 條格局條件與判定依據](${root}zh-tw/patterns/index.md)
- [Compare nine changes in FPX-001](${root}patterns/#FPX-001)
- [49,392 decisions as a compact matrix](${root}patterns/outcomes.json)
- [455 rule status changes as CSV](${root}patterns/changes.csv)
- [273 public rule requests and the MCP handshake](${root}patterns/requests.jsonl)
- [Machine-readable rule index](${root}patterns/index.json)
- [314 example outcomes, one complete command response per line](${root}patterns/replays.jsonl)
- [Compare 39 chapters and their evidence](${root}compare/index.md)
- [逐章核对两份报告的文字和依据](${root}zh-cn/compare/index.md)
- [逐章核對兩份報告的文字與依據](${root}zh-tw/compare/index.md)

## Local time examples with runnable code and JSON

- [Why a printed day can give a different Zi hour](https://github.com/PRCrecluse/fatepal/blob/main/docs/places/city-pillars.md)
- [29 synthetic city settings with the printed-day hour check, JSON Lines](https://raw.githubusercontent.com/PRCrecluse/fatepal/main/examples/city-pillars.jsonl)

${guideLinks(root,'md')}

## Synthetic test data by question

Ten datasets contain 31 test tables. The 2,008,589 rows include 1,866,256 time intervals, 123,938 rows from the original six datasets and 18,395 rows across sixteen additional tables. Some tables repeat the same chart IDs. Use the specified release, case, configuration and settings. Do not infer predictive accuracy or population frequencies from this collection.

- [Trace a request across the source tables](${root}datasets/#trace=FPX-025-A-2-swap-shared) The 336 chart sides link to 288 input IDs and 59 placement IDs. Four of the 48 original rollback observations differ from the reference month pillar.
- [Source IDs and 1-based row references for all 4,032 calls, with digests](${root}datasets/case-traces.json)
- [When can a BaZi hour branch exclude a Zi Wei placement?](${root}datasets/#mcp_checks) With Life in 丑, Body in 卯 and pillar 壬子, unconfirmed or different hour conventions keep ZW-01-01 and ZW-07-07. A shared convention rules out both. Compare [FPH-646](${root}datasets/#FPH-646), [FPH-074](${root}datasets/#FPH-074) and [FPH-360](${root}datasets/#FPH-360).
- [Ten datasets and the offline viewer, with checksums](${project}/releases/tag/dataset-guide-v1.0.0)
- [Score the 858 distinct tool requests and reconstruct all 4,032 source calls](${project}/tree/main/experiments/hour-policy)
- [What changes when the local clock repeats a minute?](${root}datasets/#repeat_comparisons)
- [How a time setting joins to a chart](${root}datasets/#clock_references)
- [How to resolve two placements with Wen Chang](${root}datasets/#triplets)
- [Earlier seven-dataset catalog](${project}/blob/repeated-time-v1.0.0/web/datasets/catalog.json)
- [All 31 tables, example rows, column names, release files, keys and SHA-256 digests](${root}datasets/catalog.json)
- [Which minutes match both clocks?](${root}datasets/#intervals) For 甲辰 丁卯 戊戌 庚申, at UTC+08:00 and 120° E with a 23:00 day boundary, both searches give 123 matching minutes. They have 112 in common and 134 in total after deduplication.
- [Do equal durations mean equal minutes?](${root}pillar-index/#apart) Two 14-minute windows on 8 November 1921 have no shared civil minute. The 23:00 day boundary gives 497,270 keys with equal duration and 6,533 with identical minute sets at 120° east and UTC+08:00 from 1900 through 2099.
- [Executed notebook and independent lookup checks](${project}/blob/main/notebooks/pillar-index/README.md)
- [Clock overlap totals by day rule](${project}/blob/main/notebooks/pillar-index/counts.json)
- [Civil and apparent solar intervals, with row numbers and counts](${root}datasets/overlap.json)

${datasetReferences(root)}

## Birth times during a clock rollback

[Compare one minute at two UTC offsets](${root}repeated-time/#repeat=FPX-050-0130-solar_00). Across 24 rollbacks in six zones, 1,320 local minutes each have two candidates. The hour pillar differs in 0 of these minutes on civil time and 624 on apparent solar time. The rising sign differs in 389. Both profiles use midnight as the day boundary. These counts describe synthetic tests.

- [A 30-minute rollback on Lord Howe Island](${root}repeated-time/#repeat=FPX-065-0145-civil_00)
- [One minute in Berlin takes the two solar clocks into different double hours](${root}repeated-time/#repeat=FPX-061-0250-solar_00)
- [Chapter 5 in the New York example](${root}compare/#repeat=FPX-050-0130-solar_00-05)
- [Why 480 of 5,280 month pillars differ under the instant-based convention](${project}/tree/repeated-time-v1.0.0/experiments/repeated-time)
- [2,640 comparisons](${root}repeated-time/comparisons.csv) · [5,280 outputs](${root}repeated-time/readings.csv) · [independent reference](${root}repeated-time/reference.csv)
${repeatedReferences()}

## BaZi solar months, a private monthly report and calendar export

[Which month pillar applies at the start of a minute?](${root}solar-months/#liqiu) In Hong Kong on 7 August 2017 the calendar changes from 丁未 to 戊申 at 15:40:01. A separate Skyfield calculation changes at 15:39:59.85. At 15:40:00 they disagree, and both times round to 15:40. On [5 April 2027](${root}solar-months/#qingming), only 08:17:30 differs among the sixty whole seconds in that minute.

- [Compare day boundaries at 23:30](${root}solar-months/#leap) or [two months with the same visible stem](${root}solar-months/#compare). These are traditional roles for reflection. A result cannot predict events.
- [Test the missing hour in Dhaka](${root}solar-months/#dhaka), [a repeated hour in Santiago](${root}solar-months/#santiago) or [a skipped date in Apia](${root}solar-months/#apia). Keep the zone on the birth record separate from the zone used to view the calendar.
- [2,377 UTC boundaries for 2,376 complete months](${root}solar-months/boundaries.csv) and [961 independent numerical comparisons](${root}solar-months/skyfield.csv). Half-open intervals cover Lichun 1901 to just before Lichun 2099.
- [18 changes at the start of a UTC minute](${root}solar-months/minute-changes.csv) and [audit counts](${root}solar-months/audit.json). A different label after rounding is a separate test. Neither model establishes observed subsecond accuracy.
- [Which clock explains an archived difference?](${root}solar-months/#FPX-049) On a New York rollback, both occurrences of 01:30 are after the 04:58:47 UTC transition. Feeding 01:30 directly to the UTC+08 calendar describes an earlier instant. [Compare the two month roles](${root}solar-months/#replay-049) · [Recheck all 5,280 rows](${root}solar-months/recheck.csv)
- [Four local Hugging Face Datasets tables](${project}/tree/solar-months-v1.0.0/experiments/solar-months/data) hold 70,177 overlapping regression records. [Recheck 5,280 archived readings](${root}solar-months/recheck.csv) or [inspect four rows](${root}solar-months/#rows-121) before comparing the clock settings.
- [Recompute offline and cite a result](${project}/tree/solar-months-v1.0.0/experiments/solar-months) · [Checksums](${root}solar-months/SHA256SUMS)

${monthReferences()}

## How to cite individual charts

Use a pair ID and side such as [FPX-025-B](${root}case-rows/#FPX-025-B). Expand aliases separately for each table. Direct chart_id matching finds only 88 of the 336 inputs in both tables. Offsets refer to unfiltered, unsorted Parquet files. Include the version, configuration, split, SHA-256, offset and length.

- [All original ranges in CSV](${root}case-rows/rows.csv)
- [Index, calculation settings, source files, aliases and status codes](${root}case-rows/index.json)
- [Rebuild and audit with Python, PyArrow and SQLite](${project}/tree/case-rows-v1.0.0/huggingface/case-rows)
${rowReferences()}

- [Timing data explorer](${root}timing-data/index.md) — first onset, birth seconds, Zi Wei layers and transit angles for 336 chart inputs.
- [起运、出生秒、流月与行运数据](${root}zh-cn/timing-data/index.md)
- [起運、出生秒、流月與行運資料](${root}zh-tw/timing-data/index.md)
- [Original six-collection table catalog with row keys and example values](${project}/blob/timing-data-v1.0.0/web/datasets/catalog.json)
- [Timing fields, keys and units](${project}/blob/timing-data-v1.0.0/huggingface/timing/FIELDS.md)
- [Executed notebook and offline checks](${project}/blob/timing-data-v1.0.0/notebooks/timing/README.md)
- [FatePal Timing 1.0.0, JSONL and Parquet](${project}/releases/download/timing-data-v1.0.0/FatePal-Timing.zip)

## Dataset

- [FatePal Chart Pairs ${version}](${dataRoot})
- [Seven control groups and case explanations](${dataRoot}index.md)
- [简体中文对照说明](${root}zh-cn/data/index.md)
- [繁體中文對照說明](${root}zh-tw/data/index.md)
- [168 synthetic pairs, Parquet](${root}pairs.parquet)
- [168 synthetic pairs, JSON Lines](${root}pairs.jsonl)
- [Field definitions](${root}schema.json)
- [Rule identifiers](${root}rules.json)
- [License, OpenFate sources and attribution](${root}attribution.txt)

## Ten Gods, hidden stems and Zi Wei placements

- [Day stem and target pillar, with one example for every combination](${root}pillars/index.md)
- [八字十神、藏干与十二长生表](${root}zh-cn/pillars/index.md)
- [八字十神、藏干與十二長生表](${root}zh-tw/pillars/index.md)
- [Ten Gods for 100 ordered stem pairs, CSV](${root}pillars/ten-gods.csv)
- [Day stem by year pillar, 600 dated examples in JSONL](${root}pillars/lookups.jsonl)
- [Visible and hidden hour roles for 168 pairs, CSV](${root}pillars/hours.csv)
- [35 Zi Wei Dou Shu placement and transformation comparisons](${project}/blob/main/experiments/ziwei/README.md)

## Approximate birth time

- [Compare a range of local times, with 17 examples](${root}birth-time/index.md)
- [出生时间范围对照及计算口径](${root}zh-cn/birth-time/index.md)
- [出生時段比對與計算方式](${root}zh-tw/birth-time/index.md)
- [1,841 synthetic observations at 1,716 distinct UTC instants](${root}birth-time/observations.csv)
- [Clock gaps, folds, intervals and first chapter changes](${root}birth-time/changes.jsonl)
- [17 time ranges including gaps and folds, Parquet](${root}birth-time/parquet/windows.parquet)
- [1,841 observations with clock and cycle checks, Parquet](${root}birth-time/parquet/observations.parquet)

## Four Pillars input checks

- [48 synthetic transcription cases](${root}data/four-pillars/)
- [Expected results and parser examples](${root}data/four-pillars/index.md)
- [简体中文录入测试](${root}zh-cn/data/four-pillars/index.md)
- [繁體中文輸入檢查](${root}zh-tw/data/four-pillars/index.md)
- [48 parser cases, JSON Lines](${root}checks/cases.jsonl)
- [48 parser cases, Parquet](${root}checks/cases.parquet)
- [MIT license for the parser cases](${root}checks/LICENSE)
- [All data file hashes](${root}SHA256SUMS)
`,
)
copyFileSync('docs/assets/comparison.png', out + 'comparison.png')
