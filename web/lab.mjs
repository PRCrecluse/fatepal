import { cases, topics } from '../src/cases.mjs'
import { notice, showNotes } from './timing.mjs'
import { compare, resolveZone, offsetText, timingAudit } from '../src/index.mjs'
import { loadReport, selectChapter, switchScript, traditionalize, download } from './reader.mjs'

const $ = (id) => document.getElementById(id)
const put = (id, value) => {
  $(id).textContent = value
}
const html = (tag, value, cls = '') => {
  const n = document.createElement(tag)
  n.className = cls
  n.textContent = value
  return n
}
let lang = 'en',
  selected,
  result
const tr = (en, zh) => (lang === 'en' ? en : lang === 'zh-TW' ? traditionalize(zh) : zh)
const staticLabels = {
  viewLab: ['Compare', '对照实验'],
  viewRead: ['Chart reader', '三盘对读'],
  kicker: ['FATEPAL  /  CHART LAB', 'FATEPAL  /  排盘实验室'],
  title: ['What changes in a chart?', '改一个参数，盘面哪里会变？'],
  lede: [
    'Change one input at a time. Compare BaZi, Zi Wei Dou Shu and Western astrology side by side.',
    '一次只改一个条件，对照八字、紫微斗数和西洋占星的计算结果。',
  ],
  guide: ['Read the guide ↗', '阅读计算方法 ↗'],
  savePair: ['Download JSON ↓', '下载对照数据 ↓'],
  picklabel: ['7 EXPERIMENTS', '7 组对照实验'],
  caseLabel: ['SYNTHETIC CASE', '合成样例'],
  inspect: ['View inputs', '查看完整输入'],
  toReader: ['Use your own inputs →', '输入自己的资料 →'],
  tableTitle: ['Chart details', '计算明细'],
  toggleLabel: ['Changes only', '仅看变化'],
  openA: ['Read chart A →', '查看 A 盘 →'],
  openB: ['Read chart B →', '查看 B 盘 →'],
  readerNote: [
    'Read the chart in English or Chinese. You can inspect the exact fields behind each chapter.',
    '展开任一盘面，查看 39 章中文解读和 147 条规则的判定依据。',
  ],
  replayLabel: ['Replay offline', '离线复算'],
  setup: ['Set up ↗', '运行步骤 ↗'],
}
const labels = {
  instant: ['UTC instant', 'UTC 时刻'],
  baziClock: ['BaZi clock', '八字用时'],
  pillars: ['Four Pillars', '四柱'],
  day: ['Day pillar', '日柱'],
  hour: ['Hour pillar', '时柱'],
  ziweiClock: ['Zi Wei clock', '紫微用时'],
  ziweiDate: ['Placement date', '安星日期'],
  lifeBranch: ['Life palace branch', '命宫地支'],
  lifeStars: ['Main stars in Life', '命宫主星'],
  bodyBranch: ['Body palace branch', '身宫地支'],
  sun: ['Sun longitude', '太阳黄经'],
  moon: ['Moon longitude', '月亮黄经'],
  ascendant: ['Ascendant', '上升黄经'],
  ascendantSign: ['Rising sign', '上升星座'],
  midheaven: ['Midheaven', '天顶黄经'],
  baziMatches: ['Matched rules', '符合规则'],
  ziweiMatches: ['Matched rules', '符合规则'],
  westernMatches: ['Matched rules', '符合规则'],
}
const sections = [
  ['Time', '时间', ['instant']],
  ['BaZi · Four Pillars', '八字', ['baziClock', 'pillars', 'day', 'hour', 'baziMatches']],
  [
    'Zi Wei Dou Shu',
    '紫微斗数',
    ['ziweiClock', 'ziweiDate', 'lifeBranch', 'lifeStars', 'bodyBranch', 'ziweiMatches'],
  ],
  [
    'Western astrology',
    '西洋占星',
    ['sun', 'moon', 'ascendant', 'ascendantSign', 'midheaven', 'westernMatches'],
  ],
]
const questions = {
  rollover: [
    'day',
    'Which day pillar applies after 23:00?',
    '23 点以后，日柱算哪一天？',
    'The day pillar changes. The hour pillar stays the same in this implementation. Both settings describe one instant.',
    '这套算法把日柱换到次日，时柱则保持相同。两边仍然对应同一个 UTC 时刻。',
  ],
  solar: [
    'hour',
    'Does a solar correction change the hour pillar?',
    '真太阳时会让时柱改变吗？',
    'Longitude and the equation of time shift the clock used for BaZi and Zi Wei. Check the adjusted times before comparing pillars.',
    '经度和均时差会影响八字与紫微采用的时间。先看校正后的钟点，再看有没有跨过时辰边界。',
  ],
  fold: [
    'instant',
    'Which UTC instant does the clock mean?',
    '同一个钟点对应哪两个时刻？',
    'Both offsets are valid during this clock rollback. The local time alone cannot identify the correct one. Check the original record.',
    '时钟回拨产生两个有效的 UTC 时差。单凭钟面时间无法区分，应回查原始记录。',
  ],
  hour: [
    'hour',
    'What changes in a single minute?',
    '只差一分钟，为什么时柱不同？',
    'Each pair crosses an odd-hour boundary on the civil clock. The hour branch changes even though the day pillar stays fixed.',
    '这组样例跨过奇数整点，沿用民用时间。日柱相同，时支进入下一个时辰。',
  ],
  minutes: [
    'ascendant',
    'Can fifteen minutes change the rising sign?',
    '相差一刻钟，上升星座会变吗？',
    'The Ascendant moves. Check the rising sign separately. Only a crossing of a 30° boundary changes that sign.',
    '上升点黄经会移动。还要检查它是否跨过 30° 的星座分界，才能确定是否换座。',
  ],
  latitude: [
    'ascendant',
    'Why does latitude move the Ascendant?',
    '换一个纬度，上升点为什么会动？',
    'Latitude changes the local horizon. At the same longitude and instant, the Midheaven and geocentric planet positions stay fixed.',
    '纬度会改变地平线。在经度和 UTC 时刻固定时，天顶与行星的地心黄经保持一致。',
  ],
  longitude: [
    'midheaven',
    'Does the Midheaven move with longitude?',
    '经度会改变天顶黄经吗？',
    'Longitude changes the local meridian. Compare the Midheaven with the Sun and Moon, whose geocentric longitudes stay fixed.',
    '经度改变本地子午线。对照天顶、太阳和月亮的位置，可以看到日月的地心黄经不变。',
  ],
}
const signs =
  'Aries Taurus Gemini Cancer Leo Virgo Libra Scorpio Sagittarius Capricorn Aquarius Pisces'.split(
    ' ',
  )
