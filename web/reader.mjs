import { translate as enLabel, ruleTitle, englishTable, clockNote } from './reader-en.mjs'
import { scope, noteSources, englishNotes, systemNames, chapterURL } from '../src/notes.mjs'
import { appVersion } from '../src/timing.mjs'
import { readAll, offsetText } from '../src/engines.mjs'
import { reportTiming, auditURL } from '../src/timing.mjs'
import { notice, showNotes } from './timing.mjs'
import { Converter } from 'opencc-js'
const simplify = Converter({ from: 'tw', to: 'cn' }),
  traditional = Converter({ from: 'cn', to: 'tw' })
const $ = (id) => document.getElementById(id)
const make = (tag, value, cls = '') => {
  let el = document.createElement(tag)
  el.textContent = value
  el.className = cls
  return el
}
const systems = Object.keys(systemNames)
const attributes = [...document.querySelectorAll('#reader [aria-label]')].map((el) => [
  el,
  el.getAttribute('aria-label'),
])
let en = false,
  language = 'zh-CN',
  notes,
  tw = false,
  mode = 0,
  ix = [0, 0, 0],
  result,
  input,
  example
const t = (x) =>
  en
    ? String(enLabel(x))
    : tw
      ? traditional(String(x).replaceAll('丑', '\uE190')).replaceAll('\uE190', '丑')
      : simplify(String(x))
export const traditionalize = (x) =>
  traditional(String(x).replaceAll('丑', '\uE190')).replaceAll('\uE190', '丑')
const text = (id, x) => {
  $(id).textContent = t(x)
}
const names = ['八字', '紫微斗数', '西洋占星'],
  tabs = [...document.querySelectorAll('nav button')]
const origin = 'OpenFate Engineering · https://github.com/openfate-ai/'
const refs = [
  'bazi-engine/releases/tag/corpus-v2.1.0',
  'ziwei-engine/releases/tag/corpus-v1.0.0',
  'astrology-engine/releases/tag/corpus-v1.0.0',
]
const labels = ['年柱', '月柱', '日柱', '时柱']
const signs = '白羊 金牛 双子 巨蟹 狮子 处女 天秤 天蝎 射手 摩羯 水瓶 双鱼'.split(' ')
const bodies = 'Sun Moon Mercury Venus Mars Jupiter Saturn Uranus Neptune Pluto'.split(' ')
const planets = '太阳 月亮 水星 金星 火星 木星 土星 天王星 海王星 冥王星'.split(' ')
function deg(n) {
  return Math.floor((n % 30) * 100) / 100 + '°'
}
const sign = (n) => signs[Math.floor(n / 30)] + '座'
const star = (n) => planets[bodies.indexOf(n)] || n
const fixed = []
$('offset').add(new Option('选择 UTC 时差', ''))
for (let n = -720; n <= 840; n += 15) {
  const opt = new Option('UTC' + offsetText(n / 60), n / 60, n === 480, n === 480)
  $('offset').add(opt)
}
for (let i = 0; i < 12; i++) {
  $('seal').insertAdjacentHTML(
    'beforeend',
    '<ellipse rx="108" ry="42" transform="rotate(' + i * 15 + ')"/>',
  )
}
const tree = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
for (let e = tree.nextNode(); e; e = tree.nextNode()) {
  if (
    !e.parentElement.closest('#reader,#footZh') ||
    e.parentElement.closest('#legal,script,style') ||
    !/[一-龥]/.test(e.data)
  )
    continue
  fixed.push([e, e.data])
}
function values() {
  return {
    date: $('date').value,
    time: $('time').value,
    gender: $('gender').value,
    offset: Number($('offset').value),
    longitude: $('longitude').valueAsNumber,
    latitude: $('latitude').valueAsNumber,
    solar: $('solar').value === '1',
    midnight: $('boundary').value === 'midnight',
  }
}
function compute(isSample) {
  if (!$('offset').value) {
    text('error', '请确认并选择有效的 UTC 时差。')
    return
  }
  const next = values()
  try {
    result = readAll(next)
  } catch (err) {
    text(
      'error',
      (en
        ? 'Check the date, UTC offset and coordinates. '
        : '无法排盘。请检查日期、时差与经纬度。 ') + err.message,
    )
    return
  }
  input = next
  example = isSample
  text('modified', '')
  text('error', '')
  ix = [0, 0, 0]
  render()
}
const statusKey = (s) =>
  ['match', 'matched'].includes(s) ? 'ok' : ['review', 'needs-input'].includes(s) ? 'wait' : 'miss'
