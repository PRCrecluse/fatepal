// Localized chart conditions for static rule pages. Preserve canonical IDs and engine outputs.
// FatePal contributors, MIT code. Explanations adapted from the OpenFate rules, CC BY 4.0.
// See NOTICE.md for source versions, changes and attribution.
import { Converter } from 'opencc-js'

const simplify = Converter({ from: 'tw', to: 'cn' })
const edits = {}
function add(key, en, zhHant) {
  const zh = simplify(zhHant).replaceAll('待确认', '待核').replaceAll('范例', '样本')
  if (Object.hasOwn(edits, key)) throw Error('Duplicate rule text ' + key)
  edits[key] = Object.freeze({ en, zh, zhHant })
}

// A month rule needs one supporting stem. Any listed conflict sends it to review.
function month(id, support, supportEn, conflict, conflictEn) {
  const zh = '月令須先取此格。年干、月干、時干之中，至少有一干屬' + support
    + (conflict ? '，且三干均不可見' + conflict : '') + '。若月令符合而其餘條件未全數通過，判為待確認。'
  const en = 'For this month pattern to match, at least one of the year, month and hour stems must give ' + supportEn
    + (conflict ? '. None of those stems may give ' + conflictEn : '') + '. A failed stem check leaves the result under review.'
  add('bazi/' + id, en, zh)
}
month('officer', '財或印', 'Wealth or Resource', '傷官或七殺', 'Hurting Officer or Seven Killings')
month('killings', '食神或印', 'Eating God or Resource', '正官', 'Direct Officer')
for (const id of ['wealth', 'indirect-wealth'])
  month(id, '食傷或官殺', 'Output or Authority', '比劫', 'a peer role')
month('seal', '官殺', 'Authority', '財', 'Wealth')
month('indirect-seal', '官殺', 'Authority', '財或食神', 'Wealth or Eating God')
month('food', '財或七殺', 'Wealth or Seven Killings', '偏印', 'Indirect Resource')
month('hurting', '印或財', 'Resource or Wealth', '正官', 'Direct Officer')
for (const id of ['peer', 'rob', 'lu'])
  month(id, '官殺、食傷或財', 'Authority, Output or Wealth')
month('blade', '官殺', 'Authority')

// Both stems must be unique. Only the month branch’s primary element is tested.
for (const [element, pair, phase] of [
  ['Wood', '丁壬', '木'], ['Fire', '戊癸', '火'], ['Earth', '甲己', '土'],
  ['Metal', '乙庚', '金'], ['Water', '丙辛', '水'],
]) {
  add('bazi/transform-' + element.toLowerCase(),
    'The day stem pairs with the month or hour stem to form ' + pair + '. Each must occur exactly once among the four stems. '
      + element + ' must lead the month branch. No hidden stem may share the day stem’s element. '
      + 'Apart from the partner, no year, month or hour stem may control ' + element + '.',
    pair + '兩字在四柱天干中各出現一次，一字是日干，另一字是月干或時干。月支本氣屬' + phase
      + '，四支藏干都不能與日干同五行。除合伴外，年干、月干、時干都不能剋' + phase + '。')
}

function follow(id, en, zhHant) {
  add('bazi/follow-' + id,
    'Count the year, month and hour stems and the main hidden stem of each branch. ' + en,
    '年干、月干、時干加上四支本氣，共計七處。' + zhHant)
}
const exclude = ' Exclude Resource and peers from the three visible stems and all hidden stems.'
const excludeTw = '年干、月干、時干和所有藏干都不能有印星或比劫。'
follow('wealth',
  'Wealth must lead the month branch and occupy at least four of the seven positions.' + exclude,
  '月支本氣屬財，七處中至少四處屬財。' + excludeTw)
follow('power',
  'Authority must lead the month branch and occupy at least four positions. Direct Officer and Seven Killings both count. No position may give Output.' + exclude,
  '月支本氣屬官殺，七處中至少四處屬官殺，且七處都不能有食傷。正官、七殺合併計數。' + excludeTw)
