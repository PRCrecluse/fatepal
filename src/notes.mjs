// Original English reading notes. Keep computation, convention and reflection separate.
// Each evidence path starts at this system's chart, just as in evidence(system, chapter).
const stemRoles = {
  日主: 'Day Master',
  比肩: 'Peer',
  劫财: 'Rob Wealth',
  食神: 'Eating God',
  伤官: 'Hurting Officer',
  正财: 'Direct Wealth',
  偏财: 'Indirect Wealth',
  正官: 'Direct Officer',
  七杀: 'Seven Killings',
  正印: 'Direct Resource',
  偏印: 'Indirect Resource',
}
export function roleName(s) {
  return stemRoles[s] || s
}
const roleLens = {
  比肩: 'a peer taking on an equal share',
  劫财: 'a choice between pooling and dividing a shared resource',
  食神: 'making something that others can use',
  伤官: 'questioning the usual way to do a task',
  正财: 'looking after a resource already in hand',
  偏财: 'weighing an opportunity with uncertain terms',
  正官: 'clarifying the rule everyone has agreed to follow',
  七杀: 'responding to a tight limit or a time constraint',
  正印: 'using guidance from an established source',
  偏印: 'looking for an explanation outside the usual sources',
}
const pillars = ['year', 'month', 'day', 'hour']
const focus = {
  temperament: [
    'How you make a decision',
    'month',
    'day',
    'Think of the last choice you made twice. Did the available options change, or did a different constraint become important?',
  ],
  work: [
    'A role at work',
    'month',
    'hour',
    'Choose a task you have just finished. What did the brief require, and which step did you add on your own?',
  ],
  money: [
    'The terms of an exchange',
    'hour',
    'year',
    'Recall an exchange of time or effort. Which terms were explicit? Name one assumption you could check with the other person.',
  ],
  love: [
    'Repair after a disagreement',
    'day',
    'month',
    'Pick one recent misunderstanding. What did you hear, what was actually said and what would you like to ask next?',
  ],
  family: [
    'Family expectations',
    'year',
    'month',
    'Which family custom do you still choose freely? Describe one occasion when a different arrangement worked just as well.',
  ],
  friends: [
    'Dividing a shared task',
    'year',
    'hour',
    'Recall a project with a friend. Who noticed the work, who carried it out and who decided it was finished?',
  ],
  learning: [
    'Finding a teacher',
    'month',
    'year',
    'Choose something you learned recently. Which part came from a demonstration and which part took practice on your own?',
  ],
  voice: [
    'Getting an idea across',
    'hour',
    'month',
    'Recall an explanation that missed its audience. How could you test what the listener took away before adding more detail?',
  ],
  home: [
    'Making room at home',
    'month',
    'day',
    'Think of a space you share. Which routine works for everyone, and which one depends on an unspoken agreement?',
  ],
  change: [
    'Starting in a different setting',
    'year',
    'day',
    'Compare two places where you did the same task. Which difference came from the setting and which came from your approach?',
  ],
  rest: [
    'Making space for a pause',
    'day',
    'hour',
    'Look back at one busy day. When did you last have a choice about what to do next? What made that choice possible?',
  ],
  care: [
    'Teaching and handing over',
    'hour',
    'day',
    'Choose a task you taught someone else. What could they already do without you, and where did they still need an example?',
  ],
  direction: [
    'Choosing a next step',
    'day',
    'year',
    'Write down two small actions you could reverse. What could you learn from trying one of them for a day?',
  ],
}
const list = (a) =>
  a.length < 2 ? a[0] : a.slice(0, -1).join(', ') + (a.length > 2 ? ', and ' : ' and ') + a.at(-1)