const zhSigns = '白羊 金牛 双子 巨蟹 狮子 处女 天秤 天蝎 射手 摩羯 水瓶 双鱼'.split(' ')
function value(k, x, big = false) {
  if (k === 'instant')
    return big ? x.slice(11, 16) + ' UTC' : x.replace('T', ' ').replace('.000Z', 'Z')
  if (k === 'ascendantSign') return tr(x, zhSigns[signs.indexOf(x)] + '座')
  if (typeof x === 'number') return x.toFixed(4) + '°'
  return String(x).replace(/(\d)T(\d)/, '$1 $2')
}
function cell(k, x) {
  const el = html('td', '')
  if (Array.isArray(x)) {
    const d = html('details', ''),
      ul = html('ul', '')
    for (const id of x) ul.append(html('li', id))
    d.append(html('summary', tr(x.length + ' matched', x.length + ' 条')), ul)
    el.append(d)
  } else el.textContent = value(k, x)
  return el
}
function drawTable() {
  const tbl = html('table', ''),
    head = tbl.createTHead().insertRow()
  for (const field of [tr('Field', '字段'), 'A', 'B']) {
    const h = html('th', field)
    h.scope = 'col'
    head.append(h)
  }
  for (const [en, zh, items] of sections) {
    const show = items.filter((k) => !$('onlyDiff').checked || result.changed.includes(k))
    if (!show.length) continue
    const body = tbl.createTBody(),
      group = html('th', tr(en, zh)),
      top = body.insertRow()
    top.className = 'system'
    group.colSpan = 3
    group.scope = 'rowgroup'
    top.append(group)
    for (const k of show) {
      const r = body.insertRow(),
        title = html('td', tr(...labels[k]))
      if (result.changed.includes(k)) {
        r.className = 'changed'
        const star = html('span', '◆', 'marker')
        star.setAttribute('aria-label', tr('changed', '发生变化'))
        title.append(star)
      }
      r.dataset.field = k
      r.append(title, cell(k, result.left[k]), cell(k, result.right[k]))
    }
  }
  $('diff').replaceChildren(tbl)
}
function tag(name, p) {
  switch (selected.topic) {
    case 'rollover':
      return (
        name +
        '  ·  ' +
        (p.midnight ? tr('Midnight', '午夜换日') : tr('23:00 boundary', '子初换日'))
      )
    case 'solar':
      return (
        name + '  ·  ' + (p.solar ? tr('Apparent solar', '真太阳时') : tr('Civil time', '钟表时间'))
      )
    case 'fold':
      return name + '  ·  UTC' + offsetText(p.offset)
    case 'latitude':
      return name + '  ·  ' + p.latitude + '° N'
    case 'longitude':
      return name + '  ·  ' + p.longitude + '° E'
    default:
      return name + '  ·  ' + p.time
  }
}
function choose(c) {
  selected = c
  const { id, topic, a, b, zone } = c
  result = compare(a, b)
  const notes = [result.left, result.right].map((row) => notice(timingAudit(row), tr))
  const labels =
    notes[0] === notes[1]
      ? [notes[0] && 'A + B · ' + notes[0]]
      : notes.map((text, i) => text && (i ? 'B · ' : 'A · ') + text)
  showNotes($('pairTiming'), labels, lang, tr)
  const group = topics.find((t) => t[0] === topic)
  const [field, en, zh, desc, how] = questions[topic]
  $('topics').replaceChildren(
    ...topics.map(([k, e, z], i) => {
      const el = html('button', tr(e, z))
      el.prepend(html('span', String(i + 1).padStart(2, '0')))
      el.setAttribute('aria-pressed', String(k === topic))
      el.onclick = () => {
        choose(cases.find((x) => x.topic === k))
        $('topics').children[i].focus({ preventScroll: true })
      }
      return el
    }),
  )
  $('topicCompact').replaceChildren(
    ...topics.map(([k, en, zh], i) => new Option('0' + (i + 1) + '   ' + tr(en, zh), k)),
  )
  $('topicCompact').value = topic
  const items = cases.filter((x) => x.topic === topic)
  $('case').replaceChildren(...items.map((x) => new Option(x.id, x.id)))
  $('case').value = id
  $('guide').href =
    'https://fatepal.ai/' +
    { en: 'en/', 'zh-TW': 'zh-tw/', 'zh-CN': '' }[lang] +
    'learn/' +
    group[3]
  put('type', id + '   /   ' + tr(group[1], group[2]).toUpperCase())
  put('question', tr(en, zh))
  put('interpret', tr(desc, how))
  put('aTag', tag('A', a))
  put('bTag', tag('B', b))
  put('aValue', value(field, result.left[field], true))
  put('bValue', value(field, result.right[field], true))
  put(
    'conditions',
    [
      a.date,
      a.time === b.time ? a.time : null,
      zone || 'UTC' + offsetText(a.offset),
      a.latitude === b.latitude
        ? Math.abs(a.latitude) + '°\u00a0' + (a.latitude < 0 ? 'S' : 'N')
        : null,
      a.longitude === b.longitude
        ? Math.abs(a.longitude) + '°\u00a0' + (a.longitude < 0 ? 'W' : 'E')
        : null,
    ]
      .filter(Boolean)
      .join('  ·  ')
      .replace(/-(\d+\.?\d*)° S/, '$1° S'),
  )
  put('caseInputs', JSON.stringify({ a, b }, null, 2))
  put('command', 'node src/cli.mjs case ' + id)
  drawTable()
}
function selectLanguage() {
  lang = $('language').value
  document.documentElement.lang = lang
  $('lab').lang = lang
  for (const [k, pair] of Object.entries(staticLabels)) put(k, tr(...pair))
  switchScript(lang)
  choose(selected || cases[0])
}
function view(reader) {
  $('reader').hidden = !reader
  $('lab').hidden = reader
  $('viewLab').setAttribute('aria-pressed', String(!reader))
  $('viewRead').setAttribute('aria-pressed', String(reader))
  $('footerEn').hidden = lang !== 'en'
  window.scrollTo(0, 0)
}
function move(step) {
  const list = cases.filter((c) => c.topic === selected.topic)
  choose(list[(list.indexOf(selected) + step + list.length) % list.length])
}
$('language').onchange = () => {
  selectLanguage()
  view(!$('reader').hidden)
}
$('topicCompact').onchange = (e) => choose(cases.find((c) => c.topic === e.target.value))
$('case').onchange = (e) => choose(cases.find((c) => c.id === e.target.value))
$('back').onclick = () => move(-1)
$('forward').onclick = () => move(1)
$('onlyDiff').onchange = drawTable
$('savePair').onclick = () =>
  download(
    selected.id + '.json',
    JSON.stringify({ ...selected, ...result }, null, 2) + '\n',
    'application/json',
  )