follow('output',
  'Output must lead the month branch and occupy at least four positions. At least one position must give Wealth.' + exclude,
  '月支本氣屬食傷，七處中至少四處屬食傷，另須至少一處屬財。' + excludeTw)
follow('mixed',
  'All seven positions must fall into Output, Wealth or Authority. Each group occurs one to three times. No hidden stem may give Resource or a peer role.',
  '七處只取食傷、財和官殺，三類各出現一至三次。四支藏干都不能有印星或比劫。')
for (const [id, en, zh] of [['strength', 'Resource', '印星'], ['dominant', 'A peer role', '比劫']]) {
  follow(id,
    en + ' must lead the month branch and account for at least four positions. All seven must be Resource or peer roles. No hidden stem may give Direct Officer or Seven Killings.',
    '月支本氣屬' + zh + '，七處全屬印星或比劫，其中至少四處屬' + zh + '。四支藏干都不能有正官或七殺。')
}

const zi = (id, en, zhHant) => add('ziwei/' + id, en, zhHant)
const voids = '地空、地劫、天空、截空、旬空'
const support = '左輔、右弼、文昌、文曲、天魁、天鉞'
const challenges = '擎羊、陀羅、火星、鈴星、地空、地劫'

zi('shade-seal-body',
  'Body must fall in Property. Tian Liang and Tian Xiang must both be in its two trines or opposite. The Body palace must have none of the five void stars (地空, 地劫, 天空, 截空, 旬空).',
  '身宮須落在田宅宮。天梁、天相都要落在身宮的兩個三合宮或對宮。身宮本身不能有' + voids + '。')
zi('lights-flank-life',
  'Tai Yang and Tai Yin flank Life. Life must hold at least one supporting star or Lu Cun, and none of 地空, 地劫, 天空, 截空 or 旬空.',
  '太陽與太陰分居命宮兩側的相鄰宮位。命宮須有' + support + '或祿存之中的至少一顆，且不能有' + voids + '。')
zi('sun-at-mao',
  'Tai Yang must be at Mao (卯) in either Life or Career.',
  '太陽須在卯位，該宮是命宮或官祿宮皆可。')
zi('moon-at-hai',
  'Life must be at Hai (亥) and contain Tai Yin. Hai refers to the palace branch.',
  '命宮的地支須是亥，太陰也須坐守命宮。這裡的亥指命宮地支，沒有要求出生月份為亥月。')
zi('moon-at-zi-property',
  'Property must be at Zi (子) and contain Tai Yin. Tai Yin at Zi in Life does not pass this check.',
  '田宅宮的地支須是子，太陰須坐守田宅宮。太陰在子位守命宮時，不符合這一條。')
zi('court-assembly',
  'Zi Wei, Zuo Fu and You Bi must all occupy Life. Flanking Life does not satisfy this check.',
  '紫微、左輔、右弼三顆星都須坐守命宮。左輔與右弼只在命宮兩旁分夾時，不符合這一條。')
zi('wealth-seal-lu',
  'Lu Cun must be in Life or Wealth, with Tian Liang and Tian Xiang in the two adjacent palaces, one on each side.',
  '本條的祿指祿存。祿存須在命宮或財帛宮，天梁、天相分別落在祿存左右相鄰的兩宮。')
zi('horse-and-blade',
  'Tian Ma and Qing Yang must both be in Life. The separate Arrow at Wu rule checks Qing Yang at 午 without requiring Tian Ma.',
  '本條的「馬」指天馬，「劍」指擎羊，兩星須同守命宮。另有「馬頭帶箭（午宮式）」只查擎羊在午位守命。')