const capitalize = (s) => s[0].toUpperCase() + s.slice(1)
function chapter(id, title, text, view, prompt, refs) {
  return {
    id,
    title,
    parts: [
      { name: 'In this chart', text },
      { name: 'How to read it', text: view },
      { name: 'A question to try', text: prompt },
    ],
    evidence: [...new Set(refs)],
  }
}
// A different question about the same chart deserves a different piece of evidence.
function lookCloser(id, c) {
  const { year, month, day, hour } = c.pillars
  const same = (x, y, question) =>
    `${question} ${x.stem} carries ${roleName(x.stemTenGod)} and ${y.stem} carries ${roleName(y.stemTenGod)}. ${x.stemTenGod === y.stemTenGod ? 'One role repeats across the two positions.' : 'Here the two visible roles differ.'}`
  const hiddenSummary = (p) =>
    `${p.branch} holds ${list(p.hiddenStems.map((h) => h.stem + ' (' + roleName(h.tenGod) + ')'))}.`
  const d = (text, ...keys) => [text, keys.map((k) => '/pillars/' + k)]
  const group = (roles, stemLabel) => {
    const located = pillars.flatMap((k) => {
      const p = c.pillars[k]
      return [
        ...(roles.includes(p.stemTenGod) ? [k + ' stem ' + p.stem] : []),
        ...p.hiddenStems
          .filter((h) => roles.includes(h.tenGod))
          .map((h) => k + ' branch ' + p.branch + ' (' + h.stem + ')'),
      ]
    })
    return d(
      located.length
        ? `Look for ${stemLabel} in both layers. The list includes ${list(located)}. This is a count of locations, with no strength assigned to them.`
        : `None of the visible or hidden stems is labelled ${stemLabel} here. The absence of a label tells us only about the chart’s classification.`,
      ...pillars,
    )
  }
  switch (id) {
    case 'temperament':
      return d(
        `Read from the day stem outward. The month’s visible ${month.stem} is ${roleName(month.stemTenGod)}. ${hiddenSummary(month)}`,
        'day',
        'month',
      )
    case 'work':
      return group(['正官', '七杀'], 'Direct Officer or Seven Killings')
    case 'money':
      return group(['正财', '偏财'], 'Direct Wealth or Indirect Wealth')
    case 'love':
      return d(
        `Compare the two layers of the day pillar. ${day.stem} is visible, while the branch below it has its own contents. ${hiddenSummary(day)}`,
        'day',
      )
    case 'family':
      return d(same(year, month, 'Read the year and month stems together.'), 'year', 'month')
    case 'friends':
      return group(['比肩', '劫财'], 'Peer or Rob Wealth')
    case 'learning':
      return group(['正印', '偏印'], 'Direct Resource or Indirect Resource')
    case 'voice':
      return group(['食神', '伤官'], 'Eating God or Hurting Officer')
    case 'home':
      return d(
        `The two branches here hold ${month.hiddenStems.length + day.hiddenStems.length} hidden stem entries between them. ${hiddenSummary(month)} ${hiddenSummary(day)}`,
        'month',
        'day',
      )
    case 'change':
      return d(
        `Read the outer stems from year to hour. ${year.stem} represents ${year.stemPolarity} ${year.element} and ${hour.stem} represents ${hour.stemPolarity} ${hour.element}. ${year.element === hour.element ? 'They share an element.' : 'The elements differ.'}`,
        'year',
        'hour',
      )
    case 'rest':
      return d(
        `The day and hour branches are ${day.branch} (${day.branchElement}) and ${hour.branch} (${hour.branchElement}). In the hour pillar, distinguish the branch’s element from the visible stem’s element, ${hour.element}.`,
        'day',
        'hour',
      )
    case 'care':
      return d(
        same(month, hour, 'Compare the month and hour stems.') + ' ' + hiddenSummary(hour),
        'month',
        'hour',
      )
    case 'direction': {
      const stems = pillars.map((k) => c.pillars[k])
      const yin = stems.filter((s) => s.stemPolarity === 'yin').length
      return d(
        `Read all four visible stems in order. They are ${stems.map((s) => s.stem + ' (' + s.element + ')').join(', ')}. There are ${yin} yin and ${4 - yin} yang stems. This is a surface count, with no hidden stems included.`,
        ...pillars,
      )
    }
  }
}