const describe = (s) =>
  ({
    matched: '符合条件',
    match: '符合条件',
    review: '对照盘',
    'needs-input': '资料不足',
    miss: '未符合',
    outside: '未符合',
  })[s] || s
const rank = { ok: 0, wait: 1, miss: 2 }
function renderPatterns() {
  const data = result[mode].patterns
  const yes = data.filter((p) => statusKey(p.status) === 'ok').length
  text(
    'libTitle',
    en
      ? systemNames[systems[mode]] + ' · ' + data.length + ' rules · ' + yes + ' matched'
      : names[mode] + '规则库　' + data.length + ' 条 · ' + yes + ' 条符合本盘',
  )
  const query = simplify($('query').value.trim()).toLowerCase()
  const filter = $('filter').value
  const list = data
    .filter(
      (p) =>
        (filter === 'all' || filter === statusKey(p.status)) &&
        simplify(
          [p.name, p.group, p.id, p.english, ruleTitle(p), p.family, ...(p.aliases || [])].join(
            ' ',
          ),
        )
          .toLowerCase()
          .includes(query),
    )
    .sort((a, b) => rank[statusKey(a.status)] - rank[statusKey(b.status)])
  const root = $('matches')
  root.replaceChildren()
  root.scrollTop = 0
  if (!list.length) root.append(make('p', t('没有符合筛选条件的规则。')))
  for (const p of list) {
    const entry = make('details', ''),
      head = make('summary', (en ? ruleTitle(p) + ' · ' : '') + t(p.name))
    head.append(make('span', t(describe(p.status)), 'status ' + statusKey(p.status)))
    entry.append(
      head,
      make('small', t([p.group || p.family, p.english, p.id].filter(Boolean).join(' · '))),
      make('p', t(p.reading || p.description)),
    )
    if (en) entry.querySelector('p').lang = 'zh-CN'
    function checks(group) {
      const ul = make('ul', '')
      for (const x of group) {
        const label = typeof x.label === 'string' ? x.label : ''
        const status = typeof x.ok === 'boolean' ? (x.ok ? '满足' : '未满足') : describe(x.status)
        const li = make('li', t([label, status].filter(Boolean).join(' · ')))
        if (x.children?.length) li.append(checks(x.children))
        ul.append(li)
      }
      return ul
    }
    if (p.checks) entry.append(checks(Array.isArray(p.checks) ? p.checks : [p.checks]))
    for (const g of p.instances || []) {
      if (g.bodies?.length)
        entry.append(make('strong', en ? g.bodies.join(', ') : t(g.bodies.map(star).join('、'))))
      if (Array.isArray(g.checks)) entry.append(checks(g.checks))
    }
    const link = make('a', t('查阅来源'))
    link.href = p.source?.startsWith('https://')
      ? p.source
      : 'https://github.com/openfate-ai/' +
        ['bazi-engine', 'ziwei-engine', 'astrology-engine'][mode] +
        '/tree/main/' +
        (mode === 0 ? 'docs/library/atlas' : 'atlas')
    link.target = '_blank'
    link.rel = 'noreferrer'
    entry.append(link)
    root.append(entry)
  }
}
$('query').oninput = renderPatterns
$('filter').onchange = renderPatterns
function render() {
  $('query').value = ''
  $('filter').value = 'all'
  renderPatterns()
  tabs.forEach((b, i) => b.setAttribute('aria-pressed', String(mode === i)))
  const { chart: c } = result[mode]
  notes = en ? englishNotes(systems[mode], result[mode]) : result[mode].chapters
  const chapters = notes
  const { date, time, offset, gender, longitude, latitude, solar, midnight } = input
  const clock = solar ? '真太阳时' : '当地钟表时间'
  text(
    'stamp',
    [
      date + ' ' + time,
      'UTC' + offsetText(offset),
      en ? (gender === 'female' ? 'Female' : 'Male') : gender === 'female' ? '女' : '男',
      longitude + '° / ' + latitude + '°',
    ].join('  ·  '),
  )
  text('badge', typeof example === 'string' ? example : example ? '示例命盘' : '本次排盘')
  const translate = (english, zh) => (en ? english : t(zh))
  const audit = reportTiming(result)
  const message =
    mode === 0
      ? notice(audit, translate)
      : mode === 1 && audit.clockDeltaSeconds
        ? notice({ ...audit, different: [], onset: null }, translate)
        : ''
  showNotes($('reportTiming'), [message], language, translate)
  const cells = [],
    rows = []
  let note
  if (en) {
    const translated = englishTable(c, mode)
    rows.push(...translated.rows)
    cells.push(...translated.cells)
    note = clockNote(c, mode, solar, midnight)
  } else if (mode === 0) {
    note = [
      clock + (solar ? ' ' + c.trueSolarDateTime : ''),
      midnight ? '午夜换日' : '子初换日',
    ].join('　·　')
    rows.push(['柱位', '干支', '十神', '藏干', '纳音', '旬空', '长生'])
    Object.values(c.pillars).forEach((p, i) => {
      const god = i === 2 ? '日主' : p.stemTenGod
      cells.push([labels[i], p.ganZhi, god])
      rows.push([
        labels[i],
        p.ganZhi,
        god,
        p.hiddenStems.map((h) => h.stem + ' ' + h.tenGod).join('、'),
        p.naYin,
        p.voidBranches.join(''),
        p.growthStage,
      ])
    })
  } else if (mode === 1) {
    note = [c.bureau, clock, midnight ? '午夜换日' : '子初换日'].join('　·　')
    const l = c.palaces[c.life]
    for (const i of [c.life, ...l.trines, l.opposite]) {
      const p = c.palaces[i]
      cells.push([p.name.replace(/[宮宫]$/, '') + '宫', p.branch, p.stars.join('、') || '无主星'])
    }
    rows.push(['宫位', '地支', '主星', '四化', '大限'])
    c.palaces.forEach((p, i) =>
      rows.push([
        p.name.replace(/[宮宫]$/, '') + '宫' + (i === c.body ? ' · 身宫' : ''),
        p.branch,
        p.stars.join('、') || '无主星',
        p.changes.join('、') || '—',
        p.ages.join('–'),
      ]),
    )
  } else {
    note = '地心黄道　·　整宫制　·　容许度 6°'
    for (const [name, x] of [
      ['太阳', c.positions.find((x) => x.body === 'Sun')],
      ['月亮', c.positions.find((x) => x.body === 'Moon')],
      ['上升', c.ascendant],
      ['天顶', c.midheaven],
    ])
      cells.push([name, sign(x.longitude), deg(x.longitude)])
    rows.push(['星体', '星座', '度数', '宫位', '运行'])
    c.positions.forEach((p) =>
      rows.push([
        star(p.body),
        sign(p.longitude),
        deg(p.longitude),
        p.house,
        { direct: '顺行', retrograde: '逆行', stationary: '留' }[p.motion] || p.motion,
      ]),
    )
  }
  text('clock', note)
  $('pillars').classList.toggle('long', mode !== 0)
  $('pillars').replaceChildren(
    ...cells.map(([k, v, n]) => {
      const el = make('div', '', 'cell')
      el.append(make('small', t(k)), make('strong', t(v)), make('span', t(n)))
      return el
    }),
  )
  const table = document.createElement('table')
  rows.forEach((r, i) => {
    const tr = table.insertRow()
    tr.append(...r.map((v) => make(i === 0 ? 'th' : 'td', t(v))))
  })
  $('table').replaceChildren(table)
  $('chapters').replaceChildren(...chapters.map((ch, i) => new Option(t(ch.title), i)))
  show(ix[mode])
}
function show(n) {
  const { chart } = result[mode]
  const chapters = notes
  const i = (ix[mode] = (n + chapters.length) % chapters.length)
  $('chapters').selectedIndex = i
  const c = chapters[i]
  text('chapterNo', String(i + 1).padStart(2, '0') + ' / ' + chapters.length)
  const story = $('story')
  story.replaceChildren(make('h2', t(c.title)))
  if (c.parts) {
    c.parts.forEach((p) => {
      const sec = make('section', '')
      sec.append(make('h3', t(p.name)), make('p', t(p.text)))
      story.append(sec)
    })
  } else story.append(make('p', t(c.text), 'reading'))
  $('enContext').hidden = !en
  if (en) {
    $('enScope').textContent = scope
    $('original').open = false
    const source = result[mode].chapters[i]
    const original = $('originalText')
    original.replaceChildren(make('h3', simplify(source.title)))
    if (source.parts)
      for (const x of source.parts)
        original.append(make('h4', simplify(x.name)), make('p', simplify(x.text)))
    else original.append(make('p', simplify(source.text)))
  }
  // Only synthetic A/B labels can ever produce a link. Never serialize input fields.
  const label = typeof example === 'string' && /^(FPX-\d{3}) · ([AB])$/.exec(example)
  $('linkLine').hidden = !label
  $('linkCase').removeAttribute('href')
  $('linkCase').textContent = ''
  if (label) {
    $('linkCase').href = chapterURL(label[1], language, label[2], systems[mode], c.id)
    $('linkCase').textContent = en ? 'Link to this example chapter ↗' : t('本示例章节链接 ↗')
  }
  const lines = (c.evidence || c.refs).map(
    (ref) =>
      ref +
      '\n' +
      JSON.stringify(
        ref
          .split('/')
          .slice(1)
          .reduce((o, k) => o?.[k], chart),
        null,
        2,
      ),
  )
  $('facts').textContent = (c.rule ? c.rule + '\n\n' : '') + lines.join('\n\n')
  $('evidence').open = false
}
tabs.forEach(
  (tab, i) =>
    (tab.onclick = () => {
      mode = i
      render()
    }),
)
$('chapters').onchange = (e) => show(+e.target.value)
$('next').onclick = () => show(ix[mode] + 1)
$('prev').onclick = () => show(ix[mode] - 1)
$('more').onclick = () => {
  show(ix[mode] + 1)
  $('chapters').scrollIntoView({ block: 'center' })
}
$('form').oninput = (e) =>
  e.target.id !== 'timezone' &&
  text('modified', '资料已修改，当前仍显示上一次排盘。请重新生成报告。')