zi('seven-kill-north',
  'Qi Sha must occupy Life at Yin, Shen, Zi or Wu. In FPX-018 A, Life is at Wu (午). No compass direction enters the test.',
  '七殺須坐守命宮，命宮地支為寅、申、子、午之一。FPX-018 的 A 盤命宮在午，符合本條。判定只看星曜與地支，無須方位資料。')
zi('lights-both-bright',
  'Tai Yang must be at 巳 and Tai Yin at 酉, with Life at either branch. The rule tests these positions directly.',
  '太陽須在巳，太陰須在酉，命宮在巳或酉皆可。這一條直接核對三個位置，沒有額外的亮度門檻。')
zi('pearl-at-sea',
  'Life at Wei (未) has no major star. Tai Yang must be at 卯 and Tai Yin at 亥. Minor stars may still occupy Life.',
  '命宮在未，十四主星都不在命宮。太陽在卯，太陰在亥。這裡的空宮只看主星，命宮仍可有其他星曜。')
zi('punishment-prison',
  'Lian Zhen and Tian Xing must be together in Life or together in Body. The rule does not test two flanking palaces.',
  '廉貞與天刑須同在命宮，或同在身宮。格名雖有「夾」字，這一條以兩星同宮為準。')
zi('fire-greedy',
  'Tan Lang and Huo Xing must both be in Life and each must be rated 廟 or 旺. The separate Fire and Tan Lang together rule omits this brightness test.',
  '貪狼與火星同守命宮，兩顆星的亮度各自須為廟或旺。另有「火貪同宮」只查兩星是否同守命宮。')
zi('martial-at-mao',
  'Wu Qu occupies Life at Mao (卯). A different branch produces a miss even if Wu Qu remains in Life.',
  '武曲須坐命，命宮的地支須是卯。若武曲坐命而命宮落在其他地支，則不符合本條。')
zi('emperor-treasury-court',
  'Zi Wei and Tian Fu must each be in Wealth, Career or Travel. Life itself is outside this test.',
  '紫微、天府兩星各自須在財帛宮、官祿宮或遷移宮。這三宮是命宮的兩個三合宮和對宮，不含命宮本身。')
zi('blade-temple',
  'Life must contain Qing Yang at 辰, 戌, 丑 or 未. Life, its trines and its opposite must include a supporting star or Lu Cun.',
  '命宮地支為辰、戌、丑、未之一，擎羊坐命。命宮三方四正須見' + support + '或祿存之中的至少一顆。')
zi('gate-machine-mao',
  'Ju Men and Tian Ji must both be in Life at Mao (卯).',
  '巨門與天機都須坐守命宮，命宮地支須是卯。兩星在其他地支同宮時，仍不符合本條。')
zi('visible-ke-hidden-lu',
  'The birth-year Ke star occupies Life. The palace paired with Life by branch (六合) must hold Lu Cun or the birth-year Lu star.',
  '帶生年化科的星坐命宮。與命宮地支六合的宮位須有祿存，或有帶生年化祿的星。')
zi('lights-emperor',
  'Zi Wei must occupy Life. Tai Yang and Tai Yin must be in the two neighboring palaces, one on each side.',
  '紫微須坐命宮，太陽與太陰須分居命宮左右相鄰的兩宮。')
zi('lu-two-malefics',
  'Life must hold Lu Cun and a listed void star. At least two of the six challenging stars must appear across Life, its trines and its opposite. Di Kong or Di Jie in Life can count toward both conditions.',
  '祿存守命，命宮還須有' + voids + '之中的至少一顆。命宮三方四正又須見' + challenges + '之中的至少兩顆。地空或地劫坐命時，可同時計入兩項條件。')
zi('lights-obscured',
  'The natal chart must rate both Tai Yang and Tai Yin as 陷. Ju Men must be in Life, its trines or its opposite.',
  '以本命盤記錄的亮度為準，太陽與太陰都須落陷。巨門須在命宮、財帛宮、官祿宮或遷移宮。')
