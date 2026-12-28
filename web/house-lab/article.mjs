import { esc, icon, nameOf } from './graphics.mjs'
import { signOf } from './report.mjs'
import { locales, names, paths } from './copy.mjs'

const project = 'https://github.com/PRCrecluse/fatepal'
export const source = project + '/tree/main/experiments/house-comparison'
const engine =
  'https://github.com/openfate-ai/astrology-engine/tree/665ff8193a59697414b33fb12a11a54989b194b6'
const folder = project + '/blob/main/experiments/house-comparison/'
const cc = 'https://creativecommons.org/licenses/by/4.0/'
const commands = [
  'node experiments/house-comparison/run.mjs --trace Venus < experiments/house-comparison/example.json',
  'node experiments/house-comparison/run.mjs < experiments/house-comparison/instant.json',
  'node experiments/house-comparison/verify.mjs',
]
function notes(w, root) {
  const pick = (...values) => values[w.i]
  const local = root + paths[w.i]
  return {
    menu: pick('Example and method', '实例与计算方法', '範例及計算方法'),
    taipei: pick(
      'Why does Venus move one house?',
      '金星为什么提前了一宫？',
      '金星為什麼往前移了一宮？',
    ),
    taipei1: pick(
      'At 02:00 on 9 April 2024 in Taipei (UTC+08:00), the UTC date is still 8 April. Use 18:00:00 UTC at 25.033° N, 121.5654° E. The Ascendant is 307.73473863°, or 7.73473863° into Aquarius. Whole-sign houses start at 300°. Equal houses start at the Ascendant.',
      '台北当地时间 2024 年 4 月 9 日 02:00（UTC+08:00），换算后是 4 月 8 日 18:00:00 UTC。取北纬 25.033°、东经 121.5654°，上升点黄经为 307.73473863°，即水瓶座内 7.73473863°。整宫制从水瓶座起点 300° 开始排宫，等宫制从上升点开始。',
      '臺北當地時間 2024 年 4 月 9 日 02:00（UTC+08:00），換算後是 4 月 8 日 18:00:00 UTC。取北緯 25.033°、東經 121.5654°，上升點黃經為 307.73473863°，也就是水瓶座內的 7.73473863°。整宮制從水瓶座的起點 300° 起算，等宮制則從上升點起算。',
    ),
    taipei2: pick(
      'Venus stays at 4.42743609°. Whole-sign house 3 begins at 0°. Equal house 2 starts at 337.73473863°, crosses 0° and runs up to 7.73473863°. Venus falls in that interval. Pluto goes from 1 to 12. The other eight bodies keep their houses.',
      '金星黄经一直是 4.42743609°。整宫制第三宫从 0° 起算。等宫制第二宫从 337.73473863° 开始，经过 0°，到 7.73473863° 前为止，金星正落在这段区间内。冥王星从第一宫移到第十二宫，其余八个天体不换宫。',
      '金星黃經維持在 4.42743609°。整宮制的第三宮從 0° 起算。等宮制的第二宮從 337.73473863° 開始，跨過 0°，到 7.73473863° 前為止，金星正落在這段區間內。冥王星從第一宮移到第十二宮，其餘八個天體的宮位相同。',
    ),
    method1: pick(
      'Compare how far each point is into its own sign. When a body is fewer degrees into its sign than the Ascendant is into the rising sign, it goes to the preceding equal house. The house before 1 is 12. Use full precision near a boundary.',
      '可以先比较天体与上升点各自在本星座内的度数。天体的度数较小时，它在等宫制里会落入前一宫。第一宫的前一宫是第十二宫。靠近宫头时，请用未经截取的数值核对。',
      '先比較天體及上升點各自在所屬星座內的度數。若天體的度數較小，套用等宮制時就會落在前一宮。第一宮的前一宮是第十二宮。接近宮頭時，請用未截位的數值核對。',
    ),
    method2: pick(
      'A is the Ascendant, L is the body’s longitude and h runs from 1 to 12. All angles are in degrees. The eastern intersection of the horizon and the ecliptic sets A. The Midheaven is computed separately and can differ from cusp 10.',
      'A 表示上升点黄经，L 表示天体黄经，h 为 1 至 12 的宫位编号，角度单位均为度。上升点取地平圈与黄道在东方的交点。天顶单独计算，未必和第十宫宫头重合。',
      'A 代表上升點黃經，L 代表天體黃經，h 是從 1 到 12 的宮位編號，角度單位都是度。上升點取地平圈與黃道在東方的交點。天頂另行計算，未必和第十宮宮頭重合。',
    ),
    formula: [
      'wrap(x) = ((x % 360) + 360) % 360',
      w.whole + ' · B = 30 × floor(A / 30)',
      w.equal + ' · B = A',
      'cusp(h) = wrap(B + 30 × (h − 1))',
      'house(L) = 1 + floor(wrap(L − cusp(1)) / 30)',
    ],
    without: pick(
      'I only know the UTC instant',
      '只知道 UTC 时刻怎么办？',
      '只知道 UTC 時刻怎麼辦？',
    ),
    without1: pick(
      'Turn off location. All ten geocentric longitudes, motions and aspects stay available. The Ascendant, Midheaven and houses are unavailable. Entering two zeros specifies a point on the equator at the prime meridian.',
      '关闭地点选项后，仍可查看十个天体的地心黄经、运动和相位。上升点、天顶及宫位无法确定。如果经纬度都填零，计算采用的是赤道和本初子午线的交点。',
      '關閉地點選項後，仍可查看十個天體的地心黃經、運動及相位。上升點、天頂與宮位無法確定。若經緯度都填零，計算時會採用赤道和本初子午線的交點。',
    ),
    without2: pick(
      'The form accepts Gregorian UTC dates from 1900 through 2099. Use decimal degrees with north and east positive. Latitude must lie strictly between −90° and +90°. Longitude includes both −180° and +180°. An indeterminate eastern intersection stops a located calculation.',
      '输入公历 1900 至 2099 年的 UTC 日期和时间。经纬度用十进制度数，北纬和东经为正。纬度须大于 −90° 且小于 +90°，经度可取 −180° 和 +180°。如果无法确定东方交点，含地点的计算会停止。',
      '請輸入西元 1900 至 2099 年的 UTC 日期及時間。經緯度以十進位度數表示，北緯及東經為正。緯度須大於 −90° 且小於 +90°，經度可取 −180° 或 +180°。若無法確定東方交點，含地點的計算會停止。',
    ),
    dateline: pick(
      'At latitude 5° N, 1 January 2024 at 00:25 UTC+14:00 and 31 December 2023 at 00:25 UTC−10:00 both give 31 December at 10:25 UTC. Try +180° and −180° at that instant. Both represent one meridian and give the same placements. Four bodies change houses between systems.',
      '在北纬 5°，2024 年 1 月 1 日 00:25（UTC+14:00）和 2023 年 12 月 31 日 00:25（UTC−10:00）都是 2023 年 12 月 31 日 10:25 UTC。此时分别填入 +180° 与 −180°，两者代表同一条经线，落宫相同。切换宫制时有四个天体换宫。',
      '在北緯 5°，2024 年 1 月 1 日 00:25（UTC+14:00）及 2023 年 12 月 31 日 00:25（UTC−10:00）都是 2023 年 12 月 31 日 10:25 UTC。此時分別填入 +180° 及 −180°，兩者代表同一條經線，落宮相同。切換宮制時有四個天體換宮。',
    ),
    limits: pick(
      'When four decimal places hide a crossing',
      '四位小数为什么看不出换宫？',
      '為什麼看了小數點後四位仍看不出換宮？',
    ),
    precision: pick(
      'Keep the Taipei example’s UTC instant and set latitude to 0°. At 166.5794380492573° E and 166.5794400492573° E the reader displays 4.4274° for both Ascendants. Venus falls in equal house 1 at the first point and 12 at the second. These two constructed points test arithmetic.',
      '沿用台北示例的 UTC 时刻，将纬度改为 0°。取东经 166.5794380492573° 和 166.5794400492573°，阅读器中两次上升点都显示为 4.4274°，金星在等宫制下却分别落入第一宫和第十二宫。这两个地点专为测试数值边界而构造。',
      '沿用臺北範例的 UTC 時刻，將緯度改為 0°。分別代入東經 166.5794380492573° 及 166.5794400492573°，閱讀器顯示的上升點都是 4.4274°，金星在等宮制下卻分別落入第一宮及第十二宮。這兩個地點是為了測試數值邊界而設定的。',
    ),
    precision2: pick(
      'A point on a cusp belongs to the house starting there. At 360° start again at 0°. The table truncates longitudes to four decimals. The calculation retains the engine values and checks the intervals separately. At floating-point limits these checks can disagree. A 0.0001° proximity warning measures display precision only.',
      '恰在宫头的点归入从这里开始的宫，360° 回到 0°。表内黄经截取到小数点后四位。计算保留引擎原值，并直接核对区间。在浮点数精度极限附近，两种算法可能不同。距宫头不足 0.0001° 的提醒仅反映显示精度。',
      '恰好落在宮頭的點歸入從這裡開始的宮，360° 回到 0°。表格中的黃經取到小數點後四位，直接捨去後面的位數。計算保留引擎原值，另行核對區間。接近浮點數精度極限時，兩種算法可能不同。距宮頭不到 0.0001° 的提醒只反映顯示精度。',
    ),
    study: pick('Try one of 336 public charts', '复算 336 个公开样本', '試算 336 筆公開範例'),
    totals: pick(
      'The 168 synthetic pairs include 232 UTC instants. Some pairs change only a Chinese calendar setting. Keeping both sides gives 336 rows. Grouping by instant, latitude and longitude gives 288 distinct charts. Each contributes ten placements.',
      '168 组合成样本共有 232 个 UTC 时刻。有些组只改变了中式历法设置。保留每组两侧共有 336 条记录，按时刻、纬度和经度去重后有 288 张不同的星盘。每张盘比较十个天体的落宫。',
      '168 組模擬範例共有 232 個 UTC 時刻。有些組別只調整了中式曆法設定。每組兩筆資料都保留，共有 336 筆。依時刻、緯度和經度排除重複後，得到 288 張不同的星盤。每張盤比較十個天體的落宮。',
    ),
    counters: [
      pick('Inputs', '输入', '輸入'),
      pick('Charts', '星盘', '星盤'),
      pick('Placements', '落宫数', '落宮數'),
      w.changed,
      w.stable,
    ],
    groups: [pick('All rows', '全部', '全部'), pick('Distinct', '去重后', '排除重複')],
    extremes: pick(
      'Of the 336 rows, 42 keep every placement, including FPX-007-A. Another 37 change all ten, including FPX-001-A. These counts describe this collection only.',
      '336 条记录中有 42 条没有天体换宫，如 FPX-007-A。有 37 条的十个天体全部换宫，如 FPX-001-A。统计只反映这组合成样本。',
      '336 筆資料中有 42 筆沒有天體換宮，例如 FPX-007-A。另有 37 筆的十個天體全部換宮，例如 FPX-001-A。這些數字只描述本組模擬範例。',
    ),
    check: pick(
      'Using stored Skyfield and DE421 reference values for the Ascendant, Sun and Moon gives the same houses in all 1,344 checks across both systems. The other eight bodies have engine and interval checks only. This tests placement arithmetic. It does not establish predictive accuracy.',
      '用已保存的 Skyfield 与 DE421 上升点、太阳和月亮参考值核对两种宫制，1,344 项落宫结果一致。其余八个天体只核对了引擎结果与区间算法。这项复核仅检验落宫计算，无法说明预测是否准确。',
      '用已保存的 Skyfield 及 DE421 上升點、太陽和月亮參考值核對兩種宮制，1,344 項落宮結果一致。其餘八個天體只核對引擎結果及區間算法。這項驗證只檢查落宮計算，無法說明預測是否準確。',
    ),
    about: pick('Sources and offline use', '来源与离线复算', '來源及離線重算'),
    profile: pick(
      'Calculations use the tropical zodiac and the geocentric true ecliptic of date. The five major aspect types use a 6° orb. The original reader keeps whole-sign houses. Equal houses here provide an additional comparison. No reading or pattern is recalculated for equal houses.',
      '采用回归黄道和当日地心真黄道坐标，五种主要相位的容许度为 6°。原阅读器保留整宫制。这里额外对照等宫制，不会按等宫制重新生成解读或判断格局。',
      '採用回歸黃道和當日地心真黃道座標，五種主要相位的容許度為 6°。原閱讀器保留整宮制。這裡另外比較等宮制，不會依等宮制重新產生解讀或判定格局。',
    ),
    download: pick(
      'Save this page as HTML only before entering personal details. Open that file in a modern browser with JavaScript enabled. Calculations need no connection. Switching language opens another page and starts with the Taipei example.',
      '输入个人资料前，可将此页另存为“仅 HTML”。用启用 JavaScript 的现代浏览器打开文件，断网也能计算。切换语言会打开另一页，从台北示例开始。',
      '輸入個人資料前，可將此頁另存為「僅 HTML」。以啟用 JavaScript 的現代瀏覽器開啟檔案，離線也能計算。切換語言會開啟另一頁，從臺北範例開始。',
    ),
    run: pick(
      'Run from the source directory with Node.js 20+ and the locked dependencies installed.',
      '在源码根目录使用 Node.js 20 或以上版本，先安装锁定的依赖，再运行以下命令。',
      '請在原始碼根目錄使用 Node.js 20 或更新版本，先安裝鎖定的相依套件，再執行下列指令。',
    ),
    credit: pick(
      'FatePal contributors adapted the synthetic times and coordinates from Chart Pairs 1.0.0 into these house comparisons. Data and explanations credit FatePal contributors, OpenFate Engineering, OpenFate and Donald Cross under CC BY 4.0. Software uses the MIT license.',
      'FatePal 贡献者用 Chart Pairs 1.0.0 的合成时刻和经纬度生成本页宫位对照。数据与说明按 CC BY 4.0 许可使用，署名 FatePal contributors、OpenFate Engineering、OpenFate 和 Donald Cross。软件采用 MIT 许可。',
      'FatePal 貢獻者採用 Chart Pairs 1.0.0 的模擬時刻和經緯度，製作本頁宮位比較。資料及說明依 CC BY 4.0 授權，請註明 FatePal contributors、OpenFate Engineering、OpenFate 及 Donald Cross。軟體採用 MIT 授權。',
    ),
    license: pick('Software licenses', '软件许可', '軟體授權'),
    links: [
      [w.source, source],
      ['JSON', folder + 'observations.json'],
      ['CSV', folder + 'placements.csv'],
      ['Chart Pairs 1.0.0', root + 'data/'],
      [pick('Position checks', '位置复核', '位置驗證'), local + 'verification/'],
      [w.zoneTool, local + 'birth-time/'],
      ['OpenFate 0.3.0', engine],
      ['Astronomy Engine 2.1.19', 'https://github.com/cosinekitty/astronomy'],
      ['NOTICE', project + '/blob/main/NOTICE.md'],
      ['MIT', project + '/blob/main/LICENSE'],
      ['CC BY 4.0', cc],
    ],
  }
}