$('viewLab').onclick = () => view(false)
$('toReader').onclick = $('viewRead').onclick = () => view(true)
for (const key of ['a', 'b'])
  $('open' + key.toUpperCase()).onclick = () => {
    loadReport(selected[key], selected.id + ' · ' + key.toUpperCase())
    view(true)
    if (innerWidth < 801) $('main').scrollIntoView()
  }
$('returnLab').onclick = () => view(false)
$('resolve').onclick = () => {
  const el = $('zoneFeedback'),
    tz = $('timezone').value.trim()
  $('offset').value = ''
  el.replaceChildren()
  try {
    const r = resolveZone({ date: $('date').value, time: $('time').value }, tz)
    const msg = tr(
      'Select the offset recorded at birth.',
      r.status === 'gap'
        ? '这里没有这个钟点，请核对原始记录。'
        : r.status === 'fold'
          ? '该钟点重复出现。请对照记录，选择对应时刻。'
          : '请确认时差。',
    )
    el.append(
      html(
        'p',
        lang === 'zh-TW'
          ? traditionalize(msg)
          : lang === 'en'
            ? {
                gap: 'No such local time. Check the record.',
                fold: 'Two instants. Choose using the record.',
                unique: msg,
              }[r.status]
            : msg,
      ),
    )
    for (const c of r.candidates) {
      const b = html('button', c.utc.slice(0, 16).replace('T', ' ') + ' UTC (' + c.offset + ')')
      b.type = 'button'
      b.disabled = c.chartOffset === null
      if (b.disabled) b.textContent += ' · ' + tr('unsupported offset', '不支持此时差')
      b.onclick = () => {
        const o = $('offset')
        if (![...o.options].some((t) => +t.value === c.chartOffset))
          o.add(new Option('UTC' + c.offset, c.chartOffset))
        o.value = String(c.chartOffset)
        o.dispatchEvent(new Event('input', { bubbles: true }))
        el.replaceChildren()
      }
      el.append(b)
    }
  } catch {
    el.textContent = tr('Check the date and IANA zone.', '请检查日期和 IANA 时区。')
  }
}
for (const k of ['date', 'time', 'timezone', 'offset'])
  $(k).addEventListener('input', () => $('zoneFeedback').replaceChildren())
