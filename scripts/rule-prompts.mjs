// English reading aids. The vendored checks, including their condition order, remain authoritative.
const focus = {
  'follow-wealth': 'Wealth leads the month and fills at least four of seven positions. Exclude Resource and peers.',
  'follow-power': 'Authority includes Direct Officer and Seven Killings. It leads the month and fills at least four of seven positions. Check exclusions too.',
  'follow-output': 'Output leads the month and fills at least four positions. Require Wealth and exclude Resource and peers.',
  'follow-mixed': 'All seven positions divide among Output, Wealth and Authority. Each occurs one to three times. Check hidden stems too.',
  'follow-strength': 'The month and at least four positions give Resource. The rest must be peers or Resource. Check for hidden Authority.',
  'follow-dominant': 'Peers lead the month and occupy at least four positions. The rest must be peers or Resource. Check for hidden Authority.',
  'wealth-shade-seal': 'Wu Qu and Tian Liang must flank Tian Xiang in Life or Property.',
  'lights-flank-wealth': 'Tai Yang and Tai Yin must flank Wu Qu in Life or Wealth.',
  'wealth-lu-horse': 'With Tian Ma in Life, Wu Qu and Lu Cun must occupy its two neighbors.',
  'shade-seal-body': 'Body must be in Property. Check Tian Liang and Tian Xiang in the two trines or opposite, and void stars in Body.',
  'lights-at-home': 'Find both Tai Yang and Tai Yin in Property.',
  'sun-at-noon': 'At Wu (午), Tai Yang must be the only major star in Life.',
  'lights-flank-life': 'Tai Yang and Tai Yin flank Life. Check for a supporting star and the absence of void stars there.',
  'sun-at-mao': 'Tai Yang must be at Mao (卯) in Life or Career.',
  'moon-at-hai': 'Look for Tai Yin in Life at Hai (亥).',
  'moon-at-zi-property': 'Look for Tai Yin in Property at Zi (子).',
  'assistants-emperor': 'Zi Wei occupies Life. Zuo Fu and You Bi flank Life or occupy its two trines.',
  'court-assembly': 'Zi Wei, Zuo Fu and You Bi must all occupy Life.',
  'wealth-seal-lu': 'Tian Liang and Tian Xiang must flank Lu Cun in Life or Wealth.',
  'lu-horse-seal': 'Tian Ma and Tian Xiang share a palace. Lu Cun occupies the next branch.',
  'nobles-opposite': 'Tian Kui and Tian Yue occupy Life and its opposite, in either order.',
  'horse-and-blade': 'Tian Ma and Qing Yang must share Life.',
  'seven-kill-north': 'Qi Sha occupies Life at 寅, 申, 子 or 午. FPX-018 A has 午. The rule checks no compass direction.',
  'lights-both-bright': 'Tai Yang at 巳 and Tai Yin at 酉. Life must occupy one of those branches.',
  'pearl-at-sea': 'Life at 未 has no major star. Tai Yang is at 卯 and Tai Yin at 亥.',
  'lights-together': 'Both Tai Yang and Tai Yin must be in Life.',
  'punishment-prison': 'Lian Zhen and Tian Xing must share Life or share Body.',
  'three-transformations': 'Find all three birth-year markers Ke, Quan and Lu in Life, its trines or its opposite.',
  'fire-greedy': 'Tan Lang and Huo Xing share Life and both must be rated 廟 or 旺.',
  'martial-at-mao': 'Look for Wu Qu in Life at Mao (卯).',
  'treasury-minister': 'Tian Fu and Tian Xiang occupy Wealth and Career, in either order.',
  'emperor-treasury-court': 'Both Zi Wei and Tian Fu lie in the trines or opposite of Life.',
  'hidden-literary': 'Wen Chang and Wen Qu occupy the two palaces next to Life.',
  'power-lu-in-life': 'The birth-year Quan and Lu stars share Life and both are rated 廟 or 旺.',
  'blade-temple': 'Look for Qing Yang in Life at 辰, 戌, 丑 or 未 and a supporting star in Life, its trines or its opposite.',
  'gate-machine-mao': 'Ju Men and Tian Ji share Life at Mao (卯).',
  'visible-hidden-lu': 'Lu Cun and the birth-year Lu star divide between Life and its paired branch (六合).',
  'visible-ke-hidden-lu': 'The Ke star occupies Life. Its paired branch (六合) has Lu Cun or the Lu star.',
  'lights-emperor': 'Zi Wei occupies Life. Tai Yang and Tai Yin must flank it.',
  'lianzhen-void': 'Lian Zhen shares Life with a listed void star.',
  'lu-two-malefics': 'Lu Cun and a void star share Life. Count at least two challenging stars in Life, its trines or its opposite.',
  'horse-void': 'Locate a listed void star in the same palace as Tian Ma.',
  'lights-obscured': 'Tai Yang and Tai Yin are both rated 陷. Ju Men must be in Life, its trines or its opposite.',
  'wealth-prison': 'Wu Qu and Lian Zhen must share Life or share Body.',
  'broken-army-fallen': 'Po Jun occupies Life with brightness 陷.',
  'four-malefics': 'Life or Body has a major star rated 陷. The palace, trines and opposite together contain all four 羊陀火鈴.',
  'two-lu-void': 'Find Lu Cun and the birth-year Lu star in Life with Di Kong or Di Jie.',
  'wind-cloud': 'Both Life and Body meet the weak-palace test. Check for Lu and Tian Ma in a decade and one of its years.',
  brocade: 'A decade palace meets the strength test and holds a listed challenging star.',
  'horse-weary': 'Check Qi Sha in the decade, trines or opposite, plus void stars at both Lu Cun and Tian Ma.',
  'return-in-glory': 'Find a decade ending after nominal age 40 in 辰, 戌, 丑 or 未. An observation about youth is also required.',
  'successive-limits': 'Two consecutive decade palaces meet the weak-palace test.',
  'water-stars': 'Look for alternating assessments across at least three consecutive nominal ages.',
  'mixed-limits': 'Life has a major star. A strong decade palace is immediately followed by a weak one.',
  'spring-after-winter': 'Life meets the weakness test. A decade after the first meets the strength test.',
  'emperor-treasury': 'Zi Wei and Tian Fu share Life.',
  'war-wolf': 'Look across Life, Wealth and Career for Qi Sha, Po Jun and Tan Lang.',
  'machine-moon': 'Find Tian Ji, Tai Yin, Tian Tong and Tian Liang in Life, its trines or its opposite.',
  'sun-beam-literary-lu': 'Find Tai Yang, Tian Liang, Wen Chang and Lu Cun in Life, its trines or its opposite.',
  'sun-gate': 'Tai Yang and Ju Men share Life.',
  'jade-in-stone': 'Ju Men is the only major star in Life at 子 or 午. Check Lu, Quan or Ke in Life, its trines or its opposite.',
  'martial-greedy': 'Wu Qu and Tan Lang share Life.',
  'martial-seven-kill': 'Wu Qu and Qi Sha share Life.',
  'lian-minister': 'Lian Zhen and Tian Xiang share Life.',
  'companion-beam': 'Tian Tong and Tian Liang share Life.',
  'fire-greedy-seated': 'Huo Xing and Tan Lang share Life. This version has no brightness threshold.',
  'bell-greedy': 'Ling Xing and Tan Lang share Life.',
  'flanking-assistants': 'Zuo Fu and You Bi flank Life.',
  'flanking-nobles': 'Tian Kui and Tian Yue flank Life.',
  'flanking-fire-bell': 'Huo Xing and Ling Xing flank Life.',
  'flanking-void': 'Di Kong and Di Jie flank Life.',
  'blade-flanks-ji': 'The Ji star occupies Life. Qing Yang and Tuo Luo flank it.',
  'double-lu': 'Find Lu Cun and the birth-year Lu star in Life, its trines or its opposite.',
  'lu-horse': 'Tian Ma and either Lu Cun or the Lu star share Life or split between Life and Travel.',
  'blade-at-noon': 'Qing Yang occupies Life at Wu (午). This test does not require Tian Ma.',
  'lian-kill-blade': 'Lian Zhen, Qi Sha and Qing Yang must all occupy Life.',
  'gate-fire-blade': 'Ju Men, Huo Xing and Qing Yang must all occupy Life.',
  'bell-chang-tuo-wu': 'Find Ling Xing, Wen Chang, Tuo Luo and Wu Qu in Life, its trines or its opposite.',
  'literary-pair': 'Wen Chang and Wen Qu share Life.',
  'assisting-pair': 'Zuo Fu and You Bi share Life.',
  'sun-beam-at-mao': 'Tai Yang and Tian Liang share Life. FPX-021 A matches at 酉. The rule ID mentions Mao, but the engine has no branch test.',
  'emperor-noon': 'Zi Wei is the only major star in Life at Wu (午).',
  'emperor-life': 'Look for Zi Wei among the major stars in Life.',
  'born-lu-wealth': 'Find the star carrying the birth-year Lu marker in Wealth.',
  'born-power-career': 'Find the star carrying the birth-year Quan marker in Career.',
  'machine-moon-three': 'Exactly three of Tian Ji, Tai Yin, Tian Tong and Tian Liang occur in Life, its trines or its opposite.',
  'assistants-meet': 'Find both Zuo Fu and You Bi in Life, its trines or its opposite.',
  'nobles-meet': 'Find both Tian Kui and Tian Yue in Life, its trines or its opposite.',
  'ke-power': 'Both markers fall in Life, its trines or its opposite. In FPX-009 B, Ke is in Wealth and Quan in Career.',
  'sign-stellium': 'At least three bodies share a sign.',
  'house-stellium': 'At least three bodies share a house. The examples include coordinates.',
  'conjunction-cluster': 'At least three bodies form conjunctions. Every pair must be within the 6° allowance.',
  bundle: 'All ten bodies fit into an arc of at most 120°.',
  bowl: 'The shortest enclosing arc spans 150° to 180°. Each of the other nine gaps is below 60°.',
  bucket: 'One body has a gap of at least 60° on either side. The other nine span 120° to 180°.',
  locomotive: 'The largest gap is 105° to 135°. Every other gap is below 60°.',
  seesaw: 'Exactly two gaps of 60° or more separate groups of at least two bodies. One opposition crosses the groups.',
  splay: 'Exactly three gaps of 50° or more separate three groups of at least two bodies each.',
  splash: 'The bodies span at least eight signs. No gap exceeds 60°.',
}

