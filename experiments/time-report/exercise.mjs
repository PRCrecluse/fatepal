// SPDX-License-Identifier: MIT
// One NEW writing exercise, kept separate from the five original prompts.
// Resolve a smaller question directly from the same cited fields at every instant.
import { bodyName, role, sign } from '../../src/personal-report-prompts.mjs'
import { continuous, evidenceAt } from './view.mjs'

const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b)
function source(refs, pointer) {
  const row = refs.find((entry) => entry.pointer === pointer)
  if (!row) throw Object.assign(Error('Missing source for exercise.'), { code: 'SOURCE' })
  return row
}
function month(refs) {
  return ['/pillars/day/stem', '/pillars/month/stem', '/pillars/month/stemTenGod']
    .map((key) => source(refs, key))
}
function planet(refs, name) {
  const body = refs.find((r) => r.pointer.endsWith('/body') && r.value === name)
  if (!body) throw Object.assign(Error('Missing planet.'), { code: 'SOURCE' })
  return [body, source(refs, body.pointer.replace(/body$/, 'sign'))]
}
function write(t, language, kind, refs) {
  const [x, y, z] = refs.map((v) => v.value)
  if (kind === 'month') {
    const { label, action } = role(t, z, true)
    return {
      fact: t(`Month stem ${y} relative to day stem ${x} · ${label}`, `月干${y}對日干${x} · ${label}`),
      text: t(`Look for one trace of ${action} in a draft. Did the final handover mention who did it? If the step never happened, leave it out.`,
        `在初稿裡找找「${action}」這一步。交接時有沒有提到是誰做的？如果根本沒做過這件事，就略過。`),
    }
  }
  const s = sign(t, y, language), name = bodyName(t, x)
  const fact = t(name + ' in ' + s.label, name + '在' + s.label)
  const text = {
    Mercury: t(`Imagine ${s.cue} in a conversation. Which sentence confirmed a plan? What was only a suggestion?`,
      `回想一次交談。若有「${s.cue}」的情形，哪一句確認了約定，哪一句還只是在提議？`),
    Venus: t(`Was ${s.cue} something both people wanted? Check what each person actually asked for before calling it a shared preference.`,
      `「${s.cue}」是兩個人都想要的嗎？分開記下雙方各自說過的需求，再看有沒有共識。`),
    Moon: t(`Try recalling a pause that involved ${s.cue}. Could you decide when to stop? Can you think of a time when the opposite was true?`,
      `休息時，有沒有花時間「${s.cue}」？當時能自己決定何時停下來嗎？再找一次情況相反的例子。`),
    Saturn: t(`If ${s.cue} took time from a break, whose deadline mattered? Check whether the timing was agreed or assumed.`,
      `如果「${s.cue}」佔了休息時間，當時是誰訂的期限？核對一下，這個時間是說好的，還是自己推想的？`),
  }[x]
  return { fact, text }
}

export function exercise(r, t) {
  if (r.status !== 'compared') return null
  const work = r.topic === 'work', promise = r.topic === 'connection'
  const system = work ? 'bazi' : 'western'
  const candidates = work ? ['month'] : promise ? ['Mercury', 'Venus'] : ['Moon', 'Saturn']
  const sourceRows = r.slots.map((_, i) => evidenceAt(r, i, system))
  const options = candidates.map((name) => {
    const rows = sourceRows.map((refs) => work ? month(refs) : planet(refs, name))
    const fixed = rows.every((refs) => equal(refs, rows[0]))
    return { name, rows, fixed }
  })
  // Prefer the first fully invariant source. If neither is fixed, keep the primary
  // source and show every alternative. Never choose by duration or by the user story.
  const { name, rows, fixed } = options.find((x) => x.fixed) || options[0]
  const variants = [], spans = []
  for (const [i, refs] of rows.entries()) {
    let index = variants.findIndex((v) => equal(v.evidence, refs))
    if (index < 0) {
      index = variants.length
      variants.push({ first: i, evidence: refs, ...write(t, r.language, name, refs) })
    }
    const last = spans.at(-1)
    if (last && index === last.variant && continuous(r.slots[i - 1], r.slots[i])) last.last = i
    else spans.push({ first: i, last: i, variant: index })
  }
  const note = work
    ? t('This exercise uses the month stem and its role relative to the day stem. It leaves out the hour pillar.',
      '這題只看月干，以及它相對於日干的十神。沒有用到時柱。')
    : t('This exercise uses the sign of one body. Its house and the ascendant can change independently.',
      '這題只取一個天體所在的星座。宮位和上升星座仍可能改變。')
  return { system, name, note, status: fixed ? 'stable' : 'conditional', variants, spans }
}
