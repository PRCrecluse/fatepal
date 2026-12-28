// MIT · FatePal contributors. The chart fields and editorial prompts travel separately.
import { evidence } from './index.mjs'
import { changeName, englishNotes, palaceName, starName } from './notes.mjs'
import { relationshipForChart } from './relationship.mjs'
import { ziweiPalaceEvidence } from './ziwei-palace.mjs'
import { agreement, bodyName, role, scene, setting, sign, signs, starCue } from './personal-report-prompts.mjs'

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b)
const unique = (refs) => [...new Set(refs)]

// Chapter pointers retain their language, repetition and order. A section can also use
// other chart fields. Resolve every displayed field against that side's compact chart.
function section(ctx, system, ids, title, text, refs) {
  const { t, language, calculation } = ctx
  const row = calculation.systems[system]
  const notes = language === 'en' && englishNotes(system, row)
  const chapters = ids.map((id) => {
    const i = row.chapters.findIndex((c) => c.id === id)
    const source = row.chapters[i]
    const chapter = notes ? notes.find((c) => c.id === id) : source
    const pointers = evidence(row, chapter).map(({ pointer }) => pointer)
    return {
      system, id, number: i + 1, title: t(chapter.title, chapter.title),
      rule: source.rule ?? null, pointers,
    }
  })
  const root = 'systems.' + system + '.chart'
  const fields = evidence(row, { evidence: unique(refs) })
    .map(({ pointer, value }) => ({ root, pointer, value }))
  return { system, title, text, chapters, evidence: fields }
}

function workRoles(ctx) {
  const { t, calculation, add } = ctx
  const { day, month, hour } = calculation.systems.bazi.chart.pillars
  const first = role(t, month.stemTenGod, true)
  const next = role(t, hour.stemTenGod, true)
  const repeats = month.stemTenGod === hour.stemTenGod
  add(t('Day stem', '日干'), day.stem)
  add(t('Month stem and role', '月干與十神'), month.stem + ' · ' + first.label)
  add(t('Hour stem and role', '時干與十神'), hour.stem + ' · ' + next.label)
  const text = t(
    `Using the day stem ${day.stem} as the reference, the month stem ${month.stem} is ${first.label} and the hour stem ${hour.stem} is ${next.label}. `,
    `以日干${day.stem}為準，月干${month.stem}是${first.label}，時干${hour.stem}是${next.label}。`,
  ) + (repeats
    ? t(`The label repeats. Look for two occasions when the task involved ${first.action}. Did only one of them get a mention?`,
      `同一個十神出現兩次。回想兩次需要「${first.action}」的場合。是不是只有一次被別人提起？`)
    : t(`Look for two distinct steps in the same task. Was ${first.action} part of the brief? Did ${next.action} come up only as the work unfolded?`,
      `把同一件工作拆開來看。「${first.action}」有沒有寫進最初的要求？「${next.action}」是否做到一半才冒出來？`))
  const item = section(ctx, 'bazi', ['work', 'voice'], t('BaZi · The brief and the extra step', '八字 · 交代的任務和多做的一步'), text, [
    '/pillars/day/stem', '/pillars/month/stem', '/pillars/month/stemTenGod',
    '/pillars/hour/stem', '/pillars/hour/stemTenGod',
  ])
  const check = repeats
    ? t(`Find a second example of ${first.action}. What changed about who saw the work?`,
      `再找一次「${first.action}」的經歷。這回有哪些不同的人看見了？`)
    : t(`Check a draft or a handover note. Which left a trace, ${first.action} or ${next.action}? Did both, or neither?`,
      `翻一份初稿或交接記錄。「${first.action}」和「${next.action}」各留下了什麼痕跡？兩者都沒有也可以。`)
  return { item, repeats, first, next, check }
}

