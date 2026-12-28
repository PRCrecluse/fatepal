import { createLocalRuleReader } from '../../src/local-rule-evidence.mjs'
import { esc } from './render.mjs'
import { locales, keys, textFor } from '../patterns/words.mjs'

const catalog = __FATEPAL_CONDITIONS__
const copy = {
  open: [
    'Check 147 rules on these two charts',
    '核对两张盘的 147 条格局规则',
    '核對兩張盤的 147 條格局規則',
  ],
  description: [
    'Select a rule to see its outcome and the fields it reads. A failed alternative can coexist with a match. Always check the overall result first.',
    '选一条规则，查看两侧的结果与引用字段。规则允许多个条件任选其一时，部分条件未满足也可能命中。请先看总判定。',
    '選擇規則即可查看兩側的結果和引用欄位。如果規則只要符合其中一組條件，部分條件未通過也可能成立。請先看整體判定。',
  ],
  all: ['All rules', '全部规则', '全部規則'],
  both: ['Match on both sides', '两侧均命中', '兩側都符合'],
  changed: ['Different outcomes', '判定不同', '判定不同'],
  yes: ['Match on either side', '至少一侧命中', '至少一側符合'],
  pending: ['Review or missing input', '待核或缺资料', '待確認或缺資料'],
  check: ['Rule', '选择规则', '選擇規則'],
  bad: [
    'The checks could not be verified. Recalculate the two charts.',
    '暂时无法验证，请重新排盘。',
    '暫時無法驗證，請重新排盤。',
  ],
  cited: ['Inspect every cited value', '查看全部引用值', '查看所有引用值'],
  missed: ['Failed checks', '未通过条件', '未通過的條件'],
  missing: ['Missing input', '待补资料', '待補資料'],
  passed: ['Checks that passed', '已通过的条件', '已通過的條件'],
  alternatives: [
    'Some alternatives failed. The overall rule still matched.',
    '部分备选条件未满足，整体仍命中。',
    '部分替代條件未通過，整體仍符合。',
  ],
  angle: ['Separation', '实际角距', '實際角距'],
  dev: ['Deviation', '偏差', '偏差'],
  orb: ['Orb', '容许度', '容許度'],
  raw: ['Inspect the calculation', '查看完整判定', '查看完整判定'],
  privacy: [
    'Chart fields and raw decisions can reveal personal details. These checks run in memory. Clear inputs before sharing this screen. The report JSON contains the inputs and chapters. This separate rule view is omitted.',
    '字段与判定可能透露个人信息，结果仅在本页内存中保留。分享屏幕前请清空输入。报告 JSON 含输入和章节，不含这里的格局对照。',
    '欄位和判定可能透露個人資訊，結果只留在本頁記憶體中。分享畫面前請清除輸入。報告 JSON 含輸入和章節，不含這裡的格局比對。',
  ],
  note: [
    'Check paths start inside result. Field paths start inside the named chart document. The raw calculation keeps its original wording and script.',
    '条件路径从 result 开始，字段路径从标明的原盘文档开始。原始判定保留引擎原文和原字形。',
    '條件路徑從 result 開始，欄位路徑從標示的原盤文件開始。原始判定保留引擎原文和原字形。',
  ],
}
const yes = (x) => ['matched', 'match'].includes(x)
const waiting = (x) => ['needs-input', 'review'].includes(x)
const walk = (o, p) =>
  p
    .slice(1)
    .split('/')
    .reduce((v, k) => v[k], o)
function passedChecks(result) {
  const passed = []
  function visit(node, path) {
    if (!node) return
    if (Array.isArray(node)) {
      node.forEach((x, n) => visit(x, path + '/' + n))
      return
    }
    if (node.ok === true || node.status === 'matched') passed.push(path)
    visit(node.children, path + '/children')
  }
  visit(result.checks, '/checks')
  result.instances?.forEach((instance, n) => visit(instance.checks, '/instances/' + n + '/checks'))
  visit(result.closest?.checks, '/closest/checks')
  return passed
}
function checkDetail(row, t) {
  const labels = [row.label ? esc(row.label) : '']
  if (Object.hasOwn(row, 'value')) labels.push(esc(JSON.stringify(row.value)))
  const angle = [
    ['angle', 'separation'],
    ['dev', 'deviation'],
    ['orb', 'orb'],
  ]
    .filter(([, v]) => Number.isFinite(row[v]))
    .map(([label, key]) => t[label] + ' ' + Number(row[key].toFixed(6)) + '°')
  if (angle.length) labels.push(angle.join(' · '))
  return labels
    .filter(Boolean)
    .map((value) => '<br>' + value)
    .join('')
}
function card(answer, side, t) {
  const { result, evidence: e } = answer
  const name = (x) => t[x === 'matched' ? 'match' : x]
  function trace(title, paths) {
    if (!paths.length) return ''
    return `<details class="condition"><summary>${title} · ${paths.length}</summary><ul>${paths
      .map((p) => {
        const row = walk(result, p)
        return '<li><code>' + esc(p) + '</code>' + checkDetail(row, t) + '</li>'
      })
      .join('')}</ul></details>`
  }
  const first = e.fields[0]
  const fields = e.fields.length
    ? `<p class="small-rule">${t[e.basis]} · ${e.fields.length} · ${esc(e.root.document)}</p>
 <p class="spotlight"><code>${esc(first.pointer)}</code><br><strong>${esc(JSON.stringify(first.value))}</strong></p>
 ${e.fields.length > 1 ? '<details class="condition"><summary>' + t.cited + ' · ' + e.fields.length + '</summary><dl>' + e.fields.map((x) => '<dt><code>' + esc(x.pointer) + '</code></dt><dd>' + esc(JSON.stringify(x.value)) + '</dd>').join('') + '</dl></details>' : ''}`
    : '<p>' + t.absent + '</p>'
  return `<article class="rule-side" data-side="${side}" data-status="${result.status}">
 <h4><span class="side-id">${side}</span> ${name(result.status)} <code>${result.status}</code></h4>
 ${fields}${yes(result.status) && e.failedChecks.length ? '<p class="gap">' + t.alternatives + '</p>' : ''}${trace(t.passed, passedChecks(result))}${trace(t.missed, e.failedChecks)}${trace(t.missing, e.pendingChecks)}
 <details class="condition"><summary>${t.raw}</summary><pre>${esc(JSON.stringify({ result, evidence: e }, null, 2))}</pre></details></article>`
}

