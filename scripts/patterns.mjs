import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { Converter } from 'opencc-js'
import { appVersion, version, project } from '../src/index.mjs'
import { cases } from '../src/cases.mjs'
import { citation } from '../src/library.mjs'
import { createPatternLookup } from '../src/pattern-evidence.mjs'
import { example as times } from '../experiments/pattern-coverage/run.mjs'
import { find, csv, minute } from './rule-index.mjs'
import { locales, labels, folders, systems, groups, keys, textFor } from '../web/patterns/words.mjs'
import { exportOutcomes, pairSection, pairMD } from './pattern-pairs.mjs'
import { ruleConditions } from './rule-conditions.mjs'

const read = (f) => readFileSync(f, 'utf8')
const save = (f, s) => writeFileSync(f, s)
const enc = (x) =>
  String(x)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const hash = (s) => "'sha256-" + createHash('sha256').update(s).digest('base64') + "'"
const base = project + '/blob/main/',
  archive = base + 'docs/rule-index.md'
const css = read('web/patterns/style.css'),
  client = read('web/patterns/client.mjs').replace('// PAIR_CONTROLS', () =>
    read('web/patterns/pair-controls.mjs'),
  )
const logo =
  '<svg width="34" height="34" aria-hidden="true" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="18" stroke="#247462"/><circle cx="20" cy="20" r="12" stroke="#247462"/><path d="M20 5L23 17L35 20L23 23L20 35L17 23L5 20Q20 20 20 5Z" fill="#b16a2b"/></svg>'
const idFor = (r) => r.system + '-' + r.id
const statusOf = (s) => (s === 'matched' ? 'match' : s)
const get = (o, p) =>
  p
    .slice(1)
    .split('/')
    .reduce((v, k) => v[k], o)

function prepare(index) {
  const conditions = ruleConditions(),
    lookup = createPatternLookup()
  const rows = [],
    full = new Map(),
    extra = new Map(),
    answers = new Map()
  for (const rule of index.rules) {
    const { system, id } = rule
    const test = conditions[system + '/' + id].checks
    const trial = rule.contrast ? times(id) : null
    if (trial) extra.set(id, trial)
    const items = Object.entries(rule.states).map(([status, s]) => {
      const side = s.side
      const input = s.id ? cases.find((c) => c.id === s.id)[side] : null
      const state = { status, s, input }
      rows.push({ system, id, state })
      return state
    })
    full.set(idFor(rule), { ...rule, test, items, trial })
  }
  // The lookup caches a single FPX side. Do not retain complete natal roots.
  const key = ({ state: { s } }) => (s.id ? s.id + s.side : 'z' + s.example)
  rows.sort((a, b) => (key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0))
  for (const { system, id, state } of rows) {
    const { s, status } = state
    const { side } = s
    const output = s.id
      ? {
          version,
          id: s.id,
          side,
          system,
          citation: citation(s.id),
          ...lookup(s.id, side, system, id),
        }
      : minute(s.example, side, id, extra.get(s.example))
    assert.equal(output.result.id, id)
    assert.equal(output.result.status, status)
    assert.equal(output.evidence.replay, s.command)
    assert.equal(output.evidence.root.document, index.roots[system])
    assert.equal(output.evidence.fields.length, s.fieldCount)
    if (s.pointer)
      assert.deepEqual(output.evidence.fields.find((f) => f.pointer === s.pointer).value, s.value)
    if (s.failedCheck) {
      const failed = get(output, s.failedCheck)
      assert(failed.ok === false || failed.status === 'miss')
      state.label = failed.label
    }
    state.input ??= output.input
    answers.set(s.command, output)
  }
  assert.equal(answers.size, index.states)
  assert.equal(full.size, 147)
  assert.equal(extra.size, 33)
  return { rules: [...full.values()], answers }
}

