// SPDX-License-Identifier: MIT
import { compare, position, stamp, span, track, valueAt } from './view.mjs'
import { findings, settings, limits, names, cautions, nextStep, choose } from './prose.mjs'

function cell(x) {
  const value = String(x).replaceAll('|', '\\|').replace(/[\n\r]+/g, ' ')
  return value.length ? value : '—'
}
function table(titles, rows) {
  const line = (data) => '| ' + data.map(cell).join(' | ') + ' |'
  return [line(titles), line(titles.map(() => '---')), ...rows.map(line), '']
}

// Compact Markdown includes every Four Pillars and text interval. The JSON contains
// the complete evidence paths. The CSV keeps the moving angles, one row per instant.
export function markdown(r) {
  const t = choose(r.language), w = names(r.language)
  const list = ['# FatePal · ' + w.title, '', r.question, '', settings(r), '',
    ...findings(r), nextStep(r), '', ...limits(r).map(([key, num]) => '- ' + key + ' · ' + num),
    ...cautions(r).map((v) => '- ' + v), '']
  for (const items of [r.clock.gaps, r.clock.overlaps])
    for (const row of items) list.push('- ' + (row.reason === 'gap' ? w.missing : w.extra) +
      ' · ' + row.first + ' – ' + row.last + ' (' + row.minutes + ')')
  if (r.clock.unsupported.length) list.push('', w.partial, '',
    ...r.clock.unsupported.map((v) => '- ' + v.local + ' UTC' + v.offset + ' · ' + v.utc))
  list.push('', w.standard, '', w.scope, '')
  if (r.slots.length) {
    if (r.exercise) {
      const { status, note, system, spans, variants } = r.exercise
      list.push('## ' + w.practice + ' · ' + w[status], '', w.separate, '', note, '')
      for (const [i, v] of variants.entries()) {
        list.push('### ' + v.fact, '', spans.filter((x) => x.variant === i).map((x) => span(r,x)).join(' / '), '',
          v.text, '', ...v.evidence.map((f) => '- ' + w[system] + ' · ' + f.pointer + ' = ' + f.value), '')
      }
    }
    list.push('## ' + w.chart, '',
      ...table([w.chart, w.status, w.count, w.runs, w.value], r.fields.map((f) =>
        [f.label, w[f.status], f.distinct, f.runs, f.distinct === 1 ? valueAt(r, 0, f.id) : '—'])),
      '## ' + w.pillars, '', ...table([w.times, w.pillars, w.unit], track(r, 'pillars').map((run) =>
        [span(r, run), run.value, run.last - run.first + 1])), '## ' + w.prompts, '')
    for (const p of r.prompts) {
      list.push('### ' + p.label + ' · ' + w[p.status], '',
        p.systems.map((k) => w[k]).join(' + ') + ' · ' +
        t(p.distinct + ' text variants and ' + p.bases + ' sets of cited fields',
          p.distinct + ' 种文字，' + p.bases + ' 组依据', p.distinct + ' 種文字，' + p.bases + ' 組依據'), '',
        ...table([w.times, w.value], track(r, p.id).map((run) => [span(r, run), run.value])))
    }
    if (r.focus) {
      const { left, right } = r.focus
      const diff = compare(r, left, right)
      list.push('## ' + t('Two examples', '用两个时刻核对', '用兩個時刻核對'), '',
        stamp(r, left, true) + ' · ' + r.slots[left].utc, '',
        stamp(r, right, true) + ' · ' + r.slots[right].utc, '')
      for (const [system, changes] of Object.entries(diff.differences)) {
        const values = changes.map(({ pointer, left, right }) => [pointer, JSON.stringify(left) ?? '—', JSON.stringify(right) ?? '—'])
        if (values.length) list.push('### ' + w[system], '',
          ...table(['JSON Pointer', stamp(r, left), stamp(r, right)], values))
      }
    }
    const warnings = r.slots.filter((x) => x.split.day || x.split.hour || x.termDifferences.length)
    if (warnings.length) list.push('## ' + t('Clock checks', '计时核对', '計時核對'), '',
      ...table(['UTC', w.bazi, w.ziwei, w.pillars, r.conventions.termCheck],
        warnings.map((s) => [s.utc, s.baziClock, s.ziweiClock, s.pillars,
          s.termsAtInstant.year + ' ' + s.termsAtInstant.month])))
    list.push(t('The JSON export contains all cited fields. The CSV keeps each calculated minute.',
      'JSON 保留每份依据，CSV 逐分列出可计算的时刻。', 'JSON 保留各項依據，CSV 逐分列出能計算的時刻。'), '')
  }
  return [...list, '## ' + w.method, '', r.profile + ' · ' + r.version + ' · ' + r.language,
    '', r.attribution.software, '', r.attribution.readings + ' · CC BY 4.0', '',
    ...[r.attribution.method, ...r.attribution.sources, r.attribution.relationship, r.attribution.license]
      .map((v) => '- <' + v + '>'), ''].join('\n').replace(/\n{3,}/g, '\n\n')
}

// Use fixed columns. No arbitrary input strings, paths or notes are included.
function csvLine(row) {
  return row.map((x) => {
    const str = String(x ?? '')
    const escaped = typeof x === 'string' && /^[\s]*[=+@-]/u.test(str) ? "'" + str : str
    return '"' + escaped.replaceAll('"', '""') + '"'
  }).join(',')
}
export function csv(r) {
  const ids = [...r.fields, ...r.prompts].map((f) => f.id)
  const rows = [csvLine(['index', 'local', 'offset', 'utc', 'occurrence', 'candidates', 'status',
    'topic', 'language', 'state', 'bazi_clock', 'ziwei_clock', 'clock_delta_seconds', 'split_day',
    'split_hour', 'term_year', 'term_month', 'term_differences', 'mc_longitude', 'rule', 'borrow', ...ids])]
  for (const [i, s] of r.slots.entries()) {
    const { state } = position(r, i)
    rows.push(csvLine([i, s.local, 'UTC' + s.offset, s.utc, s.occurrence, s.candidates, r.status,
      r.topic, r.language, s.state, s.baziClock, s.ziweiClock, s.differenceSeconds, s.split.day,
      s.split.hour, s.termsAtInstant.year, s.termsAtInstant.month, s.termDifferences.join('/'),
      s.mcLongitude, state.relation, state.borrowing, ...ids.map((id) => valueAt(r, i, id))]))
  }
  return rows.join('\r\n') + '\r\n'
}
