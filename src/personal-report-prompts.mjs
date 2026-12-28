// MIT · FatePal contributors. The prompts are editorial questions for reflection.
// Chart roles, star names and house themes follow src/notes.mjs. See docs/personal-report.md.
import { Converter } from 'opencc-js/t2cn'
import { roleName } from './notes.mjs'

let toSimple
export function wording(language) {
  if (language === 'en') return (en) => en
  if (language === 'zh-TW') return (_, zh) => zh
  if (language === 'zh' || language === 'zh-CN')
    return (_, zh) => (toSimple ??= Converter({ from: 'tw', to: 'cn' }))(zh)
      .replaceAll('回馈', '反馈').replaceAll('汇出', '导出').replaceAll('空档', '空闲时间')
  throw Object.assign(new RangeError('Choose en, zh, zh-CN or zh-TW.'), {
    code: 'LANGUAGE', side: null,
  })
}

export const questions = {
  work: [
    'Where did someone notice my contribution to a recent project?',
    '最近一項工作裡，別人在哪一步看見了我的貢獻？',
  ],
  connection: [
    'When a plan fell through, what did we each think we had agreed to?',
    '上次約定落空時，我們各自以為說好了什麼？',
  ],
  rhythm: [
    'After a busy day, which part of my time was really mine to choose?',
    '忙完一天，哪段時間真的能由我安排？',
  ],
}

// The same role can frame a very different question at a handover and during a break.
// Preserve the engine's simplified keys. Display only the ten known labels in both scripts.
const roles = {
  比肩: ['比肩', 'sharing a task as equals', '與同伴平分一項工作', 'keeping pace with someone else', '配合別人的步調'],
  劫财: ['劫財', 'dividing a limited resource', '分配有限的資源', 'negotiating a shared time slot', '協調一段共用的時間'],
  食神: ['食神', 'making a draft someone could reuse', '做出別人能沿用的初稿', 'finishing something for someone else', '替別人把事情做完'],
  伤官: ['傷官', 'questioning a familiar procedure', '指出慣用流程的問題', 'trying to improve a routine', '想把舊做法再改一改'],
  正财: ['正財', 'keeping track of supplies already on hand', '理清現有的物資', 'putting things back in order', '把手邊的東西收拾好'],
  偏财: ['偏財', 'testing an option with uncertain terms', '試探一個條件未定的機會', 'keeping time open for a possible invitation', '為還沒敲定的邀約預留時間'],
  正官: ['正官', 'clarifying what would count as finished', '說清楚怎樣才算完成', 'sticking to an agreed routine', '照原先的約定行事'],
  七杀: ['七殺', 'making a call under a tight deadline', '在時間緊迫時作出決定', 'responding to a last-minute request', '處理臨時請託'],
  正印: ['正印', 'checking a decision against a reliable guide', '查閱可信的指引來核對決定', 'checking instructions one more time', '把說明再看一次'],
  偏印: ['偏印', 'finding an overlooked explanation', '找到一個被忽略的解釋', 'following a question down a side path', '順著新冒出的疑問繼續查資料'],
}

export function role(t, key, atWork) {
  const [name, task, taskZh, demand, demandZh] = roles[key]
  return {
    label: t(`${roleName(key)} (${key})`, name),
    action: atWork ? t(task, taskZh) : t(demand, demandZh),
  }
}

// Each phrase is a possible observation. Never rank two principal stars.
const stars = {
  紫微: ['setting priorities', '排出先後順序'],
  天機: ['revising a plan', '按變化調整計畫'],
  太陽: ['showing others what was done', '讓大家看見成果'],
  武曲: ['allocating limited resources', '分配有限的資源'],
  天同: ['keeping a routine comfortable', '維持舒服的日常節奏'],
  廉貞: ['drawing a boundary', '劃清界線'],
  天府: ['taking care of what is already in place', '照顧既有的成果'],
  太陰: ['making room for quiet work', '留出安靜做事的空間'],
  貪狼: ['trying something unfamiliar', '嘗試沒做過的事'],
  巨門: ['naming a disagreement', '把分歧說出來'],
  天相: ['helping two people find common ground', '幫雙方找到共識'],
  天梁: ['upholding a shared standard', '守住共同認可的標準'],
  七殺: ['deciding under pressure', '在壓力下作決定'],
  破軍: ['rebuilding a familiar arrangement', '重新安排原有的分工'],
}