function pillarNote(c, id) {
  const [title, a, b, prompt] = focus[id]
  const primary = c.pillars[a],
    other = c.pillars[b],
    day = c.pillars.day
  // Choosing the main hidden stem gives a role even in the day pillar itself.
  const hidden = primary.hiddenStems.find((h) => h.isMain) || primary.hiddenStems[0]
  const visible = pillars.filter((k) => c.pillars[k].stemTenGod === hidden.tenGod)
  const noun = roleName(hidden.tenGod)
  const [extra, refs] = lookCloser(id, c)
  const summary = `The day stem ${day.stem} (${day.stemPolarity} ${day.element}) is the reference point. The ${a} pillar is ${primary.ganZhi}. In its branch ${primary.branch}, the principal hidden stem is ${hidden.stem} (${hidden.polarity} ${hidden.element}). Its relationship to ${day.stem} is called ${noun} (${hidden.tenGod}).`
  const line = visible.length
    ? `The same role also appears on the surface of the ${list(visible)} ${visible.length === 1 ? 'pillar' : 'pillars'}.`
    : `This role occurs below the surface here. None of the year, month or hour stems has that label.`
  const otherRole = other.stemTenGod === '日主' ? 'the Day Master' : roleName(other.stemTenGod)
  const related = c.interactions.filter((x) => x.pillars.includes(a) && x.pillars.includes(b))
  const links = related.length
    ? ` The engine lists ${list(related.map((x) => x.description))} for branches including ${primary.branch} and ${other.branch}. A listed relationship alone does not establish an element transformation.`
    : ''
  const view = `${line} Compare the ${b} pillar ${other.ganZhi}, where the visible stem ${other.stem} is ${otherRole}.${links} Here ${noun} is a traditional label. One way to explore it is to recall a time you were ${roleLens[hidden.tenGod]}.`
  return chapter(id, title, summary + ' ' + extra, view, prompt, [
    ...refs,
    '/pillars/day',
    '/pillars/' + a,
    '/pillars/' + b,
    ...pillars.filter((k) => k !== 'day').map((k) => '/pillars/' + k + '/stemTenGod'),
    ...related.map((x) => '/interactions/' + c.interactions.indexOf(x)),
  ])
}

const palaces = {
  命宮: [
    'Life',
    'How you begin',
    'When you enter a new group, what do you do before offering a view? How does that change with people you already know?',
  ],
  兄弟: [
    'Siblings',
    'Sharing with peers',
    'When two people have equal standing, whose turn is it to make the next decision? Think of a time that arrangement worked.',
  ],
  夫妻: [
    'Partnership',
    'Making agreements',
    'What is one agreement you can both describe in the same words? What part might still need a conversation?',
  ],
  子女: [
    'Children',
    'Passing on experience',
    'When helping a beginner, which step would you show first and which would you let them work out?',
  ],
  財帛: [
    'Wealth',
    'What you keep track of',
    'Which shared resource do you notice running low before anyone else does? How do the others find out?',
  ],
  疾厄: [
    'Health',
    'A sustainable pace',
    'Compare the order of tasks on a rushed day and a comfortable one. Which pause made room for the next activity?',
  ],
  遷移: [
    'Travel',
    'Being away from familiar routines',
    'In an unfamiliar place, what do you set up straight away and what do you let change?',
  ],
  僕役: [
    'Friends',
    'Choosing collaborators',
    'Think of a reliable collaborator. What did they do that made a second project together easier?',
  ],
  官祿: [
    'Career',
    'Responsibilities in a group',
    'Which part of a recent project depended on your judgment? Who else saw that work?',
  ],
  田宅: [
    'Home',
    'Arranging a shared space',
    'Which part of your home changes with a new routine? What stays the same?',
  ],
  福德: [
    'Inner life',
    'Time of your own',
    'Choose a recent hour you spent entirely as you wished. What made it feel different from time between appointments?',
  ],
  父母: [
    'Parents',
    'Taking advice',
    'Recall advice you received from an older person. What did you keep, and what did you adapt for your circumstances?',
  ],
}
const stars = {
  紫微: ['Zi Wei', 'setting priorities'],
  天機: ['Tian Ji', 'adapting a plan'],
  太陽: ['Tai Yang', 'making a contribution visible'],
  武曲: ['Wu Qu', 'organizing limited resources'],
  天同: ['Tian Tong', 'keeping a routine comfortable'],
  廉貞: ['Lian Zhen', 'deciding where to draw a boundary'],
  天府: ['Tian Fu', 'caring for what has been accumulated'],
  太陰: ['Tai Yin', 'making room for quiet work'],
  貪狼: ['Tan Lang', 'trying an unfamiliar experience'],
  巨門: ['Ju Men', 'bringing a disagreement into words'],
  天相: ['Tian Xiang', 'mediating between people'],
  天梁: ['Tian Liang', 'protecting a shared standard'],
  七殺: ['Qi Sha', 'making a decision under pressure'],
  破軍: ['Po Jun', 'rebuilding a familiar arrangement'],
  文昌: ['Wen Chang'],
  文曲: ['Wen Qu'],
  左輔: ['Zuo Fu'],
  右弼: ['You Bi'],
}
export const palaceName = (name) => palaces[name]?.[0] || name
export const starName = (name) => stars[name]?.[0] || name
export const changeName = (name) =>
  starName(name.slice(0, -2)) +
  ' ' +
  ({ 化祿: 'Hua Lu', 化權: 'Hua Quan', 化科: 'Hua Ke', 化忌: 'Hua Ji' }[name.slice(-2)] ||
    name.slice(-2))
