import { mkdirSync, writeFileSync, readFileSync, copyFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { project, version } from '../src/index.mjs'
import { topics } from '../src/cases.mjs'
import { examples, checkExamples } from '../web/reference/examples.mjs'

export const locales = [
  ['en', 'English', '', 'en/'],
  ['zh-CN', '简体中文', 'zh-cn/', ''],
  ['zh-TW', '繁體中文', 'zh-tw/', 'zh-tw/'],
]
const read = (path) => readFileSync(path, 'utf8')
const records = (file) => read(file).trim().split('\n').map(JSON.parse)
const sha = (path) => createHash('sha256').update(readFileSync(path)).digest('hex')
const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const tag = (url, label, attrs = '') => `<a href="${esc(url)}"${attrs}>${esc(label)}</a>`
const link = (url, label) => `[${label}](${url})`
const css = read('web/reference/layout.css')
const js = read('web/reference/filter.js')
const badge = read('web/template.html').match(/<div class="brand">(<svg .*?<\/svg>)FatePal/)[1]
const gh = project + '/blob/v' + version + '/'
const kit = project + '-devkit/blob/v1.0.0/dataset/'
const pairs = records('data/pairs.jsonl')
const checks = records('data/checks/cases.jsonl')
const catalog = [
  [
    'data/',
    'FatePal Chart Pairs',
    '2026-12-28',
    'https://creativecommons.org/licenses/by/4.0/',
    'CC BY 4.0',
    pairs,
    'pairs',
    gh + 'data/README.md',
  ],
  [
    'data/four-pillars/',
    'FatePal Four Pillars Checks',
    '2026-12-27',
    kit + 'LICENSE',
    'MIT',
    checks,
    'cases',
    kit + 'README.md',
  ],
]
const measured = ['day', 'hour', 'lifeStars', 'ascendant', 'ascendantSign', 'midheaven']
const counts = JSON.parse(read('data/summary.json'))
const fields = ['day', 'hour', 'ascendantSign', 'midheaven']
const names = [
  ['Day', '日柱', '日柱'],
  ['Hour', '时柱', '時柱'],
  ['Rising sign', '上升星座', '上升星座'],
  ['MC', '天顶', '天頂'],
]
const short = [
  ['Day boundary', '换日', '換日'],
  ['Solar clock', '真太阳时', '真太陽時'],
  ['Clock rollback', '时钟回拨', '時鐘回撥'],
  ['One minute', '时辰边界', '時辰交界'],
  ['15 minutes', '相差 15 分钟', '相差 15 分鐘'],
  ['Latitude', '纬度', '緯度'],
  ['Longitude', '经度', '經度'],
]
const groups = [
  ['Valid input', '合规输入', '合規輸入'],
  ['Wrong column count', '列数错误', '欄位數錯誤'],
  ['Invalid pillar', '单柱错误', '單柱錯誤'],
  ['Parity mismatch', '奇偶不合', '奇偶不合'],
  ['Year and month', '年上起月', '年上起月'],
  ['Day and hour', '日上起时', '日上起時'],
  ['Multiple errors', '组合错误', '多項錯誤'],
]
assert.equal(pairs.length, 168)
assert.equal(checks.length, 48)
assert.equal(checks.filter((r) => r.ok).length, 12)
assert.equal(
  sha('data/pairs.jsonl'),
  'a53318b5febfc01f37f97406bf299eb55457762cf7c7b1a2d6975d7fececacb5',
)
assert.equal(
  sha('data/checks/cases.jsonl'),
  '97b59247c2037ad60b3b13ada74f7dc0099d03fc3446363344241f42212ef920',
)
for (let i = 0; i < topics.length; i++) {
  const group = pairs.filter((r) => r.topic === topics[i][0])
  assert.equal(group.length, 24)
  assert.deepEqual(
    counts[i].changed,
    Object.fromEntries(measured.map((k) => [k, group.filter((r) => r.changed.includes(k)).length])),
  )
}
assert.deepEqual(
  groups.map((g) => checks.filter((r) => r.category === g[1]).length),
  [12, 6, 8, 4, 6, 6, 6],
)
const python = [
  `import json
from pathlib import Path

rows = [json.loads(s) for s in Path("pairs.jsonl").read_text(encoding="utf-8").splitlines()]
m = [r for r in rows if r["topic"] == "minutes"]
hits = [r["id"] for r in m if "ascendantSign" in r["changed"]]
assert len(m) == 24
assert hits == ["FPX-099", "FPX-101", "FPX-110", "FPX-113", "FPX-117"]
print(hits)`,
  `import json
from pathlib import Path

rows = [json.loads(s) for s in Path("cases.jsonl").read_text(encoding="utf-8").splitlines()]
assert len(rows) == 48 and sum(r["ok"] for r in rows) == 12
row = next(r for r in rows if r["id"] == "FP-044")
assert row["failed"] == ["month", "day_hour"]
assert row["skipped"] == ["year_month"]
print(row["pillars"], row["expected_hour"])`,
]
export function buildReferences(out, root) {
  const files = [
    'pairs.jsonl',
    'pairs.parquet',
    'checks/cases.jsonl',
    'checks/cases.parquet',
    'checks/LICENSE',
    'checks/verify.py',
    'schema.json',
    'attribution.txt',
    'CITATION.cff',
    'checks/CITATION.cff',
    'rules.json',
    'summary.json',
  ]
  mkdirSync(out + 'checks', { recursive: true })
  for (const f of files) copyFileSync('data/' + f, out + f)
  writeFileSync(out + 'SHA256SUMS', files.map((f) => sha(out + f) + '  ' + f + '\n').join(''))
  const urls = []
  for (let n = 0; n < catalog.length; n++)
    for (let i = 0; i < locales.length; i++) {
      const [lang, language, prefix, route] = locales[i]
      const t = (...options) => options[i]
      const [path, name, date, license, licenseName, rows, base, source] = catalog[n]
      const url = root + prefix + path
      const asset = root + (n ? 'checks/' : '')
      const guide = 'https://fatepal.ai/' + route
      const demo = (id) => root + '#' + (id ? 'case=' + id + '&' : '') + 'lang=' + lang
      const other = root + prefix + catalog[1 - n][0]
      const verifyURL = root + prefix + 'verification/'
      const verifyLabel = t(
        'Clock conventions and 336 independent checks',
        '核对节气与 336 条输入',
        '核對節氣與 336 筆輸入',
      )
      const md = url + 'index.md'
      const filenames = [base + '.jsonl', base + '.parquet']
      const hash = sha(out + (n ? 'checks/' : '') + filenames[0])
      const title = n
        ? t('Four Pillars input checks', '四柱录入校验', '四柱輸入檢查')
        : t('Chart Pairs', '三盘对照数据', '三盤對照資料')
      const heading = n
        ? t(
            '48 BaZi input checks for parsers',
            '48 条八字四柱录入校验用例',
            '48 筆八字四柱輸入檢查範例',
          )
        : t(
            '168 chart pairs for BaZi, Zi Wei and Western astrology',
            '八字、紫微与西占的 168 组对照数据',
            '八字、紫微與西占的 168 組對照資料',
          )
      const pageTitle = heading + ' · FatePal'
      const description = n
        ? t(
            'Test a Four Pillars parser against 48 synthetic Chinese inputs. Check delimiters, stem–branch pairs, and year–month and day–hour dependencies. Twelve inputs pass and 36 need review.',
            '用 48 条合成输入测试四柱解析器，核对分隔符、干支配对、年上起月和日上起时。12 条预期通过，36 条需要复核。',
            '用 48 筆合成輸入測試四柱解析器，核對分隔符號、干支配對、年上起月與日上起時。預期 12 筆通過，36 筆需要複查。',
          )
        : t(
            'Compare 168 synthetic pairs across three chart systems. Each pair changes one time or location setting and records which of 18 fields change. Download JSONL or Parquet to reproduce the results.',
            '用 168 组样例对照八字、紫微斗数和西洋占星。每组只改一个时间或地点参数，记录 18 个字段里哪些改变、哪些不变。可下载 JSONL 或 Parquet 复核。',
            '用 168 組範例對照八字、紫微斗數與西洋占星。每組只調整一項時間或地點設定，記錄 18 個欄位有哪些變化。可下載 JSONL 或 Parquet 逐筆核對。',
          )
      const limits = n
        ? t(
            'These inputs were written for regression tests. A failure points to a detail worth checking. A pass cannot establish a real birth date, time zone or chart. The distribution of errors is deliberate.',
            '输入由人工构造，用于回归测试。检查失败表示有细节需要核对。即使通过，也不能证明真实出生日期、时区或排盘结果。各类错误的数量由测试设计决定。',
            '這些輸入是為回歸測試設計的。未通過的項目值得複查。即使檢查通過，也無法證明實際的出生日期、時區或排盤結果。各類錯誤的數量取決於測試設計。',
          )
        : t(
            'Each group contains 24 deliberately selected pairs. These counts describe software behavior in this test set. The same engines generate the reference outputs. Agreement cannot establish independent accuracy, real-world frequencies or predictive validity.',
            '每组 24 对，刻意选了多种临界情形。统计只描述本测试集中的软件行为。参考结果由同一批引擎生成，复现成功不能独立证明算法准确性、现实发生频率或预测能力。',
            '每組 24 對，刻意挑選多種臨界情況。統計只描述這組測試中的軟體行為。參考結果由同一批引擎產生，重現結果無法獨立證明演算法的準確度、實際發生頻率或預測能力。',
          )
      const schema = n
        ? t(
            'Preserve the raw input, including blank fields. The pillars list holds the expected columns. A wrong column count stops at format. Otherwise the checker tests year, month, day, hour, year_month and day_hour in that order. The failed and skipped lists distinguish errors from checks with insufficient input. The optional expected_month and expected_hour give the inferred pairs when possible.',
            '保留 input 原文和空白字段，pillars 是预期分栏。栏数异常时只检查 format，否则按 year、month、day、hour、year_month、day_hour 的顺序核对。failed 是未通过的检查，skipped 是条件不足而跳过的检查。能推算时，expected_month 和 expected_hour 给出推得的月柱与时柱。',
            '保留 input 原文及空白欄位，pillars 是預期的分欄結果。欄位數有誤時只檢查 format，否則依序檢查 year、month、day、hour、year_month、day_hour。failed 列出未通過的項目，skipped 列出條件不足而略過的項目。可推算時，expected_month 與 expected_hour 會列出推得的月柱與時柱。',
          )
        : t(
            'The a and b objects are complete inputs. Longitude is positive east, latitude positive north and offset is in hours east of UTC. In left and right, instant is UTC, baziClock and ziweiClock are local, and ziweiDate is the placement date. Ecliptic longitudes use decimal degrees from 0° Aries. The changed and stable arrays partition the 18 fields, including the matched rule IDs.',
            'a 和 b 保存两套完整输入。东经、北纬为正，offset 为相对 UTC 的时差小时数，向东为正。left 和 right 中的 instant 是 UTC 时刻，baziClock 和 ziweiClock 是排盘采用的当地时间，ziweiDate 是安星日期。黄经从白羊座 0° 起算，以十进制度数表示。changed 和 stable 把 18 个字段分为变化和不变两类，包括匹配的规则编号。',
            'a 和 b 是兩套完整輸入。東經、北緯為正，offset 以小時記錄相對 UTC 的時差，向東為正。left 和 right 的 instant 是 UTC 時間點，baziClock 與 ziweiClock 是排盤使用的當地時間，ziweiDate 是安星日期。黃經從白羊座 0° 起算，以十進位度數表示。changed 與 stable 將 18 個欄位分為有變化與不變兩類，包含符合的規則編號。',
          )
      const advice = n
        ? t(
            'Quoted inputs retain spaces and punctuation. A dash means the list is empty.',
            '引号内保留空格和标点，横线代表空列表。',
            '引號內保留空格與標點，橫線代表空白清單。',
          )
        : t(
            'Select a case ID to open the paired charts. The field filter matches fields that changed.',
            '点编号打开两张盘。字段筛选只保留该字段发生变化的记录。',
            '點選編號開啟兩張命盤。欄位篩選只顯示該欄位有變化的紀錄。',
          )
      const figureTitle = n
        ? t('Why each case was selected', '测试情形分布', '測試情境分布')
        : t(
            'How often did each field change?',
            '每个字段有几组发生了变化？',
            '各欄位有幾組出現變化？',
          )
      const legend = n
        ? t(
            'Green marks valid inputs. Each case has one primary category.',
            '绿色为合规输入。按主要情形分类，每条只计一次。',
            '綠色為合規輸入。依主要情境分類，每筆只計一次。',
          )
        : t(
            'Pairs changed out of 24 per row. MC means Midheaven.',
            '每行 24 组，数字是该项发生变化的组数。',
            '每列 24 組，數字是該項出現變化的組數。',
          )
      const categories = (n ? groups : short).map((a, j) => [n ? groups[j][1] : topics[j][0], a[i]])
      const presets = n ? checkExamples : examples
      const labels = {
        lab: t('Chart Lab', '排盘实验室', '排盤實驗室'),
        quick: t('Examples', '逐例说明', '範例解說'),
        table: t('All records', '全部记录', '全部紀錄'),
        source: t('Source & fields', '来源与字段', '來源與欄位'),
        recipe: t('Reproduce', '复算', '重現結果'),
        cite: t('Citation', '引用', '引用'),
        other: n
          ? t('Chart pairs', '三盘对照', '三盤對照')
          : t('Four Pillars checks', '四柱校验', '四柱檢查'),
        row: t('View record', '定位记录', '查看紀錄'),
        read: t('Method', '计算方法', '計算方法'),
        open: t('Compare A and B', '打开对照', '開啟對照'),
        filter: t('Filter records', '筛选记录', '篩選紀錄'),
        change: n
          ? t('Failed check', '失败项', '未通過的項目')
          : t('Changed field', '变化字段', '有變化的欄位'),
        group: t('Category', '分类', '分類'),
        code: t('Python example', 'Python 复现示例', 'Python 重現範例'),
        find: t('Search the table', '搜索表格', '搜尋表格'),
        all: t('All', '全部', '全部'),
        clear: t('Reset', '重置', '重設'),
      }
      const dropdown = (key, caption, options) =>
        `<label>${caption}<select name="${key}"><option value="">${labels.all}</option>${options.map(([value, title]) => `<option value="${esc(value)}">${esc(title)}</option>`).join('')}</select></label>`
      const filterOptions = (
        n
          ? ['format', 'year', 'month', 'day', 'hour', 'year_month', 'day_hour']
          : Object.keys(pairs[0].left)
      ).map((k) => [k, k])
      const chart = n
        ? `<table class="barlist" aria-label="${figureTitle}"><tbody>${groups
            .map(([_, key], j) => {
              const num = checks.filter((r) => r.category === key).length
              return `<tr><th scope="row">${groups[j][i]}</th><td><div class="bar"><span class="${j ? 'review' : ''}" style="width:${(num / 12) * 100}%"></span></div></td><td>${num}</td></tr>`
            })
            .join('')}</tbody></table>`
        : `<table aria-label="${figureTitle}"><thead><tr><th scope="col">${t('Experiment', '实验', '實驗')}</th>${names.map((o) => `<th scope="col">${o[i]}</th>`).join('')}</tr></thead>
 <tbody>${counts
   .map(
     (o, j) =>
       `<tr><th scope="row">${tag('#' + examples[j][0] + '-note', short[j][i])}</th>${fields
         .map((k) => {
           const x = o.changed[k]
           return `<td class="${x === 24 ? 'high' : x > 8 ? 'mid' : x ? 'low' : ''}">${x}</td>`
         })
         .join('')}</tr>`,
   )
   .join('')}</tbody></table>`
      const critical = presets.map(([id, questions, answers]) => {
        const sample = rows.find((r) => r.id === id)
        return {
          id,
          question: questions[i],
          answer: answers[i],
          guide: n
            ? guide + 'developers/examples'
            : sample.guide.replace('https://fatepal.ai/en/', guide),
        }
      })
      const repeated = root + prefix + 'repeated-time/#repeat=FPX-065-0145-civil_00'
      const repeatedLabel = t('Check every repeated minute', '逐分钟核对回拨记录', '逐分鐘核對回撥紀錄')
      const notes = critical
        .map(
          ({ id, question, answer, guide }) =>
            `<article id="${id}-note"><a class="num" href="#${id}-note">${id}</a><h3>${esc(question)}</h3><p>${esc(answer)}</p><div class="cta">${tag('#' + id, labels.row)} ${n ? '' : tag(demo(id), labels.open + ' ↗')} ${tag(guide, labels.read + ' ↗')}${id === 'FPX-065' ? ' ' + tag(repeated, repeatedLabel + ' ↗') : ''}</div></article>`,
        )
        .join('')
      const headers = n
        ? [
            'ID',
            t('Raw input', '原文', '原文'),
            labels.group,
            t('Failed', '未通过', '未通過'),
            t('Skipped', '跳过', '略過'),
            t('Expected month / hour', '推得月柱／时柱', '推得月柱／時柱'),
          ]
        : [
            'ID',
            labels.group,
            t('Date / clock A', '日期与 A 时间', '日期與 A 時間'),
            t('Input A → B', '输入 A → B', '輸入 A → B'),
            t('Changed fields', '变化字段', '有變化的欄位'),
          ]
      const recordsHTML = rows
        .map((r) => {
          const kind = n ? r.category : r.topic
          const keys = n ? r.failed : r.changed
          const titles = categories.find((o) => o[0] === kind)
          const a = n ? '' : r.changedInputs[0]
          const cols = n
            ? `<td class="mono raw">${esc(JSON.stringify(r.input))}</td><td>${titles[1]}</td><td>${keys.join(', ') || '—'}</td><td>${r.skipped.join(', ') || '—'}</td><td>${r.expected_month || '—'} / ${r.expected_hour || '—'}</td>`
            : `<td>${titles[1]}<small>${r.topic}</small></td><td class="wide">${r.a.date} ${r.a.time}${r.zone ? '<small>' + r.zone + '</small>' : ''}</td><td class="nobr">${a}<small>${esc(r.a[a])} → ${esc(r.b[a])}</small></td><td class="sm">${keys.join(', ') || '—'}</td>`
          return `<tr id="${r.id}" data-category="${kind}" data-tags="${keys.join(' ')}"><th scope="row">${tag(n ? '#' + r.id : demo(r.id), r.id)}${n ? '' : ' ' + tag('#' + r.id, '#', ' aria-label="' + r.id + ' permalink"')}</th>${cols}</tr>`
        })
        .join('\n')
      const data = {
        '@type': 'Dataset',
        '@id': root + path + '#dataset',
        name,
        description,
        url,
        version,
        alternateName: heading,
        license,
        datePublished: date,
        isAccessibleForFree: true,
        creator: { '@type': 'Organization', name: 'FatePal', url: 'https://fatepal.ai/' },
        isBasedOn: source,
        inLanguage: ['zh', 'en'],
        keywords: n
          ? ['BaZi', 'Four Pillars', 'input validation', 'synthetic data']
          : ['BaZi', 'Zi Wei Dou Shu', 'Western astrology', 'time zones', 'synthetic data'],
        variableMeasured: n
          ? ['failed', 'skipped', 'expected_month', 'expected_hour']
          : Object.keys(pairs[0].left),
        distribution: filenames.map((f, j) => ({
          '@type': 'DataDownload',
          name: f,
          contentUrl: asset + f,
          encodingFormat: j ? 'application/vnd.apache.parquet' : 'application/x-ndjson',
        })),
      }
      const ld = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            '@id': url + '#page',
            name: pageTitle,
            url,
            description,
            inLanguage: lang,
            mainEntity: { '@id': data['@id'] },
          },
          data,
        ],
      }
      const by = t(
        'Cite the release and the IDs you used.',
        '引用时请注明版本和记录编号。',
        '引用時請註明版本與紀錄編號。',
      )
      const credit = n
        ? t(
            'Original inputs and expected checks from FatePal DevKit. Preserve the MIT notice.',
            '原始输入和预期校验结果来自 FatePal DevKit。请保留 MIT 许可。',
            '原始輸入與預期檢查結果來自 FatePal DevKit。請保留 MIT 授權聲明。',
          )
        : t(
            'FatePal designed these pairs and adapted outputs from OpenFate BaZi 2.2.0, Zi Wei 0.3.0 and Western 0.3.0. Keep attribution and describe changes.',
            'FatePal 设计对照样例，整理 OpenFate 八字 2.2.0、紫微 0.3.0、西占 0.3.0 的计算结果。请保留署名并说明改动。',
            'FatePal 設計對照範例，整理 OpenFate 八字 2.2.0、紫微 0.3.0、西占 0.3.0 的計算結果。請保留署名並說明修改內容。',
          )
      const instructions = t(
        'Save the JSONL file in the working directory. This example uses only the Python 3 standard library.',
        '把 JSONL 文件下载到当前目录。这段代码只依赖 Python 3 标准库。',
        '將 JSONL 檔案下載到目前的資料夾。這段程式碼只使用 Python 3 標準函式庫。',
      )
      const resources = [
        [source, labels.source],
        [asset + 'CITATION.cff', 'CITATION.cff'],
        [license, licenseName],
        [root + 'SHA256SUMS', 'SHA256SUMS'],
        ...(n
          ? [
              [asset + 'verify.py', 'verify.py'],
              [project + '-bazi-check', 'FatePal BaZi Check'],
            ]
          : [
              [gh + 'NOTICE.md', 'OpenFate · ' + t('Credits', '署名', '署名')],
              [root + 'schema.json', 'JSON Schema'],
              [root + 'rules.json', '147 ' + t('rules', '条规则', '條規則')],
              [gh + 'scripts/generate.mjs', 'generate.mjs'],
            ]),
      ]
      const save = (filename, text) => writeFileSync(out + prefix + path + filename, text)
      const mdTable = n
        ? [
            '| ' + labels.group + ' | ' + t('Count', '数量', '筆數') + ' |',
            '| --- | ---: |',
            ...groups.map(
              (a) => '| ' + a[i] + ' | ' + checks.filter((r) => r.category === a[1]).length + ' |',
            ),
          ]
        : [
            '| ' + [t('Experiment', '实验', '實驗'), ...names.map((o) => o[i])].join(' | ') + ' |',
            '| --- | ---: | ---: | ---: | ---: |',
            ...counts.map(
              (o, j) => '| ' + [short[j][i], ...fields.map((k) => o.changed[k])].join(' | ') + ' |',
            ),
          ]
      mkdirSync(out + prefix + path, { recursive: true })
      save(
        'index.md',
        [
          '# ' + heading,
          link(url, name) + ' · ' + version + ' · ' + date + ' · ' + licenseName,
          description,
          filenames.map((f) => link(asset + f, f)).join(' · '),
          ...(n ? [] : [link(verifyURL, verifyLabel)]),
          '## ' + figureTitle,
          mdTable.join('\n'),
          legend,
          limits,
          ...critical.flatMap(({ id, question, answer, guide }) => [
            '## ' + question,
            link(url + '#' + id, id) + ' · ' + answer,
            (n ? '' : link(demo(id), labels.open) + ' · ') + link(guide, labels.read),
            ...(id === 'FPX-065' ? [link(repeated, repeatedLabel)] : []),
          ]),
          '## ' + labels.source,
          schema,
          '## ' + labels.code,
          instructions,
          '\x60\x60\x60python\n' + python[n] + '\n\x60\x60\x60',
          '## ' + labels.cite,
          'FatePal contributors. ' + name + ' ' + version + '. ' + by + ' ' + credit,
          resources.map(([u, l]) => link(u, l)).join(' · '),
          'SHA-256 · ' + filenames[0] + ' · ' + hash,
          link(other, labels.other) + ' · ' + link(project, 'GitHub') + '\n',
        ].join('\n\n'),
      )
      const nav = locales
        .map(([k, s, r]) =>
          tag(
            root + r + path,
            s,
            ` hreflang="${k}" lang="${k}"${k === lang ? ' aria-current="page"' : ''}`,
          ),
        )
        .join(' ')
      const ref = `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${pageTitle}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${url}">
${locales.map(([k, , r]) => `<link rel="alternate" hreflang="${k}" href="${root + r + path}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${root + path}">
<link rel="alternate" type="text/markdown" href="${md}">
<link rel="alternate" type="application/x-ndjson" href="${asset + filenames[0]}">
<meta property="og:type" content="website"><meta property="og:site_name" content="FatePal"><meta property="og:url" content="${url}">
<meta property="og:title" content="${pageTitle}"><meta property="og:description" content="${esc(description)}">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>${css}</style></head>
<body><a class="skip" href="#records">${labels.table}</a><header><a href="${demo()}" class="brand">${badge}FatePal</a>
<nav>${tag(demo(), labels.lab + ' ↗')} ${tag(other, labels.other)} ${tag(project, 'GitHub ↗')}</nav>
<nav class="choices" aria-label="${language}">${nav}</nav></header>
<div class="wrap">
<main><div class="crumb">${tag(guide + 'developers', t('Developer tools', '开发者工具', '開發者工具'))}<span>/</span>${title}</div>
<div class="hero"><div><div class="eyebrow">${name} &nbsp; / &nbsp; v${version}</div>
<h1>${heading}</h1><p class="lead">${description}</p>
<div class="files">${tag(asset + filenames[0], t('Get JSONL', '下载 JSONL', '下載 JSONL') + ' ↓', ' download')} ${tag(asset + filenames[1], 'Parquet ↓', ' download')} ${tag(md, 'Markdown ↗')}</div>
<div class="meta">${date} &nbsp; · &nbsp; ${tag(license, licenseName)} &nbsp; · &nbsp; ${tag('#citation', labels.cite)}</div></div>
<aside class="figure" id="overview"><h2>${figureTitle}</h2>${chart}<p class="legend">${legend}</p></aside></div>
<nav class="quick">${n ? '' : tag(verifyURL, verifyLabel) + ' '}${tag('#examples', labels.quick)} ${tag('#records', labels.table + ' (' + rows.length + ')')} ${tag('#fields', labels.source)} ${tag('#reproduce', labels.code)} ${tag('#citation', labels.cite)}</nav>
<section id="examples"><div class="row"><h2>${t('What the examples show', '从样例读懂差异', '從範例看出差異')}</h2></div><p>${limits}</p><div class="notes">${notes}</div></section>
<section id="records"><h2>${labels.table} · ${rows.length}</h2><p>${advice}</p>
<form hidden class="tools" id="filter" autocomplete="off" role="search" aria-label="${labels.filter}">
<label>${labels.find}<input name="search" type="search" placeholder="${n ? 'FP-031, 甲辰, year_month' : 'FPX-099, America/New_York, 2004'}"></label>
${dropdown('category', labels.group, categories)} ${dropdown('field', labels.change, filterOptions)}
<button type="reset">${labels.clear}</button><output id="counter" aria-live="polite">${rows.length} / ${rows.length}</output></form>
<p id="empty" hidden>${t('No matching records. Clear a filter and try again.', '没有匹配记录，请调整筛选条件。', '找不到符合的紀錄，請調整篩選條件。')}</p>
<div class="scroll" id="scroll" tabindex="0" role="region" aria-label="${labels.table}"><table class="records" aria-label="${labels.table}"><thead><tr>${headers.map((s) => `<th scope="col">${s}</th>`).join('')}</tr></thead><tbody>${recordsHTML}</tbody></table></div></section>
<section class="info" id="fields"><h2>${labels.source}</h2><p>${schema}</p><p>${tag(source, name + ' · ' + version + ' ↗')} · ${tag(other, labels.other + ' ↗')}</p></section>
<section id="reproduce" class="info"><h2>${labels.code}</h2><p>${instructions}</p><pre tabindex="0"><code>${esc(python[n])}</code></pre>
<p class="hash mono">SHA-256 &nbsp; ${filenames[0]} &nbsp; ${hash}</p></section>
<section class="cite" id="citation"><h2>${labels.cite}</h2><p><strong>FatePal contributors. <cite>${name} ${version}.</cite></strong> ${by} ${credit}</p>
<div class="cta">${resources.map(([u, l]) => tag(u, l)).join(' ')}</div></section></main>
<footer>${tag(demo(), 'FatePal · ' + labels.lab + ' ↗')}<small>${name} · ${version} · ${date}</small></footer></div>
<script>${js}</script></body></html>\n`
      save('index.html', ref)
      urls.push(url)
    }
  return urls
}