function agreements(ctx) {
  const { t, calculation, add } = ctx
  const { rule, credit } = relationshipForChart(calculation)
  const { day, hour } = calculation.systems.bazi.chart.pillars
  const [kind, ask, alternative, check] = agreement(t, rule.ruleId)
  const group = rule.ruleId === 'day-hour-group'
    ? rule.evidence[2].value.startsWith('TRINE:') ? t('a trine', '三合') : t('a directional combination', '三會')
    : kind
  add(t('Day and hour branches', '日支與時支'), day.branch + ' / ' + hour.branch)
  add(t('Selected branch relation', '選用的地支關係'), group)
  const extra = rule.otherRelations.length
  add(t('Other direct links', '另列的直接關係'), String(extra))
  const note = extra ? t(
    ` The reader also lists ${extra} other direct ${extra === 1 ? 'link' : 'links'}. Its editorial priority only chooses the question.`,
    `另有 ${extra} 項直接關係。這裡的選用順序只決定先問哪個問題。`,
  ) : ''
  const text = t(
    `The day branch is ${day.branch} and the hour branch is ${hour.branch}. The separate day and hour rule reports ${group}.${note} ${ask}`,
    `日支${day.branch}，時支${hour.branch}。獨立的日時關係規則給出「${group}」。${note}${ask}`,
  )
  const refs = [...rule.evidence, ...rule.otherRelations].map((f) => f.ref)
  const item = section(ctx, 'bazi', ['love'], t('BaZi · What was agreed', '八字 · 當初怎麼說'), text, refs)
  // This is a separate reader. Its selection must never be ascribed to the love chapter.
  item.relationship = {
    ruleId: rule.ruleId, rulesVersion: rule.rulesVersion, status: rule.status,
    selected: rule.evidence.map((f) => f.ref), additional: rule.otherRelations.map((f) => f.ref),
  }
  return { item, ask, alternative, check, credit }
}

function restRoles(ctx) {
  const { t, calculation, add } = ctx
  const { day, hour } = calculation.systems.bazi.chart.pillars
  const i = day.hiddenStems.findIndex((x) => x.isMain)
  const hidden = day.hiddenStems[i]
  const first = role(t, hidden.tenGod, false)
  const next = role(t, hour.stemTenGod, false)
  const repeats = hidden.tenGod === hour.stemTenGod
  add(t('Day pillar', '日柱'), day.ganZhi)
  add(t('Principal hidden stem in day branch', '日支本氣藏干'), hidden.stem + ' · ' + first.label)
  add(t('Hour stem and role', '時干與十神'), hour.stem + ' · ' + next.label)
  const text = t(
    `Relative to the day stem ${day.stem}, the principal stem ${hidden.stem} hidden in ${day.branch} is ${first.label}. The visible hour stem ${hour.stem} is ${next.label}. `,
    `以日干${day.stem}為準，日支${day.branch}的本氣藏干${hidden.stem}是${first.label}，時干${hour.stem}是${next.label}。`,
  ) + (repeats
    ? t(`Both point to the same prompt. Think of a time you chose to spend a break ${first.action} and another when it felt expected.`,
      `兩處可以追問同一件事。「${first.action}」有時是自願的，有時是覺得非做不可。最近各是哪一次？`)
    : t(`Which took up more of the time you meant to keep free, ${first.action} or ${next.action}? Check whether either happened at all.`,
      `在原本想留白的時間裡，「${first.action}」和「${next.action}」哪一件佔去的時間較多？也可能兩件都沒發生。`))
  const path = '/pillars/day/hiddenStems/' + i
  const item = section(ctx, 'bazi', ['rest'], t('BaZi · What filled the pause', '八字 · 空檔被什麼填滿'), text, [
    '/pillars/day/ganZhi', '/pillars/day/stem', '/pillars/day/branch',
    path + '/stem', path + '/isMain', path + '/tenGod', '/pillars/hour/stem', '/pillars/hour/stemTenGod',
  ])
  const check = t(`If you remember ${next.action}, mark when it began. Had you already decided how to spend that time?`,
    `如果記得有過「${next.action}」的情形，記下它開始的時刻。那之前你已經決定好要怎麼過這段時間了嗎？`)
  return { item, repeats, first, next, check }
}