export const bureauName = (name) =>
  ({ 水二局: 'Water 2', 木三局: 'Wood 3', 金四局: 'Metal 4', 土五局: 'Earth 5', 火六局: 'Fire 6' })[
    name
  ] || name
function starList(p) {
  return p.stars.length
    ? list(p.stars.map((s) => starName(s) + ' (' + s + ')'))
    : 'no principal stars'
}
function palaceNote(c, ch) {
  if (ch.id === 'life-body') {
    const { life, body } = c,
      L = c.palaces[life],
      B = c.palaces[body]
    const same = life === body
    const text = `The Life palace is at ${L.branch} with ${starList(L)}. ${same ? 'The Body marker is in the same palace.' : 'The Body marker falls in the ' + palaceName(B.name) + ' palace at ' + B.branch + ' with ' + starList(B) + '.'} The chart’s bureau is ${bureauName(c.bureau)} (${c.bureau}).`
    const view = `Life and Body are two chart markers. Read Life as a starting point and Body as a prompt to look at action. ${same ? 'Here one set of placements serves both questions. Counting that set twice would overstate the evidence.' : 'Here they invite a comparison between an initial approach and what happens in the ' + palaceName(B.name) + ' area.'}`
    return chapter(
      ch.id,
      'Life and Body together',
      text,
      view,
      'What did you intend to do at the start of a recent week? Compare it with the first three things you actually did. Which detail explains the gap?',
      ['/life', '/body', '/bureau', '/palaces/' + life, '/palaces/' + body],
    )
  }
  const i = Number(ch.refs[0].split('/')[2]),
    p = c.palaces[i],
    q = c.palaces[p.opposite]
  const [name, title, prompt] = palaces[p.name]
  const peer = palaceName(q.name)
  const text = `The ${name} palace (${p.name}) is at ${p.branch} with ${starList(p)}. Opposite it, the ${peer} palace at ${q.branch} has ${starList(q)}. ${p.changes.length ? 'This palace also carries ' + list(p.changes.map(changeName)) + '.' : 'The chart records no transformation in this palace.'}`
  const trines = list(
    p.trines.map((k) => palaceName(c.palaces[k].name) + ' (' + c.palaces[k].branch + ')'),
  )
  const topics = (p.stars.length ? p : q).stars.map((s) => stars[s][1])
  const compare = p.stars.length
    ? 'Start with the stars listed in ' + name + '.'
    : 'An empty principal-star list still gives a location. Read across to ' +
      peer +
      ' for context and keep those stars in their original palace.'
  const view = `${compare} ${topics.length ? 'For this exercise, use ' + list(topics) + ' as themes. ' : ''}The two trines connect this palace to ${trines}. Taken together, the palace, the opposite and the trines form a four-position comparison.`
  return chapter(
    ch.id,
    name + ' · ' + title,
    text,
    view,
    prompt,
    [i, p.opposite, ...p.trines].map((k) => '/palaces/' + k),
  )
}