const elements = { 木: 'Wood', 火: 'Fire', 土: 'Earth', 金: 'Metal', 水: 'Water' }
const roles = {
  財: 'Wealth', 印: 'Resource', 傷官: 'Hurting Officer', 七殺: 'Seven Killings',
  食神: 'Eating God', 正官: 'Direct Officer', 官殺: 'Authority', 比劫: 'peers',
  食傷: 'Output', 偏印: 'Indirect Resource',
}

export function testFocus(rule) {
  if (rule.edges) {
    const count = new Map(), bodies = new Set()
    for (const [a, b, angle] of rule.edges) {
      bodies.add(a).add(b)
      count.set(angle, (count.get(angle) || 0) + 1)
    }
    const angles = [...count].sort(([a], [b]) => a - b)
      .map(([a, n]) => (n > 1 ? n + ' × ' : '') + a + '°')
    return bodies.size + ' bodies with ' + rule.edges.length + ' required links (' + angles.join(', ') + ').'
  }
  if (rule.family === '月令') {
    const names = (items) => {
      const labels = items.map((r) => {
        if (!roles[r]) throw Error('Unmapped role ' + r)
        return roles[r]
      })
      return labels.length < 3 ? labels.join(' or ') : labels.slice(0, -1).join(', ') + ' or ' + labels.at(-1)
    }
    return 'Check the month frame and look for ' + names(rule.supports) + ' among visible stems.'
      + (rule.conflicts.length ? ' Exclude ' + names(rule.conflicts) + '.' : '')
  }
  if (rule.family === '化氣')
    return 'The day stem must form ' + rule.pair + ' with one adjacent stem. Check for '
      + elements[rule.target] + ' in the month branch, no day root and no interfering stems.'
  if (rule.family === '專旺')
    return 'The day stem and the main element of the month branch must both be '
      + elements[rule.target] + '. Check for ' + rule.sets.join(' or ') + ' and no controlling stems.'
  if (!Object.hasOwn(focus, rule.id)) throw Error('Missing rule note ' + rule.id)
  return focus[rule.id]
}

