import { auditURL } from '../src/timing.mjs'

const hhmmss = (s) => s.replace('T', ' ').replace(/\.000Z$/, 'Z')
const terms = (o) => o.year + ' / ' + o.month
export function notice(audit, tr) {
  const { chartTerms, atInstant, nearestJie, different, onset, clockDeltaSeconds } = audit
  const notes = []
  if (different.length) {
    const chart = terms(chartTerms),
      at = terms(atInstant)
    const jie = nearestJie.name + ' ' + hhmmss(nearestJie.utc)
    notes.push(
      tr(
        `The reading uses year / month ${chart}. Comparing the same instant with the solar terms gives ${at}. The nearest term is ${jie}. Read the two conventions separately.`,
        `本报告的年柱／月柱是 ${chart}。按出生瞬间与交节时刻对照，年柱／月柱是 ${at}。最近交节为${jie}。请分别核对两种取时方式。`,
      ),
    )
  }
  if (onset?.status === 'UNAVAILABLE') {
    notes.push(
      tr(
        'Second-precision timing is unavailable. The engine retained its earlier luck-cycle estimate.',
        '秒级起运时间无法确定。引擎保留了旧算法的估算值。请先核对节气、时区和出生记录。',
      ),
    )
  }
  if (clockDeltaSeconds) {
    const b = hhmmss(audit.baziClock),
      z = hhmmss(audit.ziweiClock)
    notes.push(
      tr(
        `BaZi clock ${b}. Zi Wei clock ${z}. Check both values near a day or hour boundary.`,
        `八字取时 ${b}，紫微取时 ${z}。临近换日或时辰交界时请分别核对。`,
      ),
    )
  }
  return notes.join(' ')
}

export function showNotes(node, notes, lang, tr) {
  const items = notes.filter(Boolean)
  node.replaceChildren()
  node.hidden = !items.length
  if (!items.length) return
  const title = document.createElement('strong')
  title.textContent = tr('Check the clock convention', '核对排盘时间')
  node.append(title)
  for (const text of items) {
    const p = document.createElement('p')
    p.textContent = text
    node.append(p)
  }
  const link = document.createElement('a')
  link.href = auditURL.replace(
    '/verification/',
    ({ 'zh-CN': '/zh-cn/', 'zh-TW': '/zh-tw/' }[lang] || '/') + 'verification/',
  )
  link.target = '_blank'
  link.rel = 'noreferrer'
  link.textContent =
    lang === 'zh-TW'
      ? '查看 336 筆資料的核對方法 ↗'
      : tr('How the 336 inputs were checked ↗', '查看 336 条输入的复核方法 ↗')
  node.append(link)
}
