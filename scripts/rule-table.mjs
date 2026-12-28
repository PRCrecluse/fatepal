// GitHub table generated from the same objects the search command returns.
const code = (text) => '\u0060' + text + '\u0060'
const label = (s) => {
  if (!s) return '—'
  if (s.source === 'fpx') return code(s.id + ' ' + s.side)
  return code(s.example + ' ' + s.side) + ' ' + s.local.replace('T', ' ')
}
const titles = (row) => [...new Set(Object.values(row.title))].join(' · ')

export function markdown(index) {
  const rows = [
    '# Find a chart that tests a rule',
    '',
    'Search by English or Chinese name, alias, rule ID, chart system or outcome. Every row identifies the calculation to inspect. The [JSON index](../data/rule-index.json) includes the exact command and source document for each observed status, plus a starting field when the engine cites one. The [name catalog](rules.md) retains the original groupings.',
    '',
    'The original 168 [pairs](../data/pairs.jsonl) supply matches for 106 rules. The 81 [additional times](../experiments/pattern-coverage/minutes.csv) add matches for 33 more. All 139 have a definite negative. Six Zi Wei rules have only negative examples. Two require personal observations that the examples omit. These counts describe the selected inputs and cannot estimate frequency or predictive accuracy.',
    '',
    '**简体中文**　按名称、别名、规则 ID 或状态查找可复算的样本。FPX 编号与 a、b 侧可用于 MCP。带日期的补充时刻仅供本地复算。待核或缺少经历时，不计入明确不符。',
    '',
    '**繁體中文**　按名稱、別名、規則 ID 或狀態查找可複算的樣本。FPX 編號與 a、b 側可用於 MCP。帶日期的補充時刻僅供本機複算。待核或缺少經歷時，不計入明確不符。',
    '',
    '## Search and replay',
    '',
    'Use Node 20 or later in a source checkout with the locked dependencies installed. Search and replay run offline. These commands need files from this checkout, including the experiment. A standalone MCP bundle does not supply the source commands.',
    '',
    '```sh',
    'node scripts/rule-index.mjs find 三奇嘉会',
    'node scripts/rule-index.mjs find system=ziwei coverage=miss-only',
    'node scripts/rule-index.mjs find source=minute status=review',
    'node scripts/rule-index.mjs --csv system=western status=matched',
    'node src/cli.mjs case-rule FPX-001 a ziwei lights-together',
    'node src/cli.mjs case-rule FPX-001 a ziwei lights-together --root',
    'node src/cli.mjs case-rule FPX-021 a ziwei sun-beam-at-mao --root',
    'node src/cli.mjs case-rule FPX-018 a ziwei seven-kill-north --root',
    'node src/cli.mjs case-rule FPX-009 b ziwei ke-power --root',
    'node scripts/rule-index.mjs minute dominant-metal third lu',
    'node experiments/pattern-coverage/run.mjs transform-fire',
    'node scripts/rule-index.mjs --check',
    '```',
    '',
    'Each search or CSV row represents one observed status. Filters apply together to that same row. Use ' + code('coverage=minute') + ' for rules first matched in the supplement and ' + code('source=minute') + ' for specific examples drawn from it. Combine free text with ' + code('system') + ', ' + code('id') + ', ' + code('capability') + ', ' + code('coverage') + ', ' + code('status') + ', ' + code('source') + ', ' + code('case') + ', ' + code('side') + ' or ' + code('basis') + ' using key=value. Omit filters to export all 314 rule and status combinations. The CSV represents field values as JSON so an empty array stays visible.',
    '',
    '- **FPX.** Use the pair ID, lowercase side, system and rule with ' + code('case-rule') + ' or MCP ' + code('explain_pattern') + '. Append ' + code('--root') + ' only to the FPX command to inspect the complete document. See [evidence and checks](pattern-evidence.md).',
    '- **Supplement.** A date identifies a synthetic civil time at UTC+08:00. Use the printed row ID and side with the local minute command. If the row ID differs from the rule you want, also supply the target BaZi review ID. For instance, the third time on ' + code('dominant-metal') + ' yields a review for ' + code('lu') + '. These times have no FPX ID. They cannot be passed to MCP or ' + code('case-rule') + '.',
    '- **Comparison.** Examples for two different statuses may come from different charts. For a same-day comparison use the JSON ' + code('contrast') + ' command on any of the 33 added matches. In ' + code('transform-fire') + ', 12:59 passes all checks, 13:00 fails one and 16:30 fails two. The middle result is a review.',
    '',
    '## Reading the tables',
    '',
    'Each source field is only a starting point. Resolve \u0060pointer\u0060 against the document named by \u0060roots[system]\u0060. Resolve \u0060failedCheck\u0060 against the command output itself to find a failed condition. A Western closest group covers that candidate only. BaZi cites one input string for all checks. The English text identifies what to inspect. The full rule in the replay supplies the conditions. Identical Simplified and Traditional names appear once. The final column holds BaZi reviews or the reason a Zi Wei match is absent. A dash means the index has no sample for that status. Cases needing input have neither a positive nor a negative.',
    '',
  ]
  const systems = [
    ['bazi', 'BaZi', 'The atlas evaluates the four pillars as one input. Its individual checks have labels and pass flags. Visible stems here are those of the year, month and hour. The seven positions add the primary stem of each branch. In 從殺格, Direct Officer alone can fill the Authority group. A separate [test](../test/rule-index.test.mjs) checks that distinction without adding an indexed case.'],
    ['ziwei', 'Zi Wei Dou Shu', 'Check palace names, branches, stars and decade spans in the full natal chart. The [placement study](../experiments/pattern-coverage/README.md) explains the six missing matches under this profile. No personal history is assumed.'],
    ['western', 'Western astrology', 'Angle counts summarize required links. The full figure specifies which bodies connect. Major aspects use 6° and minor aspects use 2°. A failed closest group remains a negative, even if several links pass.'],
  ]
  for (const [key, name, guide] of systems) {
    const selected = index.rules.filter((row) => row.system === key)
    rows.push('## ' + name + ' · ' + selected.length, '', guide, '',
      '| Rule and names | What to check | Match | Definite negative | Review or missing match |',
      '| --- | --- | --- | --- | --- |')
    for (const row of selected) {
      const s = row.states
      const note = s.review ? label(s.review) : row.reason
        ? (s['needs-input'] ? '**Needs input** ' + label(s['needs-input']) + '. ' : '') + row.reason.en : '—'
      const cells = [code(row.id) + ' ' + titles(row), row.test, label(s.match || s.matched), label(s.outside || s.miss), note]
      rows.push('| ' + cells.map((x) => x.replaceAll('|', '&#124;')).join(' | ') + ' |')
    }
    rows.push('')
  }
  rows.push(
    '## Sources and reuse', '',
    'FatePal contributors wrote the English checks, selected synthetic inputs and collected the pointers. English titles follow the [reader](../web/reader-en.mjs). Four labels clarify the Authority group, a branch, a compass direction and palace membership. Their earlier English labels remain searchable. The [catalog](../data/rules.json) supplies original Chinese titles and aliases. OpenCC supplies Simplified forms. See the [schema](../data/rule-index.schema.json), [generator](../scripts/rule-index.mjs) and [credit and source versions](../NOTICE.md). New software is [MIT](../LICENSE). The adapted data and explanatory text are [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit OpenFate Engineering and OpenFate for the engines and original reading rules.', '',
  )
  return rows.join('\n')
}