// Only explain absences under the profile and inputs checked by this study.
export const gaps = {
  'wealth-shade-seal': [
    'With Tian Liang on one side of Tian Xiang, Wu Qu never reaches the required other side in the 12 tested placements.',
    '天梁佔天相一側，十二種紫微起點都未把武曲排到另一側。',
  ],
  'wealth-seal-lu': [
    'Tian Xiang and Tian Liang are neighbors. Two stars flanking Lu Cun would sit two steps apart.',
    '天相與天梁相鄰，分夾祿存的兩宮須相距兩步。',
  ],
  'lights-emperor': [
    'Tai Yang sits three palaces from Zi Wei. This test requires a neighbor.',
    '太陽與紫微相距三宮，本條要求相鄰。',
  ],
  'wealth-prison': [
    'Wu Qu and Lian Zhen sit four steps apart. The rule requires one palace.',
    '武曲與廉貞相距四步，本條要求同宮。',
  ],
  'shade-seal-body': [
    'Body falls an even number of steps from Life. Property is three steps away.',
    '命身相隔偶數步，田宅宮與命宮相隔三步。',
  ],
  'horse-and-blade': [
    'The placement helper kept Tian Ma and Qing Yang apart for all 60 year stem and branch pairs.',
    '按本版安星法逐一檢查六十組年干支，天馬與擎羊均未同宮。',
  ],
  'return-in-glory': [
    'An eligible decade does not establish whether a setback occurred in youth. The examples contain no such observation.',
    '大限符合年齡和地支條件，仍缺少當事人對少年經歷的說明。',
  ],
  'water-stars': [
    'No assessments at three consecutive nominal ages were supplied. This rule cites no natal field.',
    '沒有連續三個虛歲的逐年評記。本條未引用本命盤欄位。',
  ],
}