// Build on first expansion only. Never put chart inputs, rule results or
// observation values in URLs, storage, external requests or diagnostics.
export function rulePanel(host, inputs, locale) {
  const i = locales.indexOf(locale),
    k = keys[i]
  const t = {
    ...textFor(i),
    ...Object.fromEntries(Object.entries(copy).map(([key, v]) => [key, v[i]])),
  }
  const panel = document.createElement('details')
  panel.id = 'personal-rules'
  panel.innerHTML = '<summary>' + t.open + '</summary><div class="rule-body"></div>'
  host.querySelector('.chapter-nav').before(panel)
  const body = panel.querySelector('.rule-body')
  let left, right
  const release = () => {
    left?.close()
    right?.close()
    left = right = undefined
    body.replaceChildren()
  }
  const safe = (fn) => () => {
    try {
      fn()
    } catch {
      release()
      body.textContent = t.bad
    }
  }
  function create() {
    left = createLocalRuleReader(inputs.a)
    right = createLocalRuleReader(inputs.b)
    const b = right.list()
    const pairs = left.list().map(({ system, id, status }, n) => {
      if (system !== b[n].system || id !== b[n].id) throw Error('rule order')
      const meta = catalog[system + '/' + id]
      return { system, id, a: status, b: b[n].status, n, meta }
    })
    const groups = {
      all: pairs,
      changed: pairs.filter((x) => x.a !== x.b),
      yes: pairs.filter((x) => yes(x.a) || yes(x.b)),
      both: pairs.filter((x) => yes(x.a) && yes(x.b)),
      pending: pairs.filter((x) => waiting(x.a) || waiting(x.b)),
    }
    body.innerHTML = `<p>${t.description}</p>
  <div class="rule-pickers">
   <label>${t.status}<select id="rule-filter">${Object.entries(groups)
     .map(
       ([id, v]) =>
         '<option value="' +
         id +
         '"' +
         (!v.length ? ' disabled' : '') +
         '>' +
         t[id] +
         ' (' +
         v.length +
         ')</option>',
     )
     .join('')}</select></label>
   <label>${t.check}<select id="rule-pick"></select></label>
  </div>
  <div id="rule-readout"></div>
  <p class="muted">${t.note}</p><p class="muted">${t.privacy}</p>`
    const filter = body.querySelector('#rule-filter'),
      picker = body.querySelector('#rule-pick'),
      out = body.querySelector('#rule-readout')
    function select() {
      const { system, id, meta } = pairs[Number(picker.value)]
      const a = left.read(system, id),
        b = right.read(system, id)
      const other = meta.title[i ? 'en' : 'zhHant']
      out.innerHTML = `<h3>${esc(meta.title[k])} · ${esc(other)}</h3>
    <p class="small-rule"><code>${system}/${id}</code></p><p>${esc(meta.checks[k])}</p>
    ${meta.reason ? '<p class="gap">' + esc(meta.reason[k]) + '</p>' : ''}
    <div class="rule-pair">${card(a, 'A', t)}${card(b, 'B', t)}</div>`
    }
    function narrow() {
      const active = groups[filter.value]
      picker.replaceChildren()
      for (const { system, meta, n } of active)
        picker.add(new Option(t[system] + ' · ' + meta.title[k], String(n)))
      select()
    }
    picker.onchange = safe(select)
    filter.onchange = safe(narrow)
    filter.value = groups.changed.length ? 'changed' : 'all'
    narrow()
  }
  panel.ontoggle = safe(() => {
    if (!panel.isConnected) return
    if (!panel.open) release()
    else if (!left) create()
  })
  return () => {
    panel.ontoggle = null
    release()
    inputs = undefined
    panel.remove()
  }
}
