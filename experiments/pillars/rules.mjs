// FatePal · MIT. No date conversion, external tables or network calls.
// For conventions, comparison sources and variants, see README.md.
export const stems = '甲乙丙丁戊己庚辛壬癸'
export const branches = '子丑寅卯辰巳午未申酉戌亥'
export const stemIds = 'jia yi bing ding wu ji geng xin ren gui'.split(' ')
export const branchIds = 'zi chou yin mao chen si wu wei shen you xu hai'.split(' ')
export const gods = '比肩 劫财 食神 伤官 偏财 正财 七杀 正官 偏印 正印'.split(' ')
export const godNames = [
  'Friend',
  'Rob Wealth',
  'Eating God',
  'Hurting Officer',
  'Indirect Wealth',
  'Direct Wealth',
  'Seven Killings',
  'Direct Officer',
  'Indirect Resource',
  'Direct Resource',
]
export const phases = 'wood fire earth metal water'.split(' ')
export const relations = ['same', 'produces', 'controls', 'controlled_by', 'produced_by']
export const stages = '长生 沐浴 冠带 临官 帝旺 衰 病 死 墓 绝 胎 养'.split(' ')
export const cycle = Array.from({ length: 60 }, (_, i) => stems[i % 10] + branches[i % 12])
const start = '亥午寅酉寅酉巳子申卯'
// The first entry is the main hidden stem. Other positions are display order only.
const concealed = '癸 己癸辛 甲丙戊 乙 戊乙癸 丙戊庚 丁己 己丁乙 庚壬戊 辛 戊辛丁 壬甲'.split(' ')
const sounds =
  '海中金 炉中火 大林木 路旁土 剑锋金 山头火 涧下水 城头土 白蜡金 杨柳木 泉中水 屋上土 霹雳火 松柏木 长流水 沙中金 山下火 平地木 壁上土 金箔金 覆灯火 天河水 大驿土 钗钏金 桑柘木 大溪水 沙中土 天上火 石榴木 大海水'.split(
    ' ',
  )

function index(value, set) {
  if (typeof value !== 'string' || value.length !== 1 || !set.includes(value))
    throw new RangeError(set === stems ? 'Use one heavenly stem.' : 'Use one earthly branch.')
  return set.indexOf(value)
}
export function describe(stem) {
  const n = index(stem, stems)
  return {
    stem,
    pinyin: stemIds[n],
    element: phases[Math.floor(n / 2)],
    polarity: n % 2 === 0 ? 'yang' : 'yin',
  }
}
export function tenGod(day, other) {
  const a = index(day, stems),
    b = index(other, stems)
  const distance = (Math.floor(b / 2) - Math.floor(a / 2) + 5) % 5
  const samePolarity = a % 2 === b % 2
  const n = 2 * distance + (samePolarity ? 0 : 1)
  return {
    day,
    other,
    distance,
    relation: relations[distance],
    samePolarity,
    label: gods[n],
    english: godNames[n],
  }
}
export function branchReading(day, branch) {
  const d = index(day, stems),
    b = index(branch, branches)
  const direction = d % 2 === 0 ? 1 : -1
  const offset = (direction * (b - branches.indexOf(start[d])) + 12) % 12
  const hidden = Array.from(concealed[b], (stem, i) => ({
    stem,
    main: i === 0,
    label: tenGod(day, stem).label,
  }))
  return { day, branch, origin: start[d], direction, stage: stages[offset], hidden }
}
export function cycleInfo(pillar) {
  const i = cycle.indexOf(pillar)
  if (i < 0) throw new RangeError('Use a valid stem and branch from the 60-pillar cycle.')
  const head = i - (i % 10)
  return {
    pillar,
    position: i + 1,
    naYin: sounds[Math.floor(i / 2)],
    xun: cycle[head],
    voidBranches: branches[(head + 10) % 12] + branches[(head + 11) % 12],
  }
}
// A lookup can compare any day stem with any legal pillar. The selected
// pillar need not be the day pillar and is never treated as a birth date.
export function inspect(day, pillar) {
  const row = cycleInfo(pillar)
  const id = 'FPB-' + stemIds[index(day, stems)].toUpperCase() + '-' + String(row.position).padStart(2, '0')
  const { origin, direction, stage, hidden } = branchReading(day, pillar[1])
  return { id, day, ...row, visible: tenGod(day, pillar[0]).label, origin, direction, stage, hidden }
}
export function fourPillars(input) {
  if (typeof input !== 'string' || input.length > 128)
    throw new TypeError('Expected four pillars in year, month, day and hour order.')
  const text = input.replace(/\s+/gu, '')
  if (text.length !== 8) throw new RangeError('Expected four two-character pillars.')
  const pillars = Array.from({ length: 4 }, (_, i) => text.slice(i * 2, i * 2 + 2))
  const day = pillars[2][0]
  return pillars.map((pillar, i) => {
    const row = inspect(day, pillar)
    return { ...row, slot: ['year', 'month', 'day', 'hour'][i], displayRole: i === 2 ? '日主' : row.visible }
  })
}
// In July the solar year is unambiguous here. Day stems repeat every ten days.
// 1984 is a Jia-Zi year and 2024-03-01 is the Jia-Zi noon anchor for this study.
export function yearExample(day, pillar) {
  const year = 1983 + cycleInfo(pillar).position
  const first = Date.UTC(year, 6, 1)
  const days = (first - Date.UTC(2024, 2, 1)) / 86400000
  const offset = (((index(day, stems) - days) % 10) + 10) % 10
  return new Date(first + offset * 86400000).toISOString().slice(0, 10)
}
export function allLookups() {
  return [...stems].flatMap((day) => cycle.map((pillar) => inspect(day, pillar)))
}