function palace(ctx) {
  const { t, topic, calculation, add } = ctx
  const lookup = { work: 'Career', connection: 'Partnership', rhythm: 'Inner life' }
  const { base, opposite, reading } = ziweiPalaceEvidence(calculation.input, lookup[topic])
  const { chart, chapters } = calculation.systems.ziwei
  const p = chart.palaces[base.index], q = chart.palaces[opposite.index]
  const borrowed = reading.mode === 'borrow'
  if (p.opposite !== opposite.index || q.opposite !== base.index ||
      !same(reading.names, (borrowed ? q : p).stars) || borrowed !== (p.stars.length === 0) ||
      chapters[reading.chapter - 1].rule !== reading.rule) throw Error('Palace sources disagree.')
  const stars = (names) => names.map((x) => t(starName(x), x)).join(t(' and ', '、'))
  const changes = (list) => list.map((x) => t(changeName(x), x)).join(t(', ', '、')) || t('none', '無')
  const name = (x) => t(`${palaceName(x.name)} at ${x.branch}`, `${x.name}宮在${x.branch}`)
  const names = stars(reading.names)
  const cues = reading.names.map((key) => starCue(t, key)).join(t(' and ', '、'))
  const seat = borrowed
    ? t(`${name(p)} has no principal star. This reading borrows ${names} from ${name(q)}. The transformations stay in their own palaces.`,
      `${name(p)}，沒有主星。對宮${name(q)}，這一章借讀對宮的${names}。四化仍各留在原宮。`)
    : t(`${name(p)} holds ${names}. This reading uses the stars in place. The opposite palace is ${name(q)}.`,
      `${name(p)}，主星為${names}，這一章直接讀本宮。對宮${name(q)}。`)
  const transformed = t(
    ` Transformations in ${palaceName(p.name)} · ${changes(p.changes)}. In ${palaceName(q.name)} · ${changes(q.changes)}. `,
    `本宮四化為「${changes(p.changes)}」，對宮四化為「${changes(q.changes)}」。`,
  )
  const hint = {
    work: t(`Who saw the effort that went into ${cues} before the result was shown?`,
      `成果亮相之前，有誰看見了「${cues}」這部分工作？`),
    connection: t(`Where did ${cues} come into the conversation, if at all?`,
      `討論約定時，有沒有哪一句話跟「${cues}」有關？`),
    rhythm: t(`Think about ${cues}. Did you choose to spend your free time that way, or did it crowd out another plan?`,
      `「${cues}」是你願意用空檔做的事，還是它擠掉了原本想做的事？`),
  }[topic]
  const refs = [base.index, opposite.index].flatMap((i) =>
    ['name', 'branch', 'stars', 'changes', 'opposite'].map((k) => '/palaces/' + i + '/' + k))
  const title = t(`Zi Wei · ${palaceName(p.name)} palace`, `紫微 · ${p.name}宮`)
  const item = section(ctx, 'ziwei', [reading.id], title, seat + transformed + hint, refs)
  item.palace = { index: base.index, opposite: opposite.index, sourceIndex: reading.sourceIndex, mode: reading.mode }
  add(t('Palace and branch', '本宮與地支'), name(p))
  add(t('Principal stars used', '主星讀法'), (borrowed ? t('borrowed', '借對宮') : t('in place', '本宮')) + ' · ' + names)
  add(t('Transformations in this palace', '本宮四化'), changes(p.changes))
  add(t('Transformations opposite', '對宮四化'), changes(q.changes))
  return { item, borrowed, cues, names, place: t(palaceName(p.name), p.name + '宮'),
    ownChanges: p.changes.length ? changes(p.changes) : null }
}