export function buildPatterns(out, root) {
  const raw = read('data/rule-index.json'),
    index = JSON.parse(raw)
  const { rules, answers } = prepare(index)
  const urls = folders.map((f) => root + f + 'patterns/'),
    downloads = urls[0]
  const dest = out + 'patterns/'
  mkdirSync(dest, { recursive: true })
  const pairs = exportOutcomes(dest, rules)
  save(dest + 'index.json', raw)
  save(dest + 'index.schema.json', read('data/rule-index.schema.json'))
  save(dest + 'states.csv', csv(find(index)))
  save(
    dest + 'replays.jsonl',
    rules
      .flatMap((r) => r.items.map(({ s }) => JSON.stringify(answers.get(s.command))))
      .join('\n') + '\n',
  )
  for (const [i, url] of urls.entries()) {
    const path = out + folders[i] + 'patterns/'
    mkdirSync(path, { recursive: true })
    const l = locales[i],
      k = keys[i],
      t = textFor(i)
    const alt =
      urls
        .map(
          (other, j) => '<link rel="alternate" hreflang="' + locales[j] + '" href="' + other + '">',
        )
        .join('') +
      '<link rel="alternate" hreflang="x-default" href="' +
      urls[0] +
      '">'
    const nav = urls
      .map(
        (u, j) =>
          '<a data-locale lang="' +
          locales[j] +
          '" href="' +
          u +
          '" ' +
          (i === j ? 'aria-current="page"' : '') +
          '>' +
          labels[j] +
          '</a>',
      )
      .join('')
    const placement = root + folders[i] + 'ziwei-rules/'
    const placementText = [
      'Why six Zi Wei patterns have no positive example in this profile',
      '六个紫微格局在这套排盘设定下为何没有命中例',
      '六種紫微格局在此排盤設定下為何沒有符合的範例',
    ][i]
    const compare = root + folders[i] + 'compare/'
    const filter = (id, label, all, values, counts = false) =>
      `<label>${label}<select id="${id}"><option value="">${all}</option>${values.map((v) => '<option value="' + v + '">' + t[v] + (counts ? ' (' + rules.filter((r) => r[id] === v).length + ')' : '') + '</option>').join('')}</select></label>`
    const run = (cmd) =>
      `<div class="cmd"><code>${enc(cmd)}</code><button type="button" data-copy="${t.copy}" aria-live="polite">${t.copy}</button></div>`
    const stateName = (status) => t[statusOf(status)]
    const links = [
      ['index.json', 'JSON'],
      ['index.schema.json', t.schema],
      ['states.csv', t.states + ' · CSV'],
      ['replays.jsonl', t.outcomes + ' · JSONL'],
      ['outcomes.json', t.matrix + ' · JSON'],
      ['changes.csv', t.events + ' · CSV'],
      ['requests.jsonl', t.requests + ' · JSONL'],
    ]
    const files = links
      .map(([file, name]) => '<a href="' + downloads + file + '" download>' + name + '</a>')
      .join('')
    const others = (r) => [...new Set([r.title[i ? 'en' : 'zhHant'], ...r.aliases])].join(' · ')
    function stateCard({ s, status, label, input }) {
      const time = input.date + ' ' + input.time
      const ref = s.id ? s.id + ' ' + s.side.toUpperCase() : t.supplementary
      return `<div class="box" data-status="${status}" data-tone="${statusOf(status) === 'match' ? 'yes' : 'other'}">
   <h3>${stateName(status)} <code>${status}</code></h3>
   <p><strong>${ref}</strong><br>${time}</p>
   ${s.id ? '<a class="small" href="' + compare + '#' + s.id + '">' + t.browse + ' →</a>' : ''}
   ${s.pointer ? '<p class="info">' + t[s.basis] + ' · ' + s.fieldCount + '<br><code>' + enc(s.pointer) + '</code><code class="raw">' + enc(JSON.stringify(s.value)) + '</code></p>' : '<p class="info">' + t.absent + '</p>'}
   ${s.failedCheck ? '<p class="info">' + t.failed + '<br>' + (label ? '<span lang="zh-Hant">' + enc(label) + '</span><br>' : '') + '<code>' + s.failedCheck + '</code></p>' : ''}
   <div class="source">${run(s.command)}</div>
   </div>`
    }
    function trialCard(r) {
      if (!r.trial) return ''
      const { sides } = r.trial
      return `<div class="contrast"><h3>${t.contrast} · ${sides[0].input.date}</h3>
   <div class="chips">${sides.map(({ input, result }) => '<span><b>' + input.time + '</b> ' + stateName(result.status) + '</span>').join('')}</div>
   ${run(r.contrast)}</div>`
    }
    function card(r) {
      const name = idFor(r),
        title = r.title[k],
        test = r.test[k],
        reason = r.reason?.[k]
      const outcomes = r.items
        .map((v) => (v.status === 'outside' ? 'miss' : statusOf(v.status)))
        .join(' ')
      const terms = [
        r.system,
        ...Object.values(r.title),
        ...r.aliases,
        r.id,
        r.group,
        simple(r.group),
        r.capability,
        ...r.items.flatMap(({ s, status, input }) => [
          s.id,
          status,
          input.date,
          input.time,
          s.pointer,
        ]),
      ].join(' ')
      return `<details class="rule" id="${name}" data-rule="${r.id}" data-system="${r.system}" data-coverage="${r.coverage}" data-outcomes="${outcomes}" data-terms="${enc(terms)}">
   <summary><span class="tag">${t[r.system]}</span><span class="heading"><b>${enc(title)}</b><span class="small">${enc(r.title[i ? 'en' : 'zhHant'])}</span></span><span class="badge">${t[r.coverage]}</span></summary>
   <div class="full"><div class="topline"><code>${r.id}</code><a href="#${name}">${t.pin} ↗</a></div>
   <p class="test">${enc(test)}</p>
   ${r.aliases.length ? '<p class="small">' + t.aliases + ' · ' + enc(r.aliases.join(' · ')) + '</p>' : ''}
   ${reason ? '<p class="note">' + enc(reason) + '</p>' : ''}
   <p class="small">${t.from} · <code>${index.roots[r.system]}</code></p>
   <div class="current" hidden></div>
   ${trialCard(r)}
   <div class="grid">${r.items.map(stateCard).join('')}</div></div>
   </details>`
    }
    const simple = Converter({ from: 'tw', to: 'cn' })
    const eg = ['bazi-transform-fire', 'ziwei-sun-beam-at-mao', 'western-grand-trine']
    const quick = eg
      .map((id) => '<a href="#' + id + '">' + rules.find((r) => idFor(r) === id).title[k] + '</a>')
      .join('')
    const ld = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: t.title + ' · FatePal',
      url,
      inLanguage: l,
      description: t.intro,
      isPartOf: { '@type': 'WebSite', name: 'FatePal Chart Lab', url: root },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: rules.length,
        itemListElement: rules.map((r, n) => ({
          '@type': 'ListItem',
          position: n + 1,
          name: r.title[k],
          url: url + '#' + idFor(r),
        })),
      },
      about: {
        '@type': 'Dataset',
        name: 'FatePal Rule Index',
        description: t.explain,
        url: downloads + 'index.json',
        license: index.license,
        creator: { '@type': 'Organization', name: 'FatePal', url: 'https://fatepal.ai/' },
        distribution: links
          .filter(([p]) => p !== 'index.schema.json')
          .map(([p]) => ({
            '@type': 'DataDownload',
            contentUrl: downloads + p,
            encodingFormat: p.endsWith('.csv')
              ? 'text/csv'
              : p.endsWith('.jsonl')
                ? 'application/x-ndjson'
                : 'application/json',
          })),
      },
    }
    const json = JSON.stringify(ld).replaceAll('<', '\\u003c')
    const policy = `default-src 'none'; style-src ${hash(css)}; script-src ${hash(client)} ${hash(json)}; base-uri 'none'; form-action 'none'`
    const page = `<!doctype html><html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="${policy}"><meta name="referrer" content="no-referrer">
  <title>${t.title} · FatePal</title><meta name="description" content="${t.intro}"><link rel="canonical" href="${url}">
  <link rel="alternate" type="text/markdown" href="${url}index.md">${alt}
  <meta property="og:title" content="${t.title} · FatePal"><meta property="og:description" content="${t.intro}"><meta property="og:url" content="${url}"><meta property="og:type" content="website">
  <style>${css}</style><script type="application/ld+json">${json}</script></head><body>
  <header><a class="brand" href="${root}#lang=${l}">${logo}FatePal</a><nav aria-label="${t.language}">${nav}</nav><a href="${compare}">${t.compare} →</a></header>
  <main><div class="hero"><section><p class="kicker">${t.bazi} 28 · ${t.ziwei} 83 · ${t.western} 36</p><h1>${t.heading}</h1><p>${t.intro}</p>
  <div class="quick"><a href="#method">${t.method}</a><a href="#files">${t.files}</a><a href="${url}index.md">Markdown</a></div></section>
  <aside><h2>${t.exampleTitle}</h2><div id="clock">${['12:59', '13:00', '16:30'].map((v, n) => '<span><b>' + v + '</b>' + [t.match, t.review, t.outside][n] + '</span>').join('')}</div><p>${t.example}</p>
  <div class="quick"><a href="#bazi-transform-fire">${rules.find((r) => r.id === 'transform-fire').title[k]} →</a></div></aside></div>
  <section id="finder"><div class="row"><h2>${t.explore}</h2><p aria-live="polite" aria-atomic="true"><strong id="count">147</strong> / 147 ${t.unit}</p></div>
  <form id="filters" role="search" autocomplete="off" data-copied="${t.copied}" data-manual="${t.manual}" hidden>
  <label>${t.search}<input type="search" id="search" placeholder="${t.placeholder}" spellcheck="false"></label>
  ${filter('system', t.scope, t.all, systems, true)}${filter('coverage', t.kinds, t.every, groups, true)}
  ${filter('state', t.status, t.allStates, ['match', 'miss', 'review', 'needs-input'])}
  <button type="reset">${t.reset}</button>${pairSection(pairs, t, i, compare)}</form>
  <nav class="bar" aria-label="${t.examples}"><span>${t.examples}</span>${quick}</nav>
  <p id="empty" role="status" hidden>${t.none}</p>
  <div id="cards">${rules.map(card).join('\n')}</div></section>
  <section id="method"><h2>${t.explainTitle}</h2><p>${t.explain}</p><h3>${t.whyPair}</h3><p>${t.findings}</p><h3>${t.how}</h3><p>${t.setup}</p><p>${t.pathHelp}</p><p>${t.angles}</p>
  <p><a href="${placement}">${placementText}</a></p>
  <nav><a href="${archive}">${t.source}</a><a href="${root}${folders[i]}mcp/">MCP</a><a href="#finder">↑ ${t.top}</a></nav></section>
  <section id="files"><h2>${t.files}</h2><nav>${files}</nav>
  <p class="small">FatePal · OpenFate Engineering · OpenFate · <a href="${index.license}">CC BY 4.0</a> · <a href="${base}NOTICE.md">${t.credit}</a></p></section></main>
  <footer>FatePal Chart Lab · v${appVersion}<nav><a href="${project}">GitHub</a><a href="https://fatepal.ai/${['en/', '', 'zh-tw/'][i]}developers/examples">FatePal.ai</a><a href="#finder">↑ ${t.top}</a></nav></footer>
  <script>${client}</script></body></html>`
    const md =
      [
        '# ' + t.title + ' · FatePal',
        t.heading,
        t.intro,
        '[' + t.explore + '](' + url + ') · [' + t.compare + '](' + compare + ')',
        '## ' + t.exampleTitle,
        t.example,
        t.explain,
        '## ' + t.whyPair,
        t.findings,
        '[FPX-001](' + url + '#FPX-001) · [FPX-099](' + url + '#FPX-099)',
        '[' + placementText + '](' + placement + 'index.md)',
        '## ' + t.how,
        t.setup,
        t.pathHelp,
        t.angles,
        links.map(([f, n]) => '[' + n + '](' + downloads + f + ')').join(' · '),
        ...rules.flatMap((r) => [
          '## [' + t[r.system] + ' · ' + r.title[k] + '](' + url + '#' + idFor(r) + ')',
          others(r) + ' · ' + r.id,
          r.test[k],
          r.reason?.[k],
          t.from + ' · ' + index.roots[r.system],
          r.items
            .map(
              ({ s, status, input, label }) =>
                '- ' +
                stateName(status) +
                ' (' +
                status +
                ') · ' +
                (s.id
                  ? '[' + s.id + ' ' + s.side.toUpperCase() + '](' + compare + '#' + s.id + ')'
                  : t.supplementary) +
                ' · ' +
                input.date +
                ' ' +
                input.time +
                (s.pointer
                  ? ' · ' + s.pointer + ' = ' + JSON.stringify(s.value)
                  : ' · ' + t.absent) +
                (s.failedCheck
                  ? ' · ' + t.failed + ' ' + s.failedCheck + (label ? ' ' + label : '')
                  : '') +
                '\n  - ' +
                s.command,
            )
            .join('\n'),
          r.trial
            ? t.contrast +
              ' · ' +
              r.trial.sides
                .map((v) => v.input.time + ' ' + stateName(v.result.status))
                .join(' / ') +
              ' · ' +
              r.contrast
            : null,
        ]),
        '## ' + t.whyPair + ' · 168',
        pairMD(pairs, i, t, url),
        '[' +
          t.credit +
          '](' +
          base +
          'NOTICE.md) · FatePal · OpenFate Engineering · OpenFate · [CC BY 4.0](' +
          index.license +
          ')',
        urls.map((u, j) => '[' + labels[j] + '](' + u + 'index.md)').join(' · '),
      ]
        .filter(Boolean)
        .join('\n\n') + '\n'
    save(path + 'index.html', page)
    save(path + 'index.md', md)
  }
  return urls
}