for (let i = 0; i < 72; i++) {
  const a = i * 5
  $('wheel').insertAdjacentHTML(
    'beforeend',
    '<path transform="rotate(' +
      a +
      ')" stroke="currentColor" d="M0 -119V-' +
      (i % 6 === 0 ? 93 : 112) +
      '"/>',
  )
}
for (let i = 0; i < 12; i++) {
  $('wheel').insertAdjacentHTML(
    'beforeend',
    '<ellipse rx="94" ry="34" transform="rotate(' +
      i * 15 +
      ')" stroke="currentColor" stroke-width=".9"/>',
  )
}
for (const r of [120, 109, 95, 61, 37, 16])
  $('wheel').insertAdjacentHTML('beforeend', '<circle r="' + r + '" stroke="currentColor"/>')
const entry = new URLSearchParams(location.hash.slice(1))
selected = cases.find((x) => x.id === entry.get('case')) || cases[0]
const locale = entry.get('lang') || navigator.language
$('language').value = locale.startsWith('zh')
  ? /TW|HK|Hant/i.test(locale)
    ? 'zh-TW'
    : 'zh-CN'
  : 'en'
selectLanguage()
// Deep links accept only published case IDs. Never take personal birth details from a URL.
const side = entry.get('side')
const preset = selected.id === entry.get('case') && ['A', 'B'].includes(side)
if (preset) {
  loadReport(selected[side.toLowerCase()], selected.id + ' · ' + side)
  selectChapter(entry.get('system'), entry.get('chapter'))
}
view(preset || entry.get('view') === 'reader')
if (preset && innerWidth < 801) $('main').scrollIntoView()