export const starCue = (t, key) => t(...stars[key])

const zodiac = {
  Aries: ['牡羊', 'taking the first step', '先踏出第一步', '白羊'],
  Taurus: ['金牛', 'keeping a steady pace', '保持穩定步調'],
  Gemini: ['雙子', 'comparing accounts of the same event', '比對不同說法'],
  Cancer: ['巨蟹', 'helping others feel included', '讓人感到自己是其中一員'],
  Leo: ['獅子', 'making an idea visible', '把想法展示出來'],
  Virgo: ['處女', 'refining a detail', '打磨一個細節'],
  Libra: ['天秤', 'giving both sides a hearing', '讓雙方都把話說完'],
  Scorpio: ['天蠍', 'looking beyond a first impression', '追問第一印象背後的原因'],
  Sagittarius: ['射手', 'asking a broader question', '提出範圍更大的問題'],
  Capricorn: ['摩羯', 'working to a clear standard', '照著明確的標準做事'],
  Aquarius: ['水瓶', 'trying a less familiar arrangement', '試試不同的安排'],
  Pisces: ['雙魚', 'noticing the atmosphere in a room', '留意現場的氣氛'],
}

export const signs = Object.keys(zodiac)
export function sign(t, key, language) {
  const [name, en, zh, mainland] = zodiac[key]
  return {
    label: t(key, ((language !== 'zh-TW' && mainland) || name) + '座'),
    cue: t(en, zh),
  }
}

const bodies = {
  Sun: '太陽', Moon: '月亮', Mercury: '水星', Venus: '金星', Mars: '火星',
  Jupiter: '木星', Saturn: '土星', Uranus: '天王星', Neptune: '海王星', Pluto: '冥王星',
}

export const bodyName = (t, key) => t(key, bodies[key])

const settings = [
  ['first impressions', '初次見面'],
  ['your own belongings', '個人物品'],
  ['everyday conversations', '日常交談'],
  ['home life', '居家生活'],
  ['play and creative projects', '玩樂與創作'],
  ['routine tasks', '日常事務'],
  ['one-to-one agreements', '兩人之間的約定'],
  ['shared duties', '共同承擔的事'],
  ['study and new ideas', '學習與新觀點'],
  ['public roles', '公開場合的角色'],
  ['friends and groups', '朋友與團體'],
  ['time alone', '獨處時間'],
]

export const setting = (t, house) => t(...settings[house - 1])