zi('broken-army-fallen',
  'Po Jun must occupy Life with brightness 陷. The result cannot establish a person’s financial or social circumstances.',
  '本條只核對破軍是否坐命且亮度為陷。「一生孤貧」是沿用的格名，不能據此推斷個人的財務或人際處境。')
zi('four-malefics',
  'Use Life or Body as the starting palace. It must have a major star rated 陷. That palace, its two trines and its opposite together must contain Qing Yang, Tuo Luo, Huo Xing and Ling Xing.',
  '以命宮或身宮為本宮，該宮須有至少一顆落陷的主星。再合看本宮、兩個三合宮和對宮，須會齊擎羊、陀羅、火星、鈴星。')
zi('two-lu-void',
  'Life must hold Lu Cun, the birth-year Lu star and at least one of Di Kong or Di Jie. The historical name does not add a Hua Gai test.',
  '祿存與帶生年化祿的星同守命宮，命宮還須有地空或地劫。「兩重華蓋」是格名，華蓋星本身並非判定條件。')

const weak = 'A weak palace has no major star, or it has a major star rated 陷 and none rated 廟 or 旺.'
const weakTw = '弱宮指沒有主星，或有主星落陷且沒有任何主星達廟或旺的宮位。'
const strong = 'A strong palace has a major star rated 廟 or 旺 and a supporting star in the palace, its trines or opposite.'
const strongTw = '強宮須有亮度為廟或旺的主星，且三方四正須見' + support + '之中的至少一顆。'
zi('wind-cloud',
  'Life and Body must both be weak. A decade and a year within it must each include Tian Ma and either Lu Cun or the birth-year Lu star across the relevant palace, its trines and opposite. ' + weak,
  '命宮、身宮都須是弱宮。大限命宮的三方四正須見本命天馬，並見祿存或生年化祿。該大限內還須有至少一年的流年命宮符合相同條件。' + weakTw)
zi('brocade',
  'A strong decade palace must itself hold at least one of Qing Yang, Tuo Luo, Huo Xing, Ling Xing, Di Kong or Di Jie. ' + strong,
  '大限命宮須為強宮，本宮還須有' + challenges + '之中的至少一顆。' + strongTw)
zi('return-in-glory',
  'A decade in 辰, 戌, 丑 or 未 must end after nominal age 40. A match also requires a reported setback in youth. The public examples supply no such observation.',
  '某個大限的命宮須在辰、戌、丑、未之一，且該大限結束時的虛歲須超過四十。還須有本人確認的少年受挫經歷。公開範例沒有這項資料，僅憑大限無法判定。')
zi('successive-limits',
  'The palaces of two consecutive decades must both be weak. ' + weak,
  '相鄰兩個大限的命宮都須為弱宮。' + weakTw)
zi('water-stars',
  'Look for alternating favorable and difficult reports at three consecutive nominal ages. Without a complete three-year sequence, the rule needs more observations.',
  '依本人逐年自評，尋找連續三個虛歲呈現「順、逆、順」或「逆、順、逆」的情形。若沒有連續三年的資料，則為待補經歷。')
zi('mixed-limits',
  'Life must contain a major star. Two consecutive decades must move from a strong palace to a weak one. ' + strong + ' ' + weak,
  '命宮須有主星，兩個相鄰大限的命宮依序為強宮、弱宮。' + strongTw + weakTw)
zi('spring-after-winter',
  'Life must be weak. At least one decade after the first must have a strong palace. ' + weak + ' ' + strong,
  '本命命宮須為弱宮。從第二個大限起，至少有一個大限的命宮須為強宮。' + weakTw + strongTw)

zi('fire-greedy-seated',
  'Huo Xing and Tan Lang share Life. A brightness rating below 廟 or 旺 does not disqualify this version.',
  '火星與貪狼同守命宮即可，這一條沒有亮度門檻。「貪火相逢」另要求兩星的亮度各自達廟或旺。')