function publicWork(ctx, western) {
  const { t, language, add } = ctx
  const { ascendant, midheaven, positions } = western
  const rising = signs.indexOf(ascendant.sign)
  const angle = signs.indexOf(midheaven.sign)
  const mc = sign(t, midheaven.sign, language)
  const house = (angle - rising + 12) % 12 + 1
  const tenth = sign(t, signs[(rising + 9) % 12], language).label
  const found = positions.filter((p) => p.house === 10)
  const list = found.map((p) => {
    const name = bodyName(t, p.body)
    return ['Sun', 'Moon'].includes(p.body) ? t('the ' + name, name) : name
  }).join(t(', ', '、')).replace(/, ([^,]+)$/, ' and $1')
  const members = list || t('none of the ten bodies', '十個天體均未落入')
  const location = t(`${mc.label} · house ${house}`, `${mc.label} · 第 ${house} 宮`)
  add(t('Midheaven', '天頂'), location)
  add(t('Midheaven longitude', '天頂黃經'), midheaven.longitude + '°')
  add(t('Whole-sign house 10', '整宮制第 10 宮'), tenth + ' · ' + members)
  const text = t(
    `The Midheaven falls in ${mc.label} in house ${house} (ecliptic longitude ${midheaven.longitude}°). With ${ascendant.sign} rising, whole-sign house 10 is ${tenth}. `,
    `天頂在${mc.label}第 ${house} 宮，黃經 ${midheaven.longitude}°。上升在${sign(t, ascendant.sign, language).label}，按整宮制順數，第 10 宮是${tenth}。`,
  ) + (list
    ? t(`House 10 contains ${list}. `, `盤中落在第 10 宮的天體有${list}。`)
    : t('None of the ten bodies falls there. An empty list says nothing about your prospects. ', '這十個天體都沒落在第 10 宮。這張空清單無法判斷工作前景。'))
    + (house === 10
      ? t('The angle and the house share a sign. Count that as one observation. ', '天頂和第 10 宮同星座，這個重合只算一次觀察。')
      : t('The angle and the tenth sign are distinct here. ', '這裡的天頂和第 10 宮落在不同星座。'))
    + t(`When people described your work, did ${mc.cue} come up?`, `別人描述你的工作時，有沒有特別提到「${mc.cue}」？`)
  const refs = ['/houseSystem', '/ascendant/sign', '/midheaven/sign', '/midheaven/longitude']
  positions.forEach((p, i) => {
    refs.push('/positions/' + i + '/house')
    if (p.house === 10) refs.push('/positions/' + i + '/body')
  })
  const item = section(ctx, 'western', ['ascendant', 'midheaven'],
    t('Western · Public work and the Midheaven', '西占 · 天頂與公開的工作'), text, refs)
  return { item, mc, house, tenth, location, longitude: midheaven.longitude }
}

function twoBodies(ctx, western) {
  const { t, language, topic, add } = ctx
  const connection = topic === 'connection'
  const names = connection ? ['Venus', 'Mercury'] : ['Moon', 'Saturn']
  const refs = ['/houseSystem', '/ascendant/sign']
  const [a, b] = names.map((name) => {
    const i = western.positions.findIndex((p) => p.body === name)
    const p = western.positions[i]
    const s = sign(t, p.sign, language)
    const text = t(`${s.label}, house ${p.house}`, `${s.label}第 ${p.house} 宮`)
    add(bodyName(t, name), text)
    for (const k of ['body', 'sign', 'house']) refs.push('/positions/' + i + '/' + k)
    return { name: bodyName(t, name), text, place: setting(t, p.house), house: p.house, ...scene(t, p.house) }
  })
  const shared = a.house === b.house
  const intro = t(
    `Whole-sign positions · ${a.name} in ${a.text} and ${b.name} in ${b.text}. `,
    `按整宮制，${a.name}在${a.text}，${b.name}在${b.text}。`,
  )
  const settingText = shared
    ? t(`Both point to one setting, ${a.place}. `, `兩個位置可以從同一個場景「${a.place}」想起。`)
    : t(`Compare two settings, ${a.place} and ${b.place}. `, `可以比較「${a.place}」和「${b.place}」兩個場景。`)
  const prompt = connection
    ? t(`Try these questions separately. ${a.gesture} ${b.spoken}`,
      `分開追問兩句。${a.gesture}${b.spoken}`)
    : t(`Think of ${a.pause} as one kind of break. Did ${b.demand} ever interrupt it, or could that wait?`,
      `例如，你可以選擇「${a.pause}」。需要「${b.demand}」時，這段時間有被打斷過嗎？事情能等一等嗎？`)
  const title = connection ? t('Western · A gesture and a promise', '西占 · 心意和承諾')
    : t('Western · A choice and a duty', '西占 · 選擇和責任')
  const item = section(ctx, 'western', names.map((k) => k.toLowerCase()), title, intro + settingText + prompt, refs)
  return { item, a, b, shared }
}

function westernView(ctx) {
  const w = ctx.calculation.systems.western.chart
  if (w.houseSystem !== 'whole-sign' || w.positions.length !== 10 ||
      !signs.includes(w.ascendant.sign) || !signs.includes(w.midheaven.sign))
    throw Error('Recheck the house convention.')
  return ctx.topic === 'work' ? publicWork(ctx, w) : twoBodies(ctx, w)
}