// The selected day/hour rule has its own evidence. Keep the compact love chapter separate.
const agreements = {
  'day-hour-clash': [
    ['a clash', '相沖'],
    ['Did the same word stand for two different lengths of time?', '同一個時間說法，你們心裡想的是同一段時間嗎？'],
    ['The original times might have matched until a later change went unmentioned.', '也可能一開始都記得一樣，後來改了時間卻沒說。'],
    ['Write the start and end times you each expected. Which of those four times did anyone actually say?', '分別寫下兩人以為的開始和結束時間。這四個時間裡，哪些真的說出口了？'],
  ],
  'day-hour-combination-month-clash': [
    ['a two-branch combination and a month–hour clash', '六合，另見月支與時支相沖'],
    ['Which part of the plan depended on a schedule outside the agreement?', '原來的約定裡，哪一段要配合另外一張時間表？'],
    ['A new commitment may have displaced a plan both people understood perfectly well.', '兩人可能都清楚原先的安排，後來才多了一件走不開的事。'],
    ['Put the original invitation next to the change of schedule. What could still happen as planned?', '把最初的邀約和後來改動的行程放在一起，哪些部分還能照常進行？'],
  ],
  'day-hour-combination': [
    ['a two-branch combination', '六合'],
    ['Did agreeing on the outcome also settle who would arrange it?', '同意要做同一件事時，有說好由誰安排嗎？'],
    ['The arrangements might have been clear, with a place or a time slot becoming unavailable later.', '分工可能本來就清楚，只是後來場地或時段無法使用。'],
    ['Find the sentence where you said yes. Did it mention who would take the next step?', '找出答應對方的那句話。裡面有沒有說誰接著做哪一步？'],
  ],
  'day-hour-destruction': [
    ['a destruction relation', '相破'],
    ['Did one person consider a handover complete before the other accepted it?', '一方覺得已經交接時，另一方已經答應接手了嗎？'],
    ['It may have been impossible to finish the task with the materials available.', '也可能是手邊的材料不足，當時誰接手都做不完。'],
    ['Find the handover message and the reply. Where, if anywhere, did responsibility change hands?', '找出交接的訊息和回覆。從哪句話可以看出責任交給了另一方？'],
  ],
  'day-hour-harm': [
    ['a harm relation', '相害'],
    ['What kind of help did you think had been requested?', '你當時以為對方想請你怎樣幫忙？'],
    ['The request may have changed as the task became clearer.', '也可能隨著事情逐漸明朗，對方想請你幫忙的部分跟著變了。'],
    ['Recall the first request. Which decision did the other person still want to make?', '回想對方最早的請託。哪個決定對方還想自己做？'],
  ],
  'day-hour-half-combination': [
    ['a half combination', '半合'],
    ['Did discussing an option sound like a final decision to either of you?', '討論一個選項時，有沒有人以為已經定案了？'],
    ['You might have agreed to wait for a detail that never arrived.', '兩人也許都同意先等等，後來卻一直沒等到要確認的細節。'],
    ['Mark the last phrase that left a choice open. Was there a later sentence that settled it?', '找出最後一句仍有選擇餘地的話。後面還有哪一句明確定案嗎？'],
  ],
  'day-hour-group': [
    ['a group relation', '三合或三會'],
    ['Whose availability mattered beyond the two people making the plan?', '除了你們兩人，這個安排還得配合誰的時間？'],
    ['The third person may have been free while a shared resource was unavailable.', '第三個人也可能有空，只是要共用的東西當時借不到。'],
    ['List each dependency and mark the one you actually checked before agreeing.', '列出約定成立需要的條件，圈出答應之前真的核對過的那一項。'],
  ],
  'day-hour-punishment': [
    ['a punishment relation', '相刑'],
    ['Did an old disagreement get folded into a new request?', '這一次的請託裡，有沒有夾帶上次還沒談完的分歧？'],
    ['A familiar topic can hide a different practical problem this time.', '也許只是談到同一個話題，這次真正卡住的地方已經不同了。'],
    ['Write down only what had to happen that day. What part of the exchange belongs to an earlier occasion?', '只寫下當天需要完成的事。對話裡哪些部分其實來自更早的一次經歷？'],
  ],
  'day-hour-no-link': [
    ['no direct link in this rule', '本規則未列直接關係'],
    ['What did each person ask for in their own words?', '你們各自開口請對方做的事，原話是什麼？'],
    ['A missing chart link tells you nothing about how close or clear the conversation was.', '這條規則沒列出直接關係，無法據此判斷兩人親疏或對話是否清楚。'],
    ['Write one sentence each for the request and the reply. Which part of the plan appears only in your recollection?', '把請求和回覆各寫成一句話。計畫中哪一段只存在於自己的印象裡？'],
  ],
}

export const agreement = (t, id) => agreements[id].map((pair) => t(...pair))