function study(n, obs) {
  return [
    n.counters,
    ...[obs.endpoints, obs.distinct].map((obj, i) => [
      n.groups[i],
      obj.charts,
      obj.bodyPlacements,
      obj.changed,
      obj.unchanged,
    ]),
  ]
}
const linkHTML = ([name, url]) => `<a href="${esc(url)}">${esc(name)}</a>`
const linkMD = ([name, url]) => `[${name}](${url})`
const block = (lines) => `<pre>${esc(lines.join('\n'))}</pre>`
const markdownBlock = (lines) => ['\x60\x60\x60', ...lines, '\x60\x60\x60'].join('\n')
const markdownTable = ([head, ...rows]) =>
  [head, head.map(() => '---'), ...rows].map((row) => '| ' + row.join(' | ') + ' |').join('\n')
const heading = (id, name) => `<h2 id="${id}"><a href="#${id}">${name}</a></h2>`

// The fixed diagram remains an accurate citation even after a local calculation.
function strip(w, r) {
  const x = (degrees) => (degrees + 15) * 10
  const v = x(r.chart.positions[3].longitude)
  const tracks = [r.comparison.wholeSignCusps, r.comparison.equalCusps]
    .map((list, i) => {
      const a = x(list[2].longitude)
      const y = 54 + i * 74
      return `<g class="row-${i}">
       <text x="0" y="${y - 9}" class="strip-name">${i ? w.equal : w.whole}</text>
       <rect x=".5" y="${y}" width="349" height="32" rx="6" class="strip-bg"/>
       <rect x="${i ? 0 : a}" y="${y}" width="${i ? a : 350 - a}" height="32" rx="5" class="strip-on"/>
       <path d="M${a} ${y - 4}v40" class="strip-line"/>
       <text x="60" y="${y + 21}" class="${i ? 'on' : ''}">2</text>
       <text x="290" y="${y + 21}" class="${i ? '' : 'on'}">3</text>
       <text text-anchor="${i ? 'start' : 'end'}" x="${a}" y="${y - 9}" class="degree-label">${i ? '7.7347°' : '0°'}</text>
     </g>`
    })
    .join('')
  return `<svg viewBox="-6 -5 362 177" class="strip" aria-hidden="true">${tracks}
    <path d="M${v} 20V164" class="strip-pointer"/>
    <circle cx="${v}" cy="70" r="3.8"/><circle cx="${v}" cy="144" r="3.8"/>
    <text text-anchor="middle" x="${v}" y="13">${w.bodyNames[3]} · 4.4274°</text></svg>`
}
export function article({ w, root, obs, r, ids, licenses, url }) {
  const n = notes(w, root)
  const button = (key) =>
    `<button class="secondary js" type="button" data-load="${key}">${w[key] || key} ${icon('up')}</button>`
  const [head, ...rows] = study(n, obs)
  return `<article id="notes" class="article">
    <div class="example"><div><p class="eyebrow">${w.sample} · ${w.taipei}</p>${heading('taipei', n.taipei)}
    <p>${n.taipei1}</p><p>${n.taipei2}</p><div class="actions js">${button('taipei')}${linkHTML(['JSON', folder + 'observations.json'])}</div></div>
    <div class="example-figure">${strip(w, r)}</div></div>
    <div class="columns"><section>${heading('method', w.method)}<p>${n.method1}</p><p>${n.method2}</p>${block(n.formula)}<p>${w.angleCaption}</p></section>
    <section>${heading('instant', n.without)}<p>${n.without1}</p><p>${n.without2}</p>
      <h3 id="date-line">${w.dateline}</h3><p>${n.dateline}</p><div class="actions js">${button('alone')}${button('dateline')}</div></section></div>
    <section class="precision">${heading('limits', n.limits)}<p>${n.precision}</p><p>${n.precision2}</p><div class="actions js">${button('edgeA')}${button('edgeB')}</div></section>
    <section class="study">${heading('study', n.study)}
    <div class="columns"><div><p>${n.totals}</p><p>${n.extremes}</p><div class="actions js">${button('FPX-007-A')}${button('FPX-001-A')}</div>
    <form id="cases" class="js cases" autocomplete="off"><label for="sample">${w.studyId}</label><div class="line">
    <select id="sample">${ids.map((k) => `<option>${k}</option>`).join('')}</select>
    <button class="primary" type="submit">${w.load} ${icon('up')}</button></div></form></div>
    <div><table class="count" aria-label="${n.study}"><thead><tr>${head.map((x) => `<th scope="col">${x}</th>`).join('')}</tr></thead>
    <tbody>${rows
      .map(
        (row) =>
          `<tr><th scope="row">${row[0]}</th>${row
            .slice(1)
            .map((x) => `<td>${x}</td>`)
            .join('')}</tr>`,
      )
      .join('')}</tbody></table><p>${n.check}</p>
    <p class="actions">${n.links.slice(1, 5).map(linkHTML).join(' ')}</p></div></div></section>
    <section class="about">${heading('sources', n.about)}
    <p>${n.profile}</p><p>${n.download}</p><p>${n.run}</p>${block(commands)}<p>${n.credit}</p>
    <div class="actions">${[['Markdown', url + 'index.md'], ...n.links].map(linkHTML).join(' ')}</div>
    <details class="legal"><summary>${n.license} ${icon('more')}</summary><pre lang="en">${esc(licenses)}</pre></details></section>
  </article>`
}
export function markdown({ w, root, url, urls, r, t, obs }) {
  const n = notes(w, root)
  const table = [
    [w.body, w.degree, w.sign, w.whole, w.equal],
    ...r.comparison.positions.map((p, i) => [
      nameOf(w, p.body),
      p.longitude + '°',
      signOf(w, r.chart.positions[i]),
      p.wholeSignHouse,
      p.equalHouse,
    ]),
  ]
  const cuspTable = [
    [w.house, w.whole, w.equal],
    ...r.comparison.wholeSignCusps.map((c, i) => [
      c.house,
      c.longitude + '°',
      r.comparison.equalCusps[i].longitude + '°',
    ]),
  ]
  return [
    '# ' + w.h1,
    w.description,
    linkMD([w.title, url]) +
      ' · ' +
      names.map((name, i) => linkMD([name, urls[i] + 'index.md'])).join(' · '),
    w.utcNote + ' ' + w.private,
    '## ' + w.taipei + ' · ' + n.taipei,
    n.taipei1,
    n.taipei2,
    markdownTable(table),
    w.asc + ' ' + r.chart.angles.ascendant + '° · ' + w.mc + ' ' + r.chart.angles.midheaven + '°',
    '### ' + w.houseStarts,
    w.angleCaption,
    markdownTable(cuspTable),
    '### ' + w.bodyNames[3] + ' · ' + w.where,
    w.rawPaths,
    markdownBlock(JSON.stringify(t, null, 2).split('\n')),
    '## ' + w.method,
    n.method1,
    n.method2,
    markdownBlock(n.formula),
    '## ' + n.without,
    n.without1,
    n.without2,
    '### ' + w.dateline,
    n.dateline,
    '## ' + n.limits,
    n.precision,
    n.precision2,
    '## ' + n.study,
    n.totals,
    markdownTable(study(n, obs)),
    n.extremes,
    n.check,
    '## ' + n.about,
    n.profile,
    n.download,
    n.run,
    markdownBlock(commands),
    n.credit,
    n.links.map(linkMD).join(' · '),
    '',
  ].join('\n\n')
}