$('form').onsubmit = (e) => {
  e.preventDefault()
  compute(false)
  if (!$('error').textContent && innerWidth < 801) $('main').scrollIntoView()
}
$('sample').onclick = () => {
  $('form').reset()
  $('zoneFeedback').replaceChildren()
  $('offset').value = '8'
  compute(true)
}
$('print').onclick = () => window.print()
export function selectChapter(key, id) {
  const idx = systems.indexOf(key)
  if (idx < 0) return
  mode = idx
  ix[mode] = Math.max(
    0,
    result[mode].chapters.findIndex((c) => c.id === id),
  )
  render()
}
export function switchScript(locale) {
  en = locale === 'en'
  tw = locale === 'zh-TW'
  language = locale
  $('reader').lang = locale
  $('footZh').lang = tw ? 'zh-TW' : 'zh-CN'
  for (const [e, v] of fixed) {
    e.data = en && e.parentElement?.closest('#footZh') ? simplify(v) : t(v)
  }
  for (const [node, raw] of attributes) node.setAttribute('aria-label', t(raw))
  if ($('modified').textContent)
    text('modified', '资料已修改，当前仍显示上一次排盘。请重新生成报告。')
  if ($('error').textContent)
    text('error', en ? 'Check the date, UTC offset and coordinates.' : '请检查日期、时差与经纬度。')
  $('query').placeholder = t('查名称、分组或别名')
  $('zoneFeedback').replaceChildren()
  if (result) render()
}
$('save').onclick = () => {
  const chapters = notes.map(
    (c, i) =>
      '## ' +
      (i + 1) +
      ' · ' +
      t(c.title) +
      '\n\n' +
      (c.parts
        ? c.parts.map((p) => '### ' + t(p.name) + '\n\n' + t(p.text)).join('\n\n')
        : t(c.text)) +
      (en
        ? '\n\nFields in this chart · ' + c.evidence.map((path) => '`' + path + '`').join(', ')
        : ''),
  )
  const info = [
    'FatePal ' + appVersion + ' · https://github.com/PRCrecluse/fatepal',
    $('stamp').textContent,
    $('clock').textContent,
    ...Array.from($('table').querySelectorAll('tr')).map((row) =>
      Array.from(row.cells)
        .map((c) => c.textContent)
        .join('　'),
    ),
  ].join('\n')
  const content = [
    '# FatePal · ' + (en ? systemNames[systems[mode]] : t(names[mode])),
    info,
    ...Array.from(
      $('reportTiming').querySelectorAll('p'),
      (p) => p.textContent + ' ' + ($('reportTiming').querySelector('a')?.href || auditURL),
    ),
    ...(en ? [scope] : []),
    ...chapters,
    origin + refs[mode],
    (en
      ? noteSources
      : t('采用公开规则按输入生成，含排版与简繁转换。仅供文化和自我观察参考。') + ' CC BY 4.0') +
      ' https://creativecommons.org/licenses/by/4.0/',
  ].join('\n\n')
  download('FatePal-' + t(names[mode]) + '-' + input.date + '.md', content, 'text/markdown')
}
export function download(filename, content, mime) {
  const url = URL.createObjectURL(new Blob([content], { type: mime + ';charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
compute(true)

export function loadReport(o, label) {
  for (const key of ['date', 'time', 'offset', 'longitude', 'latitude', 'gender'])
    $(key).value = o[key]
  $('timezone').value = ''
  $('zoneFeedback').replaceChildren()
  $('solar').value = o.solar ? '1' : '0'
  $('boundary').value = o.midnight ? 'midnight' : 'zi'
  mode = 0
  compute(label)
}