function writing(ctx, b, z, w) {
  const { t, topic } = ctx
  if (topic === 'work') {
    const summary = t(
      `Try a distinction from ${z.place}. Could ${z.cues} have been visible to a teammate yet invisible to the person reviewing the result?`,
      `從${z.place}回想「${z.cues}」這一步。同伴看得見的付出，驗收成果的人也看得到嗎？`,
    )
    const finding = b.repeats
      ? t(`Start with ${b.first.action}. Compare who saw it happen with who saw the final result.`,
        `先找出一次「${b.first.action}」的經歷。看見過程的人和看見成果的人，是同一批嗎？`)
      : t(`Think back to a recent handover. Did ${b.next.action} get as much notice as ${b.first.action}?`,
        `上一次交接裡，試著找出「${b.next.action}」這一步。它和「${b.first.action}」一樣受人注意嗎？`)
    const alternative = z.borrowed
      ? t(`Who took responsibility for ${z.cues}? It may have been the person coordinating the handover. The borrowed stars cannot assign credit.`,
        `「${z.cues}」也可能是協調交接的人做的。借來的主星無法分配功勞，還要核對誰做了哪一步。`)
      : t(`The person giving feedback may only have seen the final draft. Ask who was present for ${z.cues} before treating silence as a judgment.`,
        `給回饋的人也許只看過定稿。先核對「${z.cues}」那一步誰在場，再想想沒有被提到的原因。`)
    const second = t(`Recall the exact words of one piece of feedback. Did it mention ${w.mc.cue}, the finished result, or something else?`,
      `回想一句具體的回饋。對方提到的是「${w.mc.cue}」、最後的成果，還是別的事？`)
    return { summary, finding, alternative, checks: [b.check, second] }
  }
  if (topic === 'connection') {
    const summary = t(
      `Use ${z.cues} as a starting point. What did the two of you hear as a promise, and what could still change?`,
      `從「${z.cues}」想起。你們各自把哪句話當成了承諾？哪一部分還能商量？`,
    )
    const finding = t(`${b.ask} Try one exchange involving ${w.a.place}.`,
      `${b.ask}可以從一次跟「${w.a.place}」有關的對話開始。`)
    const second = t(`If ${z.cues} came up, can you point to the words that confirmed a plan? Mark what you can only infer.`,
      `回想「${z.cues}」的場面。哪一句話真的確認了安排？把自己推測的部分另外標出來。`)
    return { summary, finding, alternative: b.alternative, checks: [b.check, second] }
  }
  const summary = t(
    `Think of a day that involved ${b.next.action}. When could you still change your plans without asking anyone?`,
    `想起一次需要「${b.next.action}」的經歷。當天哪段時間改變計畫還能自己說了算？`,
  )
  const finding = w.shared
    ? t(`Look for a break involving ${w.a.place}. When did a choice start to feel like an obligation?`,
      `從跟「${w.a.place}」有關的一段空檔想起。原本可以自由選擇的事，從哪一刻開始像是非做不可？`)
    : t(`Suppose you had ten minutes for ${w.a.pause}. Would you still have a choice about when to stop?`,
      `假設有十分鐘可以「${w.a.pause}」，這段時間何時結束能由自己決定嗎？`)
  const alternative = t(`You might have enjoyed ${z.cues}. The same activity can feel different when someone else sets the deadline.`,
    `「${z.cues}」也可能是你喜歡的事。同一件事換成別人規定何時做完，感受就可能不同。`)
  const second = t(`If you spent time ${b.first.action}, compare two occasions. Who chose when to stop each time?`,
    `如果花過時間「${b.first.action}」，挑兩次比較。分別是誰決定何時停下來？`)
  return { summary, finding, alternative, checks: [b.check, second] }
}

export function explore(calculation, topic, language, t) {
  const facets = []
  const ctx = { calculation, topic, language, t, add: (label, value) => facets.push({ label, value }) }
  const b = { work: workRoles, connection: agreements, rhythm: restRoles }[topic](ctx)
  const z = palace(ctx)
  const w = westernView(ctx)
  return {
    ...writing(ctx, b, z, w), facets, sections: [b.item, z.item, w.item],
    relationshipCredit: b.credit,
    focus: { place: z.place, borrowed: z.borrowed, stars: z.names, ownChanges: z.ownChanges,
      mc: w.location, longitude: w.longitude },
  }
}