// Small everyday counterexamples tied to the two selected whole-sign houses.
// These are examples to look for, not events claimed to have taken place.
const scenes = [
  [
    ['Was a friendly introduction taken as an offer to introduce someone else?', '友善的自我介紹，有沒有被聽成願意再介紹別人認識？'],
    ['Who agreed to make the introduction?', '誰答應出面介紹？'],
    ['choosing how to present yourself', '按自己的心意打理外表'],
    ['getting ready to meet someone', '準備去見人'],
  ],
  [
    ['Was lending an item confused with giving it away?', '借人用一件東西，有沒有被當成送給對方？'],
    ['Did anyone say when the item should come back?', '有沒有人說過東西何時要歸還？'],
    ['looking through things you keep', '翻看自己收藏的東西'],
    ['taking care of something you own', '整理自己的物品'],
  ],
  [
    ['Did a quick reply mean “I saw this” or “I can do it”?', '回了一聲「好」，當時是表示「看到了」，還是「我來做」？'],
    ['Which message actually confirmed the next step?', '哪一則訊息明確確認了下一步？'],
    ['chatting with someone nearby', '和身邊的人閒聊'],
    ['answering a message', '回覆訊息'],
  ],
  [
    ['Did “You’re always welcome” turn into a visit on a particular day?', '說了「隨時歡迎」以後，有真的約好哪天來家裡嗎？'],
    ['Did someone confirm a time to come over?', '有人確認過到家的時間嗎？'],
    ['spending a quiet moment at home', '在家安靜坐一會兒'],
    ['doing a chore at home', '處理家務'],
  ],
  [
    ['Did someone hear praise for an idea as an offer to help make it happen?', '稱讚一個點子，有沒有被聽成願意一起動手做？'],
    ['Who actually offered to help with the project?', '誰明確說過願意一起完成作品？'],
    ['playing a game or trying a creative idea', '玩個遊戲或試試創作'],
    ['finishing a shared creative project', '完成一起創作的作品'],
  ],
  [
    ['Did showing someone how to do a task imply taking it over?', '示範一次怎麼做，有沒有被當成願意接手？'],
    ['Which task was assigned by name?', '哪一件日常工作有點名由誰負責？'],
    ['doing a familiar task at your own pace', '照自己的步調做熟悉的小事'],
    ['finishing a routine task', '做完例行工作'],
  ],
  [
    ['Did you agree on the idea while leaving the details open?', '兩人點頭同意的是想法，還是連細節也都說好了？'],
    ['What did each of you explicitly accept?', '雙方各自明確答應了什麼？'],
    ['spending unplanned time with one person', '和一個人隨興相處'],
    ['keeping an appointment', '履行兩人的約定'],
  ],
  [
    ['Did an offer to help once sound like a promise to share the task every week?', '說好這次幫忙，有沒有被聽成每週都會分擔？'],
    ['Was there a clear agreement to take turns?', '有說好要怎麼輪流分擔嗎？'],
    ['doing something together by choice', '自願和別人一起做件事'],
    ['taking your turn at a shared task', '輪到自己分擔一項工作'],
  ],
  [
    ['Did curiosity about a class sound like a commitment to attend?', '對課程表示好奇，有沒有被聽成一定會去上課？'],
    ['Was a date to study together actually set?', '有真的定下一起學習的日子嗎？'],
    ['reading about a new subject', '讀一點自己好奇的新題材'],
    ['preparing for a class', '準備上課的材料'],
  ],
  [
    ['Did supporting a proposal sound like volunteering to present it?', '支持一項提議，有沒有被當成願意上台說明？'],
    ['Who agreed to present the work?', '誰答應公開說明成果？'],
    ['sharing a result you are proud of', '分享自己滿意的成果'],
    ['getting a presentation ready', '準備公開說明成果'],
  ],
  [
    ['Did interest in a group activity sound like an offer to organize it?', '表示對團體活動有興趣，有沒有被當成願意主辦？'],
    ['Which person confirmed the group arrangements?', '誰明確確認了團體活動的安排？'],
    ['catching up with friends', '和朋友敘舊'],
    ['helping organize a group activity', '幫忙籌備團體活動'],
  ],
  [
    ['Did giving someone space get mistaken for cancelling a plan?', '想讓對方安靜一會兒，有沒有被當成取消原先的安排？'],
    ['Did you agree when to get back in touch?', '有說好什麼時候再聯絡嗎？'],
    ['taking a few minutes alone', '自己安靜待幾分鐘'],
    ['finishing a task that needs quiet', '找個安靜的地方把事情做完'],
  ],
]

export function scene(t, house) {
  const [gesture, spoken, pause, demand] = scenes[house - 1].map((x) => t(...x))
  return { gesture, spoken, pause, demand }
}