zi('blade-at-noon',
  'Life must be at Wu (午) and contain Qing Yang. This version does not require Tian Ma.',
  '午宮式只要求命宮在午、擎羊坐命，沒有天馬同宮的條件。')
zi('sun-beam-at-mao',
  'Tai Yang and Tian Liang must share Life. The ID mentions Mao. The check has no branch restriction, and FPX-021 A matches at You (酉).',
  '太陽與天梁同守命宮即可。規則代號雖含 mao，判定不限定卯宮。FPX-021 的 A 盤命宮在酉，兩星同坐，仍符合本條。')
zi('ke-power',
  'Both birth-year markers Ke and Quan must be in Life, its trines or its opposite. In FPX-009 B, Ke is in Wealth and Quan in Career.',
  '帶生年化科和化權的星都須落在命宮三方四正，兩星可以分居不同宮位。FPX-009 的 B 盤化科在財帛宮，化權在官祿宮。')

const western = (id, en, zhHant) => add('western/' + id, en, zhHant)
western('grand-trine',
  'All three pairs among three bodies must fall within 6° of 120°.',
  '三顆天體兩兩成三分相。三組角距都須接近 120°，每一組與 120° 的差距都不能超過 6°。')
western('boomerang',
  'A 60° pair forms two 150° links to the same apex. The fourth body opposes that apex at 180°. Only these four links enter the test.',
  '兩顆天體形成 60°，再各與同一顆頂點天體形成 150°。第四顆天體與頂點相隔 180°。本條只檢查這四條連線。')
western('medium-learning',
  'Three bodies must form one 30°, one 90° and one 120° link. The 30° link has a 2° allowance. The other two have 6°.',
  '三顆天體的三組角距分別接近 30°、90°、120°。其中 30° 的容許度為 2°，其餘兩組為 6°。')
western('irritation-rectangle',
  'Four bodies form two oppositions at 180°. Their remaining links are two at 30° and two at 150°.',
  '四顆天體形成兩組 180° 對分相。其餘四條連線中，兩條為 30°，另兩條為 150°。')
western('striving',
  'Start with a 180° pair. The other two bodies must both be 30° from the same end and 150° from the other. Those two bodies are 60° apart.',
  '一對天體相隔 180°。其餘兩顆各與對分軸的同一端相隔 30°，與另一端相隔 150°，兩者彼此相隔 60°。')
western('double-ambivalence',
  'One body forms 90° links to both ends of a 180° pair. A fourth body links to the pair at 60° and 120° and to the third body at 150°.',
  '先找一對相隔 180° 的天體。第三顆與兩端各成 90°，第四顆與兩端分別成 60° 和 120°。第三顆與第四顆之間還須形成 150°。')
western('house-stellium',
  'At least three bodies must share a house. The examples use whole-sign houses calculated with the supplied coordinates.',
  '同一宮位須有至少三顆天體。這些範例提供出生地經緯度，並採用整宮制計算宮位。')
western('conjunction-cluster',
  'At least three bodies must lie within 6° of one another, pair by pair. The engine returns every group that cannot include another body while keeping that limit.',
  '至少三顆天體，任兩顆的角距都不得超過 6°。直到無法再加入一顆同時符合條件的天體，才算完整一組。各組的天體數可以不同。')
western('bucket',
  'One body has a gap of at least 60° on each side. The shortest arc covering the other nine must span 120° to 180°.',
  '選一顆天體作桶柄，兩側與相鄰天體的角距各至少 60°。涵蓋其餘九顆天體的最短圓弧須介於 120° 與 180° 之間。')
western('seesaw',
  'Exactly two gaps of 60° or more split the bodies into two groups of at least two. At least one pair across the groups must be within 6° of 180°.',
  '恰有兩段至少 60° 的空隙，將天體分成兩群，每群至少兩顆。兩群之間至少要有一對天體的角距與 180° 相差不超過 6°。')

export const clarifications = Object.freeze(edits)