const westernTopics = {
  sun: [
    'Sun · A direction of your own',
    'identity',
    'Which part of your last project would you still choose if nobody saw the result?',
  ],
  moon: [
    'Moon · Feeling at home',
    'familiar sources of comfort',
    'What makes an unfamiliar room feel more like your own? Try describing it without using a personality label.',
  ],
  mercury: [
    'Mercury · Explaining an idea',
    'how information travels',
    'When was the last time a diagram, a question or a single example changed what someone understood?',
  ],
  venus: [
    'Venus · What you appreciate',
    'taste and connection',
    'What did you last make time for simply because you enjoyed it? How did you show that appreciation?',
  ],
  mars: [
    'Mars · Acting on a decision',
    'effort and boundaries',
    'Think of a recent moment when you had to say no. Which words made your decision clear?',
  ],
  jupiter: [
    'Jupiter · Making room to learn',
    'what you want to explore',
    'What question have you followed beyond the point where anyone expected you to? Where did it lead?',
  ],
  saturn: [
    'Saturn · The limits of a commitment',
    'the structure of a promise',
    'Which small rule helps you finish a task? Which exception to it have you learned to allow?',
  ],
  uranus: [
    'Uranus · Trying a change',
    'experimentation',
    'Choose a familiar rule. How could you try a small change and notice whether it helped?',
  ],
  neptune: [
    'Neptune · A picture in your mind',
    'imagination',
    'What detail of a plan is easy to picture but difficult to describe? What would a first sketch show?',
  ],
  pluto: [
    'Pluto · Reconsidering an old pattern',
    'how a habit changes',
    'Compare the way you do a familiar task now with how you learned it. Which step have you dropped?',
  ],
  ascendant: [
    'Ascendant · First impressions',
    'how an encounter begins',
    'What did someone notice when you first met? Which detail did they only discover later?',
  ],
  midheaven: [
    'Midheaven · Work in public',
    'what becomes visible to others',
    'Describe a result other people saw. Which part of the work behind it would you like them to know about?',
  ],
}
const houseThemes = [
  'how you present yourself',
  'possessions and personal resources',
  'daily exchanges and nearby places',
  'the place you call home',
  'play and creative projects',
  'everyday tasks',
  'one-to-one agreements',
  'responsibilities you share with others',
  'study and unfamiliar perspectives',
  'public roles',
  'friendships and groups',
  'private time and retreat',
]
const lens = {
  Aries: 'taking the first step',
  Taurus: 'keeping a steady pace',
  Gemini: 'comparing different accounts',
  Cancer: 'maintaining a sense of belonging',
  Leo: 'making an idea visible',
  Virgo: 'refining a detail',
  Libra: 'giving both sides a hearing',
  Scorpio: 'looking below a first impression',
  Sagittarius: 'following a larger question',
  Capricorn: 'working toward a clear standard',
  Aquarius: 'trying a less familiar arrangement',
  Pisces: 'noticing the atmosphere around you',
}
const angles = { sextile: 60, conjunction: 0, square: 90, trine: 120, opposition: 180 }
function westernNote(c, ch) {
  const { id } = ch
  if (id === 'aspect') {
    const a = c.aspects[0]
    if (!a)
      return chapter(
        id,
        'Closest aspect',
        'The chart lists no qualifying aspects under the ' + c.orb + '° orb.',
        'The orb is the allowed distance from an exact angular relationship. Changing that threshold changes the list without moving the planets.',
        'Which pair would you check first if the allowed distance changed?',
        ['/aspects', '/orb'],
      )
    const target = angles[a.type]
    const text = `The closest listed aspect is a ${a.type} between ${list(a.bodies)}. Their separation is ${a.separation}°. The chart gives a distance of ${a.orb}° from the exact ${target}° angle.`
    const view = `The list is ordered by distance from exactness. This comparison uses an orb of ${c.orb}°. The first pair is the closest geometric fit. That ordering assigns no weight to its importance in a person’s life.`
    const themes = a.bodies.map((x) => westernTopics[x.toLowerCase()]?.[1] || x)
    return chapter(
      id,
      'Closest aspect · ' + a.bodies.join(' and '),
      text,
      view,
      'Can you recall an occasion that involved both ' +
        list(themes) +
        '? What would each of the two perspectives leave out on its own?',
      [
        '/orb',
        '/aspects',
        ...a.bodies.map((s) => '/positions/' + c.positions.findIndex((x) => x.body === s)),
      ],
    )
  }
  const [title, theme, prompt] = westernTopics[id]
  const i = c.positions.findIndex((x) => x.body.toLowerCase() === id)
  const p = i >= 0 ? c.positions[i] : c[id]
  const name = p.body || capitalize(id)
  const lon = Number((p.longitude % 30).toFixed(4))
  const first = `${name === 'Sun' || name === 'Moon' || i < 0 ? 'The ' : ''}${name} is ${lon}° into ${p.sign}, at ecliptic longitude ${p.longitude}°.`
  const refs = [i >= 0 ? '/positions/' + i : '/' + id, '/houseSystem', '/ascendant']
  let text, why
  if (i >= 0) {
    text = `${first} The whole-sign chart places it in house ${p.house}. Its apparent motion is ${p.motion}.`
    why = `With ${c.ascendant.sign} rising, that entire sign is house 1. Counting forward by signs puts ${p.sign} in house ${p.house}, traditionally associated with ${houseThemes[p.house - 1]}.`
    const j = c.aspects.findIndex((a) => a.bodies.includes(name))
    if (j >= 0) {
      const a = c.aspects[j]
      refs.push('/aspects/' + j)
      text += ` Its closest listed aspect is a ${a.type} with ${a.bodies.find((x) => x !== name)} (orb ${a.orb}°).`
    }
  } else {
    text = first + ' The chart uses whole-sign houses.'
    why =
      id === 'ascendant'
        ? 'The Ascendant is the ecliptic point on the eastern horizon. Its sign supplies the entire first house here. A change in birth time or location can move the angle across a sign boundary.'
        : 'The Midheaven marks the local meridian on the ecliptic. In this system, the tenth whole-sign house is counted from the rising sign. Its start can differ from the Midheaven.'
  }
  const view = `${why} To explore ${theme}, try the image of ${lens[p.sign]}.`
  return chapter(id, title, text, view, prompt, refs)
}

export const scope =
  'FatePal wrote these English notes to explain chart fields. The questions are optional prompts for reflection. They do not test or predict life events. The Chinese chapters use the original OpenFate reading rules and differ in wording and emphasis.'
export const noteSources =
  'Chart computation and chapter topics adapted from OpenFate Engineering. English notes by FatePal contributors. CC BY 4.0.'
export const systemNames = {
  bazi: 'BaZi · Four Pillars',
  ziwei: 'Zi Wei Dou Shu',
  western: 'Western astrology',
}
export function englishNotes(key, system) {
  if (!Object.hasOwn(systemNames, key)) throw new RangeError('Unknown chart system.')
  return system.chapters.map((ch) => {
    const note =
      key === 'bazi'
        ? pillarNote(system.chart, ch.id)
        : key === 'ziwei'
          ? palaceNote(system.chart, ch)
          : westernNote(system.chart, ch)
    return note
  })
}

// Callers obtain id, side and chapter from the published synthetic case list.
export function chapterURL(id, lang, side, system, chapter) {
  const params = new URLSearchParams({ case: id, lang, side: side.toUpperCase(), system, chapter })
  return 'https://prcrecluse.github.io/fatepal/#' + params
}
