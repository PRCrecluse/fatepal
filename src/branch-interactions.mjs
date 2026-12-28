// MIT · The source engine defines the matches. FatePal traces which roles they require.
import bazi from '@openfate/bazi-engine'

export const earthlyBranches = Object.freeze([...'子丑寅卯辰巳午未申酉戌亥'])
export const branchRoles = Object.freeze(['year', 'month', 'day', 'hour', 'dayun', 'annual'])
const fields = branchRoles.map((x) => x + 'Branch')
export function traceBranchInteractions(input) {
  if (
    !input ||
    typeof input !== 'object' ||
    Array.isArray(input) ||
    ![null, Object.prototype].includes(Object.getPrototypeOf(input)) ||
    !fields.slice(0, 3).every((x) => Object.hasOwn(input, x)) ||
    Reflect.ownKeys(input).some((k) => !fields.includes(k) || !earthlyBranches.includes(input[k]))
  )
    throw TypeError(
      'Use known branches for year, month, day and optionally hour, dayun and annual.',
    )
  const natal = Object.fromEntries(
    branchRoles
      .slice(0, 4)
      .filter((k) => Object.hasOwn(input, k + 'Branch'))
      .map((k) => [k, input[k + 'Branch']]),
  )
  const { annualBranch, dayunBranch } = input
  const run = (annual, dayun) =>
    bazi.detectInteractions(natal, { annualBranch: annual, dayunBranch: dayun })
  const interactions = run(annualBranch, dayunBranch)
  const ids = new Set(interactions.map((x) => x.id))
  if (ids.size !== interactions.length) throw Error('Ambiguous role key.')
  const indices = { natal: [], dayun: [], annual: [], joint: [] }
  for (const [i, x] of interactions.entries()) {
    const d = x.pillars.includes('dayun'),
      a = x.pillars.includes('annual')
    indices[d ? (a ? 'joint' : 'dayun') : a ? 'annual' : 'natal'].push(i)
  }
  // Remove one context role and recompute. Every relation not using that role
  // must still be present with its exact engine ID, even for repeated branches.
  const without = {}
  for (const role of ['dayun', 'annual']) {
    if (!Object.hasOwn(input, role + 'Branch')) continue
    const rows = role === 'dayun' ? run(annualBranch, undefined) : run(undefined, dayunBranch)
    const keep = new Set(rows.map((x) => x.id))
    if (
      keep.size !== rows.length ||
      rows.some((x) => !ids.has(x.id)) ||
      interactions.some((x) => keep.has(x.id) === x.pillars.includes(role))
    )
      throw Error('Role ablation mismatch.')
    without[role] = { retained: keep.size, removed: ids.size - keep.size }
  }
  return {
    profile: 'fatepal-branch-interactions/1',
    engine: '@openfate/bazi-engine 2.2.0',
    supplied: branchRoles.filter((x) => Object.hasOwn(input, x + 'Branch')),
    interactions,
    indices,
    without,
  }
}

export function interactionText(view, t) {
  const roles = {
    year: t('year', '年支', '年支'),
    month: t('month', '月支', '月支'),
    day: t('day', '日支', '日支'),
    hour: t('hour', '时支', '時支'),
    dayun: t('Da Yun', '大运', '大運'),
    annual: t('annual', '流年', '流年'),
  }
  const labels = {
    COMBINATION_2: t('combination', '六合', '六合'),
    COMBINATION_HALF: t('half trine', '半合', '半合'),
    PUNISHMENT: t('punishment', '刑', '刑'),
    CLASH: t('clash', '冲', '沖'),
    HARM: t('harm', '害', '害'),
    DESTRUCTION: t('destruction', '破', '破'),
    DIRECTIONAL: t('directional', '三会', '三會'),
    TRINE: t('trine', '三合', '三合'),
  }
  const lines = [
    '### ' +
      t('Which branch roles are needed?', '哪些地支角色参与了关系？', '哪些地支參與了這組關係？'),
    '',
  ]
  if (!view.supplied.includes('hour'))
    lines.push(t('The hour is omitted.', '未取时支。', '未取時支。'), '')
  if (!view.interactions.length)
    lines.push(
      t('No match under these rules.', '这套规则下未匹配到关系。', '這套規則下未找到符合的關係。'),
    )
  for (const [i, r] of view.interactions.entries())
    lines.push(
      '- #' +
        i +
        ' · ' +
        (labels[r.type] ?? r.type) +
        ' · ' +
        r.pillars.map((k, j) => roles[k] + ' ' + r.branches[j]).join(' + '),
    )
  lines.push('')
  for (const [k, x] of Object.entries(view.without))
    lines.push(
      '- ' +
        t('Without ', '去掉', '移除') +
        roles[k] +
        ' · ' +
        t('retained ', '保留 ', '保留 ') +
        x.retained +
        ' · ' +
        t('removed ', '减少 ', '減少 ') +
        x.removed,
    )
  lines.push(
    '',
    t(
      'A relation can use several roles. Do not add the removal counts or infer a transformation or score.',
      '同一条关系可能需要多个角色。移除后的减少数不能相加，也不能据此判断合化或评分。',
      '一筆關係可能涉及多個角色。移除後減少的筆數不能相加，也無法據此判定合化或評分。',
    ),
    '',
  )
  return lines
}
